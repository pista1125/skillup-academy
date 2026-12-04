import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { getSession, gameOf, setInviteStatus, subscribeMyInvites, type SpeedMathInvite } from '@/services/speedMathService';
import { GAME_META } from './gameMeta';
import {
  chessChallengePath,
  declineChessChallenge,
  subscribeChessChallenges,
  type ChessChallenge,
} from '@/lib/chess/chessInvites';

/**
 * Élő játékmeghívók közös állapota (felugró kártya, lebegő jelvény, fejléc-menü, Profil oldal).
 * Egyetlen Firestore-figyelés; az összecsukott (X / „Később”) meghívók a listában maradnak,
 * csak nem ugranak fel újra – végleges elutasítás csak a `decline` hívással történik.
 */
interface GameInvitesState {
  /** Minden érvényes, függő meghívó (legújabb elöl). */
  invites: SpeedMathInvite[];
  /** A felugró kártyán mutatandó meghívó (nem összecsukott), ha van. */
  popupInvite: SpeedMathInvite | null;
  /** Összecsukott, de még érvényes meghívók (a lebegő jelvényhez). */
  minimizedInvites: SpeedMathInvite[];
  accept: (invite: SpeedMathInvite) => void;
  minimize: (invite: SpeedMathInvite) => void;
  /** Egy összecsukott meghívó visszahozása felugró kártyára. */
  restore: (invite: SpeedMathInvite) => void;
  decline: (invite: SpeedMathInvite) => void;
  /** Nekem szóló, még el nem fogadott sakk-kihívások (legújabb elöl). */
  chessInvites: ChessChallenge[];
  chessPopup: ChessChallenge | null;
  chessMinimized: ChessChallenge[];
  acceptChess: (c: ChessChallenge) => void;
  minimizeChess: (c: ChessChallenge) => void;
  restoreChess: (c: ChessChallenge) => void;
  declineChess: (c: ChessChallenge) => void;
}

const EMPTY: GameInvitesState = {
  invites: [],
  popupInvite: null,
  minimizedInvites: [],
  accept: () => undefined,
  minimize: () => undefined,
  restore: () => undefined,
  decline: () => undefined,
  chessInvites: [],
  chessPopup: null,
  chessMinimized: [],
  acceptChess: () => undefined,
  minimizeChess: () => undefined,
  restoreChess: () => undefined,
  declineChess: () => undefined,
};

/** Sakk-kihívások kulcsa a közös összecsukás-tárban. */
const chessKey = (c: ChessChallenge) => `chess:${c.id}`;

const GameInvitesContext = createContext<GameInvitesState>(EMPTY);

const STORAGE_KEY = 'gameInvites.minimized';

function readMinimized(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

function writeMinimized(ids: Set<string>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids].slice(-50)));
  } catch {
    /* privát mód stb. – nem baj */
  }
}

export function inviteGamePath(invite: SpeedMathInvite): string {
  return `${GAME_META[gameOf(invite)].path}?session=${invite.sessionId}&meghivo=${invite.id}`;
}

export function GameInvitesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [raw, setRaw] = useState<SpeedMathInvite[]>([]);
  const [gone, setGone] = useState<Set<string>>(new Set()); // helyben elfogadott/elutasított
  const [closedSessions, setClosedSessions] = useState<Set<string>>(new Set());
  const [checkedSessions, setCheckedSessions] = useState<Set<string>>(new Set());
  const [minimized, setMinimized] = useState<Set<string>>(readMinimized);

  useEffect(() => {
    if (!user) {
      setRaw([]);
      return;
    }
    return subscribeMyInvites(user.uid, setRaw);
  }, [user]);

  const [chessRaw, setChessRaw] = useState<ChessChallenge[]>([]);
  useEffect(() => {
    if (!user) {
      setChessRaw([]);
      return;
    }
    return subscribeChessChallenges(user.uid, setChessRaw);
  }, [user]);

  // a már lezárt játékok meghívóit nem mutatjuk (és lezárjuk)
  useEffect(() => {
    const toCheck = raw.filter((i) => !checkedSessions.has(i.sessionId));
    if (toCheck.length === 0) return;
    setCheckedSessions((prev) => {
      const next = new Set(prev);
      toCheck.forEach((i) => next.add(i.sessionId));
      return next;
    });
    for (const invite of toCheck) {
      getSession(invite.sessionId)
        .then((s) => {
          if (!s || s.status === 'closed') {
            setClosedSessions((prev) => new Set(prev).add(invite.sessionId));
            setInviteStatus(invite.id, 'dismissed').catch(() => undefined);
          }
        })
        .catch(() => undefined);
    }
  }, [raw, checkedSessions]);

  const invites = useMemo(
    () => raw.filter((i) => !gone.has(i.id) && !closedSessions.has(i.sessionId)),
    [raw, gone, closedSessions],
  );

  const setMin = useCallback((update: (s: Set<string>) => void) => {
    setMinimized((prev) => {
      const next = new Set(prev);
      update(next);
      writeMinimized(next);
      return next;
    });
  }, []);

  const accept = useCallback(
    (invite: SpeedMathInvite) => {
      setGone((prev) => new Set(prev).add(invite.id));
      setInviteStatus(invite.id, 'accepted').catch(() => undefined);
      navigate(inviteGamePath(invite));
    },
    [navigate],
  );

  const decline = useCallback((invite: SpeedMathInvite) => {
    setGone((prev) => new Set(prev).add(invite.id));
    setInviteStatus(invite.id, 'dismissed').catch(() => undefined);
  }, []);

  const minimize = useCallback((invite: SpeedMathInvite) => setMin((s) => s.add(invite.id)), [setMin]);
  const restore = useCallback(
    (invite: SpeedMathInvite) => setMin((s) => {
      s.delete(invite.id);
    }),
    [setMin],
  );

  const chessInvites = useMemo(() => chessRaw.filter((c) => !gone.has(chessKey(c))), [chessRaw, gone]);
  const acceptChess = useCallback(
    (c: ChessChallenge) => {
      setGone((prev) => new Set(prev).add(chessKey(c)));
      navigate(chessChallengePath(c.id));
    },
    [navigate],
  );
  const declineChess = useCallback((c: ChessChallenge) => {
    setGone((prev) => new Set(prev).add(chessKey(c)));
    declineChessChallenge(c.id).catch(() => undefined);
  }, []);
  const minimizeChess = useCallback((c: ChessChallenge) => setMin((s) => s.add(chessKey(c))), [setMin]);
  const restoreChess = useCallback(
    (c: ChessChallenge) => setMin((s) => {
      s.delete(chessKey(c));
    }),
    [setMin],
  );

  const value = useMemo<GameInvitesState>(
    () => ({
      invites,
      popupInvite: invites.find((i) => !minimized.has(i.id)) ?? null,
      minimizedInvites: invites.filter((i) => minimized.has(i.id)),
      accept,
      minimize,
      restore,
      decline,
      chessInvites,
      chessPopup: chessInvites.find((c) => !minimized.has(chessKey(c))) ?? null,
      chessMinimized: chessInvites.filter((c) => minimized.has(chessKey(c))),
      acceptChess,
      minimizeChess,
      restoreChess,
      declineChess,
    }),
    [invites, minimized, accept, minimize, restore, decline, chessInvites, acceptChess, minimizeChess, restoreChess, declineChess],
  );

  return <GameInvitesContext.Provider value={value}>{children}</GameInvitesContext.Provider>;
}

export function useGameInvites(): GameInvitesState {
  return useContext(GameInvitesContext);
}
