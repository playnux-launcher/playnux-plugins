// Recent shelf, library grid, and selected-game summary for Big Picture.
const recentCards = new Map();
const preloadedArtwork = new Map();
let bigPictureGridArtworkObserver = null;
let previousShelfSelectionId = "";
let shelfScrollFrame = 0;
let shelfScrollTarget = 0;
let shelfScrollLastFrame = 0;

function animateShelfScroll(target) {
  const max = Math.max(0, recentRow.scrollWidth - recentRow.clientWidth);
  const end = Math.max(0, Math.min(max, target));
  if (document.documentElement.hasAttribute("data-reduced-motion")) {
    cancelAnimationFrame(shelfScrollFrame);
    shelfScrollFrame = 0;
    recentRow.scrollLeft = end;
    return;
  }
  shelfScrollTarget = end;
  if (shelfScrollFrame) return;
  shelfScrollLastFrame = performance.now();
  const tick = (now) => {
    const elapsed = Math.max(1, now - shelfScrollLastFrame);
    shelfScrollLastFrame = now;
    const progress = 1 - Math.exp(-elapsed / 60);
    const remaining = shelfScrollTarget - recentRow.scrollLeft;
    if (Math.abs(remaining) < .7) {
      recentRow.scrollLeft = shelfScrollTarget;
      shelfScrollFrame = 0;
      return;
    }
    recentRow.scrollLeft += remaining * progress;
    shelfScrollFrame = requestAnimationFrame(tick);
  };
  shelfScrollFrame = requestAnimationFrame(tick);
}

function preloadUpcomingArtwork(games, selectedGameId, radius = 2) {
  const index = games.findIndex((game) => game.id === selectedGameId);
  if (index < 0) return;
  const upcoming = [games[index]];
  for (let distance = 1; distance <= radius; distance++) {
    if (games[index + distance]) upcoming.push(games[index + distance]);
    if (games[index - distance]) upcoming.push(games[index - distance]);
  }
  for (const game of upcoming) {
    const source = game.background || game.cover;
    const urls = [thumbnailURL(source, game.background ? "banner" : "cover")];
    for (const url of urls) {
      if (!url || preloadedArtwork.has(url)) continue;
      const image = new Image();
      image.decoding = "async";
      image.fetchPriority = "low";
      image.src = url;
      image.decode?.().catch(() => {});
      preloadedArtwork.set(url, image);
      while (preloadedArtwork.size > 5) preloadedArtwork.delete(preloadedArtwork.keys().next().value);
    }
  }
}

function recentGames() {
  const played = state.games.filter((game) => Boolean(game.lastActivity) || playCount(game) > 0 || game.playtime > 0);
  return sortedGames(played, "last").slice(0, 10);
}

function gridFilterGames() {
  return sortedGames(filterGames(bigPictureFilter, bigPictureQuery), "name");
}

// Shelf cards are reused across renders so selecting a game animates the width
// of the existing card instead of rebuilding the whole row.
function recentCard(game, isSelected) {
  let card = recentCards.get(game.id);
  if (!card) {
    card = element("button", "recent-card");
    card.type = "button";
    card.dataset.gameId = game.id;
    card.addEventListener("click", () => {
      selectGame(game.id);
      openBigPicture("home", true);
    });
    recentCards.set(game.id, card);
  }
  card.title = game.name;
  card.classList.toggle("selected", isSelected);
  card.classList.toggle("has-banner", Boolean(game.background && game.background !== game.cover));
  const art = isSelected ? (game.background || game.cover || "") : (game.cover || game.background || "");
  if (card.dataset.art !== art) {
    card.dataset.art = art;
    if (art) setBackgroundArtwork(card, art, isSelected ? "banner" : "cover");
    else card.style.backgroundImage = "none";
  }
  const logo = card.querySelector(".recent-logo");
  const logoText = card.querySelector(".recent-logo-text");
  // Games whose logo is the same file as the backdrop would show it twice.
  const showLogo = isSelected && game.logo && game.logo !== game.background && game.logo !== game.cover;
  if (showLogo) {
    if (logo) {
      if (logo.dataset.source !== game.logo) {
        logo.dataset.source = game.logo;
        loadImageArtwork(logo, game.logo, "logo", () => {
          if (logo.isConnected) logo.replaceWith(element("div", "recent-logo-text", displayName(game.name)));
        });
      }
    } else {
      const image = element("img", "recent-logo");
      image.dataset.source = game.logo;
      image.alt = "";
      image.loading = "eager";
      image.decoding = "async";
      image.fetchPriority = "high";
      loadImageArtwork(image, game.logo, "logo", () => {
        if (image.isConnected) image.replaceWith(element("div", "recent-logo-text", displayName(game.name)));
      });
      card.append(image);
    }
    logoText?.remove();
  } else if (isSelected && game.logo === (game.background || game.cover)) {
    logo?.remove();
    logoText?.remove();
  } else if (isSelected) {
    logo?.remove();
    if (logoText) logoText.textContent = game.name;
    else card.append(element("div", "recent-logo-text", game.name));
  } else {
    logo?.remove();
    logoText?.remove();
  }
  return card;
}

