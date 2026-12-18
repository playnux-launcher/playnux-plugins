// Package heroic reads the local state of the Heroic Games Launcher and of
// Legendary to discover Epic/GOG games installed on Linux, without depending
// on official clients.
package heroic

import (
	"context"
	"encoding/json"
	"fmt"
	"path/filepath"
	"sort"
	"strconv"
	"strings"

	"github.com/playnux/core/plugins/api"
)

// Artwork is a catalog image from Heroic/legendary ({type, url}).
type Artwork struct {
	Type string `json:"type"`
	URL  string `json:"url"`
}

// GameInstall describes a local installation managed by Heroic.
type GameInstall struct {
	Path       string // install folder
	Executable string // relative to the folder (or absolute)
	Size       uint64 // bytes
	Platform   string // "Windows" or "Linux"
	WineBinary string
	WineName   string
	WinePrefix string
}

// ExecutablePath returns the full executable path, when known.
func (i *GameInstall) ExecutablePath() string {
	if i == nil || i.Executable == "" {
		return ""
	}
	if filepath.IsAbs(i.Executable) {
		return i.Executable
	}
	return filepath.Join(i.Path, i.Executable)
}

// GameEntry is a game known by Heroic (installed or only cached).
type GameEntry struct {
	AppName     string
	Title       string
	Runner      string // store in Heroic: "legendary", "gog", ...
	Images      []Artwork
	GameInstall *GameInstall
}

// Installed reports whether the game is present on disk.
func (e *GameEntry) Installed() bool {
	return e != nil && e.GameInstall != nil && e.GameInstall.Path != ""
}

// Cover returns the best available vertical cover.
func (e *GameEntry) Cover() string {
	if e == nil {
		return ""
	}
	if url := ImageURL(e.Images,
		"DieselGameBoxTall", "OfferImageTall", "vertical_cover", "boxArt", "Thumbnail"); url != "" {
		return url
	}
	if len(e.Images) > 0 {
		return NormalizeURL(e.Images[0].URL)
	}
	return ""
}

// Background returns the best available horizontal image.
func (e *GameEntry) Background() string {
	if e == nil {
		return ""
	}
	return ImageURL(e.Images,
		"DieselGameBox", "DieselStoreFrontWide", "OfferImageWide", "horizontal_banner", "background")
}

// ImageURL finds the first image whose type matches the preference list.
func ImageURL(images []Artwork, preferred ...string) string {
	for _, want := range preferred {
		for _, img := range images {
			if strings.EqualFold(img.Type, want) && img.URL != "" {
				return NormalizeURL(img.URL)
			}
		}
	}
	return ""
}

// LaunchURI identifies an installed game for the Heroic client.
func LaunchURI(runner, appName string) string {
	return fmt.Sprintf("heroic://launch/%s/%s", runner, appName)
}

// InstallFor returns the installation configured in Heroic for an app_name. The
// read is done by the Core broker, never by the plugin.
func InstallFor(ctx context.Context, fs pluginapi.FileSystem, appName string) *GameInstall {
	for _, dir := range configDirs(fs) {
		if config, ok := readGamesConfig(ctx, fs, dir)[appName]; ok && config.GameInstall != nil && config.GameInstall.Path != "" {
			return config.GameInstall
		}
	}
	return nil
}

// EpicLibrary reads the Heroic/Legendary cache and the Legendary installations.
func EpicLibrary(ctx context.Context, fs pluginapi.FileSystem) []*GameEntry {
	entries := loadStore(ctx, fs, "legendary_library.json", "legendary")
	mergeLegendaryInstalled(ctx, fs, entries)
	return sortedEntries(entries)
}

// GOGLibrary reads the GOG library cache from Heroic (gogdl).
func GOGLibrary(ctx context.Context, fs pluginapi.FileSystem) []*GameEntry {
	return sortedEntries(loadStore(ctx, fs, "gog_library.json", "gog"))
}

// ── Reading the local files ────────────────────────────────────────────────

func configDirs(fs pluginapi.FileSystem) []string {
	if fs == nil {
		return nil
	}
	home, err := fs.HomeDir()
	if err != nil {
		return nil
	}
	return []string{
		filepath.Join(home, ".config/heroic"),
		filepath.Join(home, ".var/app/com.heroicgameslauncher.hgl/config/heroic"),
	}
}

