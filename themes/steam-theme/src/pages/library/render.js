// List and Grid renderers for the library screen.
//
// Every value is inserted with textContent; the only stylesheet value is the
// artwork URL, sanitized by safeArtworkURL.
let readyOnly = false;
let railSort = "name";
const collapsedRailGroups = new Set();
const railGameRows = new Map();
let backgroundArtworkRequestID = 0;
let railArtworkObserver = null;
let backgroundArtworkObserver = null;
const pendingBackgroundArtwork = new WeakMap();

function railGamesList() {
  const filtered = state.games.filter((game) => {
    if (filter !== "all" && !matchesFilter(game, filter)) return false;
    if (readyOnly && !game.installed) return false;
    return !query.trim() || String(game.name).toLowerCase().includes(query.trim().toLowerCase());
  });
  return sortedGames(filtered, railSort);
}

function thumbnailURL(sourceUrl, role, elementNode) {
  return artworkThumbnailURL(sourceUrl, role, elementNode);
}

function loadImageArtwork(image, sourceUrl, role, onFailure) {
  loadArtwork(image, sourceUrl, role, onFailure);
}

function setBackgroundArtwork(node, sourceUrl, role) {
  const source = safeArtworkURL(sourceUrl);
  if (node.dataset.artworkSource === source
    && (node.dataset.thumbnailPending === "true"
      || (node.style.backgroundImage && node.dataset.artworkOptimized !== "false"))) return;
  node.dataset.artworkSource = source;
  node.dataset.artworkOptimized = "false";
  const requestID = String(++backgroundArtworkRequestID);
  node.dataset.artworkRequest = requestID;
  delete node.dataset.thumbnailPending;
  if (!source) {
    pendingBackgroundArtwork.delete(node);
    backgroundArtworkObserver?.unobserve(node);
    setArtwork(node, "");
    return;
  }
  const thumbnail = thumbnailURL(source, role, node);
  node.dataset.artworkURL = thumbnail;
  if (thumbnail === source) {
    setArtwork(node, "");
    pendingBackgroundArtwork.set(node, { source, role });
    observeBackgroundArtwork(node);
    return;
  }
  pendingBackgroundArtwork.set(node, { source, role });
  observeBackgroundArtwork(node);

  // CSS backgrounds have no error event. Probe the optimized local file once,
  // then let the browser reuse its HTTP cache for the visible background.
  const probe = new Image();
  probe.decoding = "async";
  probe.fetchPriority = "high";
  probe.onload = () => {
    if (node.dataset.artworkSource !== source || node.dataset.artworkRequest !== requestID) return;
    delete node.dataset.thumbnailPending;
    node.dataset.artworkOptimized = "true";
    setArtwork(node, thumbnail);
  };
  probe.onerror = () => {
    if (node.dataset.artworkSource !== source || node.dataset.artworkRequest !== requestID) return;
    delete node.dataset.thumbnailPending;
    node.dataset.artworkOptimized = "true";
    setArtwork(node, source);
  };
  node.dataset.thumbnailPending = "true";
  probe.src = thumbnail;
}

function observeBackgroundArtwork(node) {
  backgroundArtworkObserver ??= new ResizeObserver((entries) => {
    for (const entry of entries) {
      const target = entry.target;
      const pending = pendingBackgroundArtwork.get(target);
      if (!pending) continue;
      if (!target.isConnected) {
        pendingBackgroundArtwork.delete(target);
        backgroundArtworkObserver?.unobserve(target);
        continue;
      }
      const desired = thumbnailURL(pending.source, pending.role, target);
      if (desired === target.dataset.artworkURL) continue;
      target.dataset.artworkOptimized = "false";
      delete target.dataset.thumbnailPending;
      setBackgroundArtwork(target, pending.source, pending.role);
    }
  });
  backgroundArtworkObserver.observe(node);
}

function iconNode(game) {
  if (game.icon) {
    const image = element("img", "mini");
    image.alt = "";
    image.decoding = "async";
    image.fetchPriority = "low";
    image.dataset.iconSource = game.icon;
    observeRailIcon(image, game.icon, game.name);
    return image;
  }
  return iconFallback(game.name);
}

