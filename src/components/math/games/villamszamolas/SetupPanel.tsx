import { useState } from 'react';
import { Check, Clock, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { GRADES, PRESETS, TYPE_BY_ID, typesForGrade } from './engine/generators';

export const DURATIONS: { sec: number; label: string }[] = [
  { sec: 30, label: 'fél perc' },
  { sec: 60, label: '1 perc' },
  { sec: 120, label: '2 perc' },
  { sec: 180, label: '3 perc' },
  { sec: 300, label: '5 perc' },
];

export function durationLabel(sec: number): string {
  return DURATIONS.find((d) => d.sec === sec)?.label ?? `${Math.round(sec / 60)} perc`;
}

export interface SetupValue {
  typeIds: string[];
  durationSec: number;
  /** Minden 5. egymást követő jó válasz után +1 pont (alapból ki). */
  streakBonus?: boolean;
  /** 8 mp után átugorható a feladat (alapból be). */
  allowSkip?: boolean;
}

export const withRuleDefaults = (v: SetupValue): Required<SetupValue> => ({
  ...v,
  streakBonus: v.streakBonus ?? false,
  allowSkip: v.allowSkip ?? true,
});

interface SetupPanelProps {
  value: SetupValue;
  onChange: (v: SetupValue) => void;
  initialGrade?: number;
  /** Kivetítő módban nincs időtartam és pontozási szabály. */
  hideDuration?: boolean;
  hideRules?: boolean;
}

export function SetupPanel({ value, onChange, initialGrade = 5, hideDuration, hideRules }: SetupPanelProps) {
  const [grade, setGrade] = useState(initialGrade);
  const selected = new Set(value.typeIds);
  const gradeTypes = typesForGrade(grade);
  const allOfGrade = gradeTypes.every((t) => selected.has(t.id));

  const setTypes = (ids: Iterable<string>) => onChange({ ...value, typeIds: [...new Set(ids)] });
  const toggle = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setTypes(next);
  };

  return (
    <div className="space-y-6">
      {/* Évfolyam */}
      <section>
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Évfolyam</h3>
        <div className="flex flex-wrap gap-2">
          {GRADES.map((g) => {
            const count = typesForGrade(g).filter((t) => selected.has(t.id)).length;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGrade(g)}
                className={cn(
                  'relative h-11 min-w-[64px] px-3 rounded-xl border-2 text-sm font-black transition-colors',
                  grade === g
                    ? 'border-amber-500 bg-amber-500 text-white shadow-md shadow-amber-500/25'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-300',
                )}
              >
                {g}. oszt.
                {count > 0 && (
                  <span className="absolute -top-2 -right-2 h-5 min-w-5 px-1 rounded-full bg-emerald-500 text-white text-[10px] leading-5">{count}</span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Feladattípusok */}
      <section>
        <div className="flex items-center justify-between mb-2 gap-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Feladattípusok – {grade}. osztály
          </h3>
          <button
            type="button"
            onClick={() => {
              const next = new Set(selected);
              gradeTypes.forEach((t) => (allOfGrade ? next.delete(t.id) : next.add(t.id)));
              setTypes(next);
            }}
            className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
          >
            {allOfGrade ? 'Egyik sem' : 'Mind kijelölése'}
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {gradeTypes.map((t) => {
            const on = selected.has(t.id);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => toggle(t.id)}
                className={cn(
                  'flex items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left transition-colors',
                  on
                    ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-amber-200',
                )}
              >
                <span
                  className={cn(
                    'h-6 w-6 shrink-0 rounded-lg border-2 flex items-center justify-center',
                    on ? 'bg-amber-500 border-amber-500 text-white' : 'border-slate-300 dark:border-slate-600',
                  )}
                >
                  {on && <Check className="w-4 h-4" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-black text-slate-800 dark:text-slate-100">{t.title}</span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400 truncate">pl. {t.example}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Gyors összeállítások */}
      <section>
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Gyors összeállítások
        </h3>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setTypes(p.typeIds)}
              title={p.desc}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-amber-400 hover:text-amber-700"
            >
              {p.title}
            </button>
          ))}
        </div>
      </section>

      {/* Időtartam */}
      <section className={cn(hideDuration && 'hidden')}>
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" /> Időtartam
        </h3>
        <div className="flex flex-wrap gap-2">
          {DURATIONS.map((d) => (
            <button
              key={d.sec}
              type="button"
              onClick={() => onChange({ ...value, durationSec: d.sec })}
              className={cn(
                'h-11 px-4 rounded-xl border-2 text-sm font-black',
                value.durationSec === d.sec
                  ? 'border-indigo-500 bg-indigo-500 text-white'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-300',
              )}
            >
              {d.label}
            </button>
          ))}
        </div>
      </section>

      {/* Szabályok */}
      <section className={cn(hideRules && 'hidden')}>
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Szabályok</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <RuleToggle
            checked={withRuleDefaults(value).streakBonus}
            onChange={(c) => onChange({ ...value, streakBonus: c })}
            title="🔥 Sorozat-bónusz"
            desc="Minden 5. jó válasz egymás után +1 pont."
          />
          <RuleToggle
            checked={withRuleDefaults(value).allowSkip}
            onChange={(c) => onChange({ ...value, allowSkip: c })}
            title="⏭️ Ugrás engedélyezése"
            desc="8 mp után átugorható a feladat (0 pont)."
          />
        </div>
      </section>

      {/* Összegzés */}
      <SelectedSummary typeIds={value.typeIds} onClear={() => setTypes([])} />
    </div>
  );
}

function RuleToggle({ checked, onChange, title, desc }: { checked: boolean; onChange: (c: boolean) => void; title: string; desc: string }) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2.5 cursor-pointer">
      <span className="min-w-0">
        <span className="block text-sm font-black text-slate-800 dark:text-slate-100">{title}</span>
        <span className="block text-xs text-slate-500 dark:text-slate-400">{desc}</span>
      </span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </label>
  );
}

function SelectedSummary({ typeIds, onClear }: { typeIds: string[]; onClear: () => void }) {
  if (typeIds.length === 0) {
    return <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">Válassz legalább egy feladattípust!</p>;
  }
  return (
    <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-black uppercase tracking-wider text-slate-500">Kijelölve: {typeIds.length} típus</span>
        <button type="button" onClick={onClear} className="text-xs font-bold text-slate-500 hover:text-rose-600">
          Törlés
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {typeIds.map((id) => (
          <span key={id} className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-0.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
            {TYPE_BY_ID[id]?.grade}. · {TYPE_BY_ID[id]?.title ?? id}
          </span>
        ))}
      </div>
    </div>
  );
}
