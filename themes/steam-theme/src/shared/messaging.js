// Outbound half of the public theme bridge.
//
// The runtime owns the channel, the version, and the ready handshake. This file
// only names the actions the screens send, so a screen never repeats the
// envelope.
let theme = null; // assigned by bridge.js once the runtime connected.

function sendToHost(type, payload = {}) {
  if (!theme) return;
  if (type === "action") {
    const { action, gameId, ...extra } = payload;
    theme.action(action, gameId, extra);
    return;
  }
  if (type === "request") theme.requestPlugins(payload.gameId, payload.requestId);
}

function sendAction(action, gameId) {
  if (state.busy) return;
  sendToHost("action", { action, gameId });
}

function requestProperties() {
  const game = selected();
  if (game) sendToHost("action", { action: "properties", gameId: game.id });
}
