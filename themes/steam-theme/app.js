// Interface language and strings.
//
// The public bridge does not send the user's language, so the theme follows the
// browser language. Every visible sentence lives here; screens call `S` and
// never hard-code a label.
const interfaceLanguage = (navigator.language || "en").toLowerCase().startsWith("pt") ? "pt" : "en";
const locale = interfaceLanguage === "pt" ? "pt-BR" : "en";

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
    retry: "Try again",
    noScores: "No scores for this game.",
    recentGames: "Recent games",
    settingsTitle: "Theme controls",
    settingsDescription: "Choose the symbols shown in the navigation hints.",
    systemSettings: "Playnux settings",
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
    retry: "Tentar novamente",
    noScores: "Sem pontuações para este jogo.",
    recentGames: "Jogos recentes",
    settingsTitle: "Controles do tema",
    settingsDescription: "Escolha os símbolos exibidos nas dicas de navegação.",
    systemSettings: "Configurações do Playnux",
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

const S = strings[interfaceLanguage];

// Small DOM helpers shared by both screens.
const byId = (id) => document.getElementById(id);

function element(tagName, className, textContent) {
  const node = document.createElement(tagName);
  if (className) node.className = className;
  if (textContent !== undefined) node.textContent = textContent;
  return node;
}

// Artwork URLs come from the host. Quotes and newlines would break the CSS
// `url()` value, so they are removed before the value reaches the stylesheet.
function safeArtworkURL(value) {
  return String(value || "").replace(/["\\\n\r]/g, "");
}

function setArtwork(node, source) {
  node.style.backgroundImage = source ? `url("${safeArtworkURL(source)}")` : "none";
}

function initials(name) {
  return String(name || "?")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

// Host names sometimes arrive as `SomeGame_Title`. Split the words for display
// without changing the stored name.
function displayName(name) {
  return String(name || "")
    .replace(/([a-z\d])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim();
}

// Number, date, and size formatting for the current locale.
const number = (value, digits = 1) => new Intl.NumberFormat(locale, {
  maximumFractionDigits: digits,
  minimumFractionDigits: digits > 0 && value > 0 && value < 10 ? 1 : 0,
}).format(value);

function hours(seconds) {
  return `${number((Number(seconds) || 0) / 3600)} ${S.hours}`;
}

function playCount(game) {
  return Number(game.playCount) || 0;
}

function lastPlayed(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return S.never;
  const days = Math.floor((Date.now() - date.getTime()) / 86400000);
  return new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(-Math.max(0, days), "day");
}

function releaseText(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(date);
}

function sizeText(value) {
  const bytes = Number(value) || 0;
  if (!bytes) return "";
  const units = ["B", "KB", "MB", "GB", "TB"];
  let unitIndex = 0;
  let size = bytes;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }
  return `${number(size, unitIndex >= 3 ? 1 : 0)} ${units[unitIndex]}`;
}

// Sandbox-safe preferences.
//
// The theme runs in an isolated frame with no same-origin storage. sessionStorage
// keeps a choice while the host keeps the frame alive; otherwise the value lasts
// for the page session. README.md documents this limitation.
function readPreference(key, fallback) {
  try {
    const value = sessionStorage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

function writePreference(key, value) {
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
// The host validates every message again; this file only names the channel and
// wraps postMessage so screens do not repeat the envelope.
const bridgeChannel = "playnux:theme";
const bridgeVersion = 1;

function sendToHost(type, payload = {}) {
  window.parent.postMessage({ channel: bridgeChannel, version: bridgeVersion, type, ...payload }, "*");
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
let statusTimer = 0;
let clockTimer = 0;

function notice(message) {
  statusNode.textContent = message;
  statusNode.classList.add("is-visible");
  window.clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => statusNode.classList.remove("is-visible"), 3200);
}

function clock() {
  byId("clock").textContent = new Date().toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
}

function startClock() {
  clock();
  window.clearInterval(clockTimer);
  clockTimer = window.setInterval(clock, 15000);
}

// Library filtering and sorting shared by List, Grid, and Big Picture.
function matchesFilter(game, filterName) {
  switch (filterName) {
    case "favorites": return Boolean(game.favorite);
    case "recent": return Boolean(game.lastActivity) || playCount(game) > 0;
    case "installed": return Boolean(game.installed);
    case "other": return !/steam/i.test(game.source || "");
    default: return true;
  }
}

function sortedGames(games, sortMode) {
  const copy = games.slice();
  if (sortMode === "name") copy.sort((left, right) => String(left.name).localeCompare(String(right.name), locale));
  else if (sortMode === "last") copy.sort((left, right) => new Date(right.lastActivity || 0) - new Date(left.lastActivity || 0));
  else copy.sort((left, right) => (Number(right.playtime) || 0) - (Number(left.playtime) || 0));
  return copy;
}

function filterGames(filterName, searchTerm) {
  const needle = String(searchTerm || "").trim().toLowerCase();
  return state.games.filter((game) => {
    if (!matchesFilter(game, filterName)) return false;
    return !needle || String(game.name).toLowerCase().includes(needle);
  });
}

// The primary game action shared by List and Big Picture.
function primaryAction() {
  const game = selected();
  if (!game || state.busy) return;
  const capabilities = game.capabilities || {};
  if (capabilities.launch) sendAction("launch", game.id);
  else if (capabilities.install) sendAction("install", game.id);
  else notice(capabilities.launchReason || S.noticeUnavailable);
}

function operationLabel(game) {
  if (!game) return "";
  if (game.operation === "launching") return S.launching;
  if (game.operation === "installing") return S.installing;
  if (game.operation === "uninstalling") return S.uninstalling;
  return "";
}

function primaryLabel(game) {
  const capabilities = game?.capabilities || {};
  return operationLabel(game)
    || (capabilities.launch ? S.play : capabilities.install ? S.install : S.unavailable);
}

function primaryDisabled(game) {
  const capabilities = game?.capabilities || {};
  return state.busy || (!capabilities.launch && !capabilities.install);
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

function railGamesList() {
  const filtered = state.games.filter((game) => {
    if (filter !== "all" && !matchesFilter(game, filter)) return false;
    if (readyOnly && !game.installed) return false;
    return !query.trim() || String(game.name).toLowerCase().includes(query.trim().toLowerCase());
  });
  return sortedGames(filtered, railSort);
}

function iconNode(game) {
  if (game.icon) {
    const image = element("img", "mini");
    image.src = game.icon;
    image.alt = "";
    image.loading = "lazy";
    image.addEventListener("error", () => image.replaceWith(iconFallback(game.name)), { once: true });
    return image;
  }
  return iconFallback(game.name);
}

function iconFallback(name) {
  return element("span", "mini mini-fallback", initials(name));
}

const trimmedLogoCache = new Map();

function trimTransparentBounds(image) {
  const w = image.naturalWidth || 0;
  const h = image.naturalHeight || 0;
  if (!w || !h) return null;
  const scale = Math.min(1, 1024 / Math.max(w, h));
  const cw = Math.max(1, Math.round(w * scale));
  const ch = Math.max(1, Math.round(h * scale));
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(image, 0, 0, cw, ch);
  const { data } = ctx.getImageData(0, 0, cw, ch);

  let minX = cw;
  let minY = ch;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < ch; y++) {
    const row = y * cw * 4;
    for (let x = 0; x < cw; x++) {
      if (data[row + x * 4 + 3] > 12) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) return null;
  const tw = maxX - minX + 1;
  const th = maxY - minY + 1;
  if (tw === cw && th === ch) return null;

  const out = document.createElement("canvas");
  out.width = tw;
  out.height = th;
  out.getContext("2d")?.drawImage(canvas, minX, minY, tw, th, 0, 0, tw, th);
  return out.toDataURL("image/png");
}

function applyTrimmedLogo(image, sourceUrl) {
  if (!sourceUrl) return;
  if (trimmedLogoCache.has(sourceUrl)) {
    const cached = trimmedLogoCache.get(sourceUrl);
    if (cached) image.src = cached;
    return;
  }
  const probe = new Image();
  probe.crossOrigin = "anonymous";
  probe.addEventListener("load", () => {
    let trimmed = null;
    try {
      trimmed = trimTransparentBounds(probe);
    } catch {
      trimmed = null;
    }
    trimmedLogoCache.set(sourceUrl, trimmed);
    if (trimmed && image.isConnected) image.src = trimmed;
  }, { once: true });
  probe.src = sourceUrl;
}

function logoNode(game) {
  if (game.logo) {
    const image = element("img");
    image.src = game.logo;
    image.alt = game.name;
    image.loading = "lazy";
    applyTrimmedLogo(image, game.logo);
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
  applyThemeScale();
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

function railGameButton(game) {
  const button = element(
    "button",
    `game${game.id === selectedId ? " selected" : ""}${game.installed ? " is-installed" : " is-uninstalled"}`
  );
  button.type = "button";
  button.dataset.gameId = game.id;
  button.title = game.name;
  button.append(iconNode(game), element("span", "game-name", game.name));
  button.addEventListener("click", () => {
    selectGame(game.id);
    if (view !== "list") setView("list");
  });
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
      for (const game of group.games) list.append(railGameButton(game));
      nodes.push(list);
    }
  }

  if (!games.length) {
    nodes.push(element("p", "rail-empty", S.emptyFilter));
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
  if (!game) {
    hero.style.backgroundImage = "none";
    updateHeroTint(null, "");
    byId("heroLogo").replaceChildren(element("div", "logo-text", "PLAYNUX"));
    return;
  }
  const art = game.background || game.cover;
  const safeArt = art ? `url("${safeArtworkURL(art)}")` : "none";
  hero.style.backgroundImage = safeArt;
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
    retry.addEventListener("click", () => requestPlugins(true));
    node.append(retry);
    return;
  }
  const blocks = plugin.blocks || [];
  if (!blocks.length) {
    node.append(element("p", "plugin-note", S.noPlugins));
    return;
  }
  for (const block of blocks) {
    const card = element("div", "plugin-block");
    card.append(element("strong", "", block.name || block.plugin_id || ""));
    if (block.error) card.append(element("p", "plugin-note", block.error));
    const blockId = String(block.plugin_id || "").toLowerCase();
    const fields = [...(block.fields || [])].sort((left, right) => (Number(left.priority) || 0) - (Number(right.priority) || 0));
    let rendered = 0;
    for (const field of fields) {
      const row = pluginFieldRow(field, blockId);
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

  setArtwork(byId("detailCover"), game.cover || game.background);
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
  renderGrid();
}

function renderLibrarySelection() {
  document.querySelectorAll(".game").forEach((button) => {
    button.classList.toggle("selected", button.dataset.gameId === selectedId);
  });
  document.querySelectorAll(".tile").forEach((button) => {
    button.classList.toggle("selected", button.dataset.gameId === selectedId);
  });
  renderList();
}

function renderGrid() {
  const games = sortedGames(filterGames(filter, query), sort);
  byId("gridTitle").textContent = S.allGames;
  byId("gridCount").textContent = `(${games.length}/${state.games.length})`;
  grid.querySelectorAll(".tile, .grid-empty").forEach((tile) => tile.remove());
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
    if (game.cover || game.background) setArtwork(poster, game.cover || game.background);
    else {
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
// library or Big Picture. Everything below is local to this screen.
const CONTROLLER_PREFERENCE_KEY = "playnux:steam-theme-controller";
const TRAILER_PREFERENCE_KEY = "playnux:steam-theme-trailers";
const AVATAR_PREFERENCE_KEY = "playnux:steam-theme-avatar";

let bigPictureMode = "home";
let bigPictureFilter = "all";
let bigPictureQuery = "";
const bigPictureSelectionByFilter = { all: "", installed: "", favorites: "", other: "" };
let controller = readPreference(CONTROLLER_PREFERENCE_KEY, "xbox");
let trailersEnabled = readPreference(TRAILER_PREFERENCE_KEY, "on") !== "off";
let avatarImage = readPreference(AVATAR_PREFERENCE_KEY, "");
let backdropSource = "";
let backdropTimer = 0;
let shownGameId = "";

// Big Picture crossfades its backdrop instead of swapping the image instantly.
// A second layer fades in while the base one fades out; when the fade ends the
// base takes the new art and the temporary layer is reset without animation.
function setBigPictureArt(source) {
  const base = byId("bpbg");
  const layer = byId("bpbgNext");
  const next = source || "";
  if (next === backdropSource) return;
  backdropSource = next;
  window.clearTimeout(backdropTimer);
  if (!next || !bigPictureRoot.classList.contains("open")) {
    base.style.opacity = "";
    layer.style.transition = "none";
    layer.classList.remove("show");
    void layer.offsetWidth;
    layer.style.transition = "";
    setArtwork(base, next);
    return;
  }
  setArtwork(layer, next);
  base.style.opacity = "0";
  layer.classList.add("show");
  backdropTimer = window.setTimeout(() => {
    setArtwork(base, next);
    base.style.opacity = "";
    layer.style.transition = "none";
    layer.classList.remove("show");
    void layer.offsetWidth;
    layer.style.transition = "";
  }, 520);
}

function openBigPicture(mode, reset) {
  bigPictureMode = mode === "grid" ? "grid" : "home";
  bigPictureRoot.classList.add("open");
  bigPictureRoot.classList.toggle("is-grid", bigPictureMode === "grid");
  if (reset) {
    bigPictureHome.scrollTop = 0;
    bigPictureRoot.classList.remove("trailer-playing");
    bigPictureSettings.classList.remove("open");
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
  bigPictureRoot.classList.remove("open");
  bigPictureRoot.classList.remove("trailer-playing");
  bigPictureSettings.classList.remove("open");
}

// Both tabs render through here, so the Y button, the tabs, and the keyboard
// shortcut always land in the same state.
function toggleBigPictureView() {
  openBigPicture(bigPictureMode === "grid" ? "home" : "grid", true);
}

function openSettings() {
  if (bigPictureSettings.classList.contains("open")) return;
  updateSettingsSelection();
  bigPictureSettings.classList.add("open");
  requestAnimationFrame(() => {
    const control = byId("controllerMenuBtn");
    control.focus({ preventScroll: true });
    control.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
}

function closeSettings() {
  if (!bigPictureSettings.classList.contains("open")) return;
  bigPictureSettings.classList.remove("open");
  byId("bpSettingsBtn").focus({ preventScroll: true });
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

function updateSettingsSelection() {
  document.querySelectorAll("[data-controller]").forEach((button) => {
    button.classList.toggle("selected", button.dataset.controller === controller);
  });
  byId("controllerCurrent").textContent = controller === "playstation" ? "PlayStation" : "Xbox";
  byId("trailerToggle").checked = trailersEnabled;
}

function applyAvatarImage() {
  const avatar = byId("bpAvatar");
  avatar.style.backgroundImage = avatarImage ? `url("${avatarImage}")` : "";
  avatar.classList.toggle("has-image", Boolean(avatarImage));
}

function applyTrailerSetting() {
  bigPictureRoot.classList.toggle("trailer-off", !trailersEnabled);
  if (!trailersEnabled) bigPictureRoot.classList.remove("trailer-playing");
}

// Controller hints. The glyphs are theme presentation; the theme's own
// controller.js owns the mapping. Switching the panel only changes these
// symbols and labels.
function padSvg(kind) {
  const wrapper = document.createElement("span");
  const svgs = {
    xb_a: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-xbox-a)" stroke-width="1.8"/><path d="M8.5 16.5L12 7.5l3.5 9M9.7 13.8h4.6" fill="none" stroke="var(--steam-color-xbox-a)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    xb_b: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-xbox-b)" stroke-width="1.8"/><path d="M9.5 7.5h3.2a2.2 2.2 0 0 1 0 4.4H9.5zm0 4.4h3.5a2.3 2.3 0 0 1 0 4.6H9.5z" fill="none" stroke="var(--steam-color-xbox-b)" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    xb_x: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-xbox-x)" stroke-width="1.8"/><path d="M8.8 8.5l6.4 7M15.2 8.5l-6.4 7" fill="none" stroke="var(--steam-color-xbox-x)" stroke-width="2" stroke-linecap="round"/></svg>',
    xb_y: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-xbox-y)" stroke-width="1.8"/><path d="M9 8.2l3 4 3-4M12 12.2v4.4" fill="none" stroke="var(--steam-color-xbox-y)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ps_triangle: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-ps-triangle)" stroke-width="1.8"/><path d="M12 7.2l4.6 8.6H7.4z" fill="none" stroke="var(--steam-color-ps-triangle)" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    ps_x: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-ps-x)" stroke-width="1.8"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="var(--steam-color-ps-x)" stroke-width="2" stroke-linecap="round"/></svg>',
    ps_o: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-ps-o)" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="var(--steam-color-ps-o)" stroke-width="2"/></svg>',
    ps_sq: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-ps-square)" stroke-width="1.8"/><rect x="8.2" y="8.2" width="7.6" height="7.6" rx="1" fill="none" stroke="var(--steam-color-ps-square)" stroke-width="1.9"/></svg>',
  };
  wrapper.innerHTML = svgs[kind] || "";
  return wrapper.firstChild;
}

function shoulderSvg(side) {
  const left = side === "left";
  const xbox = controller !== "playstation";
  const label = xbox ? (left ? "LB" : "RB") : (left ? "L1" : "R1");
  const color = xbox
    ? "var(--steam-color-accent)"
    : "var(--steam-color-ps-x)";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "pad-shoulder-svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", label);
  svg.innerHTML = `<rect x="1" y="1" width="22" height="22" rx="5" fill="#f4f5f6"/><text x="12" y="15" text-anchor="middle" fill="#10171e" font-size="8.5" font-weight="700" font-family="sans-serif">${label}</text>`;
  return svg;
}

function updateShoulderHints() {
  byId("homeShoulderHint").replaceChildren(shoulderSvg("left"));
  byId("libraryShoulderHint").replaceChildren(shoulderSvg("right"));
  byId("filterLeftShoulderHint").replaceChildren(shoulderSvg("left"));
  byId("filterRightShoulderHint").replaceChildren(shoulderSvg("right"));
}

function updateKeyboardControllerHints() {
  document.querySelectorAll("[data-controller-icon]").forEach((node) => {
    const kind = node.dataset.controllerIcon;
    if (kind === "keyboard") {
      node.innerHTML = '<svg class="bp-keyboard-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM6 9h1m3 0h1m3 0h1m3 0h1M6 12h1m3 0h1m3 0h1m3 0h1M8 15h8"/></svg>';
      return;
    }
    const ps = controller === "playstation";
    const icon = kind === "y"
      ? (ps ? "ps_triangle" : "xb_y")
      : kind === "b" ? (ps ? "ps_o" : "xb_b")
        : (ps ? "ps_sq" : "xb_x");
    node.replaceChildren(padSvg(icon));
  });
  document.querySelectorAll("[data-hint-type]").forEach((node) => {
    const type = node.dataset.hintType;
    node.textContent = controller === "playstation"
      ? ({ leftTrigger: "L2", leftStick: "L3", rightTrigger: "R2" }[type] || "")
      : ({ leftTrigger: "LT", leftStick: "LS", rightTrigger: "RT" }[type] || "");
  });
}

function updateHint() {
  // Four hints keep the footer on one row. Menu and Options open the same
  // settings panel, so only Options is listed.
  const keys = controller === "playstation"
    ? [["ps_triangle", S.views], ["ps_x", S.select], ["ps_o", S.back], ["ps_sq", S.options]]
    : [["xb_y", S.views], ["xb_a", S.select], ["xb_b", S.back], ["xb_x", S.options]];
  byId("bpHint").replaceChildren(...keys.map(([kind, label]) => {
    const item = element("span");
    item.append(padSvg(kind), document.createTextNode(` ${label}`));
    return item;
  }));
  updateShoulderHints();
  updateKeyboardControllerHints();
}

// Recent shelf, library grid, and selected-game summary for Big Picture.
const recentCards = new Map();
const preloadedArtwork = new Map();
let previousShelfSelectionId = "";
let shelfScrollFrame = 0;
let shelfScrollSequence = 0;

function animateShelfScroll(target) {
  cancelAnimationFrame(shelfScrollFrame);
  const sequence = ++shelfScrollSequence;
  const start = recentRow.scrollLeft;
  const max = Math.max(0, recentRow.scrollWidth - recentRow.clientWidth);
  const end = Math.max(0, Math.min(max, target));
  const distance = end - start;
  if (Math.abs(distance) < 1) return;
  const began = performance.now();
  const duration = 180;
  const tick = (now) => {
    if (sequence !== shelfScrollSequence) return;
    const progress = Math.min(1, (now - began) / duration);
    const eased = 1 - (1 - progress) ** 3;
    recentRow.scrollLeft = start + distance * eased;
    if (progress < 1) shelfScrollFrame = requestAnimationFrame(tick);
  };
  shelfScrollFrame = requestAnimationFrame(tick);
}

function preloadUpcomingArtwork(games, selectedGameId, radius = 4) {
  const index = games.findIndex((game) => game.id === selectedGameId);
  if (index < 0) return;
  const upcoming = [games[index]];
  for (let distance = 1; distance <= radius; distance++) {
    if (games[index + distance]) upcoming.push(games[index + distance]);
    if (games[index - distance]) upcoming.push(games[index - distance]);
  }
  for (const game of upcoming) {
    const urls = [game.cover || game.background];
    if (game.id === selectedGameId && game.background && game.background !== game.cover) urls.push(game.background);
    for (const url of urls) {
      if (!url || preloadedArtwork.has(url)) continue;
      const image = new Image();
      image.decoding = "async";
      image.fetchPriority = "low";
      image.src = url;
      image.decode?.().catch(() => {});
      preloadedArtwork.set(url, image);
      while (preloadedArtwork.size > 64) preloadedArtwork.delete(preloadedArtwork.keys().next().value);
    }
  }
}

function recentGames() {
  const played = state.games.filter((game) => Boolean(game.lastActivity) || playCount(game) > 0);
  const source = played.length ? played : state.games;
  return sortedGames(source, "last").slice(0, 10);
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
    if (art) setArtwork(card, art);
    else card.style.backgroundImage = "none";
  }
  const logo = card.querySelector(".recent-logo");
  const logoText = card.querySelector(".recent-logo-text");
  // Games whose logo is the same file as the backdrop would show it twice.
  const showLogo = isSelected && game.logo && game.logo !== game.background && game.logo !== game.cover;
  if (showLogo) {
    if (logo) {
      if (logo.getAttribute("src") !== game.logo) logo.src = game.logo;
    } else {
      const image = element("img", "recent-logo");
      image.src = game.logo;
      image.alt = "";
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
  preloadUpcomingArtwork(games, selectedId, 1);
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
  preloadUpcomingArtwork(games, selectedId, 2);
  bigPictureGrid.replaceChildren(...games.map((game) => {
    const card = element("button", `bp-grid-card ${game.installed ? "is-installed" : "is-uninstalled"}${game.id === selectedId ? " selected" : ""}`);
    card.type = "button";
    card.dataset.gameId = game.id;
    card.title = game.name;
    const poster = element("div", "poster");
    if (game.cover || game.background) setArtwork(poster, game.cover || game.background);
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

// Single entry point the app state calls for this screen. The settings panel is
// part of Big Picture, so its selected symbols are refreshed here.
function renderBigPicture(selectionOnly = false) {
  rememberBigPictureSelection();
  updateSettingsSelection();
  byId("homeTab").classList.toggle("active", bigPictureMode === "home");
  byId("libraryTab").classList.toggle("active", bigPictureMode === "grid" && bigPictureFilter === "all");
  byId("installedTab").classList.toggle("active", bigPictureMode === "grid" && bigPictureFilter === "installed");
  byId("favoritesTab").classList.toggle("active", bigPictureMode === "grid" && bigPictureFilter === "favorites");
  const recent = recentGames();
  const game = selected();
  preloadUpcomingArtwork(gridFilterGames(), selectedId, 2);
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
  if (selectionOnly) {
    bigPictureGrid.querySelectorAll(".bp-grid-card").forEach((card) => {
      card.classList.toggle("selected", card.dataset.gameId === selectedId);
    });
  } else {
    renderGridCards();
  }

  // Re-animate only the text block when the selected game changes.
  if (bigPictureRoot.classList.contains("open") && game && game.id !== shownGameId) {
    shownGameId = game.id;
    const info = document.querySelector(".bp-info");
    if (info) {
      info.classList.remove("bp-swap");
      void info.offsetWidth;
      info.classList.add("bp-swap");
    }
  }

  // Keep the selected card visible in the current view.
  if (bigPictureMode === "grid" && recent.length) {
    requestAnimationFrame(() => bigPictureGrid.querySelector(".bp-grid-card.selected")?.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" }));
  }
}

// Labels owned by Big Picture: tabs, shelf, grid filters, and settings.
function localizeBigPicture() {
  byId("bpSearch").placeholder = S.search;
  byId("homeTabLabel").textContent = S.recent;
  byId("libraryTabLabel").textContent = interfaceLanguage === "pt" ? "Biblioteca" : "Library";
  byId("installedTabLabel").textContent = interfaceLanguage === "pt" ? "Instalados" : "Installed";
  byId("favoritesTabLabel").textContent = interfaceLanguage === "pt" ? "Favoritos" : "Favorites";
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
  byId("systemSettings").textContent = S.systemSettings;
  byId("trailerLabel").textContent = S.trailerLabel;
}

// Big Picture tabs, actions, filters, and settings.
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
byId("bpClose").addEventListener("click", () => sendToHost("action", { action: "exitBigPicture" }));
byId("bpPlay").addEventListener("click", primaryAction);

byId("bpSettingsBtn").addEventListener("click", () => {
  if (bigPictureSettings.classList.contains("open")) {
    bigPictureSettings.classList.remove("open");
  } else {
    openSettings();
  }
});
byId("bpNotifications").addEventListener("click", () => sendToHost("action", { action: "notifications" }));
byId("systemSettings").addEventListener("click", () => sendToHost("action", { action: "settings" }));
byId("controllerMenuBtn").addEventListener("click", () => {
  const choices = byId("controllerChoices");
  const expanded = byId("controllerMenuBtn").getAttribute("aria-expanded") === "true";
  byId("controllerMenuBtn").setAttribute("aria-expanded", String(!expanded));
  choices.hidden = expanded;
});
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
    writePreference(AVATAR_PREFERENCE_KEY, avatarImage);
    applyAvatarImage();
  } catch {
    // Keep the current avatar when the selected file cannot be decoded.
  } finally {
    event.target.value = "";
  }
});
applyAvatarImage();
bigPictureSettings.addEventListener("click", (event) => {
  if (event.target === bigPictureSettings) closeSettings();
});

document.querySelectorAll("[data-controller]").forEach((button) => {
  button.addEventListener("click", () => {
    controller = button.dataset.controller === "playstation" ? "playstation" : "xbox";
    writePreference(CONTROLLER_PREFERENCE_KEY, controller);
    updateSettingsSelection();
    updateHint();
    button.focus({ preventScroll: true });
  });
});

byId("trailerToggle").addEventListener("change", (event) => {
  trailersEnabled = Boolean(event.target.checked);
  writePreference(TRAILER_PREFERENCE_KEY, trailersEnabled ? "on" : "off");
  applyTrailerSetting();
  updateScrollTrailer();
});

document.querySelectorAll("[data-bp-filter]").forEach((tab) => {
  tab.addEventListener("click", () => {
    changeBigPictureFilter(tab.dataset.bpFilter || "all");
  });
});

byId("bpSearch").addEventListener("input", (event) => {
  refreshBigPictureSearchResults(event.target.value);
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

function closeBigPictureSearch(returnFocus = true) {
  byId("bpSearchOverlay").hidden = true;
  if (returnFocus) byId("bpSearchBtn").focus({ preventScroll: true });
}

function setBigPictureKeyboardVisible(visible) {
  const keyboard = byId("bpKeyboard");
  keyboard.hidden = !visible;
  byId("bpKeyboardToggle").hidden = visible;
  if (visible) keyboard.querySelector("button")?.focus({ preventScroll: true });
  else byId("bpKeyboardToggle").focus({ preventScroll: true });
}

function keyboardIsVisible() {
  return !byId("bpKeyboard").hidden;
}

function submitBigPictureSearch() {
  changeBigPictureFilter("all");
  requestAnimationFrame(() => {
    const result = byId("bpGridCards").querySelector(".bp-grid-card.selected");
    if (result) {
      result.focus({ preventScroll: true });
      result.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" });
    } else {
      byId("libraryTab").focus({ preventScroll: true });
    }
  });
}

function updateBigPictureSearch(value) {
  const input = byId("bpSearch");
  input.value = value;
  input.setSelectionRange(value.length, value.length);
  refreshBigPictureSearchResults(value);
}

function refreshBigPictureSearchResults(value) {
  bigPictureQuery = value;
  if (bigPictureMode !== "grid") changeBigPictureFilter("all");
  const results = gridFilterGames();
  if (results.length && !results.some((game) => game.id === selectedId)) selectGame(results[0].id);
  else renderGridCards();
  updateSearchCaret();
}

byId("bpSearchBtn").addEventListener("click", (event) => {
  changeBigPictureFilter("all");
  byId("bpSearchOverlay").hidden = false;
  setBigPictureKeyboardVisible(true);
  if (event.isTrusted) byId("bpSearch").focus({ preventScroll: true });
  requestAnimationFrame(updateSearchCaret);
});
byId("bpKeyboardToggle").addEventListener("click", () => setBigPictureKeyboardVisible(true));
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

let keyboardShift = false;
let keyboardCapsLock = false;
const keyboardRows = [
  [{ keys: "1234567890-=", shift: "!@#$%^&*()_+" }, { action: "backspace", label: "←", className: "wide", hintIcon: "x", hintId: "bpBackspaceHint" }],
  [{ action: "tab", label: "Tab", className: "medium" }, { keys: "qwertyuiop[]\\", shift: "QWERTYUIOP{}|" }],
  [{ action: "caps", label: "Caps", className: "medium", hintType: "leftStick", hintId: "bpCapsHint" }, { keys: "asdfghjkl;'`", shift: "ASDFGHJKL:\"~" }, { action: "enter", label: "Enter", className: "medium", hintType: "rightTrigger", hintId: "bpEnterHint" }],
  [{ action: "shift", label: "Shift", className: "wide", hintType: "leftTrigger", hintId: "bpShiftHint" }, { keys: "zxcvbnm,./", shift: "ZXCVBNM<>?" }, { action: "shift", label: "Shift", className: "wide", hintType: "leftTrigger", hintId: "bpShiftHint2" }],
  [{ action: "space", label: "", className: "key-space", hintIcon: "y", hintId: "bpSpaceHint" }, { action: "left", label: "←", className: "medium", id: "bpCaretLeft" }, { action: "right", label: "→", className: "medium", id: "bpCaretRight" }, { action: "toggleKeyboard", label: "", className: "medium keyboard-close", hintIcon: "keyboard", hintController: "b" }],
];
for (const row of keyboardRows) {
  const rowElement = element("div", "bp-key-row");
  for (const part of row) {
    if (part.keys) {
      [...part.keys].forEach((key, index) => {
        const shifted = [...part.shift][index];
        const button = element("button", "bp-key", "");
        button.type = "button";
        button.dataset.key = keyboardShift ? [...part.shift][index] : key;
        button.dataset.unshifted = key;
        button.dataset.shifted = shifted;
        if (shifted !== key && !/^[a-z]$/i.test(key)) {
          button.append(element("small", "bp-key-symbol", shifted));
        }
        button.append(element("span", "bp-key-label", key));
        rowElement.append(button);
      });
      continue;
    }
    const button = element("button", `bp-key ${part.className || ""}`, part.label);
    button.type = "button";
    button.dataset.keyAction = part.action;
    if (part.id) button.id = part.id;
    if (part.action === "backspace") {
      button.setAttribute("aria-label", "Backspace");
      button.title = "Backspace";
    }
    if (part.action === "toggleKeyboard") {
      button.setAttribute("aria-label", "Fechar teclado (B)");
      button.title = "Fechar teclado (B)";
    }
    if (part.hintType || part.hintIcon) {
      const hint = element("small", "bp-key-hint", "");
      if (part.hintId) hint.id = part.hintId;
      if (part.hintIcon) hint.dataset.controllerIcon = part.hintIcon;
      if (part.hintType) hint.dataset.hintType = part.hintType;
      button.append(hint);
    }
    if (part.hintController) {
      const controllerHint = element("small", "bp-key-hint bp-key-controller-exit", "");
      controllerHint.dataset.controllerIcon = part.hintController;
      button.append(controllerHint);
    }
    rowElement.append(button);
  }
  byId("bpKeyboard").append(rowElement);
}
byId("bpKeyboard").addEventListener("click", (event) => {
  const button = event.target.closest("[data-key]");
  if (button) {
    updateBigPictureSearch(`${byId("bpSearch").value}${button.dataset.key}`);
    if (keyboardShift) {
      keyboardShift = false;
      updateKeyboardKeyLabels();
    }
    return;
  }
  const actionButton = event.target.closest("[data-key-action]");
  const action = actionButton?.dataset.keyAction;
  const input = byId("bpSearch");
  if (action === "space" || action === "tab") updateBigPictureSearch(`${input.value}${action === "tab" ? "  " : " "}`);
  if (action === "backspace") updateBigPictureSearch(input.value.slice(0, -1));
  if (action === "enter" || action === "done") submitBigPictureSearch();
  if (action === "toggleKeyboard") setBigPictureKeyboardVisible(false);
  if (action === "shift") {
    keyboardShift = !keyboardShift;
    updateKeyboardKeyLabels();
  }
  if (action === "caps") {
    keyboardCapsLock = !keyboardCapsLock;
    updateKeyboardKeyLabels();
  }
  if (action === "left") input.setSelectionRange(Math.max(0, input.selectionStart - 1), Math.max(0, input.selectionStart - 1));
  if (action === "right") input.setSelectionRange(Math.min(input.value.length, input.selectionStart + 1), Math.min(input.value.length, input.selectionStart + 1));
  if (action === "left" || action === "right") updateSearchCaret();
});

function updateKeyboardKeyLabels() {
  byId("bpKeyboard").querySelectorAll("[data-key]").forEach((key) => {
    const letter = /^[a-z]$/i.test(key.dataset.unshifted);
    const uppercase = letter && (keyboardShift !== keyboardCapsLock);
    const value = letter
      ? (uppercase ? key.dataset.unshifted.toUpperCase() : key.dataset.unshifted.toLowerCase())
      : (keyboardShift ? key.dataset.shifted : key.dataset.unshifted);
    key.dataset.key = value;
    key.querySelector(".bp-key-label").textContent = value;
    const symbol = key.querySelector(".bp-key-symbol");
    if (symbol) {
      symbol.textContent = letter
        ? (uppercase ? key.dataset.unshifted.toLowerCase() : key.dataset.unshifted.toUpperCase())
        : (keyboardShift ? key.dataset.unshifted : key.dataset.shifted);
    }
  });
  byId("bpKeyboard").querySelectorAll('[data-key-action="shift"]').forEach((key) => key.classList.toggle("active", keyboardShift));
  byId("bpKeyboard").querySelector('[data-key-action="caps"]')?.classList.toggle("active", keyboardCapsLock);
  byId("bpCaretLeft").textContent = keyboardShift ? "↑" : "←";
  byId("bpCaretRight").textContent = keyboardShift ? "↓" : "→";
}
updateKeyboardControllerHints();

// Big Picture scrolling, controller, and keyboard navigation.
//
// Gamepad and keyboard share one set of movement helpers: both paths call
// `stepGrid`, `stepSettings`, and `selectInList`, so the two inputs cannot drift
// apart. Every snapshot has the same shape, which keeps edge detection simple.
const EMPTY_PAD = {
  left: false,
  right: false,
  up: false,
  down: false,
  a: false,
  b: false,
  x: false,
  y: false,
  menu: false,
  leftShoulder: false,
  rightShoulder: false,
  leftTrigger: false,
  rightTrigger: false,
  leftStick: false,
};
let previousPad = { ...EMPTY_PAD };
let repeatedSearchDirection = "";
let searchRepeatAt = 0;
let searchRepeatCount = 0;

function repeatedSearchMove(current, now) {
  const direction = ["left", "right", "up", "down"].find((key) => current[key]) || "";
  if (!direction) {
    repeatedSearchDirection = "";
    searchRepeatAt = 0;
    searchRepeatCount = 0;
    return "";
  }
  if (direction !== repeatedSearchDirection) {
    repeatedSearchDirection = direction;
    searchRepeatAt = now + 280;
    searchRepeatCount = 0;
    return direction;
  }
  if (now < searchRepeatAt) return "";
  searchRepeatCount += 1;
  searchRepeatAt = now + Math.max(55, 180 - searchRepeatCount * 22);
  return direction;
}

function updateScrollTrailer() {
  const show = trailersEnabled && bigPictureRoot.classList.contains("open") && bigPictureHome.scrollTop > 160;
  bigPictureRoot.classList.toggle("trailer-playing", show);
}
bigPictureHome.addEventListener("scroll", updateScrollTrailer, { passive: true });

function gamepadSnapshot() {
  let pad = null;
  try {
    pad = Array.from(navigator.getGamepads?.() || []).find(Boolean) || null;
  } catch {
    pad = null;
  }
  if (!pad) return { ...EMPTY_PAD };
  const pressed = (index) => Boolean(pad.buttons[index]?.pressed);
  const axis = (index) => Number(pad.axes[index]) || 0;
  return {
    left: pressed(14) || axis(0) < -0.55,
    right: pressed(15) || axis(0) > 0.55,
    up: pressed(12) || axis(1) < -0.55,
    down: pressed(13) || axis(1) > 0.55,
    a: pressed(0),
    b: pressed(1),
    x: pressed(2),
    y: pressed(3),
    menu: pressed(9) || pressed(16),
    leftShoulder: pressed(4),
    rightShoulder: pressed(5),
    leftTrigger: pressed(6),
    rightTrigger: pressed(7),
    leftStick: pressed(10),
  };
}

// The stylesheet decides how many posters fit in a row; the navigation only
// reads the resolved column count back.
function gridColumns() {
  return Math.max(1, getComputedStyle(bigPictureGrid).gridTemplateColumns.split(" ").filter(Boolean).length);
}

function topBarControls() {
  const actions = [...bigPictureRoot.querySelectorAll(".bp-top .bp-top-action, .bp-top .bp-avatar")];
  const tabs = [...bigPictureRoot.querySelectorAll(".bp-top .bp-tab")];
  return [...actions, ...tabs]
    .filter((node) => node.offsetParent !== null);
}

function stepTopBar(direction) {
  const controls = topBarControls();
  if (!controls.length) return;
  const index = controls.indexOf(document.activeElement);
  const delta = direction === "left" ? -1 : 1;
  controls[(index < 0 ? 0 : index + delta + controls.length) % controls.length]
    ?.focus({ preventScroll: true });
}

function focusSelectedGridCard() {
  const card = bigPictureGrid.querySelector(".bp-grid-card.selected");
  card?.focus({ preventScroll: true });
  card?.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" });
}

function focusTopBarEntry() {
  topBarControls()[0]?.focus({ preventScroll: true });
}

function stepRecent(delta) {
  selectInList(recentGames(), delta);
  requestAnimationFrame(() => bigPictureHome.querySelector(".recent-card.selected")?.focus({ preventScroll: true }));
}

function gridSelectionIsFirstRow() {
  const list = gridFilterGames();
  const index = list.findIndex((game) => game.id === selectedId);
  return index >= 0 && index < gridColumns();
}

function stepGrid(direction) {
  const list = gridFilterGames();
  const index = list.findIndex((game) => game.id === selectedId);
  if (index < 0) return;
  const columns = gridColumns();
  const row = Math.floor(index / columns);
  const column = index % columns;
  let nextIndex = -1;
  if (direction === "left" && column > 0) nextIndex = index - 1;
  else if (direction === "right" && column < columns - 1 && index + 1 < list.length) nextIndex = index + 1;
  else if (direction === "up" && row > 0) nextIndex = Math.min((row - 1) * columns + column, row * columns - 1);
  else if (direction === "down") {
    const nextRowStart = (row + 1) * columns;
    if (nextRowStart < list.length) nextIndex = Math.min(nextRowStart + column, list.length - 1);
  }
  if (nextIndex < 0 || nextIndex === index) return;
  selectGame(list[nextIndex].id);
  requestAnimationFrame(() => {
    const card = bigPictureGrid.querySelector(".bp-grid-card.selected");
    card?.focus({ preventScroll: true });
    card?.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" });
  });
}

function settingsControls() {
  return [...bigPictureSettings.querySelectorAll("button, input")]
    .filter((node) => !node.disabled && node.offsetParent !== null);
}

function stepSettings(direction) {
  const controls = settingsControls();
  const index = controls.indexOf(document.activeElement);
  const next = index < 0
    ? (direction > 0 ? 0 : controls.length - 1)
    : (index + direction + controls.length) % controls.length;
  focusSettingsControl(controls[next]);
}

function focusSettingsControl(control) {
  if (!control) return;
  control.focus({ preventScroll: true });
  control.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
}

function stepSearch(direction) {
  const active = document.activeElement;
  const keyboard = byId("bpKeyboard");
  const rows = [...keyboard.querySelectorAll(".bp-key-row")];
  const row = active.closest(".bp-key-row");
  const focusNearest = (choices, x) => {
    choices.filter((node) => node.offsetParent !== null)
      .sort((a, b) => {
        const ar = a.getBoundingClientRect();
        const br = b.getBoundingClientRect();
        return Math.abs(ar.left + ar.width / 2 - x) - Math.abs(br.left + br.width / 2 - x);
      })[0]?.focus({ preventScroll: true });
  };

  if (row) {
    const rowIndex = rows.indexOf(row);
    const keys = [...row.querySelectorAll("button")];
    const keyIndex = keys.indexOf(active);
    if (direction === "left" || direction === "right") {
      const step = direction === "right" ? 1 : -1;
      keys[(keyIndex + step + keys.length) % keys.length]?.focus({ preventScroll: true });
      return;
    }
    const rect = active.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    if (direction === "up" && rowIndex === 0) {
      byId("bpSearch").focus({ preventScroll: true });
    } else {
      const nextRow = rows[rowIndex + (direction === "down" ? 1 : -1)];
      if (nextRow) focusNearest([...nextRow.querySelectorAll("button")], centerX);
    }
    return;
  }

  if (active === byId("bpSearch")) {
    if (direction === "left" || direction === "right") {
      const input = byId("bpSearch");
      const step = direction === "left" ? -1 : 1;
      const position = Math.max(0, Math.min(input.value.length, input.selectionStart + step));
      input.setSelectionRange(position, position);
      updateSearchCaret();
    } else if (direction === "down") {
      const rect = active.getBoundingClientRect();
      if (keyboard.hidden) byId("bpKeyboardToggle").focus({ preventScroll: true });
      else focusNearest(rows[0] ? [...rows[0].querySelectorAll("button")] : [], rect.left + rect.width / 2);
    }
    return;
  }
  if (active === byId("bpKeyboardToggle")) {
    if (direction === "up") byId("bpSearch").focus({ preventScroll: true });
    else if (direction === "down") keyboard.querySelector("button")?.focus({ preventScroll: true });
    else if (direction === "left" || direction === "right") byId("bpSearch").focus({ preventScroll: true });
    return;
  }
  keyboard.querySelector("button")?.focus({ preventScroll: true });
}

function chooseController(next) {
  const option = document.querySelector(`[data-controller="${next}"]`);
  option?.click();
  focusSettingsControl(option);
}

// Left/Right inside the settings panel flips the focused choice instead of
// moving between rows.
function flipSettingsChoice() {
  const focused = document.activeElement;
  if (focused?.matches("[data-controller]")) {
    chooseController(controller === "xbox" ? "playstation" : "xbox");
  } else if (focused === byId("trailerToggle")) {
    focused.click();
  }
}

function selectInList(list, delta) {
  if (!list.length) return;
  const index = Math.max(0, list.findIndex((game) => game.id === selectedId));
  selectGame(list[(index + delta + list.length) % list.length].id);
}

function pollController() {
  const current = gamepadSnapshot();
  const previous = previousPad;
  previousPad = current;
  if (!bigPictureRoot.classList.contains("open")) return;

  const pressed = (key) => current[key] && !previous[key];
  if (byId("bpSearchOverlay").hidden) repeatedSearchMove(EMPTY_PAD, performance.now());
  if (bigPictureSettings.classList.contains("open")) {
    if (pressed("b")) {
      if (!byId("controllerChoices").hidden) {
        byId("controllerChoices").hidden = true;
        byId("controllerMenuBtn").setAttribute("aria-expanded", "false");
        focusSettingsControl(byId("controllerMenuBtn"));
      } else {
        closeSettings();
        if (bigPictureMode === "grid") openBigPicture("home", true);
      }
      return;
    }
    if (pressed("up")) stepSettings(-1);
    if (pressed("down")) stepSettings(1);
    if (pressed("left") || pressed("right")) flipSettingsChoice();
    if (pressed("a")) document.activeElement?.click();
    return;
  }

  if (!byId("bpSearchOverlay").hidden) {
    const searchMove = repeatedSearchMove(current, performance.now());
    if (pressed("b")) {
      if (keyboardIsVisible()) setBigPictureKeyboardVisible(false);
      else closeBigPictureSearch();
    }
    else if (searchMove) stepSearch(searchMove);
    else if (pressed("x")) byId("bpKeyboard").querySelector('[data-key-action="backspace"]')?.click();
    else if (pressed("y")) byId("bpKeyboard").querySelector('[data-key-action="space"]')?.click();
    else if (pressed("leftTrigger")) byId("bpKeyboard").querySelector('[data-key-action="shift"]')?.click();
    else if (pressed("rightTrigger")) byId("bpKeyboard").querySelector('[data-key-action="enter"]')?.click();
    else if (pressed("leftStick")) byId("bpKeyboard").querySelector('[data-key-action="caps"]')?.click();
    else if (pressed("a")) {
      if (document.activeElement === byId("bpSearch") && keyboardIsVisible()) byId("bpKeyboard").querySelector("[data-key]")?.focus({ preventScroll: true });
      else if (document.activeElement === byId("bpSearch") && !keyboardIsVisible()) byId("bpKeyboardToggle").click();
      else document.activeElement?.click();
    }
    return;
  }
  if (pressed("menu") || pressed("x")) {
    openSettings();
    return;
  }
  if (pressed("b")) {
    sendToHost("action", { action: "closeNotifications" });
    if (bigPictureMode === "grid") openBigPicture("home", true);
    return;
  }
  if (pressed("y")) {
    toggleBigPictureView();
    return;
  }

  if (pressed("leftShoulder") || pressed("rightShoulder")) {
    const direction = pressed("rightShoulder") ? 1 : -1;
    const tabs = ["home", "all", "installed", "favorites"];
    const current = bigPictureMode === "home" ? 0 : Math.max(1, tabs.indexOf(bigPictureFilter));
    const next = tabs[(current + direction + tabs.length) % tabs.length];
    if (next === "home") openBigPicture("home", true);
    else changeBigPictureFilter(next);
    return;
  }

  if (bigPictureMode === "grid") {
    if (document.activeElement.closest(".bp-top")) {
      if (pressed("left")) stepTopBar("left");
      else if (pressed("right")) stepTopBar("right");
      else if (pressed("down")) focusSelectedGridCard();
      else if (pressed("a")) document.activeElement.click();
      return;
    }
    if (pressed("up") && gridSelectionIsFirstRow()) focusTopBarEntry();
    else if (pressed("left")) stepGrid("left");
    else if (pressed("right")) stepGrid("right");
    else if (pressed("up")) stepGrid("up");
    else if (pressed("down")) stepGrid("down");
    else if (pressed("a")) openBigPicture("home", true);
    return;
  }

  if (document.activeElement.closest(".bp-top")) {
    if (pressed("left")) stepTopBar("left");
    else if (pressed("right")) stepTopBar("right");
    else if (pressed("down")) bigPictureHome.querySelector(".recent-card.selected")?.focus({ preventScroll: true });
    else if (pressed("a")) document.activeElement.click();
    return;
  }

  if (pressed("left")) stepRecent(-1);
  if (pressed("right")) stepRecent(1);
  if (pressed("up")) {
    focusTopBarEntry();
  }
  if (pressed("down")) byId("bpPlay").focus({ preventScroll: true });
  if (pressed("a")) {
    if (document.activeElement?.matches(".bp-tab")) {
      document.activeElement.click();
    } else {
      byId("bpPlay").click();
    }
  }
}

window.setInterval(pollController, 50);

function isTypingTarget(target) {
  return target instanceof HTMLElement
    && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
}

function isBigPictureOpen() {
  return bigPictureRoot.classList.contains("open");
}

function settingsKeyStep(event) {
  if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  if (event.key === "ArrowUp") stepSettings(-1);
  else if (event.key === "ArrowDown") stepSettings(1);
  else flipSettingsChoice();
}

document.addEventListener("keydown", (event) => {
  if (isTypingTarget(event.target)) return;
  if (event.key === "Escape") {
    if (bigPictureSettings.classList.contains("open")) {
      closeSettings();
      return;
    }
    if (state.surface === "big-picture") sendToHost("action", { action: "exitBigPicture" });
    return;
  }
  if (isBigPictureOpen() && bigPictureSettings.classList.contains("open")) {
    settingsKeyStep(event);
    return;
  }
  if (isBigPictureOpen() && event.target instanceof HTMLElement && event.target.closest(".bp-top")) {
    event.preventDefault();
    if (event.key === "ArrowLeft") stepTopBar("left");
    else if (event.key === "ArrowRight") stepTopBar("right");
    else if (event.key === "ArrowDown") {
      if (bigPictureMode === "grid") focusSelectedGridCard();
      else bigPictureHome.querySelector(".recent-card.selected")?.focus({ preventScroll: true });
    }
    return;
  }
  if (isBigPictureOpen() && bigPictureMode === "home" && event.target instanceof HTMLElement && event.target.closest(".recent-row")) {
    event.preventDefault();
    if (event.key === "ArrowUp") focusTopBarEntry();
    else if (event.key === "ArrowDown") byId("bpPlay").focus({ preventScroll: true });
    else if (event.key === "ArrowLeft") stepRecent(-1);
    else if (event.key === "ArrowRight") stepRecent(1);
    return;
  }
  // X and Y mirror the gamepad buttons the footer hints advertise, so a
  // keyboard user is never told about a control they cannot reach.
  if (isBigPictureOpen() && !event.ctrlKey && !event.altKey && !event.metaKey) {
    const key = event.key.toLowerCase();
    if (key === "x") {
      event.preventDefault();
      openSettings();
      return;
    }
    if (key === "y") {
      event.preventDefault();
      toggleBigPictureView();
      return;
    }
  }
  if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;

  if (isBigPictureOpen() && bigPictureMode === "grid") {
    const list = gridFilterGames();
    if (!list.length) return;
    event.preventDefault();
    if (event.key === "ArrowUp" && gridSelectionIsFirstRow()) {
      focusTopBarEntry();
      return;
    }
    stepGrid(event.key.slice(5).toLowerCase());
    return;
  }

  const list = state.surface === "big-picture"
    ? (bigPictureMode === "grid" ? gridFilterGames() : recentGames())
    : filterGames(filter, query);
  if (!list.length) return;
  event.preventDefault();
  const current = Math.max(0, list.findIndex((game) => game.id === selectedId));
  const step = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
  selectGame(list[(current + step + list.length) % list.length].id);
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

// Public theme bridge: inbound messages and page bootstrap.
window.addEventListener("message", ({ source, data }) => {
  if (source !== window.parent || data?.channel !== bridgeChannel || data.version !== bridgeVersion) return;
  if (data.type === "state") applyState(data);
  else if (data.type === "plugins") applyPlugins(data);
  else if (data.type === "actionResult" && data.action === "favorite") {
    favoritePending = false;
    if (!data.ok) notice(data.error || S.favoriteError);
    renderList();
  }
});

localize();
applyTrailerSetting();
startClock();
render();
sendToHost("ready", { ownsBigPictureControls: true });
