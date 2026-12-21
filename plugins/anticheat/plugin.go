package main

import (
	"context"
	"encoding/json"
	"fmt"
	"strings"
	"time"

	"github.com/playnux/core/plugins/api"
	plugins "github.com/playnux/plugins"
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

// Plugin adapts the AreWeAntiCheatYet catalog to Core game-data updates.
// It declares the "anticheat" field for the compatibility details UI.
type Plugin struct {
	client   *Client
	gameData pluginapi.GameDataAPI
}

// NewPlugin returns the plugin without credentials.
func newPlugin() *Plugin {
	return &Plugin{client: NewClient()}
}

func (p *Plugin) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:      pluginapi.SupportedAPIVersion,
		APIMinorVersion: pluginapi.SupportedAPIMinorVersion,
		ID:              pluginID,
		Name:            "Anti-Cheat",
		Version:         plugins.Version("anticheat"),
		Description:     "Anti-cheat status on Linux for PC games.",
		Kind:            pluginapi.KindCompatibility,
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

func (p *Plugin) WithSettings(map[string]string) pluginapi.Plugin { return p }

func (p *Plugin) SetGameDataAPI(api pluginapi.GameDataAPI) { p.gameData = api }

// RefreshGameData saves anti-cheat information for the game in this plugin's
// namespace. Image/content payloads are not fetched here.
func (p *Plugin) RefreshGameData(ctx context.Context, gameID string) error {
	if p.gameData == nil {
		return fmt.Errorf("Anti-Cheat: game data API is not configured")
	}
	view, err := p.gameData.GetGameData(ctx, gameID, "game")
	if err != nil {
		return err
	}
	var name, storeID, storeGameID string
	decode := func(key string, target any) {
		if raw := view.Game[key]; len(raw) > 0 {
			_ = json.Unmarshal(raw, target)
		}
	}
	decode("name", &name)
	decode("plugin_id", &storeID)
	decode("game_id", &storeGameID)
	var info Info
	if supportedStores[strings.ToLower(strings.TrimSpace(storeID))] {
		client := p.client
		if client == nil {
			client = NewClient()
		}
		info, err = client.Lookup(ctx, name, storeID, storeGameID)
		if err != nil {
			return err
		}
	}
	encoded, err := json.Marshal(info)
	if err != nil {
		return err
	}
	expires := time.Now().UTC().Add(14 * 24 * time.Hour)
	_, err = p.gameData.AddGameData(ctx, gameID, pluginapi.GameDataUpdate{
		Fields: map[string]json.RawMessage{"anticheat": encoded}, ExpiresAt: &expires,
	})
	return err
}

func (p *Plugin) Configured() bool {
	return true
}
