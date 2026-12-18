package epic

import (
	"context"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"sort"
	"strings"
	"time"

	gamemodel "github.com/playnux/core/game"
	"github.com/playnux/core/plugins/api"
	"github.com/playnux/core/sources/contracts"
	"github.com/playnux/plugins/shared/heroic"
	"github.com/playnux/plugins/shared/loginflow"
)

// Public launcherAppClient2 credentials, used by every open source Epic
// client (Legendary, Heroic) for the authorization code flow.
const (
	epicClientID     = "34a02cf8f4414e29b15921876da36f9a"
	epicClientSecret = "daafbccc737745039dffe53d94fc76cf"

	epicOAuthBase   = "https://account-public-service-prod03.ol.epicgames.com"
	epicLibraryBase = "https://library-service.live.use1a.on.epicgames.com"
	epicCatalogBase = "https://catalog-public-service-prod06.ol.epicgames.com"

	epicCoverTypes      = "DieselGameBoxTall"
	epicBackgroundTypes = "DieselGameBox"

	heroicApp    store.ApplicationID = "heroic"
	legendaryApp store.ApplicationID = "legendary"
)

type Provider struct {
	applicationCommand store.ApplicationCommand
	auth               store.StoreAuth
	client             *http.Client
	fs                 pluginapi.FileSystem
	oauthBase          string
	libraryBase        string
	catalogBase        string
}

// NewProvider builds the plugin. The file broker is injected by the
// composition; without it the plugin simply cannot see the local Heroic.
func NewProvider(filesystem ...pluginapi.FileSystem) *Provider {
	provider := &Provider{
		client:      &http.Client{Timeout: 20 * time.Second},
		oauthBase:   epicOAuthBase,
		libraryBase: epicLibraryBase,
		catalogBase: epicCatalogBase,
	}
	if len(filesystem) > 0 {
		provider.fs = filesystem[0]
	}
	return provider
}

// SetFileSystem receives the broker only after the manifest declared
// CapabilityFileSystem.
func (p *Provider) SetFileSystem(filesystem pluginapi.FileSystem) {
	if filesystem != nil {
		p.fs = filesystem
	}
}

func (p *Provider) ApplicationRequirements() []store.ApplicationSpec {
	return []store.ApplicationSpec{
		{
			ID: heroicApp, Name: "Heroic",
			Binaries: []string{"heroic", "heroic-games-launcher"},
			Flatpak:  "com.heroicgameslauncher.hgl", Scheme: "heroic",
		},
		{ID: legendaryApp, Name: "Legendary", Binaries: []string{"legendary"}},
	}
}

func (p *Provider) SetApplicationCommand(resolve store.ApplicationCommand) {
	p.applicationCommand = resolve
}

// CompatibilityToolDirectories exposes the Proton/Wine managed by Heroic.
func (p *Provider) CompatibilityToolDirectories() []string {
	return heroic.ProtonDirectories()
}

func (e *Provider) ID() string { return "epic" }

func (e *Provider) Name() string { return "Epic Games Store" }

func (e *Provider) loginSpec() store.WebLoginSpec {
	redirect := "https://www.epicgames.com/id/api/redirect?clientId=" +
		epicClientID + "&responseType=code"
	return store.WebLoginSpec{
		URL:               "https://www.epicgames.com/id/login?redirectUrl=" + url.QueryEscape(redirect),
		TokenCookies:      []string{"EPIC_BEARER_TOKEN"},
		RedirectURLPrefix: "https://www.epicgames.com/id/api/redirect",
	}
}

func (e *Provider) UseCredentials(_ context.Context, auth store.Credentials) error {
	if auth.AccessToken == "" {
		return fmt.Errorf("epic: access token is required")
	}
	auth.Cookies = ""
	e.auth = auth
	return nil
}

func (e *Provider) IsAuthenticated() bool {
	return e.auth.AccessToken != ""
}

// UpdatedCredentials returns the current tokens (they may have been renewed by the Core).
func (e *Provider) UpdatedCredentials() store.Credentials { return e.auth }

func (e *Provider) codeExchangeSpec() loginflow.CodeExchange {
	return loginflow.CodeExchange{
		URL:             e.oauthBase + "/account/api/oauth/token",
		HTTPMethod:      http.MethodPost,
		ClientID:        epicClientID,
		ClientSecret:    epicClientSecret,
		BasicAuth:       true,
		ExtraParameters: map[string]string{"token_type": "eg1"},
	}
}

// Login opens Epic's login page and exchanges the authorization code itself.
func (e *Provider) Login(ctx context.Context, ui store.LoginUI) (store.Credentials, error) {
	return loginflow.LoginWithCode(ctx, ui, e.Name(), e.loginSpec(), e.codeExchangeSpec(), e.client)
}

