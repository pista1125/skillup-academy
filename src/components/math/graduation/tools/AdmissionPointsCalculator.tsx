import { useState } from 'react';
import { School } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Felsőoktatási felvételi pontszámítás – az általános 500 pontos rendszer:
 *   tanulmányi pont (max 200) + érettségi pont (max 200) + többletpont (max 100),
 *   vagy az érettségi pont kétszerezése + többletpont; a kettő közül a kedvezőbbet veszik.
 * Tanulmányi pont: 5 tárgy 11. év végi és 12. félévi jegyeinek összege × 2 (max 100)
 *   + az 5 érettségi tárgy százalékos átlaga (max 100).
 * Érettségi pont: a szakon előírt két érettségi tárgy százalékos eredményének összege.
 * Többletpont: emelt szintű érettségi tárgyanként 50 (legalább 45 %), nyelvvizsga B2 = 28, C1 = 40, továbbá intézményi többletpontok.
 * Az intézmények 2024 óta saját szabályokat is alkalmazhatnak: a felhasználót a felvi.hu-ra irányítjuk.
 */
const SUBJECTS = ['Magyar nyelv és irodalom', 'Történelem', 'Matematika', 'Idegen nyelv', 'Választott tárgy'];
const LANG_BONUS = [
  { id: 'none', label: 'nincs', pts: 0 },
  { id: 'b2', label: 'B2 (középfok)', pts: 28 },
  { id: 'c1', label: 'C1 (felsőfok)', pts: 40 },
] as const;

const clampInt = (v: string, lo: number, hi: number) => Math.min(hi, Math.max(lo, Math.round(Number(v) || 0)));

