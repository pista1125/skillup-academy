/**
 * Kitűzők. Mindegyik a lejátszott körök tömör összefoglalóiból számolható,
 * így bejelentkezve (Firestore) és vendégként (böngésző) is ugyanúgy működik.
 */
import { dayKey } from './daily';

export type PlayMode = 'solo' | 'live' | 'duel' | 'daily' | 'adaptive';

export interface RoundSummary {
  at: number;
  mode: PlayMode;
  score: number;
  answered: number;
  correct: number;
  durationSec: number;
  /** Helyes szorzótáblás válaszok (szorzás + bennfoglalás) ebben a körben. */
  multCorrect: number;
  maxLevel?: number;
}

export interface Badge {
  id: string;
  icon: string;
  title: string;
  desc: string;
}

export const BADGES: Badge[] = [
  { id: 'first', icon: '⚡', title: 'Első villám', desc: 'Lejátszottad az első kört.' },
  { id: 'rounds10', icon: '🔁', title: 'Kitartó', desc: '10 lejátszott kör.' },
  { id: 'rounds50', icon: '🏅', title: 'Villámmester', desc: '50 lejátszott kör.' },
  { id: 'score10', icon: '⭐', title: '10 pont', desc: 'Legalább 10 pont egy körben.' },
  { id: 'score30', icon: '🌟', title: '30 pont', desc: 'Legalább 30 pont egy körben.' },
  { id: 'score60', icon: '💫', title: '60 pont', desc: 'Legalább 60 pont egy körben.' },
  { id: 'perfect', icon: '🎯', title: 'Hibátlan', desc: 'Egy kör legalább 10 válasszal, hiba nélkül.' },
  { id: 'speed', icon: '🚀', title: 'Rakéta', desc: 'Legalább 20 pont percenként egy körben.' },
  { id: 'mult100', icon: '✖️', title: 'Szorzótábla-hős', desc: '100 helyes szorzás vagy bennfoglalás összesen.' },
  { id: 'total500', icon: '🧠', title: 'Fejszámoló', desc: '500 helyes válasz összesen.' },
  { id: 'days3', icon: '📅', title: '3 nap egymás után', desc: 'Három egymást követő napon játszottál.' },
  { id: 'days7', icon: '🔥', title: 'Egy teljes hét', desc: 'Hét egymást követő napon játszottál.' },
  { id: 'daily', icon: '🗓️', title: 'Napi kihívó', desc: 'Teljesítettél egy napi kihívást.' },
  { id: 'level8', icon: '🏔️', title: 'Csúcstámadó', desc: 'A Szintlépőben eljutottál a 8. osztályos szintig.' },
  { id: 'duel', icon: '⚔️', title: 'Párbajhős', desc: 'Lejátszottál egy párbajt.' },
  { id: 'tourney', icon: '🎪', title: 'Bajnoki résztvevő', desc: 'Végigjátszottál egy bajnokságot.' },
  { id: 'podium', icon: '🥉', title: 'Dobogós', desc: 'Dobogóra álltál egy bajnokságon.' },
  { id: 'champion', icon: '🏆', title: 'Bajnok', desc: 'Megnyertél egy bajnokságot.' },
];

export const BADGE_BY_ID: Record<string, Badge> = Object.fromEntries(BADGES.map((b) => [b.id, b]));

/** A leghosszabb, egymást követő napokból álló sorozat (helyi naptári napok). */
export function longestDayStreak(timestamps: number[]): number {
  const days = [...new Set(timestamps.map((t) => dayKey(new Date(t))))].sort();
  let best = 0;
  let run = 0;
  let prev: Date | null = null;
  for (const d of days) {
    const cur = new Date(`${d}T12:00:00`);
    run = prev && Math.round((cur.getTime() - prev.getTime()) / 86400000) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = cur;
  }
  return best;
}

/** Egy bajnokság végeredménye a kitűzőkhöz. */
export interface TrophySummary {
  place: number;
}

export function earnedBadges(list: RoundSummary[], trophies: TrophySummary[] = []): Set<string> {
  const got = new Set<string>();
  if (trophies.length > 0) got.add('tourney');
  if (trophies.some((t) => t.place <= 3)) got.add('podium');
  if (trophies.some((t) => t.place === 1)) got.add('champion');
  const played = list.filter((r) => r.answered > 0);
  if (played.length >= 1) got.add('first');
  if (played.length >= 10) got.add('rounds10');
  if (played.length >= 50) got.add('rounds50');
  const best = Math.max(0, ...played.map((r) => r.score));
  if (best >= 10) got.add('score10');
  if (best >= 30) got.add('score30');
  if (best >= 60) got.add('score60');
  if (played.some((r) => r.answered >= 10 && r.correct === r.answered)) got.add('perfect');
  if (played.some((r) => r.answered >= 10 && r.durationSec > 0 && (r.score / r.durationSec) * 60 >= 20)) got.add('speed');
  if (played.reduce((s, r) => s + r.multCorrect, 0) >= 100) got.add('mult100');
  if (played.reduce((s, r) => s + r.correct, 0) >= 500) got.add('total500');
  const streak = longestDayStreak(played.map((r) => r.at));
  if (streak >= 3) got.add('days3');
  if (streak >= 7) got.add('days7');
  if (played.some((r) => r.mode === 'daily')) got.add('daily');
  if (played.some((r) => (r.maxLevel ?? 0) >= 8)) got.add('level8');
  if (played.some((r) => r.mode === 'duel')) got.add('duel');
  return got;
}

/** Az új összefoglaló hozzáadásával frissen megszerzett kitűzők. */
export function newlyEarned(before: RoundSummary[], added: RoundSummary, trophies: TrophySummary[] = []): Badge[] {
  const had = earnedBadges(before, trophies);
  const now = earnedBadges([...before, added], trophies);
  return BADGES.filter((b) => now.has(b.id) && !had.has(b.id));
}

/** Egy bajnoki végeredménnyel frissen megszerzett kitűzők. */
export function newlyEarnedTrophy(list: RoundSummary[], before: TrophySummary[], added: TrophySummary): Badge[] {
  const had = earnedBadges(list, before);
  const now = earnedBadges(list, [...before, added]);
  return BADGES.filter((b) => now.has(b.id) && !had.has(b.id));
}
