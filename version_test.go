package plugins

import "testing"

func TestOfficialPluginVersionsAreConfigured(t *testing.T) {
	ids := []string{
		"steam", "epic", "gog", "xbox", "emulation",
		"igdb", "steamgriddb", "protondb", "anticheat", "compatibility",
	}
	for _, id := range ids {
		if version := Version(id); version == "" {
			t.Errorf("Version(%q) is empty; add it to that package's plugin.json", id)
		}
	}
}
