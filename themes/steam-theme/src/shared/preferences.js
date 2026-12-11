// Sandbox-safe preferences.
//
// Small choices (view mode, controller glyphs, the trailer switch) are
// persisted by the host through the runtime, so they survive closing the app.
// The avatar is a data URL and too large for the host budget, so it stays in
// sessionStorage and lasts for the frame's session.
function readPreference(key, fallback) {
  return theme ? theme.preferences.get(key, fallback) : fallback;
}

function writePreference(key, value) {
  theme?.preferences.set(key, value);
}

function readSessionValue(key, fallback) {
  try {
    const value = sessionStorage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

function writeSessionValue(key, value) {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // No storage in the sandbox: the in-memory value is the session state.
  }
}
