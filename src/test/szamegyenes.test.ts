import { describe, expect, it } from 'vitest';
import { fmtNum, isGood, itemStream, parseNumberInput, pointsFor, posOf, relError, SZE_LEVELS, topicsFor } from '@/components/math/games/szamegyenes/engine/items';
import { createRng } from '@/components/math/games/villamszamolas/engine/rng';
import { activeTopics, parseLevel, parseTopics, setupTypeIds } from '@/components/math/games/shared/gameMeta';
import type { GameDef } from '@/components/math/games/shared/types';

describe('számegyenes – feladatok', () => {
  it('minden szinten a szám a szakaszon belül van, a szakasz nem üres', () => {
    for (const level of SZE_LEVELS) {
      const next = itemStream(500 + level, level);
      for (let i = 0; i < 200; i++) {
        const it = next();
        expect(it.max, `szint ${level}`).toBeGreaterThan(it.min);
        const p = posOf(it, it.value);
        expect(p, `${level}: ${it.label} [${it.minLabel}; ${it.maxLabel}]`).toBeGreaterThanOrEqual(0);
        expect(p).toBeLessThanOrEqual(1);
        expect(it.label.length).toBeGreaterThan(0);
        // a törtek egyszerűsítve jelennek meg
        for (const m of it.label.matchAll(/(\d+)\/(\d+)/g)) {
          const g = (a: number, b: number): number => (b ? g(b, a % b) : a);
          expect(g(Number(m[1]), Number(m[2])), `${level}: ${it.label}`).toBe(1);
        }
      }
    }
  });
  it('minden feladattípus külön is jó feladatokat ad, és csak a kiválasztott típusból kérdez', () => {
    for (const level of SZE_LEVELS) {
      const topics = topicsFor(level);
      expect(topics.length, `szint ${level}`).toBeGreaterThanOrEqual(3);
      expect(new Set(topics.map((t) => t.id)).size).toBe(topics.length);
      for (const topic of topics) {
        const next = itemStream(77, level, false, [topic.id]);
        const ref = topic.gen(createRng(1));
        for (let i = 0; i < 100; i++) {
          const it = next();
          const p = posOf(it, it.value);
          expect(p, `${topic.id}: ${it.label}`).toBeGreaterThanOrEqual(0);
          expect(p).toBeLessThanOrEqual(1);
          // ugyanaz a szakasztípus (beosztás), mint amit a típus ad
          expect(it.ticks, topic.id).toBe(ref.ticks);
        }
      }
    }
  });
  it('ismeretlen vagy üres típuslista esetén a szint összes típusa', () => {
    const a = itemStream(4, 1, false, ['nincs-ilyen']);
    const b = itemStream(4, 1);
    for (let i = 0; i < 20; i++) expect(a()).toEqual(b());
  });
  it('több évfolyam típusai keverhetők egy körben', () => {
    const next = itemStream(21, 5, false, ['sze1-n10', 'sze5-mixed']);
    const ranges = new Set<string>();
    for (let i = 0; i < 100; i++) {
      const it = next();
      ranges.add(`${it.min}-${it.max}`);
    }
    expect([...ranges].sort()).toEqual(['0-10', '0-3']);
  });
  it('1. osztály: 20-nál nem nagyobb egész számok', () => {
    const next = itemStream(12, 1);
    for (let i = 0; i < 200; i++) {
      const it = next();
      expect(Number.isInteger(it.value)).toBe(true);
      expect(it.max).toBeLessThanOrEqual(20);
    }
  });
  it('a választott típusok a session typeIds-ben utaznak, a beállítás csak az ismert típusokat tartja meg', () => {
    const ids = setupTypeIds('szamegyenes', 5, ['sze5-mixed']);
    expect(parseLevel(ids)).toBe(5);
    expect(parseTopics(ids)).toEqual(['sze5-mixed']);
    expect(parseTopics(['szamegyenes-g5'])).toEqual([]);
    const def = { levels: SZE_LEVELS, topics: (l: number) => topicsFor(l) } as unknown as GameDef;
    // több évfolyamról is lehet választani; az ismeretlen azonosító kiesik
    expect(activeTopics(def, { level: 5, durationSec: 60, topics: ['sze1-n10', 'sze5-mixed', 'nincs'] })).toEqual(['sze1-n10', 'sze5-mixed']);
    expect(activeTopics(def, { level: 5, durationSec: 60, topics: ['nincs'] })).toEqual([]);
    // mind kijelölve = nincs szűrés
    expect(activeTopics(def, { level: 2, durationSec: 60, topics: topicsFor(2).map((t) => t.id) })).toEqual([]);
  });
  it('közös tippelésnél csak elhelyezős feladat van', () => {
    const next = itemStream(3, 6, true);
    for (let i = 0; i < 50; i++) expect(next().kind).toBe('place');
  });
  it('determinisztikus', () => {
    const a = itemStream(9, 5);
    const b = itemStream(9, 5);
    for (let i = 0; i < 10; i++) expect(a()).toEqual(b());
  });
});

describe('számegyenes – pontozás és beírás', () => {
  it('1%-on belül 10 pont, 15%-nál 0, közte csökken', () => {
    expect(pointsFor(0)).toBe(10);
    expect(pointsFor(0.01)).toBe(10);
    expect(pointsFor(0.08)).toBe(5);
    expect(pointsFor(0.15)).toBe(0);
    expect(pointsFor(0.5)).toBe(0);
    expect(isGood(0.03)).toBe(true);
    expect(isGood(0.031)).toBe(false);
  });
  it('a hiba a szakasz hosszához mért', () => {
    const item = { kind: 'place' as const, value: 50, label: '50', min: 0, max: 100, minLabel: '0', maxLabel: '100', ticks: 10, labelTicks: true };
    expect(relError(item, 55)).toBeCloseTo(0.05);
  });
  it('beírt számok: tizedesvessző, negatív, tört, vegyes szám', () => {
    expect(parseNumberInput('2,5')).toBe(2.5);
    expect(parseNumberInput('−2.5')).toBe(-2.5);
    expect(parseNumberInput('3/4')).toBe(0.75);
    expect(parseNumberInput('-1 1/2')).toBe(-1.5);
    expect(parseNumberInput('1 000')).toBe(1000);
    expect(parseNumberInput('abc')).toBeNull();
    expect(parseNumberInput('1/0')).toBeNull();
  });
  it('magyar számformátum', () => {
    expect(fmtNum(-2.5)).toBe('−2,5');
    expect(fmtNum(12500)).toBe('12 500');
    expect(fmtNum(0.1 + 0.2)).toBe('0,3');
  });
});