func loadStore(ctx context.Context, fs pluginapi.FileSystem, cacheFile, storeRunner string) map[string]*GameEntry {
	entries := make(map[string]*GameEntry)

	for _, dir := range configDirs(fs) {
		for _, entry := range readLibrary(ctx, fs, filepath.Join(dir, "store_cache", cacheFile)) {
			if entry.AppName == "" {
				continue
			}
			if existing, ok := entries[entry.AppName]; ok {
				mergeEntry(existing, entry)
				continue
			}
			entries[entry.AppName] = entry
		}
	}

	// GamesConfig stores the real install_path used by Heroic (the store cache
	// may be stale). The same folder is shared by every store, so only add
	// games whose runner belongs to this library.
	for _, dir := range configDirs(fs) {
		for appName, config := range readGamesConfig(ctx, fs, dir) {
			entry, known := entries[appName]
			if !known {
				if !strings.EqualFold(config.Runner, storeRunner) {
					continue
				}
				entry = &GameEntry{AppName: appName, Title: appName, Runner: config.Runner}
				entries[appName] = entry
			}
			if entry.GameInstall == nil || entry.GameInstall.Path == "" {
				entry.GameInstall = config.GameInstall
			}
		}
	}

	return entries
}

func mergeEntry(dst, src *GameEntry) {
	if dst.Title == "" {
		dst.Title = src.Title
	}
	if len(dst.Images) == 0 {
		dst.Images = src.Images
	}
	if !dst.Installed() && src.Installed() {
		dst.GameInstall = src.GameInstall
	}
}

type rawInstall struct {
	InstallPath string     `json:"install_path"`
	Executable  string     `json:"executable"`
	InstallSize flexUint64 `json:"install_size"`
	Platform    string     `json:"platform"`
}

type rawEntry struct {
	AppName     string      `json:"app_name"`
	Title       string      `json:"title"`
	AppTitle    string      `json:"app_title"`
	Runner      string      `json:"runner"`
	GameInstall *rawInstall `json:"install"`
	Images      []Artwork   `json:"images"`
	Extra       *struct {
		Images []Artwork `json:"images"`
	} `json:"extra"`
	Metadata *struct {
		Title     string    `json:"title"`
		KeyImages []Artwork `json:"keyImages"`
	} `json:"metadata"`
}

func readLibrary(ctx context.Context, fs pluginapi.FileSystem, path string) []*GameEntry {
	if fs == nil {
		return nil
	}
	data, err := fs.ReadFile(ctx, path, 0)
	if err != nil {
		return nil
	}

	var list []rawEntry
	if err := json.Unmarshal(data, &list); err != nil {
		// Some older caches are app_name -> GameInfo maps.
		byName := make(map[string]rawEntry)
		if err := json.Unmarshal(data, &byName); err != nil {
			return nil
		}
		for name, raw := range byName {
			if raw.AppName == "" {
				raw.AppName = name
			}
			list = append(list, raw)
		}
	}

	entries := make([]*GameEntry, 0, len(list))
	for _, raw := range list {
		entry := raw.toEntry()
		if entry != nil {
			entries = append(entries, entry)
		}
	}
	return entries
}

func (r rawEntry) toEntry() *GameEntry {
	appName := strings.TrimSpace(r.AppName)
	if appName == "" {
		return nil
	}

	title := r.Title
	if r.AppTitle != "" && (title == "" || title == appName) {
		title = r.AppTitle
	}
	if title == "" && r.Metadata != nil {
		title = r.Metadata.Title
	}
	if title == "" {
		title = appName
	}

	images := r.Images
	if len(images) == 0 && r.Extra != nil {
		images = r.Extra.Images
	}
	if len(images) == 0 && r.Metadata != nil {
		images = r.Metadata.KeyImages
	}

	entry := &GameEntry{AppName: appName, Title: title, Runner: r.Runner, Images: images}
	if r.GameInstall != nil && r.GameInstall.InstallPath != "" {
		entry.GameInstall = &GameInstall{
			Path:       r.GameInstall.InstallPath,
			Executable: r.GameInstall.Executable,
			Size:       uint64(r.GameInstall.InstallSize),
			Platform:   r.GameInstall.Platform,
		}
	}
	return entry
}

