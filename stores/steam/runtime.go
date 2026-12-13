package steam

import (
	"io"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"

	gamemodel "github.com/playnux/core/game"
	"github.com/playnux/core/runner/wine"
	"github.com/playnux/core/sources/contracts"
)

// Runtime explains how Steam will start the game, including the Proton used in
// the last run. The Core only renders the text; it does not read config.vdf or
// compatdata.
func (p *Provider) Runtime(game *gamemodel.Game) store.RuntimeReport {
	report := store.RuntimeReport{Configured: p.configuredRuntime(game)}
	report.Automatic = report.Configured
	report.LastUsed = p.lastProton(game)
	return report
}

func (p *Provider) configuredRuntime(game *gamemodel.Game) string {
	if name := p.runtimeOverride(game.GameID); name != "" {
		return steamToolLabel(name)
	}
	switch installedPlatform(game) {
	case "linux":
		return "Native Linux"
	case "windows":
		if name := p.runtimeOverride("0"); name != "" {
			return steamToolLabel(name) + " (global preference)"
		}
		return "Windows · Steam selects Proton at launch"
	}
	return "Steam · launch mode undetected"
}

func (p *Provider) lastProton(game *gamemodel.Game) string {
	if _, err := strconv.ParseUint(game.GameID, 10, 32); err != nil {
		return ""
	}
	for _, library := range p.LibraryDirectories() {
		path := filepath.Join(library, "compatdata", game.GameID, "config_info")
		info, err := os.Stat(path)
		if err != nil || !info.Mode().IsRegular() || info.Size() > 32<<10 {
			continue
		}
		data, err := os.ReadFile(path)
		if err != nil {
			continue
		}
		for _, line := range strings.Split(string(data), "\n") {
			marker := strings.Index(line, "/files/")
			if marker > 0 {
				if name := runnerFromPath(line[:marker]); name != "" {
					return steamToolLabel(name)
				}
			}
		}
	}
	return ""
}

func (p *Provider) runtimeOverride(appID string) string {
	if _, err := strconv.ParseUint(appID, 10, 32); err != nil {
		return ""
	}
	for _, root := range p.Roots() {
		path := filepath.Join(root, "config", "config.vdf")
		info, err := os.Stat(path)
		if err != nil || !info.Mode().IsRegular() || info.Size() > 8<<20 {
			continue
		}
		data, err := os.ReadFile(path)
		if err != nil {
			continue
		}
		if name := findRuntime(string(data), appID); name != "" {
			return name
		}
	}
	return ""
}

var toolVersion = regexp.MustCompile(`^proton_(\d+)(?:[._](\d+))?$`)

func steamToolLabel(name string) string {
	lower := strings.ToLower(name)
	if strings.HasPrefix(lower, "steamlinuxruntime") {
		return "Native Linux · Steam Linux Runtime"
	}
	switch lower {
	case "proton_experimental", "proton - experimental":
		return "Proton Experimental"
	case "proton_hotfix", "proton - hotfix":
		return "Proton Hotfix"
	}
	if parts := toolVersion.FindStringSubmatch(lower); parts != nil {
		minor := parts[2]
		if minor == "" {
			minor = "0"
		}
		return "Proton " + parts[1] + "." + minor
	}
	return strings.TrimSuffix(strings.TrimSuffix(name, "-x86_64"), "-arm64")
}

var vdfToken = regexp.MustCompile(`"(?:[^"\\]|\\.)*"|[{}]|//[^\n]*`)

func findRuntime(config, appID string) string {
	tokens := vdfToken.FindAllString(config, -1)
	for index, token := range tokens {
		if !strings.EqualFold(token, `"CompatToolMapping"`) || index+1 >= len(tokens) || tokens[index+1] != "{" {
			continue
		}
		depth := 1
		target := false
		for i := index + 2; i < len(tokens) && depth > 0; i++ {
			part := tokens[i]
			switch part {
			case "{":
				depth++
			case "}":
				depth--
				if depth == 1 {
					target = false
				}
			default:
				if depth == 1 && part == strconv.Quote(appID) && i+1 < len(tokens) && tokens[i+1] == "{" {
					target = true
				}
				if target && depth == 2 && strings.EqualFold(part, `"name"`) && i+1 < len(tokens) {
					value, err := strconv.Unquote(tokens[i+1])
					if err == nil {
						return value
					}
				}
			}
		}
	}
	return ""
}

