import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Bell, Check, Loader2, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useFriends } from '@/services/friendsService';
import { getTeacherClasses, type TeacherClass } from '@/services/teacherClassService';
import { sendInvites, type SpeedMathSession } from '@/services/speedMathService';

/**
 * Meghívás a bajnokságba: barátok egyenként, tanárnak egy egész osztály is.
 * A meghívottaknak felugrik a „Bajnokságra hívtak!” értesítés.
 */
export function TournamentInvite({ session, joinedUids }: { session: SpeedMathSession; joinedUids: Set<string> }) {
  const { user, profile, isAdmin } = useAuth();
  const isTeacher = profile?.role === 'teacher' || isAdmin;
  const friendsState = useFriends();
  const [classes, setClasses] = useState<TeacherClass[]>([]);
  const [sent, setSent] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !isTeacher) return;
    getTeacherClasses(user.uid).then(setClasses).catch(() => undefined);
  }, [user, isTeacher]);

  const invite = async (key: string, ids: string[], label: string) => {
    const fresh = ids.filter((id) => id !== user?.uid && !joinedUids.has(id) && !sent.has(id));
    if (fresh.length === 0) {
      toast.info('Mindenki meg van már hívva (vagy bent van).');
      return;
    }
    setBusy(key);
    try {
      await sendInvites(session, fresh);
      setSent((prev) => new Set([...prev, ...fresh]));
      toast.success(`Meghívó elküldve: ${label}`);
    } catch {
      toast.error('Nem sikerült elküldeni a meghívót.');
    } finally {
      setBusy(null);
    }
  };

  const friends = friendsState.friends;
  if (friends.length === 0 && classes.length === 0) {
    return (
      <p className="text-xs text-slate-500 text-center">
        Oszd meg a kódot, vagy jelölj barátokat a Profil oldalon – őket innen egy kattintással meghívhatod.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <h4 className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-slate-500">
        <Bell className="w-3.5 h-3.5 text-amber-500" /> Meghívás
      </h4>
      {classes.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {classes.map((c) => (
            <Button
              key={c.id}
              variant="outline"
              size="sm"
              disabled={busy !== null || (c.students?.length ?? 0) === 0}
              onClick={() => invite(`class:${c.id}`, (c.students ?? []).map((s) => s.userId), c.name)}
              className="rounded-xl font-bold"
            >
              {busy === `class:${c.id}` ? <Loader2 className="w-4 h-4 mr-1.5 animate-spin" /> : <UserPlus className="w-4 h-4 mr-1.5" />}
              {c.name} ({c.students?.length ?? 0} fő)
            </Button>
          ))}
        </div>
      )}
      {friends.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {friends.map((f) => {
            const inside = joinedUids.has(f.id);
            const done = sent.has(f.id);
            return (
              <button
                key={f.id}
                type="button"
                disabled={inside || done || busy !== null}
                onClick={() => invite(f.id, [f.id], f.full_name)}
                className={cn(
                  'h-9 px-3 rounded-xl border text-sm font-bold flex items-center gap-1.5 transition-colors',
                  inside
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : done
                      ? 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300'
                      : 'border-slate-200 dark:border-slate-700 hover:border-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30',
                )}
              >
                {inside || done ? <Check className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                {f.full_name}
                {inside ? ' · bent van' : done ? ' · meghívva' : ''}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
