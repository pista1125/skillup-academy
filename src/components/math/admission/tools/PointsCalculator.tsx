import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Plus, School, Target, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ExamAttempt } from '../archive/examResults';
import { latestMockAttempts, latestOhAttempts } from '../errorLog/seeds';
import type { ExamType } from '../types';
import { admissionPoints, GRADE_SETUP, gradeRatio, mathNeeded, PARTS, WEIGHT_PRESETS, WRITTEN_MAX, type Part, type Weights } from './points';

interface SubjectRow {
  name: string;
  grades: [string, string];
}

/** A beírt értékek szövegként, hogy a mező átmenetileg üres is lehessen. */
interface FormState {
  hungarian: string;
  math: string;
  oral: string;
  subjects: SubjectRow[];
  weights: Record<Part, string>;
  target: string;
}

const PART_LABEL: Record<Part, string> = {
  hungarian: 'Magyar írásbeli',
  math: 'Matek írásbeli',
  grades: 'Jegyek (hozott pont)',
  oral: 'Szóbeli',
};
const PART_COLOR: Record<Part, string> = { hungarian: 'bg-amber-400', math: 'bg-purple-500', grades: 'bg-emerald-500', oral: 'bg-sky-500' };

const num = (v: string, max: number) => Math.min(max, Math.max(0, Number(v.replace(',', '.')) || 0));
const fmt = (n: number) => (Math.round(n * 10) / 10).toLocaleString('hu-HU');
const asText = (w: Weights) => Object.fromEntries(PARTS.map((p) => [p, String(w[p])])) as Record<Part, string>;

const initial = (level: ExamType): FormState => ({
  hungarian: '25',
  math: '25',
  oral: '70',
  subjects: GRADE_SETUP[level].subjects.map((name) => ({ name, grades: ['4', '4'] })),
  weights: asText(WEIGHT_PRESETS[0].weights),
  target: '',
});

const storageKey = (level: ExamType) => `diakzona_admission_points_${level}`;
const load = (level: ExamType): FormState => {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey(level)) ?? 'null');
    return saved && Array.isArray(saved.subjects) && saved.weights ? { ...initial(level), ...saved } : initial(level);
  } catch {
    return initial(level);
  }
};

function NumberField({ label, value, max, suffix, onChange }: { label: string; value: string; max: number; suffix: string; onChange: (v: string) => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-slate-500 shrink-0">
      <input
        type="number"
        inputMode="decimal"
        min={0}
        max={max}
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm font-bold text-slate-800 tabular-nums focus:outline-none focus:ring-2 focus:ring-purple-400"
      />
      {suffix}
    </span>
  );
}

