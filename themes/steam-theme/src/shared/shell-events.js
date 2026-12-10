// Shared shell controls: brand menu, navigation, view switch, and Big Picture.
const brandMenuButton = byId("brandMenuBtn");
const brandDropdown = byId("brandDropdown");

if (brandMenuButton && brandDropdown) {
  brandMenuButton.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = brandDropdown.hidden;
    brandDropdown.hidden = !willOpen;
    brandMenuButton.setAttribute("aria-expanded", String(willOpen));
  });
  document.addEventListener("click", () => {
    brandDropdown.hidden = true;
    brandMenuButton.setAttribute("aria-expanded", "false");
  });
  byId("menuAddGame")?.addEventListener("click", () => sendToHost("action", { action: "addGame" }));
  byId("menuStore")?.addEventListener("click", () => sendToHost("action", { action: "store" }));
  byId("menuPlugins")?.addEventListener("click", () => sendToHost("action", { action: "installed" }));
  byId("menuSettings")?.addEventListener("click", () => sendToHost("action", { action: "settings" }));
  byId("menuBigPicture")?.addEventListener("click", () => sendToHost("action", { action: "enterBigPicture" }));
}

byId("bpBtn").addEventListener("click", () => sendToHost("action", { action: "enterBigPicture" }));
byId("navStore").addEventListener("click", () => sendToHost("action", { action: "store" }));
byId("navInstalled").addEventListener("click", () => sendToHost("action", { action: "installed" }));
byId("navSettings").addEventListener("click", () => sendToHost("action", { action: "settings" }));
byId("navNotifications").addEventListener("click", () => sendToHost("action", { action: "notifications" }));
