package plugins

import (
	"embed"
	"encoding/json"
	"fmt"
	"io/fs"
	"strings"
)

// Package plugins embeds all package manifests for repository tests and
// tooling only. Plugin runtime code must declare its own version (see
// plugins/<id>/plugin.go or provider/manifest.go) instead of importing this
// package: Go deduplicates packages by import path across loaded .so files, so
// one older plugin would supply stale versions to every other plugin.
// version_test.go guards against imports of this package from plugin code.
//
//go:embed plugins/*/plugin.json themes/*/plugin.json
var packageManifests embed.FS

var versions = loadVersions()

func loadVersions() map[string]string {
	result := make(map[string]string)
	for _, pattern := range []string{
		"plugins/*/plugin.json",
		"themes/*/plugin.json",
	} {
		files, err := fs.Glob(packageManifests, pattern)
		if err != nil {
			panic(fmt.Errorf("list package manifests: %w", err))
		}
		for _, file := range files {
			data, err := packageManifests.ReadFile(file)
			if err != nil {
				panic(fmt.Errorf("read %s: %w", file, err))
			}
			var manifest struct {
				ID      string `json:"id"`
				Version string `json:"version"`
			}
			if err := json.Unmarshal(data, &manifest); err != nil {
				panic(fmt.Errorf("parse %s: %w", file, err))
			}
			if manifest.ID == "" || manifest.Version == "" {
				panic(fmt.Errorf("%s must declare id and version", file))
			}
			if _, exists := result[manifest.ID]; exists {
				panic(fmt.Errorf("duplicate plugin id %q", manifest.ID))
			}
			result[manifest.ID] = strings.TrimSpace(manifest.Version)
		}
	}
	return result
}

// Version returns the version declared in a package's plugin.json.
func Version(id string) string { return versions[id] }
