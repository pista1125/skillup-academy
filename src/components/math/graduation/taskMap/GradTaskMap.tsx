import { Fragment, useMemo, useState } from 'react';
import { Map as MapIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { graduationBlocks, graduationTopics, subtopicNumber, visibleSubtopics } from '../registry';
import type { GradLevel, GraduationSubtopic, GraduationTopic } from '../types';
import { mappedExams, parseExamKey, subtopicExamMatrix, type CellStat } from './ohTaskMap';

interface Row {
  topic: GraduationTopic;
  sub: GraduationSubtopic;
  cells: Map<string, CellStat> | undefined;
  points: number;
  examsHit: number;
}

/** A cella színe a fő témaként szerzett pontok alapján. */
const tone = (p: number) =>
  p >= 12 ? 'bg-purple-700 text-white' : p >= 6 ? 'bg-purple-500 text-white' : p >= 3 ? 'bg-purple-300 text-purple-950' : 'bg-purple-100 text-purple-900';

const colLabel = (key: string) => {
  const e = parseExamKey(key);
  return { top: `'${String(e.year).slice(2)}`, bottom: e.session === 'maj' ? 'máj' : 'okt' };
};

/** Feladattérkép: melyik altémából hány pontot kérdeztek az egyes OH-feladatsorokban. */
export function GradTaskMap({ level, onOpenSubtopic }: { level: GradLevel; onOpenSubtopic: (subtopicId: string) => void }) {
  const [sort, setSort] = useState<'topic' | 'freq'>('topic');
  const exams = mappedExams(level);
  const matrix = useMemo(() => subtopicExamMatrix(level), [level]);

  const rows: Row[] = useMemo(
    () =>
      graduationTopics.flatMap((topic) =>
        visibleSubtopics(topic, level).map((sub) => {
          const cells = matrix.get(sub.id);
          const vals = cells ? [...cells.values()] : [];
          return {
            topic,
            sub,
            cells,
            points: vals.reduce((s, c) => s + c.primaryPoints, 0),
            examsHit: vals.filter((c) => c.primaryPoints > 0).length,
          };
        }),
      ),
    [matrix, level],
  );

  if (exams.length === 0) {
    return <div className="p-6 text-sm text-slate-600">A feladattérkép hamarosan elkészül.</div>;
  }

  const sorted = sort === 'freq' ? [...rows].sort((a, b) => b.examsHit - a.examsHit || b.points - a.points) : rows;
  const top = [...rows].sort((a, b) => b.points - a.points).slice(0, 8);
  const totalPoints = rows.reduce((s, r) => s + r.points, 0) || 1;

  const renderRow = (r: Row) => (
    <tr key={r.sub.id} className="border-t border-slate-100 hover:bg-slate-50">
      <td className="sticky left-0 z-10 bg-white py-1 pr-2 pl-1 min-w-[220px] max-w-[260px]">
        <button onClick={() => onOpenSubtopic(r.sub.id)} className="text-left text-xs text-slate-700 hover:text-purple-700 hover:underline">
          <span className="text-slate-400 tabular-nums mr-1">{subtopicNumber(r.topic, r.sub)}</span>
          {r.sub.shortTitle ?? r.sub.title}
        </button>
      </td>
      {exams.map((ex) => {
        const c = r.cells?.get(ex);
        return (
          <td key={ex} className="p-0.5 text-center">
            {c && c.primaryPoints > 0 ? (
              <div
                title={`${c.tasks.join(', ')} feladat – ${c.primaryPoints} pont`}
                className={cn('mx-auto w-7 h-6 rounded flex items-center justify-center text-[10px] font-black tabular-nums', tone(c.primaryPoints))}
              >
                {c.primaryPoints}
              </div>
            ) : c ? (
              <div title={`mellékesen: ${c.tasks.join(', ')} feladat`} className="mx-auto w-2.5 h-2.5 rounded-full border-2 border-purple-300" />
            ) : null}
          </td>
        );
      })}
      <td className="px-2 text-right text-xs font-bold tabular-nums text-slate-700">{r.examsHit || ''}</td>
      <td className="px-2 text-right text-xs tabular-nums text-slate-500">{r.points ? `${Math.round((r.points / totalPoints) * 1000) / 10}%` : ''}</td>
    </tr>
  );

  return (
    <div className="p-6 max-w-6xl mx-auto w-full space-y-6 text-left">
      <div>
        <h2 className="text-lg font-black text-slate-800 flex items-center gap-2 mb-1">
          <MapIcon className="w-5 h-5 text-purple-600" />
          Feladattérkép – {level === 'kozep' ? 'középszint' : 'emelt szint'}
        </h2>
        <p className="text-sm text-slate-600">
          A {exams.length} OH-feladatsor (2020–2026) minden részfeladatát besoroltuk az altémák közé. A szám azt mutatja, hány pontot ért
          az adott vizsgán az a feladatrész, amelynek ez volt a fő témája; a kis kör azt jelzi, hogy a téma mellékesen előkerült.
        </p>
      </div>

      <div className="rounded-2xl border border-purple-200 bg-purple-50/50 p-4">
        <div className="text-[11px] font-black uppercase tracking-widest text-purple-700 mb-2">A legtöbb pontot érő altémák</div>
        <div className="flex flex-wrap gap-2">
          {top.map((r) => (
            <button
              key={r.sub.id}
              onClick={() => onOpenSubtopic(r.sub.id)}
              className="rounded-lg border border-purple-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-purple-100"
            >
              {r.sub.shortTitle ?? r.sub.title}
              <span className="ml-1.5 text-purple-700 font-black tabular-nums">{Math.round((r.points / totalPoints) * 100)}%</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs">
        <span className="font-bold text-slate-500">Rendezés:</span>
        {(
          [
            ['topic', 'témakör szerint'],
            ['freq', 'gyakoriság szerint'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setSort(id)}
            className={cn(
              'px-2.5 py-1 rounded-lg border font-bold',
              sort === id ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-slate-600 border-slate-200 hover:border-purple-300',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="border-collapse text-sm">
          <thead>
            <tr className="text-[10px] font-black uppercase tracking-wide text-slate-500 bg-slate-50">
              <th className="sticky left-0 z-10 bg-slate-50 text-left py-2 pl-2">Altéma</th>
              {exams.map((ex) => {
                const l = colLabel(ex);
                return (
                  <th key={ex} className="px-0.5 py-2 text-center leading-tight w-8">
                    <div>{l.top}</div>
                    <div className="font-semibold normal-case">{l.bottom}</div>
                  </th>
                );
              })}
              <th className="px-2 py-2 text-right" title="Hány feladatsorban volt fő téma">Vizsga</th>
              <th className="px-2 py-2 text-right" title="Az összes pontból ekkora rész jutott rá">Arány</th>
            </tr>
          </thead>
          <tbody>
            {sort === 'freq'
              ? sorted.map(renderRow)
              : graduationBlocks.map((b) => {
                  const blockRows = sorted.filter((r) => r.topic.block === b.id);
                  if (blockRows.length === 0) return null;
                  return (
                    <Fragment key={b.id}>
                      <tr className="bg-slate-100/70">
                        <td colSpan={exams.length + 3} className="sticky left-0 py-1.5 pl-2 text-[10px] font-black uppercase tracking-widest text-slate-500">
                          {b.title}
                        </td>
                      </tr>
                      {blockRows.map(renderRow)}
                    </Fragment>
                  );
                })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500">
        A besorolás saját munkánk; egy-egy összetett feladat több altémát is érint. A feladatsorok az „Érettségi feladatsorok” menüpontban
        érhetők el, időmérővel és önértékeléssel.
      </p>
    </div>
  );
}
