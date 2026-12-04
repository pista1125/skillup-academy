/**
 * Villámszámolás – Firestore-adatréteg.
 *
 * Gyűjtemények:
 *  - speedmath_sessions/{id}               tanári (élő) játék: beállítások, kód, állapot, körök eredménye
 *  - speedmath_sessions/{id}/players/{pid} játékosok élő pontszáma (pid = uid, vendégnél „guest_…”)
 *  - speedmath_invites/{id}                meghívó egy diáknak (a fejléc melletti értesítéshez)
 *  - speedmath_results/{id}                egy bejelentkezett diák egy lejátszott köre (egyéni vagy élő)
 *
 * Ugyanezeket a gyűjteményeket használja a Számkirakó, a Számegyenes-futam és a Kincsvadászat is:
 * a `game` mező különbözteti meg őket (hiányzó mező = villámszámolás). Ezeknél a játékoknál a
 * `typeIds` egyetlen szint-azonosítót tartalmaz, pl. „kirako-g5”.
 */
import { db } from '@/lib/firebase';
import {
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import type { RoundResult } from '@/components/math/games/villamszamolas/engine/types';
import { emitResultSaved } from '@/lib/resultEvents';

export type SessionStatus = 'lobby' | 'running' | 'finished' | 'closed';
/** Tanári osztályjáték, diákok közti párbaj vagy bárki által indítható bajnokság. */
export type SessionKind = 'class' | 'duel' | 'tournament';
/** Bajnokság: fordulós pontverseny vagy kieséses ágrajz (1 a 1 ellen). */
export type TournamentFormat = 'points' | 'knockout';
/** Melyik játék (hiányzó mező = villámszámolás). */
export type GameId = 'villam' | 'kirako' | 'szamegyenes' | 'kincs';
export const gameOf = (x: { game?: GameId | null }): GameId => x.game ?? 'villam';

export interface StandingRow {
  name: string;
  uid: string | null;
  score: number;
  answered: number;
  correct: number;
  avgMs: number;
  team?: number | null;
}

export interface TeamStanding {
  team: number;
  total: number;
  /** Átlagpont fejenként – ez dönt, így a létszámkülönbség nem számít. */
  avg: number;
  members: number;
}

export interface RoundSummary {
  round: number;
  endedAtMs: number;
  typeIds: string[];
  durationSec: number;
  standings: StandingRow[];
  teamStandings?: TeamStanding[];
}

export interface SpeedMathSession {
  id: string;
  kind?: SessionKind;
  hostId: string;
  hostName: string;
  classId: string | null;
  className: string | null;
  code: string;
  typeIds: string[];
  durationSec: number;
  seed: number;
  round: number;
  status: SessionStatus;
  startedAtMs: number | null;
  createdAtMs: number;
  rounds?: RoundSummary[];
  /** Csapatok száma (0 = egyéni verseny). */
  teams?: number;
  streakBonus?: boolean;
  allowSkip?: boolean;
  game?: GameId;
  /** Tanár által léptetett közös játék (Számegyenes – közös tippelés). */
  pace?: 'teacher';
  /** Léptetett játékban az aktuális feladat sorszáma (0-tól). */
  step?: number;
  /** Léptetett játékban fel van-e már fedve a helyes válasz. */
  revealed?: boolean;
  /** Léptetett játék feladatainak száma. */
  steps?: number;
  /** Bajnokság: név, fordulók száma, játszik-e az indító, folyik-e az eredményhirdetés. */
  title?: string;
  totalRounds?: number;
  hostPlays?: boolean;
  ceremony?: boolean;
  /** Bajnokság formája: pontverseny (alap) vagy kieséses ágrajz. */
  format?: TournamentFormat;
  /** Ágrajz: a kezdő ülésrend (null = erőnyerés). */
  bracket?: ({ uid: string; name: string } | null)[];
}

export interface SpeedMathPlayer {
  id: string;
  name: string;
  uid: string | null;
  guest: boolean;
  score: number;
  answered: number;
  correct: number;
  avgMs: number;
  finished: boolean;
  round: number;
  joinedAtMs: number;
  updatedAtMs: number;
  /** Csapat sorszáma (0-tól), ha csapatverseny van. */
  team?: number | null;
  game?: GameId;
  /** Léptetett játékban: az utolsó tipp (0–1 közötti hely a szakaszon) és hogy melyik feladatra. */
  tip?: number;
  tipStep?: number;
}

export interface SpeedMathInvite {
  id: string;
  sessionId: string;
  kind?: SessionKind;
  profile_id: string;
  hostId: string;
  hostName: string;
  className: string | null;
  code: string;
  status: 'pending' | 'accepted' | 'dismissed';
  createdAtMs: number;
  game?: GameId;
  /** Bajnokság neve (csak bajnoki meghívónál). */
  title?: string;
}

export type ResultMode = 'solo' | 'live' | 'duel' | 'daily' | 'adaptive';

export interface DailyEntry {
  id: string;
  name: string;
  score: number;
  answered: number;
  correct: number;
  avgMs: number;
  createdAtMs: number;
}

/** Tömörített válasz a statisztikához: típus, kulcs (szorzótábla-hőtérkép), helyes-e, idő. */
export interface StoredItem {
  t: string;
  k?: string;
  ok: boolean;
  ms: number;
}

export interface SpeedMathResultDoc {
  id: string;
  userId: string;
  userName: string;
  mode: ResultMode;
  sessionId: string | null;
  classId: string | null;
  typeIds: string[];
  durationSec: number;
  score: number;
  answered: number;
  correct: number;
  avgMs: number;
  createdAtMs: number;
  maxLevel?: number;
  items: StoredItem[];
  /** Legfeljebb 20 rontott kérdés szövegesen (kérdés, adott, helyes). */
  wrong: { p: string; g: string; c: string }[];
  game?: GameId;
}

const SESSIONS = 'speedmath_sessions';
const INVITES = 'speedmath_invites';
const RESULTS = 'speedmath_results';
const DAILY = 'speedmath_daily';

/** Ennél régebbi tanári játékhoz kóddal már nem lehet csatlakozni. */
export const SESSION_MAX_AGE_MS = 6 * 60 * 60 * 1000;
/** Ennél régebbi meghívót nem mutatunk. */
export const INVITE_MAX_AGE_MS = 3 * 60 * 60 * 1000;

const randomCode = () => String(Math.floor(100000 + Math.random() * 900000));

// ---------------------------------------------------------------------------
// Sorrend
// ---------------------------------------------------------------------------

/** Rangsor: több pont → pontosabb → gyorsabb átlagos válaszidő. */
export function rankPlayers<T extends { score: number; answered: number; correct: number; avgMs: number }>(rows: T[]): T[] {
  const acc = (r: T) => (r.answered ? r.correct / r.answered : 0);
  return [...rows].sort(
    (a, b) => b.score - a.score || acc(b) - acc(a) || (a.avgMs || Infinity) - (b.avgMs || Infinity),
  );
}

/** Csapatrangsor: a fejenkénti átlag dönt (különböző létszámnál is igazságos), utána az összpontszám. */
export function teamStandings(players: { team?: number | null; score: number }[], teams: number): TeamStanding[] {
  const rows: TeamStanding[] = Array.from({ length: teams }, (_, team) => ({ team, total: 0, avg: 0, members: 0 }));
  for (const p of players) {
    if (p.team == null || p.team < 0 || p.team >= teams) continue;
    rows[p.team].total += p.score;
    rows[p.team].members += 1;
  }
  for (const r of rows) r.avg = r.members ? Math.round((r.total / r.members) * 10) / 10 : 0;
  return rows.sort((a, b) => b.avg - a.avg || b.total - a.total);
}

/**
 * Kiegyensúlyozott csapatbeosztás: a már beosztottak maradnak, az újak (vagy a megszűnt
 * csapatban lévők) mindig a legkisebb csapatba kerülnek. `shuffle` esetén mindenkit újraoszt.
 */
export function balanceTeams<T extends { id: string; team?: number | null; joinedAtMs: number }>(
  players: T[],
  teams: number,
  shuffle = false,
): Map<string, number | null> {
  const out = new Map<string, number | null>();
  if (teams < 2) {
    for (const p of players) if (p.team != null) out.set(p.id, null);
    return out;
  }
  const sizes = Array(teams).fill(0) as number[];
  const keep = shuffle ? [] : players.filter((p) => p.team != null && p.team >= 0 && p.team < teams);
  keep.forEach((p) => sizes[p.team as number]++);
  const rest = players.filter((p) => !keep.includes(p));
  const order = shuffle ? [...rest].sort(() => Math.random() - 0.5) : [...rest].sort((a, b) => a.joinedAtMs - b.joinedAtMs);
  for (const p of order) {
    const t = sizes.indexOf(Math.min(...sizes));
    sizes[t]++;
    if (p.team !== t) out.set(p.id, t);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Tanári játék (session)
// ---------------------------------------------------------------------------

export async function createSession(input: {
  kind: SessionKind;
  hostId: string;
  hostName: string;
  classId: string | null;
  className: string | null;
  typeIds: string[];
  durationSec: number;
  seed: number;
  streakBonus: boolean;
  allowSkip: boolean;
  teams?: number;
  game?: GameId;
  pace?: 'teacher';
  steps?: number;
  title?: string;
  totalRounds?: number;
  hostPlays?: boolean;
  format?: TournamentFormat;
}): Promise<SpeedMathSession> {
  // olyan kód kell, amely épp nincs használatban
  let code = randomCode();
  for (let i = 0; i < 5; i++) {
    const snap = await getDocs(query(collection(db, SESSIONS), where('code', '==', code)));
    const busy = snap.docs.some((d) => {
      const s = d.data() as SpeedMathSession;
      return s.status !== 'closed' && Date.now() - s.createdAtMs < SESSION_MAX_AGE_MS;
    });
    if (!busy) break;
    code = randomCode();
  }
  // Firestore nem fogad undefined-ot; a villámszámolás dokumentumai változatlanok maradnak
  const extra = Object.fromEntries(Object.entries(input).filter(([, v]) => v !== undefined));
  if (extra.game === 'villam') delete extra.game;
  if (extra.pace) Object.assign(extra, { step: 0, revealed: false });
  const data: Omit<SpeedMathSession, 'id'> = {
    ...(extra as typeof input),
    teams: input.teams ?? 0,
    code,
    round: 1,
    status: 'lobby',
    startedAtMs: null,
    createdAtMs: Date.now(),
    rounds: [],
  };
  const ref = await addDoc(collection(db, SESSIONS), data);
  return { id: ref.id, ...data };
}

export function subscribeSession(id: string, cb: (s: SpeedMathSession | null) => void, onError?: (e: Error) => void): Unsubscribe {
  return onSnapshot(
    doc(db, SESSIONS, id),
    (snap) => cb(snap.exists() ? ({ id: snap.id, ...snap.data() } as SpeedMathSession) : null),
    (e) => onError?.(e),
  );
}

export function subscribePlayers(sessionId: string, cb: (players: SpeedMathPlayer[]) => void): Unsubscribe {
  return onSnapshot(collection(db, SESSIONS, sessionId, 'players'), (snap) => {
    cb(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as SpeedMathPlayer));
  });
}

/** A legutóbbi, még élő játék a kód alapján. */
export async function findSessionByCode(code: string): Promise<SpeedMathSession | null> {
  const snap = await getDocs(query(collection(db, SESSIONS), where('code', '==', code)));
  const live = snap.docs
    .map((d) => ({ id: d.id, ...d.data() }) as SpeedMathSession)
    .filter((s) => s.status !== 'closed' && Date.now() - s.createdAtMs < SESSION_MAX_AGE_MS)
    .sort((a, b) => b.createdAtMs - a.createdAtMs);
  return live[0] ?? null;
}

export async function getSession(id: string): Promise<SpeedMathSession | null> {
  const snap = await getDoc(doc(db, SESSIONS, id));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as SpeedMathSession) : null;
}

export async function startRound(sessionId: string): Promise<void> {
  await updateDoc(doc(db, SESSIONS, sessionId), { status: 'running', startedAtMs: Date.now() });
}

export async function finishRound(session: SpeedMathSession, players: SpeedMathPlayer[]): Promise<void> {
  const inRound = players.filter((p) => p.round === session.round);
  const standings: StandingRow[] = rankPlayers(inRound).map((p) => ({
    name: p.name,
    uid: p.uid,
    score: p.score,
    answered: p.answered,
    correct: p.correct,
    avgMs: Math.round(p.avgMs),
    team: p.team ?? null, // Firestore nem fogad undefined-ot
  }));
  const summary: RoundSummary = {
    round: session.round,
    endedAtMs: Date.now(),
    typeIds: session.typeIds,
    durationSec: session.durationSec,
    standings,
  };
  if ((session.teams ?? 0) >= 2) summary.teamStandings = teamStandings(inRound, session.teams ?? 0);
  await updateDoc(doc(db, SESSIONS, session.id), { status: 'finished', rounds: arrayUnion(summary) });
}

/** Csapatok számának beállítása és a játékosok (át)osztása egy lépésben. */
export async function setTeams(
  session: SpeedMathSession,
  players: SpeedMathPlayer[],
  teams: number,
  shuffle = false,
): Promise<void> {
  const changes = balanceTeams(players, teams, shuffle);
  const batch = writeBatch(db);
  if ((session.teams ?? 0) !== teams) batch.update(doc(db, SESSIONS, session.id), { teams });
  for (const [id, team] of changes) {
    batch.update(doc(db, SESSIONS, session.id, 'players', id), { team, updatedAtMs: Date.now() });
  }
  await batch.commit();
}

/** Új kör ugyanazokkal (vagy módosított) beállításokkal; a játékosok pontszáma nullázódik, a csapat marad. */
export async function newRound(
  session: SpeedMathSession,
  players: SpeedMathPlayer[],
  settings: { typeIds: string[]; durationSec: number; seed: number; streakBonus?: boolean; allowSkip?: boolean },
): Promise<void> {
  const round = session.round + 1;
  const batch = writeBatch(db);
  batch.update(doc(db, SESSIONS, session.id), {
    ...Object.fromEntries(Object.entries(settings).filter(([, v]) => v !== undefined)),
    round,
    status: 'lobby',
    startedAtMs: null,
  });
  for (const p of players) {
    batch.update(doc(db, SESSIONS, session.id, 'players', p.id), {
      score: 0, answered: 0, correct: 0, avgMs: 0, finished: false, round, updatedAtMs: Date.now(),
      // léptetett játékban az előző kör tippjei ne számítsanak
      ...(session.pace ? { tip: null, tipStep: null } : {}),
    });
  }
  await batch.commit();
}

export async function closeSession(sessionId: string): Promise<void> {
  await updateDoc(doc(db, SESSIONS, sessionId), { status: 'closed' });
}

export async function removePlayer(sessionId: string, playerId: string): Promise<void> {
  await deleteDoc(doc(db, SESSIONS, sessionId, 'players', playerId));
}

/**
 * Csatlakozás. Ha a kör már elindult, a játékos az előző kör számát kapja, így a futó
 * kör rangsorába és a „mindenki végzett” figyelésbe nem számít bele; a következő körre
 * a tanár nullázása őt is átállítja.
 */
export async function joinSession(
  session: SpeedMathSession,
  player: { id: string; name: string; uid: string | null },
): Promise<void> {
  const now = Date.now();
  const round = session.status === 'lobby' ? session.round : session.round - 1;
  const data: Omit<SpeedMathPlayer, 'id'> = {
    name: player.name,
    uid: player.uid,
    guest: player.uid === null,
    score: 0,
    answered: 0,
    correct: 0,
    avgMs: 0,
    finished: false,
    round,
    joinedAtMs: now,
    updatedAtMs: now,
  };
  if (gameOf(session) !== 'villam') data.game = gameOf(session);
  // merge: újracsatlakozáskor (pl. oldalfrissítés) a tanár által kiosztott csapat megmarad
  await setDoc(doc(db, SESSIONS, session.id, 'players', player.id), data, { merge: true });
}

export async function updatePlayer(
  sessionId: string,
  playerId: string,
  patch: Partial<Pick<SpeedMathPlayer, 'score' | 'answered' | 'correct' | 'avgMs' | 'finished' | 'round' | 'tip' | 'tipStep'>>,
): Promise<void> {
  await updateDoc(doc(db, SESSIONS, sessionId, 'players', playerId), { ...patch, updatedAtMs: Date.now() });
}

/** Léptetett játék: következő feladat / felfedés (csak a gazda). */
export async function setSessionStep(sessionId: string, patch: { step?: number; revealed?: boolean }): Promise<void> {
  await updateDoc(doc(db, SESSIONS, sessionId), patch);
}

export async function fetchHostSessions(hostId: string, classId: string): Promise<SpeedMathSession[]> {
  const snap = await getDocs(
    query(collection(db, SESSIONS), where('hostId', '==', hostId), where('classId', '==', classId)),
  );
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }) as SpeedMathSession)
    .sort((a, b) => b.createdAtMs - a.createdAtMs);
}

