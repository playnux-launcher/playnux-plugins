// Application state and the reducer for host `state` messages.
//
// This file owns the library snapshot, the selected game, List/Grid view
// preferences, and the plugin-data request. Big Picture keeps its own view state
// in pages/big-picture/state.js.
const VIEW_PREFERENCE_KEY = "playnux:steam-theme-view";

// The Core query already supports field projection. Keep the payload to what
// the library surfaces render; game properties and plugin data are fetched
// separately for the selected game.
const LIBRARY_GAME_FIELDS = [
  "id", "name", "source", "installed", "favorite", "hidden", "icon",
  "cover", "background", "logo", "description", "genres", "developers",
  "publishers", "tags", "categories", "platforms", "playtime", "play_count",
  "last_activity", "release_date", "release_year", "user_score", "critic_score",
  "community_score", "install_size",
];

// The rail only renders compact rows and grouping labels. Keep its independent
// Core ordering, but avoid sending artwork and long descriptions for each row.
const RAIL_GAME_FIELDS = [
  "id", "name", "source", "installed", "favorite", "icon", "categories",
  "playtime", "last_activity",
];
const BIG_PICTURE_GAME_FIELDS = [
  "id", "name", "installed", "favorite", "cover", "background", "logo",
  "playtime", "last_activity",
];
const GRID_PAGE_SIZE = 60;

const state = {
  surface: "library",
  textScale: 1,
  busy: false,
  downloadProgress: null,
  games: [],
  // Big Picture Home keeps its own bounded shelf; grid queries must never
  // replace the ten recently played games.
  recentGames: [],
  total: 0,
  counts: { all: 0, installed: 0, favorites: 0, recent: 0, other: 0 },
};
let selectedId = "";
let downloadProgressSignature = "";
let downloadProgressDismissed = false;

function renderDownloadProgress(progress) {
  const node = byId("downloadProgress");
  const textNode = byId("downloadProgressText");
  const dismissButton = byId("downloadProgressDismiss");
  if (!node || !textNode || !dismissButton) return;
  const current = progress && typeof progress === "object" ? progress : null;
  const signature = current ? JSON.stringify(current) : "";
  if (signature !== downloadProgressSignature) {
    downloadProgressSignature = signature;
    downloadProgressDismissed = false;
  }
  if (!current) {
    node.hidden = true;
    textNode.textContent = "";
    node.removeAttribute("title");
    return;
  }
  const active = current.active === true;
  const total = Math.max(0, Number(current.total) || 0);
  const finished = Math.max(0, Number(current.finished) || 0);
  const failures = Math.max(0, Number(current.failures) || 0);
  const label = String(current.label || "").trim() || (active ? S.downloadActive : S.downloadComplete);
  const item = String(current.item || "").trim();
  const parts = [label, item];
  if (total > 0) parts.push(`${finished}/${total}`);
  if (failures > 0) parts.push(S.downloadFailures.replace("{0}", String(failures)));
  textNode.textContent = parts.filter(Boolean).join(" · ");
  if (current.error) node.title = String(current.error).slice(0, 400);
  else node.removeAttribute("title");
  dismissButton.hidden = active;
  dismissButton.setAttribute("aria-label", S.dismissProgress);
  if (!dismissButton.dataset.bound) {
    dismissButton.dataset.bound = "true";
    dismissButton.addEventListener("click", () => {
      if (state.downloadProgress?.active) return;
      downloadProgressDismissed = true;
      node.hidden = true;
    });
  }
  node.hidden = !active && downloadProgressDismissed;
}

let libraryRequest = 0;
let gridNextOffset = 0;
let gridPageLoading = false;
let railGameResults = [];
let railGamesRequest = 0;
let libraryLoaded = false;
let otherCountRequest = 0;
let refreshTimer = 0;
let view = readPreference(VIEW_PREFERENCE_KEY, "list");
let filter = "all";
let query = "";
let sort = "playtime";
let plugin = { gameId: "", requestId: "", status: "idle", data: null, error: "" };
let requestSequence = 0;
let favoritePending = false;
let selectionCommitTimer = 0;
let countRefreshTimer = 0;

