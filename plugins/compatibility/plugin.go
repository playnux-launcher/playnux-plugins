package main

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"sort"
	"strconv"
	"strings"

	"github.com/playnux/core/plugins/api"
	plugins "github.com/playnux/plugins"
)

const pluginID = "compatibility"

type Plugin struct {
	gameData pluginapi.GameDataAPI
}

func newPlugin() *Plugin { return &Plugin{} }

func (p *Plugin) SetGameDataAPI(api pluginapi.GameDataAPI) { p.gameData = api }

func (*Plugin) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:      pluginapi.SupportedAPIVersion,
		APIMinorVersion: pluginapi.SupportedAPIMinorVersion,
		ID:              pluginID,
		Name:            "Compatibility",
		Version:         plugins.Version(pluginID),
		Description:     "Choose the store's normal launch command or save a direct Proton/Wine command.",
		Kind:            pluginapi.KindCompatibility,
		Actions: []pluginapi.UIAction{
			{ID: "compatibility.apply", Type: "plugin"},
			{ID: "compatibility.detect-executable", Type: "plugin"},
			{ID: "compatibility.open-store-compatibility", Type: "plugin"},
			{ID: "compatibility.open-runner-manager", Type: "plugin"},
			{ID: "compatibility.list-runners", Type: "search"},
		},
		PropertyTabs: []pluginapi.GamePropertyTab{{
			ID:          "runtime",
			Title:       "Compatibility",
			Description: "Choose how this game starts. Applying store mode clears the override and uses the current command from its source. Direct Proton/Wine mode saves a command in Launch.",
			Page:        "pages/runtime.html",
		}},
		Translations: map[string]map[string]string{"pt-BR": {
			"Compatibility": "Compatibilidade",
			"Choose how this game starts. Applying store mode clears the override and uses the current command from its source. Direct Proton/Wine mode saves a command in Launch.": "Escolha como este jogo inicia. O modo loja limpa a substituição e usa o comando atual da fonte. O modo direto com Proton/Wine salva um comando em Inicialização.",
			"How should this game start?": "Como este jogo deve iniciar?",
			"Use store command":           "Usar comando da loja",
			"Run with Proton":             "Executar com Proton",
			"Run with Wine":               "Executar com Wine",
			"Store mode clears any launch override and uses the current command from the game's source.": "O modo loja limpa qualquer substituição de inicialização e usa o comando atual da fonte do jogo.",
			"Windows game executable (.exe)":        "Executável do jogo Windows (.exe)",
			"Browse…":                               "Procurar…",
			"Required for direct Proton/Wine mode.": "Obrigatório no modo direto Proton/Wine.",
			"Proton version":                        "Versão do Proton",
			"Automatic (newest installed)":          "Automático (mais recente instalado)",
			"Apply compatibility":                   "Aplicar compatibilidade",
			"Install Proton with ProtonUp-Qt":       "Instalar Proton com o ProtonUp-Qt",
			"Refresh installed runners":             "Atualizar lista de runners instalados",
			"Runner list updated.":                  "Lista de runners atualizada.",
			"ProtonUp-Qt could not be opened. Install it with your package manager or Flatpak.": "Não foi possível abrir o ProtonUp-Qt. Instale-o pelo gerenciador de pacotes ou Flatpak.",
			"ProtonUp-Qt opened. Install a runner, then refresh this list.":                     "ProtonUp-Qt aberto. Instale um runner e atualize esta lista.",
			"Open compatibility settings in Steam":                                              "Abrir configurações de compatibilidade na Steam",
			"See the final command in Launch.":                                                  "Veja o comando final em Inicialização.",
			"Compatibility could not be applied.":                                               "Não foi possível aplicar a compatibilidade.",
			"Compatibility applied.":                                                            "Compatibilidade aplicada.",
		}},
	}
}

