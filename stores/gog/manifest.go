package gog

import (
	"github.com/playnux/core/plugins/api"
	plugins "github.com/playnux/plugins"
)

func (p *Provider) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:  pluginapi.SupportedAPIVersion,
		ID:          "gog",
		Name:        "GOG",
		Version:     plugins.Version("gog"),
		Description: "GOG library through Heroic and web sign-in.",
		Kind:        pluginapi.KindStore,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityLibrary,
			pluginapi.CapabilityLaunch,
			pluginapi.CapabilityInstall,
			pluginapi.CapabilityUninstall,
			pluginapi.CapabilityWebLogin,
			pluginapi.CapabilityFileSystem,
		},
	}
}
