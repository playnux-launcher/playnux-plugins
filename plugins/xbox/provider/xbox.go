// Package xbox implements the integration with the Xbox / Microsoft Store
// ecosystem. Authentication uses OAuth 2.0 for personal Microsoft accounts,
// exchanges the token for an Xbox Live token and then for an XSTS one, and
// queries the titlehub to build the account's title history.
package xbox

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"sort"
	"strconv"
	"strings"
	"time"

	gamemodel "github.com/playnux/core/game"
	"github.com/playnux/core/sources/contracts"
	"github.com/playnux/plugins/shared/loginflow"
)

const (
	defaultRedirectURI = "http://127.0.0.1:1"
	oauthScope         = "XboxLive.signin offline_access"
	loginUnavailable   = "Xbox sign-in is unavailable. Playnux needs its own Microsoft app registration with Xbox access."

	defaultAuthorizeBase = "https://login.microsoftonline.com/consumers/oauth2/v2.0/authorize"
	defaultTokenBase     = "https://login.microsoftonline.com/consumers/oauth2/v2.0/token"
	defaultXBLURL        = "https://user.auth.xboxlive.com/user/authenticate"
	defaultXSTSURL       = "https://xsts.auth.xboxlive.com/xsts/authorize"
	defaultTitlehubBase  = "https://titlehub.xboxlive.com"
	xboxRelyingParty     = "http://xboxlive.com"
)

type Provider struct {
	auth          store.StoreAuth
	client        *http.Client
	clientID      string
	redirectURI   string
	authorizeBase string
	tokenBase     string
	xblURL        string
	xstsURL       string
	titlehubBase  string

	xuid      string
	userHash  string
	xstsToken string
}

func NewProvider() *Provider {
	return &Provider{
		client:        &http.Client{Timeout: 30 * time.Second},
		clientID:      envOr("PLAYNUX_XBOX_CLIENT_ID", ""),
		redirectURI:   envOr("PLAYNUX_XBOX_REDIRECT_URI", defaultRedirectURI),
		authorizeBase: defaultAuthorizeBase,
		tokenBase:     defaultTokenBase,
		xblURL:        defaultXBLURL,
		xstsURL:       defaultXSTSURL,
		titlehubBase:  defaultTitlehubBase,
	}
}

func envOr(key, fallback string) string {
	if value := strings.TrimSpace(os.Getenv(key)); value != "" {
		return value
	}
	return fallback
}

func (x *Provider) ID() string { return "xbox" }

func (x *Provider) Name() string { return "Xbox / Microsoft Store" }

// WebLogin opens the official personal Microsoft account login. The redirect
// is the loopback registered in the public client; the UI bridge captures the
// URL before navigation completes.
func (x *Provider) loginSpec() store.WebLoginSpec {
	if x.clientID == "" {
		return store.WebLoginSpec{UnavailableReason: loginUnavailable}
	}
	query := url.Values{
		"client_id":     {x.clientID},
		"response_type": {"code"},
		"redirect_uri":  {x.redirectURI},
		"scope":         {oauthScope},
		"prompt":        {"select_account"},
	}
	return store.WebLoginSpec{
		URL:               x.authorizeBase + "?" + query.Encode(),
		RedirectURLPrefix: x.redirectURI,
	}
}

func (x *Provider) UseCredentials(_ context.Context, auth store.Credentials) error {
	if x.clientID == "" {
		return fmt.Errorf("%s", loginUnavailable)
	}
	if auth.AccessToken == "" {
		return fmt.Errorf("xbox: access token is required")
	}
	x.auth = auth
	x.resetChain()
	return nil
}

func (x *Provider) IsAuthenticated() bool {
	return x.auth.AccessToken != ""
}

func (x *Provider) UpdatedCredentials() store.Credentials { return x.auth }

func (x *Provider) resetChain() {
	x.xuid = ""
	x.userHash = ""
	x.xstsToken = ""
}

