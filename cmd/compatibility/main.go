package main

import (
	"encoding/json"
	"os"

	"github.com/playnux/core/plugins/api"
	"github.com/playnux/plugins/misc/compatibility"
)

func NewPlugin() pluginapi.Plugin { return compatibility.NewPlugin() }

func main() {
	if len(os.Args) == 2 && os.Args[1] == "--manifest" {
		_ = json.NewEncoder(os.Stdout).Encode(NewPlugin().Manifest())
	}
}
