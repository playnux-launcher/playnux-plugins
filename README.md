# Playnux Plugins

External Playnux packages. A plugin becomes a `plugin.so` loaded at runtime; a
theme is a package with `plugin.json` and frontend assets.
Nothing here is compiled into the application, except for the shared Go code
under `shared/`, which plugins import.

## What stays built into Playnux

- Local Linux games (`linux`): `.desktop` shortcuts, Flatpak, and DRM-free
  folders.
- Manual games (`manual`): a Core domain, with no plugin.

Everything else lives in this repository:

- stores: `steam`, `epic`, `gog`, `xbox`, `emulation`;
- metadata: `igdb`, `steamgriddb`;
- compatibility: `protondb`, `anticheat`;
- themes: `steam-theme`, `playnite-light`.

## Folders

| Folder | What it holds |
| --- | --- |
| `cmd/<id>/` | The `main` package of a plugin: it exports `NewPlugin` and prints the manifest with `--manifest`. |
| `stores/`, `metadata/` | The domain code of each plugin, one package per plugin. |
| `shared/heroic/` | Go code two or more plugins share: Heroic and Legendary libraries, Proton folders, launch URIs. |
| `themes/<id>/` | A theme package with a frontend entry or palette stylesheet. |
| `examples/` | Teaching plugins that are not part of `dist/`; `plugin-connection` shows the full Core link. |
| `docs/` | Guides; start with [`PLUGIN-CONNECTION.md`](docs/PLUGIN-CONNECTION.md). |

## How a plugin talks to the Core

A plugin never imports the database, the window, or Wails. It implements an
interface, returns data or a command, and the Core persists, renders, or executes
it. [`examples/plugin-connection`](examples/plugin-connection/) is a runnable
plugin that shows the whole path: manifest, settings, a filesystem request, and
compatibility fields rendered on a game. The complete guide, including store and
metadata skeletons, is [`docs/PLUGIN-CONNECTION.md`](docs/PLUGIN-CONNECTION.md).

## Entry points and `cmd/`

The repository has one Go module and many plugins, so each plugin has a small
`main` package under `cmd/<id>/`. That package is only glue: it exports
`NewPlugin` and imports the implementation from its domain folder. The Steam
path is a representative example:

```text
cmd/steam/main.go        package main, NewPlugin() -> steam.NewProvider()
       |
       +-- imports --> stores/steam/   package steam: StoreProvider, commands, login
       |
       +-- go build --> dist/steam/plugin.so
       |
       +-- go run --manifest --> dist/steam/plugin.json
```

The entry point is intentionally tiny:

```go
// cmd/steam/main.go
func NewPlugin() pluginapi.Plugin { return steam.NewProvider() }
```

The Makefile runs the manifest printer and then the plugin build for every id:

```bash
cd ../Playnux-Plugins
go run ./cmd/steam --manifest > dist/steam/plugin.json
go build -tags "gtk3,production" -buildmode=plugin -o dist/steam/plugin.so ./cmd/steam
```

The result is the package layout Playnux loads at
the root of `dist/steam/`: `plugin.json` and `plugin.so`. `stores/steam` is a
normal package and is not loaded by itself; it becomes part of the `.so` through
the `cmd/steam` import. The same pattern maps `cmd/igdb` to `metadata/igdb` and
`cmd/protondb` to `compatibility/protondb`.

The small SDK examples instead put `main.go` at the folder root. Each SDK
example is an independent module with exactly one plugin, so the folder root is
the `main` package and `go build -buildmode=plugin .` is enough. Here, a root
`main.go` cannot represent nine plugins, and the `cmd/<id>` split keeps each
entry point, reusable domain package, and output package easy to find. In both
layouts Playnux sees only `plugin.json` and `plugin.so`; it does not care how the
author arranged the source.

## Build

```bash
make check   # tests
make dist    # dist/<id>/plugin.so + plugin.json for plugins, frontend assets for themes
```

