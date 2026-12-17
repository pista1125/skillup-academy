/** Ékezet- és kisbetű-független keresőkulcs. */
export const normalizeSearch = (s: string): string =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
