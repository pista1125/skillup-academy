import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { KeyRound, Loader2, LogIn, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import PinCodeInput from '@/components/math/games/chess/PinCodeInput';
import { useAuth } from '@/contexts/AuthContext';
import {
  findSessionByCode,
  gameOf,
  getPlayer,
  getSession,
  joinSession,
  setInviteStatus,
  type SpeedMathSession,
} from '@/services/speedMathService';
import { SessionPlayer } from './SessionPlayer';
import { TournamentRoom } from './tournament/TournamentRoom';
import { GAME_META } from '../shared/gameMeta';
import type { GameDef } from '../shared/types';
import type { Badge, PlayMode } from './engine/badges';
import type { RoundResult } from './engine/types';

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
  /** Melyik játék oldalán vagyunk (alapból villámszámolás); más játék kódjánál átirányít. */
  game?: GameDef;
  recordBadges?: (r: RoundResult, mode: PlayMode) => Badge[];
}

/** Csatlakozás tanári játékhoz vagy párbajhoz: kód / meghívó → (vendégnél becenév) → SessionPlayer. */
export function JoinView({ initialCode, initialSessionId, inviteId, onExit, game, recordBadges }: JoinViewProps) {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();
  const here = game?.id ?? 'villam';
  const [code, setCode] = useState(initialCode ?? '');
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState<SpeedMathSession | null>(null);
  const [nickname, setNickname] = useState(() => readStorage(GUEST_NAME_KEY) ?? '');
  /** playerId null: a bajnokság vezetője, aki nem játszik. */
  const [joined, setJoined] = useState<{ session: SpeedMathSession; playerId: string | null } | null>(null);

  const profileName = profile?.full_name?.trim() || profile?.username?.trim() || user?.displayName || 'Diák';

  const lookup = useCallback(async (c: string) => {
    setBusy(true);
    try {
      const s = await findSessionByCode(c);
      if (!s) toast.error('Nincs ilyen kódú játék, vagy már véget ért.');
      else if (gameOf(s) !== here) {
        // a kód egy másik játékhoz tartozik: átirányítás annak az oldalára
        navigate(`${GAME_META[gameOf(s)].path}?kod=${c}`);
        return;
      }
      setPending(s);
    } catch {
      toast.error('Nem sikerült megkeresni a játékot.');
    } finally {
      setBusy(false);
    }
  }, [here, navigate]);

  useEffect(() => {
    if (initialSessionId) {
      getSession(initialSessionId).then((s) => {
        if (!s || s.status === 'closed') toast.error('Ez a játék már véget ért.');
        else if (gameOf(s) !== here) navigate(`${GAME_META[gameOf(s)].path}?session=${s.id}${inviteId ? `&meghivo=${inviteId}` : ''}`);
        else setPending(s);
      });
    } else if (initialCode && /^\d{6}$/.test(initialCode)) {
      lookup(initialCode);
    }
  }, [initialSessionId, initialCode, lookup, here, navigate, inviteId]);

  const join = useCallback(
    async (s: SpeedMathSession, name: string, uid: string | null) => {
      setBusy(true);
      const id = uid ?? guestId();
      try {
        if (s.kind === 'tournament') {
          // a nem játszó vezető csak visszatér a bajnokságába
          if (uid && s.hostId === uid && !s.hostPlays) {
            setJoined({ session: s, playerId: null });
            return;
          }
          // elindult bajnoksághoz csak a már bent lévők térhetnek vissza
          const started = s.status !== 'lobby' || s.round > 1;
          const existing = await getPlayer(s.id, id);
          if (existing) {
            // visszatérés (pl. oldalfrissítés): az eddigi eredmény megmarad
            setJoined({ session: s, playerId: id });
            if (inviteId && uid) setInviteStatus(inviteId, 'accepted').catch(() => undefined);
            return;
          }
          if (started) {
            toast.error('Ez a bajnokság már elkezdődött – most nem lehet beszállni.');
            setPending(null);
            return;
          }
        }
        await joinSession(s, { id, name, uid });
        setJoined({ session: s, playerId: id });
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
    if (!pending || !user || joined || loading || autoJoinedFor.current === pending.id) return;
    autoJoinedFor.current = pending.id;
    join(pending, profileName, user.uid);
  }, [pending, user, joined, loading, join, profileName]);

  if (joined && joined.session.kind === 'tournament') {
    return (
      <TournamentRoom
        session={joined.session}
        playerId={joined.playerId}
        isHost={!!user && joined.session.hostId === user.uid}
        onExit={onExit}
      />
    );
  }

  if (joined && joined.playerId) {
    return (
      <SessionPlayer
        session={joined.session}
        playerId={joined.playerId}
        isHost={!!user && joined.session.kind === 'duel' && joined.session.hostId === user.uid}
        onExit={onExit}
        game={game}
        recordBadges={recordBadges}
      />
    );
  }

  // 1. kód beírása
  if (!pending) {
    return (
      <div className="max-w-md mx-auto space-y-5 text-center">
        <KeyRound className="w-10 h-10 text-indigo-500 mx-auto" />
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Csatlakozás kóddal</h2>
        <p className="text-sm text-slate-500">Írd be a tanárod (vagy a kihívód) 6 jegyű kódját.</p>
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

  // bajnoksághoz bejelentkezés kell
  if (!user && !loading && pending.kind === 'tournament') {
    return (
      <div className="max-w-md mx-auto space-y-4 text-center">
        <LogIn className="w-10 h-10 text-violet-500 mx-auto" />
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Jelentkezz be!</h2>
        <p className="text-sm text-slate-500">
          A(z) <b>{pending.title ?? 'bajnokság'}</b> bajnoksághoz csak bejelentkezve lehet csatlakozni – így kerül a neved a tabellára, és így kapod meg a kitűzőket. Jelentkezz be a jobb felső sarokban, és utána újra írd be a kódot.
        </p>
        <Button variant="ghost" onClick={onExit} className="rounded-xl font-bold">Vissza</Button>
      </div>
    );
  }

  // 2. vendég: becenév
  if (!user && !loading) {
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

  return (
    <div className="flex flex-col items-center justify-center text-center gap-3 min-h-[50vh]">
      <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
      <p className="text-slate-500">Csatlakozás…</p>
    </div>
  );
}
