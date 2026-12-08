package anticheat

import (
	"context"
	"strings"

	"github.com/playnux/core/pluginapi"
)

// pluginID is the id the plugin registers with in the Core.
const pluginID = "anticheat"

// supportedStores are the stores whose games appear in the
// AreWeAntiCheatYet catalog.
var supportedStores = map[string]bool{
	"steam": true,
	"gog":   true,
	"epic":  true,
	"linux": true,
}

// Plugin adapts the AreWeAntiCheatYet catalog to the compatibility contract.
// It does not build a UI: it declares the "anticheat" field and returns the
// ready notice.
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
		Name:        "Anti-Cheat",
		Version:     "1.0.0",
		Description: "Anti-cheat status on Linux for PC games.",
		Kind:        pluginapi.KindCompatibility,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityAntiCheat,
		},
		Slots: []pluginapi.Slot{
			{ID: "compatibility", Label: "Compatibility", Priority: 10},
		},
		DataFields: []pluginapi.PluginDataField{
			{
				Key:      "anticheat",
				Entity:   pluginapi.EntityGame,
				Label:    "Anti-Cheat",
				Type:     pluginapi.ValueJSON,
				Slot:     "compatibility",
				Priority: 10,
			},
		},
	}
}

func (p *Plugin) WithSettings(map[string]string) pluginapi.CompatibilityPlugin {
	return p
}

func (p *Plugin) Configured() bool {
	return true
}

// Lookup only applies to PC stores. Network failures become an Info with
// Error filled in, without preventing the game screen from opening.
func (p *Plugin) Lookup(ctx context.Context, game pluginapi.GameRef) (map[string]any, error) {
	if !supportedStores[strings.ToLower(strings.TrimSpace(game.PluginID))] {
		return nil, nil
	}
	client := p.client
	if client == nil {
		client = NewClient()
	}
	info, err := client.Lookup(ctx, game.Name, game.PluginID, game.GameID)
	if err != nil {
		info = Info{Error: err.Error()}
	}
	return map[string]any{"anticheat": info}, nil
}
