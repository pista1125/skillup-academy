import { describe, expect, it } from 'vitest';
import type { RoundSummary, StandingRow } from '@/services/speedMathService';
import {
  placePoints,
  roundPlaces,
  teamTournamentStandings,
  tournamentRounds,
  tournamentStandings,
} from '@/components/math/games/villamszamolas/engine/tournament';
import { earnedBadges, newlyEarnedTrophy } from '@/components/math/games/villamszamolas/engine/badges';

const row = (uid: string, score: number, extra: Partial<StandingRow> = {}): StandingRow => ({
  name: uid.toUpperCase(),
  uid,
  score,
  answered: score,
  correct: score,
  avgMs: 1000,
  team: null,
  ...extra,
});

const round = (n: number, standings: StandingRow[], teamStandings?: RoundSummary['teamStandings']): RoundSummary => ({
  round: n,
  endedAtMs: n,
  typeIds: ['g3-mult'],
  durationSec: 60,
  standings,
  ...(teamStandings ? { teamStandings } : {}),
});

describe('helyezési pontok', () => {
  it('10-8-6-5-4-3-2-1, utána 0', () => {
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9, 20].map(placePoints)).toEqual([10, 8, 6, 5, 4, 3, 2, 1, 0, 0]);
  });

  it('teljes holtverseny (pont, pontosság, idő) azonos helyezést ad', () => {
    expect(roundPlaces([row('a', 20), row('b', 15), row('c', 15), row('d', 10)])).toEqual([1, 2, 2, 4]);
  });

  it('azonos pontszám, de eltérő pontosság nem holtverseny', () => {
    expect(roundPlaces([row('a', 15), row('b', 15, { answered: 20 })])).toEqual([1, 2]);
  });
});

describe('bajnoki tabella', () => {
  it('a helyezési pontok összege dönt, nem a nyers pontszám', () => {
    // A: két forduló győztese kis előnnyel, egy rossz forduló; B: mindig 2., egyszer nagy pontszámmal
    const rounds = [
      round(1, [row('a', 21), row('b', 20), row('c', 5)]),
      round(2, [row('a', 21), row('b', 20), row('c', 5)]),
      round(3, [row('b', 60), row('c', 6), row('a', 1)]),
    ];
    const t = tournamentStandings(rounds, 3);
    expect(t.map((r) => [r.uid, r.points, r.place])).toEqual([
      ['b', 26, 1], // 8 + 8 + 10
      ['a', 26, 2], // 10 + 10 + 6 → azonos pont, de kevesebb összpont
      ['c', 20, 3],
    ]);
    expect(t[0].totalScore).toBe(100);
    expect(t[1].perRound).toEqual([10, 10, 6]);
    expect(t[1].perRoundPlace).toEqual([1, 1, 3]);
  });

  it('aki egy fordulóból kimaradt, ott null-t kap, és a tabellán hátrébb kerül', () => {
    const t = tournamentStandings([round(1, [row('a', 10), row('b', 9)]), round(2, [row('a', 10)])], 3);
    const b = t.find((r) => r.uid === 'b')!;
    expect(b.perRound).toEqual([8, null, null]);
    expect(t[0].uid).toBe('a');
  });

  it('a vendég (uid nélküli) sor nem kerül a tabellára', () => {
    const t = tournamentStandings([round(1, [{ ...row('x', 50), uid: null }, row('a', 10)])], 3);
    expect(t.map((r) => r.uid)).toEqual(['a']);
    expect(t[0].points).toBe(8); // a vendég megelőzte a fordulóban
  });

  it('a fordulók számán túli és ismételt köröket nem számolja duplán', () => {
    const rs = tournamentRounds([round(1, [row('a', 1)]), round(1, [row('a', 5)]), round(4, [row('a', 9)])], 3);
    expect(rs.map((r) => r.standings[0].score)).toEqual([5]);
  });

  it('a végeredményben is lehet holtverseny', () => {
    const t = tournamentStandings([round(1, [row('a', 10), row('b', 10)])], 3);
    expect(t.map((r) => r.place)).toEqual([1, 1]);
  });
});

