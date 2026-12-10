// Outbound half of the public theme bridge.
//
// The host validates every message again; this file only names the channel and
// wraps postMessage so screens do not repeat the envelope.
const bridgeChannel = "playnux:theme";
const bridgeVersion = 1;

function sendToHost(type, payload = {}) {
  window.parent.postMessage({ channel: bridgeChannel, version: bridgeVersion, type, ...payload }, "*");
}

function sendAction(action, gameId) {
  if (state.busy) return;
  sendToHost("action", { action, gameId });
}

function requestProperties() {
  const game = selected();
  if (game) sendToHost("action", { action: "properties", gameId: game.id });
}
