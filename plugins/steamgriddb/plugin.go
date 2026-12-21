package main

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"strings"

	"github.com/playnux/core/plugins/api"
	plugins "github.com/playnux/plugins"
)

// Plugin adapts the SteamGridDB client to Core game-data updates and the
// independent artwork picker in the UI.
type Plugin struct {
	apiKey   string
	gameData pluginapi.GameDataAPI
	artwork  pluginapi.ArtworkAPI
}

// NewPlugin returns the plugin without credentials; the Core applies the
// saved settings with WithSettings before using it.
func newPlugin() *Plugin {
	return &Plugin{}
}

func (p *Plugin) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:      pluginapi.SupportedAPIVersion,
		APIMinorVersion: pluginapi.SupportedAPIMinorVersion,
		ID:              "steamgriddb",
		Name:            "SteamGridDB",
		Version:         plugins.Version("steamgriddb"),
		Description:     "Covers, backgrounds, logos, and icons from SteamGridDB.",
		Kind:            pluginapi.KindMetadata,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityArtwork,
		},
		DataFields: []pluginapi.PluginDataField{
			{Key: "cover_image", Entity: pluginapi.EntityGame, Label: "Cover", Type: pluginapi.ValueURL},
			{Key: "background_image", Entity: pluginapi.EntityGame, Label: "Background", Type: pluginapi.ValueURL},
			{Key: "logo_image", Entity: pluginapi.EntityGame, Label: "Logo", Type: pluginapi.ValueURL},
			{Key: "icon", Entity: pluginapi.EntityGame, Label: "Icon", Type: pluginapi.ValueURL},
		},
		Settings: []pluginapi.SettingField{
			{Key: "api_key", Secret: true, Required: true},
		},
		Actions: []pluginapi.UIAction{
			{ID: "steamgriddb.pick-artwork", Type: "pick_artwork"},
		},
		Screens: []pluginapi.PluginScreen{{
			ID:          "steamgriddb",
			Title:       "SteamGridDB",
			Description: "Configure SteamGridDB image search.",
			Page:        "pages/steamgriddb.html",
		}},
		Translations: map[string]map[string]string{"pt-BR": {
			"SteamGridDB":                         "SteamGridDB",
			"Configure SteamGridDB image search.": "Configure a busca de imagens do SteamGridDB.",
			"API key":                             "Chave da API",
			"Sign in to your":                     "Entre nas",
			"SteamGridDB API preferences":         "preferências de API do SteamGridDB",
			"and generate a personal key.":        "e gere uma chave pessoal.",
			"Save API key":                        "Salvar chave da API",
			"An API key is saved. Enter a new key to replace it.": "Uma chave da API está salva. Informe uma nova chave para substituí-la.",
			"API key saved.": "Chave da API salva.",
		}},
	}
}

func (p *Plugin) WithSettings(settings map[string]string) pluginapi.Plugin {
	return &Plugin{apiKey: firstValue(settings["api_key"], "STEAMGRIDDB_API_KEY", "SGDB_API_KEY")}
}

func (p *Plugin) Configured() bool { return p.apiKey != "" }

func (p *Plugin) SetGameDataAPI(api pluginapi.GameDataAPI) { p.gameData = api }

func (p *Plugin) SetArtworkAPI(api pluginapi.ArtworkAPI) { p.artwork = api }

