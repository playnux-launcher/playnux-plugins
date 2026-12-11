package plugins

import (
	_ "embed"
	"encoding/json"
	"fmt"
	"strings"
)

//go:embed plugin-versions.json
var versionsJSON string

var versions map[string]string

func init() {
	if err := json.Unmarshal([]byte(versionsJSON), &versions); err != nil {
		panic(fmt.Errorf("parse plugin-versions.json: %w", err))
	}
}

// Version returns the independently managed release version for one plugin.
func Version(id string) string { return strings.TrimSpace(versions[id]) }