func (x *Provider) codeExchangeSpec() loginflow.CodeExchange {
	return loginflow.CodeExchange{
		URL:             x.tokenBase,
		HTTPMethod:      http.MethodPost,
		ClientID:        x.clientID,
		ClientIDInBody:  true,
		RedirectURI:     x.redirectURI,
		ExtraParameters: map[string]string{"scope": oauthScope},
	}
}

// Login runs the Microsoft login window and exchanges the code itself.
func (x *Provider) Login(ctx context.Context, ui store.LoginUI) (store.Credentials, error) {
	return loginflow.LoginWithCode(ctx, ui, x.Name(), x.loginSpec(), x.codeExchangeSpec(), x.client)
}

// LoginUnavailableReason reports why Microsoft sign-in is unavailable.
func (x *Provider) LoginUnavailableReason() string { return x.loginSpec().UnavailableReason }

// OAuthRefreshSpec lets the Core renew the token without handing the refresh
// token to the plugin.
func (x *Provider) OAuthRefreshSpec() (store.OAuthRefreshSpec, bool) {
	if x.clientID == "" {
		return store.OAuthRefreshSpec{}, false
	}
	return store.OAuthRefreshSpec{
		URL:             x.tokenBase,
		HTTPMethod:      http.MethodPost,
		ClientID:        x.clientID,
		ClientIDInBody:  true,
		ExtraParameters: map[string]string{"scope": oauthScope},
	}, true
}

type xboxClaims struct {
	Token         string `json:"Token"`
	DisplayClaims struct {
		Xui []struct {
			UserHash string `json:"uhs"`
			Xid      string `json:"xid"`
		} `json:"xui"`
	} `json:"DisplayClaims"`
}

// authenticateXBL exchanges the OAuth token for the Xbox Live user token.
func (x *Provider) authenticateXBL(ctx context.Context) (*xboxClaims, error) {
	payload := map[string]any{
		"Properties": map[string]string{
			"AuthMethod": "RPS",
			"SiteName":   "user.auth.xboxlive.com",
			"RpsTicket":  "d=" + x.auth.AccessToken,
		},
		"RelyingParty": "http://auth.xboxlive.com",
		"TokenType":    "JWT",
	}
	var result xboxClaims
	if err := x.postXbox(ctx, x.xblURL, payload, &result); err != nil {
		return nil, fmt.Errorf("xbox user auth: %w", err)
	}
	if result.Token == "" {
		return nil, fmt.Errorf("xbox user auth: response without token")
	}
	return &result, nil
}

// authorizeXSTS authorizes the Xbox Live token for the generic relying party
// (titlehub). The result contains the XUID, the user hash and the final token.
func (x *Provider) authorizeXSTS(ctx context.Context, userToken string) (*xboxClaims, error) {
	payload := map[string]any{
		"Properties": map[string]any{
			"SandboxId":  "RETAIL",
			"UserTokens": []string{userToken},
		},
		"RelyingParty": xboxRelyingParty,
		"TokenType":    "JWT",
	}
	var result xboxClaims
	if err := x.postXbox(ctx, x.xstsURL, payload, &result); err != nil {
		return nil, fmt.Errorf("xbox xsts: %w", err)
	}
	if result.Token == "" {
		return nil, fmt.Errorf("xbox xsts: response without token")
	}
	if len(result.DisplayClaims.Xui) == 0 || result.DisplayClaims.Xui[0].Xid == "" {
		return nil, fmt.Errorf("xbox xsts: response without XUID")
	}
	return &result, nil
}

func (x *Provider) postXbox(ctx context.Context, endpoint string, payload any, out any) error {
	raw, err := json.Marshal(payload)
	if err != nil {
		return err
	}
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, endpoint, strings.NewReader(string(raw)))
	if err != nil {
		return err
	}
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("x-xbl-contract-version", "1")

	resp, err := x.client.Do(req)
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return err
	}
	if resp.StatusCode != http.StatusOK {
		return xboxStatusError(resp.StatusCode, body)
	}
	return json.Unmarshal(body, out)
}

