package main

import (
	"encoding/json"
	"os"
	"github.com/playnux/plugins/plugins/steam/provider"

	"github.com/playnux/core/plugins/api"
)

// NewPlugin is the entry point Playnux reads when opening the .so.
func NewPlugin() pluginapi.Plugin { return steam.NewProvider() }

func main() {
	if len(os.Args) == 2 && os.Args[1] == "--manifest" {
		_ = json.NewEncoder(os.Stdout).Encode(NewPlugin().Manifest())
	}
}
