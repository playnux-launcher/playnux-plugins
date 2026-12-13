package xbox

import (
	"github.com/playnux/core/plugins/api"
	plugins "github.com/playnux/plugins"
)

func (p *Provider) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:  pluginapi.SupportedAPIVersion,
		ID:          "xbox",
		Name:        "Xbox",
		Version:     plugins.Version("xbox"),
		Description: "Xbox library through Microsoft Store.",
		Kind:        pluginapi.KindStore,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityLibrary,
			pluginapi.CapabilityLaunch,
			pluginapi.CapabilityWebLogin,
		},
	}
}
