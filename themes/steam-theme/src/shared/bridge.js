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
  onPlugins: applyPlugins,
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
