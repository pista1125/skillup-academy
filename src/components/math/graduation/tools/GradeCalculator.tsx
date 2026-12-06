import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { GradLevel } from '../types';
import { GRADE_LIMITS } from '../archive/ohExams';

/**
 * Érdemjegy-kalkulátor a vizsgarészek pontjaiból.
 * Középszint: csak írásbeli (I. 30 + II. A 36 + II. B 34 = 100 pont).
 * Emelt szint: írásbeli 115 pont (I. 51 + II. 64) + szóbeli 35 pont = 150 pont.
 * A ponthatárok a szokásos érettségi százalékhatárok (közép 25/40/60/80 %, emelt 20/33/47/60 %).
 */
interface Part {
  id: string;
  label: string;
  max: number;
}

const PARTS: Record<GradLevel, Part[]> = {
  kozep: [
    { id: 'I', label: 'I. rész', max: 30 },
    { id: 'IIA', label: 'II. A rész', max: 36 },
    { id: 'IIB', label: 'II. B rész (2 feladat)', max: 34 },
  ],
  emelt: [
    { id: 'I', label: 'Írásbeli I. rész', max: 51 },
    { id: 'II', label: 'Írásbeli II. rész (4 feladat)', max: 64 },
    { id: 'oral', label: 'Szóbeli', max: 35 },
  ],
};

const GRADE_LABEL = ['elégtelen (1)', 'elégséges (2)', 'közepes (3)', 'jó (4)', 'jeles (5)'];
const GRADE_TONE = [
  'bg-rose-100 text-rose-800 border-rose-200',
  'bg-orange-100 text-orange-800 border-orange-200',
  'bg-amber-100 text-amber-800 border-amber-200',
  'bg-sky-100 text-sky-800 border-sky-200',
  'bg-emerald-100 text-emerald-800 border-emerald-200',
];

const percentOf = (points: number, max: number) => Math.round((points / max) * 100);
const gradeOf = (level: GradLevel, pct: number) => 1 + GRADE_LIMITS[level].filter((l) => pct >= l).length;
/** A legkisebb pontszám, amelynek kerekített százaléka eléri a határt. */
const minPointsFor = (limit: number, max: number) => {
  let p = 0;
  while (p < max && percentOf(p, max) < limit) p++;
  return p;
};

export function GradeCalculator({ level }: { level: GradLevel }) {
  const parts = PARTS[level];
  const max = parts.reduce((s, p) => s + p.max, 0);
  const [values, setValues] = useState<Record<string, string>>({});

  const pts = parts.map((p) => Math.min(p.max, Math.max(0, Number(values[p.id]) || 0)));
  const total = pts.reduce((s, v) => s + v, 0);
  const pct = percentOf(total, max);
  const grade = gradeOf(level, pct);
  const limits = GRADE_LIMITS[level];
  const next = grade < 5 ? minPointsFor(limits[grade - 1], max) : null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 md:p-6">
      <div className="flex items-center gap-2 mb-1">
        <Calculator className="w-5 h-5 text-purple-600" />
        <h3 className="font-black text-slate-800">Jegykalkulátor ({level === 'kozep' ? 'középszint' : 'emelt szint'})</h3>
      </div>
      <p className="text-sm text-slate-600 mb-4">
        {level === 'kozep'
          ? 'Középszinten csak írásbeli van: 100 pont. Írd be a részenkénti pontjaidat!'
          : 'Emelt szinten az írásbeli (115 pont) és a szóbeli (35 pont) együtt 150 pont. Írd be a részenkénti pontjaidat!'}
      </p>

      <div className="grid gap-3 sm:grid-cols-3 mb-5">
        {parts.map((p) => (
          <label key={p.id} className="block">
            <span className="block text-xs font-bold text-slate-600 mb-1">
              {p.label} <span className="font-semibold text-slate-400">/ {p.max}</span>
            </span>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              max={p.max}
              value={values[p.id] ?? ''}
              placeholder="0"
              onChange={(e) => setValues((v) => ({ ...v, [p.id]: e.target.value }))}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-base font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
          </label>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2">
          <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Összesen</div>
          <div className="text-xl font-black tabular-nums text-slate-800">
            {total} / {max} pont · {pct}%
          </div>
        </div>
        <div className={cn('rounded-xl border px-4 py-2', GRADE_TONE[grade - 1])}>
          <div className="text-[10px] font-black uppercase tracking-widest opacity-70">Tájékoztató jegy</div>
          <div className="text-xl font-black">{GRADE_LABEL[grade - 1]}</div>
        </div>
        {next !== null && (
          <div className="text-sm text-slate-600">
            A következő jegyhez még <b className="tabular-nums">{next - total}</b> pont kell (a határ {next} pont).
          </div>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wide text-slate-500">
              <th className="py-1.5 pr-3 font-black">Jegy</th>
              <th className="py-1.5 pr-3 font-black">Százalék</th>
              <th className="py-1.5 font-black">Pont ({max}-ból)</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5].map((g) => {
              const lo = g === 1 ? 0 : limits[g - 2];
              const hi = g === 5 ? 100 : limits[g - 1] - 1;
              const pLo = g === 1 ? 0 : minPointsFor(lo, max);
              const pHi = g === 5 ? max : minPointsFor(limits[g - 1], max) - 1;
              return (
                <tr key={g} className={cn('border-t border-slate-100', g === grade && 'bg-purple-50 font-bold')}>
                  <td className="py-1.5 pr-3">{GRADE_LABEL[g - 1]}</td>
                  <td className="py-1.5 pr-3 tabular-nums">
                    {lo}–{hi}%
                  </td>
                  <td className="py-1.5 tabular-nums">
                    {pLo}–{pHi}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500 mt-3">
        Tájékoztató számítás: a százalékot egészre kerekítjük. A vizsgaszabályzat további feltételeit (pl. vizsgarészenkénti
        minimumok) a kalkulátor nem vizsgálja.
      </p>
    </div>
  );
}
