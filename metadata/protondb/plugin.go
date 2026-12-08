package protondb

import (
	"context"
	"strconv"
	"strings"

	"github.com/playnux/core/pluginapi"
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
		Version:     "1.0.0",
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
	}
}

func (p *Plugin) WithSettings(map[string]string) pluginapi.CompatibilityPlugin {
	return p
}

func (p *Plugin) Configured() bool {
	return true
}

// Lookup only applies to Steam games with a numeric AppID. Network failures
// become a report with Error filled in: the game screen still opens.
func (p *Plugin) Lookup(ctx context.Context, game pluginapi.GameRef) (map[string]any, error) {
	if !strings.EqualFold(strings.TrimSpace(game.PluginID), "steam") {
		return nil, nil
	}
	appID := strings.TrimSpace(game.GameID)
	if _, err := strconv.ParseUint(appID, 10, 64); err != nil {
		return nil, nil
	}
	client := p.client
	if client == nil {
		client = NewClient()
	}
	intel, err := client.Fetch(ctx, appID)
	if err != nil {
		intel = Intelligence{
			AppID: appID,
			URL:   "https://www.protondb.com/app/" + appID,
			Error: err.Error(),
		}
	}
	for _, platform := range game.Platforms {
		if strings.EqualFold(strings.TrimSpace(platform), "linux") {
			intel.NativeAvailable = true
		}
	}
	return map[string]any{"protondb": intel}, nil
}
