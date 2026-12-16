import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export type SectionGroup = 'exam' | 'practice';

export interface PrepSection<V extends string> {
  view: V;
  group: SectionGroup;
  icon: string;
  label: string;
  /** rövid felirat a 2 oszlopos csempére */
  short: string;
  tone: string;
  active: string;
}

const GROUPS: { id: SectionGroup; title: string }[] = [
  { id: 'exam', title: 'Vizsgasorok' },
  { id: 'practice', title: 'Gyakorló eszközök' },
];

/**
 * „Gyakorlás és vizsga” blokk a felkészítők (érettségi, felvételi) bal menüjében: csukható, csempés elrendezés.
 * Altéma megnyitásakor magától becsukódik, hogy a tananyag kerüljön előre (kézzel bármikor átállítható).
 */
export function PrepToolsMenu<V extends string>({
  sections,
  activeView,
  inSubtopic,
  showFull,
  onOpen,
}: {
  sections: PrepSection<V>[];
  activeView: string;
  /** altéma van-e megnyitva */
  inSubtopic: boolean;
  /** nyitott oldalsáv (különben csak ikonok) */
  showFull: boolean;
  onOpen: (view: V) => void;
}) {
  const [isOpen, setIsOpen] = useState(!inSubtopic);
  useEffect(() => setIsOpen(!inSubtopic), [inSubtopic]);
  const activeSection = sections.find((s) => s.view === activeView);

  if (!showFull)
    return (
      <div className="space-y-1.5">
        {sections.map((s) => (
          <button
            key={s.view}
            onClick={() => onOpen(s.view)}
            title={s.label}
            className={cn(
              'w-full text-left p-2.5 rounded-xl transition-all font-semibold text-xs flex items-center gap-2.5 border',
              activeView === s.view ? s.active : s.tone,
            )}
          >
            <span className="text-base">{s.icon}</span>
          </button>
        ))}
      </div>
    );

  return (
    <div className="space-y-1.5">
      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-expanded={isOpen}
        className="w-full flex items-center gap-2 px-2 pt-2 pb-1 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-200 border-t border-slate-800 transition-colors"
      >
        <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', !isOpen && '-rotate-90')} />
        <span className="flex-1 text-left">Gyakorlás és vizsga</span>
        {!isOpen && activeSection ? (
          <span className="normal-case tracking-normal font-bold text-[10px] text-slate-200 bg-slate-800 border border-slate-700 rounded-full px-2 py-0.5 truncate max-w-[9rem]">
            {activeSection.icon} {activeSection.short}
          </span>
        ) : (
          <span className="tracking-normal font-bold text-slate-500 tabular-nums">{sections.length}</span>
        )}
      </button>

      {isOpen &&
        GROUPS.map((g) => {
          const items = sections.filter((s) => s.group === g.id);
          if (items.length === 0) return null;
          return (
            <div key={g.id} className="space-y-1">
              <div className="px-2 text-[9px] font-bold uppercase tracking-wider text-slate-500">{g.title}</div>
              <div className="grid grid-cols-2 gap-1.5">
                {items.map((s) => (
                  <button
                    key={s.view}
                    onClick={() => onOpen(s.view)}
                    title={s.label}
                    className={cn(
                      'min-w-0 text-left px-2 py-1.5 rounded-lg transition-all font-semibold text-[11px] flex items-center gap-1.5 border',
                      activeView === s.view ? s.active : s.tone,
                    )}
                  >
                    <span className="text-sm shrink-0">{s.icon}</span>
                    <span className="truncate">{s.short}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
    </div>
  );
}
