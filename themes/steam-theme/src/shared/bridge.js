// Public theme bridge: the runtime connection and the page bootstrap.
//
// The runtime validates the channel, publishes state, and keeps preferences.
// Library data is queried from Core through getGames().
theme = window.PlaynuxTheme.bridge.connect({
  // The Library shell includes its own Settings and Notifications controls.
  ownsLibraryControls: true,
  // Big Picture provides its own Settings and Exit actions in the drawer.
  ownsBigPictureControls: true,
  onState(data) {
    if (applyLanguage()) localize();
    applyState(data);
  },
  onGamesUpdated(games) {
    applyGamesUpdated(games);
  },
  onLibraryChanged() {
    refreshGames();
    refreshOtherCount();
  },
  onActionResult(result) {
    if (result.action !== "favorite") return;
    favoritePending = false;
    if (!result.ok) notice(result.error || S.favoriteError);
    renderList();
    if (result.ok) refreshGames();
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
