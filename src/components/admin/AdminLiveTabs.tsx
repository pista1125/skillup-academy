import { useState, type ReactNode } from 'react';
import { GraduationCap, UserRound } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AdminLiveClassesPanel } from '@/components/admin/AdminLiveClassesPanel';
import { AdminTutoringBookingsPanel } from '@/components/admin/AdminTutoringBookingsPanel';

type Sub = 'graduation' | 'private';

/** Admin → Élő órák: alfülek az érettségi élő órákhoz és a magánórákhoz. */
export function AdminLiveTabs() {
  const [sub, setSub] = useState<Sub>(() => (new URLSearchParams(window.location.search).get('alful') === 'maganorak' ? 'private' : 'graduation'));

  const tab = (id: Sub, label: string, icon: ReactNode) => (
    <button
      onClick={() => setSub(id)}
      className={cn(
        'flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all',
        sub === id
          ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-sm border border-slate-200 dark:border-slate-700'
          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100',
      )}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="space-y-6">
      <div className="inline-flex gap-1 rounded-2xl bg-slate-100 dark:bg-slate-800 p-1">
        {tab('graduation', 'Érettségi élő órák', <GraduationCap className="w-4 h-4" />)}
        {tab('private', 'Magánórák', <UserRound className="w-4 h-4" />)}
      </div>
      {sub === 'graduation' ? <AdminLiveClassesPanel /> : <AdminTutoringBookingsPanel />}
    </div>
  );
}
