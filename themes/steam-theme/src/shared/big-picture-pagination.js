// Pure helpers for paging a row-major Big Picture grid.
function bigPictureNextIndex(index, total, columns, direction) {
  if (![index, total, columns].every(Number.isInteger) || total <= 0 || columns <= 0 || index < 0 || index >= total) return -1;
  const row = Math.floor(index / columns);
  const col = index % columns;
  let next;
  switch (direction) {
    case 'left': next = col > 0 ? index - 1 : -1; break;
    case 'right': next = col < columns - 1 && index + 1 < total ? index + 1 : -1; break;
    case 'up': next = row > 0 ? Math.min((row - 1) * columns + col, row * columns - 1) : -1; break;
    case 'down': {
      const nextRowStart = (row + 1) * columns;
      next = nextRowStart < total ? Math.min(nextRowStart + col, total - 1) : -1;
      break;
    }
    default: return -1;
  }
  return next;
}

function bigPicturePageOffset(index, pageSize = 60) {
  if (!Number.isInteger(index) || index < 0 || !Number.isInteger(pageSize) || pageSize <= 0) return -1;
  return Math.floor(index / pageSize) * pageSize;
}

// Map keyed by page offset; access refreshes recency. Keep the page containing
// the active index and its immediate neighbours, then trim least-recent pages.
function createBigPicturePageCache(maxPages = 3) {
  const pages = new Map();
  return {
    get(offset) {
      if (!pages.has(offset)) return undefined;
      const page = pages.get(offset);
      pages.delete(offset);
      pages.set(offset, page);
      return page;
    },
    set(offset, page, activeOffset = offset, pageSize = 60) {
      pages.delete(offset);
      pages.set(offset, page);
      const keep = new Set([activeOffset - pageSize, activeOffset, activeOffset + pageSize]);
      for (const key of [...pages.keys()]) if (!keep.has(key)) pages.delete(key);
      while (pages.size > maxPages) pages.delete(pages.keys().next().value);
      return pages;
    },
    size() { return pages.size; },
  };
}