// ---------------------------------------------------------------------------
// Meghívók
// ---------------------------------------------------------------------------

export async function sendInvites(session: SpeedMathSession, studentIds: string[]): Promise<number> {
  const ids = [...new Set(studentIds.filter(Boolean))];
  // Firestore-batch legfeljebb 500 írás
  for (let i = 0; i < ids.length; i += 400) {
    const batch = writeBatch(db);
    for (const uid of ids.slice(i, i + 400)) {
      const ref = doc(collection(db, INVITES));
      const data: Omit<SpeedMathInvite, 'id'> = {
        sessionId: session.id,
        kind: session.kind ?? 'class',
        profile_id: uid,
        hostId: session.hostId,
        hostName: session.hostName,
        className: session.className,
        code: session.code,
        status: 'pending',
        createdAtMs: Date.now(),
      };
      if (gameOf(session) !== 'villam') data.game = gameOf(session);
      if (session.title) data.title = session.title;
      batch.set(ref, data);
    }
    await batch.commit();
  }
  return ids.length;
}

export function subscribeMyInvites(uid: string, cb: (invites: SpeedMathInvite[]) => void): Unsubscribe {
  const q = query(collection(db, INVITES), where('profile_id', '==', uid), where('status', '==', 'pending'));
  return onSnapshot(
    q,
    (snap) => {
      const fresh = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }) as SpeedMathInvite)
        .filter((i) => Date.now() - i.createdAtMs < INVITE_MAX_AGE_MS)
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      cb(fresh);
    },
    () => cb([]),
  );
}

