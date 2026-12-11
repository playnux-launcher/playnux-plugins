// The primary game action shared by List and Big Picture.
//
// The rules live in the shared runtime; the labels belong to this theme.
const {
  primaryActionOf,
  operationLabel: runtimeOperationLabel,
  primaryLabel: runtimePrimaryLabel,
  primaryDisabled: runtimePrimaryDisabled,
} = window.PlaynuxTheme.data;

const primaryLabels = () => ({
  play: S.play,
  install: S.install,
  unavailable: S.unavailable,
  launching: S.launching,
  installing: S.installing,
  uninstalling: S.uninstalling,
});

function primaryAction() {
  const game = selected();
  if (!game || state.busy) return;
  const action = primaryActionOf(game);
  if (action) sendAction(action, game.id);
  else notice(game.capabilities?.launchReason || S.noticeUnavailable);
}

function operationLabel(game) {
  return runtimeOperationLabel(game, primaryLabels());
}

function primaryLabel(game) {
  return runtimePrimaryLabel(game, primaryLabels());
}

function primaryDisabled(game) {
  return runtimePrimaryDisabled(game, state.busy);
}
