import { describe, expect, it } from 'vitest';
import { computeStats, currentStreak } from '@/components/math/games/villamszamolas/engine/stats';
import { initAdaptive, stepAdaptive } from '@/components/math/games/villamszamolas/engine/adaptive';
import { dailyConfig, dayKey, shortName } from '@/components/math/games/villamszamolas/engine/daily';
import { earnedBadges, longestDayStreak, newlyEarned, type RoundSummary } from '@/components/math/games/villamszamolas/engine/badges';
import { createQuestionStream } from '@/components/math/games/villamszamolas/engine/stream';
import { balanceTeams, teamStandings } from '@/services/speedMathService';
import type { AnsweredItem } from '@/components/math/games/villamszamolas/engine/types';

const item = (ok: boolean, extra: Partial<AnsweredItem> = {}): AnsweredItem => ({
  typeId: 'g3-mult', prompt: 'p', given: 'g', correct: 'c', ok, ms: 1000, ...extra,
});

describe('pontozás és sorozat-bónusz', () => {
  it('bónusz nélkül a pont = helyes válaszok', () => {
    const s = computeStats([item(true), item(false), item(true)]);
    expect(s).toMatchObject({ score: 2, correct: 2, answered: 3, bonus: 0 });
  });

  it('minden 5. egymást követő jó válasz +1, hibánál a sorozat nullázódik', () => {
    const ten = Array.from({ length: 10 }, () => item(true));
    expect(computeStats(ten, true)).toMatchObject({ score: 12, correct: 10, bonus: 2 });
    const broken = [...Array(4).fill(item(true)), item(false), ...Array(4).fill(item(true))];
    expect(computeStats(broken, true).bonus).toBe(0);
    expect(computeStats(ten, false).bonus).toBe(0);
  });

  it('a kihagyott feladat hibának számít és megszakítja a sorozatot', () => {
    const list = [item(true), item(true), item(false, { skipped: true }), item(true)];
    const s = computeStats(list, true);
    expect(s).toMatchObject({ skipped: 1, correct: 3, answered: 4 });
    expect(currentStreak(list)).toBe(1);
  });

  it('a pontszám legfeljebb a megválaszolt feladatok 1,2-szerese (a Firestore-szabály 2× korlátja alatt)', () => {
    const many = Array.from({ length: 200 }, () => item(true));
    const s = computeStats(many, true);
    expect(s.score).toBeLessThanOrEqual(s.answered * 1.2);
  });
});

describe('Szintlépő', () => {
  it('5 jó → szintlépés, 2 rossz → visszalépés, határokon belül', () => {
    let s = initAdaptive(3);
    for (let i = 0; i < 5; i++) s = stepAdaptive(s, true);
    expect(s.level).toBe(4);
    expect(s.maxLevel).toBe(4);
    s = stepAdaptive(stepAdaptive(s, false), false);
    expect(s.level).toBe(3);
    expect(s.maxLevel).toBe(4);
  });

  it('nem megy 1 alá és 8 fölé', () => {
    let s = initAdaptive(1);
    for (let i = 0; i < 6; i++) s = stepAdaptive(s, false);
    expect(s.level).toBe(1);
    s = initAdaptive(8);
    for (let i = 0; i < 20; i++) s = stepAdaptive(s, true);
    expect(s.level).toBe(8);
    expect(initAdaptive(12).level).toBe(8);
  });

  it('egy jó válasz megszakítja a rossz sorozatot', () => {
    let s = initAdaptive(5);
    s = stepAdaptive(s, false);
    s = stepAdaptive(s, true);
    s = stepAdaptive(s, false);
    expect(s.level).toBe(5);
  });
});

