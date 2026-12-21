package epic

import (
	"github.com/playnux/core/plugins/api"
	plugins "github.com/playnux/plugins"
)

func (p *Provider) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:      pluginapi.SupportedAPIVersion,
		APIMinorVersion: pluginapi.SupportedAPIMinorVersion,
		ID:              "epic",
		Name:            "Epic Games",
		Version:         plugins.Version("epic"),
		Description:     "Epic library through Heroic/Legendary and web sign-in.",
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
		Actions: []pluginapi.UIAction{{ID: "epic.sign-in", Type: "login"}},
		Screens: []pluginapi.PluginScreen{{
			ID:          "epic",
			Title:       "Epic Games",
			Description: "Connect your Epic Games account to sync its library.",
			Page:        "pages/epic.html",
		}},
		Translations: map[string]map[string]string{"pt-BR": {
			"Epic Games": "Epic Games",
			"Connect your Epic Games account to sync its library.": "Conecte sua conta Epic Games para sincronizar a biblioteca.",
			"Sign in to Epic Games…":                               "Entrar em Epic Games…",
			"A browser window opens to finish the sign-in.":        "Uma janela do navegador abre para concluir o login.",
			"Waiting for sign-in…":                                 "Aguardando login…",
			"Account connected.":                                   "Conta conectada.",
			"games imported.":                                      "jogos importados.",
		}},
	}
}
