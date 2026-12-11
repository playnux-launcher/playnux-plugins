package emulation

import "github.com/playnux/core/pluginapi"

func (p *Provider) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:  pluginapi.SupportedAPIVersion,
		ID:          "emulation",
		Name:        "Emulation",
		Version:     "0.1.0-alpha",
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
