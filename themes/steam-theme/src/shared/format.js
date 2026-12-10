// Number, date, and size formatting for the current locale.
const number = (value, digits = 1) => new Intl.NumberFormat(locale, {
  maximumFractionDigits: digits,
  minimumFractionDigits: digits > 0 && value > 0 && value < 10 ? 1 : 0,
}).format(value);

function hours(seconds) {
  return `${number((Number(seconds) || 0) / 3600)} ${S.hours}`;
}

function playCount(game) {
  return Number(game.playCount) || 0;
}

function lastPlayed(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return S.never;
  const days = Math.floor((Date.now() - date.getTime()) / 86400000);
  return new Intl.RelativeTimeFormat(locale, { numeric: "auto" }).format(-Math.max(0, days), "day");
}

function releaseText(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" }).format(date);
}

function sizeText(value) {
  const bytes = Number(value) || 0;
  if (!bytes) return "";
  const units = ["B", "KB", "MB", "GB", "TB"];
  let unitIndex = 0;
  let size = bytes;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }
  return `${number(size, unitIndex >= 3 ? 1 : 0)} ${units[unitIndex]}`;
}
