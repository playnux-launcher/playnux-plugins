package plugins

import (
	_ "embed"
	"strings"
)

// Version is the package version shared by every official plugin.
//
//go:embed VERSION
var version string

func Version() string { return strings.TrimSpace(version) }
