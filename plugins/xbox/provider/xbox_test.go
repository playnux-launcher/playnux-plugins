package xbox

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/playnux/core/sources/contracts"
)

func writeJSON(t *testing.T, w http.ResponseWriter, value any) {
	t.Helper()
	w.Header().Set("Content-Type", "application/json")
	if err := json.NewEncoder(w).Encode(value); err != nil {
		t.Error(err)
	}
}

func TestWebLoginUsesPublicClientAndLoopback(t *testing.T) {
	provider := NewProvider()
	provider.clientID = "test-client"
	provider.redirectURI = "http://127.0.0.1:4242/callback"

	spec := provider.loginSpec()
	if !strings.HasPrefix(spec.URL, defaultAuthorizeBase+"?") {
		t.Fatalf("unexpected login URL: %s", spec.URL)
	}
	for _, expected := range []string{
		"client_id=test-client",
		"response_type=code",
		"redirect_uri=http%3A%2F%2F127.0.0.1%3A4242%2Fcallback",
		"scope=XboxLive.signin+offline_access",
	} {
		if !strings.Contains(spec.URL, expected) {
			t.Fatalf("URL without %q: %s", expected, spec.URL)
		}
	}
	if spec.RedirectURLPrefix != provider.redirectURI {
		t.Fatalf("redirect prefix = %q", spec.RedirectURLPrefix)
	}
}

func TestWebLoginRequiresConfiguredClient(t *testing.T) {
	t.Setenv("PLAYNUX_XBOX_CLIENT_ID", "")
	provider := NewProvider()
	spec := provider.loginSpec()
	if spec.URL != "" || spec.UnavailableReason == "" {
		t.Fatalf("unexpected login spec without Xbox credentials: %+v", spec)
	}
	if err := provider.UseCredentials(context.Background(), store.StoreAuth{AccessToken: "token"}); err == nil || err.Error() != spec.UnavailableReason {
		t.Fatalf("expected missing Microsoft registration error, got %v", err)
	}
}

func TestDeclarativeAuthSpecs(t *testing.T) {
	provider := NewProvider()
	provider.clientID = "test-client"
	provider.tokenBase = "https://token.example"
	provider.redirectURI = "http://127.0.0.1:4242/callback"

	exchange := provider.codeExchangeSpec()
	if exchange.URL != provider.tokenBase || exchange.HTTPMethod != http.MethodPost {
		t.Fatalf("wrong exchange spec: %+v", exchange)
	}
	if !exchange.ClientIDInBody || exchange.ClientID != "test-client" || exchange.RedirectURI != provider.redirectURI {
		t.Fatalf("wrong exchange fields: %+v", exchange)
	}
	if exchange.ExtraParameters["scope"] != oauthScope {
		t.Fatalf("scope = %q", exchange.ExtraParameters["scope"])
	}
	refresh, ok := provider.OAuthRefreshSpec()
	if !ok || refresh.URL != provider.tokenBase || !refresh.ClientIDInBody || refresh.ClientID != "test-client" {
		t.Fatalf("wrong refresh spec: %+v (ok=%v)", refresh, ok)
	}

	ctx := context.Background()
	auth := store.StoreAuth{AccessToken: "access-1", ExpiresAt: time.Now().Add(time.Hour)}
	if err := provider.UseCredentials(ctx, auth); err != nil {
		t.Fatal(err)
	}
	if provider.auth.AccessToken != "access-1" || provider.auth.RefreshToken != "" {
		t.Fatalf("auth = %+v", provider.auth)
	}
}

