# Themes

Every folder here is one installable theme. A theme is a frontend package, not
a plugin: it has no Go code, declares no capabilities, and never touches the
Core, the database, or the filesystem. It queries the library from the Core
through the version 3 theme API and draws the library and, optionally, Big
Picture.

| Folder | Surface | What it is |
| --- | --- | --- |
| [`steam-theme/`](steam-theme/) | both | Experimental alpha release (`0.1.0-alpha`). Some visual details are still being refined. |

The contracts and the runnable examples live in the SDK:
[`docs/THEMES.md`](https://github.com/playnux-launcher/playnux-SDK/blob/main/docs/THEMES.md) is normative, and
[`templates/`](https://github.com/playnux-launcher/playnux-SDK/tree/main/templates) has the SDK's theme starters and
complete examples.

## What a theme package contains

```text
my-theme/
├── plugin.json      manifest: id, version, kind: "theme", entry and/or style
├── index.html       frontend entry, when the theme draws its own interface
├── theme.css        optional palette for the fixed Playnux dialogs
├── app.css          generated or hand-written stylesheet
└── app.js           generated or hand-written frontend code
```

`plugin.json` is the only required file. Its fields:

| Field | Meaning |
| --- | --- |
| `apiVersion` | Always `3` for the current package contract. |
| `id` | Lowercase, immutable, unique. It is also the folder name and the address the host serves the package from. |
| `name`, `description`, `version` | Display metadata and exact SemVer. |
| `kind` | `"theme"`. |
| `entry` | The HTML entry. Without it the theme is CSS-only. |
| `style` | A stylesheet with the allowed color and typography tokens for the fixed System dialogs. |
| `surface` | `app`, `big-picture`, or `both`; it decides which Appearance picker lists the theme. |

A theme cannot declare capabilities, settings, slots, or data fields.

## The two shapes

1. **CSS-only.** No `entry`; the theme supplies the allowed palette tokens for
   the fixed Playnux screens (System dialogs, Settings, Properties) from
   `docs/THEMES.md`. It does not draw the library.
2. **HTML frontend.** `entry` points to a page the host opens in an isolated
   frame with `sandbox="allow-scripts"`. The theme owns its markup, CSS,
   animation, keyboard handling, and local state for the surfaces it declares.

An HTML theme can ship `style` as well, so the native Settings screen matches
its palette, but structure and behavior of System screens always stay native.

The frame is sandboxed, so a theme runs its own JavaScript but has no access to
the app: `sandbox="allow-scripts"` gives it an opaque origin, and the page is
served with `Content-Security-Policy: sandbox allow-scripts; default-src 'none'`.
Same-package scripts and styles, `https:` images and media, and local fonts are
allowed; `fetch`, `XMLHttpRequest`, WebSocket, and forms are not, and the Core and
its data can only be reached through the bridge below. Remote images and media
still load, so keep every asset inside the package when the theme should not
contact other hosts.

## How a theme runs

```text
Playnux Core ── state/gamesResult/gameDataResult/trailerSources/runResult/actionResult ──▶ theme frame
             ◀── ready/request/preferences/action/run ──
```

- The frame attaches its listener, then sends a single `ready` message with
  `channel: "playnux:theme"` and `version: 3`. The host only reveals the frame
  after it.
- The host sends `state` on readiness, on a surface change, and at the start
  and end of an operation. It carries `surface`, `textScale`, `busy`,
  `language`, `reducedEffects`, `notificationCount`, optional
  `downloadProgress`, `themeId`, and `preferences`. It does not carry a library
  list.
- The theme sends `request` messages: `games` (search, filters, sorting, fields,
  and pagination run by the Core), `gameData`, `addGameData`, `gameLaunch`,
  `addGameLaunch`, `trailerSources`, and `optimizedArtwork`; it refreshes on
  `libraryChanged` and `gamesUpdated`. It sends `run` with a namespaced plugin
  action ID (`plugin.action`, with JSON arguments) and gets a JSON result, and
  `action` messages for launch, install, uninstall, favorite, properties, and
  the native screens. The host validates every action and keeps confirmation,
  progress, and errors.
- Big Picture is entered and left through `action` messages. The host owns the
  window, full screen, and the fade.

Game names and descriptions are untrusted: insert them with `textContent`, never
with `innerHTML`.

## The shared runtime

Playnux serves `/theme-runtime/v3/playnux-theme.js` and `.css` to every frame.
The runtime is optional but highly recommended: it already implements the bridge
envelope, controller and keyboard input, focus walkers, controller glyphs, the
settings drawer, the on-screen keyboard, the Big Picture search overlay, locale
formatting, filtering and sorting, and preference persistence.

```html
<link rel="stylesheet" href="/theme-runtime/v3/playnux-theme.css">
<script src="/theme-runtime/v3/playnux-theme.js"></script>
```

```js
const { bridge, data, glyphs, input, keyboard, nav, search, settings, ui } = window.PlaynuxTheme;
```

The module list and every signature are in
[`docs/THEMES.md`](https://github.com/playnux-launcher/playnux-SDK/blob/main/docs/THEMES.md#shared-theme-runtime-optional).
Anything the runtime owns does not belong in a theme: a theme keeps its layout,
its skin, its vocabulary, and its selection logic.

## Making a theme

1. Copy a starting point from
   [`Playnux-SDK/templates`](https://github.com/playnux-launcher/playnux-SDK/tree/main/templates):
   - [`minimal`](https://github.com/playnux-launcher/playnux-SDK/tree/main/templates/themes/minimal) — one HTML file on the raw bridge;
   - [`big-picture`](https://github.com/playnux-launcher/playnux-SDK/tree/main/templates/themes/big-picture) — the minimum controller navigation and search;
   - [`complete`](https://github.com/playnux-launcher/playnux-SDK/tree/main/templates/themes/complete) — the complete reference with List/Grid views, plugin data, and the settings drawer.
2. Edit `plugin.json`: a new `id`, name, description, and version.
3. Write the interface. Keep every size relative (`rem`, `em`, `clamp()`) and
   scale the root with `--theme-scale`, which the runtime publishes from the
   host's `textScale`.
4. Check the frame in the development preview, then pack and install it:

   Copy the folder into `themes/` in this repository, bump `version` in
   `plugin.json`, then run `make test` and `make release`. The release ZIP is
   written to `dist/<id>-<version>.zip`.

   Install the ZIP with **Settings → Plugins and stores… → Store → Install from
   file…**, then pick the theme in **Appearance**.
5. Split the source when the theme grows. `steam-theme` is the model: one folder
   per screen, a `shared/` folder for cross-screen code, and a small build
   script that concatenates them.

## Building and previewing this repository's themes

```bash
# rebuild steam-theme's generated app.js, app.css, and index.html
cd themes/steam-theme && node build-theme.mjs && cd ../..
# validate and package with a new version
make test && make release
```

The development preview serves the generated files from the theme folder, not
`src/`. After editing `src/`, run `node build-theme.mjs` again before you reload
the preview. From the `Playnux` checkout:

```bash
make dev-view
```

Then open `http://127.0.0.1:9246/?theme=steam` for the library. The theme
folders are served through `/theme-view/<id>/`, exactly as the Core serves them
in the app.

## Rules

- Every interface string is in English in the source and localized through the
  theme's own vocabulary table; game text is never translated.
- A color, radius, or motion value is a token, not a literal repeated per file.
- A theme never imports the Core, reads a credential, or runs a command.
- `plugin.json` stays in sync with the package: version bumps are exact SemVer.
