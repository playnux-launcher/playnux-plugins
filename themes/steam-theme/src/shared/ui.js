// Transient page chrome: the status line and the top-bar clock.
const toast = window.PlaynuxTheme.ui.createToast({ root: statusNode });

function notice(message) {
  toast.show(message);
}

function startClock() {
  window.PlaynuxTheme.ui.startClock(byId("clock"));
}