func (p *Plugin) RunAction(ctx context.Context, actionID string, args json.RawMessage) (json.RawMessage, error) {
	switch actionID {
	case "compatibility.detect-executable":
		var input struct {
			GameID string `json:"game_id"`
		}
		if err := json.Unmarshal(args, &input); err != nil || strings.TrimSpace(input.GameID) == "" {
			return nil, fmt.Errorf("compatibility: game id is required")
		}
		if p.gameData == nil {
			return nil, fmt.Errorf("compatibility: Core game data API was not injected")
		}
		data, err := p.gameData.GetGameData(ctx, input.GameID)
		if err != nil {
			return nil, fmt.Errorf("compatibility: read game data: %w", err)
		}
		executable := rawString(data.Game["executable"])
		if !strings.EqualFold(filepath.Ext(executable), ".exe") {
			executable = findWindowsExecutable(rawString(data.Game["install_directory"]), rawString(data.Game["name"]))
		}
		return json.Marshal(map[string]string{"path": executable})
	case "compatibility.apply":
		var input struct {
			GameID   string                     `json:"game_id"`
			Source   string                     `json:"source"`
			Settings map[string]json.RawMessage `json:"settings"`
		}
		if err := json.Unmarshal(args, &input); err != nil || strings.TrimSpace(input.GameID) == "" {
			return nil, fmt.Errorf("compatibility: game id is required")
		}
		if err := p.applySettings(ctx, input.GameID, input.Source, input.Settings); err != nil {
			return json.Marshal(map[string]any{"applied": false, "error": err.Error()})
		}
		return json.Marshal(map[string]bool{"applied": true})
	case "compatibility.open-store-compatibility":
		var input struct {
			Source   string `json:"source"`
			SourceID string `json:"source_id"`
		}
		if err := json.Unmarshal(args, &input); err != nil {
			return nil, fmt.Errorf("compatibility: invalid action arguments: %w", err)
		}
		if input.Source != "steam" {
			return nil, fmt.Errorf("compatibility: unsupported game source")
		}
		appID := strings.TrimSpace(input.SourceID)
		if _, err := strconv.ParseUint(appID, 10, 64); err != nil || appID == "0" {
			return nil, fmt.Errorf("compatibility: invalid Steam AppID")
		}
		return json.Marshal(map[string]string{"url": "steam://gameproperties/" + appID + "/compatibility"})
	case "compatibility.open-runner-manager":
		if err := openRunnerManager(ctx); err != nil {
			return json.Marshal(map[string]bool{"opened": false})
		}
		return json.Marshal(map[string]bool{"opened": true})
	case "compatibility.list-runners":
		var input struct {
			Query string `json:"query"`
		}
		if len(args) > 0 && string(args) != "null" {
			if err := json.Unmarshal(args, &input); err != nil {
				return nil, fmt.Errorf("compatibility: invalid search arguments: %w", err)
			}
		}
		query := strings.ToLower(strings.TrimSpace(input.Query))
		runners := discoverProtons()
		options := make([]pluginapi.UIOption, 0, len(runners))
		for _, path := range runners {
			name := protonName(path)
			if query != "" && !strings.Contains(strings.ToLower(name), query) {
				continue
			}
			options = append(options, pluginapi.UIOption{ID: path, Title: name, Value: map[string]string{"path": path, "name": name}})
		}
		return json.Marshal(options)
	default:
		return nil, fmt.Errorf("compatibility: unsupported action %q", actionID)
	}
}

func openRunnerManager(ctx context.Context) error {
	for _, name := range []string{"protonup-qt", "ProtonUp-Qt", "protonup_qt"} {
		path, err := exec.LookPath(name)
		if err != nil {
			continue
		}
		return startDetached(path)
	}
	flatpak, err := exec.LookPath("flatpak")
	if err == nil {
		if err := exec.CommandContext(ctx, flatpak, "info", "net.davidotek.pupgui2").Run(); err == nil {
			return startDetached(flatpak, "run", "net.davidotek.pupgui2")
		}
	}
	return fmt.Errorf("ProtonUp-Qt could not be opened. Install it with your package manager or Flatpak.")
}

func startDetached(name string, args ...string) error {
	command := exec.Command(name, args...)
	if err := command.Start(); err != nil {
		return err
	}
	return command.Process.Release()
}

func (p *Plugin) apply(ctx context.Context, gameID, source string) error {
	return p.applySettings(ctx, gameID, source, nil)
}

