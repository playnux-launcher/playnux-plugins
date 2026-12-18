package epic

import (
	"github.com/playnux/core/plugins/api"
	"github.com/playnux/core/sources/contracts"
)

var (
	_ store.StoreProvider           = (*Provider)(nil)
	_ pluginapi.Plugin              = (*Provider)(nil)
	_ store.LoginProvider           = (*Provider)(nil)
	_ store.CredentialsSnapshotter  = (*Provider)(nil)
	_ store.OAuthRefresher          = (*Provider)(nil)
	_ store.InstalledImporter       = (*Provider)(nil)
	_ store.InstallLocator          = (*Provider)(nil)
	_ store.LibraryClassifier       = (*Provider)(nil)
	_ store.UnresolvedImportChecker = (*Provider)(nil)
	_ store.ApplicationProvider     = (*Provider)(nil)
)
