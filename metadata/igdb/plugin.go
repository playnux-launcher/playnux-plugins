package igdb

import (
	"context"
	"os"
	"strings"

	"github.com/playnux/core/pluginapi"
	plugins "github.com/playnux/plugins"
)

// Plugin adapts the IGDB client to the Core metadata contract.
type Plugin struct {
	clientID     string
	clientSecret string
}

// NewPlugin returns the plugin without credentials; the Core applies the
// saved settings with WithSettings before using it.
func NewPlugin() *Plugin {
	return &Plugin{}
}

func (p *Plugin) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:  pluginapi.SupportedAPIVersion,
		ID:          "igdb",
		Name:        "IGDB",
		Version:     plugins.Version("igdb"),
		Description: "Synopsis, dates, genres, companies, ratings, and trailers from IGDB.",
		Kind:        pluginapi.KindMetadata,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityInfo,
		},
		Settings: []pluginapi.SettingField{
			{
				Key:         "client_id",
				Label:       "Client ID",
				Type:        pluginapi.SettingText,
				Required:    true,
				Placeholder: "Twitch application client ID",
				Help:        "Register an app in the Twitch developer portal with https://localhost as the redirect, choose Application Integration, and select the Confidential type. Enable two-factor authentication.",
				HelpURL:     "https://dev.twitch.tv/console/apps",
			},
			{
				Key:      "client_secret",
				Label:    "Client Secret",
				Type:     pluginapi.SettingPassword,
				Required: true,
				Secret:   true,
				Help:     "Open Manage and generate the secret with New Secret.",
			},
		},
	}
}

func (p *Plugin) Fields() []string {
	return []string{
		"name", "description", "release_date", "genres", "developers", "publishers",
		"critic_score", "community_score", "tags", "features", "platforms", "trailer",
	}
}

func (p *Plugin) WithSettings(settings map[string]string) pluginapi.MetadataPlugin {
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

func (p *Plugin) Lookup(ctx context.Context, name string) (*pluginapi.Metadata, error) {
	return NewIGDB(p.clientID, p.clientSecret).Lookup(ctx, name)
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
