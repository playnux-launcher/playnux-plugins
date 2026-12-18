package steam

import (
	"strings"

	gamemodel "github.com/playnux/core/game"
	"github.com/playnux/core/sources/contracts"
)

// MatchesProcess identifies a running Steam game from the environment that
// Steam places on its child processes. Runner selection belongs to the
// Compatibility plugin.
func (p *Provider) MatchesProcess(game *gamemodel.Game, process store.ProcessInfo) bool {
	if game == nil {
		return false
	}
	for _, key := range []string{"SteamAppId", "SteamGameId"} {
		if strings.TrimSpace(process.Env[key]) == strings.TrimSpace(game.GameID) {
			return true
		}
	}
	return false
}