function queryFilters(filterName) {
  if (filterName === "favorites") return { favorite: true };
  if (filterName === "recent") return { recent: true };
  if (filterName === "installed") return { installed: true };
  if (filterName === "other") return { not: { source: ["steam"] } };
  return {};
}

function currentLibraryQuery(rail = false) {
  if (state.surface === "big-picture") {
    if (bigPictureMode === "home") {
      return { filters: { recent: true }, sort: { field: "last_activity", order: "desc" }, limit: 10, fields: BIG_PICTURE_GAME_FIELDS };
    }
    const filters = queryFilters(bigPictureFilter);
    const request = { filters, sort: { field: "name", order: "asc" }, limit: GRID_PAGE_SIZE, offset: 0, fields: BIG_PICTURE_GAME_FIELDS };
    const needle = bigPictureQuery.trim();
    if (needle) request.search = needle;
    return request;
  }
  const filters = queryFilters(filter);
  if (readyOnly) filters.installed = true;
  const sortField = sort === "last" ? "last_activity" : sort;
  const request = {
    filters,
    sort: { field: sortField, order: sortField === "name" ? "asc" : "desc" },
    fields: rail ? RAIL_GAME_FIELDS : LIBRARY_GAME_FIELDS,
  };
  if (!rail && state.surface === "library" && view === "grid") {
    request.limit = GRID_PAGE_SIZE;
    request.offset = 0;
  }
  const needle = query.trim();
  if (needle) request.search = needle;
  return request;
}

function refreshGames(preferredGridOffset = 0) {
  if (!theme) return Promise.resolve();
  const sequence = ++libraryRequest;
  const selectedSnapshot = selectedId
    ? [...state.games, ...state.recentGames].find((game) => game.id === selectedId)
    : null;
  const request = currentLibraryQuery();
  const recentQuery = state.surface === "big-picture" && bigPictureMode === "home";
  if (request.limit) request.offset = Math.max(0, Math.floor(preferredGridOffset / GRID_PAGE_SIZE) * GRID_PAGE_SIZE);
  gridNextOffset = request.limit ? request.offset + request.limit : 0;
  gridPageLoading = Boolean(request.limit);
  return theme.getGames(request).then((page) => {
    if (sequence !== libraryRequest) return;
    const items = Array.isArray(page.items) ? page.items : [];
    gridPageLoading = false;
    if (recentQuery) {
      const selectedRecent = selectedSnapshot?.id === selectedId
        && !items.some((game) => game.id === selectedId)
        ? selectedSnapshot
        : null;
      state.recentGames = (selectedRecent ? [selectedRecent, ...items] : items).slice(0, 10);
    } else {
      state.games = items;
      state.total = Number(page.total) || 0;
    }
    state.counts = {
      ...state.counts,
      all: page.counts?.all ?? state.counts.all,
      installed: page.counts?.installed ?? state.counts.installed,
      favorites: page.counts?.favorites ?? state.counts.favorites,
      recent: page.counts?.recent ?? state.counts.recent,
    };
    libraryLoaded = true;
    const selectionItems = recentQuery ? state.recentGames : state.games;
    if (!selectionItems.some((game) => game.id === selectedId)) {
      // Preserve the old selection only when it belongs to this same query;
      // on filter/search changes, fall back to the first matching result.
      selectedId = selectionItems[0]?.id ?? "";
      plugin = { gameId: "", requestId: "", status: "idle", data: null, error: "" };
    }
    render();
    refreshRailGames();
    if (selectedId) requestGameData(false);
  }).catch(() => {
    if (sequence !== libraryRequest) return;
    gridPageLoading = false;
    libraryLoaded = true;
    render();
  });
}