function observeRailIcon(image, source, name) {
  if (typeof IntersectionObserver !== "function") {
    loadRailIcon(image, source, name);
    return;
  }
  if (!railArtworkObserver) {
    railArtworkObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const target = entry.target;
        if (!target.isConnected) { railArtworkObserver.unobserve(target); continue; }
        if (entry.isIntersecting) loadRailIcon(target, target.dataset.iconSource, target.closest(".game")?.title || name);
        else {
          delete target.dataset.iconRequested;
          loadImageArtwork(target, "", "icon");
        }
      }
    }, { root: document.querySelector(".rail"), rootMargin: "180px 0px" });
  }
  railArtworkObserver.observe(image);
}

function loadRailIcon(image, source, name) {
  if (!source || image.dataset.iconRequested === source) return;
  image.dataset.iconRequested = source;
  loadImageArtwork(image, source, "icon", () => {
    if (!image.isConnected) return;
    const fallback = iconFallback(name);
    fallback.dataset.iconFallbackFor = source;
    image.replaceWith(fallback);
  });
}

function iconFallback(name) {
  return element("span", "mini mini-fallback", initials(name));
}

function logoNode(game) {
  if (game.logo) {
    const image = element("img");
    image.alt = game.name;
    // This image is in the visible hero; lazy-loading it makes the most
    // prominent artwork wait behind off-screen covers in the library grid.
    image.loading = "eager";
    image.decoding = "async";
    image.fetchPriority = "high";
    loadImageArtwork(image, game.logo, "logo", () => {
      if (image.isConnected) image.replaceWith(element("div", "logo-text", displayName(game.name).toUpperCase()));
    });
    return image;
  }
  return element("div", "logo-text", displayName(game.name).toUpperCase());
}

function factsInto(node, pairs) {
  node.replaceChildren();
  for (const [label, value] of pairs) {
    if (!value) continue;
    node.append(element("span", "", label), element("b", "", value));
  }
}

// Page chrome: the view switch, the search box, and the library count. It is
// part of the library screen, not of the shared snapshot.
function renderChrome() {
  // The shared runtime applies `--theme-scale` from the state message.
  document.body.classList.toggle("listmode", view === "list");
  document.body.classList.toggle("gridmode", view === "grid");
  byId("listBtn").classList.toggle("active", view === "list");
  byId("gridBtn").classList.toggle("active", view === "grid");
  byId("search").value = query;
  byId("topStatus").textContent = S.gamesCount.replace("{0}", number(state.games.length, 0));
}

function buildRailGroups(games) {
  const groups = [];
  if (filter === "all") {
    const favorites = games.filter((game) => game.favorite);
    if (favorites.length) {
      groups.push({ key: "favorites", label: S.favoritesUpper, games: favorites });
    }
    const byCategory = new Map();
    for (const game of games) {
      for (const category of game.categories || []) {
        const name = String(category || "").trim();
        if (!name) continue;
        if (!byCategory.has(name)) byCategory.set(name, []);
        byCategory.get(name).push(game);
      }
    }
    const categoryNames = [...byCategory.keys()].sort((a, b) => a.localeCompare(b, locale));
    for (const name of categoryNames) {
      groups.push({ key: `cat:${name}`, label: name.toUpperCase(), games: byCategory.get(name) });
    }
    groups.push({ key: "all", label: S.allGamesUpper, games });
    return groups;
  }
  const filterLabels = {
    favorites: S.favoritesUpper,
    recent: S.recent.toUpperCase(),
    installed: S.installedUpper,
    other: S.otherUpper,
  };
  groups.push({ key: `filter:${filter}`, label: filterLabels[filter] || S.allGamesUpper, games });
  return groups;
}

