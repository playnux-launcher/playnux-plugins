package loginflow

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/playnux/core/sources/contracts"
)

type fakeLoginUI struct {
	spec    store.WebLoginSpec
	url     string
	body    string
	cookies map[string]string
}

func (f *fakeLoginUI) OpenWebLogin(_ context.Context, spec store.WebLoginSpec) (store.LoginResult, error) {
	f.spec = spec
	return store.LoginResult{RedirectURL: f.url, Body: f.body, Cookies: f.cookies}, nil
}

func TestLoginWithCodeExchangesCodeAndReturnsCredentials(t *testing.T) {
	var seenCode, seenGrant string
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if err := r.ParseForm(); err != nil {
			t.Errorf("form: %v", err)
		}
		seenCode = r.Form.Get("code")
		seenGrant = r.Form.Get("grant_type")
		_ = json.NewEncoder(w).Encode(map[string]any{
			"access_token":  "access-1",
			"refresh_token": "refresh-1",
			"expires_in":    3600,
			"account_id":    "account-1",
		})
	}))
	defer server.Close()

	ui := &fakeLoginUI{
		url:     "https://callback.example/done?code=code-123",
		cookies: map[string]string{"sid": "abc", "other": "z"},
	}
	credentials, err := LoginWithCode(context.Background(), ui, "Example Store", store.WebLoginSpec{
		URL: "https://login.example/start",
	}, CodeExchange{
		URL:        server.URL,
		HTTPMethod: http.MethodPost,
	}, server.Client())
	if err != nil {
		t.Fatal(err)
	}
	if ui.spec.URL != "https://login.example/start" {
		t.Fatalf("login spec = %+v", ui.spec)
	}
	if seenGrant != "authorization_code" || seenCode != "code-123" {
		t.Fatalf("token request = %q/%q", seenGrant, seenCode)
	}
	if credentials.AccessToken != "access-1" || credentials.RefreshToken != "refresh-1" || credentials.AccountID != "account-1" {
		t.Fatalf("credentials = %+v", credentials)
	}
	if credentials.Cookies != "other=z; sid=abc" {
		t.Fatalf("cookies = %q", credentials.Cookies)
	}
}

func TestLoginWithCodeExtractsCodeFromBodyAndRejectsMissingCode(t *testing.T) {
	if code := ExtractAuthorizationCode(store.LoginResult{Body: `{"authorizationCode":"body-code"}`}); code != "body-code" {
		t.Fatalf("body code = %q", code)
	}
	if code := ExtractAuthorizationCode(store.LoginResult{Cookies: map[string]string{"exchange_code": "cookie-code"}}); code != "cookie-code" {
		t.Fatalf("cookie code = %q", code)
	}
	_, err := LoginWithCode(context.Background(), &fakeLoginUI{}, "Example Store", store.WebLoginSpec{URL: "https://login.example"}, CodeExchange{URL: "https://token.example"}, nil)
	if err == nil {
		t.Fatal("missing authorization code was accepted")
	}
}

func TestExchangeCodeReportsOAuthError(t *testing.T) {
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusBadRequest)
		_, _ = w.Write([]byte(`{"error":"invalid_grant"}`))
	}))
	defer server.Close()
	_, err := ExchangeCode(context.Background(), "Example Store", CodeExchange{URL: server.URL}, "bad", server.Client())
	if err == nil || !contains(err.Error(), "invalid_grant") {
		t.Fatalf("oauth error not reported: %v", err)
	}
}

func contains(value, part string) bool {
	for i := 0; i+len(part) <= len(value); i++ {
		if value[i:i+len(part)] == part {
			return true
		}
	}
	return false
}