func (p *Plugin) applySettings(ctx context.Context, gameID, source string, requested map[string]json.RawMessage) error {
	if p.gameData == nil {
		return fmt.Errorf("compatibility: Core game data API was not injected")
	}
	data, err := p.gameData.GetGameData(ctx, gameID)
	if err != nil {
		return fmt.Errorf("compatibility: read game data: %w", err)
	}
	settings := data.Plugins[pluginID].Fields
	if requested != nil {
		settings = requested
	}
	saveSettings := func() error {
		if requested == nil {
			return nil
		}
		_, err := p.gameData.AddGameData(ctx, gameID, pluginapi.GameDataUpdate{Fields: requested})
		return err
	}
	mode := stringSetting(settings, "mode")
	executable := firstNonEmpty(stringSetting(settings, "executable"), rawString(data.Game["executable"]))
	if mode == "" {
		mode = "store"
		if strings.EqualFold(filepath.Ext(executable), ".exe") && (source == "manual" || source == "linux" || source == "emulation") {
			mode = "proton"
		}
	}
	if mode == "store" {
		clear := ""
		_, err := p.gameData.AddGameLaunch(ctx, gameID, pluginapi.GameLaunchUpdate{Command: &clear})
		if err != nil {
			return err
		}
		return saveSettings()
	}
	if mode != "proton" && mode != "wine" {
		return fmt.Errorf("compatibility: unsupported execution mode %q", mode)
	}
	if !strings.EqualFold(filepath.Ext(executable), ".exe") {
		executable = findWindowsExecutable(rawString(data.Game["install_directory"]), rawString(data.Game["name"]))
	}
	if executable == "" || !strings.EqualFold(filepath.Ext(executable), ".exe") {
		return fmt.Errorf("compatibility: select this game's Windows executable")
	}
	if info, statErr := os.Stat(executable); statErr != nil || info.IsDir() {
		return fmt.Errorf("compatibility: executable does not exist: %s", executable)
	}
	arguments := rawStrings(data.Game["arguments"])
	var command []string
	configDir, err := os.UserConfigDir()
	if err != nil {
		return err
	}
	prefix := filepath.Join(configDir, "playnux", "compatdata", stableID(gameID))
	if err := os.MkdirAll(prefix, 0o700); err != nil {
		return err
	}
	env, err := exec.LookPath("env")
	if err != nil {
		return fmt.Errorf("compatibility: env command was not found")
	}
	if mode == "wine" {
		wine, err := exec.LookPath("wine")
		if err != nil {
			return fmt.Errorf("compatibility: system Wine was not found")
		}
		command = append([]string{env, "WINEPREFIX=" + prefix, wine, executable}, arguments...)
	} else {
		proton := stringSetting(settings, "runner_path")
		if proton == "" {
			proton = newestProton()
		}
		info, statErr := os.Stat(proton)
		if statErr != nil || !info.Mode().IsRegular() || info.Mode().Perm()&0111 == 0 {
			return fmt.Errorf("compatibility: Proton runner is missing or not executable")
		}
		command = append([]string{env, "STEAM_COMPAT_DATA_PATH=" + prefix, "STEAM_COMPAT_CLIENT_INSTALL_PATH=" + steamInstallRoot(proton), proton, "run", executable}, arguments...)
	}
	line := formatCommandLine(command)
	_, err = p.gameData.AddGameLaunch(ctx, gameID, pluginapi.GameLaunchUpdate{Command: &line})
	if err != nil {
		return fmt.Errorf("compatibility: save launch command: %w", err)
	}
	return saveSettings()
}

func rawString(value json.RawMessage) string {
	var result string
	_ = json.Unmarshal(value, &result)
	return strings.TrimSpace(result)
}

func rawStrings(value json.RawMessage) []string {
	var result []string
	_ = json.Unmarshal(value, &result)
	return result
}

