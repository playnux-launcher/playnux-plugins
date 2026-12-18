package gog

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	gamemodel "github.com/playnux/core/game"
	"github.com/playnux/core/plugins/api"
	"github.com/playnux/core/sources/contracts"
	"github.com/playnux/plugins/shared/heroic"
	"github.com/playnux/plugins/shared/loginflow"
)

// Public credentials of the Galaxy client (used by GOGdl, Heroic, Minigalaxy,
// and lgogdownloader for more than a decade).
const (
	gogClientID     = "46899977096215655"
	gogClientSecret = "9d85c43b1482497dbbce61f6e4aa173a433796eeae2ca8c5f6129f2dc4de46d9"
	gogRedirectURI  = "https://embed.gog.com/on_login_success?origin=client"

	gogAuthBase  = "https://auth.gog.com"
	gogEmbedBase = "https://embed.gog.com"

	heroicApp store.ApplicationID = "heroic"
	wineApp   store.ApplicationID = "wine"
)

type Provider struct {
	applicationCommand store.ApplicationCommand
	auth               store.StoreAuth
	client             *http.Client
	fs                 pluginapi.FileSystem
	authBase           string
	embedBase          string
	productBase        string
}

// NewProvider builds the plugin. The file broker is injected by the
// composition; without it the plugin simply cannot see the local Heroic.
func NewProvider(filesystem ...pluginapi.FileSystem) *Provider {
	provider := &Provider{
		client:      &http.Client{Timeout: 20 * time.Second},
		authBase:    gogAuthBase,
		embedBase:   gogEmbedBase,
		productBase: "https://api.gog.com",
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
		{ID: wineApp, Name: "Wine", Binaries: []string{"wine"}},
	}
}

func (p *Provider) SetApplicationCommand(resolve store.ApplicationCommand) {
	p.applicationCommand = resolve
}

// CompatibilityToolDirectories exposes the Proton/Wine managed by Heroic.
func (p *Provider) CompatibilityToolDirectories() []string {
	return heroic.ProtonDirectories()
}

func (g *Provider) ID() string { return "gog" }

func (g *Provider) Name() string { return "GOG Galaxy" }

func (g *Provider) loginSpec() store.WebLoginSpec {
	return store.WebLoginSpec{
		URL: g.authBase + "/auth?client_id=" + gogClientID +
			"&redirect_uri=" + url.QueryEscape(gogRedirectURI) +
			"&response_type=code&layout=galaxy",
		RedirectURLPrefix: "https://embed.gog.com/on_login_success",
	}
}

func (g *Provider) UseCredentials(_ context.Context, auth store.Credentials) error {
	if auth.AccessToken == "" {
		return fmt.Errorf("gog: access token is required")
	}
	auth.Cookies = ""
	g.auth = auth
	return nil
}

func (g *Provider) IsAuthenticated() bool {
	return g.auth.AccessToken != ""
}

// UpdatedCredentials returns the current tokens (they may have been renewed by the Core).
func (g *Provider) UpdatedCredentials() store.Credentials { return g.auth }

func (g *Provider) codeExchangeSpec() loginflow.CodeExchange {
	return loginflow.CodeExchange{
		URL:          g.authBase + "/token",
		HTTPMethod:   http.MethodGet,
		ClientID:     gogClientID,
		ClientSecret: gogClientSecret,
		RedirectURI:  gogRedirectURI,
	}
}

// Login opens GOG's login page and exchanges the code itself.
func (g *Provider) Login(ctx context.Context, ui store.LoginUI) (store.Credentials, error) {
	return loginflow.LoginWithCode(ctx, ui, g.Name(), g.loginSpec(), g.codeExchangeSpec(), g.client)
}

// OAuthRefreshSpec lets the Core renew the token without handing the refresh
// token to the plugin.
func (g *Provider) OAuthRefreshSpec() (store.OAuthRefreshSpec, bool) {
	return store.OAuthRefreshSpec{
		URL:          g.authBase + "/token",
		HTTPMethod:   http.MethodGet,
		ClientID:     gogClientID,
		ClientSecret: gogClientSecret,
	}, true
}

