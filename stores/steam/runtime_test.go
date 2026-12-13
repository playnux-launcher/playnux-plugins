package steam

import (
	"testing"

	gamemodel "github.com/playnux/core/game"
	"github.com/playnux/core/sources/contracts"
)

func TestFindRuntime(t *testing.T) {
	config := `
		"Steam" {
			"CompatToolMapping" {
				"0" { "name" "proton_experimental" }
				// Per-game selection
				"123" { "name" "GE-Proton10-18" }
				"456" { "name" "proton_hotfix" }
			}
		}`
	if got := findRuntime(config, "123"); got != "GE-Proton10-18" {
		t.Errorf("per-game mapping = %q, want GE-Proton10-18", got)
	}
	if got := findRuntime(config, "789"); got != "" {
		t.Errorf("unknown app mapping = %q, want empty", got)
	}
}

func TestMatchesProcessUsesSteamEnvironment(t *testing.T) {
	provider := NewProvider()
	game := &gamemodel.Game{GameID: "1091500"}
	if !provider.MatchesProcess(game, store.ProcessInfo{Env: map[string]string{"SteamAppId": "1091500"}}) {
		t.Fatal("SteamAppId should identify the game")
	}
	if provider.MatchesProcess(game, store.ProcessInfo{Env: map[string]string{"SteamAppId": "1"}}) {
		t.Fatal("a different AppID should not match")
	}
}

func TestProcessRunner(t *testing.T) {
	provider := NewProvider()
	tests := []struct {
		name    string
		process store.ProcessInfo
		want    string
	}{
		{
			name: "Steam Proton path",
			process: store.ProcessInfo{
				Cmdline: []string{"Hades.exe"},
				Env:     map[string]string{"STEAM_COMPAT_TOOL_PATHS": "/steam/Proton 10.0:/steam/SteamLinuxRuntime_sniper"},
			},
			want: "Proton 10.0",
		},
		{
			name: "Heroic Wine path",
			process: store.ProcessInfo{
				Cmdline: []string{"/heroic/wine-ge-8-26/bin/wine64", "Hades.exe"},
			},
			want: "wine-ge-8-26",
		},
		{
			name: "unknown Proton version",
			process: store.ProcessInfo{
				Cmdline: []string{"/usr/bin/wine64", "Hades.exe"},
				Env:     map[string]string{"STEAM_COMPAT_DATA_PATH": "/steam/compatdata/123"},
			},
			want: "Proton · version undetected",
		},
		{
			name:    "native game with Proton in the name",
			process: store.ProcessInfo{Cmdline: []string{"/games/proton-racer"}},
		},
	}
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			if got := provider.ProcessRunner(test.process); got != test.want {
				t.Errorf("runner = %q, want %q", got, test.want)
			}
		})
	}
}