export async function setInviteStatus(inviteId: string, status: 'accepted' | 'dismissed'): Promise<void> {
  await updateDoc(doc(db, INVITES, inviteId), { status });
}

/** Egy session összes, még függő meghívóját lezárja (pl. ha a tanár befejezi a játékot). */
export async function dismissSessionInvites(sessionId: string, hostId: string): Promise<void> {
  const snap = await getDocs(
    query(collection(db, INVITES), where('sessionId', '==', sessionId), where('hostId', '==', hostId)),
  );
  const pending = snap.docs.filter((d) => d.data().status === 'pending');
  for (let i = 0; i < pending.length; i += 400) {
    const batch = writeBatch(db);
    for (const d of pending.slice(i, i + 400)) batch.delete(d.ref);
    await batch.commit();
  }
}

// ---------------------------------------------------------------------------
// Eredmények (csak bejelentkezett diák)
// ---------------------------------------------------------------------------

export async function saveResult(input: {
  userId: string;
  userName: string;
  mode: ResultMode;
  sessionId: string | null;
  classId: string | null;
  result: RoundResult;
  game?: GameId;
}): Promise<void> {
  const { result } = input;
  const data: Omit<SpeedMathResultDoc, 'id'> = {
    userId: input.userId,
    userName: input.userName,
    mode: input.mode,
    sessionId: input.sessionId,
    classId: input.classId,
    typeIds: result.typeIds,
    durationSec: result.durationSec,
    score: result.score,
    answered: result.answered,
    correct: result.correct,
    avgMs: Math.round(result.avgMs),
    createdAtMs: Date.now(),
    items: result.items.slice(0, 400).map((it) => {
      const s: StoredItem = { t: it.typeId, ok: it.ok, ms: Math.round(it.ms) };
      if (it.key) s.k = it.key;
      return s;
    }),
    wrong: result.items
      .filter((it) => !it.ok)
      .slice(0, 20)
      .map((it) => ({ p: it.prompt, g: it.given.slice(0, 30), c: it.correct })),
  };
  if (result.maxLevel != null) data.maxLevel = result.maxLevel;
  if (input.game && input.game !== 'villam') data.game = input.game;
  await addDoc(collection(db, RESULTS), data);
  // a feladatkiosztás értesítéseihez (kiosztott játék teljesült-e)
  if (data.game) {
    const level = Number(result.typeIds[0]?.match(/-g(\d+)$/)?.[1] ?? 0);
    emitResultSaved({ kind: 'game', game: data.game, level, score: result.score });
  }
}

