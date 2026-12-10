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
let plugin = { gameId: "", requestId: "", status: "idle", blocks: [], error: "" };
let requestSequence = 0;
let favoritePending = false;

function applyThemeScale() {
  document.documentElement.style.setProperty("--theme-scale", String(state.textScale));
}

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
  if (state.surface === "big-picture") renderBigPicture(true);
  else renderLibrarySelection();
}

function selectGame(id) {
  if (!id || id === selectedId) return;
  selectedId = id;
  plugin = { gameId: "", requestId: "", status: "idle", blocks: [], error: "" };
  renderSelection();
  requestPlugins(false, true);
}

function setView(nextView) {
  view = nextView === "grid" ? "grid" : "list";
  writePreference(VIEW_PREFERENCE_KEY, view);
  render();
}

function requestPlugins(force, selectionOnly = false) {
  const game = selected();
  if (!game) {
    plugin = { gameId: "", requestId: "", status: "empty", blocks: [], error: "" };
    if (selectionOnly) renderPluginData();
    else render();
    return;
  }
  if (!force && plugin.gameId === game.id && plugin.status !== "idle") return;
  const requestId = `steam-${++requestSequence}`;
  plugin = { gameId: game.id, requestId, status: "loading", blocks: [], error: "" };
  if (selectionOnly) renderPluginData();
  else render();
  sendToHost("request", { request: "gamePlugins", gameId: game.id, requestId });
}

function applyPlugins(data) {
  if (data.gameId !== selectedId || data.requestId !== plugin.requestId) return;
  const blocks = Array.isArray(data.blocks) ? data.blocks : [];
  plugin = {
    gameId: data.gameId,
    requestId: data.requestId,
    status: data.status === "error" ? "error" : blocks.length ? "ready" : "empty",
    blocks,
    error: data.status === "error" ? (data.error || "") : "",
  };
  renderPluginData();
}

function applyState(data) {
  const previousSurface = state.surface;
  const previousSelected = selectedId;
  state.surface = data.surface === "big-picture" ? "big-picture" : "library";
  state.textScale = Number(data.textScale) || 1;
  // Keep the host setting as the user's preference; the theme adds its larger
  // default only to the normal Library list view.
  applyThemeScale();
  const preferenceScale = state.surface === "library" ? state.textScale / 1.2 : state.textScale;
  document.documentElement.dataset.uiScale =
    preferenceScale >= 1.7 ? "large" : preferenceScale >= 1.2 ? "compact" : "normal";
  state.busy = Boolean(data.busy);
  state.games = Array.isArray(data.games) ? data.games : [];
  if (!state.games.some((game) => game.id === selectedId)) {
    selectedId = state.games[0]?.id ?? "";
  }
  if (state.surface !== previousSurface) {
    plugin = { gameId: "", requestId: "", status: "idle", blocks: [], error: "" };
    if (state.surface === "big-picture") resetBigPictureView();
  }
  render();
  syncSurface();
  if (selectedId !== previousSelected || state.surface !== previousSurface) {
    requestPlugins();
  } else if (!selectedId) {
    plugin = { gameId: "", requestId: "", status: "empty", blocks: [], error: "" };
    render();
  }
}