func xboxStatusError(status int, body []byte) error {
	var payload struct {
		XErr int64 `json:"XErr"`
	}
	if json.Unmarshal(body, &payload) == nil && payload.XErr != 0 {
		switch payload.XErr {
		case 2148916233:
			return fmt.Errorf("Microsoft account has no Xbox profile; create one at xbox.com")
		case 2148916235:
			return fmt.Errorf("Xbox Live is not available in this account's country")
		case 2148916236, 2148916237:
			return fmt.Errorf("adult verification is required for this Xbox account")
		case 2148916238:
			return fmt.Errorf("a child account must be added to a family")
		}
		return fmt.Errorf("Xbox returned status %d (XErr %d): %s",
			status, payload.XErr, strings.TrimSpace(string(body)))
	}
	return fmt.Errorf("Xbox returned status %d: %s", status, strings.TrimSpace(string(body)))
}

// ensureChain guarantees a valid XUID and XSTS to call the Xbox services.
func (x *Provider) ensureChain(ctx context.Context) error {
	if x.xstsToken != "" && x.userHash != "" && x.xuid != "" {
		return nil
	}
	if x.auth.AccessToken == "" {
		return fmt.Errorf("xbox: session expired; sign in again")
	}
	user, err := x.authenticateXBL(ctx)
	if err != nil {
		return err
	}
	xsts, err := x.authorizeXSTS(ctx, user.Token)
	if err != nil {
		return err
	}

	claims := xsts.DisplayClaims.Xui[0]
	x.xuid = claims.Xid
	x.userHash = claims.UserHash
	x.xstsToken = xsts.Token
	if x.auth.AccountID != x.xuid {
		x.auth.AccountID = x.xuid
	}
	return nil
}

type titleHistoryResponse struct {
	Titles []xboxTitle `json:"titles"`
	Paging struct {
		ContinuationToken string `json:"continuationToken"`
		TotalRecords      int    `json:"totalRecords"`
	} `json:"pagingInfo"`
}

type xboxTitle struct {
	TitleID string   `json:"titleId"`
	Name    string   `json:"name"`
	Type    string   `json:"type"`
	PFN     string   `json:"pfn"`
	Devices []string `json:"devices"`
	Images  []struct {
		URL string `json:"url"`
	} `json:"images"`
	TitleHistory struct {
		LastTimePlayed string `json:"lastTimePlayed"`
	} `json:"titleHistory"`
	Detail struct {
		Availabilities []struct {
			ProductID string `json:"ProductId"`
		} `json:"availabilities"`
	} `json:"detail"`
}

// ListOwnedGames queries the Xbox Live title history. Xbox does not expose a
// public purchase library for consumers; the titlehub is the stable source of
// titles associated with the account (includes Game Pass and played games).
func (x *Provider) ListOwnedGames(ctx context.Context) ([]*gamemodel.Game, error) {
	if !x.IsAuthenticated() {
		return nil, fmt.Errorf("xbox: session is not authenticated")
	}
	if err := x.ensureChain(ctx); err != nil {
		return nil, err
	}

	titles, err := x.fetchTitleHistory(ctx)
	if err != nil {
		return nil, err
	}

	games := make([]*gamemodel.Game, 0, len(titles))
	for _, title := range titles {
		if game := gameFromTitle(title); game != nil {
			games = append(games, game)
		}
	}
	sort.Slice(games, func(i, j int) bool {
		return strings.ToLower(games[i].Name) < strings.ToLower(games[j].Name)
	})
	return games, nil
}