// MatchesProcess recognizes the game by the variables Steam exports.
func (p *Provider) MatchesProcess(game *gamemodel.Game, process store.ProcessInfo) bool {
	if game == nil {
		return false
	}
	for _, key := range []string{"SteamAppId", "SteamGameId"} {
		if strings.TrimSpace(process.Env[key]) == strings.TrimSpace(game.GameID) {
			return true
		}
	}
	return false
}

// ProcessRunner identifies the Proton/Wine from Steam's environment.
func (p *Provider) ProcessRunner(process store.ProcessInfo) string {
	for _, path := range filepath.SplitList(process.Env["STEAM_COMPAT_TOOL_PATHS"]) {
		if name := runnerFromPath(path); strings.Contains(strings.ToLower(name), "proton") {
			return name
		}
	}
	for _, argument := range process.Cmdline {
		switch strings.ToLower(filepath.Base(argument)) {
		case "proton", "wine", "wine64", "wine-preloader", "wine64-preloader", "wineserver":
			name := runnerFromPath(argument)
			if name == "Wine" && process.Env["STEAM_COMPAT_DATA_PATH"] != "" {
				continue
			}
			return name
		}
	}
	if process.Env["STEAM_COMPAT_DATA_PATH"] != "" {
		return "Proton · version undetected"
	}
	return ""
}

func runnerFromPath(path string) string {
	if path == "" || strings.HasPrefix(path, "-") {
		return ""
	}
	leaf := filepath.Base(path)
	switch strings.ToLower(leaf) {
	case "wine", "wine64", "wine-preloader", "wine64-preloader", "wineserver":
		for dir := filepath.Dir(path); dir != "." && dir != "/"; dir = filepath.Dir(dir) {
			name := filepath.Base(dir)
			lower := strings.ToLower(name)
			if strings.Contains(lower, "proton") || strings.HasPrefix(lower, "wine-") {
				if proton := filepath.Join(dir, "proton"); strings.Contains(lower, "proton") {
					if info, err := os.Stat(proton); err == nil && info.Mode().IsRegular() {
						return wine.RunnerName(proton)
					}
				}
				return name
			}
		}
		return "Wine"
	case "proton":
		if info, err := os.Stat(path); err == nil && info.Mode().IsRegular() {
			return wine.RunnerName(path)
		}
		name := filepath.Base(filepath.Dir(path))
		if strings.Contains(strings.ToLower(name), "proton") {
			return name
		}
		return "Proton · version undetected"
	}
	lower := strings.ToLower(leaf)
	if strings.HasPrefix(lower, "proton ") || strings.HasPrefix(lower, "proton-") ||
		strings.HasPrefix(lower, "ge-proton") || strings.HasPrefix(lower, "wine-") {
		if proton := filepath.Join(path, "proton"); strings.Contains(lower, "proton") {
			if info, err := os.Stat(proton); err == nil && info.Mode().IsRegular() {
				return wine.RunnerName(proton)
			}
		}
		return leaf
	}
	return ""
}

func installedPlatform(game *gamemodel.Game) string {
	if !game.IsInstalled || game.InstallDirectory == "" {
		return ""
	}
	var linux, windows bool
	_ = filepath.WalkDir(game.InstallDirectory, func(path string, entry os.DirEntry, err error) error {
		if err != nil {
			return nil
		}
		if entry.IsDir() {
			relative, _ := filepath.Rel(game.InstallDirectory, path)
			if relative != "." && strings.Count(relative, string(filepath.Separator)) >= 2 {
				return filepath.SkipDir
			}
			return nil
		}
		if !entry.Type().IsRegular() {
			return nil
		}
		name := strings.ToLower(entry.Name())
		for _, helper := range []string{"crash", "setup", "unins", "redist", "vcredist", "steamerror"} {
			if strings.Contains(name, helper) {
				return nil
			}
		}
		switch {
		case strings.HasSuffix(name, ".exe"):
			windows = windows || hasSignature(path, "MZ")
		case !strings.Contains(name, ".so") && !strings.HasSuffix(name, ".dll"):
			if info, err := entry.Info(); err == nil && info.Mode().Perm()&0111 != 0 {
				linux = linux || hasSignature(path, "\x7fELF")
			}
		}
		if linux && windows {
			return filepath.SkipAll
		}
		return nil
	})
	if linux && !windows {
		return "linux"
	}
	if windows && !linux {
		return "windows"
	}
	return ""
}

func hasSignature(path, signature string) bool {
	file, err := os.Open(path)
	if err != nil {
		return false
	}
	defer file.Close()
	header := make([]byte, len(signature))
	_, err = io.ReadFull(file, header)
	return err == nil && string(header) == signature
}
