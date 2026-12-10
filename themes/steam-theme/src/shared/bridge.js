// Public theme bridge: inbound messages and page bootstrap.
window.addEventListener("message", ({ source, data }) => {
  if (source !== window.parent || data?.channel !== bridgeChannel || data.version !== bridgeVersion) return;
  if (data.type === "state") applyState(data);
  else if (data.type === "plugins") applyPlugins(data);
  else if (data.type === "actionResult" && data.action === "favorite") {
    favoritePending = false;
    if (!data.ok) notice(data.error || S.favoriteError);
    renderList();
  }
});

localize();
applyTrailerSetting();
startClock();
render();
sendToHost("ready", { ownsBigPictureControls: true });
