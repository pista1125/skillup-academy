import { useState } from 'react';
import { ExternalLink, FileText, KeyRound, Play, Trophy } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GRAD_LEVEL_LABEL, type GradLevel } from '../types';
import { EXAM_RULES, FIRST_YEAR, LAST_YEAR, OH_ARCHIVE_PAGE, SESSION_LABEL, estimatedGrade, examDate, examKey, examsFor, isAvailable, pdfUrl, type GradExam } from './ohExams';
import { readGradSession } from './examResults';
import { useGradExamAttempts } from './examResults';
import { GradExamSession, pctTone } from './GradExamSession';

/** Az „Érettségi feladatsorok” menüpont: az OH 2020–2026-os feladatsorai a kiválasztott szinten, próbaírással. */
export function GradExamArchive({ level }: { level: GradLevel }) {
  const { attempts, save } = useGradExamAttempts();
  const [active, setActive] = useState<GradExam | null>(() => {
    // félbehagyott próbaírás folytatása
    const s = readGradSession();
    return s ? examsFor(level).find((e) => examKey(e) === s.examKey) ?? null : null;
  });

  if (active) return <GradExamSession key={examKey(active)} exam={active} onExit={() => setActive(null)} onSave={save} />;

  const exams = examsFor(level);
  const years = Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, i) => LAST_YEAR - i);
  const rules = EXAM_RULES[level];

  return (
    <div className="space-y-6 text-left">
      <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 text-sm text-slate-700">
        <strong>{GRAD_LEVEL_LABEL[level]}</strong>: {rules.minutes} perc, {rules.maxPoints} pont. Válassz egy feladatsort, írd meg időre, majd a
        hivatalos javítási útmutatóval pontozd magad feladatonként. Az eredményeid ezen az eszközön megmaradnak, bejelentkezve a profilodba is bekerülnek.
        <div className="text-xs text-slate-500 mt-1">
          Forrás: Oktatási Hivatal,{' '}
          <a href={OH_ARCHIVE_PAGE} target="_blank" rel="noopener noreferrer" className="underline">
            érettségi feladatsorok
          </a>
          .
        </div>
      </div>

      <div className="space-y-3">
        {years.map((year) => (
          <div key={year} className="grid md:grid-cols-[72px_1fr_1fr] gap-3 items-stretch">
            <div className="text-2xl font-black text-slate-300 md:pt-3 tabular-nums">{year}</div>
            {exams
              .filter((e) => e.year === year)
              .sort((a, b) => (a.session === 'maj' ? -1 : 1) - (b.session === 'maj' ? -1 : 1))
              .map((e) => {
                const mine = attempts.filter((a) => a.examKey === examKey(e) && a.mode === 'full');
                const best = mine.length ? Math.max(...mine.map((a) => Math.round((a.total / a.max) * 100))) : null;
                const ok = isAvailable(e);
                return (
                  <div key={examKey(e)} className={cn('rounded-2xl border bg-white p-4 shadow-sm flex flex-col gap-3', ok ? 'border-slate-200' : 'border-dashed border-slate-300 bg-slate-50')}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-black text-slate-800 capitalize">{SESSION_LABEL[e.session]}</div>
                        <div className="text-xs text-slate-500">{examDate(e) ?? (ok ? '' : 'Még nincs feltöltve')}</div>
                      </div>
                      {best !== null && (
                        <div className="text-right" title={`${mine.length} próbaírás`}>
                          <div className="flex items-center gap-1 text-xs font-bold text-slate-600">
                            <Trophy className="w-3.5 h-3.5 text-amber-500" /> {best}%
                          </div>
                          <div className={cn('mt-1 h-1.5 w-16 rounded-full', pctTone(best / 100))} />
                          <div className="text-[10px] text-slate-500 mt-0.5">jegy: {estimatedGrade(level, best).grade}</div>
                        </div>
                      )}
                    </div>
                    {ok ? (
                      <div className="flex flex-wrap gap-2 mt-auto">
                        <button
                          onClick={() => setActive(e)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 px-3 py-2 text-xs font-black text-white"
                        >
                          <Play className="w-3.5 h-3.5" /> Próbaírás
                        </button>
                        <a
                          href={pdfUrl(e, 'fl')}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 hover:border-purple-300 px-3 py-2 text-xs font-bold text-slate-700"
                        >
                          <FileText className="w-3.5 h-3.5" /> Feladatlap
                        </a>
                        <a
                          href={pdfUrl(e, 'ut')}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 hover:border-purple-300 px-3 py-2 text-xs font-bold text-slate-700"
                        >
                          <KeyRound className="w-3.5 h-3.5" /> Útmutató
                        </a>
                      </div>
                    ) : (
                      <a
                        href={OH_ARCHIVE_PAGE}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:underline"
                      >
                        Az OH oldalán elérhető <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                );
              })}
          </div>
        ))}
      </div>
    </div>
  );
}
