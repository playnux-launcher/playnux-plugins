# Playnux Plugins

External Playnux packages. A plugin becomes a `plugin.so` loaded at runtime; a
theme is a package with `plugin.json` and one stylesheet, and ships no code.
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
| `themes/<id>/` | A theme package: `plugin.json` plus `theme.css`. No Go code. |

## Build

```bash
make check   # tests
make dist    # dist/<id>/plugin.so + plugin.json for plugins, theme.css for themes
```

Each plugin is a `main` package in `cmd/<id>` that exports `NewPlugin`. The `.so`
is opened by Playnux with `plugin.Open`; therefore it must be compiled with the
**same Go version** used for the Playnux binary and against the same version of
`github.com/playnux/core`. `make dist` also prints the Go manifest to
`plugin.json` so the catalog package carries the same data as the code.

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

A Big Picture theme must keep every selector under `.big-picture`; the stylesheet
loads globally, so an unscoped rule would restyle the library too. A theme you
install for Big Picture is never applied to the library, and the library theme
never replaces it. The styles are separate files, one per view of the library
(`sidebar.css`, `details.css`, `game-info.css`, `compatibility.css`, `grid.css`,
`cards.css`, `drawer.css`) plus `big-picture.css`, so a theme can change one
view's size and position without touching the others.

Install manually into `~/.local/share/playnux/themes/<id>/` with `plugin.json` and
the stylesheet, next to the `plugins/` folder. Ids are shared with plugins, so a
theme needs its own id: the Steam store plugin is `steam`, the Steam theme is
`steam-theme`.

## Security

The plugin runs inside the Playnux process through Go's `plugin` package. A plugin
with a bug can crash the application; that is why the catalog requires an exact PR,
SemVer version, and SHA-256. The Core still owns the database, the vault, and the
credentials; the plugin receives only the access token when it needs one.

A theme is not code, but its stylesheet still loads inside the app: it can hide
or move elements, so treat a theme package as reviewed content, not as a neutral
image. The Core refuses a theme package that ships a `.so` and serves only the
stylesheet declared in `plugin.json`.