function railGameButton(game, groupKey) {
  const rowKey = `${groupKey}\0${game.id}`;
  let button = railGameRows.get(rowKey);
  if (!button) {
    button = element("button", "game");
    button.type = "button";
    button.dataset.gameId = game.id;
    button.addEventListener("click", () => {
      selectGame(button.dataset.gameId);
      if (view !== "list") setView("list");
    });
    railGameRows.set(rowKey, button);
  }
  button.className = `game${game.id === selectedId ? " selected" : ""}${game.installed ? " is-installed" : " is-uninstalled"}`;
  button.title = game.name;
  const currentIcon = button.querySelector(".mini");
  const iconSource = game.icon || "";
  if (iconSource) {
    const sameLoadedOrPendingImage = currentIcon?.tagName === "IMG" && currentIcon.dataset.iconSource === iconSource;
    const sameFailedImage = currentIcon?.dataset.iconFallbackFor === iconSource;
    if (!sameLoadedOrPendingImage && !sameFailedImage) {
      if (currentIcon) railArtworkObserver?.unobserve(currentIcon);
      currentIcon?.replaceWith(iconNode(game));
      if (!currentIcon) button.append(iconNode(game));
    }
  } else if (currentIcon?.tagName === "IMG") {
    railArtworkObserver?.unobserve(currentIcon);
    currentIcon.replaceWith(iconFallback(game.name));
  } else if (currentIcon) {
    currentIcon.textContent = initials(game.name);
  } else {
    button.append(iconFallback(game.name));
  }
  let name = button.querySelector(".game-name");
  if (!name) {
    name = element("span", "game-name", game.name);
    button.append(name);
  } else if (name.textContent !== game.name) name.textContent = game.name;
  return button;
}

function renderRail() {
  const homeBtn = byId("railHomeBtn");
  if (homeBtn) homeBtn.classList.toggle("active", view === "grid");

  const filterSelect = byId("railFilterSelect");
  if (filterSelect) filterSelect.value = filter;

  const readyBtn = byId("railReadyBtn");
  if (readyBtn) {
    readyBtn.classList.toggle("active", readyOnly);
    readyBtn.setAttribute("aria-pressed", String(readyOnly));
  }

  const sortBtn = byId("railSortBtn");
  if (sortBtn) {
    const byRecent = railSort === "last";
    sortBtn.classList.toggle("active", byRecent);
    sortBtn.setAttribute("aria-pressed", String(byRecent));
    sortBtn.title = `${S.sortBy}: ${byRecent ? S.sortLast : S.sortName}`;
  }

  const games = railGamesList();
  const searching = Boolean(query.trim());
  const groups = buildRailGroups(games);
  const nodes = [];
  const visibleRowKeys = new Set();

  for (const group of groups) {
    const collapsed = !searching && collapsedRailGroups.has(group.key);
    const header = element("button", `rail-group-btn${collapsed ? " is-collapsed" : ""}`);
    header.type = "button";
    header.setAttribute("aria-expanded", String(!collapsed));
    header.append(
      element("span", "rail-group-sign", collapsed ? "+" : "−"),
      element("span", "rail-group-name", group.label),
      element("span", "rail-group-count", `(${group.games.length})`)
    );
    header.addEventListener("click", () => {
      if (collapsedRailGroups.has(group.key)) collapsedRailGroups.delete(group.key);
      else collapsedRailGroups.add(group.key);
      renderRail();
    });
    nodes.push(header);

    if (!collapsed) {
      const list = element("div", "rail-group-items");
      for (const game of group.games) {
        const key = `${group.key}\0${game.id}`;
        visibleRowKeys.add(key);
        list.append(railGameButton(game, group.key));
      }
      nodes.push(list);
    }
  }

  if (!games.length) {
    nodes.push(element("p", "rail-empty", S.emptyFilter));
  }

  for (const [key, button] of railGameRows) {
    if (visibleRowKeys.has(key)) continue;
    const image = button.querySelector(".mini");
    if (image) railArtworkObserver?.unobserve(image);
    button.remove();
    railGameRows.delete(key);
  }
  railGames.replaceChildren(...nodes);
}

const DEFAULT_TINT_RGB = "27, 40, 56";
const dominantColorCache = new Map();

function applyTintRGB(rgb) {
  document.documentElement.style.setProperty("--library-tint-rgb", rgb || DEFAULT_TINT_RGB);
}