// OAuthRefreshSpec lets the Core renew the token without handing the refresh
// token to the plugin.
func (e *Provider) OAuthRefreshSpec() (store.OAuthRefreshSpec, bool) {
	return store.OAuthRefreshSpec{
		URL:             e.oauthBase + "/account/api/oauth/token",
		HTTPMethod:      http.MethodPost,
		ClientID:        epicClientID,
		ClientSecret:    epicClientSecret,
		BasicAuth:       true,
		ExtraParameters: map[string]string{"token_type": "eg1"},
	}, true
}

// ListOwnedGames merges the local library (Heroic/Legendary) with the full
// digital library of the Epic account.
func (e *Provider) ListOwnedGames(ctx context.Context) ([]*gamemodel.Game, error) {
	games := make(map[string]*gamemodel.Game)
	for _, entry := range heroic.EpicLibrary(ctx, e.fs) {
		game := gameFromLocal(entry)
		if !IsLibraryExtra(game) {
			games[game.GameID] = game
		}
	}

	if e.IsAuthenticated() {
		if e.auth.AccessToken == "" {
			return nil, fmt.Errorf("epic: session expired; sign in again")
		}
		digital, err := e.fetchDigitalLibrary(ctx)
		if err != nil {
			return nil, err
		}
		for _, game := range digital {
			if local, ok := games[game.GameID]; ok {
				mergeInstallState(game, local)
			}
			games[game.GameID] = game
		}
	}

	return sortedGames(games), nil
}

// FetchInstalled imports only the games Heroic/Legendary knows about on
// disk, without requiring an Epic login.
func (e *Provider) FetchInstalled(ctx context.Context) ([]*gamemodel.Game, error) {
	entries := heroic.EpicLibrary(ctx, e.fs)
	games := make([]*gamemodel.Game, 0, len(entries))
	for _, entry := range entries {
		if game := gameFromLocal(entry); game.IsInstalled && !IsLibraryExtra(game) {
			games = append(games, game)
		}
	}
	return games, nil
}

type epicRecordList struct {
	Records          []epicRecord `json:"records"`
	ResponseMetadata struct {
		NextCursor string `json:"nextCursor"`
	} `json:"responseMetadata"`
}

type epicRecord struct {
	epicCatalog
	AppName       string       `json:"appName"`
	CatalogItemID string       `json:"catalogItemId"`
	ProductName   string       `json:"productName"`
	Namespace     string       `json:"namespace"`
	SandboxType   string       `json:"sandboxType"`
	Country       string       `json:"country"`
	Metadata      *epicCatalog `json:"metadata"`
	CatalogItem   *epicCatalog `json:"catalogItem"`
}

type epicCatalog struct {
	Title           string                  `json:"title"`
	Description     string                  `json:"description"`
	LongDescription string                  `json:"longDescription"`
	Developer       string                  `json:"developer"`
	KeyImages       []heroic.Artwork        `json:"keyImages"`
	ItemType        string                  `json:"itemType"`
	MainGameItem    *struct{ ID string }    `json:"mainGameItem"`
	Categories      []struct{ Path string } `json:"categories"`
}

func (item *epicCatalog) isExtra() bool {
	switch strings.ToUpper(item.ItemType) {
	case "SUBSCRIPTION", "CONSUMABLE", "CURRENCY", "DLC":
		return true
	}
	if item.MainGameItem != nil && item.MainGameItem.ID != "" {
		return true
	}
	for _, category := range item.Categories {
		switch strings.ToLower(category.Path) {
		case "addons", "games/addons", "dlc", "points", "virtualcurrency", "assets", "plugins", "engine", "mods", "soundtracks":
			return true
		}
	}
	return false
}

func opaqueTitle(value string) bool {
	value = strings.ReplaceAll(strings.TrimSpace(value), "-", "")
	if len(value) != 32 {
		return false
	}
	_, err := hex.DecodeString(value)
	return err == nil
}

// IsLibraryExtra also recognizes service names already imported by older builds.
// IsLibraryExtra applies the classification through the LibraryClassifier contract.
func (p *Provider) IsLibraryExtra(game *gamemodel.Game) bool {
	return IsLibraryExtra(game)
}

// IsUnresolvedImport applies the check through the UnresolvedImportChecker contract.
func (p *Provider) IsUnresolvedImport(game *gamemodel.Game) bool {
	return IsUnresolvedImport(game)
}

func IsLibraryExtra(game *gamemodel.Game) bool {
	return game.PluginID == "epic" && !game.IsCustomGame && isServiceEntry(game.Name, game.GameID)
}

