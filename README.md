# Playnux Plugins

Official Playnux packages. A plugin becomes a `plugin.so` loaded at runtime; a
theme is a package with `plugin.json` and frontend assets.

This repository uses the Playnux SDK author mode: the SDK and Core are ignored
copies under `.playnux-sdk/` and `Playnux/`, and the Makefile mirrors
`Playnux-SDK/make-start/`.

## What stays built into Playnux

- Local Linux games (`linux`): `.desktop` shortcuts, Flatpak, and DRM-free
  folders.
- Manual games (`manual`): a Core domain, with no plugin.

Everything else lives in this repository:

- stores: `steam`, `epic`, `gog`, `xbox`, `emulation`;
- metadata: `igdb`, `steamgriddb`;
- misc: `protondb`, `anticheat`, `compatibility`;
- themes: `steam-theme`. See [`themes/README.md`](themes/README.md).

## Folders

| Folder | What it holds |
| --- | --- |
| `cmd/<id>/` | One native plugin package: `main.go` (`package main`, exports `NewPlugin` and prints `--manifest`), `plugin.json`, and `README.md`. |
| `cmd/rpc-ping/`, `cmd/test_steam/` | Internal tools without a package manifest: the experimental out-of-process plugin sample and a Steam connection helper. They are not part of any release package. |
| `stores/`, `metadata/`, `misc/` | The domain code of each plugin, one Go package per plugin, imported by its `cmd/<id>` entry point. |
| `shared/` | Go code two or more plugins share (Heroic/Legendary libraries, login flow, launch URIs). |
| `themes/<id>/` | A theme package: `plugin.json`, `README.md`, and its assets. [`themes/README.md`](themes/README.md) is the index. |
| `internal/` | Repository-only helpers. |

Every package keeps its `README.md` beside `plugin.json`; that README is the
long description shown in the plugin store and goes into the release ZIP. Installed packages use their local README, while available packages use the catalog URL. The
short `description` stays in `plugin.json`; screenshots and other images can
live in the package’s `images/` folder and use relative Markdown links.

## Add a plugin