function renderRecentShelf() {
  const games = recentGames();
  preloadUpcomingArtwork(games, selectedId, 1);
  const gameIds = new Set(games.map((game) => game.id));
  for (const [id, card] of recentCards) {
    if (!gameIds.has(id)) {
      card.remove();
      recentCards.delete(id);
    }
  }
  const nodes = games.map((game) => recentCard(game, game.id === selectedId));
  if (nodes.some((node, index) => recentRow.children[index] !== node)) {
    recentRow.replaceChildren(...nodes);
  }
  const previousIndex = games.findIndex((game) => game.id === previousShelfSelectionId);
  const selectedIndex = games.findIndex((game) => game.id === selectedId);
  const previousId = previousShelfSelectionId;
  const direction = previousShelfSelectionId && selectedIndex >= 0
    ? Math.sign(selectedIndex - previousIndex)
    : 0;
  previousShelfSelectionId = selectedId;
  requestAnimationFrame(() => keepShelfPeek(direction, previousId, previousIndex, selectedIndex));
}

// While the user is moving through games, update only selection and scroll.
// Artwork, text, trailer and plugin detail work is committed after input rests.
function renderBigPictureSelection() {
  const games = recentGames();
  const previousIndex = games.findIndex((game) => game.id === previousShelfSelectionId);
  const selectedIndex = games.findIndex((game) => game.id === selectedId);
  const previousId = previousShelfSelectionId;
  const direction = previousId && selectedIndex >= 0 ? Math.sign(selectedIndex - previousIndex) : 0;
  previousShelfSelectionId = selectedId;
  recentRow.querySelectorAll(".recent-card").forEach((card) => {
    card.classList.toggle("selected", card.dataset.gameId === selectedId);
  });
  bigPictureGrid.querySelectorAll(".bp-grid-card").forEach((card) => {
    card.classList.toggle("selected", card.dataset.gameId === selectedId);
  });
  requestAnimationFrame(() => keepShelfPeek(direction, previousId, previousIndex, selectedIndex));
}

function keepShelfPeek(direction, previousId, previousIndex, selectedIndex) {
  if (!direction && previousId) return;
  const selectedCard = recentRow.querySelector(".recent-card.selected");
  if (!selectedCard) return;
  const row = recentRow.getBoundingClientRect();
  const card = selectedCard.getBoundingClientRect();
  const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  const compact = window.innerWidth <= 850;
  const finalWidth = compact
    ? Math.min(window.innerWidth * .5616, Math.max(rem * 12.96, Math.min(window.innerWidth * .4896, rem * 24.48)))
    : Math.min(window.innerWidth * .5184, Math.max(rem * 15.84, Math.min(window.innerWidth * .3096, rem * 40.32)));
  const normalWidth = compact
    ? Math.max(rem * 5.95, Math.min(window.innerWidth * .102, rem * 7.65))
    : Math.max(rem * 6.8, Math.min(window.innerWidth * .0935, rem * 10.2));
  const previousCard = recentCards.get(previousId);
  const previousWidth = previousCard?.getBoundingClientRect().width || finalWidth;
  const previousShift = previousId && previousIndex < selectedIndex ? normalWidth - previousWidth : 0;
  const predictedLeft = card.left + previousShift;
  const targetLeft = row.left + (row.width - finalWidth) / 2;
  animateShelfScroll(recentRow.scrollLeft + predictedLeft - targetLeft);
}

function tabCounts() {
  return {
    all: state.games.length,
    installed: state.games.filter((game) => game.installed).length,
    favorites: state.games.filter((game) => game.favorite).length,
    other: state.games.filter((game) => matchesFilter(game, "other")).length,
  };
}

