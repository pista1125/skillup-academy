import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/firebase', () => ({ db: {} }));

import { cleanTotoData, deleteTotoPreset, saveTotoPreset, subscribeTotoPresets, type TotoPreset } from '@/components/math/tools/toto/presets';

const q = (question: string, c = 0) => ({ question, options: ['a', 'b', 'c'], correctAnswerIndex: c, randomLetters: ['K', 'L', 'M'] });

describe('Totó – mentett totók', () => {
  beforeEach(() => localStorage.clear());

  it('betöltéskor helyrehozza a hiányos vagy hibás adatot', () => {
    const d = cleanTotoData({
      title: 'Teszt', solutionWord: 'ALMA', isTopToBottom: false, groupCount: 9,
      questions: [{ question: 'Mennyi $2^3$?', options: ['8', 6], correctAnswerIndex: 5 }, null],
    });
    expect(d.groupCount).toBe(2);
    expect(d.isTopToBottom).toBe(false);
    expect(d.questions).toHaveLength(2);
    expect(d.questions[0]).toEqual({ question: 'Mennyi $2^3$?', options: ['8', '', ''], correctAnswerIndex: 0, randomLetters: ['A', 'A', 'A'] });
    expect(d.questions[1].options).toEqual(['', '', '']);
    expect(cleanTotoData(undefined).questions).toEqual([]);
  });

  it('bejelentkezés nélkül a böngészőbe ment, felülír és töröl', async () => {
    let list: TotoPreset[] = [];
    const stop = subscribeTotoPresets(null, (l) => { list = l; });
    const data = { title: 'Hatványozás', questions: [q('1?'), q('2?', 2)], solutionWord: 'OK', isTopToBottom: true, groupCount: 2 };
    const id = await saveTotoPreset(null, { name: 'Zöld', data });
    await saveTotoPreset(null, { name: 'Alma', data });
    expect(list.map((p) => p.name)).toEqual(['Alma', 'Zöld']);
    await saveTotoPreset(null, { id, name: 'Zöld', data: { ...data, groupCount: 4, questions: [q('új?', 1)] } });
    const z = list.find((p) => p.id === id)!;
    expect(list).toHaveLength(2);
    expect(z.groupCount).toBe(4);
    expect(z.questions.map((x) => x.question)).toEqual(['új?']);
    expect(z.questions[0].randomLetters).toEqual(['K', 'L', 'M']);
    await deleteTotoPreset(null, id);
    expect(list.map((p) => p.name)).toEqual(['Alma']);
    stop();
  });
});
