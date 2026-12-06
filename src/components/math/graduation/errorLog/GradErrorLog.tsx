import { useEffect, useMemo, useState } from 'react';
import { BookX, Check, Trash2, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { InlineMarkdown } from '../../admission/lesson/LessonMarkdown';
import { findSubtopic, graduationTopics, subtopicNumber } from '../registry';
import type { GradLevel } from '../types';
import { pdfUrl } from '../archive/ohExams';
import { useGradExamAttempts } from '../archive/examResults';
import { parseGradQuizKey, useGraduationProgress } from '../progress/graduationProgress';
import { examShortTitle, parseExamKey, taskInfo, taskRef } from '../taskMap/ohTaskMap';
import { QuickTest, resolveQuickItem, type QuickItem } from '../quick/QuickTest';
import { RESOLVE_STREAK, removeEntry, resolveEntry, seedEntries, useErrorLog, type ErrorEntry } from './errorLog';

const PRACTICE_MAX = 15;

/** Egy bejegyzés szövege: a kérdés, illetve a vizsgafeladat rövid leírása. */
function EntryText({ e, level }: { e: ErrorEntry; level: GradLevel }) {
  if (e.id.startsWith('task:')) {
    const [exam, n] = e.id.slice(5).split('#');
    return (
      <span>
        <b className="text-slate-700">
          {examShortTitle(exam)}, {taskRef(Number(n), '')} feladat:
        </b>{' '}
        {taskInfo(exam, Number(n))?.summary}
      </span>
    );
  }
  const it = resolveQuickItem(e.id, level);
  if (!it) return <span className="italic text-slate-400">Ez a kérdés már nem elérhető.</span>;
  return <InlineMarkdown>{it.kind === 'mc' ? it.q.question : it.item.prompt}</InlineMarkdown>;
}

/** Hibanapló: a hibás kérdések és a pontvesztéses vizsgafeladatok altémák szerint, újragyakorlással. */
export function GradErrorLog({ level, onOpenSubtopic }: { level: GradLevel; onOpenSubtopic: (subtopicId: string) => void }) {
  const entries = useErrorLog(level);
  const { quizzes } = useGraduationProgress();
  const { attempts } = useGradExamAttempts();
  const [showResolved, setShowResolved] = useState(false);
  const [practice, setPractice] = useState<QuickItem[] | null>(null);

  // A felhőből érkező kvízhibák és a próbaírások pontvesztései bekerülnek a naplóba (a meglévőket nem bántjuk).
  useEffect(() => {
    const items: { id: string; subtopic: string; at: string }[] = [];
    for (const [key, rec] of Object.entries(quizzes)) {
      const k = parseGradQuizKey(key);
      if (!k || k.level !== level) continue;
      for (const q of rec.missed ?? []) items.push({ id: `quiz:${k.subtopicId}:${q}`, subtopic: k.subtopicId, at: rec.lastAt });
    }
    for (const a of attempts) {
      if (!a.examKey.endsWith(`_${level}`)) continue;
      a.taskPoints.forEach((p, i) => {
        if (p === null || p >= a.taskMax[i]) return;
        const info = taskInfo(a.examKey, i + 1);
        if (info) items.push({ id: `task:${a.examKey}#${i + 1}`, subtopic: info.subtopic, at: a.finishedAt });
      });
    }
    seedEntries(level, items);
  }, [quizzes, attempts, level]);

  /** a legutóbbi próbaírás pontja egy vizsgafeladatra */
  const lostPoints = useMemo(() => {
    const m = new Map<string, { got: number; max: number }>();
    for (const a of attempts) a.taskPoints.forEach((p, i) => p !== null && m.set(`${a.examKey}#${i + 1}`, { got: p, max: a.taskMax[i] }));
    return m;
  }, [attempts]);

  const open = entries.filter((e) => !e.resolvedAt);
  const resolved = entries.filter((e) => e.resolvedAt);
  const practicable = open.map((e) => resolveQuickItem(e.id, level)).filter((x): x is QuickItem => !!x);

  if (practice) {
    return (
      <QuickTest
        level={level}
        onOpenSubtopic={onOpenSubtopic}
        fixedItems={practice}
        onClose={() => setPractice(null)}
      />
    );
  }

  const shown = showResolved ? entries : open;
  // altémák témakör-sorrendben
  const order = graduationTopics.flatMap((t) => t.subtopics.map((s) => s.id));
  const groups = [...new Set(shown.map((e) => e.subtopic))].sort((a, b) => order.indexOf(a) - order.indexOf(b));

  return (
    <div className="p-6 max-w-4xl mx-auto w-full space-y-5 text-left">
      <div className="rounded-2xl border border-rose-200 bg-gradient-to-br from-rose-50 to-white p-5 md:p-6">
        <h2 className="text-lg font-black text-slate-800 flex items-center gap-2 mb-1">
          <BookX className="w-5 h-5 text-rose-500" /> Hibanapló
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Ide gyűlnek a gyakorló kvízekben és a villámtesztben elrontott kérdések, valamint a próbaírások feladatai, ahol pontot
          vesztettél. Egy kérdés akkor kerül a kijavítottak közé, ha {RESOLVE_STREAK}-szer egymás után jól oldod meg.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl bg-white border border-rose-200 px-4 py-2">
            <div className="text-[10px] font-black uppercase tracking-widest text-rose-600">Nyitott</div>
            <div className="text-xl font-black tabular-nums text-slate-800">{open.length}</div>
          </div>
          <div className="rounded-xl bg-white border border-emerald-200 px-4 py-2">
            <div className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Kijavítva</div>
            <div className="text-xl font-black tabular-nums text-slate-800">{resolved.length}</div>
          </div>
          <button
            disabled={practicable.length === 0}
            onClick={() => setPractice([...practicable].sort(() => Math.random() - 0.5).slice(0, PRACTICE_MAX))}
            className="px-4 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-black shadow flex items-center gap-2 disabled:opacity-40"
          >
            <Zap className="w-4 h-4" /> Hibáim gyakorlása ({Math.min(PRACTICE_MAX, practicable.length)})
          </button>
          {resolved.length > 0 && (
            <label className="flex items-center gap-1.5 text-xs font-bold text-slate-600">
              <input type="checkbox" checked={showResolved} onChange={(e) => setShowResolved(e.target.checked)} className="accent-rose-500" />
              kijavítottak is
            </label>
          )}
        </div>
      </div>

      {groups.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-600">
          {entries.length === 0
            ? 'Még üres a hibanaplód. Oldj meg egy gyakorló kvízt vagy egy villámtesztet – amit elrontasz, ide kerül.'
            : 'Minden hibádat kijavítottad. Szép munka! 🎉'}
        </div>
      )}

      {groups.map((sub) => {
        const f = findSubtopic(sub);
        const list = shown.filter((e) => e.subtopic === sub).sort((a, b) => b.lastWrongAt.localeCompare(a.lastWrongAt));
        return (
          <section key={sub} className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
              <button onClick={() => onOpenSubtopic(sub)} className="text-sm font-black text-slate-800 hover:text-purple-700 text-left">
                {f ? `${subtopicNumber(f.topic, f.subtopic)} ${f.subtopic.shortTitle ?? f.subtopic.title}` : sub}
              </button>
              <span className="text-xs font-bold text-slate-500 shrink-0">{list.filter((e) => !e.resolvedAt).length} nyitott</span>
            </div>
            <ul className="divide-y divide-slate-100">
              {list.map((e) => {
                const isTask = e.id.startsWith('task:');
                const taskKey = isTask ? e.id.slice(5) : '';
                const lp = isTask ? lostPoints.get(taskKey) : undefined;
                return (
                  <li key={e.id} className={cn('px-4 py-3 flex flex-col sm:flex-row gap-2 sm:items-start', e.resolvedAt && 'opacity-60')}>
                    <div className="flex-1 text-sm text-slate-700 line-clamp-3">
                      <EntryText e={e} level={level} />
                    </div>
                    <div className="flex items-center gap-2 shrink-0 text-xs">
                      {e.resolvedAt ? (
                        <span className="font-bold text-emerald-600 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> kijavítva
                        </span>
                      ) : isTask ? (
                        <>
                          {lp && (
                            <span className="font-bold text-rose-600 tabular-nums">
                              {lp.got}/{lp.max} p
                            </span>
                          )}
                          <a href={pdfUrl(parseExamKey(taskKey.split('#')[0]), 'fl')} target="_blank" rel="noreferrer" className="font-bold text-amber-700 hover:underline">
                            feladatlap
                          </a>
                          <a href={pdfUrl(parseExamKey(taskKey.split('#')[0]), 'ut')} target="_blank" rel="noreferrer" className="font-bold text-amber-700 hover:underline">
                            útmutató
                          </a>
                          <button
                            onClick={() => resolveEntry(level, e.id)}
                            className="px-2 py-1 rounded-lg border border-emerald-300 text-emerald-700 font-bold hover:bg-emerald-50"
                          >
                            Megoldottam újra
                          </button>
                        </>
                      ) : (
                        <span className="flex items-center gap-1" title={`${e.streak}/${RESOLVE_STREAK} helyes egymás után`}>
                          {Array.from({ length: RESOLVE_STREAK }, (_, i) => (
                            <span key={i} className={cn('w-2.5 h-2.5 rounded-full', i < e.streak ? 'bg-emerald-500' : 'bg-slate-200')} />
                          ))}
                          <span className="ml-1 text-slate-500">{e.wrongCount}× hibás</span>
                        </span>
                      )}
                      <button onClick={() => removeEntry(level, e.id)} title="Törlés a naplóból" className="p-1 text-slate-400 hover:text-rose-600">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
