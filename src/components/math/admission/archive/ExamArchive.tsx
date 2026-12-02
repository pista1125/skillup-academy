import { useMemo, useState } from 'react';
import { Archive, CalendarDays, Cloud, ExternalLink, FileText, KeyRound, PencilLine, Play, RotateCcw, Timer, TrendingUp, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { EXAM_TYPE_LABEL, type ExamType } from '../types';
import { EXAM_MAX_POINTS, EXAM_MINUTES, FIRST_YEAR, LAST_YEAR, OH_ARCHIVE_PAGE, OH_EXAMS, examDate, examKey, ohCode, pdfUrl, roundLabel, shortExamLabel, type OhExam } from './ohExams';
import { readSession, useExamAttempts, type ExamAttempt } from './examResults';
import { AttemptResult, ExamSession, pctTone } from './ExamSession';

const scoreTone = (p: number) =>
  p >= 40 ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : p >= 25 ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-rose-100 text-rose-800 border-rose-200';

const parseKey = (k: string): OhExam | undefined => {
  const [, y, r] = k.split('_');
  return OH_EXAMS.find((e) => e.year === Number(y) && e.round === Number(r));
};
const shortLabel = shortExamLabel;
const fullLabel = (e: OhExam) => `${e.year}. évi központi írásbeli – ${roundLabel(e.round).toLowerCase()}`;

/** „Felvételi feladatsorok” menüpont: hivatalos OH-feladatsorok próbaírása, javítása és az eredmények követése. */
export function ExamArchive({ examType }: { examType: ExamType }) {
  const code = ohCode(examType);
  const { attempts: allAttempts, addAttempt, signedIn, synced } = useExamAttempts();
  const [running, setRunning] = useState<OhExam | null>(null);
  const [viewing, setViewing] = useState<ExamAttempt | null>(null);

  const attempts = useMemo(() => allAttempts.filter((a) => a.examKey.startsWith(`${code}_`)), [allAttempts, code]);
  const pending = useMemo(() => {
    const s = readSession();
    return s && s.examKey.startsWith(`${code}_`) ? parseKey(s.examKey) : undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, running]);

  const byYear = useMemo(() => {
    const m = new Map<number, OhExam[]>();
    OH_EXAMS.forEach((e) => m.set(e.year, [...(m.get(e.year) ?? []), e]));
    return [...m.entries()].sort((a, b) => b[0] - a[0]);
  }, []);

  if (running) {
    return <ExamSession key={examKey(code, running)} code={code} exam={running} onExit={() => setRunning(null)} onSave={addAttempt} />;
  }

  const avg = attempts.length ? Math.round(attempts.reduce((t, a) => t + a.total, 0) / attempts.length) : null;
  const best = attempts.length ? Math.max(...attempts.map((a) => a.total)) : null;
  const detailed = attempts.filter((a) => a.taskPoints && a.taskMax);
  const maxTasks = Math.max(0, ...detailed.map((a) => a.taskMax!.length));

  return (
    <div className="space-y-6 text-left">
      {/* Bevezető */}
      <section className="rounded-3xl bg-gradient-to-br from-purple-700 via-indigo-700 to-blue-800 text-white p-6 md:p-8 shadow-lg">
        <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-purple-200">
          <Archive className="w-4 h-4" /> Hivatalos feladatsorok • {EXAM_TYPE_LABEL[examType]}
        </div>
        <h2 className="mt-1 text-xl md:text-2xl font-black">
          Központi írásbeli – matematika, {FIRST_YEAR}–{LAST_YEAR}
        </h2>
        <p className="mt-2 text-sm text-purple-100 max-w-3xl">
          Írd meg a korábbi évek feladatsorait úgy, mint a felvételin: időre, utána javítsd ki magad a hivatalos útmutató alapján. Feladatonként látni fogod,
          hol hagysz pontot.
        </p>
        <div className="mt-5 grid sm:grid-cols-3 gap-3">
          {[
            { icon: <Timer className="w-4 h-4" />, t: '1. Írd meg időre', d: `${EXAM_MINUTES} perc, zsebszámológép nélkül – az óra itt jár.` },
            { icon: <KeyRound className="w-4 h-4" />, t: '2. Javítsd ki', d: 'Beadás után megnyílik az útmutató: feladatonként pontozol.' },
            { icon: <PencilLine className="w-4 h-4" />, t: '3. Kövesd a fejlődésed', d: 'Lent látod az eredményeidet és a gyenge pontjaidat.' },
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

      {pending && (
        <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 flex flex-wrap items-center gap-3">
          <Timer className="w-5 h-5 text-amber-600" />
          <span className="text-sm font-bold text-amber-900">Félbehagyott próbaírásod van: {fullLabel(pending)}.</span>
          <button onClick={() => setRunning(pending)} className="ml-auto rounded-xl bg-amber-600 px-4 py-2 text-sm font-black text-white">
            Folytatom
          </button>
        </div>
      )}

      {viewing && parseKey(viewing.examKey) && (
        <div className="relative">
          <button onClick={() => setViewing(null)} className="absolute right-3 top-3 z-10 rounded-full p-1.5 bg-slate-100 hover:bg-slate-200" aria-label="Bezárás">
            <X className="w-4 h-4" />
          </button>
          <AttemptResult attempt={viewing} title={fullLabel(parseKey(viewing.examKey)!)} />
        </div>
      )}

      {/* Saját eredmények */}
      {attempts.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-purple-600" /> Az eredményeid
            </span>
            <span className="text-sm text-slate-700">
              Megírt feladatsor: <strong>{attempts.length}</strong>
            </span>
            <span className="text-sm text-slate-700">
              Átlag: <strong>{avg}</strong> / {EXAM_MAX_POINTS}
            </span>
            <span className="text-sm text-slate-700">
              Legjobb: <strong>{best}</strong> / {EXAM_MAX_POINTS}
            </span>
            <span className="ml-auto text-[11px] text-slate-400 flex items-center gap-1">
              <Cloud className="w-3.5 h-3.5" />
              {signedIn ? (synced ? 'A fiókodba mentve' : 'Szinkronizálás…') : 'Csak ezen az eszközön – lépj be, hogy megmaradjon'}
            </span>
          </div>

          <div className="flex items-end gap-2 h-28 overflow-x-auto">
            {attempts.map((a) => {
              const e = parseKey(a.examKey);
              return (
                <button
                  key={a.id}
                  onClick={() => setViewing(a)}
                  className="flex-1 min-w-[28px] max-w-[60px] flex flex-col items-center gap-1 group"
                  title={`${e ? fullLabel(e) : a.examKey}: ${a.total} pont`}
                >
                  <span className="text-[10px] font-bold text-slate-600">{a.total}</span>
                  <div
                    className={cn('w-full rounded-t-md group-hover:opacity-80', a.total >= 40 ? 'bg-emerald-400' : a.total >= 25 ? 'bg-amber-400' : 'bg-rose-400')}
                    style={{ height: `${Math.max(6, (a.total / EXAM_MAX_POINTS) * 80)}px` }}
                  />
                  <span className="text-[9px] text-slate-400 whitespace-nowrap">{e ? shortLabel(e) : '?'}</span>
                </button>
              );
            })}
          </div>
          <div className="text-[10px] text-slate-400 -mt-3">Időrendben. P = pótló, P2 = második pótló feladatsor. Kattints egy oszlopra a részletekért.</div>

          {detailed.length > 0 && (
            <div>
              <div className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Feladatonként</div>
              <div className="overflow-x-auto">
                <table className="text-xs border-separate border-spacing-1">
                  <thead>
                    <tr>
                      <th />
                      {Array.from({ length: maxTasks }, (_, i) => (
                        <th key={i} className="w-9 text-center font-bold text-slate-500">
                          {i + 1}.
                        </th>
                      ))}
                      <th className="pl-2 text-left font-bold text-slate-500">Össz.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detailed.map((a) => {
                      const e = parseKey(a.examKey);
                      return (
                        <tr key={a.id}>
                          <td className="pr-2 font-bold text-slate-600 whitespace-nowrap">{e ? shortLabel(e) : '?'}</td>
                          {Array.from({ length: maxTasks }, (_, i) => {
                            const p = a.taskPoints![i];
                            const m = a.taskMax![i];
                            if (m === undefined) return <td key={i} />;
                            return (
                              <td key={i} title={`${i + 1}. feladat: ${p} / ${m}`} className={cn('h-7 rounded text-center font-bold text-white', pctTone(p / m))}>
                                {p}/{m}
                              </td>
                            );
                          })}
                          <td className="pl-2 font-black text-slate-800">{a.total}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                A feladatsorok vége általában nehezebb. Ha egy feladatsorban több piros mező van egymás után, érdemes azokat a feladatokat az útmutatóból újra
                végigvenni.
              </p>
            </div>
          )}
        </section>
      )}

      {/* Évek */}
      <div className="grid md:grid-cols-2 gap-4">
        {byYear.map(([year, list]) => (
          <section key={year} className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-black text-slate-900">{year}. évi központi írásbeli</h3>
              <span className="text-[10px] font-bold bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                {EXAM_MINUTES} perc • {EXAM_MAX_POINTS} pont
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {[...list]
                .sort((a, b) => a.round - b.round)
                .map((e) => {
                  const mine = attempts.filter((a) => a.examKey === examKey(code, e));
                  const top = mine.length ? Math.max(...mine.map((a) => a.total)) : null;
                  const fl = pdfUrl(code, e, 'fl');
                  const ut = pdfUrl(code, e, 'ut');
                  return (
                    <div key={e.round} className="p-4 space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <CalendarDays className="w-4 h-4 text-slate-400" />
                        <span className="font-bold text-slate-800">{roundLabel(e.round)}</span>
                        {examDate(code, e) && <span className="text-slate-500">• {examDate(code, e)}</span>}
                        {top !== null && (
                          <span
                            className={cn('ml-auto text-[11px] font-black px-2 py-0.5 rounded-full border', scoreTone(top))}
                            title={mine.length > 1 ? `${mine.length} próbálkozás, a legjobb` : undefined}
                          >
                            {top} / {EXAM_MAX_POINTS}
                            {mine.length > 1 && ` (${mine.length}×)`}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => {
                            setViewing(null);
                            setRunning(e);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 px-3 py-2 text-xs font-black text-white"
                        >
                          {top !== null ? <RotateCcw className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                          {top !== null ? 'Újra megírom' : 'Próbaírás'}
                        </button>
                        <a
                          href={fl.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 hover:border-purple-300 hover:bg-purple-50 px-2.5 py-2 text-xs font-bold text-slate-600"
                        >
                          <FileText className="w-3.5 h-3.5 text-purple-600" /> Feladatlap
                        </a>
                        <a
                          href={ut.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 hover:border-purple-300 hover:bg-purple-50 px-2.5 py-2 text-xs font-bold text-slate-600"
                        >
                          <KeyRound className="w-3.5 h-3.5 text-purple-600" /> Útmutató
                        </a>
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
        <a className="text-purple-700 underline inline-flex items-center gap-0.5" href={OH_ARCHIVE_PAGE} target="_blank" rel="noopener noreferrer">
          Központi írásbeli feladatsorok <ExternalLink className="w-3 h-3" />
        </a>
        . A feladatlapok és a javítási-értékelési útmutatók az OH hivatalos dokumentumai; a régebbi évek (2001-től) ott érhetők el.
      </p>
    </div>
  );
}
