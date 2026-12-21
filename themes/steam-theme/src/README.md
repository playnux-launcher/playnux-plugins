# Steam-like theme source

Edit these source files. `app.js`, `app.css`, and `index.html` at the theme root
are generated package entry points; run `node build-theme.mjs` inside the theme
folder to rebuild them.

## Layout

```text
src/
├── shared/
│   ├── tokens.css       design tokens: the only place with palette values
│   ├── base.css         reset, document chrome, shared widgets, shared motion
│   ├── i18n.js          locale and every interface string
│   ├── dom.js           DOM and artwork helpers
│   ├── format.js        locale-aware numbers, dates, and sizes
│   ├── preferences.js   session storage with an in-memory fallback
│   ├── elements.js      the long-lived DOM references
│   ├── messaging.js     outbound bridge envelope and action helpers
│   ├── ui.js            status notice and top-bar clock
│   ├── game-filter.js   shared filter and sort rules
│   ├── primary-action.js launch/install label and state
│   ├── big-picture-pagination.js Big Picture grid paging helpers
│   ├── app-state.js     library queries/pages, selection, plugin request
│   ├── localize.js      shared chrome labels
│   ├── shell-events.js  top bar, navigation, and Big Picture entry
│   └── bridge.js        inbound messages and page bootstrap
├── markup/
│   ├── head.html
│   └── shared/{topbar,footer}.html
├── pages/
│   ├── library/         index.html, render.js, events.js, localize.js, library.css
│   └── big-picture/     index.html, state.js, hints.js, render.js,
│                        events.js, controller.js, localize.js, big-picture.css
```

## What the runtime already owns

`window.PlaynuxTheme` (served by Playnux at `/theme-runtime/v3/`) owns the parts
that are not this theme's design:

| Runtime member | Used by |
| --- | --- |
| `bridge` | `shared/bridge.js` — ready handshake, state, actions, preferences |
| `i18n` | `shared/i18n.js` — host language and locale |
| `input` | `pages/big-picture/controller.js` — pad and keyboard actions |
| `nav` | `pages/big-picture/controller.js` — grid walk and focus helpers |
| `glyphs` | `pages/big-picture/hints.js` — footer hints and shoulder symbols |
| `keyboard` | `pages/big-picture/events.js` — on-screen keyboard |
| `settings` | `pages/big-picture/events.js` — settings drawer |
| `data` | `shared/game-filter.js`, `format.js`, `primary-action.js`, `dom.js`; artwork URL selection, thumbnail loading, and original-image fallback |
| `ui` | `shared/ui.js` — status notice and clock |

A new theme never has to rewrite those. `search` is also available for the Big
Picture search overlay (open, filter, submit, close, and clearing the query on
close); this theme keeps its own because of the custom caret and the crossfade
between the shelf and the grid.

## Rules

- A screen owns its markup, renderers, events, labels, and styles. Shared code
  goes in `shared/` only when both screens use it.
- Every size is relative. The root follows the window and `--theme-scale`; Big
  Picture chrome uses rem/em so it grows with the host setting.
- A color, radius, or motion value is a token in `tokens.css`. A screen never
  repeats a palette literal.
- Do not copy a helper the runtime already exports. `src/shared/` only adapts a
  runtime member to this theme's state or vocabulary.
- Every string is in `i18n.js`. Renderers insert untrusted game text with
  `textContent`, never `innerHTML`.
- `build-theme.mjs` concatenates files in dependency order. Add a new file there
  before importing it from another module.