type rawGameConfig struct {
	AppName     string `json:"app_name"`
	Title       string `json:"title"`
	Runner      string `json:"runner"`
	WinePrefix  string `json:"winePrefix"`
	WineVersion *struct {
		Bin  string `json:"bin"`
		Name string `json:"name"`
	} `json:"wineVersion"`
	GameInstall *rawInstall `json:"install"`
}

type gameConfig struct {
	Runner      string
	GameInstall *GameInstall
}

func readGamesConfig(ctx context.Context, fs pluginapi.FileSystem, heroicDir string) map[string]*gameConfig {
	result := make(map[string]*gameConfig)
	if fs == nil {
		return result
	}

	files, err := fs.Search(ctx, pluginapi.SearchRequest{
		Roots:      []string{filepath.Join(heroicDir, "GamesConfig")},
		Extensions: []string{".json"},
		MaxDepth:   1,
		Limit:      500,
	})
	if err != nil {
		return result
	}

	for _, file := range files {
		data, err := fs.ReadFile(ctx, file.Path, 0)
		if err != nil {
			continue
		}

		var cfg rawGameConfig
		if err := json.Unmarshal(data, &cfg); err != nil {
			continue
		}
		appName := cfg.AppName
		if appName == "" {
			appName = strings.TrimSuffix(file.Name, ".json")
		}
		if cfg.GameInstall == nil || cfg.GameInstall.InstallPath == "" {
			continue
		}

		install := &GameInstall{
			Path:       cfg.GameInstall.InstallPath,
			Executable: cfg.GameInstall.Executable,
			Size:       uint64(cfg.GameInstall.InstallSize),
			Platform:   cfg.GameInstall.Platform,
			WinePrefix: cfg.WinePrefix,
		}
		if cfg.WineVersion != nil {
			install.WineBinary = cfg.WineVersion.Bin
			install.WineName = cfg.WineVersion.Name
		}
		result[appName] = &gameConfig{Runner: cfg.Runner, GameInstall: install}
	}
	return result
}

func mergeLegendaryInstalled(ctx context.Context, fs pluginapi.FileSystem, entries map[string]*GameEntry) {
	if fs == nil {
		return
	}
	home, err := fs.HomeDir()
	if err != nil {
		return
	}

	paths := []string{
		filepath.Join(home, ".config/legendary/installed.json"),
		filepath.Join(home, ".var/app/com.heroicgameslauncher.hgl/config/legendary/installed.json"),
	}

	for _, path := range paths {
		data, err := fs.ReadFile(ctx, path, 0)
		if err != nil {
			continue
		}

		var installed map[string]struct {
			Title       string     `json:"title"`
			InstallPath string     `json:"install_path"`
			Executable  string     `json:"executable"`
			InstallSize flexUint64 `json:"install_size"`
		}
		if err := json.Unmarshal(data, &installed); err != nil {
			continue
		}

		for appName, raw := range installed {
			if raw.InstallPath == "" {
				continue
			}
			entry, ok := entries[appName]
			if !ok {
				title := raw.Title
				if title == "" {
					title = appName
				}
				entry = &GameEntry{AppName: appName, Title: title}
				entries[appName] = entry
			}
			if !entry.Installed() {
				entry.GameInstall = &GameInstall{
					Path:       raw.InstallPath,
					Executable: raw.Executable,
					Size:       uint64(raw.InstallSize),
					Platform:   "Windows",
				}
			}
		}
	}
}

func sortedEntries(entries map[string]*GameEntry) []*GameEntry {
	result := make([]*GameEntry, 0, len(entries))
	for _, entry := range entries {
		result = append(result, entry)
	}
	sort.Slice(result, func(i, j int) bool {
		return strings.ToLower(result[i].Title) < strings.ToLower(result[j].Title)
	})
	return result
}

// NormalizeURL completes protocol-relative URLs ("//cdn/...") returned by GOG.
func NormalizeURL(raw string) string {
	if strings.HasPrefix(raw, "//") {
		return "https:" + raw
	}
	return raw
}

// flexUint64 accepts numbers or strings (Heroic saves install_size as a string).
type flexUint64 uint64

func (f *flexUint64) UnmarshalJSON(data []byte) error {
	value := strings.TrimSpace(string(data))
	value = strings.Trim(value, `"`)
	if value == "" || value == "null" {
		*f = 0
		return nil
	}
	parsed, err := strconv.ParseUint(value, 10, 64)
	if err != nil {
		return err
	}
	*f = flexUint64(parsed)
	return nil
}
