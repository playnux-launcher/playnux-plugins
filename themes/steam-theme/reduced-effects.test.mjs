import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('./', import.meta.url);
const [tokens, library, bigPicture, bigPictureHTML] = await Promise.all([
  readFile(new URL('src/shared/tokens.css', root), 'utf8'),
  readFile(new URL('src/pages/library/library.css', root), 'utf8'),
  readFile(new URL('src/pages/big-picture/big-picture.css', root), 'utf8'),
  readFile(new URL('src/pages/big-picture/index.html', root), 'utf8'),
]);

test('reduced mode switches theme surfaces to solid colors while normal colors stay intact', () => {
  assert.match(tokens, /--steam-color-status:\s*rgba\(/);
  const reduced = /:root\[data-reduced-effects\]\s*\{([^}]*)\}/.exec(tokens)?.[1] ?? '';
  assert.ok(reduced.length > 0);
  assert.match(reduced, /--steam-color-status:\s*#[0-9a-f]{6}/i);
  assert.match(reduced, /--steam-color-big-picture-scrim:\s*#[0-9a-f]{6}/i);
  assert.doesNotMatch(reduced, /rgba\(|transparent|color-mix/i);
});

test('reduced mode removes blurred artwork and makes Big Picture panels opaque', () => {
  assert.match(library, /html\[data-reduced-effects\] \.content\[data-tint="image"\]::before\s*\{\s*display:\s*none;/);
  assert.match(library, /html\[data-reduced-effects\] \.hero\s*\{\s*background:\s*var\(--steam-color-canvas\);/);
  assert.match(library, /html\[data-reduced-effects\] \.hero\s*\{[^}]*-webkit-mask-image:\s*none;/);
  assert.match(library, /html\[data-reduced-effects\] \.summary,\s*html\[data-reduced-effects\] \.box/);
  assert.match(bigPicture, /html\[data-reduced-effects\] \.bpbg,\s*html\[data-reduced-effects\] \.bpbg-next\s*\{\s*display:\s*none;/);
  assert.match(bigPicture, /html\[data-reduced-effects\] \.bp::after\s*\{\s*background:\s*var\(--steam-color-big-picture-canvas\);/);
  assert.match(bigPicture, /html\[data-reduced-effects\] \.recent-card::after\s*\{\s*background:\s*var\(--steam-color-big-picture-panel\);/);
  assert.match(bigPicture, /html\[data-reduced-effects\] \.bp-search\s*\{\s*background:\s*var\(--steam-color-big-picture-panel\);/);
  const reducedBlock = /html\[data-reduced-effects\] \.bp.is-grid \.bp-top,[\s\S]*?\{([^}]*)\}/.exec(bigPicture)?.[0] ?? '';
  for (const className of ['bp-search-overlay', 'bp-search-panel', 'bp-grid-top']) {
    assert.ok(reducedBlock.includes(`.${className}`), `reduced panel rule must include .${className}`);
    assert.match(bigPictureHTML, new RegExp(`class="[^"]*\\b${className}\\b`), `.${className} must exist in Big Picture HTML`);
  }
  assert.match(reducedBlock, /background:\s*var\(--steam-color-big-picture-panel\)/);
  assert.match(bigPicture, /html\[data-reduced-effects\] \.bp.is-grid .bp-top,[\s\S]*?background:\s*var\(--steam-color-big-picture-panel\)/);
});
