import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Hourglass, KeyRound, Loader2, LogIn, PartyPopper, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import PinCodeInput from '@/components/math/games/chess/PinCodeInput';
import { useAuth } from '@/contexts/AuthContext';
import {
  findSessionByCode,
  getSession,
  joinSession,
  rankPlayers,
  saveResult,
  setInviteStatus,
  subscribePlayers,
  subscribeSession,
  updatePlayer,
  type SpeedMathPlayer,
  type SpeedMathSession,
} from '@/services/speedMathService';
import { PlayRound } from './PlayRound';
import { ResultView } from './ResultView';
import { Leaderboard, Podium } from './Standings';
import { durationLabel } from './SetupPanel';
import type { RoundResult, RoundStats } from './engine/types';

const GUEST_ID_KEY = 'villamszamolas_guest_id';
const GUEST_NAME_KEY = 'villamszamolas_guest_name';

function readStorage(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    /* privát mód */
  }
}

function guestId(): string {
  const saved = readStorage(GUEST_ID_KEY);
  if (saved && /^guest_[A-Za-z0-9]{12,40}$/.test(saved)) return saved;
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  let id = 'guest_';
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes.forEach((b) => (id += alphabet[b % alphabet.length]));
  writeStorage(GUEST_ID_KEY, id);
  return id;
}

interface JoinViewProps {
  initialCode?: string | null;
  initialSessionId?: string | null;
  inviteId?: string | null;
  onExit: () => void;
}

