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
