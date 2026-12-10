// Transient page chrome: the status line and the top-bar clock.
let statusTimer = 0;
let clockTimer = 0;

function notice(message) {
  statusNode.textContent = message;
  statusNode.classList.add("is-visible");
  window.clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => statusNode.classList.remove("is-visible"), 3200);
}

function clock() {
  byId("clock").textContent = new Date().toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
}

function startClock() {
  clock();
  window.clearInterval(clockTimer);
  clockTimer = window.setInterval(clock, 15000);
}
