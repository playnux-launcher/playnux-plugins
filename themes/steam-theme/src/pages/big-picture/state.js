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
