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
- themes: `steam-theme`. See [`themes/README.md`](themes/README.md) for how a theme is made.

## Folders

| Folder | What it holds |
| --- | --- |
| `cmd/<id>/` | The `main` package of a plugin: it exports `NewPlugin` and prints the manifest with `--manifest`. |
| `stores/`, `metadata/` | The domain code of each plugin, one package per plugin. |
| `shared/heroic/` | Go code two or more plugins share: Heroic and Legendary libraries, Proton folders, launch URIs. |
| `themes/<id>/` | A theme package with a frontend entry or palette stylesheet; [`themes/README.md`](themes/README.md) is the index. |
| `docs/` | Repository-specific documentation. Plugin contracts and examples live in the [Playnux-SDK](https://github.com/playnux-launcher/playnux-SDK). |

## How a plugin talks to the Core

A plugin never imports the database, the window, or Wails. It implements an
interface, returns data or a command, and the Core persists, renders, or executes
it. The runnable connection example, including manifest, settings, filesystem
requests, and compatibility fields, lives in
[`Playnux-SDK/templates/example-connection`](https://github.com/playnux-launcher/playnux-SDK/tree/main/templates/example-connection).
The SDK's [`Plugin connection guide`](https://github.com/playnux-launcher/playnux-SDK/blob/main/docs/PLUGIN-CONNECTION.md)
covers the full path, along with store and metadata examples.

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
go build -trimpath -tags "gtk3,production" -buildmode=plugin -o dist/steam/plugin.so ./cmd/steam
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
same version of `github.com/playnux/core`. Official Playnux releases are built
with Go 1.27.2; check `GO_VERSION` in the Playnux release workflow for the
version you are targeting, because a `.so` built with another toolchain does
not load. The official Linux app uses
`-tags gtk3,production`, so `GO_TAGS` in the Makefile defaults to it; a plugin
built without those tags is rejected even when the source code is identical.
Both the app and plugin release builds also use `-trimpath`, because their Core
checkouts live at different paths in CI and Go includes build paths in plugin
package hashes.
`plugin-versions.json` at the repository root is the version source for each
official plugin. Bump only the entries for packages that changed; the shared
manifest helper embeds the file so the Go manifest and packaged `plugin.json`
stay in sync.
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

## Themes

A theme is a package here too, but it is not a plugin: `kind` is `"theme"`, it
declares at most an `entry` HTML frontend and a `style` palette, and a package
that ships `plugin.so` is refused. Capabilities, settings, slots, and data
fields are not allowed.

Each kind of detail has one normative home; this README only points there:

- [`themes/README.md`](themes/README.md) — package layout and manifest fields,
  the two shapes (CSS-only or HTML frontend), surfaces, the sandbox, and how to
  build and preview the themes in this repository.
- [`Playnux-SDK/docs/THEMES.md`](https://github.com/playnux-launcher/playnux-SDK/blob/main/docs/THEMES.md) — the
  normative contract: browser API, message bridge, the fixed Settings boundary,
  and the optional shared runtime.
- [`Playnux-SDK/templates/`](https://github.com/playnux-launcher/playnux-SDK/tree/main/templates) — starting points:
  `minimal-theme`, `minimal-big-picture`, and `example-theme`.

Appearance has two independent pickers, the library theme and the Big Picture
theme, and each lists the packages whose `surface` matches it. Install manually
into `~/.local/share/playnux/themes/<id>/` with `plugin.json` and the assets it
declares. Theme ids share the namespace with plugins, so `steam` is the store
and `steam-theme` is the theme. A theme applies without restarting.

`steam-theme` is still alpha and is not included in release packages. `make
themes` builds it to `dist/steam-theme/` for local testing; `make dist` includes
only entries in `RELEASE_THEMES`. The built-in Playnux Dark theme (`theme-playnite-dark`)
ships inside the application, not in this repository; Playnite Light is not
distributed here either. Big Picture Cinema is no longer packaged, because the
built-in Big Picture now carries its larger-cover tuning: a folder left under
`~/.local/share/playnux/themes/big-picture-cinema/` by an older install keeps
loading until the user removes it, but a fresh install has no such theme and Big
Picture follows its default fallback.

## Security

The plugin runs inside the Playnux process through Go's `plugin` package, so it
is not sandboxed: it has the same files, network, and processes the user has. A
plugin with a bug can crash the application; that is why the catalog requires an
exact PR, SemVer version, and SHA-256. The manifest capabilities gate what the
Core hands over, not what native code can do by itself. The Core still owns the
database, the vault, and the credentials; the plugin receives only the access
token when it needs one.

A theme has no native code — the Core rejects native binaries in theme packages.
An HTML theme runs its JavaScript in a separate frame with
`sandbox="allow-scripts"`, an opaque origin, and a CSP of `default-src 'none'`
plus same-package assets and `https:` images and media. It cannot touch the app
DOM, storage, or credentials, and scripted network calls (`fetch`, XHR,
WebSocket) and forms are blocked, while `https:` images and media still load.
See [`themes/README.md`](themes/README.md) for the details.
