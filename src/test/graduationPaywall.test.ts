import { describe, expect, it } from 'vitest';
import { decideGraduation, formatHuf, FREE_GRADUATION_TOPICS, FREE_MOCK_INDEX, isFreeGraduationTopic } from '@/lib/graduationPaywall';
import { graduationTopics, findSubtopic } from '@/components/math/graduation/registry';
import { gradMocksFor } from '@/components/math/graduation/mock/registry';
import { freeGradQuickConfig, gradQuickConfig } from '@/components/math/graduation/quick/quickConfig';
import { FREE_PROOF_IDS, PROOFS } from '@/components/math/graduation/oral/ProofPuzzle';
import { getLessonVideos } from '@/lib/lessonVideos';

const ctx = (o: Partial<{ on: boolean; signedIn: boolean; full: boolean; has: boolean; hasEmelt: boolean }> = {}) => ({
  signedIn: o.signedIn ?? true,
  fullAccess: o.full ?? false,
  graduation: { paywallEnabled: o.on ?? true, levels: { kozep: { hasAccess: o.has ?? false }, emelt: { hasAccess: o.hasEmelt ?? false } } },
});

describe('érettségi fizetőfal', () => {
  it('döntés', () => {
    expect(decideGraduation(false, ctx({ on: false, signedIn: false }), 'kozep')).toBe('allowed');
    expect(decideGraduation(true, ctx({ signedIn: false }), 'kozep')).toBe('login');
    expect(decideGraduation(true, ctx(), 'kozep')).toBe('allowed');
    expect(decideGraduation(false, ctx(), 'kozep')).toBe('buy');
    expect(decideGraduation(false, ctx({ signedIn: false }), 'kozep')).toBe('buy');
    expect(decideGraduation(false, ctx({ has: true }), 'kozep')).toBe('allowed');
    expect(decideGraduation(false, ctx({ full: true }), 'kozep')).toBe('allowed');
    // a szintek függetlenek
    expect(decideGraduation(false, ctx({ has: true }), 'emelt')).toBe('buy');
    expect(decideGraduation(false, ctx({ hasEmelt: true }), 'emelt')).toBe('allowed');
    expect(decideGraduation(false, ctx({ hasEmelt: true }), 'kozep')).toBe('buy');
  });

  it('az ingyenes témakörök a menü első két témaköre', () => {
    expect(graduationTopics.slice(0, 2).map((t) => t.id)).toEqual(FREE_GRADUATION_TOPICS);
  });

  it('szintenként pontosan egy ingyenes próba van', () => {
    for (const l of ['kozep', 'emelt'] as const) expect(gradMocksFor(l).filter((e) => e.index === FREE_MOCK_INDEX)).toHaveLength(1);
  });

  it('a szűkített villámteszt csak ingyenes kvízkérdést ad, és abból is van legalább 10', () => {
    for (const l of ['kozep', 'emelt'] as const) {
      const free = freeGradQuickConfig.sources(l).find((s) => s.id === 'quiz')!.items;
      const all = gradQuickConfig.sources(l).find((s) => s.id === 'quiz')!.items;
      expect(free.length).toBeGreaterThanOrEqual(10);
      expect(free.length).toBeLessThan(all.length);
      expect(free.every((i) => isFreeGraduationTopic(findSubtopic(i.subtopic)!.topic.id))).toBe(true);
    }
  });

  it('három ingyenes bizonyítás', () => {
    expect(FREE_PROOF_IDS).toHaveLength(3);
    expect(FREE_PROOF_IDS.every((id) => PROOFS.some((p) => p.id === id))).toBe(true);
  });

  it('a fizetős altémák videói a zárt mappában vannak, az ingyeneseké nem', () => {
    for (const t of graduationTopics)
      for (const s of t.subtopics)
        for (const v of getLessonVideos(s.id)) expect(v.video.startsWith('fizetos/')).toBe(!isFreeGraduationTopic(t.id));
  });

  it('ár formázása', () => expect(formatHuf(11990)).toBe('11\u00a0990 Ft'));
});
