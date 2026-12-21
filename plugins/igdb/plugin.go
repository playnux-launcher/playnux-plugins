package main

import (
	"context"
	"encoding/json"
	"fmt"
	"os"
	"strings"

	"github.com/playnux/core/plugins/api"
	plugins "github.com/playnux/plugins"
)

// Plugin adapts the IGDB client to Core game-data updates.
type Plugin struct {
	clientID     string
	clientSecret string
	gameData     pluginapi.GameDataAPI
	artwork      pluginapi.ArtworkAPI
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
		ID:              "igdb",
		Name:            "IGDB",
		Version:         plugins.Version("igdb"),
		Description:     "Synopsis, dates, genres, companies, ratings, and trailers from IGDB.",
		Kind:            pluginapi.KindMetadata,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityInfo,
		},
		DataFields: []pluginapi.PluginDataField{
			{Key: "name", Entity: pluginapi.EntityGame, Label: "Name", Type: pluginapi.ValueText},
			{Key: "sorting_name", Entity: pluginapi.EntityGame, Label: "Sorting name", Type: pluginapi.ValueText},
			{Key: "description", Entity: pluginapi.EntityGame, Label: "Description", Type: pluginapi.ValueLongText},
			{Key: "release_date", Entity: pluginapi.EntityGame, Label: "Release date", Type: pluginapi.ValueDate},
			{Key: "release_year", Entity: pluginapi.EntityGame, Label: "Release year", Type: pluginapi.ValueNumber},
			{Key: "genres", Entity: pluginapi.EntityGame, Label: "Genres", Type: pluginapi.ValueList},
			{Key: "tags", Entity: pluginapi.EntityGame, Label: "Tags", Type: pluginapi.ValueList},
			{Key: "developers", Entity: pluginapi.EntityGame, Label: "Developers", Type: pluginapi.ValueList},
			{Key: "publishers", Entity: pluginapi.EntityGame, Label: "Publishers", Type: pluginapi.ValueList},
			{Key: "critic_score", Entity: pluginapi.EntityGame, Label: "Critic score", Type: pluginapi.ValueScore},
			{Key: "community_score", Entity: pluginapi.EntityGame, Label: "Community score", Type: pluginapi.ValueScore},
			{Key: "features", Entity: pluginapi.EntityGame, Label: "Features", Type: pluginapi.ValueList},
			{Key: "platforms", Entity: pluginapi.EntityGame, Label: "Platforms", Type: pluginapi.ValueList},
			{Key: "trailer_url", Entity: pluginapi.EntityGame, Label: "Trailer", Type: pluginapi.ValueURL},
			{Key: "cover_image", Entity: pluginapi.EntityGame, Label: "Cover", Type: pluginapi.ValueURL},
			{Key: "background_image", Entity: pluginapi.EntityGame, Label: "Background", Type: pluginapi.ValueURL},
			{Key: "logo_image", Entity: pluginapi.EntityGame, Label: "Logo", Type: pluginapi.ValueURL},
			{Key: "icon", Entity: pluginapi.EntityGame, Label: "Icon", Type: pluginapi.ValueURL},
		},
		Settings: []pluginapi.SettingField{
			{Key: "client_id", Required: true},
			{Key: "client_secret", Secret: true, Required: true},
		},
		Actions: []pluginapi.UIAction{
			{ID: "igdb.search-images", Type: "search_images"},
		},
		Screens: []pluginapi.PluginScreen{{
			ID:          "igdb",
			Title:       "IGDB",
			Description: "Configure IGDB API access.",
			Page:        "pages/igdb.html",
		}},
		Translations: map[string]map[string]string{"pt-BR": {
			"IGDB":                       "IGDB",
			"Configure IGDB API access.": "Configure o acesso à API do IGDB.",
			"Client ID":                  "Client ID",
			"Client Secret":              "Client Secret",
			"Save credentials":           "Salvar credenciais",
			"Register an app in the ":    "Registre um aplicativo no ",
			"Twitch developer portal":    "portal de desenvolvedores da Twitch",
			" with https://localhost as redirect, choose Application Integration and Confidential type, and enable two-factor authentication.": " com https://localhost como redirecionamento, escolha Application Integration e o tipo Confidential e ative a autenticação de dois fatores.",
			"A client secret is saved. Leave the field blank to keep it.":                                                                      "Um client secret está salvo. Deixe o campo vazio para mantê-lo.",
			"Credentials saved.": "Credenciais salvas.",
		}},
	}
}

