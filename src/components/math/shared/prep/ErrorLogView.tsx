import { useEffect, useState } from 'react';
import { BookX, Check, Trash2, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { InlineMarkdown } from '../../admission/lesson/LessonMarkdown';
import { QuickTest, type QuickItem, type QuickTestConfig } from './QuickTest';
import { RESOLVE_STREAK, type ErrorEntry } from './errorLogStore';

const PRACTICE_MAX = 15;

/** Mentett eredményből (kvíz, próbaírás) ismert hiba, amely bekerül a naplóba. */
export interface ErrorSeed {
  id: string;
  subtopic: string;
  at: string;
}

/** Egy próbaírás feladatának („task:…”) adatai a megjelenítéshez. */
export interface TaskInfo {
  /** „2024. május, 13. feladat” */
  title: string;
  summary?: string;
  lost?: { got: number; max: number };
  links?: { label: string; href?: string; onClick?: () => void }[];
}

/** Egy bejegyzés szövege: a kérdés, illetve a vizsgafeladat rövid leírása. */
function EntryText({ e, item, task }: { e: ErrorEntry; item: QuickItem | null; task: TaskInfo | null }) {
  if (e.id.startsWith('task:')) {
    if (!task) return <span className="italic text-slate-400">Ez a feladat már nem elérhető.</span>;
    return (
      <span>
        <b className="text-slate-700">{task.title}:</b> {task.summary}
      </span>
    );
  }
  if (!item) return <span className="italic text-slate-400">Ez a kérdés már nem elérhető.</span>;
  return <InlineMarkdown>{item.kind === 'mc' ? item.q.question : item.item.prompt}</InlineMarkdown>;
}

/** Hibanapló: a hibás kérdések és a pontvesztéses vizsgafeladatok altémák szerint, újragyakorlással. */
export function ErrorLogView<L extends string>({
  config,
  level,
  seeds,
  taskInfo,
  onOpenSubtopic,
}: {
  config: QuickTestConfig<L>;
  level: L;
  /** hibák a mentett eredményekből: bekerülnek a naplóba, a meglévő bejegyzéseket nem bántják */
  seeds: ErrorSeed[];
  /** „{vizsga}#{n}” kulcsú feladat adatai */
  taskInfo: (key: string) => TaskInfo | null;
  onOpenSubtopic: (subtopicId: string) => void;
}) {
  const { useErrorLog, seedEntries, resolveEntry, removeEntry } = config.log;
  const entries = useErrorLog(level);
  const [showResolved, setShowResolved] = useState(false);
  const [practice, setPractice] = useState<QuickItem[] | null>(null);

  useEffect(() => seedEntries(level, seeds), [seeds, level, seedEntries]);

  const open = entries.filter((e) => !e.resolvedAt);
  const resolved = entries.filter((e) => e.resolvedAt);
  const practicable = open.map((e) => config.resolve(e.id, level)).filter((x): x is QuickItem => !!x);

  if (practice) {
    return (
      <QuickTest
        config={config}
        level={level}
        onOpenSubtopic={onOpenSubtopic}
        fixedItems={practice}
        onClose={() => setPractice(null)}
      />
    );
  }

  const shown = showResolved ? entries : open;
  // altémák témakör-sorrendben
  const order = config.subtopicOrder();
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
        const list = shown.filter((e) => e.subtopic === sub).sort((a, b) => b.lastWrongAt.localeCompare(a.lastWrongAt));
        return (
          <section key={sub} className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-slate-50 border-b border-slate-200">
              <button onClick={() => onOpenSubtopic(sub)} className="text-sm font-black text-slate-800 hover:text-purple-700 text-left">
                {config.subtopicLabel(sub) ?? sub}
              </button>
              <span className="text-xs font-bold text-slate-500 shrink-0">{list.filter((e) => !e.resolvedAt).length} nyitott</span>
            </div>
            <ul className="divide-y divide-slate-100">
              {list.map((e) => {
                const isTask = e.id.startsWith('task:');
                const task = isTask ? taskInfo(e.id.slice(5)) : null;
                return (
                  <li key={e.id} className={cn('px-4 py-3 flex flex-col sm:flex-row gap-2 sm:items-start', e.resolvedAt && 'opacity-60')}>
                    <div className="flex-1 text-sm text-slate-700 line-clamp-3">
                      <EntryText e={e} task={task} item={isTask ? null : config.resolve(e.id, level)} />
                    </div>
                    <div className="flex items-center gap-2 shrink-0 text-xs">
                      {e.resolvedAt ? (
                        <span className="font-bold text-emerald-600 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> kijavítva
                        </span>
                      ) : isTask ? (
                        <>
                          {task?.lost && (
                            <span className="font-bold text-rose-600 tabular-nums">
                              {task.lost.got}/{task.lost.max} p
                            </span>
                          )}
                          {task?.links?.map((l) =>
                            l.href ? (
                              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="font-bold text-amber-700 hover:underline">
                                {l.label}
                              </a>
                            ) : (
                              <button key={l.label} onClick={l.onClick} className="font-bold text-amber-700 hover:underline">
                                {l.label}
                              </button>
                            ),
                          )}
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
