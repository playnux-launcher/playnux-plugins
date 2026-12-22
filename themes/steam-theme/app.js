// Interface language and strings.
//
// The runtime follows the host language and publishes it in the state message.
// The theme starts with the same value and swaps its table once the host
// answers, so a mismatch between the OS and Playnux still renders correctly.
// Every visible sentence lives here; screens call `S` and never hard-code a
// label.
const languageKey = () => (window.PlaynuxTheme.i18n.language() === "pt-BR" ? "pt" : "en");
let interfaceLanguage = languageKey();
let locale = interfaceLanguage === "pt" ? "pt-BR" : "en";

const strings = {
  en: {
    title: "Steam-like",
    home: "Home",
    gamesAndSoftware: "Games and Software",
    readyToPlay: "Ready to Play",
    sortBy: "Sort",
    search: "Search games",
    library: "LIBRARY",
    collections: "COLLECTIONS",
    favorites: "Favorites",
    recent: "Recent",
    installed: "Installed",
    unclassified: "GAMES",
    linkProperties: "Properties",
    linkSteamGridDB: "SteamGridDB",
    linkProtonDB: "ProtonDB",
    linkRunner: "Wine / Runner",
    linkFolder: "Game Folder",
    gameInfo: "Game info",
    moreActions: "More actions",
    uninstall: "Uninstall",
    protonPlatinum: "Platinum",
    protonGold: "Gold",
    protonSilver: "Silver",
    protonBronze: "Bronze",
    protonBorked: "Borked",
    protonPending: "Pending",
    protonNative: "Native Linux",
    acSupported: "Supported",
    acRunning: "Running",
    acBroken: "Incompatible",
    acDenied: "Ban / Blocked",
    acPlanned: "Planned",
    recommendedBuild: "Recommended",
    list: "List",
    grid: "Grid",
    bigPicture: "Big Picture",
    libraryTab: "Library",
    allGames: "All games",
    sortPlaytime: "Sort by hours played",
    sortName: "Name",
    sortLast: "Last played",
    allGamesUpper: "ALL GAMES",
    installedUpper: "INSTALLED",
    favoritesUpper: "FAVORITES",
    otherUpper: "NON-STEAM",
    store: "STORE",
    pluginsNav: "PLUGINS",
    settingsNav: "SETTINGS",
    topDot: "Notifications",
    play: "PLAY",
    install: "INSTALL",
    unavailable: "UNAVAILABLE",
    launching: "LAUNCHING…",
    installing: "INSTALLING…",
    uninstalling: "UNINSTALLING…",
    lastLabel: "LAST PLAYED",
    timeLabel: "PLAYTIME",
    sizeLabel: "INSTALLED SIZE",
    hours: "hours",
    never: "Never",
    developer: "Developer",
    publisher: "Publisher",
    release: "Release",
    genres: "Genres",
    time: "Playtime",
    about: "ABOUT THIS GAME",
    scores: "SCORES",
    lastPlayedLine: "Last played",
    sizeLine: "Installed size",
    platformsLine: "Platforms",
    tagsLine: "Tags",
    loadingPlugins: "Loading plugin data…",
    noPlugins: "No plugin data for this game.",
    pluginsError: "The plugin data could not be loaded.",
    savedReport: "Saved report from",
    retry: "Try again",
    noScores: "No scores for this game.",
    recentGames: "Recent games",
    controls: "Controls",
    settingsTitle: "Theme controls",
    settingsDescription: "Choose the symbols shown in the navigation hints.",
    systemSettings: "Playnux settings",
    exitBigPicture: "Exit Big Picture",
    profileLabel: "Player profile preview",
    trailerLabel: "Play trailer when opening the details",
    done: "Done",
    options: "OPTIONS",
    select: "SELECT",
    back: "BACK",
    views: "VIEWS",
    noticeUnavailable: "No game action is available for this game.",
    properties: "Properties",
    favorite: "Add to favorites",
    unfavorite: "Remove from favorites",
    favoriteError: "Could not update favorite status.",
    emptyLibrary: "The library is empty. Add a game or connect a source in Playnux.",
    emptyFilter: "No game matches this view.",
    gamesCount: "{0} games in the library",
    downloadActive: "Downloads",
    downloadComplete: "Downloads complete",
    downloadFailures: "{0} failed",
    dismissProgress: "Dismiss download status",
  },
  pt: {
    title: "Steam-like",
    home: "Início",
    gamesAndSoftware: "Jogos e Softwares",
    readyToPlay: "Prontos para Jogar",
    sortBy: "Ordenar",
    search: "Buscar jogos",
    library: "BIBLIOTECA",
    collections: "COLEÇÕES",
    favorites: "Favoritos",
    recent: "Recentes",
    installed: "Instalados",
    unclassified: "JOGOS",
    linkProperties: "Propriedades",
    linkSteamGridDB: "SteamGridDB",
    linkProtonDB: "ProtonDB",
    linkRunner: "Wine / Runner",
    linkFolder: "Pasta do Jogo",
    gameInfo: "Informações do jogo",
    moreActions: "Mais ações",
    uninstall: "Desinstalar",
    protonPlatinum: "Platinum",
    protonGold: "Gold",
    protonSilver: "Silver",
    protonBronze: "Bronze",
    protonBorked: "Borked",
    protonPending: "Pendente",
    protonNative: "Linux Nativo",
    acSupported: "Suportado",
    acRunning: "Funcionando",
    acBroken: "Incompatível",
    acDenied: "Bloqueado",
    acPlanned: "Planejado",
    recommendedBuild: "Recomendado",
    list: "Lista",
    grid: "Grade",
    bigPicture: "Big Picture",
    libraryTab: "Biblioteca",
    allGames: "Todos os jogos",
    sortPlaytime: "Ordenar por horas jogadas",
    sortName: "Nome",
    sortLast: "Última sessão",
    allGamesUpper: "TODOS OS JOGOS",
    installedUpper: "INSTALADOS",
    favoritesUpper: "FAVORITOS",
    otherUpper: "NÃO STEAM",
    store: "LOJA",
    pluginsNav: "PLUGINS",
    settingsNav: "CONFIGURAÇÕES",
    topDot: "Notificações",
    play: "JOGAR",
    install: "INSTALAR",
    unavailable: "INDISPONÍVEL",
    launching: "INICIANDO…",
    installing: "INSTALANDO…",
    uninstalling: "DESINSTALANDO…",
    lastLabel: "ÚLTIMA SESSÃO",
    timeLabel: "TEMPO DE JOGO",
    sizeLabel: "TAMANHO INSTALADO",
    hours: "horas",
    never: "Nunca",
    developer: "Desenvolvedor",
    publisher: "Publicadora",
    release: "Lançamento",
    genres: "Gêneros",
    time: "Tempo",
    about: "SOBRE O JOGO",
    scores: "PONTUAÇÕES",
    lastPlayedLine: "Última sessão",
    sizeLine: "Tamanho instalado",
    platformsLine: "Plataformas",
    tagsLine: "Tags",
    loadingPlugins: "Carregando dados dos plugins…",
    noPlugins: "Nenhum dado de plugin para este jogo.",
    pluginsError: "Não foi possível carregar os dados dos plugins.",
    savedReport: "Relatório salvo em",
    retry: "Tentar novamente",
    noScores: "Sem pontuações para este jogo.",
    recentGames: "Jogos recentes",
    controls: "Controles",
    settingsTitle: "Controles do tema",
    settingsDescription: "Escolha os símbolos exibidos nas dicas de navegação.",
    systemSettings: "Configurações do Playnux",
    exitBigPicture: "Sair do Big Picture",
    profileLabel: "Prévia do perfil do jogador",
    trailerLabel: "Reproduzir trailer ao abrir os detalhes",
    done: "Concluído",
    options: "OPÇÕES",
    select: "SELECIONAR",
    back: "VOLTAR",
    views: "VISÕES",
    noticeUnavailable: "Nenhuma ação está disponível para este jogo.",
    properties: "Propriedades",
    favorite: "Adicionar aos favoritos",
    unfavorite: "Remover dos favoritos",
    favoriteError: "Não foi possível atualizar o favorito.",
    emptyLibrary: "A biblioteca está vazia. Adicione um jogo ou conecte uma fonte no Playnux.",
    emptyFilter: "Nenhum jogo corresponde a esta visão.",
    gamesCount: "{0} jogos na biblioteca",
    downloadActive: "Downloads",
    downloadComplete: "Downloads concluídos",
    downloadFailures: "{0} falharam",
    dismissProgress: "Fechar status dos downloads",
  },
};

let S = strings[interfaceLanguage];

// applyLanguage follows the host language. It answers true when the table
// changed, so the caller re-renders the visible labels.
function applyLanguage() {
  const next = languageKey();
  if (next === interfaceLanguage) return false;
  interfaceLanguage = next;
  locale = next === "pt" ? "pt-BR" : "en";
  S = strings[next];
  return true;
}

// Small DOM helpers shared by both screens.
//
// Artwork loading, initials, and display names live in the shared runtime;
// theme code only chooses layout, lazy-loading, and visual fallbacks.
const {
  setArtwork,
  loadArtwork,
  artworkThumbnailURL,
  initials,
  displayName,
  artworkURL: safeArtworkURL,
} = window.PlaynuxTheme.data;

const byId = (id) => document.getElementById(id);

function element(tagName, className, textContent) {
  const node = document.createElement(tagName);
  if (className) node.className = className;
  if (textContent !== undefined) node.textContent = textContent;
  return node;
}

// Number, date, and size formatting for the current locale.
//
// The formatting rules live in the shared runtime; the theme only supplies the
// words ("hours", "Never") that belong to its own vocabulary.
const { formatNumber, formatHours, formatLastPlayed, formatRelease, formatSize } = window.PlaynuxTheme.data;

const number = (value, digits = 1) => formatNumber(value, digits, locale);

function hours(seconds) {
  return formatHours(seconds, S.hours, locale);
}

function playCount(game) {
  return Number(game.playCount) || 0;
}

function lastPlayed(value) {
  return formatLastPlayed(value, S.never, locale);
}

function releaseText(value) {
  return formatRelease(value, locale);
}

function sizeText(value) {
  return formatSize(value, locale);
}

// Sandbox-safe preferences.
//
// Small choices (view mode, controller glyphs, the trailer switch) are
// persisted by the host through the runtime, so they survive closing the app.
// The avatar is a data URL and too large for the host budget, so it stays in
// sessionStorage and lasts for the frame's session.
function readPreference(key, fallback) {
  return theme ? theme.preferences.get(key, fallback) : fallback;
}

function writePreference(key, value) {
  theme?.preferences.set(key, value);
}

