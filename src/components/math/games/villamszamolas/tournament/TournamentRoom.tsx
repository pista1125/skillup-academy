import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { CheckCircle2, Copy, Flag, Hourglass, Loader2, LogOut, Maximize2, Minimize2, PartyPopper, Play, Power, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import {
  closeSession,
  dismissSessionInvites,
  finishRound,
  rankPlayers,
  removePlayer,
  saveResult,
  setTeams,
  startCeremony,
  startKnockout,
  startNextKnockoutRound,
  startNextTournamentRound,
  startRound,
  subscribePlayers,
  subscribeSession,
  teamStandings,
  updatePlayer,
  type SpeedMathPlayer,
  type SpeedMathSession,
} from '@/services/speedMathService';
import { PlayRound } from '../PlayRound';
import { Leaderboard, TeamBoard } from '../Standings';
import { TeamPanel } from '../TeamPanel';
import { durationLabel } from '../SetupPanel';
import { teamOf } from '../teams';
import { randomSeed } from '../engine/rng';
import { useBadgeTracker } from '../useBadgeTracker';
import { bracketSize, knockoutActiveUids, knockoutRoundName, makeBracketSeeds } from '../engine/tournament';
import type { RoundResult, RoundStats } from '../engine/types';
import { GAME_META } from '../../shared/gameMeta';
import { KnockoutHint, PointsHint } from './TournamentTable';
import { BracketView } from './BracketView';
import { ResultsTables } from './ResultsTables';
import { tournamentResults } from './results';
import { TournamentCeremony } from './TournamentCeremony';
import { TournamentInvite } from './TournamentInvite';

const COUNTDOWN_SEC = 3;
const GRACE_SEC = 6;

interface Props {
  session: SpeedMathSession;
  /** A saját játékos-azonosító (uid); null, ha az indító nem játszik, csak vezeti a bajnokságot. */
  playerId: string | null;
  isHost: boolean;
  onExit: () => void;
}

/**
 * Villámszámolás-bajnokság egy résztvevő (vagy a vezető) szemszögéből:
 * váróterem → fordulók (közös feladatsor) → köztes tabella → eredményhirdetés.
 */
export function TournamentRoom({ session: initial, playerId, isHost, onExit }: Props) {
  const { user, profile } = useAuth();
  const [session, setSession] = useState<SpeedMathSession>(initial);
  const [players, setPlayers] = useState<SpeedMathPlayer[]>([]);
  /** Az a forduló, amelyet ez a kliens már lejátszott (vagy oldalfrissítés miatt kihagy). */
  const [doneRound, setDoneRound] = useState<number | null>(initial.status === 'lobby' ? null : initial.round);
  const [result, setResult] = useState<RoundResult | null>(null);
  const [missing, setMissing] = useState(false);
  const [removed, setRemoved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [fullscreen, setFullscreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tracker = useBadgeTracker();
  const profileName = profile?.full_name?.trim() || profile?.username?.trim() || 'Diák';

  useEffect(() => {
    const u1 = subscribeSession(initial.id, (s) => (s ? setSession(s) : setMissing(true)));
    const u2 = subscribePlayers(initial.id, setPlayers);
    return () => {
      u1();
      u2();
    };
  }, [initial.id]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onFs = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const me = playerId ? (players.find((p) => p.id === playerId) ?? null) : null;
  const seenMe = useRef(false);
  useEffect(() => {
    if (!playerId) return;
    if (me) seenMe.current = true;
    else if (seenMe.current) setRemoved(true);
  }, [me, playerId]);

  // új forduló → az előző saját eredmény törlése
  const roundRef = useRef(initial.round);
  useEffect(() => {
    if (roundRef.current !== session.round) setResult(null);
    roundRef.current = session.round;
  }, [session.round]);

  const knockout = session.format === 'knockout';
  const results = useMemo(() => tournamentResults(session), [session]);
  const totalRounds = results.totalRounds;
  const playedRounds = results.playedRounds;
  /** A forduló neve: „2. forduló” vagy ágrajzban „Elődöntő”. */
  const roundName = (r: number) => (knockout && session.bracket ? knockoutRoundName(r, totalRounds) : `${r}. forduló`);
  const teams = session.teams ?? 0;
  const roundPlayers = useMemo(() => players.filter((p) => p.round === session.round), [players, session.round]);
  const ranked = useMemo(() => rankPlayers(roundPlayers), [roundPlayers]);
  const liveTeamRows = useMemo(() => (teams >= 2 ? teamStandings(roundPlayers, teams) : []), [roundPlayers, teams]);
  const joinedUids = useMemo(() => new Set(players.map((p) => p.uid).filter((u): u is string => !!u)), [players]);

  // ---- vezető: az új érkezők csapatba sorolása (a váróteremben) ----
  const assigningRef = useRef(false);
  useEffect(() => {
    if (!isHost || teams < 2 || session.status !== 'lobby' || assigningRef.current) return;
    if (!roundPlayers.some((p) => p.team == null || p.team >= teams)) return;
    assigningRef.current = true;
    setTeams(session, roundPlayers, teams)
      .catch(() => undefined)
      .finally(() => {
        assigningRef.current = false;
      });
  }, [isHost, session, teams, roundPlayers]);

  // ---- vezető: a forduló lezárása, ha mindenki végzett vagy lejárt az idő ----
  const finishingRef = useRef(false);
  const endAt = session.startedAtMs ? session.startedAtMs + (COUNTDOWN_SEC + session.durationSec) * 1000 : null;
  const finishNow = useCallback(() => {
    if (finishingRef.current) return;
    finishingRef.current = true;
    finishRound(session, players)
      .catch(() => toast.error('Nem sikerült lezárni a fordulót.'))
      .finally(() => {
        finishingRef.current = false;
      });
  }, [session, players]);
  useEffect(() => {
    if (!isHost || session.status !== 'running' || !endAt) return;
    const allDone = roundPlayers.length > 0 && roundPlayers.every((p) => p.finished);
    if (allDone || now > endAt + GRACE_SEC * 1000) finishNow();
  }, [isHost, now, session.status, endAt, roundPlayers, finishNow]);

  // ---- saját pontszám küldése (ritkítva) ----
  const lastSent = useRef(0);
  const pendingStats = useRef<RoundStats | null>(null);
  const flushTimer = useRef<number | null>(null);
  const sendProgress = useCallback(
    (stats: RoundStats) => {
      if (!playerId) return;
      pendingStats.current = stats;
      const push = () => {
        const st = pendingStats.current;
        if (!st) return;
        pendingStats.current = null;
        lastSent.current = Date.now();
        updatePlayer(session.id, playerId, { score: st.score, answered: st.answered, correct: st.correct, avgMs: Math.round(st.avgMs) }).catch(() => undefined);
      };
      const wait = 800 - (Date.now() - lastSent.current);
      if (wait <= 0) push();
      else if (flushTimer.current === null) {
        flushTimer.current = window.setTimeout(() => {
          flushTimer.current = null;
          push();
        }, wait);
      }
    },
    [session.id, playerId],
  );

  const { record } = tracker;
  const handleFinish = useCallback(
    (r: RoundResult) => {
      if (!playerId) return;
      if (flushTimer.current !== null) window.clearTimeout(flushTimer.current);
      flushTimer.current = null;
      pendingStats.current = null;
      setResult(r);
      setDoneRound(session.round);
      record(r, 'live');
      updatePlayer(session.id, playerId, {
        score: r.score,
        answered: r.answered,
        correct: r.correct,
        avgMs: Math.round(r.avgMs),
        finished: true,
      }).catch(() => undefined);
      if (user) saveResult({ userId: user.uid, userName: profileName, mode: 'live', sessionId: session.id, classId: null, result: r }).catch(() => undefined);
    },
    [session.id, session.round, playerId, user, profileName, record],
  );

  // ---- vezérlés ----
  const run = async (fn: () => Promise<void>, error: string) => {
    setBusy(true);
    try {
      await fn();
    } catch {
      toast.error(error);
    } finally {
      setBusy(false);
    }
  };
  const startFirst = () => {
    if (!knockout) return run(() => startRound(session.id), 'Nem sikerült elindítani a fordulót.');
    // ágrajz: véletlen ülésrend a most bent lévőkből
    const seats = roundPlayers
      .filter((p) => p.uid)
      .map((p) => ({ uid: p.uid as string, name: p.name }))
      .sort(() => Math.random() - 0.5);
    const size = bracketSize(seats.length);
    return run(() => startKnockout(session, makeBracketSeeds(seats), Math.round(Math.log2(size))), 'Nem sikerült elindítani az ágrajzot.');
  };
  const startNext = () =>
    run(
      () =>
        knockout && results.knockout
          ? startNextKnockoutRound(session, players, knockoutActiveUids(results.knockout, session.round + 1), randomSeed())
          : startNextTournamentRound(session, players, randomSeed()),
      'Nem sikerült elindítani a következő fordulót.',
    );
  const ceremony = () => run(() => startCeremony(session.id), 'Nem sikerült elindítani az eredményhirdetést.');
  const closeTournament = async () => {
    await closeSession(session.id).catch(() => undefined);
    dismissSessionInvites(session.id, session.hostId).catch(() => undefined);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
    onExit();
  };
  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined);
    else rootRef.current?.requestFullscreen?.().catch(() => toast.error('A teljes képernyő nem indítható.'));
  };

  // ======================= Megjelenítés =======================

  if (missing || session.status === 'closed') {
    return (
      <Centered>
        <PartyPopper className="w-12 h-12 text-amber-500" />
        <h2 className="text-2xl font-black">A bajnokság véget ért</h2>
        <p className="text-slate-500">Köszönjük, hogy részt vettél!</p>
        <Button onClick={onExit} className="rounded-xl font-bold mt-2">Vissza</Button>
      </Centered>
    );
  }

  if (removed) {
    return (
      <Centered>
        <h2 className="text-2xl font-black">Kikerültél a bajnokságból</h2>
        <p className="text-slate-500">A bajnokság vezetője eltávolított a résztvevők közül.</p>
        <Button onClick={onExit} className="rounded-xl font-bold mt-2">Vissza</Button>
      </Centered>
    );
  }

  if (session.ceremony) {
    return (
      <div ref={rootRef} className={cn(fullscreen && 'bg-white dark:bg-slate-950 overflow-y-auto p-6')}>
        <TournamentCeremony
          session={session}
          results={results}
          myUid={playerId}
          isHost={isHost}
          recordTrophy={tracker.recordTrophy}
          onClose={closeTournament}
          onExit={onExit}
        />
      </div>
    );
  }

  const myTeam = teams >= 2 ? teamOf(me?.team) : null;
  const title = session.title ?? 'Bajnokság';

  // játék: a saját forduló
  if (session.status === 'running' && me && me.round === session.round && doneRound !== session.round) {
    return (
      <PlayRound
        key={`${session.id}-${session.round}`}
        typeIds={session.typeIds}
        seed={session.seed}
        durationSec={session.durationSec}
        streakBonus={session.streakBonus ?? false}
        allowSkip={session.allowSkip ?? true}
        onProgress={sendProgress}
        onFinish={handleFinish}
        badge={
          <span className="normal-case inline-flex items-center gap-1.5">
            🏆 {roundName(session.round)}
            {myTeam && <span className={cn('h-2.5 w-2.5 rounded-full', myTeam.dot)} />}
            <span className="opacity-80">· {me.name}</span>
          </span>
        }
      />
    );
  }

  const lobby = session.status === 'lobby' && session.round === 1;
  const running = session.status === 'running';
  const roundDone = session.status === 'finished';
  const lastDone = roundDone && session.round >= totalRounds;
  const remaining = running && endAt ? Math.max(0, Math.ceil((endAt - now) / 1000)) : null;
  const joinUrl = `${window.location.origin}${GAME_META.villam.path}?kod=${session.code}`;
  const statusText = lobby
    ? 'Váróterem'
    : running
      ? `${roundName(session.round)} folyik`
      : lastDone
        ? 'Minden forduló lement'
        : `${roundName(session.round)} vége`;
  const formatText = knockout ? (session.bracket ? `kieséses ágrajz (${totalRounds} forduló)` : 'kieséses ágrajz') : `${totalRounds} forduló`;
  // ágrajzban: kiestem-e már (a következő fordulóban már nem játszom)
  const nextActive = knockout && results.knockout ? knockoutActiveUids(results.knockout, session.round + 1) : null;
  const iAmOut = !!(knockout && roundDone && playerId && nextActive && !lastDone && !nextActive.includes(playerId));
  const liveScores = knockout && running ? { round: session.round, scores: new Map(roundPlayers.filter((p) => p.uid).map((p) => [p.uid as string, p.score])) } : null;

  return (
    <div ref={rootRef} className={cn('max-w-4xl mx-auto space-y-4', fullscreen && 'max-w-none bg-white dark:bg-slate-950 overflow-y-auto p-6 sm:p-10 space-y-6')}>
      {/* fejléc */}
      <div className={cn('relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-500/20', fullscreen ? 'p-6' : 'px-4 py-3')}>
        <Trophy aria-hidden className="absolute -right-3 -bottom-5 w-20 h-20 text-white/10 rotate-12" />
        <div className="relative flex flex-wrap items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-black uppercase tracking-wider opacity-80">Bajnokság · {session.hostName}</p>
            <h2 className={cn('font-black truncate leading-tight', fullscreen ? 'text-4xl' : 'text-lg sm:text-xl')}>🏆 {title}</h2>
            <p className={cn('font-semibold opacity-90', fullscreen ? 'text-lg' : 'text-xs')}>
              {statusText} · {formatText} · fordulónként {durationLabel(session.durationSec)} · {roundPlayers.length || players.length} versenyző
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-1" aria-label={`${playedRounds} / ${totalRounds} forduló lement`}>
              {Array.from({ length: knockout && !session.bracket ? 0 : totalRounds }, (_, i) => (
                <span
                  key={i}
                  className={cn(
                    'h-2 w-4 rounded-full',
                    i < playedRounds ? 'bg-white' : running && i === session.round - 1 ? 'bg-white/70 animate-pulse' : 'bg-white/25',
                  )}
                />
              ))}
            </div>
            {isHost && (
              <button type="button" onClick={toggleFullscreen} className="h-8 w-8 rounded-lg bg-white/15 hover:bg-white/25 flex items-center justify-center" title="Kivetítés (teljes képernyő)">
                {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* váróterem */}
      {lobby && (
        <>
          <div className="grid gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white px-4 py-3 text-center">
              <p className="text-xs font-bold opacity-90">Csatlakozás kóddal (bejelentkezve):</p>
              <p className={cn('font-black tracking-[0.12em] tabular-nums leading-tight', fullscreen ? 'text-7xl' : 'text-3xl sm:text-4xl')}>
                {session.code.slice(0, 3)} {session.code.slice(3)}
              </p>
              <button
                type="button"
                onClick={() => navigator.clipboard?.writeText(joinUrl).then(() => toast.success('Link másolva.'), () => undefined)}
                className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold opacity-90 hover:underline"
              >
                <Copy className="w-3.5 h-3.5" /> Link másolása
              </button>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
              <h3 className="text-sm font-black text-slate-800 dark:text-slate-100 mb-2">Bent vannak: {roundPlayers.length}</h3>
              {roundPlayers.length === 0 ? (
                <p className="text-center text-sm text-slate-400 py-6 flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" /> Várjuk a versenyzőket…
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto">
                  {roundPlayers
                    .slice()
                    .sort((a, b) => a.joinedAtMs - b.joinedAtMs)
                    .map((p) => (
                      <span
                        key={p.id}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-xl border pl-3 pr-1 py-1 text-sm font-bold animate-in zoom-in-75 fade-in',
                          teams >= 2 && teamOf(p.team) ? teamOf(p.team)?.soft : 'bg-slate-100 dark:bg-slate-800 border-transparent',
                          p.id === playerId && 'ring-2 ring-amber-400',
                        )}
                      >
                        {teams >= 2 && teamOf(p.team) && <span className={cn('h-2.5 w-2.5 rounded-full', teamOf(p.team)?.dot)} />}
                        {p.name}
                        {isHost && p.id !== playerId ? (
                          <button type="button" onClick={() => removePlayer(session.id, p.id).catch(() => undefined)} className="h-6 w-6 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50" title="Eltávolítás">
                            ×
                          </button>
                        ) : (
                          <span className="w-1" />
                        )}
                      </span>
                    ))}
                </div>
              )}
            </div>
          </div>

          {isHost && !knockout && <TeamPanel session={session} players={roundPlayers} />}
          {isHost && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
              <TournamentInvite session={session} joinedUids={joinedUids} />
            </div>
          )}
          {!isHost && myTeam && <p className={cn('mx-auto w-fit rounded-2xl border px-4 py-2 font-black', myTeam.soft)}>A(z) {myTeam.name} csapatban vagy</p>}
          {knockout ? <KnockoutHint /> : <PointsHint />}

          {isHost ? (
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="ghost" onClick={closeTournament} className="h-12 rounded-xl font-bold text-rose-600">
                Mégse
              </Button>
              <Button
                onClick={startFirst}
                disabled={busy || roundPlayers.length < 2}
                className="h-11 px-8 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black"
              >
                {busy ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Play className="w-5 h-5 mr-2" />}
                {roundPlayers.length < 2 ? 'Legalább 2 versenyző kell' : knockout ? 'Sorsolás és indulás' : '1. forduló indítása'}
              </Button>
            </div>
          ) : (
            <WaitNote>Várj, amíg {session.hostName} elindítja az 1. fordulót. Ne zárd be ezt az oldalt!</WaitNote>
          )}
        </>
      )}

      {/* folyó forduló */}
      {running && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-3 text-center">
            {remaining !== null && (
              <span className="rounded-xl bg-slate-900 text-white px-3 py-1.5 text-lg font-black tabular-nums">
                ⏱ {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}
              </span>
            )}
            <span className="text-sm font-bold text-slate-500">
              {roundPlayers.filter((p) => p.finished).length} / {roundPlayers.length} végzett
            </span>
          </div>
          {result && (
            <p className="text-center font-black text-emerald-600 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5" /> Kész vagy: {result.score} pont – várjuk a többieket…
            </p>
          )}
          {me && me.round !== session.round && (
            <WaitNote>{knockout ? 'Kiestél – nézőként követheted az ágrajzot.' : 'Ez a forduló nélküled zajlik – a következőbe bekapcsolódhatsz.'}</WaitNote>
          )}
          {knockout && results.knockout ? (
            <BracketView state={results.knockout} live={liveScores} highlightUid={playerId} />
          ) : (
            <>
              {liveTeamRows.length > 0 && <TeamBoard rows={liveTeamRows} myTeam={me?.team ?? null} />}
              <Leaderboard rows={ranked} highlightId={playerId} showBars />
            </>
          )}
          {isHost && (
            <div className="flex justify-center">
              <Button variant="outline" onClick={finishNow} className="rounded-xl font-bold">
                <Flag className="w-4 h-4 mr-2" /> Forduló lezárása most
              </Button>
            </div>
          )}
        </div>
      )}

      {/* forduló vége: eredmény + tabella */}
      {roundDone && (
        <div className="space-y-5">
          {result && (
            <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-3 text-center font-bold text-amber-900 dark:text-amber-200">
              Ebben a fordulóban: {result.score} pont · {ranked.findIndex((p) => p.id === playerId) + 1}. hely
            </div>
          )}
          <section className="space-y-2">
            {iAmOut && <p className="text-center text-sm font-bold text-slate-500">Ebben a fordulóban kiestél – szép küzdelem volt! Nézőként követheted tovább.</p>}
            {!knockout && (
              <>
                <h3 className="text-center text-sm font-black uppercase tracking-wider text-slate-500">{roundName(session.round)} eredménye</h3>
                <Leaderboard rows={ranked.slice(0, 10)} highlightId={playerId} compact />
              </>
            )}
          </section>
          <section className="space-y-2">
            <h3 className="text-center text-sm font-black uppercase tracking-wider text-slate-500">{knockout ? '🏆 Ágrajz' : '🏆 Bajnoki tabella'}</h3>
            <ResultsTables results={results} highlightUid={playerId} myTeam={me?.team ?? null} />
          </section>

          {isHost ? (
            <div className="flex flex-wrap justify-center gap-3">
              {lastDone ? (
                <Button onClick={ceremony} disabled={busy} className="h-12 px-8 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black shadow-md shadow-amber-500/30">
                  {busy ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Trophy className="w-5 h-5 mr-2" />} Eredményhirdetés
                </Button>
              ) : (
                <Button onClick={startNext} disabled={busy} className="h-12 px-8 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black">
                  {busy ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Play className="w-5 h-5 mr-2" />} {roundName(session.round + 1)} indítása
                </Button>
              )}
            </div>
          ) : (
            <WaitNote>
              {lastDone ? 'Mindjárt jön az eredményhirdetés! 🥁' : `Várjuk, hogy ${session.hostName} elindítsa a következőt: ${roundName(session.round + 1)}.`}
            </WaitNote>
          )}
        </div>
      )}

      {/* kilépés */}
      <div className="flex justify-center pt-2">
        {isHost ? (
          !lobby && (
            <Button
              variant="ghost"
              onClick={() => {
                if (window.confirm('Biztosan lezárod a bajnokságot eredményhirdetés nélkül?')) closeTournament();
              }}
              className="rounded-xl font-bold text-slate-400 hover:text-rose-600"
            >
              <Power className="w-4 h-4 mr-2" /> Bajnokság megszakítása
            </Button>
          )
        ) : (
          <Button variant="ghost" onClick={onExit} className="rounded-xl font-bold text-slate-400">
            <LogOut className="w-4 h-4 mr-2" /> Kilépés
          </Button>
        )}
      </div>
    </div>
  );
}

function WaitNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-center text-sm font-semibold text-slate-500 flex items-center justify-center gap-2">
      <Hourglass className="w-4 h-4 animate-pulse text-amber-500" /> {children}
    </p>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col items-center justify-center text-center gap-3 min-h-[50vh]">{children}</div>;
}
