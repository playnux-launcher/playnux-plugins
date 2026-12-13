package steamgriddb

import "github.com/playnux/core/plugins/api"

var (
	_ pluginapi.Plugin              = (*Plugin)(nil)
	_ pluginapi.GameDataAPIConsumer = (*Plugin)(nil)
	_ pluginapi.GameDataRefresher   = (*Plugin)(nil)
	_ pluginapi.ArtworkAPIConsumer  = (*Plugin)(nil)
	_ pluginapi.ArtworkActionProvider = (*Plugin)(nil)
)
