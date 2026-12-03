import { useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { toast } from 'sonner';
import { Bell, Copy, Loader2, Maximize2, Minimize2, Play, Power, RotateCcw, Shuffle, Square, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { getTeacherClasses, type TeacherClass } from '@/services/teacherClassService';
import {
  closeSession,
  createSession,
  dismissSessionInvites,
  finishRound,
  newRound,
  rankPlayers,
  removePlayer,
  sendInvites,
  setSessionStep,
  setTeams,
  startRound,
  subscribePlayers,
  subscribeSession,
  teamStandings,
  type SpeedMathPlayer,
  type SpeedMathSession,
} from '@/services/speedMathService';
import { randomSeed } from '../villamszamolas/engine/rng';
import { durationLabel } from '../villamszamolas/SetupPanel';
import { Leaderboard, Podium, TeamBoard } from '../villamszamolas/Standings';
import { TEAMS, teamOf } from '../villamszamolas/teams';
import { LevelSetup, type LevelValue } from './LevelSetup';
import { levelTypeId, parseLevel } from './gameMeta';
import type { GameDef } from './types';

const COUNTDOWN_SEC = 3;
const GRACE_SEC = 6;

/** Osztályjáték indítása (időre menő verseny, vagy a játék léptetett közös módja). */
export function GameHostView({ def, initial, initialClassId, onExit }: { def: GameDef; initial: LevelValue; initialClassId?: string | null; onExit: () => void }) {
  const { user, profile } = useAuth();
  const [setup, setSetup] = useState<LevelValue>(initial);
  const [paced, setPaced] = useState(false);
  const [classes, setClasses] = useState<TeacherClass[]>([]);
  const [classId, setClassId] = useState<string | null>(initialClassId ?? null);
  const [notify, setNotify] = useState(true);
  const [creating, setCreating] = useState(false);
  const [session, setSession] = useState<SpeedMathSession | null>(null);
  const [players, setPlayers] = useState<SpeedMathPlayer[]>([]);
  const [now, setNow] = useState(Date.now());
  const [fullscreen, setFullscreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const finishingRef = useRef(false);

  useEffect(() => {
    if (!user) return;
    getTeacherClasses(user.uid)
      .then((list) => {
        setClasses(list);
        if (!initialClassId && list.length === 1) setClassId(list[0].id);
      })
      .catch(() => setClasses([]));
  }, [user, initialClassId]);

  useEffect(() => {
    if (!session?.id) return;
    const u1 = subscribeSession(session.id, (s) => s && setSession(s));
    const u2 = subscribePlayers(session.id, setPlayers);
    return () => {
      u1();
      u2();
    };
  }, [session?.id]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const fn = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', fn);
    return () => document.removeEventListener('fullscreenchange', fn);
  }, []);

  const roundPlayers = useMemo(() => (session ? players.filter((p) => p.round === session.round) : players), [players, session]);
  const ranked = useMemo(() => rankPlayers(roundPlayers), [roundPlayers]);
  const teams = session?.teams ?? 0;
  const teamRows = useMemo(() => (teams >= 2 ? teamStandings(roundPlayers, teams) : []), [roundPlayers, teams]);
  const isPaced = session?.pace === 'teacher';

  // időre menő kör vége
  const endAt = session?.startedAtMs ? session.startedAtMs + (COUNTDOWN_SEC + session.durationSec) * 1000 : null;
  useEffect(() => {
    if (!session || isPaced || session.status !== 'running' || !endAt || finishingRef.current) return;
    const allDone = roundPlayers.length > 0 && roundPlayers.every((p) => p.finished);
    if (allDone || now > endAt + GRACE_SEC * 1000) {
      finishingRef.current = true;
      finishRound(session, players)
        .catch(() => toast.error('Nem sikerült lezárni a kört.'))
        .finally(() => {
          finishingRef.current = false;
        });
    }
  }, [now, session, endAt, roundPlayers, players, isPaced]);

  const confettiRound = useRef(0);
  useEffect(() => {
    if (session?.status === 'finished' && confettiRound.current !== session.round && ranked.length > 0) {
      confettiRound.current = session.round;
      window.setTimeout(() => confetti({ particleCount: 160, spread: 90, origin: { y: 0.6 } }), 900);
    }
  }, [session?.status, session?.round, ranked.length]);

  // csapatverseny: az újonnan érkezők a legkisebb csapatba kerülnek
  const assigningRef = useRef(false);
  useEffect(() => {
    if (!session || teams < 2 || session.status !== 'lobby' || assigningRef.current) return;
    if (!roundPlayers.some((p) => p.team == null || p.team >= teams)) return;
    assigningRef.current = true;
    setTeams(session, roundPlayers, teams)
      .catch(() => undefined)
      .finally(() => {
        assigningRef.current = false;
      });
  }, [session, teams, roundPlayers]);

  const hostName = profile?.full_name?.trim() || profile?.username?.trim() || 'Tanár';
  const selectedClass = classes.find((c) => c.id === classId) ?? null;

  const handleCreate = async () => {
    if (!user) return;
    setCreating(true);
    try {
      const s = await createSession({
        kind: 'class',
        game: def.id,
        hostId: user.uid,
        hostName,
        classId: selectedClass?.id ?? null,
        className: selectedClass?.name ?? null,
        typeIds: [levelTypeId(def.id, setup.level)],
        durationSec: setup.durationSec,
        seed: randomSeed(),
        streakBonus: false,
        allowSkip: true,
        teams: 0,
        pace: paced && def.paced ? 'teacher' : undefined,
        steps: paced && def.paced ? def.paced.steps : undefined,
      });
      setSession(s);
      if (notify && selectedClass) {
        const n = await sendInvites(s, selectedClass.students.map((st) => st.userId));
        toast.success(`Értesítés elküldve ${n} diáknak.`);
      }
    } catch (e) {
      console.error(e);
      const denied = (e as { code?: string })?.code === 'permission-denied';
      toast.error(denied ? 'Nincs jogosultság a játék létrehozásához (jóváhagyott tanári fiók kell).' : 'Nem sikerült létrehozni a játékot.');
    } finally {
      setCreating(false);
    }
  };

  const handleNewRound = async () => {
    if (!session) return;
    try {
      await newRound(session, players, { typeIds: session.typeIds, durationSec: session.durationSec, seed: randomSeed() });
      if (isPaced) await setSessionStep(session.id, { step: 0, revealed: false });
    } catch {
      toast.error('Nem sikerült új kört indítani.');
    }
  };

  const handleClose = async () => {
    if (session) {
      await closeSession(session.id).catch(() => undefined);
      dismissSessionInvites(session.id, session.hostId).catch(() => undefined);
    }
    onExit();
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) await rootRef.current?.requestFullscreen();
      else await document.exitFullscreen();
    } catch {
      toast.error('A teljes képernyő nem támogatott ebben a böngészőben.');
    }
  };

  // ---------------- beállítás ----------------
  if (!session) {
    return (
      <LevelSetup
        def={def}
        value={setup}
        onChange={setSetup}
        hideDuration={paced}
        extra={
          <>
            {def.paced && (
              <section>
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Játékmód</h3>
                <div className="grid sm:grid-cols-2 gap-2">
                  {[
                    { on: false, title: 'Verseny időre', desc: 'Mindenki a saját tempójában játszik, élő rangsorral.' },
                    { on: true, title: def.paced.title, desc: def.paced.desc },
                  ].map((m) => (
                    <button
                      key={String(m.on)}
                      type="button"
                      aria-pressed={paced === m.on}
                      onClick={() => setPaced(m.on)}
                      className={cn(
                        'text-left rounded-2xl border-2 p-3',
                        paced === m.on ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30' : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300',
                      )}
                    >
                      <p className="font-black">{m.title}</p>
                      <p className="text-xs text-slate-500">{m.desc}</p>
                    </button>
                  ))}
                </div>
              </section>
            )}
            <section>
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> Osztály
              </h3>
              {classes.length === 0 ? (
                <p className="text-sm text-slate-500">Még nincs osztályod – a diákok így is csatlakozhatnak a kóddal.</p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {[{ id: null as string | null, name: 'Osztály nélkül' }, ...classes.map((c) => ({ id: c.id as string | null, name: c.name }))].map((c) => (
                    <button
                      key={c.id ?? '-'}
                      type="button"
                      onClick={() => setClassId(c.id)}
                      aria-pressed={classId === c.id}
                      className={cn(
                        'h-9 px-3 rounded-full border text-sm font-bold',
                        classId === c.id ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-200 dark:border-slate-700 hover:border-indigo-300',
                      )}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              )}
              {selectedClass && (
                <label className="mt-3 flex items-center gap-3 text-sm font-semibold cursor-pointer">
                  <Switch checked={notify} onCheckedChange={setNotify} />
                  <Bell className="w-4 h-4 text-amber-500 shrink-0" />
                  Értesítés a(z) {selectedClass.name} diákjainak
                </label>
              )}
            </section>
          </>
        }
        actions={
          <>
            <Button variant="ghost" onClick={onExit} className="h-11 rounded-xl font-bold">Mégse</Button>
            <Button onClick={handleCreate} disabled={creating} className="h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black">
              {creating ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Users className="w-4 h-4 mr-2" />}
              Várószoba megnyitása
            </Button>
          </>
        }
      />
    );
  }

  // ---------------- várószoba, játék, eredmény ----------------
  const joinUrl = `${window.location.origin}${def.path}?kod=${session.code}`;
  const phaseLeftMs = endAt ? endAt - now : 0;
  const inCountdown = session.status === 'running' && endAt !== null && phaseLeftMs > session.durationSec * 1000;
  const timeLeft = Math.max(0, Math.ceil(Math.min(phaseLeftMs, session.durationSec * 1000) / 1000));
  const level = parseLevel(session.typeIds, def.defaultLevel);

  return (
    <div ref={rootRef} className={cn('max-w-5xl mx-auto w-full space-y-5', fullscreen && 'max-w-none bg-slate-50 dark:bg-slate-950 p-6 overflow-auto')}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-slate-500 font-semibold">
          {session.className ? <b className="text-slate-800 dark:text-slate-100">{session.className}</b> : 'Osztály nélkül'} · {session.round}. kör ·{' '}
          {def.levelLabel(level)} · {isPaced ? `${session.steps ?? 10} feladat, te léptetsz` : durationLabel(session.durationSec)}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={toggleFullscreen} className="rounded-xl">
            {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span className="ml-1.5 hidden sm:inline">Kivetítés</span>
          </Button>
          <Button variant="ghost" size="sm" onClick={handleClose} className="rounded-xl text-rose-600 hover:bg-rose-50">
            <Power className="w-4 h-4 mr-1.5" /> Játék vége
          </Button>
        </div>
      </div>

      {session.status === 'lobby' && (
        <>
          <div className={cn('rounded-3xl bg-gradient-to-br text-white p-6 sm:p-8 text-center shadow-xl', def.tone)}>
            <p className="text-sm font-bold opacity-90">Csatlakozás: DiákZóna → Játékok → {def.title}, majd a kód:</p>
            <div className="mt-2 text-6xl sm:text-8xl font-black tracking-[0.15em] tabular-nums">
              {session.code.slice(0, 3)} {session.code.slice(3)}
            </div>
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(joinUrl).then(() => toast.success('Link másolva.'), () => undefined)}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold opacity-90 hover:underline break-all"
            >
              <Copy className="w-3.5 h-3.5 shrink-0" /> {joinUrl}
            </button>
          </div>

          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-black">Bent vannak: {roundPlayers.length}</h3>
              <span className="text-xs text-slate-400 flex items-center gap-1.5"><Loader2 className="w-3.5 h-3.5 animate-spin" /> várjuk a diákokat…</span>
            </div>
            {roundPlayers.length === 0 ? (
              <p className="text-center text-sm text-slate-400 py-8">Még senki sem csatlakozott.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {[...roundPlayers]
                  .sort((a, b) => a.joinedAtMs - b.joinedAtMs)
                  .map((p) => (
                    <span
                      key={p.id}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-xl border pl-3 pr-1 py-1.5 text-sm font-bold',
                        teams >= 2 && teamOf(p.team) ? teamOf(p.team)?.soft : 'bg-slate-100 dark:bg-slate-800 border-transparent',
                      )}
                    >
                      {teams >= 2 && teamOf(p.team) && <span className={cn('h-2.5 w-2.5 rounded-full', teamOf(p.team)?.dot)} />}
                      {p.name}
                      {p.guest && <span className="text-[10px] uppercase text-slate-400">vendég</span>}
                      <button type="button" onClick={() => removePlayer(session.id, p.id)} className="h-6 w-6 rounded-lg text-slate-400 hover:text-rose-600" title="Eltávolítás">
                        ×
                      </button>
                    </span>
                  ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-black">Csapatverseny</h3>
                <p className="text-xs text-slate-500">A csapatok fejenkénti átlaga dönt.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {[0, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setTeams(session, roundPlayers, n).catch(() => toast.error('Nem sikerült a csapatbeosztás.'))}
                    className={cn('h-10 px-3 rounded-xl border-2 text-sm font-black', teams === n ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-200 dark:border-slate-700')}
                  >
                    {n === 0 ? 'Egyéni' : `${n} csapat`}
                  </button>
                ))}
                {teams >= 2 && (
                  <Button variant="outline" size="sm" onClick={() => setTeams(session, roundPlayers, teams, true).catch(() => undefined)} className="h-10 rounded-xl font-bold">
                    <Shuffle className="w-4 h-4 mr-1.5" /> Keverés
                  </Button>
                )}
              </div>
            </div>
            {teams >= 2 && (
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {TEAMS.slice(0, teams).map((t, i) => {
                  const members = roundPlayers.filter((p) => p.team === i);
                  return (
                    <div key={t.name} className={cn('rounded-2xl border p-3', t.soft)}>
                      <div className="flex items-center gap-1.5 font-black">
                        <span className={cn('h-3 w-3 rounded-full', t.dot)} /> {t.name} ({members.length})
                      </div>
                      <div className="mt-1 text-xs font-semibold opacity-80 line-clamp-3">{members.map((m) => m.name).join(', ') || '–'}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex justify-center">
            <Button
              onClick={() => startRound(session.id).catch(() => toast.error('Nem sikerült elindítani.'))}
              disabled={roundPlayers.length === 0}
              className="h-12 px-10 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-base"
            >
              <Play className="w-5 h-5 mr-2" /> Indítás
            </Button>
          </div>
        </>
      )}

      {session.status === 'running' && isPaced && def.paced && (
        <def.paced.Host session={session} players={roundPlayers} onFinish={() => finishRound(session, players).catch(() => toast.error('Nem sikerült lezárni.'))} />
      )}

      {session.status === 'running' && !isPaced && (
        <>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-[11px] font-black uppercase text-slate-500">Hátralévő idő</div>
              <div className={cn('text-4xl font-black tabular-nums', inCountdown ? 'text-amber-500' : timeLeft <= 10 ? 'text-rose-600' : '')}>
                {inCountdown ? `${Math.ceil((phaseLeftMs - session.durationSec * 1000) / 1000)}…` : `${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, '0')}`}
              </div>
            </div>
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-[11px] font-black uppercase text-slate-500">Játékos</div>
              <div className="text-4xl font-black tabular-nums">{roundPlayers.length}</div>
            </div>
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-[11px] font-black uppercase text-slate-500">Végzett</div>
              <div className="text-4xl font-black tabular-nums">{roundPlayers.filter((p) => p.finished).length}</div>
            </div>
          </div>
          {teamRows.length > 0 && <TeamBoard rows={teamRows} />}
          <Leaderboard rows={ranked} showBars />
          <div className="flex justify-center">
            <Button variant="outline" onClick={() => finishRound(session, players)} className="rounded-xl font-bold">
              <Square className="w-4 h-4 mr-2" /> Kör lezárása most
            </Button>
          </div>
        </>
      )}

      {session.status === 'finished' && (
        <>
          <h2 className="text-center text-3xl sm:text-4xl font-black">🏆 Eredményhirdetés</h2>
          {teamRows.length > 0 && <TeamBoard rows={teamRows} final />}
          <Podium rows={ranked} />
          <Leaderboard rows={ranked} />
          <div className="flex justify-center">
            <Button onClick={handleNewRound} className="h-12 px-6 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black">
              <RotateCcw className="w-4 h-4 mr-2" /> Új kör (új feladatokkal)
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
