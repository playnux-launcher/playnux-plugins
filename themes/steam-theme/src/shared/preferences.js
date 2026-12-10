// Sandbox-safe preferences.
//
// The theme runs in an isolated frame with no same-origin storage. sessionStorage
// keeps a choice while the host keeps the frame alive; otherwise the value lasts
// for the page session. README.md documents this limitation.
function readPreference(key, fallback) {
  try {
    const value = sessionStorage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
}

function writePreference(key, value) {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // No storage in the sandbox: the in-memory value is the session state.
  }
}
