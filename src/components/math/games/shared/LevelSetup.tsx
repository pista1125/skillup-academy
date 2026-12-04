import { useState, type ReactNode } from 'react';
import { Check, Clock, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { durationLabel } from '../villamszamolas/SetupPanel';
import type { GameDef } from './types';
import { selectedTopics, topicLevel } from './gameMeta';

export interface LevelValue {
  level: number;
  durationSec: number;
  /** A kiválasztott feladattípusok, akár több évfolyamról is (hiányzó = a `level` összes típusa). */
  topics?: string[];
}

interface Props {
  def: GameDef;
  value: LevelValue;
  onChange: (v: LevelValue) => void;
  hideDuration?: boolean;
  extra?: ReactNode;
  actions?: ReactNode;
}

const card = 'rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5';
const heading = 'text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400';

/**
 * Szint (évfolyam) és időtartam választása; alatta opcionális kiegészítő rész és gombok.
 * Ha a játéknak vannak feladattípusai, kétoszlopos elrendezés: bal oldalt évfolyamonként
 * bepipálható típusok (több évfolyamról is), jobb oldalt időtartam, összegzés és indítás.
 */
export function LevelSetup(props: Props) {
  if (props.def.topics) return <TopicSetup {...props} />;
  const { def, value, onChange, hideDuration, extra, actions } = props;
  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-5">
        <section>
          <h3 className={cn(heading, 'mb-2')}>Szint</h3>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Szint">
            {def.levels.map((l) => (
              <button
                key={l}
                type="button"
                role="radio"
                aria-checked={value.level === l}
                onClick={() => onChange({ ...value, level: l, topics: undefined })}
                className={cn(
                  'h-11 min-w-[72px] px-3 rounded-xl border-2 text-sm font-black',
                  value.level === l ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300',
                )}
              >
                {def.levelLabel(l)}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{def.levelDesc(value.level)}</p>
        </section>
        {!hideDuration && (
          <section>
            <h3 className={cn(heading, 'mb-2')}>Időtartam</h3>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Időtartam">
              {def.durations.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  role="radio"
                  aria-checked={value.durationSec === sec}
                  onClick={() => onChange({ ...value, durationSec: sec })}
                  className={cn(
                    'h-11 px-4 rounded-xl border-2 text-sm font-black',
                    value.durationSec === sec ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-200 dark:border-slate-700 hover:border-emerald-300',
                  )}
                >
                  {durationLabel(sec)}
                </button>
              ))}
            </div>
          </section>
        )}
        {extra}
      </div>
      {actions && <div className="flex flex-wrap justify-center gap-3">{actions}</div>}
    </div>
  );
}

/** Feladattípusok több évfolyamról (mint a Villámszámolásnál); a `level` a legmagasabb kiválasztott évfolyam. */
function TopicSetup({ def, value, onChange, hideDuration, extra, actions }: Props) {
  const [grade, setGrade] = useState(value.level);
  const order = def.levels.flatMap((l) => (def.topics?.(l) ?? []).map((t) => ({ ...t, level: l })));
  const selected = new Set(selectedTopics(def, value));
  const gradeTopics = def.topics?.(grade) ?? [];
  const allOfGrade = gradeTopics.every((t) => selected.has(t.id));
  const onlyThisGrade = allOfGrade && selected.size === gradeTopics.length;

  const set = (ids: Set<string>) => {
    if (ids.size === 0) return; // legalább egy típus maradjon
    const ordered = order.filter((t) => ids.has(t.id)).map((t) => t.id);
    const level = Math.max(...ordered.map((id) => topicLevel(def, id) ?? value.level));
    onChange({ ...value, level, topics: ordered });
  };
  const toggle = (id: string) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    set(next);
  };
  const toggleGrade = () => {
    const next = new Set(selected);
    gradeTopics.forEach((t) => (allOfGrade ? next.delete(t.id) : next.add(t.id)));
    set(next);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px] items-start">
      {/* ---------- bal oszlop: mit gyakorlunk ---------- */}
      <div className="space-y-4 min-w-0">
        {extra && <div className={cn(card, 'space-y-4')}>{extra}</div>}
        <div className={cn(card, 'space-y-4')}>
          <section>
            <h3 className={cn(heading, 'mb-2')}>Évfolyam</h3>
            <div className="grid gap-1 rounded-2xl bg-slate-100 dark:bg-slate-800/70 p-1" style={{ gridTemplateColumns: `repeat(${def.levels.length}, minmax(0, 1fr))` }}>
              {def.levels.map((g) => {
                const count = (def.topics?.(g) ?? []).filter((t) => selected.has(t.id)).length;
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrade(g)}
                    aria-pressed={grade === g}
                    className={cn(
                      'relative h-10 rounded-xl text-sm font-black transition-all',
                      grade === g ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/30' : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700',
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
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{def.levelDesc(grade)}</p>
          </section>

          <section>
            <div className="flex items-center justify-between mb-2 gap-2">
              <h3 className={heading}>Feladattípusok – {grade}. osztály</h3>
              {!onlyThisGrade && (
                <button type="button" onClick={toggleGrade} className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline shrink-0">
                  {allOfGrade ? 'Egyik sem' : 'Mind kijelölése'}
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {gradeTopics.map((t) => {
                const on = selected.has(t.id);
                const last = on && selected.size === 1;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggle(t.id)}
                    aria-pressed={on}
                    title={last ? 'Legalább egy feladattípus maradjon bejelölve.' : undefined}
                    className={cn(
                      'flex items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-colors',
                      on
                        ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 dark:border-indigo-700'
                        : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/10',
                    )}
                  >
                    <span
                      className={cn(
                        'h-5 w-5 shrink-0 rounded-md border-2 flex items-center justify-center transition-colors',
                        on ? 'bg-indigo-500 border-indigo-500 text-white' : 'border-slate-300 dark:border-slate-600',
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
        </div>
      </div>

      {/* ---------- jobb oszlop: időtartam, összegzés, indítás ---------- */}
      <aside className={cn(card, 'space-y-4 lg:sticky lg:top-20')}>
        {!hideDuration && (
          <section>
            <h3 className={cn(heading, 'mb-2 flex items-center gap-1.5')}>
              <Clock className="w-3.5 h-3.5" /> Időtartam
            </h3>
            <div className="grid gap-1 rounded-2xl bg-slate-100 dark:bg-slate-800/70 p-1" style={{ gridTemplateColumns: `repeat(${def.durations.length}, minmax(0, 1fr))` }}>
              {def.durations.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => onChange({ ...value, durationSec: sec })}
                  aria-pressed={value.durationSec === sec}
                  className={cn(
                    'h-9 rounded-xl text-xs font-black transition-all',
                    value.durationSec === sec
                      ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700',
                  )}
                >
                  {durationLabel(sec)}
                </button>
              ))}
            </div>
          </section>
        )}

        <section className="rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 p-3">
          <span className={cn(heading, 'block mb-2')}>Kijelölve: {selected.size} típus</span>
          <div className="flex flex-wrap gap-1 max-h-40 overflow-y-auto">
            {order
              .filter((t) => selected.has(t.id))
              .map((t) => (
                <span
                  key={t.id}
                  className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 pl-2 pr-1 py-0.5 text-[11px] font-bold text-slate-600 dark:text-slate-300"
                >
                  <button type="button" onClick={() => setGrade(t.level)} className="text-left">
                    <span className="text-indigo-600 dark:text-indigo-400">{t.level}.</span> {t.title}
                  </button>
                  {selected.size > 1 && (
                    <button
                      type="button"
                      onClick={() => toggle(t.id)}
                      aria-label={`Eltávolítás: ${t.title}`}
                      className="rounded p-0.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </span>
              ))}
          </div>
        </section>

        {actions && <div className="flex flex-col-reverse gap-2 pt-1 [&_button]:w-full">{actions}</div>}
      </aside>
    </div>
  );
}
