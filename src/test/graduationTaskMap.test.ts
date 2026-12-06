import { describe, expect, it } from 'vitest';
import { graduationTopics } from '@/components/math/graduation/registry';
import { taskMaxima } from '@/components/math/graduation/archive/ohExams';
import { parseExamKey } from '@/components/math/graduation/taskMap/ohTaskMap';
import data from '@/components/math/graduation/taskMap/ohTaskMap.json';
import { isCorrect, parseNumber, type QuickItem } from '@/components/math/graduation/quick/QuickTest';

type Raw = { exams: Record<string, { n: number; p: { pt: number; st: string[] }[] }[]>; quick: { id: string; subtopic: string; kind: string; answer: string; choices?: string[] }[] };
const D = data as unknown as Raw;
const subIds = new Set(graduationTopics.flatMap((t) => t.subtopics.map((s) => s.id)));

describe('feladattérkép adatai', () => {
  it('minden altéma-azonosító létezik, a részpontok összege egyezik az útmutatóval', () => {
    for (const [key, tasks] of Object.entries(D.exams)) {
      const max = taskMaxima(parseExamKey(key))!;
      expect(tasks.length, key).toBe(max.length);
      for (const t of tasks) {
        expect(t.p.reduce((s, p) => s + p.pt, 0), `${key} ${t.n}`).toBe(max[t.n - 1]);
        for (const p of t.p) for (const s of p.st) expect(subIds.has(s), `${key} ${t.n}: ${s}`).toBe(true);
      }
    }
  });
  it('a villámteszt-kérdések válasza értelmezhető', () => {
    for (const q of D.quick) {
      expect(subIds.has(q.subtopic), q.id).toBe(true);
      if (q.kind === 'number') expect(parseNumber(q.answer), q.id).not.toBeNull();
      else expect(q.choices, q.id).toContain(q.answer);
    }
  });
});

describe('villámteszt válaszellenőrzés', () => {
  const item = (answer: string, tolerance?: number): QuickItem => ({
    kind: 'oh',
    id: 't',
    subtopic: 'x',
    seconds: 60,
    item: { id: 't', exam: '2024_maj_kozep', n: 1, label: '', prompt: '', kind: 'number', answer, points: 2, subtopic: 'x', tolerance },
  });
  it('tizedesvessző, tört, mértékegység', () => {
    expect(parseNumber('3,5')).toBe(3.5);
    expect(parseNumber(' 3/4 ')).toBe(0.75);
    expect(parseNumber('7 cm')).toBe(7);
    expect(parseNumber('-12')).toBe(-12);
    expect(parseNumber('abc')).toBeNull();
    expect(parseNumber('1/0')).toBeNull();
  });
  it('pontos és tűréses egyezés', () => {
    expect(isCorrect(item('0.25'), '1/4')).toBe(true);
    expect(isCorrect(item('7'), '7,0')).toBe(true);
    expect(isCorrect(item('7'), '7.1')).toBe(false);
    expect(isCorrect(item('3.14', 0.01), '3,141')).toBe(true);
    expect(isCorrect(item('7'), null)).toBe(false);
    expect(isCorrect(item('0.333', 0.005), '33%')).toBe(true);
    expect(isCorrect(item('0.333', 0.005), '0,33')).toBe(true);
  });
});
