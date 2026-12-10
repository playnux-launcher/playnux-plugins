// The primary game action shared by List and Big Picture.
function primaryAction() {
  const game = selected();
  if (!game || state.busy) return;
  const capabilities = game.capabilities || {};
  if (capabilities.launch) sendAction("launch", game.id);
  else if (capabilities.install) sendAction("install", game.id);
  else notice(capabilities.launchReason || S.noticeUnavailable);
}

function operationLabel(game) {
  if (!game) return "";
  if (game.operation === "launching") return S.launching;
  if (game.operation === "installing") return S.installing;
  if (game.operation === "uninstalling") return S.uninstalling;
  return "";
}

function primaryLabel(game) {
  const capabilities = game?.capabilities || {};
  return operationLabel(game)
    || (capabilities.launch ? S.play : capabilities.install ? S.install : S.unavailable);
}

function primaryDisabled(game) {
  const capabilities = game?.capabilities || {};
  return state.busy || (!capabilities.launch && !capabilities.install);
}