function renderGridCards() {
  const games = gridFilterGames();
  preloadUpcomingArtwork(games, selectedId, 2);
  bigPictureGridArtworkObserver?.disconnect();
  bigPictureGridArtworkObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const poster = entry.target;
        observer.unobserve(poster);
        if (poster.dataset.artwork) setBackgroundArtwork(poster, poster.dataset.artwork, "cover");
      }
    }, { root: bigPictureGrid.parentElement, rootMargin: "500px 300px", threshold: 0.01 })
    : null;
  bigPictureGrid.replaceChildren(...games.map((game) => {
    const card = element("button", `bp-grid-card ${game.installed ? "is-installed" : "is-uninstalled"}${game.id === selectedId ? " selected" : ""}`);
    card.type = "button";
    card.dataset.gameId = game.id;
    card.title = game.name;
    const poster = element("div", "poster");
    if (game.cover || game.background) {
      poster.dataset.artwork = game.cover || game.background;
      if (bigPictureGridArtworkObserver) bigPictureGridArtworkObserver.observe(poster);
      else setBackgroundArtwork(poster, poster.dataset.artwork, "cover");
    }
    else {
      poster.classList.add("poster-fallback");
      poster.textContent = initials(game.name);
    }
    card.append(poster);
    card.addEventListener("click", () => selectGame(game.id));
    return card;
  }));
  if (!games.length) bigPictureGrid.append(element("p", "plugin-note", S.emptyFilter));
}

// Single entry point the app state calls for this screen. The settings drawer
// redraws itself from settingsRows() when it opens, so it needs no work here.
function renderBigPicture(selectionOnly = false) {
  rememberBigPictureSelection();
  byId("homeTab").classList.toggle("active", bigPictureMode === "home");
  byId("libraryTab").classList.toggle("active", bigPictureMode === "grid" && bigPictureFilter === "all");
  byId("installedTab").classList.toggle("active", bigPictureMode === "grid" && bigPictureFilter === "installed");
  byId("favoritesTab").classList.toggle("active", bigPictureMode === "grid" && bigPictureFilter === "favorites");
  const recent = recentGames();
  const game = selected();
  byId("bpGridTitle").textContent = bigPictureFilter === "installed"
    ? S.installedUpper
    : bigPictureFilter === "favorites" ? S.favoritesUpper : S.allGamesUpper;
  const counts = tabCounts();
  byId("bpAllCount").textContent = String(counts.all);
  byId("bpInstalledCount").textContent = String(counts.installed);
  byId("bpFavoritesCount").textContent = String(counts.favorites);
  byId("bpOtherCount").textContent = String(counts.other);
  document.querySelectorAll("[data-bp-filter]").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.bpFilter === bigPictureFilter);
  });
  renderRecentShelf();

  if (game) {
    setBigPictureArt(game.background || game.cover);
    byId("bpTitle").textContent = displayName(game.name);
    byId("bpSub").textContent = `${S.lastPlayedLine}: ${lastPlayed(game.lastActivity)} · ${hours(game.playtime)}`;
    byId("bpPlayLabel").textContent = primaryLabel(game);
    byId("bpPlay").disabled = primaryDisabled(game);
    byId("bpPlay").classList.toggle("install-action", Boolean(!game.capabilities?.launch && game.capabilities?.install));
    byId("bpPlay").classList.toggle("unavailable-action", Boolean(primaryDisabled(game) && !game.capabilities?.install));
  } else {
    byId("bpTitle").textContent = S.emptyLibrary;
    byId("bpSub").textContent = "";
    byId("bpPlayLabel").textContent = S.unavailable;
    byId("bpPlay").disabled = true;
    byId("bpPlay").classList.remove("install-action");
    byId("bpPlay").classList.add("unavailable-action");
    setBigPictureArt("");
  }
  syncBigPictureTrailer(game);
  if (selectionOnly) {
    bigPictureGrid.querySelectorAll(".bp-grid-card").forEach((card) => {
      card.classList.toggle("selected", card.dataset.gameId === selectedId);
    });
  } else {
    renderGridCards();
  }

  // Keep the selected card visible in the current view.
  if (bigPictureMode === "grid" && recent.length) {
    requestAnimationFrame(() => bigPictureGrid.querySelector(".bp-grid-card.selected")?.scrollIntoView({
      block: "center",
      inline: "nearest",
      behavior: document.documentElement.hasAttribute("data-reduced-motion") ? "auto" : "smooth",
    }));
  }
}
