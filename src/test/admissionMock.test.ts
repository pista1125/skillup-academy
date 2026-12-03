import { describe, expect, it } from 'vitest';
import { parseNumber, parsePoint, scoreAnswer } from '@/components/math/admission/mock/check';
import { MOCK_EXAMS } from '@/components/math/admission/mock/registry';
import { examMax } from '@/components/math/admission/mock/types';
import { admissionTopics } from '@/components/math/admission/registry';

describe('próbafelvételi – válaszellenőrzés', () => {
  it('számalakok', () => {
    expect(parseNumber('1 200')).toBe(1200);
    expect(parseNumber('12,5')).toBe(12.5);
    expect(parseNumber('−3')).toBe(-3);
    expect(parseNumber('19/12')).toBeCloseTo(19 / 12);
    expect(parseNumber('1 7/12')).toBeCloseTo(19 / 12);
    expect(parseNumber('235 000')).toBe(235000);
    expect(parseNumber('70°')).toBe(70);
    expect(parseNumber('32,5%')).toBe(32.5);
    expect(parseNumber('2700 dm³')).toBe(2700);
    expect(parseNumber('abc')).toBeNull();
  });
  it('pontok', () => {
    expect(parsePoint('(3; -1)')).toEqual([3, -1]);
    expect(parsePoint('(0; -0,5)')).toEqual([0, -0.5]);
    expect(parsePoint('-3, -1')).toEqual([-3, -1]);
  });
  it('felsorolás: részpont és levonás', () => {
    const a = { kind: 'set' as const, values: [145, 415, 451, 541] };
    expect(scoreAnswer(a, '145, 415, 451, 541', 4).points).toBe(4);
    expect(scoreAnswer(a, '541; 145', 4).points).toBe(2);
    expect(scoreAnswer(a, '145 415 451 541 154', 4).points).toBe(3);
    expect(scoreAnswer(a, '154', 4).points).toBe(0);
    const t = { kind: 'set' as const, values: ['Szeleburdi család', 'Az emlékek őre'] };
    expect(scoreAnswer(t, 'az emlékek őre; Szeleburdi család', 2).points).toBe(2);
    const codes = { kind: 'set' as const, values: ['ABCD', 'DCBA'] };
    expect(scoreAnswer(codes, 'A-B-C-D, D–C–B–A', 2).points).toBe(2);
  });
});

describe('próbafelvételi – feladatsorok szerkezete', () => {
  for (const e of MOCK_EXAMS) {
    it(`${e.id}: 10 feladat, 50 pont, egyező javítókulcsok`, () => {
      expect(e.tasks).toHaveLength(10);
      expect(examMax(e)).toBe(50);
      for (const t of e.tasks) {
        expect(t.topic).toBeGreaterThanOrEqual(1);
        expect(t.topic).toBeLessThanOrEqual(11);
        for (const it of t.items) {
          if (it.answer.kind === 'self') expect(it.answer.rubric.reduce((s, r) => s + r.points, 0)).toBe(it.points);
          if (it.answer.kind === 'choice') expect(it.answer.correct).toBeLessThan(it.answer.options.length);
          if (it.answer.kind === 'set') expect(it.answer.values.length * (it.answer.perCorrect ?? 1)).toBeGreaterThanOrEqual(it.points);
        }
        expect(new Set(t.items.map((i) => i.id)).size).toBe(t.items.length);
      }
    });
  }
});

describe('próbafelvételi – linkek a tananyaghoz', () => {
  it('minden feladat a saját témakörének egy létező altémájára mutat', () => {
    for (const e of MOCK_EXAMS)
      e.tasks.forEach((t, i) => {
        const ids = new Set(admissionTopics[t.topic - 1].subtopics.map((s) => s.id));
        expect(ids.has(t.subtopic ?? ''), `${e.id} ${i + 1}. (${t.badge}, ${t.topic}. témakör) → ${t.subtopic}`).toBe(true);
      });
  });
});
