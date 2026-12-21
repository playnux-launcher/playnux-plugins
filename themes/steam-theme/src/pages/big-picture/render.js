// Recent shelf, library grid, and selected-game summary for Big Picture.
const recentCards = new Map();
const bigPictureGridCards = new Map();
let bigPictureGridArtworkObserver = null;
let previousShelfSelectionId = "";
let shelfScrollFrame = 0;
let shelfScrollTarget = 0;
let shelfScrollLastFrame = 0;
const ARTWORK_REVEAL_TIMEOUT_MS = 4000;

function animateShelfScroll(target) {
  const max = Math.max(0, recentRow.scrollWidth - recentRow.clientWidth);
  const end = Math.max(0, Math.min(max, target));
  if (document.documentElement.hasAttribute("data-reduced-effects")) {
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
    // Keep the selection in motion for a few frames so the carousel reads as
    // a continuous slide instead of snapping to its final scroll position.
    const progress = 1 - Math.exp(-elapsed / 92);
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

function recentGames() {
  return state.recentGames;
}

function gridFilterGames() {
  return state.games;
}

function loadRecentLogo(image, source, name) {
  loadImageArtwork(image, source, "logo", () => {
    if (!image.isConnected) return;
    const fallback = element("div", "recent-logo-text", displayName(name));
    fallback.dataset.logoSource = source;
    image.replaceWith(fallback);
  });
}

function flushPendingRecentLogos(root) {
  root.querySelectorAll(".recent-logo[data-logo-pending]").forEach((image) => {
    if (!image.isConnected) return;
    const source = image.dataset.logoPending;
    const name = image.dataset.logoName || "";
    delete image.dataset.logoPending;
    delete image.dataset.logoName;
    loadRecentLogo(image, source, name);
  });
}

// Shelf cards are reused across renders so selecting a game animates the width
// of the existing card instead of rebuilding the whole row.
function recentCard(game, isSelected) {
  let card = recentCards.get(game.id);
  if (!card) {
    card = element("button", "recent-card");
    card.type = "button";
    card.dataset.gameId = game.id;
    const artFront = element("span", "recent-art recent-art-front");
    const artBack = element("span", "recent-art recent-art-back");
    artFront.setAttribute("aria-hidden", "true");
    artBack.setAttribute("aria-hidden", "true");
    card.append(artFront, artBack);
    card.dataset.artLayer = "front";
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
  const role = isSelected ? "banner-hd" : "cover";
  if (card.dataset.art !== art || card.dataset.artRole !== role) {
    const front = card.querySelector(".recent-art-front");
    const back = card.querySelector(".recent-art-back");
    const current = card.dataset.artLayer === "back" ? back : front;
    const incoming = card.dataset.artLayer === "back" ? front : back;
    const safeArt = art ? safeArtworkURL(art) : "";
    card.dataset.art = art;
    card.dataset.artRole = role;
    if (!safeArt) {
      // Invalidate any pending probe as well as clearing the visible layers.
      setBackgroundArtwork(current, "", role);
      setBackgroundArtwork(incoming, "", role);
      current.classList.remove("is-visible");
      incoming.classList.remove("is-visible");
    } else {
      // The visible layer is the old cover thumbnail. Do not stretch it into
      // the selected banner while the Core creates/loads the new size from
      // `safeArt` (the original artwork URL).
      current.classList.remove("is-visible");
      const alreadyLoaded = incoming.dataset.artworkSource === safeArt
        && incoming.dataset.artworkRole === role
        && incoming.dataset.artworkOptimized === "true"
        && incoming.style.backgroundImage
        && incoming.style.backgroundImage !== "none";
      if (!alreadyLoaded) {
        incoming.style.backgroundImage = "none";
        if (incoming.dataset.artworkRole !== role) delete incoming.dataset.artworkSource;
      }
      incoming.dataset.artworkRole = role;
      setBackgroundArtwork(incoming, safeArt, role);
      const isCurrentArtwork = () => card.isConnected
        && card.dataset.art === art
        && card.dataset.artRole === role
        && incoming.dataset.artworkSource === safeArt
        && incoming.dataset.artworkRole === role;
      const reveal = () => {
        if (!isCurrentArtwork()) return;
        requestAnimationFrame(() => {
          if (!isCurrentArtwork()) return;
          incoming.classList.add("is-visible");
          current.classList.remove("is-visible");
          card.dataset.artLayer = card.dataset.artLayer === "back" ? "front" : "back";
        });
      };
      if (alreadyLoaded) reveal();
      else {
        const startedAt = performance.now();
        const poll = (now) => {
          if (!isCurrentArtwork()) return;
          if (incoming.dataset.artworkOptimized === "true"
            && incoming.style.backgroundImage
            && incoming.style.backgroundImage !== "none") reveal();
          else if (now - startedAt < ARTWORK_REVEAL_TIMEOUT_MS) requestAnimationFrame(poll);
        };
        requestAnimationFrame(poll);
      }
    }
  }
  const logo = card.querySelector(".recent-logo");
  const logoText = card.querySelector(".recent-logo-text");
  // Games whose logo is the same file as the backdrop would show it twice.
  const showLogo = isSelected && game.logo && game.logo !== game.background && game.logo !== game.cover;
  if (showLogo) {
    if (logo) {
      if (logo.dataset.source !== game.logo) {
        logo.dataset.source = game.logo;
        loadRecentLogo(logo, game.logo, game.name);
      }
      logoText?.remove();
    } else if (logoText?.dataset.logoSource !== game.logo) {
      logoText?.remove();
      const image = element("img", "recent-logo");
      image.dataset.source = game.logo;
      image.alt = "";
      image.loading = "eager";
      image.decoding = "async";
      image.fetchPriority = "high";
      card.append(image);
      if (card.isConnected) loadRecentLogo(image, game.logo, game.name);
      else {
        image.dataset.logoPending = game.logo;
        image.dataset.logoName = game.name;
      }
    }
  } else if (isSelected && game.logo === (game.background || game.cover)) {
    logo?.remove();
    logoText?.remove();
  } else if (isSelected) {
    logo?.remove();
    if (logoText) logoText.textContent = game.name;
    else card.append(element("div", "recent-logo-text", game.name));
  } else {
    // Keep each card's logo image node warm while it is not selected. The CSS
    // hides it; retaining the node avoids re-requesting the same logo on every
    // selection change in the recent shelf.
    logoText?.remove();
  }
  return card;
}

function renderRecentShelf() {
  const games = recentGames();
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
  flushPendingRecentLogos(recentRow);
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
    all: state.counts.all,
    installed: state.counts.installed,
    favorites: state.counts.favorites,
    other: state.counts.other,
  };
}

function renderGridCards() {
  const games = gridFilterGames();
  bigPictureGridArtworkObserver = "IntersectionObserver" in window
    ? bigPictureGridArtworkObserver || new IntersectionObserver((entries, observer) => {
      for (const entry of entries) {
        const poster = entry.target;
        if (!poster.isConnected) { observer.unobserve(poster); continue; }
        setBackgroundArtwork(poster, entry.isIntersecting ? poster.dataset.artwork : "", "cover");
      }
    }, { root: bigPictureGrid.parentElement, rootMargin: "300px 0px", threshold: 0.01 })
    : null;
  const ids = new Set(games.map((game) => game.id));
  for (const [id, card] of bigPictureGridCards) {
    if (ids.has(id)) continue;
    const poster = card.querySelector(".poster");
    if (poster) bigPictureGridArtworkObserver?.unobserve(poster);
    card.remove();
    bigPictureGridCards.delete(id);
  }
  const nodes = games.map((game) => {
    let card = bigPictureGridCards.get(game.id);
    if (!card) {
      card = element("button", "bp-grid-card");
      card.type = "button";
      card.dataset.gameId = game.id;
      const poster = element("div", "poster");
      card.append(poster);
      card.addEventListener("click", () => selectGame(card.dataset.gameId));
      bigPictureGridCards.set(game.id, card);
    }
    card.classList.toggle("is-installed", Boolean(game.installed));
    card.classList.toggle("is-uninstalled", !game.installed);
    card.classList.toggle("selected", game.id === selectedId);
    card.title = game.name;
    const poster = card.querySelector(".poster");
    const artwork = game.cover || game.background || "";
    if (poster.dataset.artwork !== artwork) {
      poster.dataset.artwork = artwork;
      if (artwork) {
        poster.classList.remove("poster-fallback");
        poster.textContent = "";
        if (bigPictureGridArtworkObserver) bigPictureGridArtworkObserver.observe(poster);
        else setBackgroundArtwork(poster, artwork, "cover");
      } else {
        bigPictureGridArtworkObserver?.unobserve(poster);
        setBackgroundArtwork(poster, "", "cover");
        poster.classList.add("poster-fallback");
        poster.textContent = initials(game.name);
      }
    } else if (!artwork && poster.textContent !== initials(game.name)) {
      poster.textContent = initials(game.name);
    }
    return card;
  });
  const empty = bigPictureGrid.querySelector(":scope > .plugin-note");
  if (!games.length) {
    if (!empty) bigPictureGrid.append(element("p", "plugin-note", S.emptyFilter));
  } else empty?.remove();
  if (nodes.some((node, index) => bigPictureGrid.children[index] !== node)) {
    const focusedID = bigPictureGrid.contains(document.activeElement) ? document.activeElement.dataset.gameId : "";
    bigPictureGrid.replaceChildren(...nodes);
    if (focusedID) bigPictureGrid.querySelector(`[data-game-id="${CSS.escape(focusedID)}"]`)?.focus({ preventScroll: true });
  }
}

function renderBigPictureItems(changed) {
  if (!Array.isArray(changed) || !changed.length) return;
  const updated = new Map(changed.map((game) => [game.id, game]));
  for (const [id, card] of recentCards) {
    const game = updated.get(id);
    if (game) recentCard(game, id === selectedId);
  }
  for (const [id, card] of bigPictureGridCards) {
    const game = updated.get(id);
    if (!game) continue;
    card.classList.toggle("is-installed", Boolean(game.installed));
    card.classList.toggle("is-uninstalled", !game.installed);
    card.classList.toggle("selected", id === selectedId);
    card.title = game.name;
    const poster = card.querySelector(".poster");
    const artwork = game.cover || game.background || "";
    if (poster.dataset.artwork !== artwork) {
      poster.dataset.artwork = artwork;
      if (artwork && bigPictureGridArtworkObserver) {
        bigPictureGridArtworkObserver.unobserve(poster);
        bigPictureGridArtworkObserver.observe(poster);
      } else setBackgroundArtwork(poster, artwork, "cover");
    }
    if (!artwork) {
      poster.classList.add("poster-fallback");
      poster.textContent = initials(game.name);
    }
  }
}

// Single entry point the app state calls for this screen. The settings drawer
// redraws itself from settingsRows() when it opens, so it needs no work here.
function renderBigPicture(selectionOnly = false) {
  if (state.surface !== "big-picture" && !bigPictureRoot.classList.contains("open")) return;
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
      behavior: document.documentElement.hasAttribute("data-reduced-effects") ? "auto" : "smooth",
    }));
  }
}
