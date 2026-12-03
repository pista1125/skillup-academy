import { BookOpen, Dumbbell } from 'lucide-react';
import { cn } from '@/lib/utils';
import { pctTone } from '../archive/ExamSession';
import { TOPIC_NAMES, taskMax, type MockExam, type OpenTopic } from './types';
import { subtopicAvailable, subtopicLabel } from '../subtopicIndex';

export interface TopicRow {
  topic: number;
  got: number;
  max: number;
  /** a leggyengébb altéma ebben a témakörben (ahova linkelünk) */
  subtopic?: string;
}

/** Témakörönkénti összesítés egy vagy több próbafelvételi eredményéből (a leggyengébb elöl). */
export function topicRows(items: { exam: MockExam; taskPoints: number[] }[]): TopicRow[] {
  const topics = new Map<number, { got: number; max: number; subs: Map<string, { got: number; max: number }> }>();
  for (const { exam, taskPoints } of items) {
    exam.tasks.forEach((t, i) => {
      const cur = topics.get(t.topic) ?? { got: 0, max: 0, subs: new Map() };
      const m = taskMax(t);
      cur.got += taskPoints[i] ?? 0;
      cur.max += m;
      if (t.subtopic) {
        const s = cur.subs.get(t.subtopic) ?? { got: 0, max: 0 };
        cur.subs.set(t.subtopic, { got: s.got + (taskPoints[i] ?? 0), max: s.max + m });
      }
      topics.set(t.topic, cur);
    });
  }
  return [...topics.entries()]
    .map(([topic, v]) => ({
      topic,
      got: v.got,
      max: v.max,
      subtopic: [...v.subs.entries()].sort((a, b) => a[1].got / a[1].max - b[1].got / b[1].max)[0]?.[0],
    }))
    .sort((a, b) => a.got / a.max - b.got / b.max);
}

/** Sávok témakörönként; a 80% alatti témaköröknél link a tananyaghoz és a gyakorló kvízhez. */
export function TopicBreakdown({ rows, onOpenTopic, title }: { rows: TopicRow[]; onOpenTopic?: OpenTopic; title: string }) {
  const weak = rows.filter((r) => r.got / r.max < 0.8);
  return (
    <div>
      <div className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">{title}</div>
      <div className="space-y-2">
        {rows.map((r) => {
          const pct = r.got / r.max;
          return (
            <div key={r.topic} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="w-full sm:w-64 shrink-0 text-slate-700">
                {r.topic}. {TOPIC_NAMES[r.topic]}
              </span>
              <div className="flex-1 min-w-[120px] h-3 rounded-full bg-slate-100 overflow-hidden">
                <div className={cn('h-full', pctTone(pct))} style={{ width: `${pct * 100}%` }} />
              </div>
              <span className="w-16 text-right text-xs font-bold text-slate-600">
                {r.got}/{r.max}
              </span>
              {onOpenTopic && pct < 0.8 && r.subtopic && !subtopicAvailable(r.subtopic) && (
                <span
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-400"
                  title="Ennek az altémának a tananyaga hamarosan elkészül."
                >
                  {subtopicLabel(r.subtopic)} · Hamarosan
                </span>
              )}
              {onOpenTopic && pct < 0.8 && (!r.subtopic || subtopicAvailable(r.subtopic)) && (
                <span className="flex flex-wrap items-center gap-1.5">
                  {r.subtopic && <span className="text-[11px] text-slate-500">{subtopicLabel(r.subtopic)}:</span>}
                  <button
                    onClick={() => onOpenTopic(r.topic, r.subtopic, 'lesson')}
                    className="inline-flex items-center gap-1 rounded-lg border border-purple-200 bg-purple-50 hover:bg-purple-100 px-2 py-1 text-[11px] font-bold text-purple-700"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> Tananyag
                  </button>
                  <button
                    onClick={() => onOpenTopic(r.topic, r.subtopic, 'quiz')}
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 px-2 py-1 text-[11px] font-bold text-emerald-700"
                  >
                    <Dumbbell className="w-3.5 h-3.5" /> Gyakorló kvíz
                  </button>
                </span>
              )}
            </div>
          );
        })}
      </div>
      {onOpenTopic && weak.length > 0 && (
        <p className="mt-3 text-xs text-slate-500">
          Ahol 80% alatt maradtál, ott a gombokkal egyenesen a feladat típusához illő altéma tananyagához vagy gyakorló kvízéhez juthatsz.
          A „Hamarosan” jelzésű altémák tananyaga még készül.
        </p>
      )}
    </div>
  );
}
