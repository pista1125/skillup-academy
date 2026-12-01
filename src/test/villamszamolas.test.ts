import { describe, expect, it } from 'vitest';
import { QUESTION_TYPES, GRADES, typesForGrade, PRESETS, TYPE_BY_ID, az, nakNek } from '@/components/math/games/villamszamolas/engine/generators';
import { checkAnswer, parseFraction, parseNumber } from '@/components/math/games/villamszamolas/engine/answerCheck';
import { createQuestionStream } from '@/components/math/games/villamszamolas/engine/stream';
import { createRng } from '@/components/math/games/villamszamolas/engine/rng';
import type { Question } from '@/components/math/games/villamszamolas/engine/types';

describe('Villámszámolás – generátorok', () => {
  it('minden évfolyamnak van legalább 6 feladattípusa', () => {
    for (const g of GRADES) expect(typesForGrade(g).length).toBeGreaterThanOrEqual(6);
  });

  it('a típusazonosítók egyediek, a presetek létező típusokra mutatnak', () => {
    const ids = QUESTION_TYPES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of PRESETS) for (const id of p.typeIds) expect(TYPE_BY_ID[id], id).toBeDefined();
  });

  it.each(QUESTION_TYPES.map((t) => [t.id, t] as const))('%s: 2000 kérdés érvényes és a saját válaszát elfogadja', (_id, type) => {
    const rng = createRng(12345);
    for (let i = 0; i < 2000; i++) {
      const q: Question = { typeId: type.id, ...type.gen(rng) };
      expect(q.prompt.length, JSON.stringify(q)).toBeGreaterThan(0);
      expect(q.prompt).not.toMatch(/NaN|undefined|Infinity/);
      expect(q.answer).not.toMatch(/NaN|undefined|Infinity/);
      expect(checkAnswer(q, q.answer), JSON.stringify(q)).toBe(true);
      if (type.grade >= 7 && type.id !== 'g8-normal-form' && type.id !== 'g8-sqrt') expect(q.kind, JSON.stringify(q)).not.toBe('decimal');
      expect(q.prompt, JSON.stringify(q)).not.toMatch(/\b(\d+)\/\1\b/); // nincs 6/6-féle tört
      if (q.kind === 'int') expect(Number.isInteger(parseNumber(q.answer)), JSON.stringify(q)).toBe(true);
      if (q.kind === 'decimal') expect(parseNumber(q.answer), JSON.stringify(q)).not.toBeNull();
      if (q.kind === 'fraction' || q.kind === 'fraction-reduced') expect(parseFraction(q.answer), JSON.stringify(q)).not.toBeNull();
      for (const acc of q.accepted ?? []) expect(checkAnswer(q, acc)).toBe(true);
    }
  });

  it('ugyanaz a seed ugyanazt a kérdéssort adja', () => {
    const ids = ['g3-mult', 'g5-angles', 'g7-equation'];
    const a = createQuestionStream(ids, 99);
    const b = createQuestionStream(ids, 99);
    for (let i = 0; i < 50; i++) expect(a()).toEqual(b());
  });

  it('nem ad kétszer egymás után ugyanolyan kérdést', () => {
    const next = createQuestionStream(['g1-add10'], 7);
    let prev = next();
    for (let i = 0; i < 300; i++) {
      const q = next();
      expect(q.prompt).not.toBe(prev.prompt);
      prev = q;
    }
  });

  it('magyar ragok és névelők', () => {
    expect(nakNek(20)).toBe('20-nak');
    expect(nakNek(84)).toBe('84-nek');
    expect(nakNek(250)).toBe('250-nek');
    expect(nakNek(300)).toBe('300-nak');
    expect(nakNek(1000)).toBe('1000-nek');
    expect(nakNek(60)).toBe('60-nak');
    expect(nakNek(13)).toBe('13-nak');
    expect([az(5), az(1), az(50), az(1200), az(6), az(15), az(120)]).toEqual(['az', 'az', 'az', 'az', 'a', 'a', 'a']);
  });
});

describe('Villámszámolás – válaszellenőrzés', () => {
  const q = (kind: Question['kind'], answer: string, accepted?: string[]): Question => ({ typeId: 't', prompt: 'p', kind, answer, accepted });

  it('egész és tizedes számok', () => {
    expect(checkAnswer(q('int', '56'), ' 56 ')).toBe(true);
    expect(checkAnswer(q('int', '-12'), '−12')).toBe(true);
    expect(checkAnswer(q('int', '45000'), '45 000')).toBe(true);
    expect(checkAnswer(q('int', '56'), '65')).toBe(false);
    expect(checkAnswer(q('int', '56'), '')).toBe(false);
    expect(checkAnswer(q('decimal', '0,35'), '0.35')).toBe(true);
    expect(checkAnswer(q('decimal', '0,35'), ',35')).toBe(true);
    expect(checkAnswer(q('decimal', '1,3'), '1,30')).toBe(true);
    expect(checkAnswer(q('decimal', '1,3'), '1,3a')).toBe(false);
  });

  it('törtek', () => {
    expect(checkAnswer(q('fraction', '5/7'), '5/7')).toBe(true);
    expect(checkAnswer(q('fraction', '1/2'), '2/4')).toBe(true);
    expect(checkAnswer(q('fraction', '1/2'), '0,5')).toBe(true);
    expect(checkAnswer(q('fraction', '3'), '6/2')).toBe(true);
    expect(checkAnswer(q('fraction', '3/10'), '3/100')).toBe(false);
    expect(checkAnswer(q('fraction-reduced', '2/3'), '2/3')).toBe(true);
    expect(checkAnswer(q('fraction-reduced', '2/3'), '4/6')).toBe(false);
  });

  it('igen/nem, szavak, római számok, relációk', () => {
    expect(checkAnswer(q('yesno', 'igen'), 'I')).toBe(true);
    expect(checkAnswer(q('yesno', 'nem'), 'igen')).toBe(false);
    expect(checkAnswer(q('word', 'tompaszög', ['tompa']), 'Tompaszog')).toBe(true);
    expect(checkAnswer(q('word', 'tompaszög', ['tompa']), 'tompa')).toBe(true);
    expect(checkAnswer(q('word', 'tompaszög', ['tompa']), 'hegyes')).toBe(false);
    expect(checkAnswer(q('word', 'páratlan'), 'paratlan')).toBe(true);
    expect(checkAnswer(q('roman', 'XIV'), 'xiv')).toBe(true);
    expect(checkAnswer(q('relation', '<'), ' < ')).toBe(true);
    expect(checkAnswer(q('relation', '<'), '>')).toBe(false);
  });
});
