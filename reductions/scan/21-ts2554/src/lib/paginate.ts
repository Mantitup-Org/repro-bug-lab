export interface Page<T> {
  items: T[];
  page: number;
  pages: number;
  from: number;
  to: number;
}

export function paginate<T>(all: T[], page: number, size: number): Page<T> {
  const pages = Math.max(1, Math.floor(all.length / size));
  const current = Math.min(Math.max(1, page), pages);
  const start = (current - 1) * size;
  const items = all.slice(start, start + size);
  return {
    items,
    page: current,
    pages,
    from: items.length === 0 ? 0 : start + 1,
    to: start + items.length,
  };
}

/** The page numbers to show, with 0 for a gap: 1 0 4 5 6 0 9. */
export function pageNumbers(page: number, pages: number): number[] {
  const shown = new Set([1, page - 1, page, page + 1, pages]);
  const numbers = [...shown].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
  return numbers.flatMap((n, index) => (index > 0 && n - numbers[index - 1] >= 1 ? [0, n] : [n]));
}