// ---------------------------------------------------------------------------
// Napi kihívás – ranglista (csak az első próbálkozás számít)
// ---------------------------------------------------------------------------

export async function getMyDailyEntry(dailyId: string, uid: string): Promise<DailyEntry | null> {
  const snap = await getDoc(doc(db, DAILY, dailyId, 'entries', uid));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as DailyEntry) : null;
}

/** Első próbálkozás rögzítése; ha már van bejegyzés, a szabály elutasítja (false). */
export async function submitDailyEntry(
  dailyId: string,
  uid: string,
  entry: Omit<DailyEntry, 'id' | 'createdAtMs'>,
): Promise<boolean> {
  try {
    await setDoc(doc(db, DAILY, dailyId, 'entries', uid), { ...entry, avgMs: Math.round(entry.avgMs), createdAtMs: Date.now() });
    return true;
  } catch {
    return false;
  }
}

export async function fetchDailyBoard(dailyId: string): Promise<DailyEntry[]> {
  const snap = await getDocs(collection(db, DAILY, dailyId, 'entries'));
  return rankPlayers(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as DailyEntry));
}

/** Az osztály diákjainak összes eredménye (30-as „in” csomagokban). */
export async function fetchResultsForUsers(userIds: string[]): Promise<SpeedMathResultDoc[]> {
  const ids = [...new Set(userIds.filter(Boolean))];
  const out: SpeedMathResultDoc[] = [];
  for (let i = 0; i < ids.length; i += 30) {
    const snap = await getDocs(query(collection(db, RESULTS), where('userId', 'in', ids.slice(i, i + 30))));
    snap.forEach((d) => out.push({ id: d.id, ...d.data() } as SpeedMathResultDoc));
  }
  return out.sort((a, b) => b.createdAtMs - a.createdAtMs);
}