function readSessionValue(key, fallback) {
  try {
    const value = sessionStorage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

function writeSessionValue(key, value) {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // No storage in the sandbox: the in-memory value is the session state.
  }
}

// DOM nodes that the runtime keeps for the lifetime of the page. Looking them up
// once keeps renderers and event handlers focused on behavior.
const hero = byId("hero");
const railGames = byId("railGames");
const grid = byId("grid");
const recentRow = byId("recentRow");
const bigPictureRoot = byId("bp");
const bigPictureHome = byId("bpHome");
const bigPictureGrid = byId("bpGridCards");
const bigPictureSettings = byId("bpSettings");
const statusNode = byId("status");

// Outbound half of the public theme bridge.
//
// The runtime owns the channel, the version, and the ready handshake. This file
// only names the actions the screens send, so a screen never repeats the
// envelope.
let theme = null; // assigned by bridge.js once the runtime connected.

function sendToHost(type, payload = {}) {
  if (!theme) return;
  if (type === "action") {
    const { action, gameId, ...extra } = payload;
    theme.action(action, gameId, extra);
    return;
  }
}

function sendAction(action, gameId) {
  if (state.busy) return;
  sendToHost("action", { action, gameId });
}

function requestProperties() {
  const game = selected();
  if (game) sendToHost("action", { action: "properties", gameId: game.id });
}

// Transient page chrome: the status line and the top-bar clock.
const toast = window.PlaynuxTheme.ui.createToast({ root: statusNode });

function notice(message) {
  toast.show(message);
}

function startClock() {
  window.PlaynuxTheme.ui.startClock(byId("clock"));
}

// Sorting helpers shared by List, Grid, and Big Picture.
//
// Filtering and searching are done by Core through theme.getGames(); the
// screen keeps only the current result page and sorts it for presentation.
const { matchesFilter: filterMatches, sortGames } = window.PlaynuxTheme.data;

const matchesFilter = (game, filterName) => filterName === "other"
  ? !/steam/i.test(game.source || "")
  : filterMatches(game, filterName);

function sortedGames(games, sortMode) {
  return sortGames(games, sortMode, locale);
}

function filterGames() {
  return state.games;
}

// The primary game action shared by List and Big Picture.
//
// The rules live in the shared runtime; the labels belong to this theme.
const {
  primaryActionOf,
  operationLabel: runtimeOperationLabel,
  primaryLabel: runtimePrimaryLabel,
  primaryDisabled: runtimePrimaryDisabled,
} = window.PlaynuxTheme.data;

const primaryLabels = () => ({
  play: S.play,
  install: S.install,
  unavailable: S.unavailable,
  launching: S.launching,
  installing: S.installing,
  uninstalling: S.uninstalling,
});

function primaryAction() {
  const game = selected();
  if (!game || state.busy) return;
  const action = primaryActionOf(game);
  if (action) sendAction(action, game.id);
  else notice(game.capabilities?.launchReason || S.noticeUnavailable);
}

function operationLabel(game) {
  return runtimeOperationLabel(game, primaryLabels());
}

function primaryLabel(game) {
  return runtimePrimaryLabel(game, primaryLabels());
}

function primaryDisabled(game) {
  return runtimePrimaryDisabled(game, state.busy);
}

// Pure helpers for paging a row-major Big Picture grid.
function bigPictureNextIndex(index, total, columns, direction) {
  if (![index, total, columns].every(Number.isInteger) || total <= 0 || columns <= 0 || index < 0 || index >= total) return -1;
  const row = Math.floor(index / columns);
  const col = index % columns;
  let next;
  switch (direction) {
    case 'left': next = col > 0 ? index - 1 : -1; break;
    case 'right': next = col < columns - 1 && index + 1 < total ? index + 1 : -1; break;
    case 'up': next = row > 0 ? Math.min((row - 1) * columns + col, row * columns - 1) : -1; break;
    case 'down': {
      const nextRowStart = (row + 1) * columns;
      next = nextRowStart < total ? Math.min(nextRowStart + col, total - 1) : -1;
      break;
    }
    default: return -1;
  }
  return next;
}

function bigPicturePageOffset(index, pageSize = 60) {
  if (!Number.isInteger(index) || index < 0 || !Number.isInteger(pageSize) || pageSize <= 0) return -1;
  return Math.floor(index / pageSize) * pageSize;
}

// Map keyed by page offset; access refreshes recency. Keep the page containing
// the active index and its immediate neighbours, then trim least-recent pages.
function createBigPicturePageCache(maxPages = 3) {
  const pages = new Map();
  return {
    get(offset) {
      if (!pages.has(offset)) return undefined;
      const page = pages.get(offset);
      pages.delete(offset);
      pages.set(offset, page);
      return page;
    },
    set(offset, page, activeOffset = offset, pageSize = 60) {
      pages.delete(offset);
      pages.set(offset, page);
      const keep = new Set([activeOffset - pageSize, activeOffset, activeOffset + pageSize]);
      for (const key of [...pages.keys()]) if (!keep.has(key)) pages.delete(key);
      while (pages.size > maxPages) pages.delete(pages.keys().next().value);
      return pages;
    },
    size() { return pages.size; },
  };
}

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

// Shared chrome translation. Each screen owns its own labels.
function localize() {
  document.documentElement.lang = locale;
  document.title = S.title;

  byId("navStore").textContent = S.store;
  byId("navLibrary").textContent = S.library;
  byId("navInstalled").textContent = S.pluginsNav;
  byId("navSettings").textContent = S.settingsNav;
  byId("navNotifications").title = S.topDot;
  byId("listLabel").textContent = S.list;
  byId("gridLabel").textContent = S.grid;
  byId("bpLabel").textContent = S.bigPicture;

  localizeLibrary();
  localizeBigPicture();
  updateHint();
}

// List and Grid renderers for the library screen.
//
// Every value is inserted with textContent; the only stylesheet value is the
// artwork URL, sanitized by safeArtworkURL.
let readyOnly = false;
let railSort = "name";
const collapsedRailGroups = new Set();
const railGameRows = new Map();
let railLayoutSignature = "";
let backgroundArtworkRequestID = 0;
let railArtworkObserver = null;
let backgroundArtworkObserver = null;
const pendingBackgroundArtwork = new WeakMap();
const backgroundArtworkTimers = new WeakMap();
const HERO_ART_REVEAL_TIMEOUT_MS = 4000;
let heroArtSequence = 0;
let heroVisibleLayer = "heroArtA";

function setHeroArtwork(source) {
  const layers = [byId("heroArtA"), byId("heroArtB")];
  if (layers.some((layer) => !layer)) {
    console.error("Steam-like hero artwork layers are missing from the library markup.");
    return;
  }
  const safe = source ? safeArtworkURL(source) : "";
  const current = layers.find((layer) => layer.id === heroVisibleLayer) || layers[0];
  const incoming = layers.find((layer) => layer !== current);
  const sequence = ++heroArtSequence;
  if (!safe) {
    current.classList.remove("is-visible");
    incoming.classList.remove("is-visible");
    setBackgroundArtwork(current, "", "banner");
    setBackgroundArtwork(incoming, "", "banner");
    return;
  }
  if (current.dataset.artworkSource === safe && current.classList.contains("is-visible")) return;
  incoming.classList.remove("is-visible");
  setBackgroundArtwork(incoming, safe, "banner");
  const startedAt = performance.now();
  const reveal = () => {
    if (sequence !== heroArtSequence || !incoming.isConnected || incoming.dataset.artworkSource !== safe || incoming.dataset.artworkRole !== "banner") return;
    incoming.classList.add("is-visible");
    current.classList.remove("is-visible");
    heroVisibleLayer = incoming.id;
  };
  const checkReady = (now) => {
    if (sequence !== heroArtSequence || incoming.dataset.artworkSource !== safe || incoming.dataset.artworkRole !== "banner") return;
    if (incoming.dataset.artworkOptimized === "true" && incoming.style.backgroundImage && incoming.style.backgroundImage !== "none") {
      requestAnimationFrame(reveal);
    } else if (now - startedAt < HERO_ART_REVEAL_TIMEOUT_MS) {
      requestAnimationFrame(checkReady);
    }
  };
  requestAnimationFrame(checkReady);
}

function railGamesList() {
  return railGameResults;
}

function thumbnailURL(sourceUrl, role, elementNode) {
  return artworkThumbnailURL(sourceUrl, role, elementNode);
}

function loadImageArtwork(image, sourceUrl, role, onFailure) {
  loadArtwork(image, sourceUrl, role, onFailure);
}

function backgroundArtworkPixels(url) {
  const match = /\/(?:width|height)\/(\d+)\?src=/.exec(url || "");
  return match ? Number(match[1]) : 0;
}

function startBackgroundArtwork(node, source, role) {
  node.dataset.artworkSource = source;
  node.dataset.artworkRole = role;
  node.dataset.artworkOptimized = "false";
  const requestID = String(++backgroundArtworkRequestID);
  node.dataset.artworkRequest = requestID;
  delete node.dataset.thumbnailPending;
  if (!source) {
    pendingBackgroundArtwork.delete(node);
    backgroundArtworkObserver?.unobserve(node);
    delete node.dataset.artworkURL;
    setArtwork(node, "");
    return;
  }
  const optimizable = /^(https:\/\/|\/artwork\/)/i.test(source);
  const thumbnail = thumbnailURL(source, role, node);
  node.dataset.artworkURL = thumbnail;
  pendingBackgroundArtwork.set(node, { source, role });
  if (!optimizable) {
    pendingBackgroundArtwork.delete(node);
    backgroundArtworkObserver?.unobserve(node);
    node.dataset.artworkOptimized = "true";
    setArtwork(node, source);
    return;
  }
  observeBackgroundArtwork(node);
  if (thumbnail === source) {
    // A detached or hidden card has no measurable size yet. Keep its layer
    // empty until ResizeObserver can request the final fitted image; briefly
    // painting the original here makes carousel art look blurry before it
    // sharpens a moment later.
    const bounds = node.getBoundingClientRect();
    if (!node.isConnected || bounds.width <= 0 || bounds.height <= 0) {
      node.dataset.thumbnailPending = "true";
      return;
    }
    // A visible element with no optimized URL can still use the original.
    node.dataset.artworkOptimized = "true";
    setArtwork(node, source);
    return;
  }

  // CSS backgrounds have no error event. Probe the optimized local file once,
  // then let the browser reuse its HTTP cache for the visible background.
  const probe = new Image();
  probe.decoding = "async";
  probe.fetchPriority = "high";
  probe.onload = () => {
    if (node.dataset.artworkSource !== source || node.dataset.artworkRequest !== requestID) return;
    delete node.dataset.thumbnailPending;
    node.dataset.artworkOptimized = "true";
    setArtwork(node, thumbnail);
  };
  probe.onerror = () => {
    if (node.dataset.artworkSource !== source || node.dataset.artworkRequest !== requestID) return;
    delete node.dataset.thumbnailPending;
    node.dataset.artworkOptimized = "true";
    setArtwork(node, source);
  };
  node.dataset.thumbnailPending = "true";
  probe.src = thumbnail;
}

function setBackgroundArtwork(node, sourceUrl, role) {
  const source = safeArtworkURL(sourceUrl);
  const hasArtwork = node.style.backgroundImage && node.style.backgroundImage !== "none";
  if (node.dataset.artworkSource === source && node.dataset.artworkRole === role
    && (node.dataset.thumbnailPending === "true"
      || (hasArtwork && node.dataset.artworkOptimized !== "false"))) return;
  startBackgroundArtwork(node, source, role);
}

function refreshBackgroundArtwork(target, pending) {
  if (!target.isConnected || target.dataset.artworkSource !== pending.source || target.dataset.artworkRole !== pending.role) return;
  const bounds = target.getBoundingClientRect();
  if (bounds.width <= 0 || bounds.height <= 0) return;
  const desired = thumbnailURL(pending.source, pending.role, target);
  if (!desired || desired === target.dataset.artworkURL) return;
  const currentPixels = backgroundArtworkPixels(target.dataset.artworkURL);
  const desiredPixels = backgroundArtworkPixels(desired);
  if (currentPixels && desiredPixels) {
    const threshold = Math.max(12, Math.round(currentPixels * 0.12));
    if (Math.abs(desiredPixels - currentPixels) < threshold) return;
  }
  startBackgroundArtwork(target, pending.source, pending.role);
}

function scheduleBackgroundArtworkRefresh(target, pending) {
  const existing = backgroundArtworkTimers.get(target);
  if (existing !== undefined) clearTimeout(existing);
  const refresh = () => {
    backgroundArtworkTimers.delete(target);
    refreshBackgroundArtwork(target, pending);
  };
  // A selected recent card animates its width. Wait for the transition to
  // finish so the banner/logo requests the final size, not many intermediate
  // sizes that make the image flicker or stay small and blurry.
  const delay = typeof window.requestAnimationFrame === "function" ? 140 : 0;
  if (!delay) refresh();
  else backgroundArtworkTimers.set(target, window.setTimeout(refresh, delay));
}

function observeBackgroundArtwork(node) {
  backgroundArtworkObserver ??= new ResizeObserver((entries) => {
    for (const entry of entries) {
      const target = entry.target;
      const pending = pendingBackgroundArtwork.get(target);
      if (!pending) {
        backgroundArtworkObserver?.unobserve(target);
        continue;
      }
      if (!target.isConnected) {
        pendingBackgroundArtwork.delete(target);
        backgroundArtworkObserver?.unobserve(target);
        continue;
      }
      scheduleBackgroundArtworkRefresh(target, pending);
    }
  });
  backgroundArtworkObserver.observe(node);
}

function iconNode(game) {
  if (game.icon) {
    const image = element("img", "mini");
    image.alt = "";
    image.decoding = "async";
    image.fetchPriority = "low";
    image.dataset.iconSource = game.icon;
    observeRailIcon(image, game.icon, game.name);
    return image;
  }
  return iconFallback(game.name);
}

function observeRailIcon(image, source, name) {
  if (typeof IntersectionObserver !== "function") {
    loadRailIcon(image, source, name);
    return;
  }
  if (!railArtworkObserver) {
    railArtworkObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const target = entry.target;
        if (!target.isConnected) { railArtworkObserver.unobserve(target); continue; }
        if (entry.isIntersecting) loadRailIcon(target, target.dataset.iconSource, target.closest(".game")?.title || name);
        else {
          delete target.dataset.iconRequested;
          loadImageArtwork(target, "", "icon");
        }
      }
    }, { root: document.querySelector(".rail"), rootMargin: "180px 0px" });
  }
  railArtworkObserver.observe(image);
}

function loadRailIcon(image, source, name) {
  if (!source || image.dataset.iconRequested === source) return;
  image.dataset.iconRequested = source;
  loadImageArtwork(image, source, "icon", () => {
    if (!image.isConnected) return;
    const fallback = iconFallback(name);
    fallback.dataset.iconFallbackFor = source;
    image.replaceWith(fallback);
  });
}

function iconFallback(name) {
  return element("span", "mini mini-fallback", initials(name));
}

function logoNode(game) {
  if (game.logo) {
    const image = element("img");
    image.alt = game.name;
    // This image is in the visible hero; lazy-loading it makes the most
    // prominent artwork wait behind off-screen covers in the library grid.
    image.loading = "eager";
    image.decoding = "async";
    image.fetchPriority = "high";
    return image;
  }
  return element("div", "logo-text", displayName(game.name).toUpperCase());
}

function factsInto(node, pairs) {
  node.replaceChildren();
  for (const [label, value] of pairs) {
    if (!value) continue;
    node.append(element("span", "", label), element("b", "", value));
  }
}

// Page chrome: the view switch, the search box, and the library count. It is
// part of the library screen, not of the shared snapshot.
function renderChrome() {
  // The shared runtime applies `--theme-scale` from the state message.
  document.body.classList.toggle("listmode", view === "list");
  document.body.classList.toggle("gridmode", view === "grid");
  byId("listBtn").classList.toggle("active", view === "list");
  byId("gridBtn").classList.toggle("active", view === "grid");
  byId("search").value = query;
  byId("topStatus").textContent = S.gamesCount.replace("{0}", number(state.counts.all, 0));
}

function buildRailGroups(games) {
  const groups = [];
  if (filter === "all") {
    const favorites = games.filter((game) => game.favorite);
    if (favorites.length) {
      groups.push({ key: "favorites", label: S.favoritesUpper, games: favorites });
    }
    const byCategory = new Map();
    for (const game of games) {
      for (const category of game.categories || []) {
        const name = String(category || "").trim();
        if (!name) continue;
        if (!byCategory.has(name)) byCategory.set(name, []);
        byCategory.get(name).push(game);
      }
    }
    const categoryNames = [...byCategory.keys()].sort((a, b) => a.localeCompare(b, locale));
    for (const name of categoryNames) {
      groups.push({ key: `cat:${name}`, label: name.toUpperCase(), games: byCategory.get(name) });
    }
    groups.push({ key: "all", label: S.allGamesUpper, games });
    return groups;
  }
  const filterLabels = {
    favorites: S.favoritesUpper,
    recent: S.recent.toUpperCase(),
    installed: S.installedUpper,
    other: S.otherUpper,
  };
  groups.push({ key: `filter:${filter}`, label: filterLabels[filter] || S.allGamesUpper, games });
  return groups;
}

function railGameButton(game, groupKey) {
  const rowKey = `${groupKey}\0${game.id}`;
  let button = railGameRows.get(rowKey);
  if (!button) {
    button = element("button", "game");
    button.type = "button";
    button.dataset.gameId = game.id;
    button.addEventListener("click", () => {
      selectGame(button.dataset.gameId);
      if (view !== "list") setView("list");
    });
    railGameRows.set(rowKey, button);
  }
  button.className = `game${game.id === selectedId ? " selected" : ""}${game.installed ? " is-installed" : " is-uninstalled"}`;
  button.title = game.name;
  const currentIcon = button.querySelector(".mini");
  const iconSource = game.icon || "";
  if (iconSource) {
    const sameLoadedOrPendingImage = currentIcon?.tagName === "IMG" && currentIcon.dataset.iconSource === iconSource;
    const sameFailedImage = currentIcon?.dataset.iconFallbackFor === iconSource;
    if (!sameLoadedOrPendingImage && !sameFailedImage) {
      if (currentIcon) railArtworkObserver?.unobserve(currentIcon);
      currentIcon?.replaceWith(iconNode(game));
      if (!currentIcon) button.append(iconNode(game));
    }
  } else if (currentIcon?.tagName === "IMG") {
    railArtworkObserver?.unobserve(currentIcon);
    currentIcon.replaceWith(iconFallback(game.name));
  } else if (currentIcon) {
    currentIcon.textContent = initials(game.name);
  } else {
    button.append(iconFallback(game.name));
  }
  let name = button.querySelector(".game-name");
  if (!name) {
    name = element("span", "game-name", game.name);
    button.append(name);
  } else if (name.textContent !== game.name) name.textContent = game.name;
  return button;
}

