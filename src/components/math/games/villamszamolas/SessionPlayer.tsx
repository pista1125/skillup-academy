import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { toast } from 'sonner';
import { Copy, Hourglass, Loader2, PartyPopper, Play, Power, RotateCcw, Swords } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import {
  closeSession,
  dismissSessionInvites,
  finishRound,
  newRound,
  rankPlayers,
  saveResult,
  startRound,
  subscribePlayers,
  subscribeSession,
  teamStandings,
  updatePlayer,
  type SpeedMathPlayer,
  type SpeedMathSession,
} from '@/services/speedMathService';
import { PlayRound } from './PlayRound';
import { ResultView } from './ResultView';
import { Leaderboard, Podium, TeamBoard } from './Standings';
import { durationLabel } from './SetupPanel';
import { teamOf } from './teams';
import { randomSeed } from './engine/rng';
import { useBadgeTracker } from './useBadgeTracker';
import type { Badge, PlayMode } from './engine/badges';
import type { RoundResult, RoundStats } from './engine/types';
import type { GameDef } from '../shared/types';
import { GAME_META, parseLevel, parseTopics } from '../shared/gameMeta';

const COUNTDOWN_SEC = 3;
const GRACE_SEC = 6;

interface SessionPlayerProps {
  session: SpeedMathSession;
  playerId: string;
  /** Ha a játékos a session gazdája is (párbaj): ő indít, zár le és kér visszavágót. */
  isHost?: boolean;
  onExit: () => void;
  /** Nem villámszámolás: a játék leírása (kör-komponens, léptetett mód). */
  game?: GameDef;
  /** A játék saját kitűző-nyilvántartása (alapból a villámszámolásé). */
  recordBadges?: (r: RoundResult, mode: PlayMode) => Badge[];
}

/**
 * Egy élő játék (osztályjáték vagy párbaj) a játékos szemszögéből: várakozás, játék,
 * saját eredmény + élő rangsor, dobogó. Párbajban a gazda vezérli a köröket.
 */
