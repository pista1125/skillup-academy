import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { fetchMyTournamentEntries, fetchResultsForUsers, gameOf, type SpeedMathResultDoc } from '@/services/speedMathService';
import { newlyEarned, newlyEarnedTrophy, type Badge, type PlayMode, type RoundSummary, type TrophySummary } from './engine/badges';
import type { RoundResult } from './engine/types';

const LOCAL_KEY = 'villamszamolas_history';
const LOCAL_MAX = 400;

function isMult(key?: string) {
  return !!key && key.startsWith('m:');
}

export function summarize(r: RoundResult, mode: PlayMode): RoundSummary {
  const s: RoundSummary = {
    at: Date.now(),
    mode,
    score: r.score,
    answered: r.answered,
    correct: r.correct,
    durationSec: r.durationSec,
    multCorrect: r.items.filter((i) => i.ok && isMult(i.key)).length,
  };
  if (r.maxLevel != null) s.maxLevel = r.maxLevel;
  return s;
}

function fromDoc(d: SpeedMathResultDoc): RoundSummary {
  return {
    at: d.createdAtMs,
    mode: d.mode,
    score: d.score,
    answered: d.answered,
    correct: d.correct,
    durationSec: d.durationSec,
    multCorrect: (d.items ?? []).filter((i) => i.ok && isMult(i.k)).length,
    maxLevel: d.maxLevel,
  };
}

function loadLocal(): RoundSummary[] {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    const list = raw ? (JSON.parse(raw) as RoundSummary[]) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveLocal(list: RoundSummary[]) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(list.slice(-LOCAL_MAX)));
  } catch {
    /* privát mód / tele a tárhely */
  }
}

/**
 * A kitűzőkhöz szükséges előzmények. Bejelentkezve a Firestore-eredményekből (bármely eszközről),
 * vendégként a böngészőben tárolt összefoglalókból dolgozik.
 */
export function useBadgeTracker() {
  const { user } = useAuth();
  const [summaries, setSummaries] = useState<RoundSummary[]>(() => loadLocal());
  const [loaded, setLoaded] = useState(!user);
  const listRef = useRef(summaries);
  listRef.current = summaries;
  /** Bajnoki végeredmények (csak bejelentkezve). */
  const [trophies, setTrophies] = useState<TrophySummary[]>([]);
  const trophyRef = useRef(trophies);
  trophyRef.current = trophies;

  useEffect(() => {
    let alive = true;
    if (!user) {
      setTrophies([]);
      return;
    }
    fetchMyTournamentEntries(user.uid)
      .then((list) => alive && setTrophies(list.map((e) => ({ place: e.place }))))
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [user]);

  useEffect(() => {
    let alive = true;
    if (!user) {
      setSummaries(loadLocal());
      setLoaded(true);
      return;
    }
    setLoaded(false);
    fetchResultsForUsers([user.uid])
      .then((docs) => {
        if (!alive) return;
        setSummaries(docs.filter((d) => gameOf(d) === 'villam').map(fromDoc).sort((a, b) => a.at - b.at));
        setLoaded(true);
      })
      .catch(() => {
        if (!alive) return;
        setSummaries(loadLocal());
        setLoaded(true);
      });
    return () => {
      alive = false;
    };
  }, [user]);

  /** Egy lejátszott kör rögzítése; visszaadja a most megszerzett kitűzőket. */
  const record = useCallback((r: RoundResult, mode: PlayMode): Badge[] => {
    if (r.answered === 0) return [];
    const s = summarize(r, mode);
    const before = listRef.current;
    const fresh = newlyEarned(before, s, trophyRef.current);
    const next = [...before, s];
    listRef.current = next;
    setSummaries(next);
    saveLocal([...loadLocal(), s]);
    return fresh;
  }, []);

  /** Egy bajnoki végeredmény rögzítése; visszaadja a most megszerzett kitűzőket. */
  const recordTrophy = useCallback((t: TrophySummary): Badge[] => {
    const fresh = newlyEarnedTrophy(listRef.current, trophyRef.current, t);
    const next = [...trophyRef.current, t];
    trophyRef.current = next;
    setTrophies(next);
    return fresh;
  }, []);

  return { summaries, trophies, loaded, record, recordTrophy };
}
