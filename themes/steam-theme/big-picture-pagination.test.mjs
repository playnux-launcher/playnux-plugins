import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('./src/shared/big-picture-pagination.js', import.meta.url), 'utf8');
const appState = await readFile(new URL('./src/shared/app-state.js', import.meta.url), 'utf8');
const bpState = await readFile(new URL('./src/pages/big-picture/state.js', import.meta.url), 'utf8');
const bpController = await readFile(new URL('./src/pages/big-picture/controller.js', import.meta.url), 'utf8');
const bpRender = await readFile(new URL('./src/pages/big-picture/render.js', import.meta.url), 'utf8');
const libraryRender = await readFile(new URL('./src/pages/library/render.js', import.meta.url), 'utf8');
const context = vm.createContext({});
vm.runInContext(`${source}\nglobalThis.api={bigPictureNextIndex,bigPicturePageOffset,createBigPicturePageCache};`, context);
const { bigPictureNextIndex: next, bigPicturePageOffset: offset, createBigPicturePageCache: cache } = context.api;

test('invalid and empty grid inputs fail closed', () => {
  assert.equal(next(0, 0, 5, 'right'), -1);
  assert.equal(next(-1, 10, 5, 'right'), -1);
  assert.equal(next(0, 10, 0, 'right'), -1);
  assert.equal(next(0, 10, 5, 'sideways'), -1);
});
test('row-major directions preserve grid columns and clamp edges', () => {
  assert.equal(next(6, 20, 5, 'left'), 5);
  assert.equal(next(6, 20, 5, 'right'), 7);
  assert.equal(next(6, 20, 5, 'up'), 1);
  assert.equal(next(6, 20, 5, 'down'), 11);
  assert.equal(next(9, 12, 5, 'right'), -1);
  assert.equal(next(8, 12, 5, 'down'), 11);
  assert.equal(next(11, 12, 5, 'down'), -1);
});
test('page offsets align to page boundaries', () => {
  assert.equal(offset(59), 0);
  assert.equal(offset(60), 60);
  assert.equal(offset(121), 120);
  assert.equal(offset(-1), -1);
});
test('cache retains active neighbours and evicts old pages', () => {
  const pages = cache(3);
  pages.set(0, ['a'], 0);
  pages.set(60, ['b'], 60);
  pages.set(120, ['c'], 120);
  pages.set(180, ['d'], 180);
  assert.equal(pages.size(), 2);
  assert.equal(pages.get(0), undefined);
  assert.deepEqual(Array.from(pages.get(180)), ['d']);
});
test('Big Picture separates the ten recent games from its paged grid', () => {
  assert.match(appState, /recentGames:\s*\[\]/);
  assert.match(appState, /filters:\s*\{\s*recent:\s*true\s*\}[\s\S]*?limit:\s*10/);
  assert.match(appState, /sort:\s*\{\s*field:\s*"name"[\s\S]*?limit:\s*GRID_PAGE_SIZE/);
  assert.match(appState, /const recentQuery = state\.surface === "big-picture" && bigPictureMode === "home"/);
  assert.match(appState, /selectedSnapshot = selectedId[\s\S]*?\[\.\.\.state\.games, \.\.\.state\.recentGames\]/);
  assert.match(appState, /state\.recentGames = \(selectedRecent \? \[selectedRecent, \.\.\.items\] : items\)\.slice\(0, 10\)/);
  assert.match(appState, /state\.games = items/);
  assert.match(bpRender, /function recentGames\(\)\s*\{\s*return state\.recentGames;/);
});
test('confirming a Big Picture game returns home with Play focused after the recent query', () => {
  assert.match(bpState, /function openBigPicture\(mode, reset, focusPlay = false\)/);
  assert.match(bpState, /refreshGames\(\)\.then\(\(\) => \{[\s\S]*?byId\("bpPlay"\)\.focus/);
  assert.match(bpController, /if \(action === "accept"\) openBigPicture\("home", true, true\)/);
});
test('Big Picture crossfades cover and banner layers only after artwork is ready', () => {
  assert.match(bpRender, /recent-art-front/);
  assert.match(bpRender, /recent-art-back/);
  assert.match(bpRender, /incoming\.dataset\.artworkOptimized === "true"[\s\S]*?incoming\.style\.backgroundImage/);
  assert.match(bpRender, /incoming\.classList\.add\("is-visible"\)[\s\S]*?current\.classList\.remove\("is-visible"\)/);
  assert.match(bpRender, /Keep each card's logo image node warm/);
});
test('Big Picture artwork wait stops for rejected URLs, detached cards, cancellation, and timeout', () => {
  assert.match(bpRender, /const safeArt = art \? safeArtworkURL\(art\) : ""/);
  assert.match(bpRender, /if \(!safeArt\) \{[\s\S]*?setBackgroundArtwork\(incoming, "", role\)/);
  assert.match(bpRender, /const isCurrentArtwork = \(\) => card\.isConnected[\s\S]*?card\.dataset\.art === art[\s\S]*?incoming\.dataset\.artworkSource === safeArt/);
  assert.match(bpRender, /ARTWORK_REVEAL_TIMEOUT_MS = 4000/);
  assert.match(bpRender, /now - startedAt < ARTWORK_REVEAL_TIMEOUT_MS/);
  assert.match(libraryRender, /node\.dataset\.artworkRequest !== requestID/);
});
test('artwork requests with no optimized size settle on the accepted original', async () => {
  assert.match(libraryRender, /if \(thumbnail === source\) \{[\s\S]*?node\.dataset\.artworkOptimized = "true";\s*setArtwork\(node, source\)/);
});
