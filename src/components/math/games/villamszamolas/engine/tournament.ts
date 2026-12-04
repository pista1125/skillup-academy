/**
 * Villámszámolás-bajnokság: fordulós pontverseny helyezési pontokkal.
 *
 * Minden forduló egy kör ugyanabban a játékmenetben (session); a kör végén rögzített
 * rangsorból (RoundSummary.standings) számoljuk a helyezési pontokat. Holtverseny (azonos
 * pontszám, pontosság és átlagidő) esetén a játékosok ugyanazt a helyet és pontot kapják.
 */
import type { RoundSummary, StandingRow, TeamStanding } from '@/services/speedMathService';

/** Helyezési pontok: 1. hely 10, 2. hely 8, 3. hely 6, 4. hely 5 … 8. hely 1, utána 0. */
export const PLACE_POINTS = [10, 8, 6, 5, 4, 3, 2, 1] as const;
export const TOURNAMENT_ROUND_OPTIONS = [3, 4, 5] as const;

export function placePoints(place: number): number {
  return place >= 1 && place <= PLACE_POINTS.length ? PLACE_POINTS[place - 1] : 0;
}

const accuracy = (r: { answered: number; correct: number }) => (r.answered ? r.correct / r.answered : 0);

/**
 * Helyezések egy már rendezett listában: az egymás után álló, minden döntő szempontban
 * egyenlő sorok ugyanazt a helyet kapják („1, 2, 2, 4”).
 */
export function sharedPlaces<T>(rows: T[], same: (a: T, b: T) => boolean): number[] {
  const places: number[] = [];
  rows.forEach((r, i) => {
    places.push(i > 0 && same(rows[i - 1], r) ? places[i - 1] : i + 1);
  });
  return places;
}

/** Egy forduló helyezései (a standings már rangsorolt). */
export function roundPlaces(standings: StandingRow[]): number[] {
  return sharedPlaces(
    standings,
    (a, b) => a.score === b.score && accuracy(a) === accuracy(b) && Math.round(a.avgMs) === Math.round(b.avgMs),
  );
}

/** A bajnokság fordulói (1..totalRounds), fordulónként a legutolsó összefoglaló. */
export function tournamentRounds(rounds: RoundSummary[] | undefined, totalRounds: number): RoundSummary[] {
  const byRound = new Map<number, RoundSummary>();
  for (const r of rounds ?? []) if (r.round >= 1 && r.round <= totalRounds) byRound.set(r.round, r);
  return [...byRound.values()].sort((a, b) => a.round - b.round);
}

export interface TournamentRow {
  uid: string;
  name: string;
  /** Összes helyezési pont – ez dönt. */
  points: number;
  /** Holtversenynél: a fordulókban szerzett pontszámok összege. */
  totalScore: number;
  correct: number;
  answered: number;
  /** Fordulónként a kapott helyezési pont (null = nem játszott abban a fordulóban). */
  perRound: (number | null)[];
  /** Fordulónként a helyezés (null = nem játszott). */
  perRoundPlace: (number | null)[];
  team: number | null;
  place: number;
}

/** Összesített bajnoki tabella. */
export function tournamentStandings(rounds: RoundSummary[] | undefined, totalRounds: number): TournamentRow[] {
  const list = tournamentRounds(rounds, totalRounds);
  const rows = new Map<string, Omit<TournamentRow, 'place'>>();
  for (const r of list) {
    const places = roundPlaces(r.standings);
    r.standings.forEach((s, i) => {
      if (!s.uid) return; // bajnokságban nincs vendég
      let row = rows.get(s.uid);
      if (!row) {
        row = {
          uid: s.uid,
          name: s.name,
          points: 0,
          totalScore: 0,
          correct: 0,
          answered: 0,
          perRound: Array(totalRounds).fill(null),
          perRoundPlace: Array(totalRounds).fill(null),
          team: s.team ?? null,
        };
        rows.set(s.uid, row);
      }
      const pts = placePoints(places[i]);
      row.name = s.name;
      row.team = s.team ?? row.team;
      row.points += pts;
      row.totalScore += s.score;
      row.correct += s.correct;
      row.answered += s.answered;
      row.perRound[r.round - 1] = pts;
      row.perRoundPlace[r.round - 1] = places[i];
    });
  }
  const sorted = [...rows.values()].sort(
    (a, b) => b.points - a.points || b.totalScore - a.totalScore || accuracy(b) - accuracy(a),
  );
  const places = sharedPlaces(
    sorted,
    (a, b) => a.points === b.points && a.totalScore === b.totalScore && accuracy(a) === accuracy(b),
  );
  return sorted.map((r, i) => ({ ...r, place: places[i] }));
}

