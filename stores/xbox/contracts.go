package xbox

import (
	"github.com/playnux/core/plugins/api"
	"github.com/playnux/core/sources/contracts"
)

var (
	_ store.StoreProvider    = (*Provider)(nil)
	_ pluginapi.Plugin       = (*Provider)(nil)
	_ store.WebAuthenticator = (*Provider)(nil)
	_ store.CodeExchanger    = (*Provider)(nil)
	_ store.AuthSnapshotter  = (*Provider)(nil)
)