function sampleDominantRGB(image) {
  const size = 16;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return DEFAULT_TINT_RGB;
  ctx.drawImage(image, 0, 0, size, size);
  const data = ctx.getImageData(0, 0, size, size).data;
  let rSum = 0;
  let gSum = 0;
  let bSum = 0;
  let weightSum = 0;
  for (let i = 0; i < data.length; i += 4) {
    const a = data[i + 3];
    if (a < 32) continue;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;
    const lum = (r + g + b) / (3 * 255);
    // Favor saturated, non-extreme pixels so black/white borders don't wash out the tint.
    const weight = (0.35 + sat * 1.65) * (lum > 0.08 && lum < 0.9 ? 1 : 0.25);
    rSum += r * weight;
    gSum += g * weight;
    bSum += b * weight;
    weightSum += weight;
  }
  if (!weightSum) return DEFAULT_TINT_RGB;
  let r = rSum / weightSum;
  let g = gSum / weightSum;
  let b = bSum / weightSum;
  // Slightly boost saturation away from gray so the tint reads clearly under the dark scrim.
  const avg = (r + g + b) / 3;
  r = Math.round(Math.min(240, Math.max(24, avg + (r - avg) * 1.35)));
  g = Math.round(Math.min(240, Math.max(28, avg + (g - avg) * 1.35)));
  b = Math.round(Math.min(245, Math.max(36, avg + (b - avg) * 1.35)));
  return `${r}, ${g}, ${b}`;
}

function setContentTintMode(mode, fallbackArt) {
  const contentNode = hero?.parentElement;
  if (!contentNode) return;
  contentNode.dataset.tint = mode;
  document.documentElement.style.setProperty(
    "--library-fallback-art",
    mode === "image" && fallbackArt ? `url("${safeArtworkURL(fallbackArt)}")` : "none"
  );
}

function trySampleCandidate(candidates, index, art, gameId) {
  if (index >= candidates.length) {
    dominantColorCache.set(art, null);
    if (selectedId === gameId) {
      applyTintRGB(DEFAULT_TINT_RGB);
      setContentTintMode("image", art);
    }
    return;
  }
  const url = candidates[index];
  const probe = new Image();
  probe.crossOrigin = "anonymous";
  probe.addEventListener("load", () => {
    try {
      const rgb = sampleDominantRGB(probe);
      dominantColorCache.set(art, rgb);
      if (selectedId === gameId) {
        setContentTintMode("rgb", "");
        applyTintRGB(rgb);
      }
    } catch {
      trySampleCandidate(candidates, index + 1, art, gameId);
    }
  }, { once: true });
  probe.addEventListener("error", () => {
    trySampleCandidate(candidates, index + 1, art, gameId);
  }, { once: true });
  probe.src = url;
}

function updateHeroTint(game, art) {
  if (!game || !art) {
    setContentTintMode("rgb", "");
    applyTintRGB(DEFAULT_TINT_RGB);
    return;
  }
  if (dominantColorCache.has(art)) {
    const cached = dominantColorCache.get(art);
    if (cached) {
      setContentTintMode("rgb", "");
      applyTintRGB(cached);
    } else {
      applyTintRGB(DEFAULT_TINT_RGB);
      setContentTintMode("image", art);
    }
    return;
  }
  setContentTintMode("rgb", "");
  applyTintRGB(DEFAULT_TINT_RGB);
  const candidates = [...new Set([art, game.cover, game.icon].filter(Boolean))];
  trySampleCandidate(candidates, 0, art, game.id);
}

function renderHero(game) {
  if (view !== "list" || state.surface === "big-picture") {
    setBackgroundArtwork(hero, "", "banner");
    byId("heroLogo").replaceChildren();
    updateHeroTint(null, "");
    return;
  }
  if (!game) {
    hero.style.backgroundImage = "none";
    updateHeroTint(null, "");
    byId("heroLogo").replaceChildren(element("div", "logo-text", "PLAYNUX"));
    return;
  }
  const art = game.background || game.cover;
  setBackgroundArtwork(hero, art, "banner");
  updateHeroTint(game, art);
  byId("heroLogo").replaceChildren(logoNode(game));
}

function protonTierLabel(tier) {
  switch (tier) {
    case "platinum": return S.protonPlatinum;
    case "gold": return S.protonGold;
    case "silver": return S.protonSilver;
    case "bronze": return S.protonBronze;
    case "borked": return S.protonBorked;
    case "native": return S.protonNative;
    default: return S.protonPending;
  }
}

function antiCheatStatusLabel(status) {
  switch (status) {
    case "supported": return S.acSupported;
    case "running": return S.acRunning;
    case "broken": return S.acBroken;
    case "denied": return S.acDenied;
    case "planned": return S.acPlanned;
    default: return status;
  }
}

