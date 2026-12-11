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
