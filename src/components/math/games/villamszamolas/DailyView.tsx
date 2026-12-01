import { useCallback, useEffect, useState } from 'react';
import { CalendarDays, Loader2, Play, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import {
  fetchDailyBoard,
  getMyDailyEntry,
  saveResult,
  submitDailyEntry,
  type DailyEntry,
} from '@/services/speedMathService';
import { PlayRound } from './PlayRound';
import { ResultView } from './ResultView';
import { Leaderboard } from './Standings';
import { GRADES } from './engine/generators';
import { dailyConfig, dayKey, shortName } from './engine/daily';
import type { Badge, PlayMode } from './engine/badges';
import type { RoundResult } from './engine/types';

const GRADE_KEY = 'villamszamolas_daily_grade';

function readGrade(): number {
  try {
    const g = Number(localStorage.getItem(GRADE_KEY));
    return g >= 1 && g <= 8 ? g : 5;
  } catch {
    return 5;
  }
}

interface DailyViewProps {
  onExit: () => void;
  record: (r: RoundResult, mode: PlayMode) => Badge[];
}

/** Napi kihívás: évfolyamonként ugyanaz a feladatsor mindenkinek; a ranglistán az első próbálkozás számít. */
export function DailyView({ onExit, record }: DailyViewProps) {
  const { user, profile } = useAuth();
  const [grade, setGrade] = useState(readGrade);
  const [board, setBoard] = useState<DailyEntry[] | null>(null);
  const [mine, setMine] = useState<DailyEntry | null>(null);
  const [phase, setPhase] = useState<'intro' | 'play' | 'result'>('intro');
  const [result, setResult] = useState<RoundResult | null>(null);
  const [badges, setBadges] = useState<Badge[]>([]);
  const [counted, setCounted] = useState(false);
  const [playId, setPlayId] = useState(0);
  const [day] = useState(dayKey); // a nap rögzül a nézet megnyitásakor (éjfélkor ne ugorjon)
  const cfg = dailyConfig(grade, day);
  const startPlay = () => {
    setPlayId((n) => n + 1);
    setPhase('play');
  };

  const load = useCallback(async () => {
    if (!user) {
      setBoard([]);
      return;
    }
    setBoard(null);
    const [b, m] = await Promise.all([fetchDailyBoard(cfg.id).catch(() => []), getMyDailyEntry(cfg.id, user.uid).catch(() => null)]);
    setBoard(b);
    setMine(m);
  }, [user, cfg.id]);

  useEffect(() => {
    load();
    try {
      localStorage.setItem(GRADE_KEY, String(grade));
    } catch {
      /* nincs tárhely */
    }
  }, [load, grade]);

  const handleFinish = async (r: RoundResult) => {
    setResult(r);
    setPhase('result');
    setBadges(record(r, 'daily'));
    setCounted(false);
    if (!user || r.answered === 0) return;
    const name = shortName(profile?.full_name?.trim() || profile?.username?.trim() || 'Diák');
    saveResult({ userId: user.uid, userName: name, mode: 'daily', sessionId: null, classId: null, result: r }).catch(() => undefined);
    if (!mine) {
      const ok = await submitDailyEntry(cfg.id, user.uid, { name, score: r.score, answered: r.answered, correct: r.correct, avgMs: r.avgMs });
      setCounted(ok);
    }
    load();
  };

  if (phase === 'play') {
    return (
      <PlayRound
        key={`${cfg.id}-${playId}`}
        typeIds={cfg.typeIds}
        seed={cfg.seed}
        durationSec={cfg.durationSec}
        allowSkip
        onFinish={handleFinish}
        onQuit={() => setPhase('intro')}
        badge={`Napi kihívás · ${grade}. osztály`}
      />
    );
  }

  const leaderboard = (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
      <h3 className="text-sm font-black uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5">
        <Trophy className="w-4 h-4 text-amber-500" /> Mai ranglista – {grade}. osztály
      </h3>
      {!user ? (
        <p className="text-sm text-slate-500">A ranglistát bejelentkezve látod, és csak bejelentkezve kerülsz fel rá. Játszani vendégként is lehet.</p>
      ) : board === null ? (
        <p className="text-sm text-slate-400 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Betöltés…</p>
      ) : board.length === 0 ? (
        <p className="text-sm text-slate-500">Ma még senki sem játszott ezen a szinten – legyél te az első!</p>
      ) : (
        <Leaderboard rows={board.slice(0, 20)} highlightId={user.uid} compact />
      )}
      {mine && board && board.length > 20 && (
        <p className="mt-2 text-xs text-slate-500">
          A helyezésed: {board.findIndex((e) => e.id === user?.uid) + 1}. / {board.length}
        </p>
      )}
    </div>
  );

  if (phase === 'result' && result) {
    return (
      <ResultView
        result={result}
        title="Napi kihívás"
        newBadges={badges}
        onRestart={startPlay}
        onBack={() => setPhase('intro')}
      >
        <p className={cn('text-center text-sm font-bold', counted ? 'text-emerald-600' : 'text-slate-500')}>
          {!user
            ? 'Vendégként játszottál – a ranglistára bejelentkezve kerülhetsz fel.'
            : counted
              ? 'Felkerültél a mai ranglistára!'
              : mine
                ? `A ranglistán az első próbálkozásod számít (${mine.score} pont). Ez gyakorló kör volt.`
                : 'Nem sikerült menteni a ranglistára.'}
        </p>
        {leaderboard}
      </ResultView>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-600 text-white flex items-center justify-center">
            <CalendarDays className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">Napi kihívás – {cfg.day.replace(/-/g, '. ')}.</h2>
            <p className="text-sm text-slate-500">1 perc, az évfolyam összes feladattípusa. Ma mindenki ugyanazokat a feladatokat kapja; a ranglistán az első próbálkozás számít.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {GRADES.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGrade(g)}
              className={cn(
                'h-11 min-w-[64px] px-3 rounded-xl border-2 text-sm font-black',
                grade === g ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300',
              )}
            >
              {g}. oszt.
            </button>
          ))}
        </div>
        {mine && (
          <p className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 px-4 py-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
            Ma már teljesítetted ezt a szintet: {mine.score} pont. Újra játszhatsz gyakorlásként.
          </p>
        )}
        <div className="flex justify-center gap-3">
          <Button variant="ghost" onClick={onExit} className="h-12 rounded-xl font-bold">Vissza</Button>
          <Button onClick={startPlay} className="h-12 px-8 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-black">
            <Play className="w-4 h-4 mr-2" /> {mine ? 'Gyakorló kör' : 'Indulás'}
          </Button>
        </div>
      </div>
      {leaderboard}
    </div>
  );
}
