package emulation

import (
	"github.com/playnux/core/plugins/api"
	"github.com/playnux/core/sources/contracts"
)

var (
	_ store.StoreProvider    = (*Provider)(nil)
	_ pluginapi.Plugin       = (*Provider)(nil)
	_ store.LocalProvider    = (*Provider)(nil)
	_ store.EmulationLibrary = (*Provider)(nil)
)
