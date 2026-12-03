import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { fetchResultsForUsers, gameOf, type GameId } from '@/services/speedMathService';
import { longestDayStreak, type Badge, type PlayMode } from '../villamszamolas/engine/badges';
import type { RoundResult } from '../villamszamolas/engine/types';

export interface GameRoundSummary {
  at: number;
  mode: PlayMode;
  score: number;
  answered: number;
  correct: number;
  level: number;
}

/** A három új játék közös kitűzői; a pontszám-küszöbök játékonként mások. */
export function gameBadges(emoji: string, [bronze, silver, gold]: [number, number, number]): Badge[] {
  return [
    { id: 'first', icon: emoji, title: 'Első kör', desc: 'Lejátszottad az első kört.' },
    { id: 'rounds10', icon: '🔁', title: 'Kitartó', desc: '10 lejátszott kör.' },
    { id: 'rounds40', icon: '🏅', title: 'Mester', desc: '40 lejátszott kör.' },
    { id: 'bronze', icon: '⭐', title: `${bronze} pont`, desc: `Legalább ${bronze} pont egy körben.` },
    { id: 'silver', icon: '🌟', title: `${silver} pont`, desc: `Legalább ${silver} pont egy körben.` },
    { id: 'gold', icon: '💫', title: `${gold} pont`, desc: `Legalább ${gold} pont egy körben.` },
    { id: 'perfect', icon: '🎯', title: 'Hibátlan', desc: 'Egy kör legalább 5 feladattal, mind helyesen.' },
    { id: 'days3', icon: '📅', title: '3 nap egymás után', desc: 'Három egymást követő napon játszottál.' },
    { id: 'daily', icon: '🗓️', title: 'Napi kihívó', desc: 'Teljesítettél egy napi kihívást.' },
    { id: 'duel', icon: '⚔️', title: 'Párbajhős', desc: 'Lejátszottál egy párbajt.' },
    { id: 'top', icon: '🏔️', title: 'Csúcson', desc: 'Játszottál a legnehezebb szinten.' },
  ];
}

export function earnedGameBadges(list: GameRoundSummary[], scores: [number, number, number], maxLevel: number): Set<string> {
  const got = new Set<string>();
  const played = list.filter((r) => r.answered > 0);
  if (played.length >= 1) got.add('first');
  if (played.length >= 10) got.add('rounds10');
  if (played.length >= 40) got.add('rounds40');
  const best = Math.max(0, ...played.map((r) => r.score));
  if (best >= scores[0]) got.add('bronze');
  if (best >= scores[1]) got.add('silver');
  if (best >= scores[2]) got.add('gold');
  if (played.some((r) => r.answered >= 5 && r.correct === r.answered)) got.add('perfect');
  if (longestDayStreak(played.map((r) => r.at)) >= 3) got.add('days3');
  if (played.some((r) => r.mode === 'daily')) got.add('daily');
  if (played.some((r) => r.mode === 'duel')) got.add('duel');
  if (played.some((r) => r.level >= maxLevel)) got.add('top');
  return got;
}

const levelOf = (typeIds: string[]) => Number(typeIds[0]?.match(/-g(\d+)$/)?.[1] ?? 0);

function loadLocal(key: string): GameRoundSummary[] {
  try {
    const list = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

/** Előzmények + kitűzők egy játékhoz (bejelentkezve Firestore-ból, vendégként a böngészőből). */
export function useGameBadges(game: GameId, emoji: string, scores: [number, number, number], maxLevel: number) {
  const { user } = useAuth();
  const key = `${game}_history`;
  const [summaries, setSummaries] = useState<GameRoundSummary[]>(() => loadLocal(key));
  const [loaded, setLoaded] = useState(!user);
  const ref = useRef(summaries);
  ref.current = summaries;

  useEffect(() => {
    let alive = true;
    if (!user) {
      setSummaries(loadLocal(key));
      setLoaded(true);
      return;
    }
    setLoaded(false);
    fetchResultsForUsers([user.uid])
      .then((docs) => {
        if (!alive) return;
        setSummaries(
          docs
            .filter((d) => gameOf(d) === game)
            .map((d) => ({ at: d.createdAtMs, mode: d.mode, score: d.score, answered: d.answered, correct: d.correct, level: levelOf(d.typeIds) }))
            .sort((a, b) => a.at - b.at),
        );
        setLoaded(true);
      })
      .catch(() => {
        if (alive) {
          setSummaries(loadLocal(key));
          setLoaded(true);
        }
      });
    return () => {
      alive = false;
    };
  }, [user, game, key]);

  const all = gameBadges(emoji, scores);

  const record = useCallback(
    (r: RoundResult, mode: PlayMode): Badge[] => {
      if (r.answered === 0) return [];
      const s: GameRoundSummary = { at: Date.now(), mode, score: r.score, answered: r.answered, correct: r.correct, level: levelOf(r.typeIds) };
      const had = earnedGameBadges(ref.current, scores, maxLevel);
      const next = [...ref.current, s];
      ref.current = next;
      setSummaries(next);
      try {
        localStorage.setItem(key, JSON.stringify([...loadLocal(key), s].slice(-300)));
      } catch {
        /* nincs tárhely */
      }
      const now = earnedGameBadges(next, scores, maxLevel);
      return gameBadges(emoji, scores).filter((b) => now.has(b.id) && !had.has(b.id));
    },
    [key, scores, maxLevel, emoji],
  );

  return { summaries, loaded, record, badges: all, earned: earnedGameBadges(summaries, scores, maxLevel) };
}

/** Összecsukható kitűzősáv. */
export function GameBadgeStrip({ badges, earned, loading }: { badges: Badge[]; earned: Set<string>; loading?: boolean }) {
  const [open, setOpen] = useState(false);
  const got = badges.filter((b) => earned.has(b.id));
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="w-full flex items-center gap-3 px-4 py-2.5 text-left">
        <span className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 shrink-0">Kitűzőim</span>
        <span className="flex-1 min-w-0 flex items-center gap-1 overflow-hidden text-xl leading-none">
          {loading ? (
            <span className="text-xs font-bold text-slate-400">betöltés…</span>
          ) : got.length === 0 ? (
            <span className="text-xs font-semibold text-slate-400 truncate">Még nincs – játssz egy kört az elsőért!</span>
          ) : (
            got.map((b) => (
              <span key={b.id} title={b.title}>
                {b.icon}
              </span>
            ))
          )}
        </span>
        <span className="text-xs font-bold text-slate-400 shrink-0">
          {got.length} / {badges.length}
        </span>
        <ChevronDown className={cn('w-4 h-4 text-slate-400 shrink-0 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5 px-3 pb-3">
          {badges.map((b) => {
            const on = earned.has(b.id);
            return (
              <div
                key={b.id}
                title={`${b.title} – ${b.desc}`}
                className={cn(
                  'relative rounded-xl border p-2 text-center',
                  on ? 'border-amber-200 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-900/60' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40',
                )}
              >
                <div className={cn('text-2xl leading-none', !on && 'grayscale opacity-30')}>{b.icon}</div>
                <div className={cn('mt-1 text-[10px] font-black leading-tight', on ? 'text-slate-800 dark:text-slate-100' : 'text-slate-400')}>{b.title}</div>
                {!on && <Lock className="absolute top-1.5 right-1.5 w-2.5 h-2.5 text-slate-300" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
