package heroic

import (
	"os"
	"path/filepath"
)

// ProtonDirectories lists where Heroic installs managed Proton/Wine. The store
// plugin declares these folders to the Core; the runner does not know Heroic.
func ProtonDirectories() []string {
	var dirs []string
	if config, err := os.UserConfigDir(); err == nil {
		dirs = append(dirs, filepath.Join(config, "heroic/tools/proton"))
	}
	if home, err := os.UserHomeDir(); err == nil {
		dirs = append(dirs, filepath.Join(home, ".var/app/com.heroicgameslauncher.hgl/config/heroic/tools/proton"))
	}
	return dirs
}
