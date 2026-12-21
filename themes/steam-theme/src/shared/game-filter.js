// Sorting helpers shared by List, Grid, and Big Picture.
//
// Filtering and searching are done by Core through theme.getGames(); the
// screen keeps only the current result page and sorts it for presentation.
const { matchesFilter: filterMatches, sortGames } = window.PlaynuxTheme.data;

const matchesFilter = (game, filterName) => filterName === "other"
  ? !/steam/i.test(game.source || "")
  : filterMatches(game, filterName);

function sortedGames(games, sortMode) {
  return sortGames(games, sortMode, locale);
}

function filterGames() {
  return state.games;
}
