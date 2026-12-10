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
