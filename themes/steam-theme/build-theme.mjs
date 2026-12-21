import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const source = join(root, 'src');
const read = (path) => readFile(join(source, path), 'utf8');

// Build the package entry points from small, page-owned source files. The
// runtime bundle stays a classic single module so its shared state and bridge
// handshake have one owner, while edits remain scoped to shared/library/Big
// Picture. Order matters for top-level initialization: vocabulary and helpers
// first, then state, then screens, then the bridge handshake.
const scripts = [
  'shared/i18n.js',
  'shared/dom.js',
  'shared/format.js',
  'shared/preferences.js',
  'shared/elements.js',
  'shared/messaging.js',
  'shared/ui.js',
  'shared/game-filter.js',
  'shared/primary-action.js',
  'shared/big-picture-pagination.js',
  'shared/app-state.js',
  'shared/localize.js',
  'pages/library/render.js',
  'pages/library/localize.js',
  'pages/library/events.js',
  'pages/big-picture/state.js',
  'pages/big-picture/hints.js',
  'pages/big-picture/render.js',
  'pages/big-picture/localize.js',
  'pages/big-picture/events.js',
  'pages/big-picture/controller.js',
  'shared/shell-events.js',
  'shared/bridge.js',
];
const markup = [
  'markup/head.html',
  'markup/shared/topbar.html',
  'pages/library/index.html',
  'pages/big-picture/index.html',
  'markup/shared/footer.html',
];
const styles = [
  'shared/tokens.css',
  'shared/base.css',
  'pages/library/library.css',
  'pages/big-picture/big-picture.css',
];

await writeFile(join(root, 'app.js'), (await Promise.all(scripts.map(read))).join('\n'));
await writeFile(join(root, 'index.html'), (await Promise.all(markup.map(read))).join('\n'));
await writeFile(join(root, 'app.css'), styles.map((path) => `@import url("src/${path}");`).concat('').join('\n'));
