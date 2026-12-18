package plugins

import (
	"embed"
	"encoding/json"
	"fmt"
	"io/fs"
	"strings"
)

// Each package owns its version in the plugin.json rooted in its package folder
// (plugins/<id>/ for native plugins and themes/<id>/ for themes). Embedding the
// manifests lets the Go entry points use that same version without a second
// central version table.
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
