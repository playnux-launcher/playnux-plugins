// Labels owned by Big Picture: tabs and grid filters. The settings drawer is
// built by the shared runtime from state.js, so it needs no labels here.
function localizeBigPicture() {
  byId("bpSearch").placeholder = S.search;
  byId("homeTabLabel").textContent = S.recent;
  byId("libraryTabLabel").textContent = S.libraryTab;
  byId("installedTabLabel").textContent = S.installed;
  byId("favoritesTabLabel").textContent = S.favorites;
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
}
