package steamgriddb

import (
	"context"
	"os"
	"strings"

	"github.com/playnux/core/pluginapi"
	plugins "github.com/playnux/plugins"
)

// Plugin adapts the SteamGridDB client to the Core metadata contract and to
// the artwork picker in the UI.
type Plugin struct {
	apiKey string
}

// NewPlugin returns the plugin without credentials; the Core applies the
// saved settings with WithSettings before using it.
func NewPlugin() *Plugin {
	return &Plugin{}
}

func (p *Plugin) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:  pluginapi.SupportedAPIVersion,
		ID:          "steamgriddb",
		Name:        "SteamGridDB",
		Version:     plugins.Version("steamgriddb"),
		Description: "Covers, backgrounds, logos, and icons from SteamGridDB.",
		Kind:        pluginapi.KindMetadata,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityArtwork,
		},
		Settings: []pluginapi.SettingField{
			{
				Key:      "api_key",
				Label:    "API key",
				Type:     pluginapi.SettingPassword,
				Required: true,
				Secret:   true,
				Help:     "Sign in to your SteamGridDB account, open the API preferences, and generate a personal key.",
				HelpURL:  "https://www.steamgriddb.com/profile/preferences/api",
			},
		},
	}
}

func (p *Plugin) Fields() []string {
	return []string{"cover", "background", "logo", "icon"}
}

func (p *Plugin) WithSettings(settings map[string]string) pluginapi.MetadataPlugin {
	return &Plugin{apiKey: firstValue(settings["api_key"], "STEAMGRIDDB_API_KEY", "SGDB_API_KEY")}
}

func (p *Plugin) Configured() bool {
	return p.apiKey != ""
}

func (p *Plugin) Lookup(ctx context.Context, name string) (*pluginapi.Metadata, error) {
	return p.client().Lookup(ctx, name)
}

func (p *Plugin) SearchImages(ctx context.Context, name, field string) ([]pluginapi.ArtworkImage, error) {
	choices, err := p.client().SearchImages(ctx, name, field)
	if err != nil {
		return nil, err
	}
	images := make([]pluginapi.ArtworkImage, 0, len(choices))
	for _, choice := range choices {
		images = append(images, pluginapi.ArtworkImage{
			URL:       choice.URL,
			Thumbnail: choice.Thumb,
			Width:     choice.Width,
			Height:    choice.Height,
		})
	}
	return images, nil
}

func (p *Plugin) LookupImage(ctx context.Context, name, field string) (string, error) {
	return p.client().LookupImage(ctx, name, field)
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
