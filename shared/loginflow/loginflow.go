// Package loginflow provides the generic helpers shared by store plugins that
// use a WebView login plus an OAuth authorization-code exchange. The flow is
// owned by the plugin; the Core only stores the returned credentials.
package loginflow

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
	"time"

	"github.com/playnux/core/sources/contracts"
)

// CodeExchange describes the token request a plugin needs for its own login.
type CodeExchange struct {
	URL             string
	HTTPMethod      string
	ClientID        string
	ClientSecret    string
	BasicAuth       bool
	ClientIDInBody  bool
	RedirectURI     string
	ExtraParameters map[string]string
}

// LoginWithCode opens the plugin's login window, extracts the authorization
// code, exchanges it for tokens and returns the plugin's credentials.
func LoginWithCode(ctx context.Context, ui store.LoginUI, providerName string, login store.WebLoginSpec, exchange CodeExchange, client *http.Client) (store.Credentials, error) {
	if ui == nil {
		return store.Credentials{}, fmt.Errorf("%s: login UI is not available", providerName)
	}
	if login.UnavailableReason != "" {
		return store.Credentials{}, fmt.Errorf("%s", login.UnavailableReason)
	}
	result, err := ui.OpenWebLogin(ctx, login)
	if err != nil {
		return store.Credentials{}, fmt.Errorf("%s login failed: %w", providerName, err)
	}
	code := ExtractAuthorizationCode(result)
	if code == "" {
		return store.Credentials{}, fmt.Errorf("%s login: authorization code not found", providerName)
	}
	credentials, err := ExchangeCode(ctx, providerName, exchange, code, client)
	if err != nil {
		return store.Credentials{}, err
	}
	credentials.Cookies = FormatCookies(result.Cookies)
	return credentials, nil
}

// FormatCookies serializes cookies deterministically ("a=1; b=2").
func FormatCookies(cookies map[string]string) string {
	if len(cookies) == 0 {
		return ""
	}
	names := make([]string, 0, len(cookies))
	for name := range cookies {
		names = append(names, name)
	}
	// Keep deterministic order without importing sort in callers.
	for i := 0; i < len(names); i++ {
		for j := i + 1; j < len(names); j++ {
			if names[j] < names[i] {
				names[i], names[j] = names[j], names[i]
			}
		}
	}
	parts := make([]string, 0, len(names))
	for _, name := range names {
		parts = append(parts, name+"="+cookies[name])
	}
	return strings.Join(parts, "; ")
}

// ExtractAuthorizationCode looks for the code in the redirect URL, the response
// body (JSON or plain fields) or the session cookies.
func ExtractAuthorizationCode(result store.LoginResult) string {
	if result.RedirectURL != "" {
		if parsed, err := url.Parse(result.RedirectURL); err == nil {
			for _, key := range []string{"code", "authorizationCode", "exchange_code"} {
				if value := parsed.Query().Get(key); value != "" {
					return value
				}
			}
		}
	}
	body := strings.TrimSpace(result.Body)
	if body != "" {
		var payload map[string]any
		if json.Unmarshal([]byte(body), &payload) == nil {
			for _, key := range []string{"authorizationCode", "code", "exchange_code"} {
				if value, ok := payload[key].(string); ok && value != "" {
					return value
				}
			}
		}
		for _, key := range []string{"authorizationCode", "exchange_code"} {
			if value := jsonStringField(body, key); value != "" {
				return value
			}
		}
	}
	for _, name := range []string{"exchange_code", "code"} {
		if value := result.Cookies[name]; value != "" {
			return value
		}
	}
	return ""
}

func jsonStringField(body, key string) string {
	idx := strings.Index(body, `"`+key+`"`)
	if idx < 0 {
		return ""
	}
	rest := strings.TrimSpace(body[idx+len(key)+2:])
	colon := strings.Index(rest, ":")
	if colon < 0 {
		return ""
	}
	rest = strings.TrimSpace(rest[colon+1:])
	if !strings.HasPrefix(rest, `"`) {
		return ""
	}
	rest = rest[1:]
	end := strings.Index(rest, `"`)
	if end < 0 {
		return ""
	}
	return rest[:end]
}

// ExchangeCode performs the authorization_code token request.
func ExchangeCode(ctx context.Context, providerName string, spec CodeExchange, code string, client *http.Client) (store.Credentials, error) {
	if strings.TrimSpace(spec.URL) == "" {
		return store.Credentials{}, fmt.Errorf("%s: token endpoint is not declared", providerName)
	}
	form := url.Values{
		"grant_type": {"authorization_code"},
		"code":       {code},
	}
	if spec.RedirectURI != "" {
		form.Set("redirect_uri", spec.RedirectURI)
	}
	for key, value := range spec.ExtraParameters {
		form.Set(key, value)
	}
	if spec.ClientIDInBody && spec.ClientID != "" {
		form.Set("client_id", spec.ClientID)
	}
	method := spec.HTTPMethod
	if method == "" {
		method = http.MethodPost
	}
	endpoint := spec.URL
	var body io.Reader
	if method == http.MethodGet {
		if !spec.ClientIDInBody {
			form.Set("client_id", spec.ClientID)
			form.Set("client_secret", spec.ClientSecret)
		}
		endpoint += "?" + form.Encode()
	} else {
		body = strings.NewReader(form.Encode())
	}
	req, err := http.NewRequestWithContext(ctx, method, endpoint, body)
	if err != nil {
		return store.Credentials{}, err
	}
	if method != http.MethodGet {
		req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	}
	if spec.BasicAuth {
		req.SetBasicAuth(spec.ClientID, spec.ClientSecret)
	}
	if client == nil {
		client = &http.Client{Timeout: 20 * time.Second}
	}
	resp, err := client.Do(req)
	if err != nil {
		return store.Credentials{}, fmt.Errorf("%s code exchange failed: %w", providerName, err)
	}
	defer resp.Body.Close()
	payload, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	if err != nil {
		return store.Credentials{}, err
	}
	if resp.StatusCode != http.StatusOK {
		var oauthErr struct {
			Error string `json:"error"`
		}
		_ = json.Unmarshal(payload, &oauthErr)
		if oauthErr.Error != "" {
			return store.Credentials{}, fmt.Errorf("%s code exchange failed: %s (%s)", providerName, oauthErr.Error, resp.Status)
		}
		return store.Credentials{}, fmt.Errorf("%s code exchange failed: token server returned status %d", providerName, resp.StatusCode)
	}
	var token struct {
		AccessToken  string `json:"access_token"`
		RefreshToken string `json:"refresh_token"`
		ExpiresIn    int64  `json:"expires_in"`
		ExpiresAt    string `json:"expires_at"`
		AccountID    string `json:"account_id"`
		UserID       any    `json:"user_id"`
	}
	if err := json.Unmarshal(payload, &token); err != nil {
		return store.Credentials{}, err
	}
	if token.AccessToken == "" {
		return store.Credentials{}, fmt.Errorf("%s code exchange failed: response without access_token", providerName)
	}
	expiresAt := time.Time{}
	if token.ExpiresIn > 0 {
		expiresAt = time.Now().Add(time.Duration(token.ExpiresIn) * time.Second)
	} else if token.ExpiresAt != "" {
		if parsed, err := time.Parse(time.RFC3339, token.ExpiresAt); err == nil {
			expiresAt = parsed
		}
	}
	return store.Credentials{
		AccountID:    token.AccountID,
		AccessToken:  token.AccessToken,
		RefreshToken: token.RefreshToken,
		ExpiresAt:    expiresAt,
	}, nil
}