function renderRail() {
  const homeBtn = byId("railHomeBtn");
  if (homeBtn) homeBtn.classList.toggle("active", view === "grid");

  const filterSelect = byId("railFilterSelect");
  if (filterSelect) filterSelect.value = filter;

  const readyBtn = byId("railReadyBtn");
  if (readyBtn) {
    readyBtn.classList.toggle("active", readyOnly);
    readyBtn.setAttribute("aria-pressed", String(readyOnly));
  }

  const sortBtn = byId("railSortBtn");
  if (sortBtn) {
    const byRecent = railSort === "last";
    sortBtn.classList.toggle("active", byRecent);
    sortBtn.setAttribute("aria-pressed", String(byRecent));
    sortBtn.title = `${S.sortBy}: ${byRecent ? S.sortLast : S.sortName}`;
  }

  const games = railGamesList();
  const searching = Boolean(query.trim());
  const groups = buildRailGroups(games);
  const nodes = [];
  const visibleRowKeys = new Set();

  for (const group of groups) {
    const collapsed = !searching && collapsedRailGroups.has(group.key);
    const header = element("button", `rail-group-btn${collapsed ? " is-collapsed" : ""}`);
    header.type = "button";
    header.dataset.groupKey = group.key;
    header.setAttribute("aria-expanded", String(!collapsed));
    header.append(
      element("span", "rail-group-sign", collapsed ? "+" : "−"),
      element("span", "rail-group-name", group.label),
      element("span", "rail-group-count", `(${group.games.length})`)
    );
    header.addEventListener("click", () => {
      if (collapsedRailGroups.has(group.key)) collapsedRailGroups.delete(group.key);
      else collapsedRailGroups.add(group.key);
      renderRail();
    });
    nodes.push(header);

    if (!collapsed) {
      const list = element("div", "rail-group-items");
      for (const game of group.games) {
        const key = `${group.key}\0${game.id}`;
        visibleRowKeys.add(key);
        list.append(railGameButton(game, group.key));
      }
      nodes.push(list);
    }
  }

  if (!games.length) {
    nodes.push(element("p", "rail-empty", S.emptyFilter));
  }

  for (const [key, button] of railGameRows) {
    if (visibleRowKeys.has(key)) continue;
    const image = button.querySelector(".mini");
    if (image) railArtworkObserver?.unobserve(image);
    button.remove();
    railGameRows.delete(key);
  }
  const signature = groups.map((group) => `${group.key}:${!searching && collapsedRailGroups.has(group.key) ? 1 : 0}:${group.games.map((game) => game.id).join(",")}`).join("|");
  if (signature !== railLayoutSignature || railGames.childElementCount !== nodes.length) {
    const focusedGameID = railGames.contains(document.activeElement)
      ? document.activeElement.closest("[data-game-id]")?.dataset.gameId || ""
      : "";
    const focusedGroupKey = railGames.contains(document.activeElement)
      ? document.activeElement.closest("[data-group-key]")?.dataset.groupKey || ""
      : "";
    railGames.replaceChildren(...nodes);
    railLayoutSignature = signature;
    const focusTarget = focusedGameID
      ? railGames.querySelector(`[data-game-id="${CSS.escape(focusedGameID)}"]`)
      : focusedGroupKey
        ? railGames.querySelector(`[data-group-key="${CSS.escape(focusedGroupKey)}"]`)
        : null;
    focusTarget?.focus({ preventScroll: true });
  }
}

const DEFAULT_TINT_RGB = "27, 40, 56";
const dominantColorCache = new Map();

function applyTintRGB(rgb) {
  document.documentElement.style.setProperty("--library-tint-rgb", rgb || DEFAULT_TINT_RGB);
}

function sampleDominantRGB(image) {
  const size = 16;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return DEFAULT_TINT_RGB;
  ctx.drawImage(image, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;
  let rSum = 0;
  let gSum = 0;
  let bSum = 0;
  let weightSum = 0;
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 32) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;
    const lum = (r + g + b) / (3 * 255);
    // Favor saturated, non-extreme pixels so black/white borders don't wash out the tint.
    const weight = (0.35 + sat * 1.65) * (lum > 0.08 && lum < 0.9 ? 1 : 0.25);
    rSum += r * weight;
    gSum += g * weight;
    bSum += b * weight;
    weightSum += weight;
  }
  if (!weightSum) return DEFAULT_TINT_RGB;
  let r = rSum / weightSum;
  let g = gSum / weightSum;
  let b = bSum / weightSum;
  // Slightly boost saturation away from gray so the tint reads clearly under the dark scrim.
  const avg = (r + g + b) / 3;
  r = Math.round(Math.min(240, Math.max(24, avg + (r - avg) * 1.35)));
  g = Math.round(Math.min(240, Math.max(28, avg + (g - avg) * 1.35)));
  b = Math.round(Math.min(245, Math.max(36, avg + (b - avg) * 1.35)));
  return `${r}, ${g}, ${b}`;
}

function setContentTintMode(mode, fallbackArt) {
  const contentNode = hero?.parentElement;
  if (!contentNode) return;
  contentNode.dataset.tint = mode;
  document.documentElement.style.setProperty(
    "--library-fallback-art",
    mode === "image" && fallbackArt ? `url("${safeArtworkURL(fallbackArt)}")` : "none"
  );
}

function trySampleCandidate(candidates, index, art, gameId) {
  if (index >= candidates.length) {
    dominantColorCache.set(art, null);
    if (selectedId === gameId) {
      applyTintRGB(DEFAULT_TINT_RGB);
      setContentTintMode("image", art);
    }
    return;
  }
  const url = candidates[index];
  const probe = new Image();
  probe.crossOrigin = "anonymous";
  probe.addEventListener("load", () => {
    try {
      const rgb = sampleDominantRGB(probe);
      dominantColorCache.set(art, rgb);
      if (selectedId === gameId) {
        setContentTintMode("rgb", "");
        applyTintRGB(rgb);
      }
    } catch {
      trySampleCandidate(candidates, index + 1, art, gameId);
    }
  }, { once: true });
  probe.addEventListener("error", () => {
    trySampleCandidate(candidates, index + 1, art, gameId);
  }, { once: true });
  probe.src = url;
}

function updateHeroTint(game, art) {
  if (!game || !art) {
    setContentTintMode("rgb", "");
    applyTintRGB(DEFAULT_TINT_RGB);
    return;
  }
  if (dominantColorCache.has(art)) {
    const cached = dominantColorCache.get(art);
    if (cached) {
      setContentTintMode("rgb", "");
      applyTintRGB(cached);
    } else {
      applyTintRGB(DEFAULT_TINT_RGB);
      setContentTintMode("image", art);
    }
    return;
  }
  setContentTintMode("rgb", "");
  applyTintRGB(DEFAULT_TINT_RGB);
  const candidates = [...new Set([art, game.cover, game.icon].filter(Boolean))];
  trySampleCandidate(candidates, 0, art, game.id);
}

function renderHero(game) {
  if (view !== "list" || state.surface === "big-picture") {
    setHeroArtwork("");
    byId("heroLogo").replaceChildren();
    updateHeroTint(null, "");
    return;
  }
  if (!game) {
    setHeroArtwork("");
    updateHeroTint(null, "");
    byId("heroLogo").replaceChildren(element("div", "logo-text", "PLAYNUX"));
    return;
  }
  const art = game.background || game.cover;
  setHeroArtwork(art);
  updateHeroTint(game, art);
  const heroLogo = byId("heroLogo");
  const logoSource = safeArtworkURL(game.logo);
  const currentLogo = heroLogo.firstElementChild;
  if (currentLogo?.dataset.logoSource === logoSource) return;
  const nextLogo = logoNode(game);
  nextLogo.dataset.logoSource = logoSource;
  heroLogo.replaceChildren(nextLogo);
  if (nextLogo.tagName === "IMG" && game.logo) {
    // Load after attaching so the hero's CSS height provides the size for a
    // single optimized request instead of showing the original and swapping.
    loadImageArtwork(nextLogo, game.logo, "logo", () => {
      if (!nextLogo.isConnected) return;
      const fallback = element("div", "logo-text", displayName(game.name).toUpperCase());
      fallback.dataset.logoSource = logoSource;
      nextLogo.replaceWith(fallback);
    });
  }
}

function protonTierLabel(tier) {
  switch (tier) {
    case "platinum": return S.protonPlatinum;
    case "gold": return S.protonGold;
    case "silver": return S.protonSilver;
    case "bronze": return S.protonBronze;
    case "borked": return S.protonBorked;
    case "native": return S.protonNative;
    default: return S.protonPending;
  }
}

function antiCheatStatusLabel(status) {
  switch (status) {
    case "supported": return S.acSupported;
    case "running": return S.acRunning;
    case "broken": return S.acBroken;
    case "denied": return S.acDenied;
    case "planned": return S.acPlanned;
    default: return status;
  }
}

function renderProtonBadges(value) {
  if (!value || typeof value !== "object") return null;
  const tier = String(value.tier || "").toLowerCase();
  const row = element("div", "compat-badges");
  if (tier) {
    row.append(element("span", `compat-badge tier-${tier}`, protonTierLabel(tier)));
  }
  if (value.native_available && tier !== "native") {
    row.append(element("span", "compat-badge tier-native", S.protonNative));
  }
  if (value.recommended) {
    row.append(element("span", "compat-pill", String(value.recommended)));
  }
  return row.childNodes.length ? row : null;
}

function renderAntiCheatBadges(value) {
  if (!value || typeof value !== "object" || !value.found || value.error) return null;
  const cheats = Array.isArray(value.anticheats) ? value.anticheats.filter(Boolean) : [];
  if (!cheats.length) return null;
  const status = String(value.status || "").toLowerCase();
  const risk = String(value.risk || (value.warning ? "warning" : "safe")).toLowerCase();
  const row = element("div", "compat-badges");
  const statusText = antiCheatStatusLabel(status) || S.acSupported;
  row.append(element("span", `compat-badge ac-${risk}`, statusText));
  row.append(element("span", "compat-pill", cheats.join(" + ")));
  return row;
}

function pluginFieldRow(field, blockId) {
  const value = field.value;
  if (blockId === "protondb" && field.key === "protondb") {
    return renderProtonBadges(value);
  }
  if (blockId === "anticheat" && field.key === "anticheat") {
    return renderAntiCheatBadges(value);
  }
  let text = "";
  if (value && typeof value === "object") {
    text = Array.isArray(value)
      ? value.map(String).join(", ")
      : Object.entries(value)
        .filter(([, item]) => item !== null && item !== undefined && typeof item !== "object")
        .slice(0, 4)
        .map(([key, item]) => `${key.replace(/_/g, " ")}: ${String(item)}`)
        .join(" · ");
  } else if (value !== null && value !== undefined) {
    text = String(value);
  }
  if (!text) return null;
  const row = element("div", "plugin-field");
  row.append(element("span", "", field.label || field.key || ""), element("b", "", text));
  return row;
}

function renderPlugins() {
  const node = byId("compat");
  node.replaceChildren();
  if (plugin.status === "loading") {
    node.append(element("p", "plugin-note", S.loadingPlugins));
    return;
  }
  if (plugin.status === "error") {
    node.append(element("p", "plugin-note", plugin.error || S.pluginsError));
    const retry = element("button", "soft", S.retry);
    retry.type = "button";
    retry.addEventListener("click", () => requestGameData(true));
    node.append(retry);
    return;
  }
  const namespaces = Object.entries(plugin.data?.plugins || {});
  if (!namespaces.length) {
    node.append(element("p", "plugin-note", S.noPlugins));
    return;
  }
  for (const [namespace, data] of namespaces) {
    const card = element("div", "plugin-block");
    card.append(element("strong", "", data.name || namespace));
    if (data.expiresAt && Date.parse(data.expiresAt) <= Date.now() && data.checkedAt) {
      card.append(element("p", "plugin-note", `${S.savedReport} ${new Date(data.checkedAt).toLocaleDateString()}`));
    }
    const definitions = data.definition || [];
    const fields = definitions
      .filter((definition) => !definition.entity || definition.entity === "game")
      .filter((definition) => Object.hasOwn(data.fields || {}, definition.key))
      .sort((left, right) => (Number(left.priority) || 0) - (Number(right.priority) || 0))
      .map((definition) => ({ ...definition, value: data.fields[definition.key] }));
    let rendered = 0;
    for (const field of fields) {
      const row = pluginFieldRow(field, String(namespace).toLowerCase());
      if (row) {
        card.append(row);
        rendered++;
      }
    }
    if (rendered || block.error) node.append(card);
  }
}

function renderPluginData() {
  renderPlugins();
  renderScores(selected() || {});
}

function renderScores(game) {
  const node = byId("scores");
  node.replaceChildren();
  const scores = [
    [interfaceLanguage === "pt" ? "Crítica" : "Critics", game.criticScore],
    [interfaceLanguage === "pt" ? "Comunidade" : "Community", game.communityScore],
    [interfaceLanguage === "pt" ? "Sua nota" : "Your score", game.userScore],
  ].filter(([, value]) => typeof value === "number" && Number.isFinite(value) && value > 0);
  if (!scores.length) {
    byId("scoresSection").hidden = true;
    node.append(element("p", "plugin-note", S.noScores));
    return;
  }
  byId("scoresSection").hidden = false;
  for (const [label, value] of scores) {
    const row = element("div", "score-row");
    row.append(element("span", "muted", `${label} · ${Math.round(value)}/100`));
    const bar = element("div", "bar");
    const fill = element("i");
    fill.style.width = `${Math.max(0, Math.min(100, value))}%`;
    bar.append(fill);
    row.append(bar);
    node.append(row);
  }
}

