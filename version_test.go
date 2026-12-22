package plugins

import (
	"io/fs"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestPluginRuntimeDoesNotImportSharedRootPackage(t *testing.T) {
	err := filepath.WalkDir("plugins", func(path string, entry fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		if entry.IsDir() || !strings.HasSuffix(path, ".go") || strings.HasSuffix(path, "_test.go") {
			return nil
		}
		data, readErr := os.ReadFile(path)
		if readErr != nil {
			return readErr
		}
		if strings.Contains(string(data), `"github.com/playnux/plugins"`) {
			t.Errorf("%s imports the shared module root; Go deduplicates that package across loaded plugins, so versions or state embedded there can leak between plugins. Keep each plugin's version/manifest in its own package.", path)
		}
		return nil
	})
	if err != nil {
		t.Fatal(err)
	}
}

func TestOfficialPluginVersionsAreConfigured(t *testing.T) {
	ids := []string{
		"steam", "epic", "gog", "xbox",
		"igdb", "steamgriddb", "protondb", "anticheat", "compatibility",
	}
	for _, id := range ids {
		if version := Version(id); version == "" {
			t.Errorf("Version(%q) is empty; add it to that package's plugin.json", id)
		}
	}
}
