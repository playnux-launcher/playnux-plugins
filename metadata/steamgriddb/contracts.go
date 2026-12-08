package steamgriddb

import "github.com/playnux/core/pluginapi"

var (
	_ pluginapi.MetadataPlugin = (*Plugin)(nil)
	_ pluginapi.ArtworkPicker  = (*Plugin)(nil)
)