func (p *Plugin) WithSettings(settings map[string]string) pluginapi.Plugin {
	clientID := strings.TrimSpace(settings["client_id"])
	clientSecret := strings.TrimSpace(settings["client_secret"])
	if clientID == "" || clientSecret == "" {
		clientID = firstEnv("IGDB_CLIENT_ID", "TWITCH_CLIENT_ID")
		clientSecret = firstEnv("IGDB_CLIENT_SECRET", "TWITCH_CLIENT_SECRET")
	}
	return &Plugin{clientID: clientID, clientSecret: clientSecret}
}

func (p *Plugin) Configured() bool {
	return p.clientID != "" && p.clientSecret != ""
}

func (p *Plugin) SetGameDataAPI(api pluginapi.GameDataAPI) { p.gameData = api }

func (p *Plugin) SetArtworkAPI(api pluginapi.ArtworkAPI) { p.artwork = api }

// RefreshGameData fetches IGDB data for the game's current title and updates
// only the fields returned by IGDB. Existing values for omitted fields remain.
func (p *Plugin) RefreshGameData(ctx context.Context, gameID string) error {
	if p.gameData == nil {
		return fmt.Errorf("IGDB: game data API is not configured")
	}
	view, err := p.gameData.GetGameData(ctx, gameID, "game")
	if err != nil {
		return err
	}
	var name string
	if err := json.Unmarshal(view.Game["name"], &name); err != nil || strings.TrimSpace(name) == "" {
		return fmt.Errorf("IGDB: game has no usable name")
	}
	metadata, err := NewIGDB(p.clientID, p.clientSecret).Lookup(ctx, name)
	if err != nil {
		return err
	}
	fields := make(map[string]json.RawMessage)
	put := func(key string, value any) error {
		encoded, err := json.Marshal(value)
		if err == nil {
			fields[key] = encoded
		}
		return err
	}
	if metadata.Name != "" {
		if err := put("name", metadata.Name); err != nil {
			return err
		}
		if err := put("sorting_name", metadata.Name); err != nil {
			return err
		}
	}
	if metadata.Description != "" {
		if err := put("description", metadata.Description); err != nil {
			return err
		}
	}
	if metadata.ReleaseDate != nil {
		if err := put("release_date", metadata.ReleaseDate); err != nil {
			return err
		}
		if err := put("release_year", metadata.ReleaseDate.Year()); err != nil {
			return err
		}
	}
	if len(metadata.Genres) > 0 {
		if err := put("genres", metadata.Genres); err != nil {
			return err
		}
	}
	if len(metadata.Tags) > 0 {
		if err := put("tags", metadata.Tags); err != nil {
			return err
		}
	}
	if len(metadata.Developers) > 0 {
		if err := put("developers", metadata.Developers); err != nil {
			return err
		}
	}
	if len(metadata.Publishers) > 0 {
		if err := put("publishers", metadata.Publishers); err != nil {
			return err
		}
	}
	if metadata.CriticScore != nil {
		if err := put("critic_score", metadata.CriticScore); err != nil {
			return err
		}
	}
	if metadata.CommunityScore != nil {
		if err := put("community_score", metadata.CommunityScore); err != nil {
			return err
		}
	}
	if len(metadata.Features) > 0 {
		if err := put("features", metadata.Features); err != nil {
			return err
		}
	}
	if len(metadata.Platforms) > 0 {
		if err := put("platforms", metadata.Platforms); err != nil {
			return err
		}
	}
	if metadata.TrailerURL != "" {
		if err := put("trailer_url", metadata.TrailerURL); err != nil {
			return err
		}
	}
	importArtwork := func(key, source string) string {
		if source == "" || p.artwork == nil {
			return ""
		}
		var current string
		_ = json.Unmarshal(view.Game[key], &current)
		if strings.TrimSpace(current) != "" {
			return ""
		}
		path, err := p.artwork.DownloadArtwork(ctx, source)
		if err != nil {
			return ""
		}
		return path
	}
	if path := importArtwork("cover_image", metadata.Cover); path != "" {
		if err := put("cover_image", path); err != nil {
			return err
		}
	}
	if path := importArtwork("background_image", metadata.Background); path != "" {
		if err := put("background_image", path); err != nil {
			return err
		}
	}
	if path := importArtwork("logo_image", metadata.Logo); path != "" {
		if err := put("logo_image", path); err != nil {
			return err
		}
	}
	if path := importArtwork("icon", metadata.Icon); path != "" {
		if err := put("icon", path); err != nil {
			return err
		}
	}
	if len(fields) == 0 {
		return pluginapi.ErrMetadataNotFound
	}
	_, err = p.gameData.AddGameData(ctx, gameID, pluginapi.GameDataUpdate{Game: fields})
	return err
}

// firstEnv reads the first non-empty environment variable. The keys are the
// same ones accepted before plugins.
func firstEnv(keys ...string) string {
	for _, key := range keys {
		if value := strings.TrimSpace(os.Getenv(key)); value != "" {
			return value
		}
	}
	return ""
}