export function JoinView({ initialCode, initialSessionId, inviteId, onExit }: JoinViewProps) {
  const { user, profile, loading } = useAuth();
  const [code, setCode] = useState(initialCode ?? '');
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState<SpeedMathSession | null>(null);
  const [nickname, setNickname] = useState(() => readStorage(GUEST_NAME_KEY) ?? '');
  const [session, setSession] = useState<SpeedMathSession | null>(null);
  const [playerId, setPlayerId] = useState<string | null>(null);
  const [players, setPlayers] = useState<SpeedMathPlayer[]>([]);
  /** Az a kör, amelyet ez a kliens már lejátszott (vagy késés miatt kihagy). */
  const [doneRound, setDoneRound] = useState<number | null>(null);
  const [result, setResult] = useState<RoundResult | null>(null);
  const [removed, setRemoved] = useState(false);
  const [missing, setMissing] = useState(false);

  const profileName = profile?.full_name?.trim() || profile?.username?.trim() || user?.displayName || 'Diák';

  // ---- session keresése ----
  const lookup = useCallback(async (c: string) => {
    setBusy(true);
    try {
      const s = await findSessionByCode(c);
      if (!s) toast.error('Nincs ilyen kódú játék, vagy már véget ért.');
      setPending(s);
    } catch {
      toast.error('Nem sikerült megkeresni a játékot.');
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    if (initialSessionId) {
      getSession(initialSessionId).then((s) => {
        if (!s || s.status === 'closed') toast.error('Ez a játék már véget ért.');
        else setPending(s);
      });
    } else if (initialCode && /^\d{6}$/.test(initialCode)) {
      lookup(initialCode);
    }
  }, [initialSessionId, initialCode, lookup]);

  // ---- csatlakozás ----
  const join = useCallback(
    async (s: SpeedMathSession, name: string, uid: string | null) => {
      setBusy(true);
      const id = uid ?? guestId();
      try {
        await joinSession(s, { id, name, uid });
        // ha a kör már fut, ezt kihagyja és a következőbe kapcsolódik be (lásd joinSession)
        if (s.status !== 'lobby') setDoneRound(s.round);
        setPlayerId(id);
        setSession(s);
        if (inviteId && uid) setInviteStatus(inviteId, 'accepted').catch(() => undefined);
      } catch (e) {
        console.error(e);
        toast.error('Nem sikerült csatlakozni.');
      } finally {
        setBusy(false);
      }
    },
    [inviteId],
  );

  // bejelentkezett diák: azonnal csatlakozik (session-önként egyszer próbálkozunk)
  const autoJoinedFor = useRef<string | null>(null);
  useEffect(() => {
    if (!pending || !user || playerId || loading || autoJoinedFor.current === pending.id) return;
    autoJoinedFor.current = pending.id;
    join(pending, profileName, user.uid);
  }, [pending, user, playerId, loading, join, profileName]);

  // ---- élő adatok ----
  useEffect(() => {
    if (!session?.id) return;
    const u1 = subscribeSession(session.id, (s) => (s ? setSession(s) : setMissing(true)));
    const u2 = subscribePlayers(session.id, setPlayers);
    return () => {
      u1();
      u2();
    };
  }, [session?.id]);

  const me = players.find((p) => p.id === playerId) ?? null;
  const seenMe = useRef(false);
  useEffect(() => {
    if (me) seenMe.current = true;
    else if (seenMe.current && playerId) setRemoved(true);
  }, [me, playerId]);

  // új kör → eredmény törlése
  const roundRef = useRef<number | null>(null);
  useEffect(() => {
    if (!session) return;
    if (roundRef.current !== null && roundRef.current !== session.round) setResult(null);
    roundRef.current = session.round;
  }, [session]);

  // ---- pontszám küldése (ritkítva) ----
  const lastSent = useRef(0);
  const pendingStats = useRef<RoundStats | null>(null);
  const flushTimer = useRef<number | null>(null);
  const sendProgress = useCallback(
    (stats: RoundStats) => {
      if (!session || !playerId) return;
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
    [session, playerId],
  );

  const handleFinish = useCallback(
    (r: RoundResult) => {
      if (!session || !playerId) return;
      if (flushTimer.current !== null) window.clearTimeout(flushTimer.current);
      flushTimer.current = null;
      pendingStats.current = null;
      setResult(r);
      setDoneRound(session.round);
      updatePlayer(session.id, playerId, {
        score: r.score,
        answered: r.answered,
        correct: r.correct,
        avgMs: Math.round(r.avgMs),
        finished: true,
      }).catch(() => undefined);
      if (user) {
        saveResult({
          userId: user.uid,
          userName: profileName,
          mode: 'live',
          sessionId: session.id,
          classId: session.classId,
          result: r,
        }).catch(() => undefined);
      }
    },
    [session, playerId, user, profileName],
  );

  const ranked = useMemo(
    () => (session ? rankPlayers(players.filter((p) => p.round === session.round)) : []),
    [players, session],
  );

  // ======================= Megjelenítés =======================

  if (missing || session?.status === 'closed') {
    return (
      <Centered>
        <PartyPopper className="w-12 h-12 text-amber-500" />
        <h2 className="text-2xl font-black">A tanár befejezte a játékot</h2>
        <p className="text-slate-500">Köszönjük, hogy játszottál!</p>
        <Button onClick={onExit} className="rounded-xl font-bold mt-2">Vissza</Button>
      </Centered>
    );
  }

  if (removed) {
    return (
      <Centered>
        <h2 className="text-2xl font-black">Kikerültél a játékból</h2>
        <p className="text-slate-500">A tanár eltávolított a játékosok közül.</p>
        <Button onClick={onExit} className="rounded-xl font-bold mt-2">Vissza</Button>
      </Centered>
    );
  }

  // 1. kód beírása
  if (!pending && !session) {
    return (
      <div className="max-w-md mx-auto space-y-5 text-center">
        <KeyRound className="w-10 h-10 text-indigo-500 mx-auto" />
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Csatlakozás tanári játékhoz</h2>
        <p className="text-sm text-slate-500">Írd be a tanárod által kivetített 6 jegyű kódot.</p>
        <PinCodeInput
          value={code}
          onChange={setCode}
          onSubmit={(v) => v.length === 6 && lookup(v)}
          busy={busy}
          buttonLabel="Keresés"
          busyLabel="Keresés…"
          buttonIcon={<LogIn className="w-4 h-4" />}
          onClear={() => setCode('')}
        />
        <Button variant="ghost" onClick={onExit} className="rounded-xl font-bold">Vissza</Button>
      </div>
    );
  }

  // 2. vendég: becenév
  if (pending && !session && !user && !loading) {
    const valid = nickname.trim().length >= 2;
    return (
      <div className="max-w-md mx-auto space-y-5 text-center">
        <UserRound className="w-10 h-10 text-indigo-500 mx-auto" />
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Hogy hívnak?</h2>
        <p className="text-sm text-slate-500">
          Vendégként játszol – ez a név jelenik meg a ranglistán. Ha bejelentkezel, az eredményeid a profilodba is bekerülnek.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!valid) return;
            const name = nickname.trim().slice(0, 24);
            writeStorage(GUEST_NAME_KEY, name);
            join(pending, name, null);
          }}
          className="space-y-3"
        >
          <Input
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            maxLength={24}
            autoFocus
            placeholder="Becenév (pl. Kata)"
            className="h-12 text-center text-lg font-bold rounded-xl"
          />
          <Button type="submit" disabled={!valid || busy} className="w-full h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black">
            {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Belépés a játékba'}
          </Button>
        </form>
      </div>
    );
  }

  if (!session || !playerId) {
    return (
      <Centered>
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <p className="text-slate-500">Csatlakozás…</p>
      </Centered>
    );
  }

  const myName = me?.name ?? profileName;
  const badge = <span className="normal-case">{myName}</span>;

  // 3. játék
  if (session.status === 'running' && doneRound !== session.round) {
    return (
      <PlayRound
        key={`${session.id}-${session.round}`}
        typeIds={session.typeIds}
        seed={session.seed}
        durationSec={session.durationSec}
        onProgress={sendProgress}
        onFinish={handleFinish}
        badge={badge}
      />
    );
  }

  // 4. saját eredmény + osztályrangsor
  if (result && doneRound === session.round && session.status !== 'lobby') {
    const final = session.status === 'finished';
    return (
      <ResultView result={result} title={final ? 'Végeredmény' : 'Lejárt az idő!'}>
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40 p-4 space-y-3">
          {final ? (
            <>
              <Podium rows={ranked} />
              <p className="text-center font-black text-slate-700 dark:text-slate-200">
                Helyezésed: {ranked.findIndex((p) => p.id === playerId) + 1}. / {ranked.length}
              </p>
            </>
          ) : (
            <p className="text-center text-sm font-semibold text-slate-500 flex items-center justify-center gap-2">
              <Hourglass className="w-4 h-4 animate-pulse" /> Várjuk a többieket…
            </p>
          )}
          <Leaderboard rows={ranked} highlightId={playerId} compact />
        </div>
      </ResultView>
    );
  }

  // 5. várakozás (várószoba vagy kimaradt kör)
  const late = session.status !== 'lobby';
  return (
    <Centered>
      <div className="h-20 w-20 rounded-3xl bg-amber-100 dark:bg-amber-950/40 flex items-center justify-center">
        <Hourglass className="w-10 h-10 text-amber-500 animate-pulse" />
      </div>
      <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Bent vagy, {myName}!</h2>
      <p className="text-slate-500 max-w-sm">
        {late
          ? 'Ez a kör már elindult – a következő körbe automatikusan bekapcsolódsz.'
          : 'Várj, amíg a tanár elindítja a játékot. Ne zárd be ezt az oldalt!'}
      </p>
      <div className="text-sm font-semibold text-slate-500">
        {session.hostName} · {durationLabel(session.durationSec)} · {ranked.length} játékos bent van
      </div>
    </Centered>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col items-center justify-center text-center gap-3 min-h-[50vh]">{children}</div>;
}
