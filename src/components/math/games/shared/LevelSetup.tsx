import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { durationLabel } from '../villamszamolas/SetupPanel';
import type { GameDef } from './types';

export interface LevelValue {
  level: number;
  durationSec: number;
}

/** Szint (évfolyam) és időtartam választása; alatta opcionális kiegészítő rész és gombok. */
export function LevelSetup({
  def,
  value,
  onChange,
  hideDuration,
  extra,
  actions,
}: {
  def: GameDef;
  value: LevelValue;
  onChange: (v: LevelValue) => void;
  hideDuration?: boolean;
  extra?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-5">
        <section>
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Szint</h3>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Szint">
            {def.levels.map((l) => (
              <button
                key={l}
                type="button"
                role="radio"
                aria-checked={value.level === l}
                onClick={() => onChange({ ...value, level: l })}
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
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Időtartam</h3>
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