function renderProtonBadges(value) {
  if (!value || typeof value !== "object") return null;
  const tier = String(value.tier || "").toLowerCase();
  const row = element("div", "compat-badges");
  if (tier) {
    row.append(element("span", `compat-badge tier-${tier}`, protonTierLabel(tier)));
  }
  if (value.native_available && tier !== "native") {
    row.append(element("span", "compat-badge tier-native", S.protonNative));
  }
  if (value.recommended) {
    row.append(element("span", "compat-pill", String(value.recommended)));
  }
  return row.childNodes.length ? row : null;
}

function renderAntiCheatBadges(value) {
  if (!value || typeof value !== "object" || !value.found || value.error) return null;
  const cheats = Array.isArray(value.anticheats) ? value.anticheats.filter(Boolean) : [];
  if (!cheats.length) return null;
  const status = String(value.status || "").toLowerCase();
  const risk = String(value.risk || (value.warning ? "warning" : "safe")).toLowerCase();
  const row = element("div", "compat-badges");
  const statusText = antiCheatStatusLabel(status) || S.acSupported;
  row.append(element("span", `compat-badge ac-${risk}`, statusText));
  row.append(element("span", "compat-pill", cheats.join(" + ")));
  return row;
}

function pluginFieldRow(field, blockId) {
  const value = field.value;
  if (blockId === "protondb" && field.key === "protondb") {
    return renderProtonBadges(value);
  }
  if (blockId === "anticheat" && field.key === "anticheat") {
    return renderAntiCheatBadges(value);
  }
  let text = "";
  if (value && typeof value === "object") {
    text = Array.isArray(value)
      ? value.map(String).join(", ")
      : Object.entries(value)
        .filter(([, item]) => item !== null && item !== undefined && typeof item !== "object")
        .slice(0, 4)
        .map(([key, item]) => `${key.replace(/_/g, " ")}: ${String(item)}`)
        .join(" · ");
  } else if (value !== null && value !== undefined) {
    text = String(value);
  }
  if (!text) return null;
  const row = element("div", "plugin-field");
  row.append(element("span", "", field.label || field.key || ""), element("b", "", text));
  return row;
}

function renderPlugins() {
  const node = byId("compat");
  node.replaceChildren();
  if (plugin.status === "loading") {
    node.append(element("p", "plugin-note", S.loadingPlugins));
    return;
  }
  if (plugin.status === "error") {
    node.append(element("p", "plugin-note", plugin.error || S.pluginsError));
    const retry = element("button", "soft", S.retry);
    retry.type = "button";
    retry.addEventListener("click", () => requestGameData(true));
    node.append(retry);
    return;
  }
  const namespaces = Object.entries(plugin.data?.plugins || {});
  if (!namespaces.length) {
    node.append(element("p", "plugin-note", S.noPlugins));
    return;
  }
  for (const [namespace, data] of namespaces) {
    const card = element("div", "plugin-block");
    card.append(element("strong", "", data.name || namespace));
    if (data.expiresAt && Date.parse(data.expiresAt) <= Date.now() && data.checkedAt) {
      card.append(element("p", "plugin-note", `${S.savedReport} ${new Date(data.checkedAt).toLocaleDateString()}`));
    }
    const definitions = data.definition || [];
    const fields = definitions
      .filter((definition) => !definition.entity || definition.entity === "game")
      .filter((definition) => Object.hasOwn(data.fields || {}, definition.key))
      .sort((left, right) => (Number(left.priority) || 0) - (Number(right.priority) || 0))
      .map((definition) => ({ ...definition, value: data.fields[definition.key] }));
    let rendered = 0;
    for (const field of fields) {
      const row = pluginFieldRow(field, String(namespace).toLowerCase());
      if (row) {
        card.append(row);
        rendered++;
      }
    }
    if (rendered || block.error) node.append(card);
  }
}

function renderPluginData() {
  renderPlugins();
  renderScores(selected() || {});
}

