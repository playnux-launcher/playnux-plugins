// Labels owned by the library screen: rail, filters, details, and Grid.
function localizeLibrary() {
  byId("search").placeholder = S.search;
  if (byId("railHomeLabel")) byId("railHomeLabel").textContent = S.home;
  if (byId("railGridBtn")) byId("railGridBtn").title = S.grid;
  if (byId("railFilterSelect")) byId("railFilterSelect").setAttribute("aria-label", S.gamesAndSoftware);
  if (byId("railOptAll")) byId("railOptAll").textContent = S.gamesAndSoftware;
  if (byId("railOptFavorites")) byId("railOptFavorites").textContent = S.favorites;
  if (byId("railOptRecent")) byId("railOptRecent").textContent = S.recent;
  if (byId("railOptInstalled")) byId("railOptInstalled").textContent = S.installed;
  if (byId("railOptOther")) byId("railOptOther").textContent = S.otherUpper;
  if (byId("railReadyBtn")) byId("railReadyBtn").title = S.readyToPlay;
  if (byId("railSortBtn")) byId("railSortBtn").title = S.sortBy;

  if (byId("playMenuBtn")) byId("playMenuBtn").title = S.moreActions;
  if (byId("playMenuProperties")) byId("playMenuProperties").textContent = S.linkProperties;
  if (byId("playMenuUninstall")) byId("playMenuUninstall").textContent = S.uninstall;
  if (byId("infoBtn")) byId("infoBtn").title = S.gameInfo;

  if (byId("linkSteamGridDB")) byId("linkSteamGridDB").textContent = S.linkSteamGridDB;
  if (byId("linkProtonDB")) byId("linkProtonDB").textContent = S.linkProtonDB;
  if (byId("linkRunner")) byId("linkRunner").textContent = S.linkRunner;
  if (byId("linkFolder")) byId("linkFolder").textContent = S.linkFolder;
  if (byId("linkProperties")) byId("linkProperties").textContent = S.linkProperties;

  byId("lastLabel").textContent = S.lastLabel;
  byId("timeLabel").textContent = S.timeLabel;
  byId("sizeLabel").textContent = S.sizeLabel;
  byId("aboutTitle").textContent = S.about;
  byId("compatTitle").textContent = S.pluginsNav;
  byId("scoresTitle").textContent = S.scores;
  byId("gridTitle").textContent = S.allGames;
  byId("playLabel").textContent = S.play;
  byId("propertiesBtn").title = S.properties;

  const sortOptions = byId("gridSort").options;
  sortOptions[0].textContent = S.sortPlaytime;
  sortOptions[1].textContent = S.sortName;
  sortOptions[2].textContent = S.sortLast;
}