export interface TeamTournamentRow {
  team: number;
  points: number;
  /** Holtversenynél: a fordulók fejenkénti átlagainak összege. */
  avgSum: number;
  perRound: (number | null)[];
  place: number;
}

/** Csapatbajnokság: fordulónként a csapatok is helyezési pontot kapnak (a fejenkénti átlag alapján). */
export function teamTournamentStandings(
  rounds: RoundSummary[] | undefined,
  teams: number,
  totalRounds: number,
): TeamTournamentRow[] {
  if (teams < 2) return [];
  const rows: Omit<TeamTournamentRow, 'place'>[] = Array.from({ length: teams }, (_, team) => ({
    team,
    points: 0,
    avgSum: 0,
    perRound: Array(totalRounds).fill(null),
  }));
  for (const r of tournamentRounds(rounds, totalRounds)) {
    const ts: TeamStanding[] = (r.teamStandings ?? []).filter((t) => t.members > 0 && t.team < teams);
    const places = sharedPlaces(ts, (a, b) => a.avg === b.avg && a.total === b.total);
    ts.forEach((t, i) => {
      const pts = placePoints(places[i]);
      rows[t.team].points += pts;
      rows[t.team].avgSum = Math.round((rows[t.team].avgSum + t.avg) * 10) / 10;
      rows[t.team].perRound[r.round - 1] = pts;
    });
  }
  const sorted = rows.sort((a, b) => b.points - a.points || b.avgSum - a.avgSum);
  const places = sharedPlaces(sorted, (a, b) => a.points === b.points && a.avgSum === b.avgSum);
  return sorted.map((r, i) => ({ ...r, place: places[i] }));
}

// ---------------------------------------------------------------------------
// Kieséses bajnokság (ágrajz)
// ---------------------------------------------------------------------------
//
// Minden ágrajz-forduló egy kör a játékmenetben: a még versenyben lévők egyszerre játszanak
// ugyanazzal a feladatsorral, és párosításonként a rangsorban előrébb álló (több pont, majd
// pontosabb, majd gyorsabb) jut tovább. Az ágrajzot a kezdő ülésrendből és a tárolt
// körösszesítőkből mindenki ugyanúgy számolja ki – külön írás nem kell.

export interface BracketSeat {
  uid: string;
  name: string;
}

/** Ülés: játékos, `null` = üres hely (erőnyerés), `undefined` = még nem dőlt el. */
export type Slot = BracketSeat | null | undefined;

export interface KnockoutMatch {
  round: number;
  index: number;
  a: Slot;
  b: Slot;
  aScore: number | null;
  bScore: number | null;
  winner: BracketSeat | null;
  /** waiting: még nem ismert valamelyik fél · ready: játszható · done: eldőlt · bye: erőnyerés */
  status: 'waiting' | 'ready' | 'done' | 'bye';
}

export interface KnockoutRanked {
  uid: string;
  name: string;
  place: number;
  label: string;
  /** Megnyert párosítások (erőnyerés nélkül). */
  wins: number;
  /** Ennyi pontot szerzett összesen a lejátszott fordulókban. */
  totalScore: number;
}

export interface KnockoutState {
  totalRounds: number;
  rounds: KnockoutMatch[][];
  champion: BracketSeat | null;
  /** Végeredmény (csak a kiesettek és – a végén – a bajnok); helyezés szerint. */
  ranking: KnockoutRanked[];
}

/** Az ágrajz mérete: a legkisebb 2-hatvány, amibe mindenki belefér (min. 2). */
export function bracketSize(n: number): number {
  let s = 2;
  while (s < n) s *= 2;
  return s;
}

/**
 * Kezdő ülésrend: a játékosok (már összekeverve) sorban kerülnek a párosításokba, az erőnyerők
 * (üres helyek) párosításonként legfeljebb egyesével, így két üres hely sosem kerül egymás mellé.
 */
export function makeBracketSeeds(players: BracketSeat[]): (BracketSeat | null)[] {
  const size = bracketSize(players.length);
  const byes = size - players.length;
  const seeds: (BracketSeat | null)[] = [];
  let next = 0;
  for (let m = 0; m < size / 2; m++) {
    seeds.push(players[next++] ?? null);
    seeds.push(m < byes ? null : (players[next++] ?? null));
  }
  return seeds;
}