func formatCommandLine(args []string) string {
	formatted := make([]string, len(args))
	for i, arg := range args {
		if arg != "" && strings.IndexFunc(arg, func(r rune) bool { return strings.ContainsRune(" \t\n\r\\\"'", r) }) < 0 {
			formatted[i] = arg
			continue
		}
		formatted[i] = `"` + strings.NewReplacer(`\`, `\\`, `"`, `\"`).Replace(arg) + `"`
	}
	return strings.Join(formatted, " ")
}

func stringSetting(values map[string]json.RawMessage, key string) string {
	var value string
	if json.Unmarshal(values[key], &value) != nil {
		var object map[string]string
		_ = json.Unmarshal(values[key], &object)
		value = firstNonEmpty(object["path"], object["value"])
	}
	return strings.TrimSpace(value)
}

func firstNonEmpty(values ...string) string {
	for _, value := range values {
		if strings.TrimSpace(value) != "" {
			return strings.TrimSpace(value)
		}
	}
	return ""
}

func stableID(value string) string {
	sum := sha256.Sum256([]byte(value))
	return hex.EncodeToString(sum[:8])
}

func findWindowsExecutable(root, name string) string {
	if root == "" {
		return ""
	}
	var candidates []string
	_ = filepath.WalkDir(root, func(path string, entry os.DirEntry, err error) error {
		if err != nil {
			return nil
		}
		if entry.IsDir() {
			relative, relErr := filepath.Rel(root, path)
			if relErr == nil && strings.Count(relative, string(filepath.Separator)) >= 3 {
				return filepath.SkipDir
			}
			return nil
		}
		if strings.EqualFold(filepath.Ext(path), ".exe") {
			candidates = append(candidates, path)
		}
		return nil
	})
	if len(candidates) == 0 {
		return ""
	}
	normalize := func(value string) string {
		value = strings.ToLower(strings.TrimSuffix(filepath.Base(value), filepath.Ext(value)))
		return regexp.MustCompile(`[^a-z0-9]+`).ReplaceAllString(value, "")
	}
	wanted := normalize(name)
	for _, path := range candidates {
		if wanted != "" && normalize(path) == wanted {
			return path
		}
	}
	for _, path := range candidates {
		if wanted != "" && normalize(path) == wanted+"win64shipping" {
			return path
		}
	}
	if len(candidates) == 1 {
		return candidates[0]
	}
	return ""
}

func newestProton() string {
	runners := discoverProtons()
	if len(runners) == 0 {
		return ""
	}
	return runners[0]
}

func discoverProtons() []string {
	var roots []string
	if data, err := os.UserConfigDir(); err == nil {
		roots = append(roots, filepath.Join(filepath.Dir(data), "Steam"))
	}
	if data, err := os.UserCacheDir(); err == nil {
		roots = append(roots, filepath.Join(filepath.Dir(data), "Steam"))
	}
	if home, err := os.UserHomeDir(); err == nil {
		roots = append(roots,
			filepath.Join(home, ".steam", "steam"),
			filepath.Join(home, ".local", "share", "Steam"),
			filepath.Join(home, ".var", "app", "com.valvesoftware.Steam", ".local", "share", "Steam"),
			filepath.Join(home, ".config", "heroic", "tools", "proton"),
			filepath.Join(home, ".var", "app", "com.heroicgameslauncher.hgl", "config", "heroic", "tools", "proton"),
		)
	}
	foundSet := make(map[string]bool)
	for _, root := range roots {
		for _, relative := range []string{".", filepath.Join("steamapps", "common"), "compatibilitytools.d"} {
			searchRoot := filepath.Join(root, relative)
			entries, err := os.ReadDir(searchRoot)
			if err != nil {
				continue
			}
			for _, entry := range entries {
				if !strings.Contains(strings.ToLower(entry.Name()), "proton") {
					continue
				}
				for _, candidate := range []string{filepath.Join(searchRoot, entry.Name(), "proton")} {
					if info, err := os.Stat(candidate); err == nil && info.Mode().IsRegular() && info.Mode().Perm()&0111 != 0 {
						foundSet[candidate] = true
						break
					}
				}
			}
		}
	}
	found := make([]string, 0, len(foundSet))
	for path := range foundSet {
		found = append(found, path)
	}
	sort.Slice(found, func(i, j int) bool { return newerProton(protonName(found[i]), protonName(found[j])) })
	return found
}

var versionNumber = regexp.MustCompile(`[0-9]+`)

func newerProton(left, right string) bool {
	a, b := versionNumber.FindAllString(left, -1), versionNumber.FindAllString(right, -1)
	for i := 0; i < len(a) && i < len(b); i++ {
		av, _ := strconv.Atoi(a[i])
		bv, _ := strconv.Atoi(b[i])
		if av != bv {
			return av > bv
		}
	}
	if len(a) != len(b) {
		return len(a) > len(b)
	}
	return left > right
}

func protonName(path string) string {
	dir := filepath.Base(filepath.Dir(path))
	if strings.EqualFold(filepath.Base(path), "wine") {
		dir = filepath.Base(filepath.Dir(filepath.Dir(filepath.Dir(path))))
	}
	return dir
}

func steamInstallRoot(proton string) string {
	path := filepath.Clean(proton)
	parts := strings.Split(path, string(filepath.Separator))
	for i := 0; i+1 < len(parts); i++ {
		if parts[i] == "tools" && parts[i+1] == "proton" {
			// Heroic stores Proton under <config>/tools/proton/<runner>. Proton
			// uses the client root for runtime discovery; use Heroic's config root
			// instead of emitting an empty STEAM_COMPAT_CLIENT_INSTALL_PATH.
			return filepath.Join(string(filepath.Separator), filepath.Join(parts[:i]...))
		}
	}
	for {
		base := filepath.Base(path)
		if base == "steamapps" || base == "compatibilitytools.d" {
			return filepath.Dir(path)
		}
		parent := filepath.Dir(path)
		if parent == path {
			break
		}
		path = parent
	}
	return ""
}