function loadNextGridPage() {
  const bigPictureGridActive = state.surface === "big-picture" && bigPictureMode === "grid";
  if (!theme || (!bigPictureGridActive && (state.surface !== "library" || view !== "grid")) || gridPageLoading
    || gridNextOffset >= state.total) return Promise.resolve(false);
  const sequence = libraryRequest;
  const offset = gridNextOffset;
  const request = currentLibraryQuery();
  request.offset = offset;
  gridPageLoading = true;
  return theme.getGames(request).then((page) => {
    if (sequence !== libraryRequest || offset !== gridNextOffset) return false;
    const existing = new Set(state.games.map((game) => game.id));
    const next = Array.isArray(page.items) ? page.items.filter((game) => game?.id && !existing.has(game.id)) : [];
    state.games.push(...next);
    gridNextOffset = offset + (Number(page.limit) || request.limit);
    gridPageLoading = false;
    if (bigPictureGridActive) renderBigPicture();
    else renderGrid();
    return next.length > 0;
  }).catch(() => {
    if (sequence === libraryRequest) gridPageLoading = false;
    return false;
  });
}

const gridScrollContainer = document.querySelector(".content");
let gridRenderFrame = 0;
function scheduleGridWindowRender() {
  if (gridRenderFrame) return;
  gridRenderFrame = requestAnimationFrame(() => { gridRenderFrame = 0; if (state.surface === "library" && view === "grid") renderGrid(); });
}
gridScrollContainer?.addEventListener("scroll", () => {
  scheduleGridWindowRender();
  if (state.surface !== "library" || view !== "grid") return;
  if (gridScrollContainer.scrollTop + gridScrollContainer.clientHeight >= gridScrollContainer.scrollHeight - 700) loadNextGridPage();
}, { passive: true });
window.addEventListener("resize", scheduleGridWindowRender, { passive: true });

bigPictureGrid.parentElement?.addEventListener("scroll", () => {
  if (state.surface !== "big-picture" || bigPictureMode !== "grid") return;
  const container = bigPictureGrid.parentElement;
  if (container.scrollTop + container.clientHeight >= container.scrollHeight - 700) loadNextGridPage();
}, { passive: true });

function refreshRailGames() {
  if (!theme || state.surface !== "library" || view !== "list") return;
  const sequence = ++railGamesRequest;
  const request = currentLibraryQuery(true);
  request.sort = { field: railSort === "last" ? "last_activity" : "name", order: railSort === "last" ? "desc" : "asc" };
  void theme.getGames(request).then((page) => {
    if (sequence !== railGamesRequest || state.surface !== "library") return;
    railGameResults = Array.isArray(page.items) ? page.items : [];
    renderRail();
  }).catch(() => undefined);
}

function scheduleGamesRefresh() {
  window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => {
    refreshTimer = 0;
    refreshGames();
  }, 120);
}

function refreshOtherCount() {
  if (!theme) return;
  const sequence = ++otherCountRequest;
  void theme.getGames({ filters: { not: { source: ["steam"] } }, limit: 1, fields: ["id"] }).then((page) => {
    if (sequence !== otherCountRequest) return;
    state.counts = { ...state.counts, other: Number(page.total) || 0 };
    render();
  }).catch(() => undefined);
}

function queryRelevantChange(previous, next) {
  if (!previous) return true;
  const nameChanged = String(previous.name || "") !== String(next.name || "");
  const filters = state.surface === "big-picture" && bigPictureMode === "home"
    ? { recent: true }
    : queryFilters(state.surface === "big-picture" ? bigPictureFilter : filter);
  if (filters.favorite && Boolean(previous.favorite) !== Boolean(next.favorite)) return true;
  if ((filters.installed || readyOnly) && Boolean(previous.installed) !== Boolean(next.installed)) return true;
  if (filters.recent && String(previous.lastActivity || "") !== String(next.lastActivity || "")) return true;
  if (filters.not?.source && String(previous.source || "") !== String(next.source || "")) return true;
  if (query.trim() && nameChanged) return true;
  const sortField = state.surface === "big-picture"
    ? bigPictureMode === "home" ? "lastActivity" : "name"
    : sort === "last" ? "lastActivity" : sort;
  if (sortField === "name" && nameChanged) return true;
  return sortField === "lastActivity"
    ? String(previous.lastActivity || "") !== String(next.lastActivity || "")
    : sortField === "playtime"
      ? Number(previous.playtime) !== Number(next.playtime)
      : sortField === "name" && String(previous.name || "") !== String(next.name || "");
}

