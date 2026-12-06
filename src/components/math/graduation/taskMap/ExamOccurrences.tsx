import { useState } from 'react';
import { FileText } from 'lucide-react';
import type { GradLevel } from '../types';
import { pdfUrl } from '../archive/ohExams';
import { examShortTitle, mappedExams, parseExamKey, taskRef, tasksForSubtopic } from './ohTaskMap';

const INITIAL = 6;

/** „Ez volt az érettségin”: az altémát fő témaként érintő OH-feladatok, linkkel a feladatlapra és az útmutatóra. */
export function ExamOccurrences({ subtopicId, level }: { subtopicId: string; level: GradLevel }) {
  const [all, setAll] = useState(false);
  const hits = tasksForSubtopic(subtopicId, level).filter((h) => h.primary);
  const examCount = mappedExams(level).length;
  if (examCount === 0 || hits.length === 0) return null;

  const examsWith = new Set(hits.map((h) => h.exam)).size;
  const shown = all ? hits : hits.slice(0, INITIAL);

  return (
    <section className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/50 p-4 md:p-5 text-left">
      <h3 className="flex items-center gap-2 text-sm font-black text-slate-800 mb-1">
        <FileText className="w-4 h-4 text-amber-600" />
        Ez volt az érettségin
      </h3>
      <p className="text-xs text-slate-600 mb-3">
        Előfordulás: <b>{examsWith}</b> feladatsor a {examCount} {level === 'kozep' ? 'középszintű' : 'emelt szintű'} közül (2020–2026),
        összesen {hits.length} részfeladat. Próbáld ki őket, a javítási útmutatóval ellenőrizheted magad!
      </p>
      <ul className="divide-y divide-amber-100 rounded-xl border border-amber-100 bg-white">
        {shown.map((h) => {
          const e = parseExamKey(h.exam);
          return (
            <li key={`${h.exam}-${h.n}-${h.label}`} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 px-3 py-2">
              <span className="sm:w-44 shrink-0 text-xs font-bold text-slate-700 tabular-nums">
                {examShortTitle(h.exam)}, {taskRef(h.n, h.label)}
              </span>
              <span className="flex-1 text-sm text-slate-600">{h.summary}</span>
              <span className="flex items-center gap-2 shrink-0 text-xs">
                <span className="font-bold text-slate-500 tabular-nums">{h.points} p</span>
                <a href={pdfUrl(e, 'fl')} target="_blank" rel="noreferrer" className="font-bold text-amber-700 hover:underline">
                  feladatlap
                </a>
                <a href={pdfUrl(e, 'ut')} target="_blank" rel="noreferrer" className="font-bold text-amber-700 hover:underline">
                  útmutató
                </a>
              </span>
            </li>
          );
        })}
      </ul>
      {hits.length > INITIAL && (
        <button onClick={() => setAll((v) => !v)} className="mt-2 text-xs font-bold text-amber-700 hover:underline">
          {all ? 'Kevesebb' : `Mind a ${hits.length} megjelenítése`}
        </button>
      )}
    </section>
  );
}
