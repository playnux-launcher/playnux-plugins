// Library interactions: search, filters, actions, view switch, and sorting.
byId("search").addEventListener("input", (event) => {
  query = event.target.value;
  renderRail();
  renderGrid();
});

byId("search").addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  query = "";
  byId("search").value = "";
  renderRail();
  renderGrid();
  byId("search").blur();
});

byId("railHomeBtn")?.addEventListener("click", () => {
  filter = "all";
  readyOnly = false;
  query = "";
  setView("grid");
});

byId("railGridBtn")?.addEventListener("click", () => setView("grid"));

byId("railFilterSelect")?.addEventListener("change", (event) => {
  filter = event.target.value || "all";
  const firstMatch = railGamesList()[0];
  if (firstMatch && !railGamesList().some((game) => game.id === selectedId)) {
    selectGame(firstMatch.id);
  }
  render();
});

byId("railReadyBtn")?.addEventListener("click", () => {
  readyOnly = !readyOnly;
  const matches = railGamesList();
  if (matches.length && !matches.some((game) => game.id === selectedId)) {
    selectGame(matches[0].id);
  }
  render();
});

byId("railSortBtn")?.addEventListener("click", () => {
  railSort = railSort === "name" ? "last" : "name";
  renderRail();
});

const playMenuBtn = byId("playMenuBtn");
const playMenu = byId("playMenu");
if (playMenuBtn && playMenu) {
  playMenuBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = playMenu.hidden;
    playMenu.hidden = !willOpen;
    playMenuBtn.setAttribute("aria-expanded", String(willOpen));
  });
  document.addEventListener("click", () => {
    playMenu.hidden = true;
    playMenuBtn.setAttribute("aria-expanded", "false");
  });
  byId("playMenuPrimary")?.addEventListener("click", primaryAction);
  byId("playMenuProperties")?.addEventListener("click", requestProperties);
  byId("playMenuUninstall")?.addEventListener("click", () => {
    const game = selected();
    if (game) sendAction("uninstall", game.id);
  });
}

byId("listBtn").addEventListener("click", () => setView("list"));
byId("gridBtn").addEventListener("click", () => setView("grid"));
byId("playBtn").addEventListener("click", primaryAction);
byId("propertiesBtn").addEventListener("click", requestProperties);
byId("infoBtn")?.addEventListener("click", () => {
  byId("description")?.closest(".details")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

byId("linkSteamGridDB")?.addEventListener("click", () => {
  byId("compat")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
byId("linkProtonDB")?.addEventListener("click", () => {
  byId("compat")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
byId("linkRunner")?.addEventListener("click", requestProperties);
byId("linkFolder")?.addEventListener("click", requestProperties);
byId("linkProperties")?.addEventListener("click", requestProperties);

byId("favoriteBtn").addEventListener("click", () => {
  const game = selected();
  if (!game || favoritePending) return;
  favoritePending = true;
  renderList();
  sendToHost("action", { action: "favorite", gameId: game.id, favorite: !game.favorite });
});

byId("gridSort").addEventListener("change", (event) => {
  sort = event.target.value;
  renderGrid();
});