/** Kézi csapatbeosztás: a gazda egy játékost a megadott csapatba tesz. */
export async function assignTeam(sessionId: string, playerId: string, team: number): Promise<void> {
  await updateDoc(doc(db, SESSIONS, sessionId, 'players', playerId), { team, updatedAtMs: Date.now() });
}

// ---------------------------------------------------------------------------
// Bajnokság
// ---------------------------------------------------------------------------

const TOURNEY_ENTRIES = 'speedmath_tournament_entries';

/** Egy játékos végeredménye egy bajnokságban (a Profilhoz és a kitűzőkhöz). */
export interface TournamentEntry {
  id: string;
  userId: string;
  userName: string;
  sessionId: string;
  title: string;
  place: number;
  of: number;
  points: number;
  totalScore: number;
  rounds: number;
  team: number | null;
  /** Csapatbajnokságban a csapat helyezése. */
  teamPlace: number | null;
  createdAtMs: number;
}

export async function getPlayer(sessionId: string, playerId: string): Promise<SpeedMathPlayer | null> {
  const snap = await getDoc(doc(db, SESSIONS, sessionId, 'players', playerId));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as SpeedMathPlayer) : null;
}

/** Következő forduló: új feladatsor (közös seed) és azonnali indítás. */
export async function startNextTournamentRound(
  session: SpeedMathSession,
  players: SpeedMathPlayer[],
  seed: number,
): Promise<void> {
  await newRound(session, players, { typeIds: session.typeIds, durationSec: session.durationSec, seed });
  await startRound(session.id);
}

