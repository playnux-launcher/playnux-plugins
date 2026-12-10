// Library filtering and sorting shared by List, Grid, and Big Picture.
function matchesFilter(game, filterName) {
  switch (filterName) {
    case "favorites": return Boolean(game.favorite);
    case "recent": return Boolean(game.lastActivity) || playCount(game) > 0;
    case "installed": return Boolean(game.installed);
    case "other": return !/steam/i.test(game.source || "");
    default: return true;
  }
}

function sortedGames(games, sortMode) {
  const copy = games.slice();
  if (sortMode === "name") copy.sort((left, right) => String(left.name).localeCompare(String(right.name), locale));
  else if (sortMode === "last") copy.sort((left, right) => new Date(right.lastActivity || 0) - new Date(left.lastActivity || 0));
  else copy.sort((left, right) => (Number(right.playtime) || 0) - (Number(left.playtime) || 0));
  return copy;
}

function filterGames(filterName, searchTerm) {
  const needle = String(searchTerm || "").trim().toLowerCase();
  return state.games.filter((game) => {
    if (!matchesFilter(game, filterName)) return false;
    return !needle || String(game.name).toLowerCase().includes(needle);
  });
}
