package xbox

import "github.com/playnux/core/pluginapi"

func (p *Provider) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:  pluginapi.SupportedAPIVersion,
		ID:          "xbox",
		Name:        "Xbox",
		Version:     "1.0.0",
		Description: "Xbox library through Microsoft Store.",
		Kind:        pluginapi.KindStore,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityLibrary,
			pluginapi.CapabilityLaunch,
			pluginapi.CapabilityWebLogin,
		},
	}
}
