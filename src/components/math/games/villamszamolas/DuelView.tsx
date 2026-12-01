import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Check, Loader2, Search, Swords, UserPlus, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { ChessService } from '@/lib/chess/ChessService';
import { createSession, joinSession, sendInvites, type SpeedMathSession } from '@/services/speedMathService';
import { SetupPanel, withRuleDefaults, type SetupValue } from './SetupPanel';
import { SessionPlayer } from './SessionPlayer';
import { gradeHint } from './HostView';
import { randomSeed } from './engine/rng';

interface Opponent {
  id: string;
  name: string;
}

interface DuelViewProps {
  initialSetup: SetupValue;
  onSetupChange: (v: SetupValue) => void;
  onExit: () => void;
}

/** 1 a 1 elleni párbaj: barát kiválasztása (vagy 6 jegyű diákkód), beállítás, kihívás. */
export function DuelView({ initialSetup, onSetupChange, onExit }: DuelViewProps) {
  const { user, profile } = useAuth();
  const [setup, setSetup] = useState<SetupValue>(initialSetup);
  const [friends, setFriends] = useState<Opponent[] | null>(null);
  const [picked, setPicked] = useState<Opponent | null>(null);
  const [code, setCode] = useState('');
  const [searching, setSearching] = useState(false);
  const [creating, setCreating] = useState(false);
  const [joined, setJoined] = useState<SpeedMathSession | null>(null);

  useEffect(() => {
    if (!user) return;
    ChessService.getFriends()
      .then((list: { id: string; full_name: string }[]) => setFriends(list.map((f) => ({ id: f.id, name: f.full_name }))))
      .catch(() => setFriends([]));
  }, [user]);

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

  if (joined) return <SessionPlayer session={joined} playerId={user.uid} isHost onExit={onExit} />;

  const myName = profile?.full_name?.trim() || profile?.username?.trim() || 'Diák';

  const searchCode = async () => {
    if (!/^\d{6}$/.test(code.trim())) {
      toast.error('A diákkód 6 számjegyből áll.');
      return;
    }
    setSearching(true);
    try {
      const p = await ChessService.searchByCode(code.trim());
      if (!p || p.id === user.uid) toast.error('Nincs ilyen kódú diák.');
      else setPicked({ id: p.id, name: p.full_name });
    } catch {
      toast.error('Nem sikerült a keresés.');
    } finally {
      setSearching(false);
    }
  };

  const challenge = async () => {
    if (setup.typeIds.length === 0) return;
    setCreating(true);
    try {
      const rules = withRuleDefaults(setup);
      const s = await createSession({
        kind: 'duel',
        hostId: user.uid,
        hostName: myName,
        classId: null,
        className: null,
        typeIds: setup.typeIds,
        durationSec: setup.durationSec,
        seed: randomSeed(),
        streakBonus: rules.streakBonus,
        allowSkip: rules.allowSkip,
      });
      await joinSession(s, { id: user.uid, name: myName, uid: user.uid });
      if (picked) {
        await sendInvites(s, [picked.id]);
        toast.success(`Kihívás elküldve: ${picked.name}`);
      }
      onSetupChange(setup);
      setJoined(s);
    } catch (e) {
      console.error(e);
      toast.error('Nem sikerült létrehozni a párbajt.');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-5">
        <section>
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5" /> Kit hívsz ki?
          </h3>
          {friends === null ? (
            <p className="text-sm text-slate-400 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Barátok betöltése…</p>
          ) : friends.length === 0 ? (
            <p className="text-sm text-slate-500">Még nincs barátod a listán (a Sakk Mesterben vehetsz fel barátot). Kód alapján is kihívhatsz valakit:</p>
          ) : (
            <div className="flex flex-wrap gap-2 mb-3">
              {friends.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPicked(picked?.id === f.id ? null : f)}
                  className={cn(
                    'h-10 px-3 rounded-xl border-2 text-sm font-bold inline-flex items-center gap-1.5',
                    picked?.id === f.id ? 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200' : 'border-slate-200 dark:border-slate-700',
                  )}
                >
                  {picked?.id === f.id && <Check className="w-4 h-4" />}
                  {f.name}
                </button>
              ))}
            </div>
          )}
          <div className="flex gap-2 max-w-sm mt-2">
            <Input
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              onKeyDown={(e) => e.key === 'Enter' && searchCode()}
              placeholder="Diákkód (6 számjegy)"
              inputMode="numeric"
              className="h-10 rounded-xl font-mono tracking-wider"
            />
            <Button variant="outline" onClick={searchCode} disabled={searching} className="h-10 rounded-xl">
              {searching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            </Button>
          </div>
          {picked && (
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 px-3 py-1.5 text-sm font-bold text-amber-800 dark:text-amber-200">
              <UserPlus className="w-4 h-4" /> Ellenfél: {picked.name} – értesítést kap a kihívásról
            </p>
          )}
          {!picked && friends !== null && (
            <p className="mt-2 text-xs text-slate-400">Ellenfél nélkül is létrehozhatod: a kapott kódot bárki beírhatja, akár bejelentkezés nélkül is.</p>
          )}
        </section>
        <SetupPanel value={setup} onChange={setSetup} initialGrade={gradeHint(setup.typeIds)} />
      </div>
      <div className="flex justify-center gap-3">
        <Button variant="ghost" onClick={onExit} className="h-12 rounded-xl font-bold">Mégse</Button>
        <Button
          onClick={challenge}
          disabled={creating || setup.typeIds.length === 0}
          className="h-12 px-8 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white font-black"
        >
          {creating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Swords className="w-4 h-4 mr-2" />}
          {picked ? 'Kihívás küldése' : 'Párbaj létrehozása'}
        </Button>
      </div>
    </div>
  );
}