export function SessionPlayer({ session: initial, playerId, isHost = false, onExit, game, recordBadges }: SessionPlayerProps) {
  const { user, profile } = useAuth();
  const [session, setSession] = useState<SpeedMathSession>(initial);
  const [players, setPlayers] = useState<SpeedMathPlayer[]>([]);
  /** Az a kör, amelyet ez a kliens már lejátszott (vagy késés miatt kihagy). */
  const [doneRound, setDoneRound] = useState<number | null>(initial.status === 'lobby' ? null : initial.round);
  const [result, setResult] = useState<RoundResult | null>(null);
  const [newBadges, setNewBadges] = useState<Badge[]>([]);
  const [removed, setRemoved] = useState(false);
  const [missing, setMissing] = useState(false);
  const [now, setNow] = useState(Date.now());
  const villamBadges = useBadgeTracker();
  const record = recordBadges ?? villamBadges.record;
  const paced = !!game?.paced && session.pace === 'teacher';
  const isDuel = session.kind === 'duel';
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
    if (!isHost) return;
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [isHost]);

  const me = players.find((p) => p.id === playerId) ?? null;
  const seenMe = useRef(false);
  useEffect(() => {
    if (me) seenMe.current = true;
    else if (seenMe.current) setRemoved(true);
  }, [me]);

  // új kör → saját eredmény törlése
  const roundRef = useRef(initial.round);
  useEffect(() => {
    if (roundRef.current !== session.round) {
      setResult(null);
      setNewBadges([]);
    }
    roundRef.current = session.round;
  }, [session.round]);

  const roundPlayers = useMemo(() => players.filter((p) => p.round === session.round), [players, session.round]);
  const ranked = useMemo(() => rankPlayers(roundPlayers), [roundPlayers]);
  const teams = session.teams ?? 0;
  const teamRows = useMemo(() => (teams >= 2 ? teamStandings(roundPlayers, teams) : []), [roundPlayers, teams]);

  // ---- párbaj-gazda: kör lezárása, ha mindenki végzett vagy lejárt az idő ----
  const finishingRef = useRef(false);
  const endAt = session.startedAtMs ? session.startedAtMs + (COUNTDOWN_SEC + session.durationSec) * 1000 : null;
  useEffect(() => {
    if (!isHost || session.status !== 'running' || !endAt || finishingRef.current) return;
    const allDone = roundPlayers.length > 0 && roundPlayers.every((p) => p.finished);
    if (allDone || now > endAt + GRACE_SEC * 1000) {
      finishingRef.current = true;
      finishRound(session, players)
        .catch(() => undefined)
        .finally(() => {
          finishingRef.current = false;
        });
    }
  }, [isHost, now, session, endAt, roundPlayers, players]);

  // konfetti a győztesnek
  const confettiRound = useRef(0);
  useEffect(() => {
    if (session.status === 'finished' && confettiRound.current !== session.round && ranked[0]?.id === playerId && ranked[0].score > 0) {
      confettiRound.current = session.round;
      confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 } });
    }
  }, [session.status, session.round, ranked, playerId]);

  // ---- pontszám küldése (ritkítva) ----
  const lastSent = useRef(0);
  const pendingStats = useRef<RoundStats | null>(null);
  const flushTimer = useRef<number | null>(null);
  const sendProgress = useCallback(
    (stats: RoundStats) => {
      pendingStats.current = stats;
      const push = () => {
        const st = pendingStats.current;
        if (!st) return;
        pendingStats.current = null;
        lastSent.current = Date.now();
        updatePlayer(session.id, playerId, {
          score: st.score,
          answered: st.answered,
          correct: st.correct,
          avgMs: Math.round(st.avgMs),
        }).catch(() => undefined);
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

  const handleFinish = useCallback(
    (r: RoundResult) => {
      if (flushTimer.current !== null) window.clearTimeout(flushTimer.current);
      flushTimer.current = null;
      pendingStats.current = null;
      setResult(r);
      setDoneRound(session.round);
      const mode = isDuel ? 'duel' : 'live';
      setNewBadges(record(r, mode));
      updatePlayer(session.id, playerId, {
        score: r.score,
        answered: r.answered,
        correct: r.correct,
        avgMs: Math.round(r.avgMs),
        finished: true,
      }).catch(() => undefined);
      if (user) {
        saveResult({ userId: user.uid, userName: profileName, mode, sessionId: session.id, classId: session.classId, result: r, game: game?.id }).catch(() => undefined);
      }
    },
    [session.id, session.round, session.classId, isDuel, playerId, user, profileName, record, game?.id],
  );

  const rematch = async () => {
    try {
      await newRound(session, players, {
        typeIds: session.typeIds,
        durationSec: session.durationSec,
        seed: randomSeed(),
        streakBonus: session.streakBonus ?? false,
        allowSkip: session.allowSkip ?? true,
      });
    } catch {
      toast.error('Nem sikerült új kört indítani.');
    }
  };

  const close = async () => {
    await closeSession(session.id).catch(() => undefined);
    dismissSessionInvites(session.id, session.hostId).catch(() => undefined);
    onExit();
  };

  // ======================= Megjelenítés =======================

  if (missing || session.status === 'closed') {
    return (
      <Centered>
        <PartyPopper className="w-12 h-12 text-amber-500" />
        <h2 className="text-2xl font-black">{isDuel ? 'A párbaj véget ért' : 'A tanár befejezte a játékot'}</h2>
        <p className="text-slate-500">Köszönjük, hogy játszottál!</p>
        <Button onClick={onExit} className="rounded-xl font-bold mt-2">Vissza</Button>
      </Centered>
    );
  }

  if (removed) {
    return (
      <Centered>
        <h2 className="text-2xl font-black">Kikerültél a játékból</h2>
        <p className="text-slate-500">A játék gazdája eltávolított a játékosok közül.</p>
        <Button onClick={onExit} className="rounded-xl font-bold mt-2">Vissza</Button>
      </Centered>
    );
  }

  const myName = me?.name ?? profileName;
  const myTeam = teams >= 2 ? teamOf(me?.team) : null;
  const badge = (
    <span className="normal-case inline-flex items-center gap-1.5">
      {myTeam && <span className={cn('h-2.5 w-2.5 rounded-full', myTeam.dot)} />}
      {myName}
      {myTeam && <span className="opacity-70">· {myTeam.name} csapat</span>}
    </span>
  );

  // léptetett közös játék (a tanár vezérli)
  if (paced && game?.paced && session.status === 'running') {
    const Paced = game.paced.Player;
    return <Paced session={session} playerId={playerId} me={me} />;
  }
  if (paced && session.status === 'finished') {
    const myPlace = ranked.findIndex((p) => p.id === playerId) + 1;
    return (
      <div className="max-w-3xl mx-auto space-y-5">
        <h2 className="text-center text-3xl font-black">🏆 Végeredmény</h2>
        {teamRows.length > 0 && <TeamBoard rows={teamRows} final myTeam={me?.team ?? null} />}
        <Podium rows={ranked} />
        {myPlace > 0 && <p className="text-center font-black">Helyezésed: {myPlace}. / {ranked.length} · {me?.score ?? 0} pont</p>}
        <Leaderboard rows={ranked} highlightId={playerId} compact />
      </div>
    );
  }

  // játék
  if (session.status === 'running' && doneRound !== session.round && game) {
    const Round = game.Round;
    return (
      <Round
        key={`${session.id}-${session.round}`}
        seed={session.seed}
        level={parseLevel(session.typeIds, game.defaultLevel)}
        topics={parseTopics(session.typeIds)}
        durationSec={session.durationSec}
        onProgress={sendProgress}
        onFinish={handleFinish}
        badge={badge}
      />
    );
  }
  if (session.status === 'running' && doneRound !== session.round) {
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
        badge={badge}
      />
    );
  }

  const hostButtons = isHost && session.status === 'finished' && (
    <div className="flex flex-wrap justify-center gap-3">
      <Button onClick={rematch} className="h-12 px-6 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black">
        <RotateCcw className="w-4 h-4 mr-2" /> Visszavágó
      </Button>
      <Button variant="ghost" onClick={close} className="h-12 rounded-xl font-bold text-rose-600">
        <Power className="w-4 h-4 mr-2" /> Befejezés
      </Button>
    </div>
  );

  // saját eredmény + rangsor
  if (result && doneRound === session.round && session.status !== 'lobby') {
    const final = session.status === 'finished';
    const myPlace = ranked.findIndex((p) => p.id === playerId) + 1;
    // holtversenynél a rangsor dönt (pontosabb, majd gyorsabb)
    const duelTitle = final && isDuel ? (myPlace === 1 ? 'Megnyerted a párbajt! 🏆' : 'Most az ellenfeled nyert – visszavágó?') : undefined;
    return (
      <ResultView result={result} title={duelTitle ?? (final ? 'Végeredmény' : 'Lejárt az idő!')} newBadges={newBadges}>
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 p-4 space-y-4">
          {final ? (
            <>
              {teamRows.length > 0 && <TeamBoard rows={teamRows} final myTeam={me?.team ?? null} />}
              {!isDuel && <Podium rows={ranked} />}
              <p className="text-center font-black text-slate-700 dark:text-slate-200">
                Helyezésed: {myPlace}. / {ranked.length}
              </p>
            </>
          ) : (
            <>
              <p className="text-center text-sm font-semibold text-slate-500 flex items-center justify-center gap-2">
                <Hourglass className="w-4 h-4 animate-pulse" /> Várjuk a többieket…
              </p>
              {teamRows.length > 0 && <TeamBoard rows={teamRows} myTeam={me?.team ?? null} />}
            </>
          )}
          <Leaderboard rows={ranked} highlightId={playerId} compact />
          {final && !isHost && isDuel && <p className="text-center text-xs text-slate-500">Ha az ellenfeled visszavágót kér, automatikusan indul az új kör.</p>}
        </div>
        {hostButtons}
      </ResultView>
    );
  }

  // várakozás (várószoba vagy kimaradt kör)
  const late = session.status !== 'lobby';
  const joinUrl = `${window.location.origin}${GAME_META[game?.id ?? 'villam'].path}?kod=${session.code}`;
  return (
    <Centered>
      <div className="h-20 w-20 rounded-3xl bg-amber-100 dark:bg-amber-950/40 flex items-center justify-center">
        {isDuel ? <Swords className="w-10 h-10 text-amber-500" /> : <Hourglass className="w-10 h-10 text-amber-500 animate-pulse" />}
      </div>
      <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
        {isDuel ? 'Párbaj' : `Bent vagy, ${myName}!`}
      </h2>
      {myTeam && (
        <p className={cn('rounded-2xl border px-4 py-2 font-black', myTeam.soft)}>
          A(z) {myTeam.name} csapatban vagy
        </p>
      )}
      <p className="text-slate-500 max-w-sm">
        {late
          ? 'Ez a kör már elindult – a következő körbe automatikusan bekapcsolódsz.'
          : isHost
            ? 'Várjuk az ellenfeledet. Amint bent van, indíthatod a párbajt.'
            : isDuel
              ? 'Várj, amíg a kihívód elindítja a párbajt.'
              : 'Várj, amíg a tanár elindítja a játékot. Ne zárd be ezt az oldalt!'}
      </p>
      <div className="text-sm font-semibold text-slate-500">
        {game ? `${game.emoji} ${game.title} · ` : ''}
        {session.hostName} · {paced ? `${session.steps ?? 10} feladat` : durationLabel(session.durationSec)} · {roundPlayers.length} játékos bent van
      </div>

      {isHost && session.status === 'lobby' && (
        <div className="w-full max-w-md space-y-3 mt-2">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white p-4">
            <p className="text-xs font-bold opacity-90">Kóddal is be lehet lépni:</p>
            <p className="text-4xl font-black tracking-[0.15em] tabular-nums">{session.code.slice(0, 3)} {session.code.slice(3)}</p>
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(joinUrl).then(() => toast.success('Link másolva.'), () => undefined)}
              className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold opacity-90 hover:underline"
            >
              <Copy className="w-3.5 h-3.5" /> Link másolása
            </button>
          </div>
          <Leaderboard rows={roundPlayers} compact />
          <div className="flex justify-center gap-3">
            <Button variant="ghost" onClick={close} className="rounded-xl font-bold">Mégse</Button>
            <Button
              onClick={() => startRound(session.id).catch(() => toast.error('Nem sikerült elindítani.'))}
              disabled={roundPlayers.length < 2}
              className="h-12 px-8 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black"
            >
              {roundPlayers.length < 2 ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Play className="w-4 h-4 mr-2" />}
              {roundPlayers.length < 2 ? 'Várjuk az ellenfelet…' : 'Párbaj indítása'}
            </Button>
          </div>
        </div>
      )}
      {isHost && session.status === 'finished' && hostButtons}
    </Centered>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col items-center justify-center text-center gap-3 min-h-[50vh]">{children}</div>;
}