// RefreshGameData imports the best automatic artwork into the Core cache.
func (p *Plugin) RefreshGameData(ctx context.Context, gameID string) error {
	if p.gameData == nil {
		return fmt.Errorf("SteamGridDB: game data API is not configured")
	}
	view, err := p.gameData.GetGameData(ctx, gameID, "game")
	if err != nil {
		return err
	}
	var name string
	if err := json.Unmarshal(view.Game["name"], &name); err != nil || strings.TrimSpace(name) == "" {
		return fmt.Errorf("SteamGridDB: game has no usable name")
	}
	art, err := p.client().Lookup(ctx, name)
	if err != nil {
		return err
	}
	fields := make(map[string]json.RawMessage)
	var importErrors []error
	for _, candidate := range []struct{ field, url string }{
		{"cover_image", art.Cover}, {"background_image", art.Background},
		{"logo_image", art.Logo}, {"icon", art.Icon},
	} {
		if candidate.url == "" {
			continue
		}
		key := candidate.field
		var current string
		_ = json.Unmarshal(view.Game[key], &current)
		if strings.TrimSpace(current) != "" {
			continue
		}
		if p.artwork == nil {
			importErrors = append(importErrors, fmt.Errorf("%s: artwork API is not configured", key))
			continue
		}
		path, err := p.artwork.DownloadArtwork(ctx, candidate.url)
		if err != nil {
			importErrors = append(importErrors, fmt.Errorf("%s: %w", key, err))
			continue
		}
		encoded, err := json.Marshal(path)
		if err != nil {
			return err
		}
		fields[key] = encoded
	}
	if len(fields) == 0 {
		if len(importErrors) > 0 {
			return fmt.Errorf("SteamGridDB: could not import artwork: %w", errors.Join(importErrors...))
		}
		return pluginapi.ErrMetadataNotFound
	}
	_, err = p.gameData.AddGameData(ctx, gameID, pluginapi.GameDataUpdate{Game: fields})
	return err
}

// PickArtwork searches candidate images, waits for the shared picker, imports
// the selected original through the Core, then writes its local path.
func (p *Plugin) PickArtwork(ctx context.Context, gameID, field, query string) error {
	if p.gameData == nil || p.artwork == nil {
		return fmt.Errorf("SteamGridDB: artwork APIs are not configured")
	}
	view, err := p.gameData.GetGameData(ctx, gameID, "game")
	if err != nil {
		return err
	}
	var name string
	if err := json.Unmarshal(view.Game["name"], &name); err != nil || strings.TrimSpace(name) == "" {
		return fmt.Errorf("SteamGridDB: game has no usable name")
	}
	searchField, gameField := artworkFields(field)
	if searchField == "" {
		return fmt.Errorf("SteamGridDB: unknown artwork field %q", field)
	}
	query = strings.TrimSpace(query)
	if query == "" {
		query = name
	}
	choices, err := p.client().SearchImages(ctx, query, searchField)
	if err != nil {
		return err
	}
	options := make([]pluginapi.PickOption, 0, len(choices))
	for i, choice := range choices {
		value, err := json.Marshal(choice.URL)
		if err != nil {
			return err
		}
		options = append(options, pluginapi.PickOption{
			ID: fmt.Sprintf("%d", i), Title: fmt.Sprintf("%dx%d", choice.Width, choice.Height),
			ThumbnailURL: choice.Thumb, Value: value,
		})
	}
	if len(options) == 0 {
		return pluginapi.ErrMetadataNotFound
	}
	selected, err := p.artwork.PickOne(ctx, pluginapi.PickModeImage, options)
	if err != nil {
		return err
	}
	var source string
	if err := json.Unmarshal(selected.Value, &source); err != nil || source == "" {
		return fmt.Errorf("SteamGridDB: picker returned an invalid image")
	}
	path, err := p.artwork.DownloadArtwork(ctx, source)
	if err != nil {
		return err
	}
	encoded, err := json.Marshal(path)
	if err != nil {
		return err
	}
	_, err = p.gameData.AddGameData(ctx, gameID, pluginapi.GameDataUpdate{
		Game: map[string]json.RawMessage{gameField: encoded},
	})
	return err
}

func artworkFields(field string) (searchField, gameField string) {
	switch field {
	case "cover":
		return "cover", "cover_image"
	case "cover_image":
		return "cover", "cover_image"
	case "background":
		return "background", "background_image"
	case "background_image":
		return "background", "background_image"
	case "logo":
		return "logo", "logo_image"
	case "logo_image":
		return "logo", "logo_image"
	case "icon":
		return "icon", "icon"
	default:
		return "", ""
	}
}

func (p *Plugin) client() *Client {
	return NewSteamGridDB(p.apiKey)
}

// firstValue uses the saved value and, when it is missing, the equivalent
// environment variable. The environment keys are the same ones accepted before
// plugins.
func firstValue(value string, envKeys ...string) string {
	if value = strings.TrimSpace(value); value != "" {
		return value
	}
	for _, key := range envKeys {
		if value = strings.TrimSpace(os.Getenv(key)); value != "" {
			return value
		}
	}
	return ""
}
