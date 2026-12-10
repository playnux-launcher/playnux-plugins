// Controller hints. The glyphs are theme presentation; the theme's own
// controller.js owns the mapping. Switching the panel only changes these
// symbols and labels.
function padSvg(kind) {
  const wrapper = document.createElement("span");
  const svgs = {
    xb_a: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-xbox-a)" stroke-width="1.8"/><path d="M8.5 16.5L12 7.5l3.5 9M9.7 13.8h4.6" fill="none" stroke="var(--steam-color-xbox-a)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    xb_b: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-xbox-b)" stroke-width="1.8"/><path d="M9.5 7.5h3.2a2.2 2.2 0 0 1 0 4.4H9.5zm0 4.4h3.5a2.3 2.3 0 0 1 0 4.6H9.5z" fill="none" stroke="var(--steam-color-xbox-b)" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    xb_x: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-xbox-x)" stroke-width="1.8"/><path d="M8.8 8.5l6.4 7M15.2 8.5l-6.4 7" fill="none" stroke="var(--steam-color-xbox-x)" stroke-width="2" stroke-linecap="round"/></svg>',
    xb_y: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-xbox-y)" stroke-width="1.8"/><path d="M9 8.2l3 4 3-4M12 12.2v4.4" fill="none" stroke="var(--steam-color-xbox-y)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ps_triangle: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-ps-triangle)" stroke-width="1.8"/><path d="M12 7.2l4.6 8.6H7.4z" fill="none" stroke="var(--steam-color-ps-triangle)" stroke-width="1.9" stroke-linejoin="round"/></svg>',
    ps_x: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-ps-x)" stroke-width="1.8"/><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" fill="none" stroke="var(--steam-color-ps-x)" stroke-width="2" stroke-linecap="round"/></svg>',
    ps_o: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-ps-o)" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="var(--steam-color-ps-o)" stroke-width="2"/></svg>',
    ps_sq: '<svg class="pad-svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="var(--steam-color-pad-face)" stroke="var(--steam-color-ps-square)" stroke-width="1.8"/><rect x="8.2" y="8.2" width="7.6" height="7.6" rx="1" fill="none" stroke="var(--steam-color-ps-square)" stroke-width="1.9"/></svg>',
  };
  wrapper.innerHTML = svgs[kind] || "";
  return wrapper.firstChild;
}

function shoulderSvg(side) {
  const left = side === "left";
  const xbox = controller !== "playstation";
  const label = xbox ? (left ? "LB" : "RB") : (left ? "L1" : "R1");
  const color = xbox
    ? "var(--steam-color-accent)"
    : "var(--steam-color-ps-x)";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "pad-shoulder-svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", label);
  svg.innerHTML = `<rect x="1" y="1" width="22" height="22" rx="5" fill="#f4f5f6"/><text x="12" y="15" text-anchor="middle" fill="#10171e" font-size="8.5" font-weight="700" font-family="sans-serif">${label}</text>`;
  return svg;
}

function updateShoulderHints() {
  byId("homeShoulderHint").replaceChildren(shoulderSvg("left"));
  byId("libraryShoulderHint").replaceChildren(shoulderSvg("right"));
  byId("filterLeftShoulderHint").replaceChildren(shoulderSvg("left"));
  byId("filterRightShoulderHint").replaceChildren(shoulderSvg("right"));
}

function updateKeyboardControllerHints() {
  document.querySelectorAll("[data-controller-icon]").forEach((node) => {
    const kind = node.dataset.controllerIcon;
    if (kind === "keyboard") {
      node.innerHTML = '<svg class="bp-keyboard-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM6 9h1m3 0h1m3 0h1m3 0h1M6 12h1m3 0h1m3 0h1m3 0h1M8 15h8"/></svg>';
      return;
    }
    const ps = controller === "playstation";
    const icon = kind === "y"
      ? (ps ? "ps_triangle" : "xb_y")
      : kind === "b" ? (ps ? "ps_o" : "xb_b")
        : (ps ? "ps_sq" : "xb_x");
    node.replaceChildren(padSvg(icon));
  });
  document.querySelectorAll("[data-hint-type]").forEach((node) => {
    const type = node.dataset.hintType;
    node.textContent = controller === "playstation"
      ? ({ leftTrigger: "L2", leftStick: "L3", rightTrigger: "R2" }[type] || "")
      : ({ leftTrigger: "LT", leftStick: "LS", rightTrigger: "RT" }[type] || "");
  });
}

function updateHint() {
  // Four hints keep the footer on one row. Menu and Options open the same
  // settings panel, so only Options is listed.
  const keys = controller === "playstation"
    ? [["ps_triangle", S.views], ["ps_x", S.select], ["ps_o", S.back], ["ps_sq", S.options]]
    : [["xb_y", S.views], ["xb_a", S.select], ["xb_b", S.back], ["xb_x", S.options]];
  byId("bpHint").replaceChildren(...keys.map(([kind, label]) => {
    const item = element("span");
    item.append(padSvg(kind), document.createTextNode(` ${label}`));
    return item;
  }));
  updateShoulderHints();
  updateKeyboardControllerHints();
}
