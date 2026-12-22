# Playnux Plugins

Official Playnux packages. A plugin becomes a `plugin.so` loaded at runtime; a
theme is a package with `plugin.json` and frontend assets.

This repository uses the Playnux SDK author mode: the SDK and Core are ignored
copies under `.playnux-sdk/` and `Playnux/`, and the Makefile mirrors
`Playnux-SDK/make-start/`.

## What stays built into Playnux

- Local Linux games (`linux`): a built-in plugin for `.desktop` and Flatpak shortcuts.
- Emulation (`emulation`): a built-in plugin compiled with the Core, with its own manifest, actions, and page for ROM folders and emulator profiles.
- Manual games (`manual`): a Core domain, with no plugin.

Everything else lives in this repository:

- Store plugins: `steam`, `epic`, `gog`, `xbox`;
- Metadata plugins: `igdb`, `steamgriddb`;
- Compatibility plugins: `protondb`, `anticheat`, `compatibility`;
- themes: `steam-theme`. See [`themes/README.md`](themes/README.md).

The built-in Playnux Dark theme (`theme-playnite-dark`) ships inside the app.

## Folders

- `plugins/<id>/`: native plugin entry point, manifest, README, implementation, pages and tests. Store implementations live in a `provider/` subpackage inside the same plugin.
- `themes/<id>/`: theme manifest and assets.
- `shared/`: common Go code.
- `tools/`: development utilities.

Copy an SDK template into `plugins/<id>/`, rename its manifest ID and implement the public contracts. The manifest owns the package version. The README and its images are included in the release archive.

## Commands

```bash
make help          # show commands
make check         # validate manifests and compare Core API with the SDK contract
make test          # theme checks, then Go tests/vet plus SDK contracts
make test-themes   # run theme helper and reduced-effects contract tests
make build-themes  # regenerate theme HTML/CSS/JavaScript bundles
make release       # build and package only packages with a new version (writes dist/)
make verify-release # re-verify archives listed in dist/release-plan.json
make sdk-update    # update the ignored .playnux-sdk/ and Playnux/ copies
make catalog       # print catalog registry entries from published GitHub Releases
make rpc-ping      # build the experimental out-of-process sample
```

`make test` first runs the Steam-like theme's Node checks, then checks the
remote refs in `playnux-sdk.json` (`sdkRef`/`coreRef`) before the Go and SDK
tests. Use `OFFLINE=1 make test` to skip the network check.

Each plugin is a `main` package in `plugins/<id>` that exports `NewPlugin`. The `.so`
is opened by Playnux with `plugin.Open`; therefore it must be compiled with the
**same Go version and build tags** used for the Playnux binary and against the
same version of `github.com/playnux/core`. Official Playnux releases are built
with Go 1.27.2; check `GO_VERSION` in the Playnux release workflow for the
version you are targeting, because a `.so` built with another toolchain does
not load. The official Linux app uses `-tags gtk3,production`; both builds also
use `-trimpath`.

Each package owns its exact SemVer in its `plugin.json`. Native plugins also
declare that same version in the manifest method of their own package
(`plugins/<id>/plugin.go` or `provider/manifest.go`); bump both together.
`make check` validates the manifests against the Core API and builds each
package against the current `Playnux/` Core to open the `.so` and compare its
`Manifest()` with `plugin.json`; `make test` repeats that verification.

Go plugins are linked with Core package hashes, so changing shared Core
packages, the Go toolchain, or build tags requires rebuilding and publishing
every affected plugin even when `apiVersion` is unchanged. `make release`
records `coreCommit`, `goVersion`, and artifact hashes in `dist/release-report.json`
and refuses a dirty checkout. A running Playnux process keeps an already loaded
`.so`; restart the app after installing or updating plugins, and never replace
a loaded binary in place.

Each plugin's `Manifest()` version is declared in its own package. Do not
import a shared package that embeds other packages' `plugin.json` or holds
per-plugin state: Go deduplicates packages by import path across loaded
plugins, so the first loaded `.so` would supply that package to all others
(this caused Epic/GOG/Steam 0.2.2 to report 0.2.1 when loaded after an older
package). `version_test.go` guards against this; the SDK also loads all built
plugins together in one process.

## Release and publication

Versions are declared in each `plugin.json`. Publication uses Git tags of the
form `<id>-v<version>` (for example `steam-v0.2.1`) as the record of what was
already published:

- `make release` builds packages with a new version, writes
  `dist/<id>-<version>.zip`, `.sha256`, a changelog, and
  `dist/release-plan.json`. Packages whose tag already exists are skipped.
- `.github/workflows/release.yml` runs `make test`, `make release`, and
  `make verify-release`, then creates one GitHub Release per item in
  `dist/release-plan.json`.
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
