import { expect, it } from 'vitest';
import { mathTopics } from '@/data/mathTopics';
import { getGradeSubsections } from '@/components/math/views/gradeSectionsConfig';
import { graduationTopics } from '@/components/math/graduation/registry';
import links from '@/components/math/graduation/gradeLinks.json';

// Ha elbukik: egy lecke vagy altéma azonosítója/címe változott → frissítsd a párosítást és generáld újra:
// npx vite-node scratch/erettsegi/links/dump.ts && node scratch/erettsegi/links/build-links.mjs
type L = { grade: number; topicId: string; topicTitle: string; sectionId: string; title: string };
const LEVEL: Record<number, string> = { 9: 'high-1', 10: 'high-2', 11: 'high-3', 12: 'high-4' };

it('az érettségi „Hol tanultad?” linkjei létező altémákra és évfolyamleckékre mutatnak', () => {
  const subIds = new Set(graduationTopics.flatMap((t) => t.subtopics.map((s) => s.id)));
  for (const [sub, list] of Object.entries(links as Record<string, L[]>)) {
    expect(subIds.has(sub), `ismeretlen altéma: ${sub}`).toBe(true);
    for (const l of list) {
      const topic = getGradeSubsections(LEVEL[l.grade], mathTopics).find((t) => t.id === l.topicId);
      expect(topic, `ismeretlen témakör: ${l.topicId}`).toBeTruthy();
      const sec = topic!.subsections?.find((s) => s.id === l.sectionId);
      expect(sec, `ismeretlen lecke: ${l.sectionId}`).toBeTruthy();
      expect(sec!.label.replace(/^\d+\.\s*/, '')).toBe(l.title);
    }
  }
});
