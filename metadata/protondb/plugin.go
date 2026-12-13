package protondb

import (
	"context"
	"encoding/json"
	"fmt"
	"strconv"
	"strings"
	"time"

	"github.com/playnux/core/plugins/api"
	plugins "github.com/playnux/plugins"
)

// pluginID is the id the plugin registers with in the Core.
const pluginID = "protondb"

// Plugin adapts ProtonDB reports to Core game-data updates. It declares the
// "protondb" field for the compatibility details UI.
type Plugin struct {
	client   *Client
	gameData pluginapi.GameDataAPI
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

func (p *Plugin) WithSettings(map[string]string) pluginapi.Plugin { return p }

func (p *Plugin) SetGameDataAPI(api pluginapi.GameDataAPI) { p.gameData = api }

// RefreshGameData fetches a ProtonDB snapshot using the game's linked Steam
// app, falling back to the game's own Steam ID.
func (p *Plugin) RefreshGameData(ctx context.Context, gameID string) error {
	if p.gameData == nil {
		return fmt.Errorf("ProtonDB: game data API is not configured")
	}
	view, err := p.gameData.GetGameData(ctx, gameID)
	if err != nil {
		return err
	}
	var ref pluginapi.GameRef
	decode := func(source map[string]json.RawMessage, key string, target any) {
		if raw := source[key]; len(raw) > 0 {
			_ = json.Unmarshal(raw, target)
		}
	}
	decode(view.Game, "id", &ref.ID)
	decode(view.Game, "plugin_id", &ref.PluginID)
	decode(view.Game, "game_id", &ref.GameID)
	decode(view.Game, "name", &ref.Name)
	decode(view.Game, "platforms", &ref.Platforms)
	if stored, ok := view.Plugins[pluginID]; ok {
		if raw := stored.Fields["steam_app"]; len(raw) > 0 {
			var linked struct {
				ID   string `json:"app_id"`
				Name string `json:"name"`
			}
			if json.Unmarshal(raw, &linked) == nil {
				ref.SteamAppID, ref.SteamAppName = linked.ID, linked.Name
			}
		}
	}
	intel, err := p.lookup(ctx, ref)
	if err != nil {
		return err
	}
	encoded, err := json.Marshal(intel)
	if err != nil {
		return err
	}
	expires := time.Now().UTC().Add(14 * 24 * time.Hour)
	return p.gameData.AddGameData(ctx, gameID, pluginapi.GameDataUpdate{
		Fields: map[string]json.RawMessage{"protondb": encoded}, ExpiresAt: &expires,
	})
}

func (p *Plugin) Configured() bool {
	return true
}

// lookup returns fresh data; the Core stores the snapshot and handles its expiration.
func (p *Plugin) lookup(ctx context.Context, game pluginapi.GameRef) (Intelligence, error) {
	appID := strings.TrimSpace(game.SteamAppID)
	if appID == "" && strings.EqualFold(strings.TrimSpace(game.PluginID), "steam") {
		appID = strings.TrimSpace(game.GameID)
	}
	if _, err := strconv.ParseUint(appID, 10, 64); err != nil {
		return Intelligence{Available: false, URL: "", AppID: ""}, nil
	}
	client := p.client
	if client == nil {
		client = NewClient()
	}
	intel, err := client.Fetch(ctx, appID)
	if err != nil {
		return Intelligence{}, err
	}
	intel.SteamAppName = game.SteamAppName
	for _, platform := range game.Platforms {
		if strings.EqualFold(strings.TrimSpace(platform), "linux") {
			intel.NativeAvailable = true
		}
	}
	return intel, nil
}