func isServiceEntry(name, id string) bool {
	title := strings.ToLower(strings.TrimSpace(name))
	switch title {
	case "live", "ue marketplace", "unreal engine", "twinmotion", "fab-listing-live":
		return true
	}
	return strings.HasPrefix(strings.ToLower(strings.TrimSpace(id)), "metahumansample_") ||
		strings.HasSuffix(title, " production")
}

// IsUnresolvedImport hides legacy cloud placeholders while a new sync obtains
// their storefront names. The existing rows remain available to update in place.
func IsUnresolvedImport(game *gamemodel.Game) bool {
	return game.PluginID == "epic" && !game.IsInstalled &&
		(game.Name == "" || (game.Name == game.GameID && game.Description == "" &&
			game.CoverImage == "" && game.BackgroundImage == ""))
}

func (e *Provider) fetchDigitalLibrary(ctx context.Context) ([]*gamemodel.Game, error) {
	var records []epicRecord
	cursor := ""
	seen := make(map[string]bool)

	for {
		endpoint := e.libraryBase + "/library/api/public/items?includeMetadata=true"
		if cursor != "" {
			endpoint += "&cursor=" + url.QueryEscape(cursor)
		}

		req, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint, nil)
		if err != nil {
			return nil, err
		}
		req.Header.Set("Authorization", "bearer "+e.auth.AccessToken)

		resp, err := e.client.Do(req)
		if err != nil {
			return nil, fmt.Errorf("epic library: %w", err)
		}
		body, readErr := io.ReadAll(resp.Body)
		resp.Body.Close()
		if readErr != nil {
			return nil, readErr
		}
		if resp.StatusCode != http.StatusOK {
			return nil, fmt.Errorf("epic library retornou status %d: %s",
				resp.StatusCode, strings.TrimSpace(string(body)))
		}

		var page epicRecordList
		if err := json.Unmarshal(body, &page); err != nil {
			return nil, err
		}
		records = append(records, page.Records...)

		next := page.ResponseMetadata.NextCursor
		if next == "" || seen[next] {
			break
		}
		seen[next] = true
		cursor = next
	}

	var games []*gamemodel.Game
	var unresolved []epicRecord
	for _, record := range records {
		if game := gameFromRecord(record); game != nil {
			games = append(games, game)
		} else if strings.TrimSpace(record.Namespace) != "" && strings.TrimSpace(record.CatalogItemID) != "" && record.isGameCandidate() {
			unresolved = append(unresolved, record)
		}
	}
	resolved, err := e.resolveCatalog(ctx, unresolved)
	if err != nil {
		return nil, err
	}
	return append(games, resolved...), nil
}

func (record epicRecord) isGameCandidate() bool {
	gameID := strings.TrimSpace(record.AppName)
	if gameID == "" || gameID == "1" || strings.EqualFold(record.Namespace, "ue") ||
		strings.EqualFold(record.Namespace, "fab") || strings.EqualFold(record.SandboxType, "private") ||
		isServiceEntry("", gameID) {
		return false
	}
	for _, catalog := range record.catalogEntries() {
		if catalog != nil && catalog.isExtra() {
			return false
		}
	}
	return true
}

func (record *epicRecord) catalogEntries() [3]*epicCatalog {
	return [3]*epicCatalog{record.CatalogItem, record.Metadata, &record.epicCatalog}
}

func gameFromRecord(record epicRecord) *gamemodel.Game {
	if !record.isGameCandidate() {
		return nil
	}
	gameID := strings.TrimSpace(record.AppName)
	var name, description, developer string
	var images []heroic.Artwork
	for _, catalog := range record.catalogEntries() {
		if catalog == nil {
			continue
		}
		title := strings.TrimSpace(catalog.Title)
		if name == "" && !opaqueTitle(title) && !isServiceEntry(title, gameID) {
			name = title
		}
		if description == "" {
			description = catalog.Description
			if description == "" {
				description = catalog.LongDescription
			}
		}
		if developer == "" {
			developer = catalog.Developer
		}
		if len(images) == 0 {
			images = catalog.KeyImages
		}
	}
	if name == "" {
		name = strings.TrimSpace(record.ProductName)
	}
	if name == "" || opaqueTitle(name) || isServiceEntry(name, gameID) {
		return nil
	}

	game := &gamemodel.Game{
		GameID:          gameID,
		PluginID:        "epic",
		Source:          "Epic",
		Name:            name,
		SortingName:     name,
		CoverImage:      heroic.ImageURL(images, epicCoverTypes, "OfferImageTall"),
		BackgroundImage: heroic.ImageURL(images, epicBackgroundTypes, "DieselStoreFrontWide", "OfferImageWide"),
		Description:     description,
		Platforms:       []string{"PC (Windows)"},
	}
	if developer != "" {
		game.Developers = []string{developer}
	}
	return game
}

