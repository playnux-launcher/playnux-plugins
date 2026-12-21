package xbox

import (
	"github.com/playnux/core/plugins/api"
	plugins "github.com/playnux/plugins"
)

func (p *Provider) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:      pluginapi.SupportedAPIVersion,
		APIMinorVersion: pluginapi.SupportedAPIMinorVersion,
		ID:              "xbox",
		Name:            "Xbox",
		Version:         plugins.Version("xbox"),
		Description:     "Xbox library through Microsoft Store.",
		Kind:            pluginapi.KindStore,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityLibrary,
			pluginapi.CapabilityLaunch,
			pluginapi.CapabilityWebLogin,
		},
		Actions: []pluginapi.UIAction{{ID: "xbox.sign-in", Type: "login"}},
		Screens: []pluginapi.PluginScreen{{
			ID:          "xbox",
			Title:       "Xbox",
			Description: "Sign in with the Microsoft account you use on Xbox.",
			Page:        "pages/xbox.html",
		}},
		Translations: map[string]map[string]string{"pt-BR": {
			"Xbox": "Xbox",
			"Sign in with the Microsoft account you use on Xbox.": "Entre com a conta Microsoft que você usa no Xbox.",
			"Sign in to Xbox…":                              "Entrar em Xbox…",
			"Sign in with Microsoft…":                       "Entrar com a Microsoft…",
			"A browser window opens to finish the sign-in.": "Uma janela do navegador abre para concluir o login.",
			"Waiting for sign-in…":                          "Aguardando login…",
			"Account connected.":                            "Conta conectada.",
			"games imported.":                               "jogos importados.",
		}},
	}
}
