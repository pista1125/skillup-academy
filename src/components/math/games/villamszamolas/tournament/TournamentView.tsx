import { useState } from 'react';
import { toast } from 'sonner';
import { History, Loader2, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { createSession, joinSession, type SpeedMathSession, type TournamentFormat } from '@/services/speedMathService';
import { SetupPanel, durationLabel, withRuleDefaults, type SetupValue } from '../SetupPanel';
import { gradeHint } from '../HostView';
import { randomSeed } from '../engine/rng';
import { TOURNAMENT_ROUND_OPTIONS } from '../engine/tournament';
import { TournamentRoom } from './TournamentRoom';
import { TournamentHistory } from './TournamentHistory';

interface Props {
  initialSetup: SetupValue;
  onSetupChange: (v: SetupValue) => void;
  onExit: () => void;
}

/** Bajnokság indítása: név, fordulók, feladatok → váróterem (kóddal bárki becsatlakozhat). */
export function TournamentView({ initialSetup, onSetupChange, onExit }: Props) {
  const { user, profile, isAdmin } = useAuth();
  const isTeacher = profile?.role === 'teacher' || isAdmin;
  const myName = profile?.full_name?.trim() || profile?.username?.trim() || 'Diák';
  const [setup, setSetup] = useState<SetupValue>(initialSetup);
  const [title, setTitle] = useState(`${myName.split(' ').slice(-1)[0]} bajnoksága`);
  const [rounds, setRounds] = useState<number>(3);
  const [format, setFormat] = useState<TournamentFormat>('points');
  const [hostPlays, setHostPlays] = useState(!isTeacher);
  const [creating, setCreating] = useState(false);
  const [created, setCreated] = useState<SpeedMathSession | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  if (!user) {
    return (
      <div className="max-w-md mx-auto text-center space-y-3 py-10">
        <Trophy className="w-10 h-10 text-amber-500 mx-auto" />
        <h2 className="text-2xl font-black">Bajnokság</h2>
        <p className="text-slate-500">Bajnokságot bejelentkezve indíthatsz, és csatlakozni is csak bejelentkezve lehet.</p>
        <Button variant="ghost" onClick={onExit} className="rounded-xl font-bold">Vissza</Button>
      </div>
    );
  }

  if (created) return <TournamentRoom session={created} playerId={created.hostPlays ? user.uid : null} isHost onExit={onExit} />;

  if (showHistory) {
    return (
      <div className="max-w-3xl mx-auto space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-900 dark:text-white">Korábbi bajnokságaim</h2>
          <Button variant="outline" size="sm" onClick={() => setShowHistory(false)} className="rounded-xl font-bold">
            <Trophy className="w-4 h-4 mr-1.5" /> Új bajnokság
          </Button>
        </div>
        <TournamentHistory />
      </div>
    );
  }

  const cleanTitle = title.trim().slice(0, 60);
  const create = async () => {
    if (setup.typeIds.length === 0 || cleanTitle.length < 2) return;
    setCreating(true);
    try {
      const rules = withRuleDefaults(setup);
      const s = await createSession({
        kind: 'tournament',
        hostId: user.uid,
        hostName: myName,
        classId: null,
        className: null,
        typeIds: setup.typeIds,
        durationSec: setup.durationSec,
        seed: randomSeed(),
        streakBonus: rules.streakBonus,
        allowSkip: rules.allowSkip,
        title: cleanTitle,
        totalRounds: format === 'points' ? rounds : undefined,
        format,
        hostPlays,
      });
      if (hostPlays) await joinSession(s, { id: user.uid, name: myName, uid: user.uid });
      onSetupChange(setup);
      setCreated(s);
    } catch (e) {
      console.error(e);
      toast.error('Nem sikerült létrehozni a bajnokságot.');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-3">
    <div className="flex justify-end">
      <Button variant="outline" size="sm" onClick={() => setShowHistory(true)} className="rounded-xl font-bold">
        <History className="w-4 h-4 mr-1.5" /> Korábbi bajnokságaim
      </Button>
    </div>
    <SetupPanel
      value={setup}
      onChange={setSetup}
      initialGrade={gradeHint(setup.typeIds)}
      extra={
        <div className="space-y-4">
          <div>
            <label htmlFor="tourney-title" className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
              A bajnokság neve
            </label>
            <Input
              id="tourney-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={60}
              placeholder="pl. 6.B tavaszi kupa"
              className="mt-1.5 h-11 rounded-xl font-bold"
            />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Forma</p>
            <div className="grid grid-cols-2 gap-2">
              {([
                ['points', '📊 Pontverseny', 'Mindenki minden fordulóban játszik, helyezési pontokat gyűjt.'],
                ['knockout', '🌳 Ágrajz', 'Ketten egymás ellen, a győztes jut tovább a döntőig.'],
              ] as const).map(([id, label, desc]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setFormat(id)}
                  className={cn(
                    'rounded-xl border-2 px-3 py-2 text-left',
                    format === id ? 'border-violet-500 bg-violet-50 dark:bg-violet-950/40' : 'border-slate-200 dark:border-slate-700 hover:border-violet-300',
                  )}
                >
                  <span className="block text-sm font-black text-slate-800 dark:text-slate-100">{label}</span>
                  <span className="block text-[11px] leading-snug text-slate-500">{desc}</span>
                </button>
              ))}
            </div>
          </div>
          {format === 'points' && (
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Fordulók száma</p>
            <div className="flex gap-2">
              {TOURNAMENT_ROUND_OPTIONS.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRounds(n)}
                  className={cn(
                    'h-11 min-w-[64px] px-3 rounded-xl border-2 text-sm font-black',
                    rounds === n ? 'border-violet-500 bg-violet-500 text-white' : 'border-slate-200 dark:border-slate-700 hover:border-violet-300',
                  )}
                >
                  {n} forduló
                </button>
              ))}
            </div>
          </div>
          )}
          <label className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 px-3 py-2.5 cursor-pointer">
            <span>
              <span className="block font-bold text-slate-800 dark:text-slate-100">Én is játszom</span>
              <span className="block text-xs text-slate-500">Kikapcsolva csak vezeted (pl. kivetítőn mutatod a tabellát).</span>
            </span>
            <Switch checked={hostPlays} onCheckedChange={setHostPlays} />
          </label>
          <p className="text-xs text-slate-500">
            {format === 'points'
              ? 'Csapatbajnokságot a váróteremben állíthatsz be – ott a csapatokat kézzel is összeállíthatod.'
              : 'Az ágrajzot indításkor sorsoljuk a bent lévőkből; ha nem 2 hatványa a létszám, néhányan erőnyerőként jutnak tovább.'}
          </p>
        </div>
      }
      actions={
        <div className="space-y-2">
          <Button
            onClick={create}
            disabled={creating || setup.typeIds.length === 0 || cleanTitle.length < 2}
            className="w-full h-14 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white text-lg font-black shadow-lg shadow-violet-500/30"
          >
            {creating ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Trophy className="w-5 h-5 mr-2" />}
            Bajnokság létrehozása
          </Button>
          <p className="text-center text-xs text-slate-500">
            {format === 'points' ? `${rounds} × ${durationLabel(setup.durationSec)}` : `ágrajz · fordulónként ${durationLabel(setup.durationSec)}`} · mindenki ugyanazokat a feladatokat kapja
          </p>
          <Button variant="ghost" onClick={onExit} className="w-full rounded-xl font-bold">Mégse</Button>
        </div>
      }
    />
    </div>
  );
}
