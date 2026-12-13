package epic

import (
	"github.com/playnux/core/plugins/api"
	"github.com/playnux/core/sources/contracts"
)

var (
	_ store.StoreProvider           = (*Provider)(nil)
	_ pluginapi.Plugin              = (*Provider)(nil)
	_ store.WebAuthenticator        = (*Provider)(nil)
	_ store.CodeExchanger           = (*Provider)(nil)
	_ store.AuthSnapshotter         = (*Provider)(nil)
	_ store.TokenRefresher          = (*Provider)(nil)
	_ store.InstalledImporter       = (*Provider)(nil)
	_ store.InstallLocator          = (*Provider)(nil)
	_ store.LibraryClassifier       = (*Provider)(nil)
	_ store.UnresolvedImportChecker = (*Provider)(nil)
	_ store.ApplicationProvider     = (*Provider)(nil)
)
