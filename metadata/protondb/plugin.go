package protondb

import (
	"context"
	"strconv"
	"strings"
	"time"

	"github.com/playnux/core/pluginapi"
	plugins "github.com/playnux/plugins"
)

// pluginID is the id the plugin registers with in the Core.
const pluginID = "protondb"

// Plugin adapts the ProtonDB reports to the compatibility contract. It does
// not build a UI: it declares the "protondb" field and returns the ready
// summary.
type Plugin struct {
	client *Client
}

// NewPlugin returns the plugin without credentials.
func NewPlugin() *Plugin {
	return &Plugin{client: NewClient()}
}

func (p *Plugin) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:  pluginapi.SupportedAPIVersion,
		ID:          pluginID,
		Name:        "ProtonDB",
		Version:     plugins.Version("protondb"),
		Description: "Community reports and the best Proton version for Steam games.",
		Kind:        pluginapi.KindCompatibility,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityCompatibility,
		},
		Slots: []pluginapi.Slot{
			{ID: "compatibility", Label: "Compatibility", Priority: 20},
		},
		DataFields: []pluginapi.PluginDataField{
			{
				Key:      "protondb",
				Entity:   pluginapi.EntityGame,
				Label:    "ProtonDB",
				Type:     pluginapi.ValueJSON,
				Slot:     "compatibility",
				Priority: 20,
			},
		},
		GameProperties: []pluginapi.GamePropertyField{{
			Key: "steam_app", Label: "Steam game for ProtonDB", Type: "steam_game", Tab: "general",
			Description: "Link this game to its Steam title to look up ProtonDB compatibility.",
		}},
	}
}

func (p *Plugin) WithSettings(map[string]string) pluginapi.CompatibilityPlugin {
	return p
}

func (p *Plugin) Configured() bool {
	return true
}

// CompatibilityCacheTTL lets Playnux reuse reports for two weeks and keep the
// last successful result available offline.
func (p *Plugin) CompatibilityCacheTTL() time.Duration { return 14 * 24 * time.Hour }

// Lookup returns an error when the source could not be reached, so Playnux
// can retain its last successful result.
func (p *Plugin) Lookup(ctx context.Context, game pluginapi.GameRef) (map[string]any, error) {
	appID := strings.TrimSpace(game.SteamAppID)
	if appID == "" && strings.EqualFold(strings.TrimSpace(game.PluginID), "steam") {
		appID = strings.TrimSpace(game.GameID)
	}
	if _, err := strconv.ParseUint(appID, 10, 64); err != nil {
		return map[string]any{"protondb": Intelligence{Available: false, URL: "", AppID: ""}}, nil
	}
	client := p.client
	if client == nil {
		client = NewClient()
	}
	intel, err := client.Fetch(ctx, appID)
	if err != nil {
		return nil, err
	}
	intel.SteamAppName = game.SteamAppName
	for _, platform := range game.Platforms {
		if strings.EqualFold(strings.TrimSpace(platform), "linux") {
			intel.NativeAvailable = true
		}
	}
	return map[string]any{"protondb": intel}, nil
}
