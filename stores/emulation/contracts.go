package emulation

import (
	"github.com/playnux/core/pluginapi"
	"github.com/playnux/core/store"
)

var (
	_ store.StoreProvider    = (*Provider)(nil)
	_ pluginapi.Plugin       = (*Provider)(nil)
	_ store.LocalProvider    = (*Provider)(nil)
	_ store.EmulationLibrary = (*Provider)(nil)
)
