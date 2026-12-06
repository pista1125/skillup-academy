import { expect, it } from 'vitest';
import { findSubtopic } from '@/components/math/graduation/registry';
import { isEmeltOnly } from '@/components/math/graduation/types';
import { FIXIT_ITEMS } from '@/components/math/graduation/fixit/GradFixIt';

// Ha elbukik: javítsd a scratch/erettsegi/fixit/out/*.json-t, majd: node scratch/erettsegi/fixit/build-fixit.mjs
it('a „Javítsd ki!” feladatai létező altémákra mutatnak, és szerkezetileg épek', () => {
  const ids = new Set<string>();
  for (const it of FIXIT_ITEMS) {
    expect(ids.has(it.id), `ismétlődő: ${it.id}`).toBe(false);
    ids.add(it.id);
    const f = findSubtopic(it.subtopic);
    expect(f, `${it.id}: ismeretlen altéma`).toBeTruthy();
    if (isEmeltOnly(f!.subtopic.levels) || isEmeltOnly(f!.topic.levels)) expect(it.levels, it.id).toEqual(['emelt']);
    expect(it.wrongStep).toBeGreaterThanOrEqual(0);
    expect(it.wrongStep).toBeLessThan(it.steps.length);
    expect(it.options).toHaveLength(3);
    expect([0, 1, 2]).toContain(it.correctOption);
  }
});