function renderList() {
  const game = selected();
  renderHero(game);
  const installAction = Boolean(game && !game.capabilities?.launch && game.capabilities?.install);
  const unavailableAction = Boolean(game && primaryDisabled(game) && !game.capabilities?.install);
  byId("playLabel").textContent = primaryLabel(game);
  byId("playBtn").disabled = primaryDisabled(game);
  byId("playBtn").classList.toggle("install-action", installAction);
  byId("playBtn").classList.toggle("unavailable-action", unavailableAction);
  byId("playBtn").title = game?.capabilities?.launchReason || "";

  const playGroup = byId("playGroup");
  if (playGroup) {
    playGroup.classList.toggle("install-action", installAction);
    playGroup.classList.toggle("unavailable-action", unavailableAction);
  }
  const playMenuBtn = byId("playMenuBtn");
  if (playMenuBtn) playMenuBtn.disabled = !game;
  const playMenuPrimary = byId("playMenuPrimary");
  if (playMenuPrimary) {
    playMenuPrimary.textContent = primaryLabel(game);
    playMenuPrimary.disabled = primaryDisabled(game);
  }
  const playMenuProperties = byId("playMenuProperties");
  if (playMenuProperties) playMenuProperties.disabled = !game;
  const playMenuUninstall = byId("playMenuUninstall");
  if (playMenuUninstall) {
    playMenuUninstall.hidden = !(game && game.capabilities?.uninstall);
    playMenuUninstall.disabled = state.busy;
  }

  const favoriteButton = byId("favoriteBtn");
  favoriteButton.disabled = !game || favoritePending;
  favoriteButton.classList.toggle("active", Boolean(game?.favorite));
  favoriteButton.setAttribute("aria-pressed", String(Boolean(game?.favorite)));
  favoriteButton.setAttribute("aria-label", game?.favorite ? S.unfavorite : S.favorite);
  favoriteButton.title = game?.favorite ? S.unfavorite : S.favorite;

  byId("lastPlayed").textContent = game ? lastPlayed(game.lastActivity) : "";
  byId("playtime").textContent = game ? hours(game.playtime) : "";
  byId("installSize").textContent = game && game.installed ? sizeText(game.installSize) : "";
  byId("propertiesBtn").disabled = !game;
  if (byId("infoBtn")) byId("infoBtn").disabled = !game;

  if (!game) {
    byId("detailCover").style.backgroundImage = "none";
    byId("description").textContent = S.emptyLibrary;
    byId("facts").replaceChildren();
    byId("aboutSection").hidden = true;
    byId("scoresSection").hidden = true;
    renderPlugins();
    renderScores({});
    return;
  }

  setBackgroundArtwork(byId("detailCover"), view === "list" && state.surface !== "big-picture" ? game.cover || game.background : "", "cover");
  byId("description").textContent = game.description || "";
  factsInto(byId("facts"), [
    [S.developer, (game.developers || []).join(", ")],
    [S.publisher, (game.publishers || []).join(", ")],
    [S.release, releaseText(game.releaseDate) || (game.releaseYear ? String(game.releaseYear) : "")],
    [S.genres, (game.genres || []).join(", ")],
    [S.sizeLine, sizeText(game.installSize)],
    [S.time, hours(game.playtime)],
  ]);

  const about = byId("about");
  about.replaceChildren();
  const lines = [
    (game.platforms || []).length ? `${S.platformsLine}: ${game.platforms.join(", ")}` : "",
    (game.tags || []).length ? `${S.tagsLine}: ${game.tags.slice(0, 8).join(", ")}` : "",
  ].filter(Boolean);
  byId("aboutSection").hidden = !lines.length;
  if (lines.length) {
    const info = element("div", "news");
    info.textContent = lines.join("\n");
    about.append(info);
  }

  renderPlugins();
  renderScores(game);
}

// Single entry point the app state calls for this screen.
function renderLibrary() {
  renderChrome();
  renderRail();
  renderList();
  if (view === "grid" && state.surface !== "big-picture") renderGrid();
  else {
    gridArtworkObserver?.disconnect();
    grid.querySelectorAll(".poster-image").forEach(image => loadImageArtwork(image, "", "cover"));
    grid.querySelectorAll(".tile, .grid-empty").forEach(tile => tile.remove());
  }
}

function renderLibrarySelection() {
  document.querySelectorAll(".game").forEach((button) => {
    button.classList.toggle("selected", button.dataset.gameId === selectedId);
  });
  document.querySelectorAll(".tile").forEach((button) => {
    button.classList.toggle("selected", button.dataset.gameId === selectedId);
  });
  scheduleLibrarySelectionDetails();
}

let librarySelectionTimer = 0;
function scheduleLibrarySelectionDetails() {
  window.clearTimeout(librarySelectionTimer);
  const id = selectedId;
  librarySelectionTimer = window.setTimeout(() => {
    librarySelectionTimer = 0;
    if (selectedId === id) renderLibrarySelectionDetails();
  }, 50);
}

function renderLibrarySelectionDetails() {
  renderList();
}

let gridArtworkObserver = null;
const gridTiles = new Map();
const GRID_WINDOW_ROWS = 8;
let gridTopSpacer = null;
let gridBottomSpacer = null;

function observeGridArtwork(image, sourceUrl) {
  if (typeof IntersectionObserver !== "function") {
    loadImageArtwork(image, sourceUrl, "cover", () => image.remove());
    return;
  }
  image.dataset.artworkSource = sourceUrl;
  if (!gridArtworkObserver) {
    gridArtworkObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const target = entry.target;
        const source = target.dataset.artworkSource;
        if (!target.isConnected) { gridArtworkObserver.unobserve(target); continue; }
        if (!entry.isIntersecting) {
          loadImageArtwork(target, "", "cover");
          continue;
        }
        if (source && !target.hasAttribute("src")) {
          target.fetchPriority = target.closest(".tile")?.classList.contains("selected") ? "high" : "low";
          loadImageArtwork(target, source, "cover", () => {
            const poster = target.parentElement;
            if (!poster?.isConnected) return;
            poster.classList.add("poster-fallback");
            poster.textContent = initials(target.closest(".tile")?.title);
          });
        }
      }
    }, { rootMargin: "300px 0px" });
  }
  gridArtworkObserver.observe(image);
}

function renderGrid() {
  const games = filterGames(filter, query);
  byId("gridTitle").textContent = S.allGames;
  byId("gridCount").textContent = `(${games.length}/${state.counts.all})`;
  let empty = grid.querySelector(":scope > .grid-empty");
  if (!games.length) {
    for (const tile of gridTiles.values()) {
      const image = tile.querySelector(".poster-image");
      if (image) gridArtworkObserver?.unobserve(image);
      tile.remove();
    }
    gridTiles.clear();
    gridTopSpacer?.remove();
    gridBottomSpacer?.remove();
    if (!empty) {
      empty = element("p", "plugin-note grid-empty", S.emptyFilter);
      empty.style.gridColumn = "1/-1";
    }
    const head = grid.querySelector(":scope > .gridhead");
    grid.replaceChildren(...[head, empty].filter(Boolean));
    return;
  }
  empty?.remove();
  const head = grid.querySelector(":scope > .gridhead");
  const content = document.querySelector(".content");
  if (!content) return;
  const templateColumns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
  const columns = Math.max(1, templateColumns);
  const sampleTile = grid.querySelector(":scope > .tile");
  const measuredHeight = sampleTile?.getBoundingClientRect().height || 0;
  const rowHeight = Math.max(1, measuredHeight + parseFloat(getComputedStyle(grid).rowGap || "0") || 320);
  const gridTop = grid.getBoundingClientRect().top - content.getBoundingClientRect().top + content.scrollTop;
  const firstRow = Math.max(0, Math.floor((content.scrollTop - gridTop) / rowHeight) - 2);
  const start = Math.min(games.length, Math.floor(firstRow / GRID_WINDOW_ROWS) * GRID_WINDOW_ROWS * columns);
  const end = Math.min(games.length, start + GRID_WINDOW_ROWS * columns * 2);
  const windowGames = games.slice(start, end);
  const makeSpacer = (name) => {
    let spacer = name === "top" ? gridTopSpacer : gridBottomSpacer;
    if (!spacer) { spacer = element("div", `grid-window-spacer ${name}`); spacer.setAttribute("aria-hidden", "true"); }
    return spacer;
  };
  gridTopSpacer = makeSpacer("top");
  gridBottomSpacer = makeSpacer("bottom");
  const topHeight = Math.floor(start / columns) * rowHeight;
  const bottomHeight = Math.ceil((games.length - end) / columns) * rowHeight;
  gridTopSpacer.style.height = `${topHeight}px`;
  gridBottomSpacer.style.height = `${bottomHeight}px`;
  gridTopSpacer.hidden = topHeight <= 0;
  gridBottomSpacer.hidden = bottomHeight <= 0;
  gridTopSpacer.style.gridColumn = "1 / -1";
  gridBottomSpacer.style.gridColumn = "1 / -1";
  const nodes = windowGames.map((game) => {
    let tile = gridTiles.get(game.id);
    if (!tile) {
      tile = element("button", "tile");
      tile.type = "button";
      tile.dataset.gameId = game.id;
      const poster = element("div", "poster");
      const footer = element("div", "tile-footer");
      footer.append(element("div", "tilemeta"));
      tile.append(poster, footer);
      tile.addEventListener("click", () => {
        selectGame(tile.dataset.gameId);
        setView("list");
      });
      gridTiles.set(game.id, tile);
    }
    tile.classList.toggle("selected", game.id === selectedId);
    tile.title = game.name;
    const poster = tile.querySelector(".poster");
    const art = game.cover || game.background || "";
    let image = poster.querySelector(".poster-image");
    if (art) {
      poster.classList.remove("poster-fallback");
      if (!image) {
        image = element("img", "poster-image");
        image.alt = "";
        image.loading = "eager";
        image.decoding = "async";
        image.draggable = false;
        poster.replaceChildren(image);
        observeGridArtwork(image, art);
      } else if (image.dataset.artworkSource !== art) {
        gridArtworkObserver?.unobserve(image);
        loadImageArtwork(image, "", "cover");
        image.removeAttribute("src");
        observeGridArtwork(image, art);
      }
    } else {
      if (image) {
        gridArtworkObserver?.unobserve(image);
        loadImageArtwork(image, "", "cover");
      }
      poster.classList.add("poster-fallback");
      const fallback = initials(game.name);
      if (poster.textContent !== fallback) poster.textContent = fallback;
    }
    const meta = tile.querySelector(".tilemeta");
    const time = hours(game.playtime);
    if (meta.textContent !== time) meta.textContent = time;
    return tile;
  });
  const activeIDs = new Set(windowGames.map((game) => game.id));
  for (const [id, tile] of gridTiles) {
    if (activeIDs.has(id)) continue;
    const image = tile.querySelector(".poster-image");
    if (image) gridArtworkObserver?.unobserve(image);
    tile.remove();
    gridTiles.delete(id);
  }
  const desired = [head, ...(topHeight > 0 ? [gridTopSpacer] : []), ...nodes,
    ...(bottomHeight > 0 ? [gridBottomSpacer] : [])];
  if (desired.some((node, index) => grid.children[index] !== node) || grid.children.length !== desired.length) {
    const focusedID = grid.contains(document.activeElement) ? document.activeElement.dataset.gameId : "";
    grid.replaceChildren(...desired);
    if (focusedID) grid.querySelector(`[data-game-id="${CSS.escape(focusedID)}"]`)?.focus({ preventScroll: true });
  }
}

function patchGridItems(games) {
  for (const game of games) {
    const tile = gridTiles.get(game.id);
    if (!tile) continue;
    tile.classList.toggle("selected", game.id === selectedId);
    tile.title = game.name;
    const poster = tile.querySelector(".poster");
    const artwork = game.cover || game.background || "";
    let image = poster.querySelector(".poster-image");
    if (artwork) {
      poster.classList.remove("poster-fallback");
      if (!image) {
        image = element("img", "poster-image");
        image.alt = "";
        image.loading = "eager";
        image.decoding = "async";
        image.draggable = false;
        poster.replaceChildren(image);
        observeGridArtwork(image, artwork);
      } else if (image.dataset.artworkSource !== artwork) {
        gridArtworkObserver?.unobserve(image);
        loadImageArtwork(image, "", "cover");
        image.removeAttribute("src");
        observeGridArtwork(image, artwork);
      }
    } else {
      if (image) {
        gridArtworkObserver?.unobserve(image);
        loadImageArtwork(image, "", "cover");
      }
      poster.classList.add("poster-fallback");
      const fallback = initials(game.name);
      if (poster.textContent !== fallback) poster.textContent = fallback;
    }
    const meta = tile.querySelector(".tilemeta");
    const time = hours(game.playtime);
    if (meta.textContent !== time) meta.textContent = time;
  }
}

// Labels owned by the library screen: rail, filters, details, and Grid.
function localizeLibrary() {
  byId("search").placeholder = S.search;
  if (byId("railHomeLabel")) byId("railHomeLabel").textContent = S.home;
  if (byId("railGridBtn")) byId("railGridBtn").title = S.grid;
  if (byId("railFilterSelect")) byId("railFilterSelect").setAttribute("aria-label", S.gamesAndSoftware);
  if (byId("railOptAll")) byId("railOptAll").textContent = S.gamesAndSoftware;
  if (byId("railOptFavorites")) byId("railOptFavorites").textContent = S.favorites;
  if (byId("railOptRecent")) byId("railOptRecent").textContent = S.recent;
  if (byId("railOptInstalled")) byId("railOptInstalled").textContent = S.installed;
  if (byId("railOptOther")) byId("railOptOther").textContent = S.otherUpper;
  if (byId("railReadyBtn")) byId("railReadyBtn").title = S.readyToPlay;
  if (byId("railSortBtn")) byId("railSortBtn").title = S.sortBy;

  if (byId("playMenuBtn")) byId("playMenuBtn").title = S.moreActions;
  if (byId("playMenuProperties")) byId("playMenuProperties").textContent = S.linkProperties;
  if (byId("playMenuUninstall")) byId("playMenuUninstall").textContent = S.uninstall;
  if (byId("infoBtn")) byId("infoBtn").title = S.gameInfo;

  if (byId("linkSteamGridDB")) byId("linkSteamGridDB").textContent = S.linkSteamGridDB;
  if (byId("linkProtonDB")) byId("linkProtonDB").textContent = S.linkProtonDB;
  if (byId("linkRunner")) byId("linkRunner").textContent = S.linkRunner;
  if (byId("linkFolder")) byId("linkFolder").textContent = S.linkFolder;
  if (byId("linkProperties")) byId("linkProperties").textContent = S.linkProperties;

  byId("lastLabel").textContent = S.lastLabel;
  byId("timeLabel").textContent = S.timeLabel;
  byId("sizeLabel").textContent = S.sizeLabel;
  byId("aboutTitle").textContent = S.about;
  byId("compatTitle").textContent = S.pluginsNav;
  byId("scoresTitle").textContent = S.scores;
  byId("gridTitle").textContent = S.allGames;
  byId("playLabel").textContent = S.play;
  byId("propertiesBtn").title = S.properties;

  const sortOptions = byId("gridSort").options;
  sortOptions[0].textContent = S.sortPlaytime;
  sortOptions[1].textContent = S.sortName;
  sortOptions[2].textContent = S.sortLast;
}