function renderScores(game) {
  const node = byId("scores");
  node.replaceChildren();
  const scores = [
    [interfaceLanguage === "pt" ? "Crítica" : "Critics", game.criticScore],
    [interfaceLanguage === "pt" ? "Comunidade" : "Community", game.communityScore],
    [interfaceLanguage === "pt" ? "Sua nota" : "Your score", game.userScore],
  ].filter(([, value]) => typeof value === "number" && Number.isFinite(value) && value > 0);
  if (!scores.length) {
    byId("scoresSection").hidden = true;
    node.append(element("p", "plugin-note", S.noScores));
    return;
  }
  byId("scoresSection").hidden = false;
  for (const [label, value] of scores) {
    const row = element("div", "score-row");
    row.append(element("span", "muted", `${label} · ${Math.round(value)}/100`));
    const bar = element("div", "bar");
    const fill = element("i");
    fill.style.width = `${Math.max(0, Math.min(100, value))}%`;
    bar.append(fill);
    row.append(bar);
    node.append(row);
  }
}

function renderList() {
  const game = selected();
  renderHero(game);
  const installAction = Boolean(game && !game.capabilities?.launch && game.capabilities?.install);
  const unavailableAction = Boolean(game && primaryDisabled(game) && !game.capabilities?.install);
  byId("playLabel").textContent = primaryLabel(game);
  byId("playBtn").disabled = primaryDisabled(game);
  byId("playBtn").classList.toggle("install-action", installAction);
  byId("playBtn").classList.toggle("unavailable-action", unavailableAction);
  byId("playBtn").title = game?.capabilities?.launchReason || "";

  const playGroup = byId("playGroup");
  if (playGroup) {
    playGroup.classList.toggle("install-action", installAction);
    playGroup.classList.toggle("unavailable-action", unavailableAction);
  }
  const playMenuBtn = byId("playMenuBtn");
  if (playMenuBtn) playMenuBtn.disabled = !game;
  const playMenuPrimary = byId("playMenuPrimary");
  if (playMenuPrimary) {
    playMenuPrimary.textContent = primaryLabel(game);
    playMenuPrimary.disabled = primaryDisabled(game);
  }
  const playMenuProperties = byId("playMenuProperties");
  if (playMenuProperties) playMenuProperties.disabled = !game;
  const playMenuUninstall = byId("playMenuUninstall");
  if (playMenuUninstall) {
    playMenuUninstall.hidden = !(game && game.capabilities?.uninstall);
    playMenuUninstall.disabled = state.busy;
  }

  const favoriteButton = byId("favoriteBtn");
  favoriteButton.disabled = !game || favoritePending;
  favoriteButton.classList.toggle("active", Boolean(game?.favorite));
  favoriteButton.setAttribute("aria-pressed", String(Boolean(game?.favorite)));
  favoriteButton.setAttribute("aria-label", game?.favorite ? S.unfavorite : S.favorite);
  favoriteButton.title = game?.favorite ? S.unfavorite : S.favorite;

  byId("lastPlayed").textContent = game ? lastPlayed(game.lastActivity) : "";
  byId("playtime").textContent = game ? hours(game.playtime) : "";
  byId("installSize").textContent = game && game.installed ? sizeText(game.installSize) : "";
  byId("propertiesBtn").disabled = !game;
  if (byId("infoBtn")) byId("infoBtn").disabled = !game;

  if (!game) {
    byId("detailCover").style.backgroundImage = "none";
    byId("description").textContent = S.emptyLibrary;
    byId("facts").replaceChildren();
    byId("aboutSection").hidden = true;
    byId("scoresSection").hidden = true;
    renderPlugins();
    renderScores({});
    return;
  }

  setBackgroundArtwork(byId("detailCover"), view === "list" && state.surface !== "big-picture" ? game.cover || game.background : "", "cover");
  byId("description").textContent = game.description || "";
  factsInto(byId("facts"), [
    [S.developer, (game.developers || []).join(", ")],
    [S.publisher, (game.publishers || []).join(", ")],
    [S.release, releaseText(game.releaseDate) || (game.releaseYear ? String(game.releaseYear) : "")],
    [S.genres, (game.genres || []).join(", ")],
    [S.sizeLine, sizeText(game.installSize)],
    [S.time, hours(game.playtime)],
  ]);

  const about = byId("about");
  about.replaceChildren();
  const lines = [
    (game.platforms || []).length ? `${S.platformsLine}: ${game.platforms.join(", ")}` : "",
    (game.tags || []).length ? `${S.tagsLine}: ${game.tags.slice(0, 8).join(", ")}` : "",
  ].filter(Boolean);
  byId("aboutSection").hidden = !lines.length;
  if (lines.length) {
    const info = element("div", "news");
    info.textContent = lines.join("\n");
    about.append(info);
  }

  renderPlugins();
  renderScores(game);
}

