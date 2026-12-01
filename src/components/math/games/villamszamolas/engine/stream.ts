import type { Question } from './types';
import { createRng } from './rng';
import { TYPE_BY_ID } from './generators';

/**
 * Determinisztikus kérdéssor: ugyanazzal a seeddel és típuslistával mindenki
 * ugyanazokat a kérdéseket kapja ugyanabban a sorrendben.
 */
export function createQuestionStream(typeIds: string[], seed: number): () => Question {
  const types = typeIds.map((id) => TYPE_BY_ID[id]).filter(Boolean);
  if (types.length === 0) throw new Error('Nincs kiválasztott feladattípus.');
  const rng = createRng(seed);
  let last = '';
  return () => {
    for (let attempt = 0; attempt < 8; attempt++) {
      const type = types[Math.floor(rng() * types.length)];
      const q: Question = { typeId: type.id, ...type.gen(rng) };
      if (q.prompt !== last || attempt === 7) {
        last = q.prompt;
        return q;
      }
    }
    throw new Error('unreachable');
  };
}