// Library interactions: search, filters, actions, view switch, and sorting.
byId("search").addEventListener("input", (event) => {
  query = event.target.value;
  scheduleGamesRefresh();
});

byId("search").addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  query = "";
  byId("search").value = "";
  refreshGames();
  byId("search").blur();
});

byId("railHomeBtn")?.addEventListener("click", () => {
  filter = "all";
  readyOnly = false;
  query = "";
  setView("grid");
  refreshGames();
});

byId("railGridBtn")?.addEventListener("click", () => setView("grid"));

byId("railFilterSelect")?.addEventListener("change", (event) => {
  filter = event.target.value || "all";
  refreshGames();
});

byId("railReadyBtn")?.addEventListener("click", () => {
  readyOnly = !readyOnly;
  refreshGames();
});

byId("railSortBtn")?.addEventListener("click", () => {
  railSort = railSort === "name" ? "last" : "name";
  refreshRailGames();
});

const playMenuBtn = byId("playMenuBtn");
const playMenu = byId("playMenu");
if (playMenuBtn && playMenu) {
  playMenuBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = playMenu.hidden;
    playMenu.hidden = !willOpen;
    playMenuBtn.setAttribute("aria-expanded", String(willOpen));
  });
  document.addEventListener("click", () => {
    playMenu.hidden = true;
    playMenuBtn.setAttribute("aria-expanded", "false");
  });
  byId("playMenuPrimary")?.addEventListener("click", primaryAction);
  byId("playMenuProperties")?.addEventListener("click", requestProperties);
  byId("playMenuUninstall")?.addEventListener("click", () => {
    const game = selected();
    if (game) sendAction("uninstall", game.id);
  });
}

