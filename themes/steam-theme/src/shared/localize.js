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
