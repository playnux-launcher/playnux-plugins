package compatibility

import (
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"reflect"
	"strings"
	"testing"

	pluginapi "github.com/playnux/core/plugins/api"
	"github.com/playnux/core/runner/launcher"
)

type fakeGameDataAPI struct {
	data    pluginapi.GameData
	launch  pluginapi.GameLaunch
	updates []pluginapi.GameLaunchUpdate
}

func (f *fakeGameDataAPI) GetGameData(context.Context, string, ...string) (pluginapi.GameData, error) {
	return f.data, nil
}
func (f *fakeGameDataAPI) AddGameData(context.Context, string, pluginapi.GameDataUpdate) (pluginapi.GameData, error) {
	return f.data, nil
}
func (f *fakeGameDataAPI) GetGameLaunch(context.Context, string) (pluginapi.GameLaunch, error) {
	return f.launch, nil
}
func (f *fakeGameDataAPI) AddGameLaunch(_ context.Context, _ string, update pluginapi.GameLaunchUpdate) (pluginapi.GameLaunch, error) {
	f.updates = append(f.updates, update)
	if update.Command != nil {
		f.launch.Command = *update.Command
	}
	return f.launch, nil
}

func TestManifestDeclaresCompatibilityControlsWithoutExecutionHook(t *testing.T) {
	manifest := NewPlugin().Manifest()
	if err := manifest.Validate(); err != nil {
		t.Fatalf("Manifest().Validate() error = %v", err)
	}
	if len(manifest.Capabilities) != 0 {
		t.Fatalf("unexpected special launch capability: %v", manifest.Capabilities)
	}
}

func TestSteamInstallRootForHeroicProton(t *testing.T) {
	path := filepath.Join(string(filepath.Separator), "home", "tester", ".config", "heroic", "tools", "proton", "GE-Proton", "proton")
	want := filepath.Join(string(filepath.Separator), "home", "tester", ".config", "heroic")
	if got := steamInstallRoot(path); got != want {
		t.Fatalf("steamInstallRoot(%q) = %q, want %q", path, got, want)
	}
}

func TestOpenRunnerManagerReportsMissingProtonUp(t *testing.T) {
	t.Setenv("PATH", t.TempDir())
	err := openRunnerManager(context.Background())
	if err == nil || !strings.Contains(err.Error(), "ProtonUp-Qt could not be opened") {
		t.Fatalf("openRunnerManager() error = %v", err)
	}
}

func TestDetectExecutableFindsSingleWindowsGameInInstallDirectory(t *testing.T) {
	root := t.TempDir()
	gamePath := filepath.Join(root, "Code Vein.exe")
	if err := os.WriteFile(gamePath, []byte("binary"), 0o644); err != nil {
		t.Fatal(err)
	}
	api := &fakeGameDataAPI{data: pluginapi.GameData{Game: map[string]json.RawMessage{
		"name":              json.RawMessage(`"Code Vein"`),
		"install_directory": json.RawMessage(`"` + root + `"`),
	}}}
	plugin := &Plugin{gameData: api}
	raw, err := plugin.RunAction(context.Background(), "compatibility.detect-executable", json.RawMessage(`{"game_id":"game-1"}`))
	if err != nil {
		t.Fatal(err)
	}
	var result map[string]string
	if err := json.Unmarshal(raw, &result); err != nil {
		t.Fatal(err)
	}
	if result["path"] != gamePath {
		t.Fatalf("detected path = %q, want %q", result["path"], gamePath)
	}
}

func TestApplyStoreModeClearsOverrideToUseCurrentSourceCommand(t *testing.T) {
	api := &fakeGameDataAPI{launch: pluginapi.GameLaunch{Command: "old override"}}
	plugin := &Plugin{gameData: api}
	if err := plugin.apply(context.Background(), "game-1", "steam"); err != nil {
		t.Fatal(err)
	}
	if len(api.updates) != 1 || api.updates[0].Command == nil || *api.updates[0].Command != "" {
		t.Fatalf("store mode did not clear the saved override: %+v", api.updates)
	}
}

func TestApplyProtonModePersistsShellFreeCommandOverride(t *testing.T) {
	root := t.TempDir()
	steamRoot := filepath.Join(root, "Steam")
	protonDir := filepath.Join(steamRoot, "steamapps", "common", "Proton 10")
	proton := filepath.Join(protonDir, "proton")
	if err := os.MkdirAll(protonDir, 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(proton, []byte("#!/bin/sh\n"), 0o755); err != nil {
		t.Fatal(err)
	}
	executable := filepath.Join(root, "Code Vein", "Code Vein.exe")
	if err := os.MkdirAll(filepath.Dir(executable), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(executable, []byte("binary"), 0o644); err != nil {
		t.Fatal(err)
	}
	t.Setenv("XDG_CONFIG_HOME", filepath.Join(root, "config"))
	api := &fakeGameDataAPI{data: pluginapi.GameData{
		Game: map[string]json.RawMessage{
			"arguments":         json.RawMessage(`["-safe"]`),
			"working_directory": json.RawMessage(`"` + filepath.Dir(executable) + `"`),
		},
		Plugins: map[string]pluginapi.PluginGameData{pluginID: {Fields: map[string]json.RawMessage{
			"mode":        json.RawMessage(`"proton"`),
			"executable":  json.RawMessage(`"` + executable + `"`),
			"runner_path": json.RawMessage(`"` + proton + `"`),
		}}},
	}}
	plugin := &Plugin{gameData: api}
	if err := plugin.apply(context.Background(), "game-123", "steam"); err != nil {
		t.Fatal(err)
	}
	if len(api.updates) != 1 || api.updates[0].Command == nil {
		t.Fatalf("launch override was not saved: %+v", api.updates)
	}
	argv, err := launcher.ParseCommandLine(*api.updates[0].Command)
	if err != nil {
		t.Fatalf("saved command is not shell-free parseable: %v", err)
	}
	wantPrefix := []string{"/usr/bin/env", "STEAM_COMPAT_DATA_PATH=" + filepath.Join(root, "config", "playnux", "compatdata", stableID("game-123")), "STEAM_COMPAT_CLIENT_INSTALL_PATH=" + steamRoot, proton, "run", executable, "-safe"}
	if !reflect.DeepEqual(argv, wantPrefix) {
		t.Fatalf("command argv = %#v, want %#v", argv, wantPrefix)
	}
}