byId("listBtn").addEventListener("click", () => setView("list"));
byId("gridBtn").addEventListener("click", () => setView("grid"));
byId("playBtn").addEventListener("click", primaryAction);
byId("propertiesBtn").addEventListener("click", requestProperties);
byId("infoBtn")?.addEventListener("click", () => {
  byId("description")?.closest(".details")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

byId("linkSteamGridDB")?.addEventListener("click", () => {
  byId("compat")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
byId("linkProtonDB")?.addEventListener("click", () => {
  byId("compat")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
byId("linkRunner")?.addEventListener("click", requestProperties);
byId("linkFolder")?.addEventListener("click", requestProperties);
byId("linkProperties")?.addEventListener("click", requestProperties);

byId("favoriteBtn").addEventListener("click", () => {
  const game = selected();
  if (!game || favoritePending) return;
  favoritePending = true;
  renderList();
  sendToHost("action", { action: "favorite", gameId: game.id, favorite: !game.favorite });
});

byId("gridSort").addEventListener("change", (event) => {
  sort = event.target.value;
  refreshGames();
});

// Big Picture own view state and host-surface lifecycle.
//
// The bridge's `surface` field tells the theme when the host is showing the
// library or Big Picture. Everything below is local to this screen, except the
// settings drawer, which the shared runtime draws from the rows declared here.
const CONTROLLER_PREFERENCE_KEY = "playnux:steam-theme-controller";
const TRAILER_PREFERENCE_KEY = "playnux:steam-theme-trailers";
const AVATAR_PREFERENCE_KEY = "playnux:steam-theme-avatar";

let bigPictureMode = "home";
let bigPictureFilter = "all";
let bigPictureQuery = "";
const bigPictureSelectionByFilter = { all: "", installed: "", favorites: "", other: "" };
let controller = readPreference(CONTROLLER_PREFERENCE_KEY, "xbox");
let trailersEnabled = readPreference(TRAILER_PREFERENCE_KEY, "on") !== "off";
// The avatar is a data URL: too large for the host budget, so it lasts for the
// frame's session only.
let avatarImage = readSessionValue(AVATAR_PREFERENCE_KEY, "");
let backdropSource = "";
let backdropTimer = 0;
let backdropLoadTimer = 0;
let backdropSequence = 0;
let trailerTimer = 0;
let trailerEpoch = 0;
let trailerMedia = null;
let trailerScheduledGameId = "";
let trailerMessageHandler = null;

function stopBigPictureTrailer(preserveSelection = false) {
  window.clearTimeout(trailerTimer);
  trailerTimer = 0;
  trailerEpoch++;
  if (!preserveSelection) trailerScheduledGameId = "";
  if (trailerMessageHandler) window.removeEventListener("message", trailerMessageHandler);
  trailerMessageHandler = null;
  trailerMedia?.pause?.();
  if (trailerMedia instanceof HTMLVideoElement) {
    trailerMedia.removeAttribute("src");
    trailerMedia.replaceChildren();
    trailerMedia.load();
  }
  trailerMedia?.remove();
  trailerMedia = null;
  bigPictureRoot.classList.remove("trailer-playing");
}

function bigPictureTrailerAllowed() {
  return trailersEnabled && bigPictureRoot.classList.contains("open")
    && bigPictureMode === "home" && state.surface === "big-picture"
    && !document.hidden && !document.documentElement.hasAttribute("data-deep-sleep")
    && byId("bpSearchOverlay").hidden && !settingsIsOpen();
}

function syncBigPictureTrailer(game) {
  const id = game?.id || "";
  if (!bigPictureTrailerAllowed() || !id) {
    stopBigPictureTrailer();
    return;
  }
  if (trailerScheduledGameId === id) return;
  stopBigPictureTrailer();
  trailerScheduledGameId = id;
  const epoch = trailerEpoch;
  trailerTimer = window.setTimeout(() => {
    trailerTimer = 0;
    if (epoch !== trailerEpoch || !bigPictureTrailerAllowed() || selectedId !== id) return;
    void loadBigPictureTrailer(game, epoch);
  }, 3000);
}

function validDirectTrailer(url) {
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol)
      && (parsed.protocol === "https:" || parsed.hostname === "127.0.0.1")
      && !parsed.username && !parsed.password
      && /\.(mp4|webm|ogv|m3u8)$/i.test(parsed.pathname) ? parsed.href : "";
  } catch { return ""; }
}

async function loadBigPictureTrailer(game, epoch) {
  const id = game.id;
  let sources = [];
  let youtubeUrl = "";
  try {
    const result = await theme.getTrailerSources(id, false);
    sources = result.sources;
    youtubeUrl = result.youtubeUrl;
  } catch { /* unavailable trailer is not an error in the library */ }
  if (epoch !== trailerEpoch || selectedId !== id || !bigPictureTrailerAllowed()) return;
  const direct = validDirectTrailer(game.trailerUrl || "");
  // When the title has a YouTube trailer, use the host's validated local
  // player wrapper. Provider URLs can point at an audio-only rendition or a
  // playlist unsupported by the embedded browser, which looks like a black
  // video while still starting audio.
  const source = youtubeUrl ? "" : (sources.find(validDirectTrailer) || direct);
  if (source) {
    const video = document.createElement("video");
    video.className = "bp-trailer-media";
    video.dataset.gameId = id;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "none";
    video.src = source;
    const unavailable = () => stopBigPictureTrailer(true);
    video.addEventListener("error", unavailable, { once: true });
    video.addEventListener("playing", () => {
      if (trailerMedia === video) bigPictureRoot.classList.add("trailer-playing");
    }, { once: true });
    trailerMedia = video;
    bigPictureRoot.prepend(video);
    try { await video.play(); } catch {
      // Muted playback is the most permissive autoplay mode. Failure is quiet.
      video.muted = true;
      try { await video.play(); } catch { stopBigPictureTrailer(true); }
    }
    return;
  }
  // YouTube is served by the host's strictly validated loopback wrapper. The
  // child iframe needs scripts for the wrapper and same-origin for its own
  // local API bridge; the enclosing theme iframe remains sandbox="allow-scripts".
  if (!youtubeUrl || !/^http:\/\/127\.0\.0\.1:\d+\/trailer\?v=[\w-]{11}$/.test(youtubeUrl)) return;
  const frame = document.createElement("iframe");
  frame.className = "bp-trailer-media";
  frame.dataset.gameId = id;
  frame.title = "Trailer";
  frame.setAttribute("sandbox", "allow-scripts allow-same-origin");
  frame.setAttribute("allow", "autoplay; encrypted-media");
  frame.tabIndex = -1;
  trailerMessageHandler = (event) => {
    if (event.source !== frame.contentWindow || trailerMedia !== frame) return;
    if (event.data === "playnux-trailer-playing") bigPictureRoot.classList.add("trailer-playing");
    if (event.data === "playnux-trailer-error") stopBigPictureTrailer(true);
  };
  window.addEventListener("message", trailerMessageHandler);
  trailerMedia = frame;
  bigPictureRoot.prepend(frame);
  frame.src = youtubeUrl;
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden || document.documentElement.hasAttribute("data-deep-sleep")) stopBigPictureTrailer();
  else syncBigPictureTrailer(selected());
});
document.addEventListener("playnux:media-visibility", () => {
  if (document.documentElement.hasAttribute("data-deep-sleep")) stopBigPictureTrailer();
  else syncBigPictureTrailer(selected());
});

// Icons are theme presentation; the runtime places them in the row.
const rowIcons = {
  controller: '<path d="M6.5 8h11l3 4v5h-4l-2-2h-5l-2 2h-4v-5l3-4Z"/><path d="M8 11v4m-2-2h4m6-1h.01M18 14h.01"/>',
  trailer: '<path d="M4 6h16v12H4z"/><path d="m10 9 5 3-5 3V9Z"/>',
  system: '<path d="M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4m0-12.8L17 7M7 17l-1.4 1.4"/><circle cx="12" cy="12" r="4"/>',
  exit: '<path d="M12 3v9m-5.2-6a8 8 0 1 0 10.4 0"/>',
};

// The runtime re-reads the rows on every open, so the values here are always
// the current ones instead of a stale copy.
function settingsRows() {
  return [
    {
      type: "segmented",
      label: S.controls,
      icon: rowIcons.controller,
      value: controller,
      choices: [
        { value: "xbox", label: "Xbox", note: "A · B · X · Y" },
        { value: "playstation", label: "PlayStation", note: "× · ○ · □ · △" },
      ],
      onChange(next) {
        controller = next === "playstation" ? "playstation" : "xbox";
        writePreference(CONTROLLER_PREFERENCE_KEY, controller);
        updateHint();
        updateKeyboardControllerHints();
      },
    },
    {
      type: "toggle",
      label: S.trailerLabel,
      icon: rowIcons.trailer,
      value: trailersEnabled,
      onChange(next) {
        trailersEnabled = Boolean(next);
        writePreference(TRAILER_PREFERENCE_KEY, trailersEnabled ? "on" : "off");
        applyTrailerSetting();
      },
    },
    {
      type: "action",
      label: S.systemSettings,
      icon: rowIcons.system,
      onClick: () => sendToHost("action", { action: "settings" }),
    },
    {
      type: "action",
      label: S.exitBigPicture,
      icon: rowIcons.exit,
      onClick: () => sendToHost("action", { action: "exitBigPicture" }),
    },
  ];
}

const settingsPanel = window.PlaynuxTheme.settings.createSettings({
  root: byId("bpSettings"),
  // No header: this drawer starts straight at the rows, as it always has.
  // The theme keeps its own class names, so big-picture.css styles the rows it
  // has always styled.
  classes: {
    panel: "settings-panel",
    list: "settings-list",
    header: "settings-head",
    group: "settings-group",
    row: "settings-row",
    icon: "",
    label: "",
    value: "",
    chevron: "settings-chevron",
    choices: "controller-options",
    switch: "switch-track",
  },
  rows: settingsRows,
  onClose: () => {
    byId("bpSettingsBtn").focus({ preventScroll: true });
    syncBigPictureTrailer(selected());
  },
});

// Big Picture crossfades its backdrop instead of swapping the image instantly.
// A second layer fades in while the base one fades out; when the fade ends the
// base takes the new art and the temporary layer is reset without animation.
function setBigPictureArt(source) {
  const next = source ? safeArtworkURL(source) : "";
  if (next === backdropSource) return;
  const sequence = ++backdropSequence;
  window.clearTimeout(backdropLoadTimer);
  window.clearTimeout(backdropTimer);
  backdropSource = next;
  settleBigPictureBackdrop();
  const base = byId("bpbg");
  const layer = byId("bpbgNext");
  if (!next) {
    setBackgroundArtwork(base, "", "big-banner");
    layer.style.backgroundImage = "none";
    layer.dataset.artworkSource = "";
    return;
  }
  if (!bigPictureRoot.classList.contains("open")) {
    setBackgroundArtwork(base, next, "big-banner");
    return;
  }
  // Selection rendering is already coalesced after 50ms of idle input. Decode
  // its artwork now, leaving the current frame visible until it is ready.
  backdropLoadTimer = window.setTimeout(() => void renderBigPictureBackdrop(next, sequence), 0);
}

function settleBigPictureBackdrop() {
  const base = byId("bpbg");
  const layer = byId("bpbgNext");
  if (layer.classList.contains("show") && layer.style.backgroundImage) {
    base.style.transition = "none";
    base.style.backgroundImage = layer.style.backgroundImage;
    base.dataset.artworkSource = layer.dataset.artworkSource || "";
    if (layer.dataset.artworkURL) base.dataset.artworkURL = layer.dataset.artworkURL;
    base.style.opacity = "";
    void base.offsetWidth;
    base.style.transition = "";
  }
  base.style.opacity = "";
  layer.style.transition = "none";
  layer.classList.remove("show");
  setBackgroundArtwork(layer, "", "big-banner");
  void layer.offsetWidth;
  layer.style.transition = "";
}

async function decodedBackdropURL(source, element) {
  const safe = safeArtworkURL(source);
  // Measure the visible backdrop so the Core cache provides a banner for the
  // current viewport/DPR instead of reusing a cover-sized or original image.
  const candidates = [...new Set([thumbnailURL(safe, "big-banner", element), safe].filter(Boolean))];
  for (const url of candidates) {
    try {
      const image = new Image();
      image.decoding = "async";
      image.fetchPriority = "high";
      image.src = url;
      if (!image.complete) {
        await new Promise((resolve, reject) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", reject, { once: true });
          if (image.complete) image.naturalWidth ? resolve() : reject(new Error("Artwork failed to load"));
        });
      }
      if (!image.naturalWidth) continue;
      try { await image.decode?.(); } catch { /* loaded images remain usable */ }
      return url;
    } catch { /* retry original artwork when its thumbnail is missing */ }
  }
  return "";
}

async function renderBigPictureBackdrop(next, sequence) {
  const base = byId("bpbg");
  const layer = byId("bpbgNext");
  const url = await decodedBackdropURL(next, base);
  if (sequence !== backdropSequence || next !== backdropSource) return;
  if (!url || !bigPictureRoot.classList.contains("open")) {
    setBackgroundArtwork(base, next, "big-banner");
    return;
  }
  if (document.documentElement.hasAttribute("data-reduced-effects")) {
    setArtwork(base, url);
    base.dataset.artworkSource = next;
    base.dataset.artworkRole = "big-banner";
    base.dataset.artworkURL = url;
    return;
  }
  setArtwork(layer, url);
  layer.dataset.artworkSource = next;
  layer.dataset.artworkRole = "big-banner";
  layer.dataset.artworkURL = url;
  requestAnimationFrame(() => {
    if (sequence !== backdropSequence || next !== backdropSource) return;
    base.style.opacity = "0";
    layer.classList.add("show");
    backdropTimer = window.setTimeout(() => {
      if (sequence !== backdropSequence || next !== backdropSource) return;
      base.style.transition = "none";
      base.style.backgroundImage = layer.style.backgroundImage;
      base.dataset.artworkSource = next;
      base.dataset.artworkRole = "big-banner";
      base.dataset.artworkURL = layer.dataset.artworkURL || "";
      base.style.opacity = "";
      void base.offsetWidth;
      base.style.transition = "";
      layer.style.transition = "none";
      layer.classList.remove("show");
      void layer.offsetWidth;
      layer.style.transition = "";
      layer.style.backgroundImage = "none";
      layer.dataset.artworkSource = "";
    }, 120);
  });
}

function openBigPicture(mode, reset, focusPlay = false) {
  bigPictureMode = mode === "grid" ? "grid" : "home";
  bigPictureRoot.classList.add("open");
  bigPictureRoot.classList.toggle("is-grid", bigPictureMode === "grid");
  if (reset) {
    bigPictureHome.scrollTop = 0;
    bigPictureRoot.classList.remove("trailer-playing");
    settingsPanel.close();
    byId("bpSearchOverlay").hidden = true;
  }
  byId("homeTab").classList.toggle("active", bigPictureMode === "home");
  byId("libraryTab").classList.toggle("active", bigPictureMode === "grid" && bigPictureFilter === "all");
  byId("installedTab").classList.toggle("active", bigPictureMode === "grid" && bigPictureFilter === "installed");
  byId("favoritesTab").classList.toggle("active", bigPictureMode === "grid" && bigPictureFilter === "favorites");
  applyTrailerSetting();
  updateHint();
  renderBigPicture();
  if (state.surface === "big-picture") {
    void refreshGames().then(() => {
      if (focusPlay && bigPictureMode === "home" && bigPictureRoot.classList.contains("open")) {
        byId("bpPlay").focus({ preventScroll: true });
      }
    });
  }
}

function closeBigPicture() {
  stopBigPictureTrailer();
  ++backdropSequence;
  window.clearTimeout(backdropLoadTimer);
  window.clearTimeout(backdropTimer);
  backdropSource = "";
  settleBigPictureBackdrop();
  bigPictureRoot.classList.remove("open");
  setBackgroundArtwork(byId("bpbg"), "", "big-banner");
  setBackgroundArtwork(byId("bpbgNext"), "", "big-banner");
  bigPictureGridArtworkObserver?.disconnect();
  bigPictureGrid.querySelectorAll(".poster").forEach(poster => setBackgroundArtwork(poster, "", "cover"));
  recentRow.querySelectorAll(".recent-card").forEach(card => setBackgroundArtwork(card, "", "cover"));
  bigPictureGrid.replaceChildren();
  recentRow.replaceChildren();
  recentCards.clear();
  settingsPanel.close();
}

// Both tabs render through here, so the Y button, the tabs, and the keyboard
// shortcut always land in the same state.
function toggleBigPictureView() {
  openBigPicture(bigPictureMode === "grid" ? "home" : "grid", true);
}

function openSettings() {
  stopBigPictureTrailer();
  settingsPanel.open();
}

function closeSettings() {
  settingsPanel.close();
  syncBigPictureTrailer(selected());
}

function settingsIsOpen() {
  return settingsPanel.isOpen();
}

function syncSurface() {
  if (state.surface === "big-picture") {
    if (!bigPictureRoot.classList.contains("open")) openBigPicture("home", true);
    else renderBigPicture();
  } else {
    closeBigPicture();
  }
}

function resetBigPictureView() {
  bigPictureMode = "home";
  bigPictureFilter = "all";
  bigPictureQuery = "";
  byId("bpSearch").value = "";
}

function rememberBigPictureSelection() {
  if (bigPictureMode !== "grid") return;
  if (gridFilterGames().some((game) => game.id === selectedId)) {
    bigPictureSelectionByFilter[bigPictureFilter] = selectedId;
  }
}

function changeBigPictureFilter(nextFilter) {
  if (!Object.hasOwn(bigPictureSelectionByFilter, nextFilter)) return;
  rememberBigPictureSelection();
  bigPictureFilter = nextFilter;
  bigPictureMode = "grid";
  const remembered = bigPictureSelectionByFilter[nextFilter];
  if (remembered) selectedId = remembered;
  openBigPicture("grid", true);
}

// applyStoredPreferences pulls the host values once the runtime connected. It
// answers true when something changed and a repaint is needed.
function applyStoredPreferences() {
  let changed = false;
  const nextView = readPreference(VIEW_PREFERENCE_KEY, view);
  if (nextView !== view) {
    view = nextView === "grid" ? "grid" : "list";
    changed = true;
  }
  const nextController = readPreference(CONTROLLER_PREFERENCE_KEY, controller);
  if (nextController !== controller) {
    controller = nextController === "playstation" ? "playstation" : "xbox";
    window.PlaynuxTheme.glyphs.setScheme(controller);
    updateHint();
    changed = true;
  }
  const nextTrailers = readPreference(TRAILER_PREFERENCE_KEY, trailersEnabled ? "on" : "off") !== "off";
  if (nextTrailers !== trailersEnabled) {
    trailersEnabled = nextTrailers;
    applyTrailerSetting();
    changed = true;
  }
  return changed;
}

function applyAvatarImage() {
  const avatar = byId("bpAvatar");
  avatar.style.backgroundImage = avatarImage ? `url("${avatarImage}")` : "";
  avatar.classList.toggle("has-image", Boolean(avatarImage));
}

function applyTrailerSetting() {
  bigPictureRoot.classList.toggle("trailer-off", !trailersEnabled);
  if (!trailersEnabled) stopBigPictureTrailer();
}

// Controller hints.
//
// The runtime draws the glyphs for the current scheme; this file only says
// which buttons the footer advertises and which slots hold the shoulder
// symbols. Switching the scheme changes the drawing, never the meaning.
function updateHint() {
  const glyphs = window.PlaynuxTheme.glyphs;
  glyphs.setScheme(controller);
  // Four hints keep the footer on one row. Menu and Options open the same
  // settings panel, so only Options is listed.
  glyphs.render(byId("bpHint"), [
    { button: "view", label: S.views },
    { button: "accept", label: S.select },
    { button: "back", label: S.back },
    { button: "options", label: S.options },
  ]);
  byId("homeShoulderHint").replaceChildren(glyphs.shoulderIcon("left"));
  byId("libraryShoulderHint").replaceChildren(glyphs.shoulderIcon("right"));
  byId("filterLeftShoulderHint").replaceChildren(glyphs.shoulderIcon("left"));
  byId("filterRightShoulderHint").replaceChildren(glyphs.shoulderIcon("right"));
}

// The on-screen keyboard inserts its own hint placeholders; filling the
// document keeps them in sync after the scheme changes.
function updateKeyboardControllerHints() {
  window.PlaynuxTheme.glyphs.fill(document);
}

// Recent shelf, library grid, and selected-game summary for Big Picture.
const recentCards = new Map();
const bigPictureGridCards = new Map();
let bigPictureGridArtworkObserver = null;
let previousShelfSelectionId = "";
let shelfScrollFrame = 0;
let shelfScrollTarget = 0;
let shelfScrollLastFrame = 0;
const ARTWORK_REVEAL_TIMEOUT_MS = 4000;

function animateShelfScroll(target) {
  const max = Math.max(0, recentRow.scrollWidth - recentRow.clientWidth);
  const end = Math.max(0, Math.min(max, target));
  if (document.documentElement.hasAttribute("data-reduced-effects")) {
    cancelAnimationFrame(shelfScrollFrame);
    shelfScrollFrame = 0;
    recentRow.scrollLeft = end;
    return;
  }
  shelfScrollTarget = end;
  if (shelfScrollFrame) return;
  shelfScrollLastFrame = performance.now();
  const tick = (now) => {
    const elapsed = Math.max(1, now - shelfScrollLastFrame);
    shelfScrollLastFrame = now;
    // Keep the selection in motion for a few frames so the carousel reads as
    // a continuous slide instead of snapping to its final scroll position.
    const progress = 1 - Math.exp(-elapsed / 92);
    const remaining = shelfScrollTarget - recentRow.scrollLeft;
    if (Math.abs(remaining) < .7) {
      recentRow.scrollLeft = shelfScrollTarget;
      shelfScrollFrame = 0;
      return;
    }
    recentRow.scrollLeft += remaining * progress;
    shelfScrollFrame = requestAnimationFrame(tick);
  };
  shelfScrollFrame = requestAnimationFrame(tick);
}

function recentGames() {
  return state.recentGames;
}

function gridFilterGames() {
  return state.games;
}

function loadRecentLogo(image, source, name) {
  loadImageArtwork(image, source, "logo", () => {
    if (!image.isConnected) return;
    const fallback = element("div", "recent-logo-text", displayName(name));
    fallback.dataset.logoSource = source;
    image.replaceWith(fallback);
  });
}

function flushPendingRecentLogos(root) {
  root.querySelectorAll(".recent-logo[data-logo-pending]").forEach((image) => {
    if (!image.isConnected) return;
    const source = image.dataset.logoPending;
    const name = image.dataset.logoName || "";
    delete image.dataset.logoPending;
    delete image.dataset.logoName;
    loadRecentLogo(image, source, name);
  });
}

// Shelf cards are reused across renders so selecting a game animates the width
// of the existing card instead of rebuilding the whole row.
function recentCard(game, isSelected) {
  let card = recentCards.get(game.id);
  if (!card) {
    card = element("button", "recent-card");
    card.type = "button";
    card.dataset.gameId = game.id;
    const artFront = element("span", "recent-art recent-art-front");
    const artBack = element("span", "recent-art recent-art-back");
    artFront.setAttribute("aria-hidden", "true");
    artBack.setAttribute("aria-hidden", "true");
    card.append(artFront, artBack);
    card.dataset.artLayer = "front";
    card.addEventListener("click", () => {
      selectGame(game.id);
      openBigPicture("home", true);
    });
    recentCards.set(game.id, card);
  }
  card.title = game.name;
  card.classList.toggle("selected", isSelected);
  card.classList.toggle("has-banner", Boolean(game.background && game.background !== game.cover));
  const art = isSelected ? (game.background || game.cover || "") : (game.cover || game.background || "");
  const role = isSelected ? "banner-hd" : "cover";
  if (card.dataset.art !== art || card.dataset.artRole !== role) {
    const front = card.querySelector(".recent-art-front");
    const back = card.querySelector(".recent-art-back");
    const current = card.dataset.artLayer === "back" ? back : front;
    const incoming = card.dataset.artLayer === "back" ? front : back;
    const safeArt = art ? safeArtworkURL(art) : "";
    card.dataset.art = art;
    card.dataset.artRole = role;
    if (!safeArt) {
      // Invalidate any pending probe as well as clearing the visible layers.
      setBackgroundArtwork(current, "", role);
      setBackgroundArtwork(incoming, "", role);
      current.classList.remove("is-visible");
      incoming.classList.remove("is-visible");
    } else {
      // The visible layer is the old cover thumbnail. Do not stretch it into
      // the selected banner while the Core creates/loads the new size from
      // `safeArt` (the original artwork URL).
      current.classList.remove("is-visible");
      const alreadyLoaded = incoming.dataset.artworkSource === safeArt
        && incoming.dataset.artworkRole === role
        && incoming.dataset.artworkOptimized === "true"
        && incoming.style.backgroundImage
        && incoming.style.backgroundImage !== "none";
      if (!alreadyLoaded) {
        incoming.style.backgroundImage = "none";
        if (incoming.dataset.artworkRole !== role) delete incoming.dataset.artworkSource;
      }
      incoming.dataset.artworkRole = role;
      setBackgroundArtwork(incoming, safeArt, role);
      const isCurrentArtwork = () => card.isConnected
        && card.dataset.art === art
        && card.dataset.artRole === role
        && incoming.dataset.artworkSource === safeArt
        && incoming.dataset.artworkRole === role;
      const reveal = () => {
        if (!isCurrentArtwork()) return;
        requestAnimationFrame(() => {
          if (!isCurrentArtwork()) return;
          incoming.classList.add("is-visible");
          current.classList.remove("is-visible");
          card.dataset.artLayer = card.dataset.artLayer === "back" ? "front" : "back";
        });
      };
      if (alreadyLoaded) reveal();
      else {
        const startedAt = performance.now();
        const poll = (now) => {
          if (!isCurrentArtwork()) return;
          if (incoming.dataset.artworkOptimized === "true"
            && incoming.style.backgroundImage
            && incoming.style.backgroundImage !== "none") reveal();
          else if (now - startedAt < ARTWORK_REVEAL_TIMEOUT_MS) requestAnimationFrame(poll);
        };
        requestAnimationFrame(poll);
      }
    }
  }
  const logo = card.querySelector(".recent-logo");
  const logoText = card.querySelector(".recent-logo-text");
  // Games whose logo is the same file as the backdrop would show it twice.
  const showLogo = isSelected && game.logo && game.logo !== game.background && game.logo !== game.cover;
  if (showLogo) {
    if (logo) {
      if (logo.dataset.source !== game.logo) {
        logo.dataset.source = game.logo;
        loadRecentLogo(logo, game.logo, game.name);
      }
      logoText?.remove();
    } else if (logoText?.dataset.logoSource !== game.logo) {
      logoText?.remove();
      const image = element("img", "recent-logo");
      image.dataset.source = game.logo;
      image.alt = "";
      image.loading = "eager";
      image.decoding = "async";
      image.fetchPriority = "high";
      card.append(image);
      if (card.isConnected) loadRecentLogo(image, game.logo, game.name);
      else {
        image.dataset.logoPending = game.logo;
        image.dataset.logoName = game.name;
      }
    }
  } else if (isSelected && game.logo === (game.background || game.cover)) {
    logo?.remove();
    logoText?.remove();
  } else if (isSelected) {
    logo?.remove();
    if (logoText) logoText.textContent = game.name;
    else card.append(element("div", "recent-logo-text", game.name));
  } else {
    // Keep each card's logo image node warm while it is not selected. The CSS
    // hides it; retaining the node avoids re-requesting the same logo on every
    // selection change in the recent shelf.
    logoText?.remove();
  }
  return card;
}

function renderRecentShelf() {
  const games = recentGames();
  const gameIds = new Set(games.map((game) => game.id));
  for (const [id, card] of recentCards) {
    if (!gameIds.has(id)) {
      card.remove();
      recentCards.delete(id);
    }
  }
  const nodes = games.map((game) => recentCard(game, game.id === selectedId));
  if (nodes.some((node, index) => recentRow.children[index] !== node)) {
    recentRow.replaceChildren(...nodes);
  }
  flushPendingRecentLogos(recentRow);
  const previousIndex = games.findIndex((game) => game.id === previousShelfSelectionId);
  const selectedIndex = games.findIndex((game) => game.id === selectedId);
  const previousId = previousShelfSelectionId;
  const direction = previousShelfSelectionId && selectedIndex >= 0
    ? Math.sign(selectedIndex - previousIndex)
    : 0;
  previousShelfSelectionId = selectedId;
  requestAnimationFrame(() => keepShelfPeek(direction, previousId, previousIndex, selectedIndex));
}

// While the user is moving through games, update only selection and scroll.
// Artwork, text, trailer and plugin detail work is committed after input rests.
function renderBigPictureSelection() {
  const games = recentGames();
  const previousIndex = games.findIndex((game) => game.id === previousShelfSelectionId);
  const selectedIndex = games.findIndex((game) => game.id === selectedId);
  const previousId = previousShelfSelectionId;
  const direction = previousId && selectedIndex >= 0 ? Math.sign(selectedIndex - previousIndex) : 0;
  previousShelfSelectionId = selectedId;
  recentRow.querySelectorAll(".recent-card").forEach((card) => {
    card.classList.toggle("selected", card.dataset.gameId === selectedId);
  });
  bigPictureGrid.querySelectorAll(".bp-grid-card").forEach((card) => {
    card.classList.toggle("selected", card.dataset.gameId === selectedId);
  });
  requestAnimationFrame(() => keepShelfPeek(direction, previousId, previousIndex, selectedIndex));
}

function keepShelfPeek(direction, previousId, previousIndex, selectedIndex) {
  if (!direction && previousId) return;
  const selectedCard = recentRow.querySelector(".recent-card.selected");
  if (!selectedCard) return;
  const row = recentRow.getBoundingClientRect();
  const card = selectedCard.getBoundingClientRect();
  const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const compact = window.innerWidth <= 850;
  const finalWidth = compact
    ? Math.min(window.innerWidth * .5616, Math.max(rem * 12.96, Math.min(window.innerWidth * .4896, rem * 24.48)))
    : Math.min(window.innerWidth * .5184, Math.max(rem * 15.84, Math.min(window.innerWidth * .3096, rem * 40.32)));
  const normalWidth = compact
    ? Math.max(rem * 5.95, Math.min(window.innerWidth * .102, rem * 7.65))
    : Math.max(rem * 6.8, Math.min(window.innerWidth * .0935, rem * 10.2));
  const previousCard = recentCards.get(previousId);
  const previousWidth = previousCard?.getBoundingClientRect().width || finalWidth;
  const previousShift = previousId && previousIndex < selectedIndex ? normalWidth - previousWidth : 0;
  const predictedLeft = card.left + previousShift;
  const targetLeft = row.left + (row.width - finalWidth) / 2;
  animateShelfScroll(recentRow.scrollLeft + predictedLeft - targetLeft);
}

function tabCounts() {
  return {
    all: state.counts.all,
    installed: state.counts.installed,
    favorites: state.counts.favorites,
    other: state.counts.other,
  };
}

function renderGridCards() {
  const games = gridFilterGames();
  bigPictureGridArtworkObserver = "IntersectionObserver" in window
    ? bigPictureGridArtworkObserver || new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        const poster = entry.target;
        if (!poster.isConnected) { observer.unobserve(poster); continue; }
        setBackgroundArtwork(poster, entry.isIntersecting ? poster.dataset.artwork : "", "cover");
      }
    }, { root: bigPictureGrid.parentElement, rootMargin: "300px 0px", threshold: 0.01 })
    : null;
  const ids = new Set(games.map((game) => game.id));
  for (const [id, card] of bigPictureGridCards) {
    if (ids.has(id)) continue;
    const poster = card.querySelector(".poster");
    if (poster) bigPictureGridArtworkObserver?.unobserve(poster);
    card.remove();
    bigPictureGridCards.delete(id);
  }
  const nodes = games.map((game) => {
    let card = bigPictureGridCards.get(game.id);
    if (!card) {
      card = element("button", "bp-grid-card");
      card.type = "button";
      card.dataset.gameId = game.id;
      const poster = element("div", "poster");
      card.append(poster);
      card.addEventListener("click", () => selectGame(card.dataset.gameId));
      bigPictureGridCards.set(game.id, card);
    }
    card.classList.toggle("is-installed", Boolean(game.installed));
    card.classList.toggle("is-uninstalled", !game.installed);
    card.classList.toggle("selected", game.id === selectedId);
    card.title = game.name;
    const poster = card.querySelector(".poster");
    const artwork = game.cover || game.background || "";
    if (poster.dataset.artwork !== artwork) {
      poster.dataset.artwork = artwork;
      if (artwork) {
        poster.classList.remove("poster-fallback");
        poster.textContent = "";
        if (bigPictureGridArtworkObserver) bigPictureGridArtworkObserver.observe(poster);
        else setBackgroundArtwork(poster, artwork, "cover");
      } else {
        bigPictureGridArtworkObserver?.unobserve(poster);
        setBackgroundArtwork(poster, "", "cover");
        poster.classList.add("poster-fallback");
        poster.textContent = initials(game.name);
      }
    } else if (!artwork && poster.textContent !== initials(game.name)) {
      poster.textContent = initials(game.name);
    }
    return card;
  });
  const empty = bigPictureGrid.querySelector(":scope > .plugin-note");
  if (!games.length) {
    if (!empty) bigPictureGrid.append(element("p", "plugin-note", S.emptyFilter));
  } else empty?.remove();
  if (nodes.some((node, index) => bigPictureGrid.children[index] !== node)) {
    const focusedID = bigPictureGrid.contains(document.activeElement) ? document.activeElement.dataset.gameId : "";
    bigPictureGrid.replaceChildren(...nodes);
    if (focusedID) bigPictureGrid.querySelector(`[data-game-id="${CSS.escape(focusedID)}"]`)?.focus({ preventScroll: true });
  }
}