function scheduleCountsRefresh() {
  window.clearTimeout(countRefreshTimer);
  countRefreshTimer = window.setTimeout(() => {
    countRefreshTimer = 0;
    if (!theme) return;
    void theme.getGames({ limit: 1, fields: ["id"] }).then((page) => {
      state.counts = { ...state.counts, ...page.counts };
      renderChrome();
      renderBigPictureCounts();
    }).catch(() => undefined);
  }, 80);
}

function applyGamesUpdated(updated) {
  if (!Array.isArray(updated) || !updated.length) return;
  let requiresQuery = false;
  let countsChanged = false;
  const changed = [];
  const beforeUpdated = new Map();
  for (const game of updated) {
    if (!game?.id) continue;
    if (game.hidden) {
      requiresQuery = true;
      continue;
    }
    const index = state.games.findIndex((item) => item.id === game.id);
    const recentIndex = state.recentGames.findIndex((item) => item.id === game.id);
    const previous = index >= 0 ? state.games[index]
      : recentIndex >= 0 ? state.recentGames[recentIndex] : null;
    if (previous) beforeUpdated.set(game.id, previous);
    if (!previous || queryRelevantChange(previous, game)) requiresQuery = true;
    if (previous && (Boolean(previous.favorite) !== Boolean(game.favorite)
      || Boolean(previous.installed) !== Boolean(game.installed)
      || String(previous.source || "") !== String(game.source || "")
      || String(previous.lastActivity || "") !== String(game.lastActivity || ""))) countsChanged = true;
    if (index >= 0) state.games[index] = game;
    if (recentIndex >= 0) state.recentGames[recentIndex] = game;
    changed.push(game);
    const railIndex = railGameResults.findIndex((item) => item.id === game.id);
    if (railIndex >= 0) railGameResults[railIndex] = game;
  }
  if (!changed.length) {
    if (requiresQuery) scheduleGamesRefresh();
    return;
  }
  if (countsChanged) scheduleCountsRefresh();
  if (requiresQuery) {
    scheduleGamesRefresh();
    if (selectedId && changed.some((game) => game.id === selectedId)) requestGameData(true, true);
    return;
  }
  let regroupRail = false;
  for (const game of changed) {
    const previous = beforeUpdated.get(game.id);
    if (previous) {
      regroupRail ||= filter === "all" && Boolean(previous.favorite) !== Boolean(game.favorite);
      regroupRail ||= JSON.stringify(previous.categories || []) !== JSON.stringify(game.categories || []);
    }
    for (const [key] of railGameRows) {
      const marker = `\0${game.id}`;
      if (key.endsWith(marker)) railGameButton(game, key.slice(0, -marker.length));
    }
  }
  if (regroupRail) renderRail();
  if (view === "grid" && state.surface !== "big-picture") patchGridItems(changed);
  if (state.surface === "big-picture") renderBigPictureItems(changed);
  if (selectedId && changed.some((game) => game.id === selectedId)) {
    renderLibrarySelectionDetails();
    requestGameData(true, true);
    if (state.surface === "big-picture") renderBigPicture(true);
  }
}

function selected() {
  const snapshots = state.surface === "big-picture" && bigPictureMode === "home"
    ? [state.recentGames, state.games]
    : [state.games, state.recentGames];
  return snapshots.map((items) => items.find((game) => game.id === selectedId)).find(Boolean) || null;
}

// This module owns the snapshot and the rules that change it. Painting belongs
// to the screens: each one exposes a single render entry point below.
function render() {
  renderLibrary();
  renderBigPicture();
}

function renderSelection() {
  if (state.surface === "big-picture") renderBigPictureSelection();
  else renderLibrarySelection();
}

function selectGame(id) {
  if (!id || id === selectedId) return;
  selectedId = id;
  plugin = { gameId: "", requestId: "", status: "idle", data: null, error: "" };
  renderSelection();
  window.clearTimeout(selectionCommitTimer);
  selectionCommitTimer = window.setTimeout(() => {
    selectionCommitTimer = 0;
    if (selectedId !== id) return;
    if (state.surface === "big-picture") renderBigPicture(true);
    requestGameData(false, true);
  }, 50);
}

