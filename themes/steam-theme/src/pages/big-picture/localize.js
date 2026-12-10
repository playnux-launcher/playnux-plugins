// Labels owned by Big Picture: tabs, shelf, grid filters, and settings.
function localizeBigPicture() {
  byId("bpSearch").placeholder = S.search;
  byId("homeTabLabel").textContent = S.recent;
  byId("libraryTabLabel").textContent = interfaceLanguage === "pt" ? "Biblioteca" : "Library";
  byId("installedTabLabel").textContent = interfaceLanguage === "pt" ? "Instalados" : "Installed";
  byId("favoritesTabLabel").textContent = interfaceLanguage === "pt" ? "Favoritos" : "Favorites";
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
  byId("systemSettings").textContent = S.systemSettings;
  byId("trailerLabel").textContent = S.trailerLabel;
}