function renderBigPictureItems(changed) {
  if (!Array.isArray(changed) || !changed.length) return;
  const updated = new Map(changed.map((game) => [game.id, game]));
  for (const [id, card] of recentCards) {
    const game = updated.get(id);
    if (game) recentCard(game, id === selectedId);
  }
  for (const [id, card] of bigPictureGridCards) {
    const game = updated.get(id);
    if (!game) continue;
    card.classList.toggle("is-installed", Boolean(game.installed));
    card.classList.toggle("is-uninstalled", !game.installed);
    card.classList.toggle("selected", id === selectedId);
    card.title = game.name;
    const poster = card.querySelector(".poster");
    const artwork = game.cover || game.background || "";
    if (poster.dataset.artwork !== artwork) {
      poster.dataset.artwork = artwork;
      if (artwork && bigPictureGridArtworkObserver) {
        bigPictureGridArtworkObserver.unobserve(poster);
        bigPictureGridArtworkObserver.observe(poster);
      } else setBackgroundArtwork(poster, artwork, "cover");
    }
    if (!artwork) {
      poster.classList.add("poster-fallback");
      poster.textContent = initials(game.name);
    }
  }
}

// Single entry point the app state calls for this screen. The settings drawer
// redraws itself from settingsRows() when it opens, so it needs no work here.
function renderBigPicture(selectionOnly = false) {
  if (state.surface !== "big-picture" && !bigPictureRoot.classList.contains("open")) return;
  rememberBigPictureSelection();
  byId("homeTab").classList.toggle("active", bigPictureMode === "home");
  byId("libraryTab").classList.toggle("active", bigPictureMode === "grid" && bigPictureFilter === "all");
  byId("installedTab").classList.toggle("active", bigPictureMode === "grid" && bigPictureFilter === "installed");
  byId("favoritesTab").classList.toggle("active", bigPictureMode === "grid" && bigPictureFilter === "favorites");
  const recent = recentGames();
  const game = selected();
  byId("bpGridTitle").textContent = bigPictureFilter === "installed"
    ? S.installedUpper
    : bigPictureFilter === "favorites" ? S.favoritesUpper : S.allGamesUpper;
  const counts = tabCounts();
  byId("bpAllCount").textContent = String(counts.all);
  byId("bpInstalledCount").textContent = String(counts.installed);
  byId("bpFavoritesCount").textContent = String(counts.favorites);
  byId("bpOtherCount").textContent = String(counts.other);
  document.querySelectorAll("[data-bp-filter]").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.bpFilter === bigPictureFilter);
  });
  renderRecentShelf();

  if (game) {
    setBigPictureArt(game.background || game.cover);
    byId("bpTitle").textContent = displayName(game.name);
    byId("bpSub").textContent = `${S.lastPlayedLine}: ${lastPlayed(game.lastActivity)} · ${hours(game.playtime)}`;
    byId("bpPlayLabel").textContent = primaryLabel(game);
    byId("bpPlay").disabled = primaryDisabled(game);
    byId("bpPlay").classList.toggle("install-action", Boolean(!game.capabilities?.launch && game.capabilities?.install));
    byId("bpPlay").classList.toggle("unavailable-action", Boolean(primaryDisabled(game) && !game.capabilities?.install));
  } else {
    byId("bpTitle").textContent = S.emptyLibrary;
    byId("bpSub").textContent = "";
    byId("bpPlayLabel").textContent = S.unavailable;
    byId("bpPlay").disabled = true;
    byId("bpPlay").classList.remove("install-action");
    byId("bpPlay").classList.add("unavailable-action");
    setBigPictureArt("");
  }
  syncBigPictureTrailer(game);
  if (selectionOnly) {
    bigPictureGrid.querySelectorAll(".bp-grid-card").forEach((card) => {
      card.classList.toggle("selected", card.dataset.gameId === selectedId);
    });
  } else {
    renderGridCards();
  }

  // Keep the selected card visible in the current view.
  if (bigPictureMode === "grid" && recent.length) {
    requestAnimationFrame(() => bigPictureGrid.querySelector(".bp-grid-card.selected")?.scrollIntoView({
      block: "center",
      inline: "nearest",
      behavior: document.documentElement.hasAttribute("data-reduced-effects") ? "auto" : "smooth",
    }));
  }
}

// Labels owned by Big Picture: tabs and grid filters. The settings drawer is
// built by the shared runtime from state.js, so it needs no labels here.
function localizeBigPicture() {
  byId("bpSearch").placeholder = S.search;
  byId("homeTabLabel").textContent = S.recent;
  byId("libraryTabLabel").textContent = S.libraryTab;
  byId("installedTabLabel").textContent = S.installed;
  byId("favoritesTabLabel").textContent = S.favorites;
  byId("bpAll").firstChild.textContent = `${S.allGamesUpper} `;
  byId("bpInstalled").firstChild.textContent = `${S.installedUpper} `;
  byId("bpFavorites").firstChild.textContent = `${S.favoritesUpper} `;
  byId("bpOther").firstChild.textContent = `${S.otherUpper} `;
  byId("bpGridTitle").textContent = S.allGamesUpper;

  byId("bpSettingsBtn").title = S.settingsNav;
  byId("bpNotifications").title = S.topDot;
  byId("bpSearchBtn").title = S.search;
  byId("bpSearchBtn").setAttribute("aria-label", S.search);
  byId("bpAvatar").setAttribute("aria-label", S.profileLabel);
}

// Big Picture tabs, actions, avatar, search, and the on-screen keyboard.
//
// The drawer and the keyboard come from the shared runtime. This file keeps the
// Steam-like behaviour: the tabs, the search overlay, the caret, and the avatar
// picker.
byId("homeTab").addEventListener("click", () => openBigPicture("home", true));
byId("libraryTab").addEventListener("click", () => {
  changeBigPictureFilter("all");
});
byId("installedTab").addEventListener("click", () => {
  changeBigPictureFilter("installed");
});
byId("favoritesTab").addEventListener("click", () => {
  changeBigPictureFilter("favorites");
});
byId("bpPlay").addEventListener("click", primaryAction);

byId("bpSettingsBtn").addEventListener("click", () => {
  if (settingsIsOpen()) closeSettings();
  else openSettings();
});
byId("bpNotifications").addEventListener("click", () => sendToHost("action", { action: "notifications" }));

byId("bpAvatar").addEventListener("click", () => byId("bpAvatarFile").click());
byId("bpAvatarFile").addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file || !file.type.startsWith("image/")) return;
  try {
    const bitmap = await createImageBitmap(file);
    const size = 256;
    const scale = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    avatarImage = canvas.toDataURL("image/jpeg", .84);
    writeSessionValue(AVATAR_PREFERENCE_KEY, avatarImage);
    applyAvatarImage();
  } catch {
    // Keep the current avatar when the selected file cannot be decoded.
  } finally {
    event.target.value = "";
  }
});
applyAvatarImage();

document.querySelectorAll("[data-bp-filter]").forEach((tab) => {
  tab.addEventListener("click", () => {
    changeBigPictureFilter(tab.dataset.bpFilter || "all");
  });
});

const searchCaretCanvas = document.createElement("canvas");
function updateSearchCaret() {
  const input = byId("bpSearch");
  const caret = byId("bpSearchCaret");
  const style = getComputedStyle(input);
  const context = searchCaretCanvas.getContext("2d");
  context.font = style.font;
  const before = input.value.slice(0, input.selectionStart ?? input.value.length);
  const x = input.offsetLeft + Number.parseFloat(style.paddingLeft || "0")
    + context.measureText(before).width - input.scrollLeft;
  caret.style.left = `${Math.max(input.offsetLeft + 2, Math.min(input.offsetLeft + input.clientWidth - 5, x))}px`;
  caret.style.top = `${input.offsetTop + (input.offsetHeight - caret.offsetHeight) / 2}px`;
}

// Picking starts on Enter: the overlay keeps its query and results, and the
// pad walks the result cards instead of the field.
let bpSearchPicking = false;

