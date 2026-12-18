package xbox

import (
	"github.com/playnux/core/plugins/api"
	"github.com/playnux/core/sources/contracts"
)

var (
	_ store.StoreProvider          = (*Provider)(nil)
	_ pluginapi.Plugin             = (*Provider)(nil)
	_ store.LoginProvider          = (*Provider)(nil)
	_ store.LoginAvailability      = (*Provider)(nil)
	_ store.CredentialsSnapshotter = (*Provider)(nil)
	_ store.OAuthRefresher         = (*Provider)(nil)
)