func (x *Provider) fetchTitleHistory(ctx context.Context) ([]xboxTitle, error) {
	var titles []xboxTitle
	token := ""
	seen := make(map[string]bool)
	attemptedRefresh := false

	for {
		endpoint := x.titlehubBase + "/users/xuid(" + url.PathEscape(x.xuid) +
			")/titles/titlehistory/decoration/detail,image,scid,achievement"
		query := url.Values{"maxItems": {strconv.Itoa(500)}}
		if token != "" {
			query.Set("continuationToken", token)
		}

		req, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint+"?"+query.Encode(), nil)
		if err != nil {
			return nil, err
		}
		req.Header.Set("Authorization", "XBL3.0 x="+x.userHash+";"+x.xstsToken)
		req.Header.Set("x-xbl-contract-version", "2")
		req.Header.Set("x-xbl-client-name", "XboxApp")
		req.Header.Set("x-xbl-client-type", "UWA")
		req.Header.Set("x-xbl-client-version", "39.39.22001.0")
		req.Header.Set("Accept-Language", "pt-BR")

		resp, err := x.client.Do(req)
		if err != nil {
			return nil, fmt.Errorf("xbox titlehub: %w", err)
		}
		body, readErr := io.ReadAll(resp.Body)
		resp.Body.Close()
		if readErr != nil {
			return nil, readErr
		}

		if resp.StatusCode == http.StatusUnauthorized && !attemptedRefresh {
			attemptedRefresh = true
			x.resetChain()
			if err := x.ensureChain(ctx); err != nil {
				return nil, err
			}
			continue
		}
		if resp.StatusCode != http.StatusOK {
			return nil, fmt.Errorf("xbox titlehub returned status %d: %s",
				resp.StatusCode, strings.TrimSpace(string(body)))
		}

		var page titleHistoryResponse
		if err := json.Unmarshal(body, &page); err != nil {
			return nil, err
		}
		titles = append(titles, page.Titles...)

		next := page.Paging.ContinuationToken
		if next == "" || seen[next] {
			break
		}
		seen[next] = true
		token = next
	}
	return titles, nil
}

func gameFromTitle(title xboxTitle) *gamemodel.Game {
	gameID := strings.TrimSpace(title.TitleID)
	if gameID == "" {
		gameID = strings.TrimSpace(title.PFN)
	}
	if gameID == "" || (title.Type != "" && !strings.EqualFold(title.Type, "game")) {
		return nil
	}

	name := strings.TrimSpace(title.Name)
	if name == "" {
		name = gameID
	}

	game := &gamemodel.Game{
		GameID:      gameID,
		PluginID:    "xbox",
		Source:      "Xbox",
		Name:        name,
		SortingName: name,
		Platforms:   platformsFor(title.Devices),
	}
	if len(title.Images) > 0 {
		image := normalizeURL(title.Images[0].URL)
		game.CoverImage = image
		game.BackgroundImage = image
	}
	if played := strings.TrimSpace(title.TitleHistory.LastTimePlayed); played != "" {
		if parsed, err := time.Parse(time.RFC3339Nano, played); err == nil {
			game.LastActivity = &parsed
		}
	}
	return game
}

func platformsFor(devices []string) []string {
	seen := make(map[string]bool)
	var platforms []string
	add := func(platform string) {
		if platform == "" || seen[platform] {
			return
		}
		seen[platform] = true
		platforms = append(platforms, platform)
	}

	for _, device := range devices {
		switch strings.ToLower(device) {
		case "windows.desktop", "windows":
			add("PC (Windows)")
		case "xboxone":
			add("Xbox One")
		case "xboxseries", "xboxseriesx", "xboxseriess":
			add("Xbox Series X|S")
		case "xbox360":
			add("Xbox 360")
		}
	}
	if len(platforms) == 0 {
		platforms = []string{"Xbox"}
	}
	return platforms
}

func normalizeURL(raw string) string {
	raw = strings.TrimSpace(raw)
	if strings.HasPrefix(raw, "//") {
		return "https:" + raw
	}
	return raw
}

func (x *Provider) LaunchCommand(game *gamemodel.Game) (string, []string, error) {
	return "", nil, fmt.Errorf("xbox: Playnux cannot run Xbox games natively on Linux")
}

func (x *Provider) InstallCommand(game *gamemodel.Game) (string, []string, error) {
	return "", nil, fmt.Errorf("xbox: installation does not apply to Xbox cloud games")
}

func (x *Provider) UninstallCommand(game *gamemodel.Game) (string, []string, error) {
	return "", nil, fmt.Errorf("xbox: uninstallation does not apply to Xbox cloud games")
}

// Unifiable allows grouping the same title across stores.
func (x *Provider) Unifiable() bool { return true }

// SyncIsAuthoritative: the titlehub represents the account's current history.
func (x *Provider) SyncIsAuthoritative() bool { return true }
