package gog

import "github.com/playnux/core/pluginapi"

func (p *Provider) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:  pluginapi.SupportedAPIVersion,
		ID:          "gog",
		Name:        "GOG",
		Version:     "0.1.0-alpha",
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