/** Felvételipont-kalkulátor: magyar és matek írásbeli, jegyek és szóbeli, az iskola szerint állítható súlyokkal. */
export function PointsCalculator({ level, attempts }: { level: ExamType; attempts: ExamAttempt[] }) {
  const [form, setForm] = useState<FormState>(() => load(level));
  const patch = (p: Partial<FormState>) => setForm((f) => ({ ...f, ...p }));
  useEffect(() => {
    try {
      localStorage.setItem(storageKey(level), JSON.stringify(form));
    } catch {
      /* privát mód */
    }
  }, [form, level]);

  /** A legutóbb megírt próbafelvételi vagy OH-feladatsor pontszáma. */
  const lastScore = useMemo(() => {
    const all = [...latestMockAttempts(attempts, level), ...latestOhAttempts(attempts, level)].map((x) => x.attempt);
    all.sort((a, b) => b.finishedAt.localeCompare(a.finishedAt));
    return all[0]?.total;
  }, [attempts, level]);

  const { terms } = GRADE_SETUP[level];
  const weights = Object.fromEntries(PARTS.map((p) => [p, num(form.weights[p], 1000)])) as Weights;
  const grades = form.subjects.flatMap((s) => s.grades).filter((g) => g !== '').map(Number);
  const gradeSum = grades.reduce((s, g) => s + g, 0);
  const ratios: Record<Part, number> = {
    hungarian: num(form.hungarian, WRITTEN_MAX) / WRITTEN_MAX,
    math: num(form.math, WRITTEN_MAX) / WRITTEN_MAX,
    grades: gradeRatio(grades),
    oral: num(form.oral, 100) / 100,
  };
  const res = admissionPoints(ratios, weights);
  const target = num(form.target, 10000);
  const needed = target > 0 ? mathNeeded(target, ratios, weights) : null;
  const setSubject = (i: number, p: Partial<SubjectRow>) => patch({ subjects: form.subjects.map((s, k) => (k === i ? { ...s, ...p } : s)) });

  const section = 'rounded-2xl border border-slate-200 bg-white shadow-sm p-5 md:p-6';
  const heading = 'font-black text-slate-800 mb-1';
  const row = 'flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 px-3 py-2';

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto w-full space-y-5 text-left">
      <section className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-white p-5 md:p-6">
        <h2 className="text-lg font-black text-slate-800 flex items-center gap-2 mb-1">
          <School className="w-5 h-5 text-purple-600" /> Felvételipont-kalkulátor
        </h2>
        <p className="text-sm text-slate-600">
          Minden középiskola maga dönti el, mi hány pontot ér. Keresd meg a kiválasztott iskola <b>felvételi tájékoztatójában</b> a
          pontszámítást, és írd be a súlyokat! A beírt adatokat csak ez a böngésző jegyzi meg.
        </p>
      </section>

      <section className={section}>
        <h3 className={heading}>1. Mi hány pontot ér az iskolában?</h3>
        <p className="text-xs text-slate-500 mb-3">
          Válassz egy mintát, vagy írd be a tájékoztatóban szereplő legnagyobb pontszámokat! Ami nem számít, az legyen 0.
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {WEIGHT_PRESETS.map((p) => {
            const active = PARTS.every((k) => p.weights[k] === weights[k]);
            return (
              <button
                key={p.id}
                onClick={() => patch({ weights: asText(p.weights) })}
                className={cn(
                  'rounded-full px-3 py-1.5 text-xs font-bold border transition-colors',
                  active ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-purple-50',
                )}
              >
                {p.label}
              </button>
            );
          })}
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {PARTS.map((p) => (
            <div key={p} className={row}>
              <span className="text-sm font-bold text-slate-700">{PART_LABEL[p]}</span>
              <NumberField
                label={`${PART_LABEL[p]} legnagyobb pontszáma`}
                value={form.weights[p]}
                max={1000}
                suffix="pont"
                onChange={(v) => patch({ weights: { ...form.weights, [p]: v } })}
              />
            </div>
          ))}
        </div>
        {res.writtenTooLow && (
          <p className="mt-3 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Itt az írásbeli az összes pontnak kevesebb mint a felét adja. Ahol kérik a központi írásbelit, ott legalább a felét kell adnia,
              ezért nézd meg még egyszer a tájékoztatót!
            </span>
          </p>
        )}
      </section>

      <section className={section}>
        <h3 className={heading}>2. {weights.oral > 0 ? 'Írásbeli és szóbeli' : 'Írásbeli'}</h3>
        <p className="text-xs text-slate-500 mb-3">A központi írásbelin magyarból és matekból is legfeljebb 50 pontot lehet elérni.</p>
        <div className="space-y-2.5">
          <div className={row}>
            <span className="text-sm font-bold text-slate-700">{PART_LABEL.hungarian}</span>
            <NumberField label="Elért magyar pont" value={form.hungarian} max={50} suffix="/ 50 pont" onChange={(v) => patch({ hungarian: v })} />
          </div>
          <div className={row}>
            <span className="text-sm font-bold text-slate-700">
              {PART_LABEL.math}
              {lastScore !== undefined && (
                <button onClick={() => patch({ math: String(lastScore) })} className="block text-xs font-bold text-purple-700 hover:underline text-left">
                  A legutóbbi feladatsorod: {lastScore} pont. Beírom!
                </button>
              )}
            </span>
            <NumberField label="Elért matek pont" value={form.math} max={50} suffix="/ 50 pont" onChange={(v) => patch({ math: v })} />
          </div>
          {weights.oral > 0 && (
            <div className={row}>
              <span className="text-sm font-bold text-slate-700">{PART_LABEL.oral} (becslés)</span>
              <NumberField label="Szóbeli százalék" value={form.oral} max={100} suffix="%" onChange={(v) => patch({ oral: v })} />
            </div>
          )}
        </div>
      </section>

      {weights.grades > 0 && (
        <section className={section}>
          <h3 className={heading}>3. Jegyek (hozott pont)</h3>
          <p className="text-xs text-slate-500 mb-3">
            Azt is az iskola dönti el, melyik tárgyak és félévek jegyei számítanak. Írd át a tárgyakat, vagy vegyél fel újat! Ahol nincs
            beszámító jegy, ott válaszd a – jelet.
          </p>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wide text-slate-500">
                <th className="py-1 pr-2 font-black">Tárgy</th>
                {terms.map((t) => (
                  <th key={t} className="py-1 pr-2 font-black">
                    {t}
                  </th>
                ))}
                <th />
              </tr>
            </thead>
            <tbody>
              {form.subjects.map((s, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="py-1.5 pr-2">
                    <input
                      value={s.name}
                      aria-label={`${i + 1}. tárgy neve`}
                      onChange={(e) => setSubject(i, { name: e.target.value })}
                      className="w-full min-w-0 text-slate-700 font-semibold bg-transparent border-b border-dashed border-slate-300 focus:outline-none focus:border-purple-400"
                    />
                  </td>
                  {terms.map((t, k) => (
                    <td key={t} className="py-1.5 pr-2">
                      <select
                        value={s.grades[k]}
                        aria-label={`${s.name}, ${t}`}
                        onChange={(e) => setSubject(i, { grades: s.grades.map((g, gi) => (gi === k ? e.target.value : g)) as [string, string] })}
                        className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 font-bold"
                      >
                        {['5', '4', '3', '2', '1', ''].map((g) => (
                          <option key={g} value={g}>
                            {g || '–'}
                          </option>
                        ))}
                      </select>
                    </td>
                  ))}
                  <td className="py-1.5 w-8 text-right">
                    <button
                      onClick={() => patch({ subjects: form.subjects.filter((_, k) => k !== i) })}
                      aria-label={`${s.name} törlése`}
                      className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <button
              onClick={() => patch({ subjects: [...form.subjects, { name: 'Új tárgy', grades: ['4', '4'] }] })}
              className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:underline"
            >
              <Plus className="w-3.5 h-3.5" /> Tárgy hozzáadása
            </button>
            <span className="text-xs text-slate-500">
              Jegyek összege: <b className="tabular-nums text-slate-700">{gradeSum}</b> / {grades.length * 5}, átszámítva{' '}
              <b className="tabular-nums text-slate-700">{fmt(res.parts.grades)}</b> / {fmt(weights.grades)} pont
            </span>
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-purple-200 bg-gradient-to-r from-purple-50 to-indigo-50 p-5 md:p-6">
        <div className="text-lg font-black text-slate-800">
          Várható pontszám: <span className="text-purple-700 text-3xl tabular-nums">{fmt(res.total)}</span>{' '}
          <span className="text-sm font-semibold text-slate-500">
            / {fmt(res.max)} pont{res.max > 0 && ` (${Math.round((res.total / res.max) * 100)}%)`}
          </span>
        </div>
        {res.max > 0 && (
          <div className="mt-3 flex h-3 rounded-full overflow-hidden bg-white border border-purple-100">
            {PARTS.map((p) => (
              <span key={p} className={PART_COLOR[p]} style={{ width: `${(res.parts[p] / res.max) * 100}%` }} />
            ))}
          </div>
        )}
        <ul className="mt-3 grid gap-1 sm:grid-cols-2 text-sm text-slate-700">
          {PARTS.filter((p) => weights[p] > 0).map((p) => (
            <li key={p} className="flex items-center gap-2">
              <span className={cn('w-2.5 h-2.5 rounded-full shrink-0', PART_COLOR[p])} />
              {PART_LABEL[p]}:{' '}
              <b className="tabular-nums">
                {fmt(res.parts[p])} / {fmt(weights[p])}
              </b>
            </li>
          ))}
        </ul>

        <div className="mt-4 pt-4 border-t border-purple-200">
          <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-700">
            <Target className="w-4 h-4 text-purple-600" /> Hány pontot szeretnél összesen?
            <NumberField label="Célpontszám" value={form.target} max={res.max} suffix="pont" onChange={(v) => patch({ target: v })} />
          </div>
          <p className="mt-2 text-sm text-slate-700" aria-live="polite">
            {target <= 0 ? (
              <span className="text-slate-500">Írd be a célodat, például az iskola tavalyi ponthatárát, és kiszámoljuk, hány matekpont kell hozzá.</span>
            ) : needed === null ? (
              'Ennél a számításnál a matek írásbeli nem számít.'
            ) : needed === 'done' ? (
              'A többi részből ez a cél már matekpont nélkül is megvan.'
            ) : needed === 'impossible' ? (
              'Ehhez 50 matekpont sem elég: a többi részen is javítanod kell.'
            ) : (
              <>
                Ehhez legalább <b className="text-purple-700">{needed} pont</b> kell a matek írásbelin, ha a többi rész nem változik.
              </>
            )}
          </p>
        </div>
      </section>

      <p className="text-xs text-slate-500">
        Tájékoztató számítás: a jegyeket és a szóbelit arányosan számoljuk át pontra, az iskola ettől eltérhet. A pontos szabályokat mindig az
        iskola felvételi tájékoztatójában nézd meg!
      </p>
    </div>
  );
}