describe('Napi kihívás', () => {
  it('ugyanaz a nap és évfolyam → ugyanaz a seed és feladatsor; más évfolyam → más', () => {
    const a = dailyConfig(5, '2026-12-01');
    const b = dailyConfig(5, '2026-12-01');
    const c = dailyConfig(6, '2026-12-01');
    const d = dailyConfig(5, '2026-12-02');
    expect(a.seed).toBe(b.seed);
    expect(a.seed).not.toBe(c.seed);
    expect(a.seed).not.toBe(d.seed);
    expect(a.id).toBe('2026-12-01_g5');
    const qa = createQuestionStream(a.typeIds, a.seed);
    const qb = createQuestionStream(b.typeIds, b.seed);
    for (let i = 0; i < 20; i++) expect(qa()).toEqual(qb());
  });

  it('a napkulcs a helyi dátum', () => {
    expect(dayKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });

  it('rövid név a ranglistához', () => {
    expect(shortName('Orsós István')).toBe('Orsós I.');
    expect(shortName('Kata')).toBe('Kata');
    expect(shortName('  ')).toBe('Diák');
  });
});

describe('Kitűzők', () => {
  const sum = (o: Partial<RoundSummary>): RoundSummary => ({
    at: new Date(2026, 11, 1, 10).getTime(), mode: 'solo', score: 5, answered: 6, correct: 5, durationSec: 60, multCorrect: 0, ...o,
  });

  it('alap kitűzők', () => {
    const got = earnedBadges([sum({ score: 31, answered: 31, correct: 31 })]);
    expect([...got].sort()).toEqual(['first', 'perfect', 'score10', 'score30', 'speed'].sort());
  });

  it('üres kör (0 válasz) nem számít', () => {
    expect(earnedBadges([sum({ answered: 0, correct: 0, score: 0 })]).size).toBe(0);
  });

  it('egymást követő napok', () => {
    const day = (d: number) => new Date(2026, 10, d, 9).getTime();
    expect(longestDayStreak([day(1), day(2), day(2), day(3), day(5)])).toBe(3);
    expect(longestDayStreak([day(28), day(29), day(30), new Date(2026, 11, 1, 8).getTime()])).toBe(4);
  });

  it('összesített kitűzők és az újonnan megszerzettek', () => {
    const before = Array.from({ length: 9 }, () => sum({ multCorrect: 11, correct: 5 }));
    const fresh = newlyEarned(before, sum({ multCorrect: 2, mode: 'daily' }));
    expect(fresh.map((b) => b.id).sort()).toEqual(['daily', 'mult100', 'rounds10'].sort());
    expect(newlyEarned([...before, sum({})], sum({})).map((b) => b.id)).toEqual([]);
  });

  it('szintlépő és párbaj kitűző', () => {
    const got = earnedBadges([sum({ mode: 'adaptive', maxLevel: 8 }), sum({ mode: 'duel' })]);
    expect(got.has('level8')).toBe(true);
    expect(got.has('duel')).toBe(true);
  });
});

describe('Csapatverseny', () => {
  const p = (id: string, team: number | null, joinedAtMs = 0, score = 0) => ({ id, team, joinedAtMs, score });

  it('az újakat a legkisebb csapatba osztja, a meglévőket nem mozgatja', () => {
    const players = [p('a', 0), p('b', 0), p('c', 1), p('d', null, 1), p('e', null, 2)];
    const ch = balanceTeams(players, 2);
    expect(ch.get('a')).toBeUndefined();
    expect(ch.get('d')).toBe(1);
    expect([0, 1]).toContain(ch.get('e'));
    const sizes = [0, 0];
    players.forEach((x) => sizes[(ch.has(x.id) ? ch.get(x.id) : x.team) as number]++);
    expect(Math.abs(sizes[0] - sizes[1])).toBeLessThanOrEqual(1);
  });

  it('csapatszám csökkentésekor a megszűnt csapat tagjait átosztja; 0 csapatnál törli', () => {
    const players = [p('a', 0), p('b', 1), p('c', 2), p('d', 3)];
    const ch = balanceTeams(players, 2);
    expect(ch.get('c')).toBeDefined();
    expect(ch.get('d')).toBeDefined();
    const off = balanceTeams(players, 0);
    expect([...off.values()].every((v) => v === null)).toBe(true);
    expect(off.size).toBe(4);
  });

  it('keverésnél mindenki kap csapatot, kiegyensúlyozottan', () => {
    const players = Array.from({ length: 7 }, (_, i) => p(`x${i}`, 0, i));
    const ch = balanceTeams(players, 3, true);
    const sizes = [0, 0, 0];
    players.forEach((x) => sizes[(ch.has(x.id) ? ch.get(x.id) : x.team) as number]++);
    expect(Math.max(...sizes) - Math.min(...sizes)).toBeLessThanOrEqual(1);
  });

  it('a csapatrangsort a fejenkénti átlag dönti el', () => {
    const rows = teamStandings([p('a', 0, 0, 10), p('b', 0, 0, 10), p('c', 0, 0, 10), p('d', 1, 0, 12), p('e', 1, 0, 12)], 2);
    expect(rows[0]).toMatchObject({ team: 1, total: 24, avg: 12, members: 2 });
    expect(rows[1]).toMatchObject({ team: 0, total: 30, avg: 10, members: 3 });
  });
});
