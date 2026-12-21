package steam

import (
	"github.com/playnux/core/plugins/api"
	plugins "github.com/playnux/plugins"
)

// Manifest declares Steam's source capabilities and the System UI it needs.
func (p *Provider) Manifest() pluginapi.Manifest {
	return pluginapi.Manifest{
		APIVersion:      pluginapi.SupportedAPIVersion,
		APIMinorVersion: pluginapi.SupportedAPIMinorVersion,
		ID:              "steam",
		Name:            "Steam",
		Version:         plugins.Version("steam"),
		Description:     "Local Steam library and web sign-in.",
		Icon:            "assets/icon.png",
		Kind:            pluginapi.KindStore,
		Capabilities: []pluginapi.Capability{
			pluginapi.CapabilityLibrary,
			pluginapi.CapabilityLaunch,
			pluginapi.CapabilityInstall,
			pluginapi.CapabilityUninstall,
		},
		Settings: []pluginapi.SettingField{
			{Key: "account_id", Required: true},
			{Key: "api_key", Secret: true},
		},
		Actions: []pluginapi.UIAction{
			{ID: "steam.detect-account", Type: "detect_account"},
			{ID: "steam.search-games", Type: "search"},
		},
		Screens: []pluginapi.PluginScreen{{
			ID:          "steam",
			Title:       "Steam",
			Description: "Use your Steam ID and optional Web API key to import your library. Playnux detects the ID from your signed-in Steam client when available.",
			Page:        "pages/steam.html",
		}},
		Translations: map[string]map[string]string{
			"pt-BR": {
				"Steam": "Steam",
				"Use your Steam ID and optional Web API key to import your library. Playnux detects the ID from your signed-in Steam client when available.": "Use seu Steam ID e, opcionalmente, uma chave da Web API para importar sua biblioteca. Quando possível, o Playnux detecta o ID do cliente Steam conectado.",
				"Steam ID":                   "Steam ID",
				"Steam Web API key":          "Chave da Web API da Steam",
				"Detect account":             "Detectar conta",
				"Save account":               "Salvar conta",
				"Find your Steam ID on your": "Encontre seu Steam ID na",
				"Steam account page":         "página da conta Steam",
				"Optional. Create a key at":  "Opcional. Crie uma chave em",
				"A Web API key is saved. Leave the field blank to keep it.": "Uma chave da Web API está salva. Deixe o campo vazio para mantê-la.",
				"Account configured.":                           "Conta configurada.",
				"Account detected. Save to import the library.": "Conta detectada. Salve para importar a biblioteca.",
				"No signed-in Steam account was found.":         "Nenhuma conta Steam conectada foi encontrada.",
				"Account saved. The library will sync now.":     "Conta salva. A biblioteca será sincronizada agora.",
			},
		},
	}
}
