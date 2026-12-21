package main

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
func newPlugin() *Plugin {
	return &Plugin{client: NewClient()}
}

func (p *Plugin) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:      pluginapi.SupportedAPIVersion,
		APIMinorVersion: pluginapi.SupportedAPIMinorVersion,
		ID:              pluginID,
		Name:            "ProtonDB",
		Version:         plugins.Version("protondb"),
		Description:     "Community reports and the best Proton version for Steam games.",
		Kind:            pluginapi.KindCompatibility,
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
		Actions: []pluginapi.UIAction{{ID: "protondb.refresh-reports", Type: "plugin"}},
		PropertyTabs: []pluginapi.GamePropertyTab{{
			ID:          "protondb",
			Title:       "ProtonDB",
			Description: "Link a Steam game and refresh community compatibility reports.",
			Page:        "pages/protondb.html",
		}},
		Translations: map[string]map[string]string{"pt-BR": {
			"ProtonDB": "ProtonDB",
			"Link a Steam game and refresh community compatibility reports.": "Vincule um jogo da Steam e atualize os relatos de compatibilidade da comunidade.",
			"Steam game":              "Jogo da Steam",
			"Not linked":              "Não vinculado",
			"Search":                  "Buscar",
			"Search the Steam store…": "Buscar na loja da Steam…",
			"Updating…":               "Atualizando…",
			"Refresh reports":         "Atualizar relatos",
			"No reports":              "Sem relatos",
			"No clear recommendation": "Sem recomendação clara",
			"No ProtonDB report was found for this game yet.":                        "Nenhum relato do ProtonDB foi encontrado para este jogo ainda.",
			"Community reports update in the background when the game details open.": "Os relatos da comunidade são atualizados em segundo plano ao abrir os detalhes do jogo.",
			"Link a Steam game to load its compatibility reports.":                   "Vincule um jogo da Steam para carregar os relatos de compatibilidade.",
			"No Steam games found. Try another name.":                                "Nenhum jogo da Steam encontrado. Tente outro nome.",
			"Pick the matching Steam game to link it.":                               "Escolha o jogo da Steam correspondente para vinculá-lo.",
			"Type at least 2 characters to search.":                                  "Digite pelo menos 2 caracteres para buscar.",
			"Searching the Steam store…":                                             "Buscando na loja da Steam…",
			"Unexpected search response.":                                            "Resposta de busca inesperada.",
			"Steam game linked and reports updated.":                                 "Jogo da Steam vinculado e relatos atualizados.",
			"No game selected.":                                                      "Nenhum jogo selecionado.",
			"Reports updated.":                                                       "Relatos atualizados.",
			"year":                                                                   "ano",
			"positive reports":                                                       "relatos positivos",
			"All PC":                                                                 "Todos os PCs",
			"Matching hardware · last 12 months":                                     "Seu tipo de hardware · últimos 12 meses",
			"Matching hardware · last 3 years":                                       "Seu tipo de hardware · últimos 3 anos",
			"All PCs · last 3 years":                                                 "Todos os PCs · últimos 3 anos",
			"Change linked game":                                                     "Alterar jogo vinculado",
			"ProtonDB summary":                                                       "Resumo do ProtonDB",
			"Recommended Proton":                                                     "Proton recomendado",
			"Reports":                                                                "Relatos",
			"AppID":                                                                  "AppID",
			"Search the Steam store":                                                 "Buscar na loja da Steam",
			"Search by name to link this game to a Steam AppID.":                     "Busque pelo nome para vincular este jogo a um AppID da Steam.",
			"Build recommendations":                                                  "Recomendações de versão",
			"Build ranking":                                                          "Ranking de versões",
			"Matched CPU and GPU · last 12 months":                                   "CPU e GPU compatíveis · últimos 12 meses",
			"Matched CPU and GPU · last 3 years":                                     "CPU e GPU compatíveis · últimos 3 anos",
			"All PC hardware · last 3 years":                                         "Todo hardware de PC · últimos 3 anos",
			"Most positively rated builds · matching CPU + GPU · last 12 months": "Versões mais bem avaliadas · CPU e GPU compatíveis · últimos 12 meses",
			"Most positively rated builds · matching CPU + GPU · last 3 years":   "Versões mais bem avaliadas · CPU e GPU compatíveis · últimos 3 anos",
			"Most positively rated builds · all PC hardware · last 3 years":      "Versões mais bem avaliadas · todo hardware de PC · últimos 3 anos",
			"Hardware not detected":                "Hardware não detectado",
			"reports":                              "relatos",
			"Unknown build":                        "Versão desconhecida",
			"No matching reports for this filter.": "Nenhum relato corresponde a este filtro.",
			"positive Gold or Platinum reports in the last": "relatos positivos Gold ou Platinum nos últimos",
			"years": "anos",
			"Not enough positive PC reports in the last three years to recommend a Proton build.": "Não há relatos positivos suficientes de PC nos últimos três anos para recomendar uma versão do Proton.",
			"Unable to load ProtonDB reports.": "Não foi possível carregar os relatos do ProtonDB.",
		}},
	}
}

