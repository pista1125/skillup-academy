import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Check, Inbox, Loader2, Swords, UserPlus, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useFriends } from '@/services/friendsService';
import { AddFriendByCode, MyCode } from '@/components/friends/FriendBits';
import { createSession, joinSession, sendInvites, type SpeedMathSession } from '@/services/speedMathService';
import { SessionPlayer } from '../villamszamolas/SessionPlayer';
import { randomSeed } from '../villamszamolas/engine/rng';
import type { Badge, PlayMode } from '../villamszamolas/engine/badges';
import type { RoundResult } from '../villamszamolas/engine/types';
import { LevelSetup, type LevelValue } from './LevelSetup';
import { activeTopics, setupTypeIds } from './gameMeta';
import type { GameDef } from './types';

/** Párbaj: barát (vagy kód) kiválasztása, szint, kihívás – ugyanazok a feladatok mindkettőnek. */
export function GameDuelView({
  def,
  initial,
  onExit,
  recordBadges,
}: {
  def: GameDef;
  initial: LevelValue;
  onExit: () => void;
  recordBadges: (r: RoundResult, mode: PlayMode) => Badge[];
}) {
  const { user, profile } = useAuth();
  const friendsState = useFriends();
  const [setup, setSetup] = useState<LevelValue>(initial);
  const [picked, setPicked] = useState<{ id: string; name: string } | null>(null);
  const [creating, setCreating] = useState(false);
  const [joined, setJoined] = useState<SpeedMathSession | null>(null);

  if (!user) {
    return (
      <div className="max-w-md mx-auto text-center space-y-3 py-10">
        <Swords className="w-10 h-10 text-amber-500 mx-auto" />
        <h2 className="text-2xl font-black">Párbaj</h2>
        <p className="text-slate-500">Párbajt bejelentkezve indíthatsz. Ha valaki kihívott, a kódjával vendégként is beléphetsz.</p>
        <Button variant="ghost" onClick={onExit} className="rounded-xl font-bold">Vissza</Button>
      </div>
    );
  }

  if (joined) return <SessionPlayer session={joined} playerId={user.uid} isHost onExit={onExit} game={def} recordBadges={recordBadges} />;

  const myName = profile?.full_name?.trim() || profile?.username?.trim() || 'Diák';
  const friends = friendsState.friends;

  const challenge = async () => {
    setCreating(true);
    try {
      const s = await createSession({
        kind: 'duel',
        game: def.id,
        hostId: user.uid,
        hostName: myName,
        classId: null,
        className: null,
        typeIds: setupTypeIds(def.id, setup.level, activeTopics(def, setup)),
        durationSec: setup.durationSec,
        seed: randomSeed(),
        streakBonus: false,
        allowSkip: true,
      });
      await joinSession(s, { id: user.uid, name: myName, uid: user.uid });
      if (picked) {
        await sendInvites(s, [picked.id]);
        toast.success(`Kihívás elküldve: ${picked.name}`);
      }
      setJoined(s);
    } catch (e) {
      console.error(e);
      toast.error('Nem sikerült létrehozni a párbajt.');
    } finally {
      setCreating(false);
    }
  };

  return (
    <LevelSetup
      def={def}
      value={setup}
      onChange={setSetup}
      actions={
        <>
          <Button variant="ghost" onClick={onExit} className="h-11 rounded-xl font-bold">Mégse</Button>
          <Button onClick={challenge} disabled={creating} className="h-12 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white font-black">
            {creating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Swords className="w-4 h-4 mr-2" />}
            {picked ? 'Kihívás küldése' : 'Párbaj létrehozása'}
          </Button>
        </>
      }
      extra={
        <section>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" /> Kit hívsz ki?
            </h3>
            <MyCode variant="pill" />
          </div>
          {friendsState.incoming.length > 0 && (
            <Link
              to="/profil?tab=friends"
              className="mb-3 inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 px-3 py-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-200 hover:underline"
            >
              <Inbox className="w-3.5 h-3.5" /> {friendsState.incoming.length} barátkérés vár rád – Barátaim
            </Link>
          )}
          {friendsState.loading ? (
            <p className="text-sm text-slate-400 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Barátok betöltése…</p>
          ) : friends.length === 0 ? (
            <p className="text-sm text-slate-500">Még nincs barátod a listán. Írd be egy társad kódját: kihívhatod, és barátnak is jelölheted.</p>
          ) : (
            <div className="flex flex-wrap gap-2 mb-3">
              {friends.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPicked(picked?.id === f.id ? null : { id: f.id, name: f.full_name })}
                  className={cn(
                    'h-10 px-3 rounded-xl border-2 text-sm font-bold inline-flex items-center gap-1.5',
                    picked?.id === f.id ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200' : 'border-slate-200 dark:border-slate-700',
                  )}
                >
                  {picked?.id === f.id && <Check className="w-4 h-4" />}
                  {f.full_name}
                </button>
              ))}
            </div>
          )}
          <div className="mt-2">
            <AddFriendByCode
              friends={friendsState}
              placeholder="Kód (6 számjegy)"
              extraAction={(p) => (
                <Button
                  size="sm"
                  onClick={() => setPicked({ id: p.id, name: p.full_name })}
                  disabled={picked?.id === p.id}
                  className="h-8 rounded-xl font-bold text-xs bg-amber-500 hover:bg-amber-600 text-white"
                >
                  <Swords className="w-3.5 h-3.5 mr-1" /> {picked?.id === p.id ? 'Kiválasztva' : 'Ellenfélnek'}
                </Button>
              )}
            />
          </div>
          {picked ? (
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 px-3 py-1.5 text-sm font-bold text-amber-800 dark:text-amber-200">
              <UserPlus className="w-4 h-4" /> Ellenfél: {picked.name} – értesítést kap a kihívásról
            </p>
          ) : (
            <p className="mt-2 text-xs text-slate-400">Ellenfél nélkül is létrehozhatod: a kapott kódot bárki beírhatja.</p>
          )}
        </section>
      }
    />
  );
}