// Closing the search ends it: the library must not stay filtered by a query
// the overlay no longer shows.
function closeBigPictureSearch(returnFocus = true) {
  bpSearchPicking = false;
  byId("bpSearchOverlay").hidden = true;
  if (bigPictureQuery) {
    bigPictureQuery = "";
    byId("bpSearch").value = "";
    updateSearchCaret();
    refreshGames();
  }
  syncBigPictureTrailer(selected());
  if (returnFocus) byId("bpSearchBtn").focus({ preventScroll: true });
}

// Enter only ends typing: the on-screen keyboard folds away, the overlay keeps
// its query and results, and the pad moves onto the result cards so a game can
// be picked. Closing stays an explicit gesture (B, Escape, the close key, or a
// click outside the panel).
function submitBigPictureSearch() {
  keyboard.hide();
  // An empty result has no card to walk: the field keeps the focus so the next
  // key can still type or reopen the keys.
  bpSearchPicking = gridFilterGames().length > 0;
  if (bpSearchPicking) focusSelectedGridCard();
  else byId("bpSearch").focus({ preventScroll: true });
  updateSearchCaret();
}

function refreshBigPictureSearchResults(value) {
  bigPictureQuery = value;
  bpSearchPicking = false;
  if (bigPictureMode !== "grid") {
    bigPictureMode = "grid";
    bigPictureFilter = "all";
    openBigPicture("grid", true);
  }
  updateSearchCaret();
  scheduleGamesRefresh();
  window.setTimeout(() => {
    bpSearchPicking = gridFilterGames().length > 0;
    updateSearchCaret();
  }, 180);
}

// The runtime fills the key rows and keeps shift/caps, the caret keys, and the
// pad hints. The theme only reacts to what the user produced.
const keyboard = window.PlaynuxTheme.keyboard.createKeyboard({
  root: byId("bpKeyboard"),
  input: byId("bpSearch"),
  toggle: byId("bpKeyboardToggle"),
  classes: {
    row: "bp-key-row",
    key: "bp-key",
    label: "bp-key-label",
    symbol: "bp-key-symbol",
    hint: "bp-key-hint",
    hintAlt: "bp-key-controller-exit",
  },
  onChange(value) {
    refreshBigPictureSearchResults(value);
  },
  onSubmit: submitBigPictureSearch,
});

byId("bpSearchBtn").addEventListener("click", (event) => {
  stopBigPictureTrailer();
  changeBigPictureFilter("all");
  byId("bpSearchOverlay").hidden = false;
  keyboard.show();
  if (event.isTrusted) byId("bpSearch").focus({ preventScroll: true });
  requestAnimationFrame(updateSearchCaret);
});
byId("bpKeyboardToggle").addEventListener("click", () => keyboard.show());
byId("bpSearch").addEventListener("input", (event) => {
  refreshBigPictureSearchResults(event.target.value);
});
byId("bpSearch").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    submitBigPictureSearch();
  } else if (event.key === "Escape") {
    event.preventDefault();
    closeBigPictureSearch();
  }
});
byId("bpSearch").addEventListener("keyup", updateSearchCaret);
byId("bpSearch").addEventListener("click", updateSearchCaret);
byId("bpSearch").addEventListener("select", updateSearchCaret);
byId("bpSearchOverlay").addEventListener("click", (event) => {
  if (event.target === byId("bpSearchOverlay")) closeBigPictureSearch();
});

updateKeyboardControllerHints();

// Big Picture scrolling, controller, and keyboard navigation.
//
// The shared runtime turns the pad and the keyboard into one action stream, so
// this file only decides where focus goes: top bar, recent shelf, grid, search
// overlay, or the settings drawer.
const bigPictureNav = window.PlaynuxTheme.nav;

function isBigPictureOpen() {
  return bigPictureRoot.classList.contains("open") || state.surface === "big-picture";
}

function topBarControls() {
  const actions = [...bigPictureRoot.querySelectorAll(".bp-top .bp-top-action, .bp-top .bp-avatar")];
  const tabs = [...bigPictureRoot.querySelectorAll(".bp-top .bp-tab")];
  return actions.concat(tabs);
}

function stepTopBar(direction) {
  bigPictureNav.moveFocus(topBarControls(), direction === "left" ? -1 : 1, { wrap: true });
}

function focusTopBarEntry() {
  bigPictureNav.focusFirst(topBarControls());
}

function focusSelectedGridCard() {
  const card = bigPictureGrid.querySelector(".bp-grid-card.selected");
  card?.focus({ preventScroll: true });
  bigPictureNav.reveal(card, "center");
}

function gridSelectionIsFirstRow() {
  const list = gridFilterGames();
  const index = list.findIndex((game) => game.id === selectedId);
  return bigPictureNav.isFirstRow(index, bigPictureNav.gridColumns(bigPictureGrid));
}

function stepGrid(direction) {
  const list = gridFilterGames();
  const index = list.findIndex((game) => game.id === selectedId);
  if (index < 0) return;
  const columns = bigPictureNav.gridColumns(bigPictureGrid);
  let next = bigPictureNextIndex(index, list.length, columns, direction);
  // If the selected card is on the last loaded row, fetch the next page before
  // moving down so controller navigation never stops at the page boundary.
  if (next < 0 && direction === "down" && index + columns >= list.length && list.length < state.total) {
    void loadNextGridPage().then((loaded) => {
      if (!loaded) return;
      const expanded = gridFilterGames();
      const target = Math.min(index + columns, expanded.length - 1);
      if (target <= index) return;
      selectGame(expanded[target].id);
      requestAnimationFrame(() => {
        const card = bigPictureGrid.querySelector(".bp-grid-card.selected");
        card?.focus({ preventScroll: true });
        bigPictureNav.reveal(card, "center");
      });
    });
    return;
  }
  if (next < 0 || next === index) return;
  selectGame(list[next].id);
  requestAnimationFrame(() => {
    const card = bigPictureGrid.querySelector(".bp-grid-card.selected");
    card?.focus({ preventScroll: true });
    bigPictureNav.reveal(card, "center");
  });
}

function stepRecent(delta) {
  selectInList(recentGames(), delta);
  requestAnimationFrame(() => bigPictureHome.querySelector(".recent-card.selected")?.focus({ preventScroll: true }));
}

function selectInList(list, delta) {
  if (!list.length) return;
  const index = Math.max(0, list.findIndex((game) => game.id === selectedId));
  selectGame(list[(index + delta + list.length) % list.length].id);
}

function focusBelowTopBar() {
  if (bigPictureMode === "grid") focusSelectedGridCard();
  else bigPictureHome.querySelector(".recent-card.selected")?.focus({ preventScroll: true });
}

function moveSearchCaret(step) {
  const input = byId("bpSearch");
  const current = input.selectionStart ?? input.value.length;
  const position = Math.max(0, Math.min(input.value.length, current + step));
  input.setSelectionRange(position, position);
  updateSearchCaret();
}

function searchOverlayIsOpen() {
  return !byId("bpSearchOverlay").hidden;
}

// Picking finishes the search on the chosen game: the query must not outlive
// the overlay, and the game page is what the user asked for.
function pickBigPictureSearchResult() {
  if (!bpSearchPicking) return;
  bpSearchPicking = false;
  closeBigPictureSearch(false);
  openBigPicture("home", true, true);
}

// Search overlay focus: the field keeps the caret moves, the keyboard owns its
// own walk, picking runs the grid, and B steps out of them one level at a time.
function handleSearchAction(action) {
  const active = document.activeElement;
  const input = byId("bpSearch");
  const toggle = byId("bpKeyboardToggle");
  // Enter hid the keys and put the pad on the results: walk them like the grid
  // and choose one, while the overlay keeps its query on screen.
  if (bpSearchPicking && active instanceof HTMLElement && active.closest(".bp-grid-card")) {
    if (action === "left" || action === "right" || action === "up" || action === "down") {
      stepGrid(action);
      return;
    }
    if (action === "accept") {
      pickBigPictureSearchResult();
      return;
    }
    if (action === "back" || action === "cancel") {
      bpSearchPicking = false;
      input.focus({ preventScroll: true });
      updateSearchCaret();
      return;
    }
  }
  const inKeys = keyboard.visible() && active instanceof HTMLElement && active !== input && active !== toggle;

  if (inKeys && keyboard.handleAction(action)) return;

  if (action === "back" || action === "cancel") {
    if (keyboard.visible()) keyboard.hide();
    else closeBigPictureSearch();
    return;
  }
  if (action === "accept") {
    if (active === input) {
      if (keyboard.visible()) keyboard.focusFirst();
      else keyboard.show();
      return;
    }
    active?.click();
    return;
  }
  if (active === input) {
    if (action === "left" || action === "right") moveSearchCaret(action === "left" ? -1 : 1);
    else if (action === "down") {
      if (keyboard.visible()) keyboard.focusFirst();
      else toggle.focus({ preventScroll: true });
    }
    return;
  }
  if (active === toggle) {
    if (action === "up") input.focus({ preventScroll: true });
    else if (action === "down") keyboard.focusFirst();
  }
}

function stepTabs(direction) {
  const tabs = ["home", "all", "installed", "favorites"];
  const current = bigPictureMode === "home" ? 0 : Math.max(1, tabs.indexOf(bigPictureFilter));
  const next = tabs[(current + direction + tabs.length) % tabs.length];
  if (next === "home") openBigPicture("home", true);
  else changeBigPictureFilter(next);
}

function handleNavigation(action) {
  const onTopBar = document.activeElement instanceof HTMLElement
    && Boolean(document.activeElement.closest(".bp-top"));

  if (onTopBar) {
    if (action === "left") stepTopBar("left");
    else if (action === "right") stepTopBar("right");
    else if (action === "down") focusBelowTopBar();
    else if (action === "accept") document.activeElement.click();
    return;
  }

  if (bigPictureMode === "grid") {
    if (action === "accept") openBigPicture("home", true, true);
    else if (action === "up" && gridSelectionIsFirstRow()) focusTopBarEntry();
    else if (action === "left" || action === "right" || action === "up" || action === "down") stepGrid(action);
    return;
  }

  if (action === "left") stepRecent(-1);
  else if (action === "right") stepRecent(1);
  else if (action === "up") focusTopBarEntry();
  else if (action === "down") byId("bpPlay").focus({ preventScroll: true });
  else if (action === "accept") {
    if (document.activeElement?.matches(".bp-tab")) document.activeElement.click();
    else byId("bpPlay").click();
  }
}

function handleLibraryAction(action) {
  if (action === "left" || action === "up") stepLibrary(-1);
  else if (action === "right" || action === "down") stepLibrary(1);
}

// The library keeps its simple list walk; Big Picture has its own layout.
function stepLibrary(delta) {
  const list = gridFilterGames();
  if (!list.length) return;
  const current = Math.max(0, list.findIndex((game) => game.id === selectedId));
  selectGame(list[(current + delta + list.length) % list.length].id);
}

function handleAction(action) {
  if (!isBigPictureOpen()) {
    handleLibraryAction(action);
    return;
  }
  // Escape leaves the innermost layer first: the drawer and the search overlay
  // consume it, and only then does it leave Big Picture.
  if (settingsIsOpen()) {
    settingsPanel.handleAction(action);
    return;
  }
  if (searchOverlayIsOpen()) {
    handleSearchAction(action);
    return;
  }
  if (action === "menu" || action === "options") {
    openSettings();
    return;
  }
  if (action === "cancel") {
    if (state.surface === "big-picture") sendToHost("action", { action: "exitBigPicture" });
    return;
  }
  if (action === "back") {
    sendToHost("action", { action: "closeNotifications" });
    if (bigPictureMode === "grid") openBigPicture("home", true);
    return;
  }
  if (action === "view") {
    toggleBigPictureView();
    return;
  }
  if (action === "leftShoulder") {
    stepTabs(-1);
    return;
  }
  if (action === "rightShoulder") {
    stepTabs(1);
    return;
  }
  handleNavigation(action);
}

window.PlaynuxTheme.input.createInput({
  isActive: () => true,
  onAction: handleAction,
  // Only directions repeat, and they walk the same path as a fresh press.
  onRepeat: handleAction,
});

// Shared shell controls: brand menu, navigation, view switch, and Big Picture.
const brandMenuButton = byId("brandMenuBtn");
const brandDropdown = byId("brandDropdown");

if (brandMenuButton && brandDropdown) {
  brandMenuButton.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = brandDropdown.hidden;
    brandDropdown.hidden = !willOpen;
    brandMenuButton.setAttribute("aria-expanded", String(willOpen));
  });
  document.addEventListener("click", () => {
    brandDropdown.hidden = true;
    brandMenuButton.setAttribute("aria-expanded", "false");
  });
  byId("menuAddGame")?.addEventListener("click", () => sendToHost("action", { action: "addGame" }));
  byId("menuStore")?.addEventListener("click", () => sendToHost("action", { action: "store" }));
  byId("menuPlugins")?.addEventListener("click", () => sendToHost("action", { action: "installed" }));
  byId("menuSettings")?.addEventListener("click", () => sendToHost("action", { action: "settings" }));
  byId("menuBigPicture")?.addEventListener("click", () => sendToHost("action", { action: "enterBigPicture" }));
}

byId("bpBtn").addEventListener("click", () => sendToHost("action", { action: "enterBigPicture" }));
byId("navStore").addEventListener("click", () => sendToHost("action", { action: "store" }));
byId("navInstalled").addEventListener("click", () => sendToHost("action", { action: "installed" }));
byId("navSettings").addEventListener("click", () => sendToHost("action", { action: "settings" }));
byId("navNotifications").addEventListener("click", () => sendToHost("action", { action: "notifications" }));

// Public theme bridge: the runtime connection and the page bootstrap.
//
// The runtime validates the channel, publishes state, and keeps preferences.
// Library data is queried from Core through getGames().
theme = window.PlaynuxTheme.bridge.connect({
  // The Library shell includes its own Settings and Notifications controls.
  ownsLibraryControls: true,
  // Big Picture provides its own Settings and Exit actions in the drawer.
  ownsBigPictureControls: true,
  onState(data) {
    if (applyLanguage()) localize();
    applyState(data);
  },
  onGamesUpdated(games) {
    applyGamesUpdated(games);
  },
  onLibraryChanged() {
    refreshGames();
    refreshOtherCount();
  },
  onActionResult(result) {
    if (result.action !== "favorite") return;
    favoritePending = false;
    if (!result.ok) notice(result.error || S.favoriteError);
    renderList();
    if (result.ok) refreshGames();
  },
  onPreferences() {
    applyStoredPreferences();
  },
});

window.PlaynuxTheme.glyphs.setScheme(controller);
localize();
applyTrailerSetting();
startClock();
render();
theme.ready();