func TestFetchLibraryBuildsChainAndPaginates(t *testing.T) {
	var tokenPageCalls, titleCalls int

	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		switch {
		case r.URL.Path == "/token":
			_ = r.ParseForm()
			if r.Form.Get("grant_type") != "authorization_code" || r.Form.Get("code") != "code-1" {
				t.Errorf("unexpected OAuth form: %v", r.Form)
			}
			writeJSON(t, w, map[string]any{
				"access_token":  "msa-token",
				"refresh_token": "msa-refresh",
				"expires_in":    3600,
			})

		case r.URL.Path == "/xbl":
			var payload struct {
				Properties   map[string]string `json:"Properties"`
				RelyingParty string            `json:"RelyingParty"`
			}
			if err := json.NewDecoder(r.Body).Decode(&payload); err != nil {
				t.Error(err)
			}
			if payload.Properties["RpsTicket"] != "d=msa-token" {
				t.Errorf("RpsTicket = %q", payload.Properties["RpsTicket"])
			}
			if payload.RelyingParty != "http://auth.xboxlive.com" {
				t.Errorf("RelyingParty XBL = %q", payload.RelyingParty)
			}
			writeJSON(t, w, map[string]any{
				"Token": "xbl-token",
				"DisplayClaims": map[string]any{
					"xui": []map[string]string{{"uhs": "user-hash", "xid": "1234567890"}},
				},
			})

		case r.URL.Path == "/xsts":
			var payload struct {
				Properties map[string]any `json:"Properties"`
			}
			if err := json.NewDecoder(r.Body).Decode(&payload); err != nil {
				t.Error(err)
			}
			users, _ := payload.Properties["UserTokens"].([]any)
			if len(users) != 1 || users[0] != "xbl-token" {
				t.Errorf("UserTokens = %v", payload.Properties["UserTokens"])
			}
			if r.Header.Get("x-xbl-contract-version") != "1" {
				t.Errorf("XBL contract = %q", r.Header.Get("x-xbl-contract-version"))
			}
			writeJSON(t, w, map[string]any{
				"Token": "xsts-token",
				"DisplayClaims": map[string]any{
					"xui": []map[string]string{{"uhs": "user-hash", "xid": "1234567890"}},
				},
			})

		case strings.HasPrefix(r.URL.Path, "/users/xuid(1234567890)/titles/titlehistory"):
			titleCalls++
			if got := r.Header.Get("Authorization"); got != "XBL3.0 x=user-hash;xsts-token" {
				t.Errorf("authorization = %q", got)
			}
			if r.Header.Get("x-xbl-contract-version") != "2" {
				t.Errorf("titlehub contract = %q", r.Header.Get("x-xbl-contract-version"))
			}
			if r.URL.Query().Get("maxItems") != "500" {
				t.Errorf("maxItems = %q", r.URL.Query().Get("maxItems"))
			}
			if r.URL.Query().Get("continuationToken") == "" {
				writeJSON(t, w, map[string]any{
					"titles": []map[string]any{
						{
							"titleId": "111",
							"name":    "Halo Infinite",
							"type":    "Game",
							"devices": []string{"Windows.Desktop", "XboxOne"},
							"images":  []map[string]string{{"url": "//images.example/halo.jpg"}},
							"titleHistory": map[string]string{
								"lastTimePlayed": "2026-11-01T12:00:00.0000000Z",
							},
						},
						{
							"titleId": "222",
							"name":    "Forza Horizon 5",
							"type":    "Game",
							"devices": []string{"XboxSeries"},
							"images":  []map[string]string{{"url": "https://images.example/forza.jpg"}},
						},
						{
							"titleId": "333",
							"name":    "Halo DLC",
							"type":    "DLC",
						},
					},
					"pagingInfo": map[string]any{"continuationToken": "next-page", "totalRecords": 4},
				})
				return
			}
			if r.URL.Query().Get("continuationToken") != "next-page" {
				t.Errorf("continuationToken = %q", r.URL.Query().Get("continuationToken"))
			}
			writeJSON(t, w, map[string]any{
				"titles": []map[string]any{
					{
						"titleId": "444",
						"name":    "Ori and the Blind Forest",
						"type":    "Game",
						"devices": []string{"Xbox360", "Windows.Desktop"},
					},
				},
				"pagingInfo": map[string]any{},
			})

		default:
			t.Errorf("unexpected endpoint: %s", r.URL.Path)
			http.NotFound(w, r)
		}
	}))
	defer server.Close()

	provider := NewProvider()
	provider.client = server.Client()
	provider.clientID = "test-client"
	provider.redirectURI = "http://127.0.0.1:1"
	provider.tokenBase = server.URL + "/token"
	provider.xblURL = server.URL + "/xbl"
	provider.xstsURL = server.URL + "/xsts"
	provider.titlehubBase = server.URL

	ctx := context.Background()
	auth := store.StoreAuth{AccessToken: "msa-token", ExpiresAt: time.Now().Add(time.Hour)}
	if err := provider.UseCredentials(ctx, auth); err != nil {
		t.Fatal(err)
	}

	games, err := provider.ListOwnedGames(ctx)
	if err != nil {
		t.Fatal(err)
	}
	if len(games) != 3 {
		t.Fatalf("expected 3 games (DLC filtered), got %d", len(games))
	}
	if titleCalls != 2 {
		t.Fatalf("titlehub should have 2 pages, had %d calls", titleCalls)
	}
	if tokenPageCalls != 0 {
		t.Fatalf("token should not have been refreshed: %d", tokenPageCalls)
	}
	if provider.UpdatedCredentials().AccountID != "1234567890" {
		t.Fatalf("XUID not saved in the session: %q", provider.UpdatedCredentials().AccountID)
	}

	byID := map[string]*struct {
		name      string
		platforms []string
	}{
		"111": {name: "Halo Infinite", platforms: []string{"PC (Windows)", "Xbox One"}},
		"222": {name: "Forza Horizon 5", platforms: []string{"Xbox Series X|S"}},
		"444": {name: "Ori and the Blind Forest", platforms: []string{"Xbox 360", "PC (Windows)"}},
	}
	for _, game := range games {
		want, ok := byID[game.GameID]
		if !ok {
			t.Fatalf("unexpected game: %s", game.GameID)
		}
		if game.Name != want.name {
			t.Errorf("%s: name = %q", game.GameID, game.Name)
		}
		if strings.Join(game.Platforms, "|") != strings.Join(want.platforms, "|") {
			t.Errorf("%s: platforms = %v", game.GameID, game.Platforms)
		}
		if game.PluginID != "xbox" || game.Source != "Xbox" {
			t.Errorf("%s: store = %s/%s", game.GameID, game.PluginID, game.Source)
		}
	}

	halo := games[0]
	if halo.GameID != "111" {
		halo = games[1]
		if halo.GameID != "111" {
			halo = games[2]
		}
	}
	if halo.CoverImage != "https://images.example/halo.jpg" {
		t.Errorf("cover = %q", halo.CoverImage)
	}
	if halo.LastActivity == nil || halo.LastActivity.Year() != 2026 {
		t.Errorf("last activity = %v", halo.LastActivity)
	}

	if _, _, err := provider.LaunchCommand(halo); err == nil {
		t.Fatal("Xbox should not launch natively on Linux")
	}
}

func TestXboxStatusErrorMessages(t *testing.T) {
	err := xboxStatusError(http.StatusUnauthorized, []byte(`{"XErr":2148916233}`))
	if !strings.Contains(err.Error(), "Xbox profile") {
		t.Fatalf("unexpected message: %v", err)
	}
}