func gameFromLocal(entry *heroic.GameEntry) *gamemodel.Game {
	platforms := []string{"PC (Windows)"}
	if entry.GameInstall != nil && strings.EqualFold(entry.GameInstall.Platform, "linux") {
		platforms = []string{"PC (Linux)"}
	}

	game := &gamemodel.Game{
		GameID:          entry.AppName,
		PluginID:        "epic",
		Source:          "Epic",
		Name:            entry.Title,
		SortingName:     entry.Title,
		CoverImage:      entry.Cover(),
		BackgroundImage: entry.Background(),
		Platforms:       platforms,
	}

	if entry.Installed() {
		game.IsInstalled = true
		game.InstallDirectory = entry.GameInstall.Path
		game.InstallSize = entry.GameInstall.Size
	}
	return game
}

func mergeInstallState(dst, local *gamemodel.Game) {
	dst.IsInstalled = local.IsInstalled
	dst.InstallDirectory = local.InstallDirectory
	dst.InstallSize = local.InstallSize
	if dst.Name == "" {
		dst.Name = local.Name
		dst.SortingName = local.SortingName
	}
	if dst.CoverImage == "" {
		dst.CoverImage = local.CoverImage
	}
	if dst.BackgroundImage == "" {
		dst.BackgroundImage = local.BackgroundImage
	}
	for _, platform := range local.Platforms {
		ensurePlatform(dst, platform)
	}
}

func ensurePlatform(game *gamemodel.Game, platform string) {
	for _, existing := range game.Platforms {
		if existing == platform {
			return
		}
	}
	game.Platforms = append(game.Platforms, platform)
}

func sortedGames(games map[string]*gamemodel.Game) []*gamemodel.Game {
	result := make([]*gamemodel.Game, 0, len(games))
	for _, game := range games {
		result = append(result, game)
	}
	sort.Slice(result, func(i, j int) bool {
		return strings.ToLower(result[i].Name) < strings.ToLower(result[j].Name)
	})
	return result
}

func (e *Provider) LaunchCommand(game *gamemodel.Game) (string, []string, error) {
	if game == nil || game.GameID == "" {
		return "", nil, fmt.Errorf("epic: game without app_name")
	}

	if e.applicationCommand != nil {
		if command, args, found := e.applicationCommand(heroicApp, heroic.LaunchURI("legendary", game.GameID)); found {
			return command, args, nil
		}
		if command, args, found := e.applicationCommand(legendaryApp, "launch", game.GameID); found {
			return command, args, nil
		}
	}
	return "", nil, fmt.Errorf("epic: install Heroic Games Launcher or Legendary to launch games")
}

// LocateInstall answers the Core where Heroic stored the game. The plugin uses
// the file broker; no other package reads the disk on its own.
func (e *Provider) LocateInstall(gameID string) (store.InstallInfo, bool) {
	install := heroic.InstallFor(context.Background(), e.fs, gameID)
	if install == nil {
		return store.InstallInfo{}, false
	}
	return store.InstallInfo{
		InstallDirectory: install.Path,
		Executable:       install.Executable,
		Platform:         install.Platform,
	}, true
}

func (e *Provider) InstallCommand(game *gamemodel.Game) (string, []string, error) {
	if game == nil || game.GameID == "" {
		return "", nil, fmt.Errorf("epic: game without app_name")
	}
	if e.applicationCommand != nil {
		if command, args, found := e.applicationCommand(legendaryApp, "install", game.GameID, "--yes"); found {
			return command, args, nil
		}
	}
	return "", nil, fmt.Errorf("epic: installation requires the Legendary CLI (install it through Heroic)")
}

// Unifiable allows grouping the same title across stores.
func (e *Provider) Unifiable() bool { return true }

// SyncIsAuthoritative: the account listing replaces the previous catalog.
func (e *Provider) SyncIsAuthoritative() bool { return true }

func (e *Provider) UninstallCommand(game *gamemodel.Game) (string, []string, error) {
	if game == nil || game.GameID == "" {
		return "", nil, fmt.Errorf("epic: game without app_name")
	}
	if e.applicationCommand != nil {
		if command, args, found := e.applicationCommand(legendaryApp, "uninstall", game.GameID, "--yes"); found {
			return command, args, nil
		}
	}
	return "", nil, fmt.Errorf("epic: uninstallation requires the Legendary CLI (Heroic does not expose an uninstall URI)")
}
