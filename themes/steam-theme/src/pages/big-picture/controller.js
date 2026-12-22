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