Copy the closest SDK example from `.playnux-sdk/templates/plugins/`. Keep its
Go implementation as the package under the matching category (`stores/`,
`metadata/`, or `misc/`), rename its folder and manifest ID, and put the small
entry point in `cmd/<id>/` together with `plugin.json` and `README.md` (move
them from the copied example folder). The
[SDK plugin guide](https://github.com/playnux-launcher/playnux-SDK/blob/main/docs/PLUGIN-GUIDE.md)
lists the required and optional contracts. Package folders are discovered from
`plugin.json`; there is no central version list.

## How a plugin talks to the Core

A plugin never imports the database, the window, or Wails. It implements an
interface, returns data or a command, and the Core persists, renders, or executes
it. The runnable connection example lives in
`.playnux-sdk/templates/plugins/misc/example-game-data`;
[`docs/PLUGIN-CONNECTION.md`](https://github.com/playnux-launcher/playnux-SDK/blob/main/docs/PLUGIN-CONNECTION.md)
covers the full path.

## Entry points and `cmd/`

The repository is one Go module with many plugins. Each native plugin package
lives in `cmd/<id>/` beside its `main.go`, `plugin.json`, and `README.md`:

```text
cmd/steam/main.go        package main, NewPlugin() -> steam.NewProvider()
       +-- imports --> stores/steam/   package steam: StoreProvider, commands, login
```

```go
// cmd/steam/main.go
func NewPlugin() pluginapi.Plugin { return steam.NewProvider() }
```

The same pattern maps `cmd/igdb` to `metadata/igdb` and `cmd/protondb` to
`misc/protondb`. Themes have no Go entry.

## Commands

```bash
make help          # show commands
make check         # validate manifests and compare Core API with the SDK contract
make test          # sync SDK/Core refs, then Go tests/vet plus SDK contracts
make release       # build and package only packages with a new version (writes dist/)
make sdk-update    # update the ignored .playnux-sdk/ and Playnux/ copies
make catalog       # print catalog registry entries from published GitHub Releases
make rpc-ping      # build the experimental out-of-process sample
```

`make test` checks the remote refs in `playnux-sdk.json` (`sdkRef`/`coreRef`)
before testing. Use `OFFLINE=1 make test` to skip the network check.

Each plugin is a `main` package in `cmd/<id>` that exports `NewPlugin`. The `.so`
is opened by Playnux with `plugin.Open`; therefore it must be compiled with the
**same Go version and build tags** used for the Playnux binary and against the
same version of `github.com/playnux/core`. Official Playnux releases are built
with Go 1.27.2; check `GO_VERSION` in the Playnux release workflow for the
version you are targeting, because a `.so` built with another toolchain does
not load. The official Linux app uses `-tags gtk3,production`; both builds also
use `-trimpath`.

Each package owns its exact SemVer in its `plugin.json`; `version.go` embeds
those manifests so the compiled Go manifest uses the same version. `make check`
validates the manifests against the Core API.

## Release and publication

Versions are declared in each `plugin.json`. Publication uses Git tags of the
form `<id>-v<version>` (for example `steam-v0.2.0`) as the record of what was
already published:

- `make release` builds packages with a new version, writes
  `dist/<id>-<version>.zip`, `.sha256`, a changelog, and
  `dist/release-plan.json`. Packages whose tag already exists are skipped.
- `.github/workflows/release.yml` runs `make test` and `make release`, then
  creates one GitHub Release per item in `dist/release-plan.json`.
- Releases from this repository are not signed. Official package signatures
  are added in the Playnux-catalog repository; this repository has no signing
  secret.

`.github/workflows/playnux-sdk.yml` runs the project and SDK contract tests on
every push and PR. It has read-only permissions and no signing secret.

## Install manually

`make release` writes one `dist/<id>-<version>.zip` per new package, with
`plugin.json`, `README.md`, and `plugin.so` (or the theme assets). Install it
with **Settings → Plugins and stores → Install from file…**, or extract it into
the plugin folder:

```bash
mkdir -p ~/.local/share/playnux/plugins/steam
unzip -o dist/steam-<version>.zip -d ~/.local/share/playnux/plugins/steam
```

Extract a theme ZIP into `~/.local/share/playnux/themes/<id>/` instead.
Playnux also accepts a loose `.so` directly in the plugins folder, as long as
its `plugin.json` sits beside it with the same base name (`steam.so` and
`steam.json`).

Playnux refuses a package without `plugin.json` or with an id, version, or
`apiVersion` that differs from the compiled plugin. To install from the catalog
instead of a local ZIP, open **Settings → Plugins and stores… → Store**.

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
- `.playnux-sdk/templates/themes/` — starting points: `minimal`,
  `big-picture`, and `complete`.

Appearance has two independent pickers, the library theme and the Big Picture
theme, and each lists the packages whose `surface` matches it. Install manually
into `~/.local/share/playnux/themes/<id>/` with `plugin.json` and the assets it
declares. Theme ids share the namespace with plugins, so `steam` is the store
and `steam-theme` is the theme. A theme applies without restarting.

`steam-theme` is alpha and stays an alpha package; `make release` packages it
with its new version like any other package. The built-in Playnux Dark theme
(`theme-playnite-dark`) ships inside the application, not in this repository;
Playnite Light is not distributed here either. Big Picture Cinema is no longer
packaged, because the built-in Big Picture now carries its larger-cover tuning:
a folder left under `~/.local/share/playnux/themes/big-picture-cinema/` by an
older install keeps loading until the user removes it, but a fresh install has
no such theme and Big Picture follows its default fallback.

## Security

The plugin runs inside the Playnux process through Go's `plugin` package, so it
is not sandboxed: it has the same files, network, and processes the user has. A
plugin with a bug can crash the application; that is why the catalog requires
an exact SemVer version, a SHA-256 hash, and an Ed25519 signature. The manifest
capabilities gate what the Core hands over, not what native code can do by
itself. The Core still owns the database, the vault, and the credentials; the
plugin receives the session data it needs (account, access token, cookies, API
key, and extension), but the refresh token stays in the Core vault.

A theme has no native code — the Core rejects native binaries in theme packages.
An HTML theme runs its JavaScript in a separate frame with
`sandbox="allow-scripts"`, an opaque origin, and a CSP of `default-src 'none'`
plus same-package assets and `https:` images and media. It cannot touch the app
DOM, storage, or credentials, and scripted network calls (`fetch`, XHR,
WebSocket) and forms are blocked, while `https:` images and media still load.
See [`themes/README.md`](themes/README.md) for the details.
