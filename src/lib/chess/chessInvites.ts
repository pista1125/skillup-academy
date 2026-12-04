// Könnyű (chess.js nélküli) segédek a sakk-kihívások globális értesítőjéhez.
import { collection, doc, getDoc, onSnapshot, query, updateDoc, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';

/** Az elutasított kihívás `end_reason` értéke. */
export const CHESS_DECLINED = 'declined';

/** Ennél régebbi várakozó kihívás nem ugrik fel (a lobbiban továbbra is látszik). */
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

export interface ChessChallengeDoc {
  id: string;
  white_id: string | null;
  black_id: string | null;
  status: string;
  challenger_id?: string;
  time_limit?: number;
  created_at?: string;
}

export interface ChessChallenge {
  id: string;
  challengerId: string;
  challengerName: string;
  /** A kihívott (én) világossal játszom-e. */
  iAmWhite: boolean;
  timeLimit: number;
  createdAt: number;
}

/** Ki küldte a kihívást? Régi játszmáknál nincs `challenger_id` – ott a létrehozó volt a világos. */
export function challengerOf(m: Pick<ChessChallengeDoc, 'challenger_id' | 'white_id'>): string | null {
  return m.challenger_id ?? m.white_id ?? null;
}

/** Várakozó játszma, amelyet NEM én kezdeményeztem → nekem kell elfogadnom. */
export function isIncomingChallenge(m: ChessChallengeDoc, uid: string): boolean {
  return m.status === 'waiting' && (m.white_id === uid || m.black_id === uid) && challengerOf(m) !== uid;
}

const nameCache = new Map<string, string>();
async function profileName(uid: string): Promise<string> {
  const cached = nameCache.get(uid);
  if (cached) return cached;
  try {
    const snap = await getDoc(doc(db, 'profiles', uid));
    const d = snap.exists() ? snap.data() : null;
    const name = (d?.full_name as string) || (d?.username as string) || 'Diáktárs';
    nameCache.set(uid, name);
    return name;
  } catch {
    return 'Diáktárs';
  }
}

/** Élő figyelés: a nekem szóló, friss, még el nem fogadott sakk-kihívások (legújabb elöl). */
export function subscribeChessChallenges(uid: string, cb: (list: ChessChallenge[]) => void): () => void {
  const byField: Record<'white_id' | 'black_id', ChessChallengeDoc[]> = { white_id: [], black_id: [] };
  let alive = true;

  const emit = async () => {
    const now = Date.now();
    const docs = [...byField.white_id, ...byField.black_id].filter((m) => {
      if (!isIncomingChallenge(m, uid)) return false;
      const t = Date.parse(m.created_at ?? '');
      return Number.isFinite(t) && now - t < MAX_AGE_MS;
    });
    const list = await Promise.all(
      docs.map(async (m) => {
        const challengerId = challengerOf(m) as string;
        return {
          id: m.id,
          challengerId,
          challengerName: await profileName(challengerId),
          iAmWhite: m.white_id === uid,
          timeLimit: m.time_limit ?? 300,
          createdAt: Date.parse(m.created_at ?? '') || 0,
        } satisfies ChessChallenge;
      }),
    );
    if (alive) cb(list.sort((a, b) => b.createdAt - a.createdAt));
  };

  const unsubs = (['white_id', 'black_id'] as const).map((field) =>
    onSnapshot(
      query(collection(db, 'chess_matches'), where(field, '==', uid), where('status', '==', 'waiting')),
      (snap) => {
        byField[field] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ChessChallengeDoc, 'id'>) }));
        void emit();
      },
      () => undefined,
    ),
  );

  return () => {
    alive = false;
    unsubs.forEach((u) => u());
  };
}

/** A kihívás elutasítása: a játszma lezárul, a kihívó értesítést kap a táblánál. */
export async function declineChessChallenge(matchId: string): Promise<void> {
  await updateDoc(doc(db, 'chess_matches', matchId), {
    status: 'finished',
    winner_id: null,
    end_reason: CHESS_DECLINED,
    updated_at: new Date().toISOString(),
  });
}

export const chessChallengePath = (matchId: string) => `/jatekok/chess-game?sakk=${matchId}`;

export function formatChessTime(seconds: number): string {
  if (!seconds) return 'időkorlát nélkül';
  return seconds % 60 === 0 ? `${seconds / 60} perc` : `${seconds} mp`;
}