// ListOwnedGames merges the games installed/cached in Heroic with every product
// of the digital account (GET /user/data/games).
func (g *Provider) ListOwnedGames(ctx context.Context) ([]*gamemodel.Game, error) {
	games := make(map[string]*gamemodel.Game)
	for _, entry := range heroic.GOGLibrary(ctx, g.fs) {
		game := gameFromLocal(entry)
		if !IsLibraryExtra(game) {
			games[game.GameID] = game
		}
	}

	if !g.IsAuthenticated() {
		return sortedGames(games), nil
	}
	if g.auth.AccessToken == "" {
		return nil, fmt.Errorf("gog: session expired; sign in again")
	}

	owned, err := g.ownedGameIDs(ctx)
	if err != nil {
		return nil, err
	}

	details, detailErr := g.fetchDetails(ctx, owned)
	if detailErr != nil && len(details) == 0 {
		return nil, detailErr
	}
	for id, detail := range details {
		game := gameFromRecord(id, detail)
		if game == nil {
			continue
		}
		if local, ok := games[id]; ok {
			mergeInstallState(game, local)
		}
		games[id] = game
	}

	return sortedGames(games), nil
}

// FetchInstalled imports only the local library known by Heroic, without
// requiring a GOG token.
func (g *Provider) FetchInstalled(ctx context.Context) ([]*gamemodel.Game, error) {
	entries := heroic.GOGLibrary(ctx, g.fs)
	games := make([]*gamemodel.Game, 0, len(entries))
	for _, entry := range entries {
		if game := gameFromLocal(entry); game.IsInstalled && !IsLibraryExtra(game) {
			games = append(games, game)
		}
	}
	return games, nil
}

func (g *Provider) ownedGameIDs(ctx context.Context) ([]string, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet,
		g.embedBase+"/user/data/games", nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Authorization", "Bearer "+g.auth.AccessToken)

	resp, err := g.client.Do(req)
	if err != nil {
		return nil, fmt.Errorf("gog library: %w", err)
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, err
	}
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("gog library returned status %d: %s",
			resp.StatusCode, strings.TrimSpace(string(body)))
	}

	var owned struct {
		Owned []int64 `json:"owned"`
	}
	if err := json.Unmarshal(body, &owned); err != nil {
		return nil, err
	}

	ids := make([]string, 0, len(owned.Owned))
	for _, id := range owned.Owned {
		ids = append(ids, strconv.FormatInt(id, 10))
	}
	return ids, nil
}

type gogDetails struct {
	Title            string `json:"title"`
	ProductType      string `json:"productType"`
	IsDLC            bool   `json:"isDlc"`
	Artwork          string `json:"image"`
	BackgroundImage  string `json:"backgroundImage"`
	Description      string `json:"description"`
	ReleaseTimestamp int64  `json:"releaseTimestamp"`
	Genres           []struct {
		Name string `json:"name"`
	} `json:"genres"`
	Developers []struct {
		Name string `json:"name"`
	} `json:"developers"`
	Publishers []struct {
		Name string `json:"name"`
	} `json:"publishers"`
}

// fetchDetails fetches the details in parallel (at most 8 requests) so a
// large library does not turn into hundreds of sequential calls.
func (g *Provider) fetchDetails(ctx context.Context, ids []string) (map[string]*gogDetails, error) {
	results := make(map[string]*gogDetails)
	if len(ids) == 0 {
		return results, nil
	}

	sem := make(chan struct{}, 8)
	var wg sync.WaitGroup
	var mu sync.Mutex
	var firstErr error

	for _, id := range ids {
		wg.Add(1)
		go func(id string) {
			defer wg.Done()
			select {
			case sem <- struct{}{}:
				defer func() { <-sem }()
			case <-ctx.Done():
				return
			}

			details, err := g.gameDetails(ctx, id)
			if err != nil || details.ProductType == "" {
				if product, catalogErr := g.productDetails(ctx, id); catalogErr == nil {
					if err != nil {
						details, err = product, nil
					} else {
						details.ProductType = product.ProductType
						if goodTitle(product.Title, id) {
							details.Title = product.Title
						}
						if details.Artwork == "" {
							details.Artwork = product.Artwork
						}
						if details.BackgroundImage == "" {
							details.BackgroundImage = product.BackgroundImage
						}
					}
				}
			}
			mu.Lock()
			defer mu.Unlock()
			if err != nil {
				if firstErr == nil {
					firstErr = err
				}
				return
			}
			results[id] = details
		}(id)
	}
	wg.Wait()

	if err := ctx.Err(); err != nil {
		return results, err
	}
	return results, firstErr
}

