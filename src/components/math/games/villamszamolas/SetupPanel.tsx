import { useState, type ReactNode } from 'react';
import { Check, Clock, Sparkles, X } from 'lucide-react';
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
  /** A mód saját beállításai (osztály, ellenfél, léptetés…) – a bal oszlop tetején, külön kártyán. */
  extra?: ReactNode;
  /** Indítás / mégse gombok – a jobb oldali (asztali gépen ragadós) összegző kártya alján. */
  actions?: ReactNode;
}

const card = 'rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5';
const heading = 'text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400';

export function SetupPanel({ value, onChange, initialGrade = 5, hideDuration, hideRules, extra, actions }: SetupPanelProps) {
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
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px] items-start">
      {/* ---------- bal oszlop: mit gyakorlunk ---------- */}
      <div className="space-y-4 min-w-0">
        {extra && <div className={cn(card, 'space-y-4')}>{extra}</div>}

        <div className={cn(card, 'space-y-4')}>
          {/* Évfolyam – szegmentált választó */}
          <section>
            <h3 className={cn(heading, 'mb-2')}>Évfolyam</h3>
            <div className="grid grid-cols-8 gap-1 rounded-2xl bg-slate-100 dark:bg-slate-800/70 p-1">
              {GRADES.map((g) => {
                const count = typesForGrade(g).filter((t) => selected.has(t.id)).length;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrade(g)}
                    aria-pressed={grade === g}
                    className={cn(
                      'relative h-10 rounded-xl text-sm font-black transition-all',
                      grade === g
                        ? 'bg-amber-500 text-white shadow-md shadow-amber-500/30'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700',
                    )}
                  >
                    {g}.<span className="hidden sm:inline"> o.</span>
                    {count > 0 && (
                      <span className="absolute -top-1.5 -right-1 h-4 min-w-4 px-1 rounded-full bg-emerald-500 text-white text-[10px] leading-4 shadow">{count}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Feladattípusok */}
          <section>
            <div className="flex items-center justify-between mb-2 gap-2">
              <h3 className={heading}>Feladattípusok – {grade}. osztály</h3>
              <button
                type="button"
                onClick={() => {
                  const next = new Set(selected);
                  gradeTypes.forEach((t) => (allOfGrade ? next.delete(t.id) : next.add(t.id)));
                  setTypes(next);
                }}
                className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline shrink-0"
              >
                {allOfGrade ? 'Egyik sem' : 'Mind kijelölése'}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {gradeTypes.map((t) => {
                const on = selected.has(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggle(t.id)}
                    aria-pressed={on}
                    className={cn(
                      'flex items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-colors',
                      on
                        ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/30 dark:border-amber-700'
                        : 'border-slate-200 dark:border-slate-800 hover:border-amber-300 hover:bg-amber-50/40 dark:hover:bg-amber-950/10',
                    )}
                  >
                    <span
                      className={cn(
                        'h-5 w-5 shrink-0 rounded-md border-2 flex items-center justify-center transition-colors',
                        on ? 'bg-amber-500 border-amber-500 text-white' : 'border-slate-300 dark:border-slate-600',
                      )}
                    >
                      {on && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold leading-tight text-slate-800 dark:text-slate-100">{t.title}</span>
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400 truncate">pl. {t.example}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Gyors összeállítások */}
          <section className="pt-3 border-t border-slate-100 dark:border-slate-800">
            <h3 className={cn(heading, 'mb-2 flex items-center gap-1.5')}>
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Gyors összeállítások
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setTypes(p.typeIds)}
                  title={p.desc}
                  className="rounded-full border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:border-amber-400 hover:text-amber-700 dark:hover:text-amber-300"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* ---------- jobb oszlop: hogyan + indítás ---------- */}
      <aside className={cn(card, 'space-y-4 lg:sticky lg:top-20')}>
        {!hideDuration && (
          <section>
            <h3 className={cn(heading, 'mb-2 flex items-center gap-1.5')}>
              <Clock className="w-3.5 h-3.5" /> Időtartam
            </h3>
            <div className="grid grid-cols-5 gap-1 rounded-2xl bg-slate-100 dark:bg-slate-800/70 p-1">
              {DURATIONS.map((d) => (
                <button
                  key={d.sec}
                  type="button"
                  onClick={() => onChange({ ...value, durationSec: d.sec })}
                  aria-pressed={value.durationSec === d.sec}
                  className={cn(
                    'h-9 rounded-xl text-xs font-black leading-tight transition-all',
                    value.durationSec === d.sec
                      ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/30'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700',
                  )}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </section>
        )}

        {!hideRules && (
          <section className="space-y-1">
            <h3 className={cn(heading, 'mb-1')}>Szabályok</h3>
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
          </section>
        )}

        <SelectedSummary typeIds={value.typeIds} onRemove={toggle} onClear={() => setTypes([])} />

        {actions && <div className="flex flex-col-reverse gap-2 pt-1 [&_button]:w-full">{actions}</div>}
      </aside>
    </div>
  );
}

function RuleToggle({ checked, onChange, title, desc }: { checked: boolean; onChange: (c: boolean) => void; title: string; desc: string }) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-xl px-1 py-1.5 cursor-pointer">
      <span className="min-w-0">
        <span className="block text-sm font-bold text-slate-800 dark:text-slate-100">{title}</span>
        <span className="block text-[11px] leading-snug text-slate-500 dark:text-slate-400">{desc}</span>
      </span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </label>
  );
}

function SelectedSummary({ typeIds, onRemove, onClear }: { typeIds: string[]; onRemove: (id: string) => void; onClear: () => void }) {
  return (
    <section className="rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 p-3">
      <div className="flex items-center justify-between mb-2">
        <span className={heading}>Kijelölve: {typeIds.length} típus</span>
        {typeIds.length > 0 && (
          <button type="button" onClick={onClear} className="text-xs font-bold text-slate-500 hover:text-rose-600">
            Törlés
          </button>
        )}
      </div>
      {typeIds.length === 0 ? (
        <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">Válassz legalább egy feladattípust!</p>
      ) : (
        <div className="flex flex-wrap gap-1 max-h-36 overflow-y-auto">
          {typeIds.map((id) => (
            <span
              key={id}
              className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 pl-2 pr-1 py-0.5 text-[11px] font-bold text-slate-600 dark:text-slate-300"
            >
              <span className="text-amber-600 dark:text-amber-400">{TYPE_BY_ID[id]?.grade}.</span> {TYPE_BY_ID[id]?.title ?? id}
              <button type="button" onClick={() => onRemove(id)} aria-label="Eltávolítás" className="rounded p-0.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40">
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