export function knockoutRoundName(round: number, totalRounds: number): string {
  const fromEnd = totalRounds - round;
  return ['Döntő', 'Elődöntő', 'Negyeddöntő', 'Nyolcaddöntő'][fromEnd] ?? `${round}. kör`;
}

const ELIMINATED_LABEL = ['Döntős', 'Elődöntős', 'Negyeddöntős', 'Nyolcaddöntős'];

export function knockoutState(seeds: (BracketSeat | null)[], summaries: RoundSummary[] | undefined): KnockoutState {
  const totalRounds = Math.max(1, Math.round(Math.log2(Math.max(2, seeds.length))));
  const rounds: KnockoutMatch[][] = [];
  const wins = new Map<string, number>();
  const scores = new Map<string, number>();
  const eliminated: { seat: BracketSeat; round: number }[] = [];
  let slots: Slot[] = seeds;
  let champion: BracketSeat | null = null;

  for (let r = 1; r <= totalRounds; r++) {
    const summary = (summaries ?? []).filter((s) => s.round === r).pop();
    summary?.standings.forEach((s) => s.uid && scores.set(s.uid, (scores.get(s.uid) ?? 0) + s.score));
    const matches: KnockoutMatch[] = [];
    const next: Slot[] = [];
    for (let i = 0; i < slots.length / 2; i++) {
      const a = slots[2 * i];
      const b = slots[2 * i + 1];
      const m: KnockoutMatch = { round: r, index: i, a, b, aScore: null, bScore: null, winner: null, status: 'waiting' };
      if (a === undefined || b === undefined) {
        m.status = 'waiting';
      } else if (a === null || b === null) {
        m.status = 'bye';
        m.winner = a ?? b ?? null;
      } else if (summary) {
        const ia = summary.standings.findIndex((s) => s.uid === a.uid);
        const ib = summary.standings.findIndex((s) => s.uid === b.uid);
        m.aScore = ia >= 0 ? summary.standings[ia].score : null;
        m.bScore = ib >= 0 ? summary.standings[ib].score : null;
        // aki nem játszott, kiesik; ha egyikük sem, az ágrajzban feljebb álló jut tovább
        const aWins = ia >= 0 && (ib < 0 || ia < ib) ? true : ib >= 0 ? false : true;
        m.winner = aWins ? a : b;
        m.status = 'done';
        wins.set(m.winner.uid, (wins.get(m.winner.uid) ?? 0) + 1);
        eliminated.push({ seat: aWins ? b : a, round: r });
      } else {
        m.status = 'ready';
      }
      matches.push(m);
      next.push(m.status === 'done' || m.status === 'bye' ? m.winner : undefined);
    }
    rounds.push(matches);
    if (r === totalRounds && matches[0]?.winner && (matches[0].status === 'done' || matches[0].status === 'bye')) {
      champion = matches[0].winner;
    }
    slots = next;
  }

  const row = (seat: BracketSeat, place: number, label: string): KnockoutRanked => ({
    uid: seat.uid,
    name: seat.name,
    place,
    label,
    wins: wins.get(seat.uid) ?? 0,
    totalScore: scores.get(seat.uid) ?? 0,
  });
  const ranking: KnockoutRanked[] = [];
  if (champion) ranking.push(row(champion, 1, 'Bajnok'));
  for (const e of eliminated.sort((x, y) => y.round - x.round)) {
    const fromEnd = totalRounds - e.round;
    ranking.push(row(e.seat, 2 ** fromEnd + 1, ELIMINATED_LABEL[fromEnd] ?? `${e.round}. körben kiesett`));
  }
  // azonos helyezésen belül a több megszerzett pont áll elöl (csak a megjelenítés sorrendje)
  ranking.sort((x, y) => x.place - y.place || y.totalScore - x.totalScore);
  return { totalRounds, rounds, champion, ranking };
}

/** Akik az adott ágrajz-fordulóban játszanak (erőnyerők is játszhatnak, de nekik nem számít). */
export function knockoutActiveUids(state: KnockoutState, round: number): string[] {
  const ms = state.rounds[round - 1] ?? [];
  return ms.flatMap((m) => [m.a, m.b]).filter((s): s is BracketSeat => !!s).map((s) => s.uid);
}