describe('csapatbajnokság', () => {
  it('fordulónként a csapatok is helyezési pontot kapnak', () => {
    const rounds = [
      round(1, [], [
        { team: 1, total: 30, avg: 15, members: 2 },
        { team: 0, total: 20, avg: 10, members: 2 },
      ]),
      round(2, [], [
        { team: 0, total: 40, avg: 20, members: 2 },
        { team: 1, total: 10, avg: 5, members: 2 },
      ]),
      round(3, [], [
        { team: 0, total: 30, avg: 15, members: 2 },
        { team: 1, total: 20, avg: 10, members: 2 },
      ]),
    ];
    const t = teamTournamentStandings(rounds, 2, 3);
    expect(t.map((r) => [r.team, r.points, r.place])).toEqual([
      [0, 28, 1],
      [1, 26, 2],
    ]);
    expect(t[0].perRound).toEqual([8, 10, 10]);
  });

  it('egyéni bajnokságban üres', () => {
    expect(teamTournamentStandings([], 0, 3)).toEqual([]);
  });
});

describe('bajnoki kitűzők', () => {
  it('részvétel, dobogó, győzelem', () => {
    expect([...earnedBadges([], [{ place: 7 }])]).toEqual(['tourney']);
    expect(earnedBadges([], [{ place: 3 }]).has('podium')).toBe(true);
    expect(earnedBadges([], [{ place: 1 }]).has('champion')).toBe(true);
  });

  it('csak az újonnan szerzetteket adja vissza', () => {
    expect(newlyEarnedTrophy([], [{ place: 5 }], { place: 2 }).map((b) => b.id)).toEqual(['podium']);
    expect(newlyEarnedTrophy([], [], { place: 1 }).map((b) => b.id)).toEqual(['tourney', 'podium', 'champion']);
  });
});

import {
  bracketSize,
  knockoutActiveUids,
  knockoutRoundName,
  knockoutState,
  makeBracketSeeds,
} from '@/components/math/games/villamszamolas/engine/tournament';

const seat = (uid: string) => ({ uid, name: uid.toUpperCase() });

describe('ágrajz', () => {
  it('méret és erőnyerők: két üres hely sosem kerül egymás mellé', () => {
    expect([2, 3, 4, 5, 8, 9].map(bracketSize)).toEqual([2, 4, 4, 8, 8, 16]);
    const seeds = makeBracketSeeds(['a', 'b', 'c', 'd', 'e'].map(seat));
    expect(seeds).toHaveLength(8);
    for (let i = 0; i < 8; i += 2) expect(seeds[i] === null && seeds[i + 1] === null).toBe(false);
    expect(seeds.filter(Boolean)).toHaveLength(5);
  });

  it('fordulónevek', () => {
    expect([1, 2, 3].map((r) => knockoutRoundName(r, 3))).toEqual(['Negyeddöntő', 'Elődöntő', 'Döntő']);
  });

  it('párosításonként a rangsorban előrébb álló jut tovább; a végén bajnok és helyezések', () => {
    const seeds = makeBracketSeeds(['a', 'b', 'c', 'd'].map(seat)); // a–b, c–d
    let st = knockoutState(seeds, []);
    expect(st.totalRounds).toBe(2);
    expect(st.rounds[0].map((m) => m.status)).toEqual(['ready', 'ready']);
    expect(st.rounds[1][0].status).toBe('waiting');

    const r1 = round(1, [row('b', 20), row('c', 18), row('d', 10), row('a', 5)]);
    st = knockoutState(seeds, [r1]);
    expect(st.rounds[0].map((m) => m.winner?.uid)).toEqual(['b', 'c']);
    expect(knockoutActiveUids(st, 2)).toEqual(['b', 'c']);
    expect(st.rounds[1][0].status).toBe('ready');

    const r2 = round(2, [row('c', 30), row('b', 25)]);
    st = knockoutState(seeds, [r1, r2]);
    expect(st.champion?.uid).toBe('c');
    expect(st.ranking.map((r) => [r.uid, r.place, r.label])).toEqual([
      ['c', 1, 'Bajnok'],
      ['b', 2, 'Döntős'],
      ['d', 3, 'Elődöntős'],
      ['a', 3, 'Elődöntős'],
    ]);
    expect(st.ranking[0].wins).toBe(2);
    expect(st.ranking[0].totalScore).toBe(48);
  });

  it('erőnyerő automatikusan továbbjut; aki nem játszott, kiesik', () => {
    const seeds = makeBracketSeeds(['a', 'b', 'c'].map(seat)); // a–(üres), b–c
    expect(seeds).toEqual([seat('a'), null, seat('b'), seat('c')]);
    const st = knockoutState(seeds, [round(1, [row('c', 3), row('a', 9)])]); // b nem játszott
    expect(st.rounds[0][0].status).toBe('bye');
    expect(st.rounds[0].map((m) => m.winner?.uid)).toEqual(['a', 'c']);
    expect(knockoutActiveUids(st, 2)).toEqual(['a', 'c']);
  });
});
