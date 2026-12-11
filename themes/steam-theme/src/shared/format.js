// Number, date, and size formatting for the current locale.
//
// The formatting rules live in the shared runtime; the theme only supplies the
// words ("hours", "Never") that belong to its own vocabulary.
const { formatNumber, formatHours, formatLastPlayed, formatRelease, formatSize } = window.PlaynuxTheme.data;

const number = (value, digits = 1) => formatNumber(value, digits, locale);

function hours(seconds) {
  return formatHours(seconds, S.hours, locale);
}

function playCount(game) {
  return Number(game.playCount) || 0;
}

function lastPlayed(value) {
  return formatLastPlayed(value, S.never, locale);
}

function releaseText(value) {
  return formatRelease(value, locale);
}

function sizeText(value) {
  return formatSize(value, locale);
}
