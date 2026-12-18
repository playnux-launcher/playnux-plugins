package plugins_test

import (
	"testing"

	"github.com/playnux/core/plugins/api"
	"github.com/playnux/core/sources/contracts"
	"github.com/playnux/plugins/plugins/emulation/provider"
	"github.com/playnux/plugins/plugins/epic/provider"
	"github.com/playnux/plugins/plugins/gog/provider"
	"github.com/playnux/plugins/plugins/steam/provider"
	"github.com/playnux/plugins/plugins/xbox/provider"
)

func TestStoreManifestsMatchProviderIDs(t *testing.T) {
	providers := []store.StoreProvider{
		steam.NewProvider(),
		epic.NewProvider(),
		gog.NewProvider(),
		xbox.NewProvider(),
		emulation.NewProvider(),
	}
	seen := make(map[string]bool, len(providers))
	for _, provider := range providers {
		plugin, ok := provider.(pluginapi.Plugin)
		if !ok {
			t.Fatalf("%s does not implement pluginapi.Plugin", provider.ID())
		}
		manifest := plugin.Manifest()
		if err := manifest.Validate(); err != nil {
			t.Errorf("%s: invalid manifest: %v", provider.ID(), err)
		}
		if manifest.ID != provider.ID() {
			t.Errorf("manifest id %q != provider id %q", manifest.ID, provider.ID())
		}
		if manifest.Kind != pluginapi.KindStore {
			t.Errorf("%s: kind = %q, expected store", provider.ID(), manifest.Kind)
		}
		if seen[manifest.ID] {
			t.Errorf("duplicate store id: %s", manifest.ID)
		}
		seen[manifest.ID] = true
	}
}
