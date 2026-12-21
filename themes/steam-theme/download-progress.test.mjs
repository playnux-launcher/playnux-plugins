import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

const root = new URL('./', import.meta.url);
async function readSiblingProject(paths) {
  for (const path of paths) {
    const url = new URL(path, root);
    try {
      await access(url);
      return readFile(url, 'utf8');
    } catch {}
  }
  throw new Error(`Required project file not found: ${paths.join(', ')}`);
}

const [bridge, docs, state, markup, styles] = await Promise.all([
  readSiblingProject([
    '../../../Playnux/ui/frontend/src/theme/runtime/bridge.ts',
    '../../Playnux/ui/frontend/src/theme/runtime/bridge.ts',
  ]),
  readSiblingProject([
    '../../../Playnux-SDK/docs/THEMES.md',
    '../../.playnux-sdk/docs/THEMES.md',
  ]),
  readFile(new URL('src/shared/app-state.js', root), 'utf8'),
  readFile(new URL('src/markup/shared/footer.html', root), 'utf8'),
  readFile(new URL('src/shared/base.css', root), 'utf8'),
]);

test('public ThemeState defines read-only System download progress', () => {
  assert.match(bridge, /export interface ThemeDownloadProgress/);
  for (const field of [/active: boolean/, /label: string/, /item: string/, /total: number/, /finished: number/, /failures: number/, /error\?: string/]) {
    assert.match(bridge, field);
  }
  assert.match(bridge, /downloadProgress\?: ThemeDownloadProgress/);
  assert.match(bridge, /normalizedDownloadProgress\(next\.downloadProgress\)/);
  assert.match(docs, /`downloadProgress`.*System queue snapshot/);
});

test('Steam-like shows progress and lets only the theme dismiss completed state', () => {
  assert.match(markup, /id="downloadProgressText" role="status" aria-live="polite"/);
  assert.match(markup, /id="downloadProgressDismiss"/);
  assert.match(state, /renderDownloadProgress\(state\.downloadProgress\)/);
  assert.match(state, /if \(state\.downloadProgress\?\.active\) return/);
  assert.match(state, /downloadProgressDismissed = true/);
  assert.match(state, /current\.error/);
  assert.match(styles, /\.download-progress\[hidden\]\s*\{\s*display:\s*none;/);
});