function setView(nextView) {
  const previousView = view;
  const previousIndex = previousView === "list" && nextView === "grid"
    ? state.games.findIndex((game) => game.id === selectedId)
    : -1;
  const returningToList = previousView === "grid" && nextView !== "grid";
  view = nextView === "grid" ? "grid" : "list";
  writePreference(VIEW_PREFERENCE_KEY, view);
  if (view === "grid" && state.surface === "library") {
    const offset = previousIndex >= 0 ? previousIndex : 0;
    // Drop the full List snapshot before rendering Grid, so the first frame
    // does not construct every card while the paged request is in flight.
    state.games = state.games.slice(offset, offset + GRID_PAGE_SIZE);
    gridNextOffset = offset + state.games.length;
    gridPageLoading = false;
  }
  render();
  if (view === "grid" && state.surface === "library") {
    const offset = previousIndex >= 0 ? previousIndex : 0;
    refreshGames(offset);
    if (previousIndex >= 0) gridScrollContainer?.scrollTo({ top: 0, behavior: "auto" });
  }
  if (returningToList && state.surface === "library") refreshGames();
  else if (view === "list" && state.surface === "library") refreshRailGames();
}

function requestGameData(force, selectionOnly = false) {
  const game = selected();
  if (!game) {
    plugin = { gameId: "", requestId: "", status: "empty", data: null, error: "" };
    if (selectionOnly) renderPluginData();
    else render();
    return;
  }
  if (!force && plugin.gameId === game.id && plugin.status !== "idle") return;
  const requestId = `steam-${++requestSequence}`;
  plugin = { gameId: game.id, requestId, status: "loading", data: null, error: "" };
  if (selectionOnly) renderPluginData();
  else render();
  void theme.getGameData(game.id)
    .then((data) => applyGameData({ gameId: game.id, requestId, data }))
    .catch((error) => applyGameData({ gameId: game.id, requestId, error: String(error?.message || error) }));
}

function applyGameData(data) {
  if (data.gameId !== selectedId || data.requestId !== plugin.requestId) return;
  plugin = {
    gameId: data.gameId,
    requestId: data.requestId,
    status: data.error ? "error" : "ready",
    data: data.data || null,
    error: data.error || "",
  };
  renderPluginData();
}

function applyState(data) {
  const previousSurface = state.surface;
  const previousSelected = selectedId;
  state.surface = data.surface === "big-picture" ? "big-picture" : "library";
  state.textScale = Number(data.textScale) || 1;
  // The runtime applies `--theme-scale` from the same message; the theme adds
  // its larger default only to the normal Library list view.
  const preferenceScale = state.surface === "library" ? state.textScale / 1.2 : state.textScale;
  document.documentElement.dataset.uiScale =
    preferenceScale >= 1.7 ? "large" : preferenceScale >= 1.2 ? "compact" : "normal";
  state.busy = Boolean(data.busy);
  state.downloadProgress = data.downloadProgress && typeof data.downloadProgress === "object"
    ? data.downloadProgress : null;
  renderDownloadProgress(state.downloadProgress);
  document.documentElement.toggleAttribute("data-reduced-effects", data.reducedEffects === true);
  const surfaceChanged = state.surface !== previousSurface;
  if (surfaceChanged) {
    plugin = { gameId: "", requestId: "", status: "idle", data: null, error: "" };
    if (state.surface === "big-picture") resetBigPictureView();
  }
  if (!libraryLoaded) {
    refreshGames();
    refreshOtherCount();
    syncSurface();
    return;
  }
  if (surfaceChanged) {
    syncSurface();
    refreshGames();
    return;
  }
  render();
  syncSurface();
  if (selectedId !== previousSelected) {
    requestGameData(false);
  } else if (!selectedId) {
    plugin = { gameId: "", requestId: "", status: "empty", data: null, error: "" };
    render();
  }
}
