package plugins

import "testing"

func TestOfficialPluginVersionsAreConfigured(t *testing.T) {
	ids := []string{
		"steam", "epic", "gog", "xbox", "emulation",
		"igdb", "steamgriddb", "protondb", "anticheat",
	}
	for _, id := range ids {
		if version := Version(id); version == "" {
			t.Errorf("Version(%q) is empty; add it to plugin-versions.json", id)
		}
	}
}
