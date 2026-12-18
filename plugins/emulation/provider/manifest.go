package emulation

import (
	"github.com/playnux/core/plugins/api"
	plugins "github.com/playnux/plugins"
)

func (p *Provider) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:  pluginapi.SupportedAPIVersion,
		ID:          "emulation",
		Name:        "Emulation",
		Version:     plugins.Version("emulation"),
		Description: "Emulator catalog and ROM folders.",
		Kind:        pluginapi.KindStore,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityEmulators,
			pluginapi.CapabilityLocalLibrary,
			pluginapi.CapabilityLibrary,
			pluginapi.CapabilityLaunch,
		},
	}
}
