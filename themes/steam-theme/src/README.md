# Steam-like theme source

Edit these source files. `app.js`, `app.css`, and `index.html` at the theme root
are generated package entry points; run `node build-theme.mjs` (or `make themes`
from the Plugins checkout) to rebuild them.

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
│   ├── app-state.js     library snapshot, selection, plugin request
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

## Rules

- A screen owns its markup, renderers, events, labels, and styles. Shared code
  goes in `shared/` only when both screens use it.
- Every size is relative. The root follows the window and `--theme-scale`; Big
  Picture chrome uses rem/em so it grows with the host setting.
- A color, radius, or motion value is a token in `tokens.css`. A screen never
  repeats a palette literal.
- Every string is in `i18n.js`. Renderers insert untrusted game text with
  `textContent`, never `innerHTML`.
- `build-theme.mjs` concatenates files in dependency order. Add a new file there
  before importing it from another module.
