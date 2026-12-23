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