function NumInput({
  value,
  onChange,
  max,
  className,
  suffix,
}: {
  value: string;
  onChange: (v: string) => void;
  max: number;
  className?: string;
  suffix?: string;
}) {
  return (
    <div className={cn('relative', className)}>
      <input
        type="number"
        inputMode="numeric"
        min={0}
        max={max}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-2 py-1.5 pr-6 text-sm font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-purple-400"
      />
      {suffix && <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-slate-400">{suffix}</span>}
    </div>
  );
}

export function AdmissionPointsCalculator() {
  // 5 tárgy × (11. év vége, 12. félév)
  const [grades, setGrades] = useState<string[][]>(SUBJECTS.map(() => ['4', '4']));
  // 5 érettségi tárgy százaléka (a tanulmányi ponthoz)
  const [examPct, setExamPct] = useState<string[]>(SUBJECTS.map(() => '60'));
  // a szak két érettségi tárgya
  const [main, setMain] = useState([
    { name: 'Matematika', pct: '60', emelt: false },
    { name: 'Második tárgy', pct: '60', emelt: false },
  ]);
  const [lang, setLang] = useState<(typeof LANG_BONUS)[number]['id']>('none');
  const [other, setOther] = useState('0');

  const gradeSum = grades.flat().reduce((s, g) => s + clampInt(g, 1, 5), 0);
  const pctAvg = Math.round(examPct.reduce((s, p) => s + clampInt(p, 0, 100), 0) / SUBJECTS.length);
  const studyPts = gradeSum * 2 + pctAvg;
  const mainPcts = main.map((m) => clampInt(m.pct, 0, 100));
  const examPts = mainPcts[0] + mainPcts[1];
  const emeltBonus = main.filter((m, i) => m.emelt && mainPcts[i] >= 45).length * 50;
  const langBonus = LANG_BONUS.find((l) => l.id === lang)!.pts;
  const bonusRaw = emeltBonus + langBonus + clampInt(other, 0, 100);
  const bonus = Math.min(100, bonusRaw);
  const sumWay = studyPts + examPts;
  const doubleWay = examPts * 2;
  const base = Math.max(sumWay, doubleWay);
  const total = base + bonus;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-5 md:p-6">
      <div className="flex items-center gap-2 mb-1">
        <School className="w-5 h-5 text-purple-600" />
        <h3 className="font-black text-slate-800">Felvételipont-kalkulátor (egyetem, főiskola)</h3>
      </div>
      <p className="text-sm text-slate-600 mb-5">
        Az általános 500 pontos rendszer szerint: tanulmányi pont + érettségi pont + többletpont. A rendszer a kedvezőbb számítási
        módot veszi figyelembe.
      </p>

      {/* 1. Tanulmányi pont */}
      <section className="mb-6">
        <h4 className="text-sm font-black text-slate-800 mb-2">
          1. Tanulmányi pont <span className="font-semibold text-slate-400">(max. 200)</span>
        </h4>
        <div className="overflow-x-auto">
          <table className="text-sm border-collapse min-w-[460px]">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wide text-slate-500">
                <th className="py-1 pr-3 font-black">Tárgy</th>
                <th className="py-1 pr-2 font-black">11. év vége</th>
                <th className="py-1 pr-2 font-black">12. félév</th>
                <th className="py-1 font-black">Érettségi %</th>
              </tr>
            </thead>
            <tbody>
              {SUBJECTS.map((s, i) => (
                <tr key={s} className="border-t border-slate-100">
                  <td className="py-1.5 pr-3 text-slate-700">{s}</td>
                  {[0, 1].map((k) => (
                    <td key={k} className="py-1.5 pr-2">
                      <select
                        value={grades[i][k]}
                        onChange={(e) =>
                          setGrades((g) => g.map((row, r) => (r === i ? row.map((c, ci) => (ci === k ? e.target.value : c)) : row)))
                        }
                        className="rounded-lg border border-slate-300 px-2 py-1.5 font-bold"
                      >
                        {[5, 4, 3, 2].map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </td>
                  ))}
                  <td className="py-1.5">
                    <NumInput
                      className="w-20"
                      max={100}
                      suffix="%"
                      value={examPct[i]}
                      onChange={(v) => setExamPct((p) => p.map((x, xi) => (xi === i ? v : x)))}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          Jegyek összege × 2 = <b className="tabular-nums">{gradeSum * 2}</b> (max. 100) + érettségi átlag{' '}
          <b className="tabular-nums">{pctAvg}</b> (max. 100) = <b className="tabular-nums text-slate-700">{studyPts} pont</b>
        </p>
      </section>

      {/* 2. Érettségi pont */}
      <section className="mb-6">
        <h4 className="text-sm font-black text-slate-800 mb-2">
          2. Érettségi pont <span className="font-semibold text-slate-400">(a szakon előírt két tárgy, max. 200)</span>
        </h4>
        <div className="grid gap-3 sm:grid-cols-2">
          {main.map((m, i) => (
            <div key={i} className="rounded-xl border border-slate-200 p-3 space-y-2">
              <input
                value={m.name}
                onChange={(e) => setMain((a) => a.map((x, xi) => (xi === i ? { ...x, name: e.target.value } : x)))}
                className="w-full text-sm font-bold text-slate-800 border-b border-dashed border-slate-300 focus:outline-none focus:border-purple-400"
              />
              <div className="flex items-center gap-3">
                <NumInput
                  className="w-24"
                  max={100}
                  suffix="%"
                  value={m.pct}
                  onChange={(v) => setMain((a) => a.map((x, xi) => (xi === i ? { ...x, pct: v } : x)))}
                />
                <label className="flex items-center gap-1.5 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={m.emelt}
                    onChange={(e) => setMain((a) => a.map((x, xi) => (xi === i ? { ...x, emelt: e.target.checked } : x)))}
                    className="accent-purple-600"
                  />
                  emelt szinten
                </label>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-2">
          {mainPcts[0]} + {mainPcts[1]} = <b className="tabular-nums text-slate-700">{examPts} pont</b>
        </p>
      </section>

      {/* 3. Többletpont */}
      <section className="mb-6">
        <h4 className="text-sm font-black text-slate-800 mb-2">
          3. Többletpont <span className="font-semibold text-slate-400">(max. 100)</span>
        </h4>
        <div className="flex flex-wrap items-end gap-4 text-sm">
          <div>
            <div className="text-xs font-bold text-slate-600 mb-1">Emelt szintű érettségi (min. 45%)</div>
            <div className="font-black tabular-nums text-slate-800 py-1.5">{emeltBonus} pont</div>
          </div>
          <label>
            <div className="text-xs font-bold text-slate-600 mb-1">Nyelvvizsga</div>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as typeof lang)}
              className="rounded-lg border border-slate-300 px-2 py-1.5 font-bold"
            >
              {LANG_BONUS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                  {l.pts ? ` – ${l.pts} pont` : ''}
                </option>
              ))}
            </select>
          </label>
          <label>
            <div className="text-xs font-bold text-slate-600 mb-1">Egyéb (intézményi) többletpont</div>
            <NumInput className="w-24" max={100} value={other} onChange={setOther} />
          </label>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          Összesen <b className="tabular-nums text-slate-700">{bonus} pont</b>
          {bonusRaw > 100 && ` (${bonusRaw} pontból legfeljebb 100 számít)`}
        </p>
      </section>

      {/* Eredmény */}
      <div className="rounded-xl bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 p-4">
        <div className="grid gap-2 sm:grid-cols-2 text-sm mb-3">
          <div className={cn('rounded-lg px-3 py-2 border', sumWay >= doubleWay ? 'border-purple-300 bg-white font-bold' : 'border-transparent text-slate-500')}>
            Összeadással: {studyPts} + {examPts} = <span className="tabular-nums">{sumWay}</span>
          </div>
          <div className={cn('rounded-lg px-3 py-2 border', doubleWay > sumWay ? 'border-purple-300 bg-white font-bold' : 'border-transparent text-slate-500')}>
            Kétszerezéssel: 2 × {examPts} = <span className="tabular-nums">{doubleWay}</span>
          </div>
        </div>
        <div className="text-lg font-black text-slate-800">
          Felvételi pontszám: <span className="text-purple-700 text-2xl tabular-nums">{total}</span>{' '}
          <span className="text-sm font-semibold text-slate-500">/ 500</span>
        </div>
      </div>

      <p className="text-xs text-slate-500 mt-3">
        Tájékoztató számítás az általános szabályok szerint. A felsőoktatási intézmények 2024 óta saját követelményeket és
        többletpontokat is meghatározhatnak, ezért a választott szak pontos szabályait mindig nézd meg a{' '}
        <a href="https://www.felvi.hu" target="_blank" rel="noreferrer" className="text-purple-700 underline">
          felvi.hu
        </a>{' '}
        oldalon!
      </p>
    </div>
  );
}