// Single entry point the app state calls for this screen.
function renderLibrary() {
  renderChrome();
  renderRail();
  renderList();
  if (view === "grid" && state.surface !== "big-picture") renderGrid();
  else {
    gridArtworkObserver?.disconnect();
    grid.querySelectorAll(".poster-image").forEach(image => loadImageArtwork(image, "", "cover"));
    grid.querySelectorAll(".tile, .grid-empty").forEach(tile => tile.remove());
  }
}

function renderLibrarySelection() {
  document.querySelectorAll(".game").forEach((button) => {
    button.classList.toggle("selected", button.dataset.gameId === selectedId);
  });
  document.querySelectorAll(".tile").forEach((button) => {
    button.classList.toggle("selected", button.dataset.gameId === selectedId);
  });
  scheduleLibrarySelectionDetails();
}

let librarySelectionTimer = 0;
function scheduleLibrarySelectionDetails() {
  window.clearTimeout(librarySelectionTimer);
  const id = selectedId;
  librarySelectionTimer = window.setTimeout(() => {
    librarySelectionTimer = 0;
    if (selectedId === id) renderLibrarySelectionDetails();
  }, 50);
}

function renderLibrarySelectionDetails() {
  renderList();
}

let gridArtworkObserver = null;

function observeGridArtwork(image, sourceUrl) {
  if (typeof IntersectionObserver !== "function") {
    loadImageArtwork(image, sourceUrl, "cover", () => image.remove());
    return;
  }
  image.dataset.artworkSource = sourceUrl;
  if (!gridArtworkObserver) {
    gridArtworkObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const target = entry.target;
        const source = target.dataset.artworkSource;
        if (!target.isConnected) { gridArtworkObserver.unobserve(target); continue; }
        if (!entry.isIntersecting) {
          loadImageArtwork(target, "", "cover");
          continue;
        }
        if (source && !target.hasAttribute("src")) {
          target.fetchPriority = target.closest(".tile")?.classList.contains("selected") ? "high" : "low";
          loadImageArtwork(target, source, "cover", () => {
            const poster = target.parentElement;
            if (!poster?.isConnected) return;
            poster.classList.add("poster-fallback");
            poster.textContent = initials(target.closest(".tile")?.title);
          });
        }
      }
    }, { rootMargin: "300px 0px" });
  }
  gridArtworkObserver.observe(image);
}

function renderGrid() {
  const games = sortedGames(filterGames(filter, query), sort);
  byId("gridTitle").textContent = S.allGames;
  byId("gridCount").textContent = `(${games.length}/${state.games.length})`;
  grid.querySelectorAll(".tile, .grid-empty").forEach((tile) => {
    const image = tile.querySelector(".poster-image");
    if (image) {
      gridArtworkObserver?.unobserve(image);
      loadImageArtwork(image, "", "cover");
    }
    tile.remove();
  });
  if (!games.length) {
    const empty = element("p", "plugin-note grid-empty", S.emptyFilter);
    empty.style.gridColumn = "1/-1";
    grid.append(empty);
    return;
  }
  for (const game of games) {
    const tile = element("button", `tile${game.id === selectedId ? " selected" : ""}`);
    tile.type = "button";
    tile.dataset.gameId = game.id;
    tile.title = game.name;
    const poster = element("div", "poster");
    if (game.cover || game.background) {
      const image = element("img", "poster-image");
      image.alt = "";
      image.loading = "eager";
      image.decoding = "async";
      image.draggable = false;
      poster.append(image);
      observeGridArtwork(image, game.cover || game.background);
    } else {
      poster.classList.add("poster-fallback");
      poster.textContent = initials(game.name);
    }
    const footer = element("div", "tile-footer");
    // Delivery correction: the normal Grid footer shows only the playtime.
    footer.append(element("div", "tilemeta", hours(game.playtime)));
    tile.append(poster, footer);
    tile.addEventListener("click", () => {
      selectGame(game.id);
      setView("list");
    });
    grid.append(tile);
  }
}
