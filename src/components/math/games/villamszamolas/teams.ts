/** Csapatverseny: legfeljebb 4 csapat, színnel és névvel. */
export const TEAMS = [
  { name: 'Piros', dot: 'bg-rose-500', soft: 'bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/40 dark:border-rose-900 dark:text-rose-300', bar: 'bg-rose-500' },
  { name: 'Kék', dot: 'bg-sky-500', soft: 'bg-sky-50 border-sky-200 text-sky-700 dark:bg-sky-950/40 dark:border-sky-900 dark:text-sky-300', bar: 'bg-sky-500' },
  { name: 'Zöld', dot: 'bg-emerald-500', soft: 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-900 dark:text-emerald-300', bar: 'bg-emerald-500' },
  { name: 'Sárga', dot: 'bg-amber-400', soft: 'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-950/40 dark:border-amber-900 dark:text-amber-300', bar: 'bg-amber-400' },
] as const;

export const teamOf = (t: number | null | undefined) => (t != null && t >= 0 && t < TEAMS.length ? TEAMS[t] : null);
