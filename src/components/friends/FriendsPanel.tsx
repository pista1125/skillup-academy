import { useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { Check, Hourglass, Inbox, Loader2, Trash2, UserPlus, Users, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  acceptFriendRequest,
  dropFriendRequest,
  removeFriend,
  useFriends,
  type FriendPerson,
} from '@/services/friendsService';
import { AddFriendByCode, FriendAvatar, MyCode } from './FriendBits';

function Row({ person, children }: { person: FriendPerson; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-700/70">
      <FriendAvatar person={person} />
      <div className="min-w-0 mr-auto">
        <p className="font-bold text-sm truncate">{person.full_name}</p>
        {person.user_code && <p className="text-[11px] text-slate-500 font-mono">#{person.user_code}{person.role === 'teacher' ? ' · tanár' : ''}</p>}
      </div>
      <div className="flex items-center gap-1 shrink-0">{children}</div>
    </div>
  );
}

function Section({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section className="space-y-2.5">
      <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
        {icon} {title}
      </h4>
      {children}
    </section>
  );
}

/** Teljes barátkezelő (Profil → Barátaim). */
export function FriendsPanel() {
  const friends = useFriends();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmRemove, setConfirmRemove] = useState<string | null>(null);

  const run = async (id: string, fn: () => Promise<void>, ok: string) => {
    setBusyId(id);
    try {
      await fn();
      toast.success(ok);
    } catch (e) {
      console.error(e);
      toast.error('Nem sikerült – próbáld újra!');
    } finally {
      setBusyId(null);
      setConfirmRemove(null);
    }
  };

  return (
    <div className="space-y-7">
      <MyCode />

      <Section icon={<UserPlus className="w-3.5 h-3.5" />} title="Barát jelölése kóddal">
        <AddFriendByCode friends={friends} />
        <p className="text-xs text-slate-500">A jelölt félnek el kell fogadnia a kérést, csak utána lesztek barátok.</p>
      </Section>

      {friends.incoming.length > 0 && (
        <Section icon={<Inbox className="w-3.5 h-3.5 text-amber-500" />} title={`Beérkező barátkérések (${friends.incoming.length})`}>
          <div className="space-y-2">
            {friends.incoming.map((r) => (
              <Row key={r.requestId} person={r}>
                <Button
                  size="sm"
                  disabled={busyId === r.requestId}
                  onClick={() => run(r.requestId, () => acceptFriendRequest(r.requestId), `${r.full_name} mostantól a barátod!`)}
                  className="h-8 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs"
                >
                  {busyId === r.requestId ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5 mr-1" />} Elfogadom
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  disabled={busyId === r.requestId}
                  onClick={() => run(r.requestId, () => dropFriendRequest(r.requestId), 'Kérés elutasítva.')}
                  className="h-8 w-8 rounded-xl text-slate-400 hover:text-rose-600"
                  title="Elutasítom"
                  aria-label="Elutasítom"
                >
                  <X className="w-4 h-4" />
                </Button>
              </Row>
            ))}
          </div>
        </Section>
      )}

      <Section icon={<Users className="w-3.5 h-3.5 text-indigo-500" />} title={`Barátaim (${friends.friends.length})`}>
        {friends.loading ? (
          <p className="text-sm text-slate-400 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Betöltés…</p>
        ) : friends.friends.length === 0 ? (
          <p className="text-sm text-slate-500 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 p-4 text-center">
            Még nincs barátod. Kérd el egy társad 6 jegyű kódját, és jelöld fent!
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-2">
            {friends.friends.map((f) => (
              <Row key={f.id} person={f}>
                {confirmRemove === f.id ? (
                  <>
                    <Button
                      size="sm"
                      variant="destructive"
                      disabled={busyId === f.id}
                      onClick={() => run(f.id, () => removeFriend(f.id), `${f.full_name} eltávolítva a barátaid közül.`)}
                      className="h-8 rounded-xl text-xs font-bold"
                    >
                      {busyId === f.id ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Törlöm'}
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setConfirmRemove(null)} className="h-8 rounded-xl text-xs">
                      Mégse
                    </Button>
                  </>
                ) : (
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setConfirmRemove(f.id)}
                    className="h-8 w-8 rounded-xl text-slate-400 hover:text-rose-600"
                    title="Barát törlése"
                    aria-label={`${f.full_name} törlése a barátok közül`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </Row>
            ))}
          </div>
        )}
        <p className="text-xs text-slate-500">A barátaidat a Sakkban, a Torpedóban és a Villámszámolás párbajban egy kattintással kihívhatod.</p>
      </Section>

      {friends.outgoing.length > 0 && (
        <Section icon={<Hourglass className="w-3.5 h-3.5" />} title={`Elküldött kérések (${friends.outgoing.length})`}>
          <div className="space-y-2">
            {friends.outgoing.map((r) => (
              <Row key={r.requestId} person={r}>
                <span className="text-[11px] text-slate-500 mr-1 hidden sm:inline">válaszra vár</span>
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={busyId === r.requestId}
                  onClick={() => run(r.requestId, () => dropFriendRequest(r.requestId), 'Kérés visszavonva.')}
                  className="h-8 rounded-xl text-xs font-bold text-slate-500 hover:text-rose-600"
                >
                  Visszavonom
                </Button>
              </Row>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}
