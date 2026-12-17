import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { InlineMarkdown, LessonMarkdown } from '../../admission/lesson/LessonMarkdown';
import { answerText } from '../../admission/mock/check';
import { ItemHead } from '../../admission/mock/MockExamRunner';
import { GradAttemptResult, pctTone } from '../archive/GradExamSession';
import type { GradExamAttempt } from '../archive/examResults';
import { hasContent } from '../types';
import { findSubtopic, graduationTopics, subtopicNumber } from '../registry';
import { gradItemKey, gradMockParts, gradMockTitle, gradTaskMax, type GradMockExam } from './types';

interface Row {
  topicId: string;
  title: string;
  got: number;
  max: number;
  /** a témakör leggyengébb altémája (ahova linkelünk) */
  weakest: string;
}

/** Témakörönkénti összesítés tételpontokból, a leggyengébb elöl. */
export function gradTopicRows(list: { exam: GradMockExam; attempt: GradExamAttempt }[]): Row[] {
  const subs = new Map<string, { got: number; max: number }>();
  for (const { exam, attempt } of list) {
    if (!attempt.itemPoints) continue;
    exam.tasks.forEach((t, i) =>
      t.items.forEach((it) => {
        const got = attempt.itemPoints![gradItemKey(i + 1, it)];
        if (got === undefined) return; // nem választott vagy nem írt feladat
        const cur = subs.get(it.subtopic) ?? { got: 0, max: 0 };
        subs.set(it.subtopic, { got: cur.got + got, max: cur.max + it.points });
      }),
    );
  }
  return graduationTopics
    .map((t) => {
      const mine = t.subtopics.filter((s) => subs.has(s.id)).map((s) => ({ id: s.id, ...subs.get(s.id)! }));
      return {
        topicId: t.id,
        title: t.title,
        got: mine.reduce((a, s) => a + s.got, 0),
        max: mine.reduce((a, s) => a + s.max, 0),
        weakest: mine.sort((a, b) => a.got / a.max - b.got / b.max)[0]?.id ?? '',
      };
    })
    .filter((x) => x.max > 0)
    .sort((a, b) => a.got / a.max - b.got / b.max);
}

/** Sávok témakörönként; 80% alatt link a leggyengébb altéma tananyagához. */
export function GradTopicBreakdown({ rows, title, onOpenSubtopic }: { rows: Row[]; title: string; onOpenSubtopic: (id: string) => void }) {
  if (rows.length === 0) return null;
  return (
    <div>
      <div className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">{title}</div>
      <div className="space-y-2">
        {rows.map((x) => {
          const pct = x.got / x.max;
          const found = findSubtopic(x.weakest);
          return (
            <div key={x.topicId} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="w-full sm:w-64 shrink-0 text-slate-700">{x.title}</span>
              <div className="flex-1 min-w-[100px] h-3 rounded-full bg-slate-100 overflow-hidden">
                <div className={cn('h-full', pctTone(pct))} style={{ width: `${pct * 100}%` }} />
              </div>
              <span className="w-14 text-right text-xs font-bold text-slate-600">
                {x.got}/{x.max}
              </span>
              {pct < 0.8 && found && hasContent(found.subtopic) && (
                <button
                  onClick={() => onOpenSubtopic(x.weakest)}
                  className="inline-flex items-center gap-1 rounded-lg border border-purple-200 bg-purple-50 hover:bg-purple-100 px-2 py-1 text-[11px] font-bold text-purple-700 text-left"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" /> {subtopicNumber(found.topic, found.subtopic)} {found.subtopic.shortTitle ?? found.subtopic.title}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Egy kész próbaérettségi eredménye: pont, tájékoztató jegy, részenként és feladatonként, majd témakörönként. */
export function GradMockResult({ exam, attempt, onOpenSubtopic }: { exam: GradMockExam; attempt: GradExamAttempt; onOpenSubtopic: (id: string) => void }) {
  return (
    <div className="space-y-4 max-w-3xl">
      <GradAttemptResult attempt={attempt} level={exam.level} parts={gradMockParts(exam)} title={gradMockTitle(exam) + (attempt.mode === 'part1' ? ' · I. rész' : '')} />
      <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
        <GradTopicBreakdown rows={gradTopicRows([{ exam, attempt }])} title="Témakörönként (a leggyengébb elöl)" onOpenSubtopic={onOpenSubtopic} />
      </section>
      <Solutions exam={exam} attempt={attempt} />
    </div>
  );
}

/** A megírt feladatok megoldásai feladatonként lenyithatóan (a mentés után is visszanézhetők). */
function Solutions({ exam, attempt }: { exam: GradMockExam; attempt: GradExamAttempt }) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm space-y-2">
      <div className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Feladatok és megoldások</div>
      {exam.tasks.map((t, i) => {
        if (attempt.mode === 'part1' && attempt.taskPoints[i] === null) return null;
        return (
          <details key={i} className="rounded-xl border border-slate-200">
            <summary className="cursor-pointer px-4 py-2.5 text-sm font-bold text-slate-700">
              {i + 1}. {t.badge}
              <span className="ml-2 text-xs font-bold text-slate-400">{attempt.taskPoints[i] === null ? 'nem választott' : `${attempt.taskPoints[i]} / ${gradTaskMax(t)} pont`}</span>
            </summary>
            <div className="px-4 pb-4 space-y-3">
              <LessonMarkdown>{t.intro}</LessonMarkdown>
              {t.figure && <div className="max-w-[320px] mx-auto">{t.figure}</div>}
              {t.items.map((it) => (
                <div key={it.id} className="rounded-lg bg-slate-50 p-3 space-y-2 text-sm">
                  <ItemHead item={it} />
                  <div className="rounded-lg border border-purple-100 bg-white p-3">
                    {it.answer.kind === 'self' ? (
                      <LessonMarkdown className="text-sm">{it.answer.solution}</LessonMarkdown>
                    ) : (
                      <>
                        <strong className="text-emerald-700">
                          <InlineMarkdown>{`${it.prefix ?? ''} ${answerText(it.answer)} ${it.suffix ?? ''}`.trim()}</InlineMarkdown>
                        </strong>
                        {it.explain && <LessonMarkdown className="text-sm mt-1">{it.explain}</LessonMarkdown>}
                      </>
                    )}
                    {it.solutionFigure && <div className="max-w-[360px] mx-auto mt-2">{it.solutionFigure}</div>}
                  </div>
                </div>
              ))}
            </div>
          </details>
        );
      })}
    </section>
  );
}