Each plugin is a `main` package in `cmd/<id>` that exports `NewPlugin`. The `.so`
is opened by Playnux with `plugin.Open`; therefore it must be compiled with the
**same Go version and build tags** used for the Playnux binary and against the
same version of `github.com/playnux/core`. The official Linux app uses
`-tags gtk3,production`, so `GO_TAGS` in the Makefile defaults to it; a plugin
built without those tags is rejected even when the source code is identical.
`make dist` also prints the Go manifest to `plugin.json` so the catalog package
carries the same data as the code.

## Install manually

```bash
mkdir -p ~/.local/share/playnux/plugins/steam
cp dist/steam/plugin.so ~/.local/share/playnux/plugins/steam/plugin.so
cp dist/steam/plugin.json ~/.local/share/playnux/plugins/steam/plugin.json
```

Playnux also accepts the `.so` directly in the folder, as long as its
`plugin.json` sits beside it with the same name:

```bash
cp dist/steam/plugin.so ~/.local/share/playnux/plugins/steam.so
cp dist/steam/plugin.json ~/.local/share/playnux/plugins/steam.json
```

Playnux refuses a package without `plugin.json` or with an id, version, or
`apiVersion` that differs from the compiled plugin. To install from the catalog
instead of copying files, open **Settings → Plugins and stores → Plugin catalog**.

`PLAYNUX_PLUGIN_DIR=/another/path` changes the folder for tests. After installing
or updating a plugin, restart Playnux; Go plugins cannot be unloaded while the
process is running. A theme needs no restart: the Appearance screen lists it as
soon as it is installed and applies it when chosen.

## Theme packages

A theme is a package with two files:

```json
{
  "apiVersion": 1,
  "id": "steam-theme",
  "name": "Steam",
  "version": "1.0.0",
  "description": "The Steam client palette across the whole interface.",
  "kind": "theme",
  "style": "theme.css",
  "surface": "both"
}
```

`style` names the stylesheet inside the package; a theme cannot declare
capabilities, settings, slots, or data fields, and a package that ships `plugin.so`
is refused. The stylesheet overrides the CSS tokens (`--bg`, `--panel`, `--text`,
`--accent`, `--system-*`, …) and may rewrite the free screens' rules; the system
screens keep their layout and only change color and text font.

### Surfaces

`surface` says which screen the theme restyles. Appearance has two independent
choices — the library theme and the Big Picture theme — and each picker lists
the packages that match its slot.

| Value | Where it applies |
| --- | --- |
| `app` (or empty) | The library and the normal screens. |
| `big-picture` | Only the Big Picture screen. |
| `both` | The normal screens and Big Picture. |

Playnux scopes CSS presets to the selected surfaces. A theme can also supply
an HTML entry and own the List, Grid, and Big Picture layouts and navigation.
See the [SDK theme API](../Playnux-SDK/docs/THEMES.md) for the bridge and the
fixed Settings boundary.

The distributed themes are Playnite Light and Steam. Big Picture Cinema is no
longer packaged here because the built-in Big Picture now carries its
larger-cover tuning. An existing installation under
`~/.local/share/playnux/themes/big-picture-cinema/` keeps working until the user
removes it; if it is absent, Big Picture follows the normal fallback.

Install manually into `~/.local/share/playnux/themes/<id>/` with `plugin.json` and
the stylesheet, next to the `plugins/` folder. Ids are shared with plugins, so a
theme needs its own id: the Steam store plugin is `steam`, the Steam theme is
`steam-theme`.

## Security

The plugin runs inside the Playnux process through Go's `plugin` package. A plugin
with a bug can crash the application; that is why the catalog requires an exact PR,
SemVer version, and SHA-256. The Core still owns the database, the vault, and the
credentials; the plugin receives only the access token when it needs one.

Full frontends run in an isolated frame with the documented theme API.
The Core rejects native binaries in theme packages.
