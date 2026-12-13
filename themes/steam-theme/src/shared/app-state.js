// Application state and the reducer for host `state` messages.
//
// This file owns the library snapshot, the selected game, List/Grid view
// preferences, and the plugin-data request. Big Picture keeps its own view state
// in pages/big-picture/state.js.
const VIEW_PREFERENCE_KEY = "playnux:steam-theme-view";

const state = { surface: "library", textScale: 1, busy: false, games: [] };
let selectedId = "";
let view = readPreference(VIEW_PREFERENCE_KEY, "list");
let filter = "all";
let query = "";
let sort = "playtime";
let plugin = { gameId: "", requestId: "", status: "idle", data: null, error: "" };
let requestSequence = 0;
let favoritePending = false;
let selectionCommitTimer = 0;

function selected() {
  return state.games.find((game) => game.id === selectedId) || null;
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
  view = nextView === "grid" ? "grid" : "list";
  writePreference(VIEW_PREFERENCE_KEY, view);
  render();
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
  document.documentElement.toggleAttribute("data-reduced-motion", data.reducedMotion === true);
  state.games = Array.isArray(data.games) ? data.games : [];
  if (!state.games.some((game) => game.id === selectedId)) {
    selectedId = state.games[0]?.id ?? "";
  }
  if (state.surface !== previousSurface) {
    plugin = { gameId: "", requestId: "", status: "idle", data: null, error: "" };
    if (state.surface === "big-picture") resetBigPictureView();
  }
  render();
  syncSurface();
  if (selectedId !== previousSelected || state.surface !== previousSurface) {
    requestGameData(false);
  } else if (!selectedId) {
    plugin = { gameId: "", requestId: "", status: "empty", data: null, error: "" };
    render();
  }
}
