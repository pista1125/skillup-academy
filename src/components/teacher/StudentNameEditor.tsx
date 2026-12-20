import { useState } from 'react';
import { Check, Loader2, Pencil, X } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { ClassStudent } from '@/services/teacherClassService';
import { cleanStudentName, publicStudentName, saveStudentName, STUDENT_NAME_MAX } from '@/services/studentNameService';

/** A diák neve a tanári névsorban, helyben szerkeszthető saját névvel (csak a tanár látja). */
export function StudentNameEditor({ student, className }: { student: ClassStudent; className?: string }) {
  const { user } = useAuth();
  const [draft, setDraft] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const profileName = publicStudentName(student);

  const save = async () => {
    if (!user || draft === null || saving) return;
    const next = cleanStudentName(draft);
    if (next === (student.customName ?? '')) return setDraft(null);
    setSaving(true);
    try {
      await saveStudentName(user.uid, student.userId, next);
      toast.success(next ? `Mostantól így látod: ${next}` : 'Újra a diák profilneve látszik.');
      setDraft(null);
    } catch (e) {
      console.error('A saját diáknév mentése nem sikerült:', e);
      toast.error('Nem sikerült menteni a nevet.');
    } finally {
      setSaving(false);
    }
  };

  if (draft !== null) {
    return (
      <div className="space-y-1">
        <div className="flex items-center gap-1">
          <Input
            autoFocus
            value={draft}
            maxLength={STUDENT_NAME_MAX}
            disabled={saving}
            placeholder={profileName}
            aria-label={`Saját név: ${profileName}`}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') void save();
              if (e.key === 'Escape') setDraft(null);
            }}
            className="h-8 min-w-0 px-2 text-xs font-bold rounded-lg bg-white dark:bg-slate-900"
          />
          <button type="button" onClick={() => void save()} disabled={saving} aria-label="Név mentése" className="p-1 rounded-md text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
          </button>
          <button type="button" onClick={() => setDraft(null)} disabled={saving} aria-label="Mégse" className="p-1 rounded-md text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[10px] text-slate-500 whitespace-normal">Csak te látod. Üresen hagyva a profilnév jelenik meg.</p>
      </div>
    );
  }

  return (
    <div className="min-w-0">
      <div className="flex items-center gap-1 min-w-0">
        <span className={cn('truncate', className)} title={student.name}>{student.name}</span>
        {student.userId && (
          <button
            type="button"
            onClick={() => setDraft(student.customName ?? '')}
            aria-label={`${student.name} saját nevének szerkesztése`}
            title="Saját név megadása (csak te látod)"
            className="p-1 rounded-md shrink-0 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/40"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
      {student.customName && (
        <div className="text-[10px] text-slate-400 truncate" title={profileName}>profilnév: {profileName}</div>
      )}
    </div>
  );
}
