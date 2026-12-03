import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { TeacherClass } from '@/services/teacherClassService';
import { fetchResultsForUsers, gameOf, type GameId, type SpeedMathResultDoc } from '@/services/speedMathService';
import { ClassSpeedMathStats } from '../villamszamolas/teacher/ClassSpeedMathStats';
import { GAME_META, parseLevel } from './gameMeta';

const GAMES: GameId[] = ['villam', 'kirako', 'szamegyenes', 'kincs'];
const DAY = 24 * 60 * 60 * 1000;
const dateStr = (ms: number) => new Date(ms).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' });

/** Tanári nézet: a villámszámolás részletes statisztikája, illetve a többi játék diákonkénti összesítője. */
export function ClassGameStats({ currentClass }: { currentClass: TeacherClass }) {
  const [game, setGame] = useState<GameId>('villam');
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Játék">
        {GAMES.map((g) => (
          <button
            key={g}
            type="button"
            role="tab"
            aria-selected={game === g}
            onClick={() => setGame(g)}
            className={cn('h-9 px-3 rounded-full border text-sm font-bold', game === g ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900' : 'border-slate-200 dark:border-slate-700')}
          >
            {GAME_META[g].emoji} {GAME_META[g].title}
          </button>
        ))}
      </div>
      {game === 'villam' ? <ClassSpeedMathStats currentClass={currentClass} /> : <GameSummary currentClass={currentClass} game={game} />}
    </div>
  );
}

interface Row {
  userId: string;
  name: string;
  rounds: number;
  best: number;
  bestLevel: number | null;
  accuracy: number | null;
  maxLevel: number | null;
  last: number | null;
}

function GameSummary({ currentClass, game }: { currentClass: TeacherClass; game: GameId }) {
  const navigate = useNavigate();
  const [period, setPeriod] = useState<7 | 30 | 0>(30);
  const [results, setResults] = useState<SpeedMathResultDoc[] | null>(null);
  const students = useMemo(() => (currentClass.students ?? []).filter((s) => s.userId), [currentClass.students]);

  useEffect(() => {
    let alive = true;
    setResults(null);
    fetchResultsForUsers(students.map((s) => s.userId))
      .then((r) => alive && setResults(r.filter((x) => gameOf(x) === game)))
      .catch(() => alive && setResults([]));
    return () => {
      alive = false;
    };
  }, [students, game]);

  const rows: Row[] = useMemo(() => {
    const from = period ? Date.now() - period * DAY : 0;
    const list = (results ?? []).filter((r) => r.createdAtMs >= from);
    return students
      .map((s) => {
        const mine = list.filter((r) => r.userId === s.userId);
        const best = mine.reduce<SpeedMathResultDoc | null>((b, r) => (!b || r.score > b.score ? r : b), null);
        const answered = mine.reduce((n, r) => n + r.answered, 0);
        return {
          userId: s.userId,
          name: s.name,
          rounds: mine.length,
          best: best?.score ?? 0,
          bestLevel: best ? parseLevel(best.typeIds, 0) : null,
          accuracy: answered ? Math.round((mine.reduce((n, r) => n + r.correct, 0) / answered) * 100) : null,
          maxLevel: mine.length ? Math.max(...mine.map((r) => parseLevel(r.typeIds, 0))) : null,
          last: mine.length ? Math.max(...mine.map((r) => r.createdAtMs)) : null,
        };
      })
      .sort((a, b) => b.rounds - a.rounds || a.name.localeCompare(b.name, 'hu'));
  }, [results, students, period]);

  const meta = GAME_META[game];
  const active = rows.filter((r) => r.rounds > 0).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-black">
            {meta.emoji} {meta.title} – {currentClass.name}
          </h3>
          <p className="text-sm text-slate-500">
            {active} / {rows.length} diák játszott a kiválasztott időszakban.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {([7, 30, 0] as const).map((p) => (
            <button key={p} type="button" onClick={() => setPeriod(p)} className={cn('h-9 px-3 rounded-xl border text-sm font-bold', period === p ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-slate-700')}>
              {p === 0 ? 'Összes' : `${p} nap`}
            </button>
          ))}
          <Button onClick={() => navigate(`${meta.path}?indit=1&osztaly=${currentClass.id}`)} className="h-9 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold">
            <Play className="w-4 h-4 mr-1.5" /> Játék indítása
          </Button>
        </div>
      </div>
      {results === null ? (
        <p className="text-sm text-slate-400 flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" /> Betöltés…
        </p>
      ) : rows.length === 0 ? (
        <p className="text-sm text-slate-500">Az osztályban még nincs diák.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900 text-left text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-3 py-2">Diák</th>
                <th className="px-3 py-2 text-right">Körök</th>
                <th className="px-3 py-2 text-right">Legjobb</th>
                <th className="px-3 py-2 text-right">Pontosság</th>
                <th className="px-3 py-2 text-right">Legmagasabb szint</th>
                <th className="px-3 py-2 text-right">Utoljára</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.userId} className={cn('border-t border-slate-100 dark:border-slate-800', r.rounds === 0 && 'text-slate-400')}>
                  <td className="px-3 py-2 font-bold">{r.name}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{r.rounds}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{r.rounds ? `${r.best} p${r.bestLevel ? ` (${r.bestLevel}. o.)` : ''}` : '–'}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{r.accuracy !== null ? `${r.accuracy}%` : '–'}</td>
                  <td className="px-3 py-2 text-right tabular-nums">{r.maxLevel ? `${r.maxLevel}. o.` : '–'}</td>
                  <td className="px-3 py-2 text-right">{r.last ? dateStr(r.last) : '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-xs text-slate-500">
        Pontosság: {game === 'kirako' ? 'pontosan kirakott feladványok aránya' : game === 'szamegyenes' ? 'a szakasz 3%-án belüli tippek aránya' : 'megtalált kincsek aránya'}.
      </p>
    </div>
  );
}
