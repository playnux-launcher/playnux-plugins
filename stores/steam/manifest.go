package steam

import (
	"github.com/playnux/core/plugins/api"
	plugins "github.com/playnux/plugins"
)

// Manifest identifies the store as a plugin. Settings stay on Steam's own
// login/account screen; the manifest covers capabilities and slots.
func (p *Provider) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:  pluginapi.SupportedAPIVersion,
		ID:          "steam",
		Name:        "Steam",
		Version:     plugins.Version("steam"),
		Description: "Local Steam library and web sign-in.",
		Kind:        pluginapi.KindStore,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityLibrary,
			pluginapi.CapabilityLaunch,
			pluginapi.CapabilityInstall,
			pluginapi.CapabilityUninstall,
			pluginapi.CapabilityWebLogin,
		},
	}
}
