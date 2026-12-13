package steam

import (
	"github.com/playnux/core/plugins/api"
	"github.com/playnux/core/sources/contracts"
)

var (
	_ store.StoreProvider          = (*Provider)(nil)
	_ pluginapi.Plugin             = (*Provider)(nil)
	_ store.WebAuthenticator       = (*Provider)(nil)
	_ store.CookieAuthenticator    = (*Provider)(nil)
	_ store.InstalledImporter      = (*Provider)(nil)
	_ store.AccountIDAuthenticator = (*Provider)(nil)
	_ store.AccountIDValidator     = (*Provider)(nil)
	_ store.LocalAccountDetector   = (*Provider)(nil)
	_ store.RuntimeLocations       = (*Provider)(nil)
	_ store.TrailerProvider        = (*Provider)(nil)
	_ store.ApplicationProvider    = (*Provider)(nil)
	_ store.AuthSnapshotter        = (*Provider)(nil)
)