export async function startCeremony(sessionId: string): Promise<void> {
  await updateDoc(doc(db, SESSIONS, sessionId), { ceremony: true });
}

/** A saját végeredmény rögzítése (idempotens: bajnokságonként egy dokumentum). */
export async function saveTournamentEntry(entry: Omit<TournamentEntry, 'id' | 'createdAtMs'>): Promise<void> {
  const id = `${entry.sessionId}_${entry.userId}`;
  const ref = doc(db, TOURNEY_ENTRIES, id);
  if ((await getDoc(ref)).exists()) return;
  await setDoc(ref, { ...entry, createdAtMs: Date.now() });
}

export async function fetchMyTournamentEntries(uid: string): Promise<TournamentEntry[]> {
  const snap = await getDocs(query(collection(db, TOURNEY_ENTRIES), where('userId', '==', uid)));
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }) as TournamentEntry)
    .sort((a, b) => b.createdAtMs - a.createdAtMs);
}

/** Ágrajzos bajnokság indítása: véletlen ülésrend, a fordulók száma az ágrajz méretéből, 1. forduló indul. */
export async function startKnockout(
  session: SpeedMathSession,
  seeds: ({ uid: string; name: string } | null)[],
  totalRounds: number,
): Promise<void> {
  await updateDoc(doc(db, SESSIONS, session.id), { bracket: seeds, totalRounds, teams: 0, status: 'running', startedAtMs: Date.now() });
}

/** Következő ágrajz-forduló: csak a továbbjutók kapnak új kört, a kiesettek nézők maradnak. */
export async function startNextKnockoutRound(
  session: SpeedMathSession,
  players: SpeedMathPlayer[],
  activeUids: string[],
  seed: number,
): Promise<void> {
  const round = session.round + 1;
  const now = Date.now();
  const batch = writeBatch(db);
  batch.update(doc(db, SESSIONS, session.id), { round, seed, status: 'running', startedAtMs: now });
  const active = new Set(activeUids);
  for (const p of players) {
    if (!p.uid || !active.has(p.uid)) continue;
    batch.update(doc(db, SESSIONS, session.id, 'players', p.id), {
      score: 0, answered: 0, correct: 0, avgMs: 0, finished: false, round, updatedAtMs: now,
    });
  }
  await batch.commit();
}

/** A saját vezetésű bajnokságok (a régi bajnokságok visszanézéséhez). */
export async function fetchHostedTournaments(uid: string): Promise<SpeedMathSession[]> {
  const snap = await getDocs(query(collection(db, SESSIONS), where('hostId', '==', uid), where('kind', '==', 'tournament')));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as SpeedMathSession).sort((a, b) => b.createdAtMs - a.createdAtMs);
}
