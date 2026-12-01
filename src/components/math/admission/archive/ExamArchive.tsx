import { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, ExternalLink, FileText, KeyRound, Timer, PencilLine, TrendingUp, Archive } from 'lucide-react';
import { cn } from '@/lib/utils';
import { EXAM_TYPE_LABEL, type ExamType } from '../types';
import { OH_ARCHIVE_PAGE, OH_EXAMS, ohCode, ohPdfUrl, type OhExam } from './ohExams';

const SCORE_KEY = 'diakzona_admission_oh_scores';
interface SavedScore {
  points: number;
  at: string; // ISO dátum
}

const readScores = (): Record<string, SavedScore> => {
  try {
    return JSON.parse(localStorage.getItem(SCORE_KEY) || '{}');
  } catch {
    return {};
  }
};

const scoreTone = (p: number) =>
  p >= 40 ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : p >= 25 ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-rose-100 text-rose-800 border-rose-200';

/** „Felvételi feladatsorok” menüpont: a hivatalos OH-feladatsorok linkjei + önértékelés. */
export function ExamArchive({ examType }: { examType: ExamType }) {
  const [scores, setScores] = useState<Record<string, SavedScore>>(readScores);
  const code = ohCode(examType);
  const exams = OH_EXAMS[examType];

  const byYear = useMemo(() => {
    const m = new Map<number, OhExam[]>();
    exams.forEach((e) => m.set(e.year, [...(m.get(e.year) ?? []), e]));
    return [...m.entries()].sort((a, b) => b[0] - a[0]);
  }, [exams]);

  const keyOf = (e: OhExam) => `${code}_${e.year}_${e.round}`;

  const save = (e: OhExam, raw: string) => {
    const k = keyOf(e);
    const next = { ...readScores() };
    if (raw.trim() === '') delete next[k];
    else {
      const p = Math.max(0, Math.min(50, Math.round(Number(raw.replace(',', '.')))));
      if (Number.isNaN(p)) return;
      next[k] = { points: p, at: new Date().toISOString() };
    }
    try {
      localStorage.setItem(SCORE_KEY, JSON.stringify(next));
    } catch {
      /* privát mód */
    }
    setScores(next);
  };

  const mine = exams
    .map((e) => ({ e, s: scores[keyOf(e)] }))
    .filter((x): x is { e: OhExam; s: SavedScore } => !!x.s)
    .sort((a, b) => a.s.at.localeCompare(b.s.at));
  const avg = mine.length ? Math.round(mine.reduce((t, x) => t + x.s.points, 0) / mine.length) : null;
  const best = mine.length ? Math.max(...mine.map((x) => x.s.points)) : null;

  return (
    <div className="space-y-6 text-left">
      {/* Bevezető + hogyan használd */}
      <section className="rounded-3xl bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-800 text-white p-6 md:p-8 shadow-lg">
        <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-purple-200">
          <Archive className="w-4 h-4" /> Hivatalos feladatsorok • {EXAM_TYPE_LABEL[examType]}
        </div>
        <h2 className="mt-1 text-xl md:text-2xl font-black">Központi írásbeli – korábbi évek matematika feladatsorai</h2>
        <p className="mt-2 text-sm text-purple-100 max-w-3xl">
          Az Oktatási Hivatal minden évben közzéteszi a feladatlapokat és a javítási-értékelési útmutatókat. Itt évenként megtalálod őket (a fő és a pótló
          időpontét is); a gombok az eredeti PDF-et nyitják meg az oktatas.hu oldalon.
        </p>
        <div className="mt-5 grid sm:grid-cols-3 gap-3">
          {[
            { icon: <Timer className="w-4 h-4" />, t: '1. Írd meg időre', d: '45 perc, zsebszámológép nélkül – ahogy a felvételin.' },
            { icon: <KeyRound className="w-4 h-4" />, t: '2. Javítsd ki', d: 'A javítási útmutató szerint, részpontonként.' },
            { icon: <PencilLine className="w-4 h-4" />, t: '3. Írd be a pontod', d: 'Lent minden feladatsornál – így látod, hogyan fejlődsz.' },
          ].map((s) => (
            <div key={s.t} className="rounded-2xl bg-white/10 border border-white/15 p-3">
              <div className="flex items-center gap-1.5 text-sm font-bold">
                {s.icon} {s.t}
              </div>
              <div className="text-xs text-purple-100 mt-1">{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Saját eredmények */}
      {mine.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-3">
            <span className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-purple-600" /> Az eredményeid
            </span>
            <span className="text-sm text-slate-700">
              Megírt feladatsor: <strong>{mine.length}</strong>
            </span>
            <span className="text-sm text-slate-700">
              Átlag: <strong>{avg}</strong> / 50
            </span>
            <span className="text-sm text-slate-700">
              Legjobb: <strong>{best}</strong> / 50
            </span>
          </div>
          <div className="flex items-end gap-2 h-28">
            {mine.map(({ e, s }) => (
              <div key={keyOf(e)} className="flex-1 min-w-[28px] max-w-[60px] flex flex-col items-center gap-1" title={`${e.year} ${e.round === 1 ? 'fő' : 'pótló'}: ${s.points} pont`}>
                <span className="text-[10px] font-bold text-slate-600">{s.points}</span>
                <div
                  className={cn('w-full rounded-t-md', s.points >= 40 ? 'bg-emerald-400' : s.points >= 25 ? 'bg-amber-400' : 'bg-rose-400')}
                  style={{ height: `${Math.max(6, (s.points / 50) * 80)}px` }}
                />
                <span className="text-[9px] text-slate-400 whitespace-nowrap">
                  {e.year}
                  {e.round === 2 ? 'P' : ''}
                </span>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-slate-400 mt-1">Időrendben, ahogy beírtad. P = pótló feladatsor. Az eredmények ezen az eszközön tárolódnak.</div>
        </section>
      )}

      {/* Évek */}
      <div className="grid md:grid-cols-2 gap-4">
        {byYear.map(([year, list]) => (
          <section key={year} className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-black text-slate-900">{year}. évi központi írásbeli</h3>
              <span className="text-[10px] font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">45 perc • 50 pont</span>
            </div>
            <div className="divide-y divide-slate-100">
              {list
                .sort((a, b) => a.round - b.round)
                .map((e) => {
                  const s = scores[keyOf(e)];
                  return (
                    <div key={e.round} className="p-4 space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <CalendarDays className="w-4 h-4 text-slate-400" />
                        <span className="font-bold text-slate-800">{e.round === 1 ? 'Fő időpont' : 'Pótló időpont'}</span>
                        {e.date && <span className="text-slate-500">• {e.date}</span>}
                        {s && (
                          <span className={cn('ml-auto text-[11px] font-black px-2 py-0.5 rounded-full border inline-flex items-center gap-1', scoreTone(s.points))}>
                            <CheckCircle2 className="w-3 h-3" /> {s.points} / 50
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {e.fl && (
                          <a
                            href={ohPdfUrl(code, e.year, e.round, 'fl')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 hover:border-purple-300 hover:bg-purple-50 px-3 py-2 text-xs font-bold text-slate-700"
                          >
                            <FileText className="w-4 h-4 text-purple-600" /> Feladatlap <ExternalLink className="w-3 h-3 text-slate-400" />
                          </a>
                        )}
                        {e.ut && (
                          <a
                            href={ohPdfUrl(code, e.year, e.round, 'ut')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 px-3 py-2 text-xs font-bold text-white"
                          >
                            <KeyRound className="w-4 h-4" /> Javítási útmutató <ExternalLink className="w-3 h-3 opacity-70" />
                          </a>
                        )}
                        <label className="ml-auto inline-flex items-center gap-1.5 text-xs text-slate-500">
                          Pontom:
                          <input
                            type="number"
                            min={0}
                            max={50}
                            inputMode="numeric"
                            defaultValue={s?.points ?? ''}
                            placeholder="–"
                            onBlur={(ev) => save(e, ev.currentTarget.value)}
                            onKeyDown={(ev) => ev.key === 'Enter' && (ev.currentTarget as HTMLInputElement).blur()}
                            className="w-16 rounded-lg border border-slate-200 px-2 py-1.5 text-sm font-bold text-slate-800 text-center focus:outline-none focus:ring-2 focus:ring-purple-300"
                          />
                          / 50
                        </label>
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>
        ))}
      </div>

      <p className="text-xs text-slate-500">
        Forrás: Oktatási Hivatal,{' '}
        <a className="text-purple-700 underline" href={OH_ARCHIVE_PAGE} target="_blank" rel="noopener noreferrer">
          Központi írásbeli feladatsorok
        </a>
        . A régebbi évek (2001-től) feladatsorai is ott érhetők el.
      </p>
    </div>
  );
}
