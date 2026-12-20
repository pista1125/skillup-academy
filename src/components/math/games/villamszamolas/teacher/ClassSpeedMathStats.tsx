import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowDownRight, ArrowRight, ArrowUpRight, ChevronDown, Grid3x3, History, Loader2, Play, Table2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import type { TeacherClass } from '@/services/teacherClassService';
import { useStudentNames } from '@/services/studentNameService';
import {
  fetchHostSessions,
  fetchResultsForUsers,
  gameOf,
  type SpeedMathResultDoc,
  type SpeedMathSession,
} from '@/services/speedMathService';
import { TYPE_BY_ID } from '../engine/generators';
import { durationLabel } from '../SetupPanel';

type Period = 7 | 30 | 0;
const DAY = 24 * 60 * 60 * 1000;

const ppm = (r: { score: number; durationSec: number }) => (r.durationSec ? (r.score / r.durationSec) * 60 : 0);
const f1 = (n: number) => n.toFixed(1).replace('.', ',');
const dateStr = (ms: number) => new Date(ms).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' });

interface Props {
  currentClass: TeacherClass;
}

export function ClassSpeedMathStats({ currentClass }: Props) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [period, setPeriod] = useState<Period>(30);
  const [results, setResults] = useState<SpeedMathResultDoc[] | null>(null);
  const [sessions, setSessions] = useState<SpeedMathSession[]>([]);
  const [heatStudent, setHeatStudent] = useState<string | 'all'>('all');
  const [error, setError] = useState(false);

  const studentIds = useMemo(
    () => (currentClass.students ?? []).map((s) => s.userId).filter(Boolean),
    [currentClass.students],
  );

  useEffect(() => {
    let alive = true;
    setResults(null);
    setError(false);
    fetchResultsForUsers(studentIds)
      .then((r) => alive && setResults(r.filter((x) => gameOf(x) === 'villam')))
      .catch(() => {
        if (!alive) return;
        setError(true);
        setResults([]);
      });
    if (user) fetchHostSessions(user.uid, currentClass.id).then((s) => alive && setSessions(s.filter((x) => gameOf(x) === 'villam'))).catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [studentIds, user, currentClass.id]);

  const filtered = useMemo(() => {
    if (!results) return [];
    if (!period) return results;
    const from = Date.now() - period * DAY;
    return results.filter((r) => r.createdAtMs >= from);
  }, [results, period]);

  const byStudent = useMemo(() => {
    const m = new Map<string, SpeedMathResultDoc[]>();
    for (const r of filtered) {
      const list = m.get(r.userId) ?? [];
      list.push(r);
      m.set(r.userId, list);
    }
    return m;
  }, [filtered]);

  return (
    <div className="space-y-6">
      {/* Fejléc */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-md">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-lg font-black text-slate-900 dark:text-white">Villámszámolás – {currentClass.name}</h4>
            <p className="text-xs text-slate-500">Egyéni gyakorlások és osztályjátékok együtt. A pont/perc a különböző hosszú körök összevetésére szolgál.</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl bg-slate-100 dark:bg-slate-900 p-1">
            {([7, 30, 0] as Period[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={cn('px-3 py-1.5 rounded-lg text-xs font-black', period === p ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500')}
              >
                {p ? `${p} nap` : 'Összes'}
              </button>
            ))}
          </div>
          <Button
            size="sm"
            onClick={() => navigate(`/jatekok/villamszamolas?indit=1&osztaly=${currentClass.id}`)}
            className="rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black"
          >
            <Play className="w-4 h-4 mr-1.5" /> Játék indítása az osztálynak
          </Button>
        </div>
      </div>

      {results === null ? (
        <div className="flex items-center justify-center gap-2 py-12 text-slate-500">
          <Loader2 className="w-5 h-5 animate-spin" /> Eredmények betöltése…
        </div>
      ) : error ? (
        <p className="text-sm text-rose-600">Nem sikerült betölteni az eredményeket.</p>
      ) : (
        <>
          <StudentTable currentClass={currentClass} byStudent={byStudent} onPick={setHeatStudent} />
          <TypeMatrix currentClass={currentClass} byStudent={byStudent} />
          <MultiplicationHeatmap currentClass={currentClass} results={filtered} student={heatStudent} onStudent={setHeatStudent} />
          <SessionHistory sessions={sessions} />
        </>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------

function Section({ icon, title, children, hint }: { icon: React.ReactNode; title: string; children: React.ReactNode; hint?: string }) {
  return (
    <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
      <h5 className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-slate-600 dark:text-slate-300">
        {icon}
        {title}
      </h5>
      {hint && <p className="text-xs text-slate-500 mt-1">{hint}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function StudentTable({
  currentClass,
  byStudent,
  onPick,
}: {
  currentClass: TeacherClass;
  byStudent: Map<string, SpeedMathResultDoc[]>;
  onPick: (uid: string) => void;
}) {
  const rows = (currentClass.students ?? []).map((s) => {
    const list = byStudent.get(s.userId) ?? []; // legfrissebb elöl
    const answered = list.reduce((a, r) => a + r.answered, 0);
    const correct = list.reduce((a, r) => a + r.correct, 0);
    const timeSum = list.reduce((a, r) => a + r.avgMs * r.answered, 0);
    const rates = list.map(ppm);
    let trend: number | null = null;
    if (list.length >= 4) {
      const recent = rates.slice(0, 3);
      const before = rates.slice(3, 6);
      trend = recent.reduce((a, b) => a + b, 0) / recent.length - before.reduce((a, b) => a + b, 0) / before.length;
    }
    return {
      student: s,
      games: list.length,
      best: rates.length ? Math.max(...rates) : null,
      avg: rates.length ? rates.reduce((a, b) => a + b, 0) / rates.length : null,
      acc: answered ? Math.round((correct / answered) * 100) : null,
      avgMs: answered ? timeSum / answered : null,
      trend,
      last: list[0]?.createdAtMs ?? null,
    };
  });
  rows.sort((a, b) => (b.avg ?? -1) - (a.avg ?? -1));

  return (
    <Section icon={<Table2 className="w-4 h-4 text-indigo-500" />} title="Diákok" hint="Kattints egy diákra a szorzótábla-hőtérképéhez.">
      <div className="overflow-x-auto -mx-2">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="text-left text-[11px] font-black uppercase tracking-wider text-slate-400">
              <th className="px-2 py-2">Diák</th>
              <th className="px-2 py-2 text-right">Játék</th>
              <th className="px-2 py-2 text-right">Legjobb pont/perc</th>
              <th className="px-2 py-2 text-right">Átlag pont/perc</th>
              <th className="px-2 py-2 text-right">Pontosság</th>
              <th className="px-2 py-2 text-right">Átl. idő</th>
              <th className="px-2 py-2 text-center">Trend</th>
              <th className="px-2 py-2 text-right">Utoljára</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr
                key={r.student.userId || r.student.userCode}
                onClick={() => r.games && onPick(r.student.userId)}
                className={cn('border-t border-slate-100 dark:border-slate-800', r.games ? 'cursor-pointer hover:bg-amber-50/60 dark:hover:bg-amber-950/20' : 'text-slate-400')}
              >
                <td className="px-2 py-2 font-bold text-slate-800 dark:text-slate-100">{r.student.name}</td>
                <td className="px-2 py-2 text-right tabular-nums">{r.games || '–'}</td>
                <td className="px-2 py-2 text-right tabular-nums font-black">{r.best !== null ? f1(r.best) : '–'}</td>
                <td className="px-2 py-2 text-right tabular-nums">{r.avg !== null ? f1(r.avg) : '–'}</td>
                <td className={cn('px-2 py-2 text-right tabular-nums font-bold', r.acc === null ? '' : r.acc >= 90 ? 'text-emerald-600' : r.acc >= 70 ? 'text-amber-600' : 'text-rose-600')}>
                  {r.acc !== null ? `${r.acc}%` : '–'}
                </td>
                <td className="px-2 py-2 text-right tabular-nums">{r.avgMs !== null ? `${f1(r.avgMs / 1000)} mp` : '–'}</td>
                <td className="px-2 py-2">
                  {r.trend === null ? (
                    <span className="block text-center text-slate-300">–</span>
                  ) : r.trend > 0.5 ? (
                    <ArrowUpRight className="w-4 h-4 mx-auto text-emerald-600" aria-label="javul" />
                  ) : r.trend < -0.5 ? (
                    <ArrowDownRight className="w-4 h-4 mx-auto text-rose-600" aria-label="romlik" />
                  ) : (
                    <ArrowRight className="w-4 h-4 mx-auto text-slate-400" aria-label="stagnál" />
                  )}
                </td>
                <td className="px-2 py-2 text-right text-xs text-slate-500">{r.last ? dateStr(r.last) : '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

function TypeMatrix({ currentClass, byStudent }: { currentClass: TeacherClass; byStudent: Map<string, SpeedMathResultDoc[]> }) {
  const { typeIds, cells } = useMemo(() => {
    const cells = new Map<string, { n: number; ok: number }>(); // `${uid}|${type}`
    const types = new Set<string>();
    for (const [uid, list] of byStudent) {
      for (const r of list) {
        for (const it of r.items ?? []) {
          types.add(it.t);
          const key = `${uid}|${it.t}`;
          const c = cells.get(key) ?? { n: 0, ok: 0 };
          c.n++;
          if (it.ok) c.ok++;
          cells.set(key, c);
        }
      }
    }
    const typeIds = [...types].sort((a, b) => (TYPE_BY_ID[a]?.grade ?? 9) - (TYPE_BY_ID[b]?.grade ?? 9) || a.localeCompare(b));
    return { typeIds, cells };
  }, [byStudent]);

  if (typeIds.length === 0) {
    return (
      <Section icon={<Grid3x3 className="w-4 h-4 text-indigo-500" />} title="Feladattípusok">
        <p className="text-sm text-slate-500">Ebben az időszakban még nem játszott senki az osztályból.</p>
      </Section>
    );
  }

  return (
    <Section
      icon={<Grid3x3 className="w-4 h-4 text-indigo-500" />}
      title="Feladattípusok × diákok (pontosság)"
      hint="Zöld: 90% fölött · sárga: 70–90% · piros: 70% alatt · halvány: 3-nál kevesebb válasz."
    >
      <div className="overflow-x-auto -mx-2">
        <table className="text-xs border-separate border-spacing-1">
          <thead>
            <tr>
              <th />
              {typeIds.map((t) => (
                <th key={t} className="align-bottom px-1 pb-1">
                  <div className="w-16 text-[10px] font-bold text-slate-500 leading-tight" title={TYPE_BY_ID[t]?.title}>
                    {TYPE_BY_ID[t]?.grade}. · {TYPE_BY_ID[t]?.title ?? t}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(currentClass.students ?? []).map((s) => (
              <tr key={s.userId || s.userCode}>
                <td className="pr-2 font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">{s.name}</td>
                {typeIds.map((t) => {
                  const c = cells.get(`${s.userId}|${t}`);
                  if (!c) return <td key={t} className="w-16 h-8 rounded-lg bg-slate-50 dark:bg-slate-800/50" />;
                  const pct = Math.round((c.ok / c.n) * 100);
                  return (
                    <td
                      key={t}
                      title={`${c.ok}/${c.n} helyes`}
                      className={cn(
                        'w-16 h-8 rounded-lg text-center font-black tabular-nums',
                        pct >= 90 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200' : pct >= 70 ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200' : 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200',
                        c.n < 3 && 'opacity-50',
                      )}
                    >
                      {pct}%
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

function MultiplicationHeatmap({
  currentClass,
  results,
  student,
  onStudent,
}: {
  currentClass: TeacherClass;
  results: SpeedMathResultDoc[];
  student: string | 'all';
  onStudent: (s: string | 'all') => void;
}) {
  const grid = useMemo(() => {
    const m = new Map<string, { n: number; bad: number; ms: number }>();
    for (const r of results) {
      if (student !== 'all' && r.userId !== student) continue;
      for (const it of r.items ?? []) {
        if (!it.k?.startsWith('m:')) continue;
        const [, a, b] = it.k.split(':').map(Number);
        for (const key of [`${a}:${b}`, `${b}:${a}`]) {
          const c = m.get(key) ?? { n: 0, bad: 0, ms: 0 };
          c.n++;
          if (!it.ok) c.bad++;
          c.ms += it.ms;
          m.set(key, c);
          if (a === b) break;
        }
      }
    }
    return m;
  }, [results, student]);

  const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const hasData = grid.size > 0;

  // a leggyengébb szorzatok listája
  const weakest = useMemo(() => {
    const seen = new Set<string>();
    const rows: { a: number; b: number; n: number; bad: number; avg: number }[] = [];
    for (const [key, c] of grid) {
      const [a, b] = key.split(':').map(Number);
      const id = `${Math.min(a, b)}:${Math.max(a, b)}`;
      if (seen.has(id) || a > b) continue;
      seen.add(id);
      rows.push({ a, b, n: c.n, bad: c.bad, avg: c.ms / c.n });
    }
    return rows
      .filter((r) => r.n >= 2)
      .sort((x, y) => y.bad / y.n - x.bad / x.n || y.avg - x.avg)
      .slice(0, 6);
  }, [grid]);

  return (
    <Section
      icon={<Grid3x3 className="w-4 h-4 text-rose-500" />}
      title="Szorzótábla-hőtérkép"
      hint="A szorzás- és bennfoglalás-feladatokból. Piros: gyakori hiba · sárga: lassú (4 mp felett) · zöld: biztos · szürke: nincs adat."
    >
      <div className="flex flex-wrap gap-1.5 mb-4">
        <button
          type="button"
          onClick={() => onStudent('all')}
          className={cn('px-3 py-1.5 rounded-lg text-xs font-bold border', student === 'all' ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-slate-700')}
        >
          Egész osztály
        </button>
        {(currentClass.students ?? []).map((s) => (
          <button
            key={s.userId || s.userCode}
            type="button"
            onClick={() => onStudent(s.userId)}
            className={cn('px-3 py-1.5 rounded-lg text-xs font-bold border', student === s.userId ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-slate-700')}
          >
            {s.name}
          </button>
        ))}
      </div>

      {!hasData ? (
        <p className="text-sm text-slate-500">Nincs még szorzótáblás adat ebben az időszakban.</p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="overflow-x-auto">
            <table className="border-separate border-spacing-1 text-xs">
              <thead>
                <tr>
                  <th className="w-8 text-slate-400">·</th>
                  {nums.map((n) => (
                    <th key={n} className="w-9 text-slate-500 font-black">{n}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {nums.map((a) => (
                  <tr key={a}>
                    <th className="text-slate-500 font-black">{a}</th>
                    {nums.map((b) => {
                      const c = grid.get(`${a}:${b}`);
                      const errRate = c ? c.bad / c.n : 0;
                      const avg = c ? c.ms / c.n : 0;
                      return (
                        <td
                          key={b}
                          title={c ? `${a} · ${b} = ${a * b}\n${c.n} válasz, ${c.bad} hiba, átlag ${f1(avg / 1000)} mp` : `${a} · ${b}: nincs adat`}
                          className={cn(
                            'w-9 h-9 rounded-md text-center font-bold tabular-nums',
                            !c
                              ? 'bg-slate-100 text-slate-300 dark:bg-slate-800 dark:text-slate-600'
                              : errRate >= 0.25
                                ? 'bg-rose-400 text-white'
                                : errRate > 0
                                  ? 'bg-rose-200 text-rose-900'
                                  : avg > 4000
                                    ? 'bg-amber-300 text-amber-950'
                                    : avg > 2500
                                      ? 'bg-lime-200 text-lime-900'
                                      : 'bg-emerald-400 text-white',
                          )}
                        >
                          {a * b}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {weakest.length > 0 && (
            <div className="min-w-[200px]">
              <h6 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2">Gyakorlásra javasolt</h6>
              <ul className="space-y-1.5">
                {weakest.map((w) => (
                  <li key={`${w.a}:${w.b}`} className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3 py-2 text-sm">
                    <b>{w.a} · {w.b}</b>
                    <span className="text-xs text-slate-500">
                      {w.bad}/{w.n} hiba · {f1(w.avg / 1000)} mp
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </Section>
  );
}

function SessionHistory({ sessions }: { sessions: SpeedMathSession[] }) {
  const nameOf = useStudentNames();
  const [open, setOpen] = useState<string | null>(null);
  const withRounds = sessions.filter((s) => (s.rounds?.length ?? 0) > 0);
  return (
    <Section icon={<History className="w-4 h-4 text-indigo-500" />} title="Korábbi osztályjátékok">
      {withRounds.length === 0 ? (
        <p className="text-sm text-slate-500">Még nem volt lezárt osztályjáték ezzel az osztállyal.</p>
      ) : (
        <ul className="space-y-2">
          {withRounds.slice(0, 20).map((s) =>
            (s.rounds ?? []).map((r) => {
              const id = `${s.id}-${r.round}`;
              const isOpen = open === id;
              return (
                <li key={id} className="rounded-2xl border border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : id)}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left"
                  >
                    <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                      {new Date(r.endedAtMs).toLocaleString('hu-HU', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      <span className="ml-2 font-semibold text-slate-500">
                        {r.round}. kör · {durationLabel(r.durationSec)} · {r.standings.length} játékos
                      </span>
                    </span>
                    <span className="flex items-center gap-2 text-xs text-slate-500">
                      {r.standings[0] && <>🥇 {nameOf(r.standings[0].uid, r.standings[0].name)} ({r.standings[0].score})</>}
                      <ChevronDown className={cn('w-4 h-4 transition-transform', isOpen && 'rotate-180')} />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4">
                      <p className="text-xs text-slate-500 mb-2">
                        {r.typeIds.map((t) => TYPE_BY_ID[t]?.title ?? t).join(' · ')}
                      </p>
                      <ol className="text-sm space-y-1">
                        {r.standings.map((p, i) => (
                          <li key={i} className="flex justify-between gap-3">
                            <span>
                              <b className="inline-block w-6 text-slate-400">{i + 1}.</b>
                              {nameOf(p.uid, p.name)}
                              {p.uid === null && <span className="ml-1 text-[10px] uppercase text-slate-400">vendég</span>}
                            </span>
                            <span className="tabular-nums">
                              <b>{p.score}</b>
                              <span className="text-slate-400 text-xs ml-2">
                                {p.answered ? Math.round((p.correct / p.answered) * 100) : 0}%
                              </span>
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </li>
              );
            }),
          )}
        </ul>
      )}
    </Section>
  );
}