func (g *Provider) gameDetails(ctx context.Context, id string) (*gogDetails, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet,
		g.embedBase+"/account/gameDetails/"+url.PathEscape(id)+".json", nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Authorization", "Bearer "+g.auth.AccessToken)

	resp, err := g.client.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("gog gameDetails %s returned status %d", id, resp.StatusCode)
	}

	var details gogDetails
	if err := json.NewDecoder(resp.Body).Decode(&details); err != nil {
		return nil, err
	}
	return &details, nil
}

func (g *Provider) productDetails(ctx context.Context, id string) (*gogDetails, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, g.productBase+"/products/"+url.PathEscape(id), nil)
	if err != nil {
		return nil, err
	}
	response, err := g.client.Do(req)
	if err != nil {
		return nil, err
	}
	defer response.Body.Close()
	if response.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("GOG catalogue: status %d", response.StatusCode)
	}
	var product struct {
		Title       string `json:"title"`
		GameType    string `json:"game_type"`
		ProductType string `json:"productType"`
		Images      struct {
			BoxArt     string `json:"boxArt"`
			Background string `json:"background"`
		} `json:"images"`
	}
	if err := json.NewDecoder(io.LimitReader(response.Body, 4<<20)).Decode(&product); err != nil {
		return nil, err
	}
	kind := product.GameType
	if kind == "" {
		kind = product.ProductType
	}
	return &gogDetails{Title: product.Title, ProductType: kind, Artwork: product.Images.BoxArt,
		BackgroundImage: product.Images.Background}, nil
}

func goodTitle(name, id string) bool {
	title := strings.TrimSpace(name)
	return title != "" && title != id
}

func isExtraTitle(name string) bool {
	title := strings.ToLower(strings.TrimSpace(name))
	for _, suffix := range []string{" soundtrack", " original soundtrack", " (soundtrack)", " - soundtrack", " artbook", " art book", " digital extras", " bonus content", " goodies"} {
		if strings.HasSuffix(title, suffix) {
			return true
		}
	}
	return false
}

// IsLibraryExtra applies the classification through the LibraryClassifier contract.
func (p *Provider) IsLibraryExtra(game *gamemodel.Game) bool {
	return IsLibraryExtra(game)
}

func IsLibraryExtra(game *gamemodel.Game) bool {
	return game.PluginID == "gog" && !game.IsCustomGame && !game.IsInstalled &&
		(!goodTitle(game.Name, game.GameID) || isExtraTitle(game.Name))
}

