// Controller hints.
//
// The runtime draws the glyphs for the current scheme; this file only says
// which buttons the footer advertises and which slots hold the shoulder
// symbols. Switching the scheme changes the drawing, never the meaning.
function updateHint() {
  const glyphs = window.PlaynuxTheme.glyphs;
  glyphs.setScheme(controller);
  // Four hints keep the footer on one row. Menu and Options open the same
  // settings panel, so only Options is listed.
  glyphs.render(byId("bpHint"), [
    { button: "view", label: S.views },
    { button: "accept", label: S.select },
    { button: "back", label: S.back },
    { button: "options", label: S.options },
  ]);
  byId("homeShoulderHint").replaceChildren(glyphs.shoulderIcon("left"));
  byId("libraryShoulderHint").replaceChildren(glyphs.shoulderIcon("right"));
  byId("filterLeftShoulderHint").replaceChildren(glyphs.shoulderIcon("left"));
  byId("filterRightShoulderHint").replaceChildren(glyphs.shoulderIcon("right"));
}

// The on-screen keyboard inserts its own hint placeholders; filling the
// document keeps them in sync after the scheme changes.
function updateKeyboardControllerHints() {
  window.PlaynuxTheme.glyphs.fill(document);
}
