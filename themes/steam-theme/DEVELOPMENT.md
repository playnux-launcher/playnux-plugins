# Steam-like theme

A Steam-style library interface with three views: List, Grid, and an independent
Big Picture screen. It uses only the public v3 theme bridge; it never reaches
into the host DOM.

## Files

| File | Purpose |
| --- | --- |
| `plugin.json` | Theme package. `entry` is the library frontend; `style` gives the fixed Playnux dialogs the matching palette. |
| `index.html` | Generated entry markup. |
| `app.css` | Generated stylesheet (tokens, shared base, library, Big Picture). |
| `app.js` | Generated runtime using the public theme bridge. |
| `theme.css` | Palette for the fixed System screens. |
| `src/` | Editable source, split by screen. See [`src/README.md`](src/README.md). |
| `build-theme.mjs` | Concatenates `src/` into the three entry files. |

## How it is built

There is no framework and no bundler. `build-theme.mjs` concatenates the source
files in dependency order: vocabulary and helpers, then state, then the screens,
then the bridge handshake. `app.css` is an import list over `src/**/*.css`, and
`index.html` is the concatenated markup. Every screen is plain JavaScript that
queries the library through `getGames`, keeps only its current page, and writes
DOM nodes; untrusted game text always goes through `textContent`.

The source is organized by responsibility:

- `src/shared/` — tokens, base styles, bridge, state, formatting, and shared UI;
- `src/pages/library/` — List, Grid, details, and their events;
- `src/pages/big-picture/` — shelf, grid, controller, hints, and settings;
- `src/markup/` — document shell and top bar.

## Behavior

- **List** shows the selected game's hero, logo, actions, metrics, and details.
  The sidebar uses game icons, falling back to initials; the vertical cover is
  never used as a logo.
- **Grid** keeps 2:3 covers. Its footer is the gray strip with the playtime only.
- **Big Picture** has two tabs: Recentes (a horizontal shelf) and Biblioteca (a
  poster grid). The selected shelf card expands into a 16:9 banner with the game
  logo at about 25% width in the bottom-right corner. Changing the selection
  crossfades the backdrop and re-animates the details block.
- The normal Grid and the Big Picture poster grid keep vertical covers. The shelf
  uses the landscape backdrop so art is not cropped into a poster.
- The top row includes host Notifications, the clock, a theme-owned avatar
  preview, and theme settings. The avatar is a placeholder: the public API does
  not expose a player profile.
- The settings drawer links to native Playnux Settings and Exit Big Picture.
  D-pad/keyboard focus moves through every action.
- Big Picture reads input through the shared runtime: D-pad/left stick moves,
  A selects, B leaves, X or Menu opens the settings drawer, and Y switches
  between the Recent shelf and the Library grid (keyboard: arrows, Enter,
  Escape, and `Y`). The theme only decides where focus goes.
- Enter only folds the on-screen keyboard away and puts the pad on the
  results: the search keeps its query and results, and a press picks a game.
  B steps back to the field, then closes and clears the query, so the library
  is never left filtered behind a closed overlay.
- Sizes are relative: the root follows the window and the host text scale, and
  the Big Picture chrome uses rem/em.
- Collections (Favorites, Recent, Installed) and the Big Picture grid tabs are
  Core queries through `getGames`. The theme keeps the current pages and adds
  the next page near the end.
- The details band has a persistent favorite toggle. The theme sends the action;
  the host saves and publishes the updated games.
- Big Picture requests trailer sources only after a game remains selected for
  three seconds, and only while the theme option is enabled. It prefers the
  host's validated local YouTube player when available and releases media when
  the selection or visible screen changes.
- The controller panel only swaps Xbox/PlayStation glyphs. It does not change the
  host's controller mapping.
- The theme advertises `ownsBigPictureControls` in its `ready` handshake. The
  host then hides its fixed Settings/Exit dock in Big Picture; this theme keeps
  both actions in its own drawer. Other themes keep the host dock unless they
  provide an equivalent menu.

## What comes from the shared runtime

The theme does not reimplement what every theme needs. The runtime at
`/theme-runtime/v3/` owns the bridge envelope and the `ready` handshake,
controller and keyboard input, the grid/focus walkers, the controller glyphs,
the settings drawer, the on-screen keyboard, locale formatting, filtering and
sorting, and preference persistence. `src/shared/` keeps thin adapters that bind
those helpers to this theme's state and vocabulary; each file says which runtime
member it uses.

## Limitations

- Small preferences (view mode, controller symbols, the trailer switch) go
  through the host: the runtime sends one small JSON object per theme, so they
  survive closing the app. The avatar is a data URL and too large for that
  budget, so it stays in `sessionStorage` for the frame's session.
- Interface text follows the host language from the state message (English or
  Portuguese), falling back to `navigator.language` before the first state.
- The trailer toggle is a persisted theme preference. Themes can request
  sources with `theme.getTrailerSources(gameId, highQuality?)`; the host returns
  available provider URLs and a local player URL for validated YouTube trailers.
- The public API sends no player profile, credentials, filesystem paths, or
  launch arguments. Trailer playback remains optional and is controlled by the
  theme's own preference.

## Preview

From the `Playnux` checkout run `make dev-view` and open `/?theme=steam` (or
`?theme=steam-theme`). The preview serves this package through
`/theme-view/steam-theme/` with the mock library, capabilities, logos, icons, and
plugin responses.

## Build

```bash
node build-theme.mjs
```

From the Plugins repository root, use `make build-themes` to regenerate this
theme and `make test-themes` to run its pagination and reduced-effects checks.
Playnux's Reduce visual effects preference is delivered as
`html[data-reduced-effects]`: the shared runtime removes transitions, blur,
filters and shadows, while this theme swaps its translucent library and Big
Picture panels to solid surfaces and skips the blurred backdrop artwork.
