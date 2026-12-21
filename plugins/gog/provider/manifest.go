package gog

import (
	"github.com/playnux/core/plugins/api"
	plugins "github.com/playnux/plugins"
)

func (p *Provider) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:      pluginapi.SupportedAPIVersion,
		APIMinorVersion: pluginapi.SupportedAPIMinorVersion,
		ID:              "gog",
		Name:            "GOG",
		Version:         plugins.Version("gog"),
		Description:     "GOG library through Heroic and web sign-in.",
		Icon:            "assets/icon.png",
		Kind:            pluginapi.KindStore,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityLibrary,
			pluginapi.CapabilityLaunch,
			pluginapi.CapabilityInstall,
			pluginapi.CapabilityUninstall,
			pluginapi.CapabilityWebLogin,
			pluginapi.CapabilityFileSystem,
		},
		Actions: []pluginapi.UIAction{{ID: "gog.sign-in", Type: "login"}},
		Screens: []pluginapi.PluginScreen{{
			ID:          "gog",
			Title:       "GOG",
			Description: "Connect your GOG account to sync its library.",
			Page:        "pages/gog.html",
		}},
		Translations: map[string]map[string]string{"pt-BR": {
			"GOG": "GOG",
			"Connect your GOG account to sync its library.": "Conecte sua conta GOG para sincronizar a biblioteca.",
			"Sign in to GOG…":                               "Entrar em GOG…",
			"A browser window opens to finish the sign-in.": "Uma janela do navegador abre para concluir o login.",
			"Waiting for sign-in…":                          "Aguardando login…",
			"Account connected.":                            "Conta conectada.",
			"games imported.":                               "jogos importados.",
		}},
	}
}
