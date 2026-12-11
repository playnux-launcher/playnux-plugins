// Small DOM helpers shared by both screens.
//
// Artwork loading, initials, and display names live in the shared runtime;
// theme code only chooses layout, lazy-loading, and visual fallbacks.
const {
  setArtwork,
  loadArtwork,
  artworkThumbnailURL,
  initials,
  displayName,
  artworkURL: safeArtworkURL,
} = window.PlaynuxTheme.data;

const byId = (id) => document.getElementById(id);

function element(tagName, className, textContent) {
  const node = document.createElement(tagName);
  if (className) node.className = className;
  if (textContent !== undefined) node.textContent = textContent;
  return node;
}