func (p *Plugin) WithSettings(map[string]string) pluginapi.Plugin { return p }

func (p *Plugin) SetGameDataAPI(api pluginapi.GameDataAPI) { p.gameData = api }

// RunAction refreshes the current game's ProtonDB snapshot through the
// unified namespaced action dispatcher.
func (p *Plugin) RunAction(ctx context.Context, actionID string, args json.RawMessage) (json.RawMessage, error) {
	if actionID != "protondb.refresh-reports" {
		return nil, fmt.Errorf("ProtonDB: unsupported action %q", actionID)
	}
	var input struct {
		GameID string `json:"game_id"`
	}
	if len(args) > 0 && string(args) != "null" {
		if err := json.Unmarshal(args, &input); err != nil {
			return nil, fmt.Errorf("ProtonDB: invalid action arguments: %w", err)
		}
	}
	gameID := strings.TrimSpace(input.GameID)
	if gameID == "" {
		return nil, fmt.Errorf("ProtonDB: missing game ID")
	}
	if err := p.RefreshGameData(ctx, gameID); err != nil {
		return nil, err
	}
	return json.Marshal(map[string]string{"status": "updated"})
}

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
	steamAppID, steamAppName := "", ""
	if stored, ok := view.Plugins[pluginID]; ok {
		if raw := stored.Fields["steam_app"]; len(raw) > 0 {
			var linked struct {
				ID   string `json:"app_id"`
				Name string `json:"name"`
			}
			if json.Unmarshal(raw, &linked) == nil {
				steamAppID, steamAppName = linked.ID, linked.Name
			}
		}
	}
	fields := make(map[string]json.RawMessage)
	// Steam games already carry their AppID as the store game ID. Persist the
	// link in the ProtonDB namespace so the page shows it and later refreshes
	// keep using the same app.
	if steamAppID == "" && strings.EqualFold(strings.TrimSpace(ref.PluginID), "steam") {
		appID := strings.TrimSpace(ref.GameID)
		if _, parseErr := strconv.ParseUint(appID, 10, 64); parseErr == nil {
			steamAppID, steamAppName = appID, ref.Name
			link, _ := json.Marshal(map[string]string{"app_id": steamAppID, "name": steamAppName})
			fields["steam_app"] = link
		}
	}
	intel, err := p.lookup(ctx, ref, steamAppID, steamAppName)
	if err != nil {
		return err
	}
	if intel.Available && intel.Tier != "" {
		intel.Summary = strings.ToUpper(intel.Tier[:1]) + intel.Tier[1:]
		if intel.Recommended != "" {
			intel.Summary += " · " + intel.Recommended
		}
	}
	encoded, err := json.Marshal(intel)
	if err != nil {
		return err
	}
	fields["protondb"] = encoded
	expires := time.Now().UTC().Add(24 * time.Hour)
	_, err = p.gameData.AddGameData(ctx, gameID, pluginapi.GameDataUpdate{
		Fields: fields, ExpiresAt: &expires,
	})
	return err
}

func (p *Plugin) Configured() bool {
	return true
}

// lookup returns fresh data; the Core stores the snapshot and handles its expiration.
func (p *Plugin) lookup(ctx context.Context, game pluginapi.GameRef, linkedAppID, linkedAppName string) (Intelligence, error) {
	appID := strings.TrimSpace(linkedAppID)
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
	intel.SteamAppName = linkedAppName
	for _, platform := range game.Platforms {
		if strings.EqualFold(strings.TrimSpace(platform), "linux") {
			intel.NativeAvailable = true
		}
	}
	return intel, nil
}