func gameFromRecord(id string, details *gogDetails) *gamemodel.Game {
	name := strings.TrimSpace(details.Title)
	if !goodTitle(name, id) || isExtraTitle(name) || details.IsDLC {
		return nil
	}
	switch strings.ToLower(details.ProductType) {
	case "dlc", "bonus", "soundtrack", "movie", "video", "extra", "pack":
		return nil
	}

	game := &gamemodel.Game{
		GameID:          id,
		PluginID:        "gog",
		Source:          "GOG",
		Name:            name,
		SortingName:     name,
		CoverImage:      heroic.NormalizeURL(details.Artwork),
		BackgroundImage: heroic.NormalizeURL(details.BackgroundImage),
		Description:     details.Description,
		Platforms:       []string{"PC (Windows)"},
	}

	if details.ReleaseTimestamp > 0 {
		release := time.Unix(details.ReleaseTimestamp, 0)
		game.ReleaseDate = &release
		game.ReleaseYear = release.Year()
	}
	for _, genre := range details.Genres {
		if genre.Name != "" {
			game.Genres = append(game.Genres, genre.Name)
		}
	}
	for _, developer := range details.Developers {
		if developer.Name != "" {
			game.Developers = append(game.Developers, developer.Name)
		}
	}
	for _, publisher := range details.Publishers {
		if publisher.Name != "" {
			game.Publishers = append(game.Publishers, publisher.Name)
		}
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
		PluginID:        "gog",
		Source:          "GOG",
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

func (g *Provider) LaunchCommand(game *gamemodel.Game) (string, []string, error) {
	if game == nil || game.GameID == "" {
		return "", nil, fmt.Errorf("gog: game without product id")
	}

	if g.applicationCommand != nil {
		if command, args, found := g.applicationCommand(heroicApp, heroic.LaunchURI("gog", game.GameID)); found {
			return command, args, nil
		}
	}

	// Fallback: native Linux build installed without Heroic.
	if install := heroic.InstallFor(context.Background(), g.fs, game.GameID); install != nil && strings.EqualFold(install.Platform, "linux") {
		if executable := install.ExecutablePath(); executable != "" {
			return executable, nil, nil
		}
	}
	return "", nil, fmt.Errorf("gog: install Heroic Games Launcher to launch GOG games on Linux")
}

// LocateInstall answers the Core where Heroic stored the game.
func (g *Provider) LocateInstall(gameID string) (store.InstallInfo, bool) {
	install := heroic.InstallFor(context.Background(), g.fs, gameID)
	if install == nil {
		return store.InstallInfo{}, false
	}
	return store.InstallInfo{
		InstallDirectory: install.Path,
		Executable:       install.Executable,
		Platform:         install.Platform,
	}, true
}

func (g *Provider) InstallCommand(game *gamemodel.Game) (string, []string, error) {
	if game == nil || game.GameID == "" {
		return "", nil, fmt.Errorf("gog: game without product id")
	}
	return "", nil, fmt.Errorf("gog: install the game through the Heroic Games Launcher")
}

// Unifiable allows grouping the same title across stores.
func (g *Provider) Unifiable() bool { return true }

// SyncIsAuthoritative: the list of owned products replaces the previous one.
func (g *Provider) SyncIsAuthoritative() bool { return true }

func (g *Provider) UninstallCommand(game *gamemodel.Game) (string, []string, error) {
	if game == nil || game.GameID == "" {
		return "", nil, fmt.Errorf("gog: game without product id")
	}

	install := heroic.InstallFor(context.Background(), g.fs, game.GameID)
	dir := ""
	if install != nil {
		dir = install.Path
	}
	if dir == "" && game.IsInstalled {
		dir = game.InstallDirectory
	}
	if dir == "" {
		return "", nil, fmt.Errorf("gog: game is not installed")
	}

	uninstaller := g.findUninstaller(dir)
	if uninstaller == "" {
		return "", nil, fmt.Errorf("gog: no uninstaller found in %s (remove it through Heroic)", dir)
	}

	wineBinary := ""
	if install != nil {
		wineBinary = install.WineBinary
	}
	if wineBinary == "" {
		found := false
		if g.applicationCommand != nil {
			wineBinary, _, found = g.applicationCommand(wineApp)
		}
		if !found {
			return "", nil, fmt.Errorf("gog: Wine was not found to run the uninstaller")
		}
	}

	if install != nil && install.WinePrefix != "" {
		return "env", []string{
			"WINEPREFIX=" + install.WinePrefix,
			wineBinary,
			uninstaller,
		}, nil
	}
	return wineBinary, []string{uninstaller}, nil
}

// findUninstaller asks the Core broker for the known uninstaller names. The
// plugin does not open the directory on its own.
func (g *Provider) findUninstaller(dir string) string {
	if g.fs == nil {
		return ""
	}
	files, err := g.fs.Search(context.Background(), pluginapi.SearchRequest{
		Roots:    []string{dir},
		Names:    []string{"unins000.exe", "unins001.exe", "uninstall.exe", "uninstaller.exe"},
		MaxDepth: 1,
		Limit:    4,
	})
	if err != nil || len(files) == 0 {
		return ""
	}
	return files[0].Path
}
