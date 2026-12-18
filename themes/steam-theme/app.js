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

// Library filtering and sorting shared by List, Grid, and Big Picture.
//
// The rules (favorites, recent, installed, non-Steam) live in the shared
// runtime; this file only binds them to the current library snapshot.
const { matchesFilter: filterMatches, sortGames, filterGames: filterSnapshot } = window.PlaynuxTheme.data;

const matchesFilter = (game, filterName) => filterName === "other"
  ? !/steam/i.test(game.source || "")
  : filterMatches(game, filterName);

function sortedGames(games, sortMode) {
  return sortGames(games, sortMode, locale);
}

function filterGames(filterName, searchTerm) {
  return filterSnapshot(state.games, { filter: filterName, query: searchTerm, locale });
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
let backgroundArtworkRequestID = 0;
let railArtworkObserver = null;
let backgroundArtworkObserver = null;
const pendingBackgroundArtwork = new WeakMap();

function railGamesList() {
  const filtered = state.games.filter((game) => {
    if (filter !== "all" && !matchesFilter(game, filter)) return false;
    if (readyOnly && !game.installed) return false;
    return !query.trim() || String(game.name).toLowerCase().includes(query.trim().toLowerCase());
  });
  return sortedGames(filtered, railSort);
}

function thumbnailURL(sourceUrl, role, elementNode) {
  return artworkThumbnailURL(sourceUrl, role, elementNode);
}

function loadImageArtwork(image, sourceUrl, role, onFailure) {
  loadArtwork(image, sourceUrl, role, onFailure);
}

function setBackgroundArtwork(node, sourceUrl, role) {
  const source = safeArtworkURL(sourceUrl);
  if (node.dataset.artworkSource === source
    && (node.dataset.thumbnailPending === "true"
      || (node.style.backgroundImage && node.dataset.artworkOptimized !== "false"))) return;
  node.dataset.artworkSource = source;
  node.dataset.artworkOptimized = "false";
  const requestID = String(++backgroundArtworkRequestID);
  node.dataset.artworkRequest = requestID;
  delete node.dataset.thumbnailPending;
  if (!source) {
    pendingBackgroundArtwork.delete(node);
    backgroundArtworkObserver?.unobserve(node);
    setArtwork(node, "");
    return;
  }
  const thumbnail = thumbnailURL(source, role, node);
  node.dataset.artworkURL = thumbnail;
  if (thumbnail === source) {
    setArtwork(node, "");
    pendingBackgroundArtwork.set(node, { source, role });
    observeBackgroundArtwork(node);
    return;
  }
  pendingBackgroundArtwork.set(node, { source, role });
  observeBackgroundArtwork(node);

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

function observeBackgroundArtwork(node) {
  backgroundArtworkObserver ??= new ResizeObserver((entries) => {
    for (const entry of entries) {
      const target = entry.target;
      const pending = pendingBackgroundArtwork.get(target);
      if (!pending) continue;
      if (!target.isConnected) {
        pendingBackgroundArtwork.delete(target);
        backgroundArtworkObserver?.unobserve(target);
        continue;
      }
      const desired = thumbnailURL(pending.source, pending.role, target);
      if (desired === target.dataset.artworkURL) continue;
      target.dataset.artworkOptimized = "false";
      delete target.dataset.thumbnailPending;
      setBackgroundArtwork(target, pending.source, pending.role);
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
    loadImageArtwork(image, game.logo, "logo", () => {
      if (image.isConnected) image.replaceWith(element("div", "logo-text", displayName(game.name).toUpperCase()));
    });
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
  byId("topStatus").textContent = S.gamesCount.replace("{0}", number(state.games.length, 0));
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
  railGames.replaceChildren(...nodes);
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
    setBackgroundArtwork(hero, "", "banner");
    byId("heroLogo").replaceChildren();
    updateHeroTint(null, "");
    return;
  }
  if (!game) {
    hero.style.backgroundImage = "none";
    updateHeroTint(null, "");
    byId("heroLogo").replaceChildren(element("div", "logo-text", "PLAYNUX"));
    return;
  }
  const art = game.background || game.cover;
  setBackgroundArtwork(hero, art, "banner");
  updateHeroTint(game, art);
  byId("heroLogo").replaceChildren(logoNode(game));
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
  const games = sortedGames(filterGames(filter, query), sort);
  byId("gridTitle").textContent = S.allGames;
  byId("gridCount").textContent = `(${games.length}/${state.games.length})`;
  grid.querySelectorAll(".tile, .grid-empty").forEach((tile) => {
    const image = tile.querySelector(".poster-image");
    if (image) {
      gridArtworkObserver?.unobserve(image);
      loadImageArtwork(image, "", "cover");
    }
    tile.remove();
  });
  if (!games.length) {
    const empty = element("p", "plugin-note grid-empty", S.emptyFilter);
    empty.style.gridColumn = "1/-1";
    grid.append(empty);
    return;
  }
  for (const game of games) {
    const tile = element("button", `tile${game.id === selectedId ? " selected" : ""}`);
    tile.type = "button";
    tile.dataset.gameId = game.id;
    tile.title = game.name;
    const poster = element("div", "poster");
    if (game.cover || game.background) {
      const image = element("img", "poster-image");
      image.alt = "";
      image.loading = "eager";
      image.decoding = "async";
      image.draggable = false;
      poster.append(image);
      observeGridArtwork(image, game.cover || game.background);
    } else {
      poster.classList.add("poster-fallback");
      poster.textContent = initials(game.name);
    }
    const footer = element("div", "tile-footer");
    // Delivery correction: the normal Grid footer shows only the playtime.
    footer.append(element("div", "tilemeta", hours(game.playtime)));
    tile.append(poster, footer);
    tile.addEventListener("click", () => {
      selectGame(game.id);
      setView("list");
    });
    grid.append(tile);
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
  renderRail();
  renderGrid();
});

byId("search").addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  query = "";
  byId("search").value = "";
  renderRail();
  renderGrid();
  byId("search").blur();
});

byId("railHomeBtn")?.addEventListener("click", () => {
  filter = "all";
  readyOnly = false;
  query = "";
  setView("grid");
});

byId("railGridBtn")?.addEventListener("click", () => setView("grid"));

byId("railFilterSelect")?.addEventListener("change", (event) => {
  filter = event.target.value || "all";
  const firstMatch = railGamesList()[0];
  if (firstMatch && !railGamesList().some((game) => game.id === selectedId)) {
    selectGame(firstMatch.id);
  }
  render();
});

byId("railReadyBtn")?.addEventListener("click", () => {
  readyOnly = !readyOnly;
  const matches = railGamesList();
  if (matches.length && !matches.some((game) => game.id === selectedId)) {
    selectGame(matches[0].id);
  }
  render();
});

byId("railSortBtn")?.addEventListener("click", () => {
  railSort = railSort === "name" ? "last" : "name";
  renderRail();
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
  renderGrid();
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
    setBackgroundArtwork(base, "", "banner");
    layer.style.backgroundImage = "none";
    layer.dataset.artworkSource = "";
    return;
  }
  if (!bigPictureRoot.classList.contains("open")) {
    setBackgroundArtwork(base, next, "banner");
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
    base.style.opacity = "";
    void base.offsetWidth;
    base.style.transition = "";
  }
  base.style.opacity = "";
  layer.style.transition = "none";
  layer.classList.remove("show");
  setBackgroundArtwork(layer, "", "banner");
  void layer.offsetWidth;
  layer.style.transition = "";
}

async function decodedBackdropURL(source) {
  const safe = safeArtworkURL(source);
  const candidates = [...new Set([thumbnailURL(safe, "banner"), safe].filter(Boolean))];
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
  const url = await decodedBackdropURL(next);
  if (sequence !== backdropSequence || next !== backdropSource) return;
  if (!url || !bigPictureRoot.classList.contains("open")) {
    setBackgroundArtwork(base, next, "banner");
    return;
  }
  if (document.documentElement.hasAttribute("data-reduced-motion")) {
    setArtwork(base, url);
    base.dataset.artworkSource = next;
    return;
  }
  setArtwork(layer, url);
  layer.dataset.artworkSource = next;
  requestAnimationFrame(() => {
    if (sequence !== backdropSequence || next !== backdropSource) return;
    base.style.opacity = "0";
    layer.classList.add("show");
    backdropTimer = window.setTimeout(() => {
      if (sequence !== backdropSequence || next !== backdropSource) return;
      base.style.transition = "none";
      base.style.backgroundImage = layer.style.backgroundImage;
      base.dataset.artworkSource = next;
      base.style.opacity = "";
      void base.offsetWidth;
      base.style.transition = "";
      layer.style.transition = "none";
      layer.classList.remove("show");
      void layer.offsetWidth;
      layer.style.transition = "";
      layer.style.backgroundImage = "none";
      layer.dataset.artworkSource = "";
    }, 220);
  });
}

function openBigPicture(mode, reset) {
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
}

function closeBigPicture() {
  stopBigPictureTrailer();
  ++backdropSequence;
  window.clearTimeout(backdropLoadTimer);
  window.clearTimeout(backdropTimer);
  backdropSource = "";
  settleBigPictureBackdrop();
  bigPictureRoot.classList.remove("open");
  setBackgroundArtwork(byId("bpbg"), "", "banner");
  setBackgroundArtwork(byId("bpbgNext"), "", "banner");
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
  const games = gridFilterGames();
  const current = games.find((game) => game.id === selectedId);
  const remembered = games.find((game) => game.id === bigPictureSelectionByFilter[nextFilter]);
  let target = current || remembered;
  if (!target && games.length) {
    const all = sortedGames(state.games, "name");
    const positions = new Map(all.map((game, index) => [game.id, index]));
    const currentIndex = all.findIndex((game) => game.id === selectedId);
    target = games.reduce((closest, game) => {
      if (!closest) return game;
      const gameIndex = positions.get(game.id) ?? 0;
      const closestIndex = positions.get(closest.id) ?? 0;
      return Math.abs(gameIndex - currentIndex) < Math.abs(closestIndex - currentIndex) ? game : closest;
    }, null);
  }
  if (target) {
    bigPictureSelectionByFilter[nextFilter] = target.id;
    if (target.id !== selectedId) selectGame(target.id);
  }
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
let bigPictureGridArtworkObserver = null;
let previousShelfSelectionId = "";
let shelfScrollFrame = 0;
let shelfScrollTarget = 0;
let shelfScrollLastFrame = 0;

function animateShelfScroll(target) {
  const max = Math.max(0, recentRow.scrollWidth - recentRow.clientWidth);
  const end = Math.max(0, Math.min(max, target));
  if (document.documentElement.hasAttribute("data-reduced-motion")) {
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
    const progress = 1 - Math.exp(-elapsed / 60);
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
  const played = state.games.filter((game) => Boolean(game.lastActivity) || playCount(game) > 0 || game.playtime > 0);
  return sortedGames(played, "last").slice(0, 10);
}

function gridFilterGames() {
  return sortedGames(filterGames(bigPictureFilter, bigPictureQuery), "name");
}

// Shelf cards are reused across renders so selecting a game animates the width
// of the existing card instead of rebuilding the whole row.
function recentCard(game, isSelected) {
  let card = recentCards.get(game.id);
  if (!card) {
    card = element("button", "recent-card");
    card.type = "button";
    card.dataset.gameId = game.id;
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
  if (card.dataset.art !== art) {
    card.dataset.art = art;
    if (art) setBackgroundArtwork(card, art, isSelected ? "banner" : "cover");
    else card.style.backgroundImage = "none";
  }
  const logo = card.querySelector(".recent-logo");
  const logoText = card.querySelector(".recent-logo-text");
  // Games whose logo is the same file as the backdrop would show it twice.
  const showLogo = isSelected && game.logo && game.logo !== game.background && game.logo !== game.cover;
  if (showLogo) {
    if (logo) {
      if (logo.dataset.source !== game.logo) {
        logo.dataset.source = game.logo;
        loadImageArtwork(logo, game.logo, "logo", () => {
          if (logo.isConnected) logo.replaceWith(element("div", "recent-logo-text", displayName(game.name)));
        });
      }
    } else {
      const image = element("img", "recent-logo");
      image.dataset.source = game.logo;
      image.alt = "";
      image.loading = "eager";
      image.decoding = "async";
      image.fetchPriority = "high";
      loadImageArtwork(image, game.logo, "logo", () => {
        if (image.isConnected) image.replaceWith(element("div", "recent-logo-text", displayName(game.name)));
      });
      card.append(image);
    }
    logoText?.remove();
  } else if (isSelected && game.logo === (game.background || game.cover)) {
    logo?.remove();
    logoText?.remove();
  } else if (isSelected) {
    logo?.remove();
    if (logoText) logoText.textContent = game.name;
    else card.append(element("div", "recent-logo-text", game.name));
  } else {
    logo?.remove();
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
    all: state.games.length,
    installed: state.games.filter((game) => game.installed).length,
    favorites: state.games.filter((game) => game.favorite).length,
    other: state.games.filter((game) => matchesFilter(game, "other")).length,
  };
}

function renderGridCards() {
  const games = gridFilterGames();
  bigPictureGridArtworkObserver?.disconnect();
  bigPictureGrid.querySelectorAll(".poster").forEach(poster => setBackgroundArtwork(poster, "", "cover"));
  bigPictureGridArtworkObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        const poster = entry.target;
        if (!poster.isConnected) { observer.unobserve(poster); continue; }
        setBackgroundArtwork(poster, entry.isIntersecting ? poster.dataset.artwork : "", "cover");
      }
    }, { root: bigPictureGrid.parentElement, rootMargin: "300px 0px", threshold: 0.01 })
    : null;
  bigPictureGrid.replaceChildren(...games.map((game) => {
    const card = element("button", `bp-grid-card ${game.installed ? "is-installed" : "is-uninstalled"}${game.id === selectedId ? " selected" : ""}`);
    card.type = "button";
    card.dataset.gameId = game.id;
    card.title = game.name;
    const poster = element("div", "poster");
    if (game.cover || game.background) {
      poster.dataset.artwork = game.cover || game.background;
      if (bigPictureGridArtworkObserver) bigPictureGridArtworkObserver.observe(poster);
      else setBackgroundArtwork(poster, poster.dataset.artwork, "cover");
    }
    else {
      poster.classList.add("poster-fallback");
      poster.textContent = initials(game.name);
    }
    card.append(poster);
    card.addEventListener("click", () => selectGame(game.id));
    return card;
  }));
  if (!games.length) bigPictureGrid.append(element("p", "plugin-note", S.emptyFilter));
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
      behavior: document.documentElement.hasAttribute("data-reduced-motion") ? "auto" : "smooth",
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
    renderBigPicture();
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
  if (bigPictureMode !== "grid") changeBigPictureFilter("all");
  const results = gridFilterGames();
  if (results.length && !results.some((game) => game.id === selectedId)) selectGame(results[0].id);
  // The cards are rebuilt on every keystroke: selecting a result only redraws
  // the selection, which left the previous list on screen.
  renderGridCards();
  updateSearchCaret();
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
  const next = bigPictureNav.stepGrid(index, list.length, bigPictureNav.gridColumns(bigPictureGrid), direction);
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
  openBigPicture("home", true);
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
    if (action === "accept") openBigPicture("home", true);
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
  const list = filterGames(filter, query);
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
// The runtime validates the channel, publishes the library snapshot, and keeps
// the stored preferences. Everything below is this theme reacting to it.
theme = window.PlaynuxTheme.bridge.connect({
  // Big Picture provides its own Settings and Exit actions in the drawer.
  ownsBigPictureControls: true,
  onState(data) {
    if (applyLanguage()) localize();
    applyState(data);
  },
  onActionResult(result) {
    if (result.action !== "favorite") return;
    favoritePending = false;
    if (!result.ok) notice(result.error || S.favoriteError);
    renderList();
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
