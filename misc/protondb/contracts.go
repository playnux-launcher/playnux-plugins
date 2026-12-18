package protondb

import "github.com/playnux/core/plugins/api"

var (
	_ pluginapi.Plugin              = (*Plugin)(nil)
	_ pluginapi.GameDataAPIConsumer = (*Plugin)(nil)
	_ pluginapi.ActionHandler       = (*Plugin)(nil)
	_ pluginapi.GameDataRefresher   = (*Plugin)(nil)
)
