// Small DOM helpers shared by both screens.
const byId = (id) => document.getElementById(id);

function element(tagName, className, textContent) {
  const node = document.createElement(tagName);
  if (className) node.className = className;
  if (textContent !== undefined) node.textContent = textContent;
  return node;
}

// Artwork URLs come from the host. Quotes and newlines would break the CSS
// `url()` value, so they are removed before the value reaches the stylesheet.
function safeArtworkURL(value) {
  return String(value || "").replace(/["\\\n\r]/g, "");
}

function setArtwork(node, source) {
  node.style.backgroundImage = source ? `url("${safeArtworkURL(source)}")` : "none";
}

function initials(name) {
  return String(name || "?")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

// Host names sometimes arrive as `SomeGame_Title`. Split the words for display
// without changing the stored name.
function displayName(name) {
  return String(name || "")
    .replace(/([a-z\d])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim();
}
