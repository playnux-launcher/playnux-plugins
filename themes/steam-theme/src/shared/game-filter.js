// Library filtering and sorting shared by List, Grid, and Big Picture.
//
// The rules (favorites, recent, installed, non-Steam) live in the shared
// runtime; this file only binds them to the current library snapshot.
const { matchesFilter: filterMatches, sortGames, filterGames: filterSnapshot } = window.PlaynuxTheme.data;

const matchesFilter = (game, filterName) => filterName === "other"
  ? !/steam/i.test(game.source || "")
  : filterMatches(game, filterName);

function sortedGames(games, sortMode) {
  return sortGames(games, sortMode, locale);
}

function filterGames(filterName, searchTerm) {
  return filterSnapshot(state.games, { filter: filterName, query: searchTerm, locale });
}
