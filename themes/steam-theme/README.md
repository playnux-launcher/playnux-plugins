# Steam-like theme

A Steam-style library interface with three views: List, Grid, and an independent
Big Picture screen. It uses only the public v1 theme bridge; it never reaches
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
- Big Picture reads the gamepad itself: D-pad/left stick moves, A selects, B
  leaves, X or Menu opens the settings drawer, and Y switches between the Recent
  shelf and the Library grid (keyboard: arrows, Enter, Escape, and `Y`).
- Sizes are relative: the root follows the window and the host text scale, and
  the Big Picture chrome uses rem/em.
- Collections (Favorites, Recent, Installed) filter the real library. The Big
  Picture grid tabs use installed, favorite, and non-Steam state.
- The details band has a persistent favorite toggle. The theme sends the action;
  the host saves and publishes the new snapshot.
- The background trailer starts only after scrolling into the detail view and
  only while the theme option is enabled.
- The controller panel only swaps Xbox/PlayStation glyphs. It does not change the
  host's controller mapping.
- The theme advertises `ownsBigPictureControls` in its `ready` handshake. The
  host then hides its fixed Settings/Exit dock in Big Picture; this theme keeps
  both actions in its own drawer. Other themes keep the host dock unless they
  provide an equivalent menu.

## Limitations

The v1 theme API has no persistent storage, no language field, and no
`big_picture_trailer` flag:

- Controller symbols and the trailer option live in the page session.
  `sessionStorage` is used when available; memory is the fallback. They are not
  written to library settings.
- Interface text follows `navigator.language` (Portuguese or English) because the
  bridge does not send the chosen language.
- The trailer option is the theme's own visual preference. Its entrance is the
  host artwork with the preview's trailer motion, since the public API sends no
  video source.

## Preview

From the `Playnux` checkout run `make dev-view` and open `/?theme=steam`. The
preview serves this package through `/theme-view/steam-theme/` with the mock
library, capabilities, logos, icons, and plugin responses.

## Build

```bash
node build-theme.mjs
```
