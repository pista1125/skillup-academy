import { existsSync, readFileSync } from 'node:fs';
import type { FC } from 'react';
import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { GradeViewProps } from '@/components/math/views/types';
import videos from '@/data/lessonVideos.json';

vi.mock('@/hooks/useQuizProgress', () => ({ useQuizProgress: () => ({ getTopicProgress: () => ({}) }) }));

/** Leckék száma évfolyamonként (2–12.); minden leckéhez két videókártya tartozik. */
const LESSONS: Record<number, number> = { 2: 51, 3: 77, 4: 57, 5: 84, 6: 64, 7: 74, 8: 52, 9: 73, 10: 79, 11: 86, 12: 49 };
const GRADES = Object.keys(LESSONS).map(Number);

const read = (path: string) => readFileSync(path, 'utf8');
const viewSource = (grade: number) => read(`src/components/math/views/Grade${grade}View.tsx`);

/** activityType → a megnyíló tananyag documentId-ja, a forrásfájlokból */
function theoryDocumentIds(grade: number) {
  const activities = read(`src/components/math/activities/Grade${grade}Activities.tsx`);
  const sources: Record<string, string> = {};
  for (const [, component, path] of activities.matchAll(/const (\w+)\s*=\s*lazy\(\s*\(\)\s*=>\s*import\(\s*['"]@\/([^'"]+)['"]/g)) {
    sources[component] = `src/${path}.tsx`;
  }
  const ids: Record<string, string | undefined> = {};
  for (const [, activity, component] of activities.matchAll(/activityType === '([\w-]+-theory)'[^(<]*\(\s*<(\w+)/g)) {
    const file = sources[component];
    if (file && existsSync(file)) ids[activity] = read(file).match(/documentId="([^"]+)"/)?.[1] ?? 'HIÁNYZIK';
  }
  return ids;
}

/** Leckénként a videókártyák azonosítói és a tananyag activityType-ja. */
const lessonsOf = (grade: number) =>
  (viewSource(grade).match(/<section[\s>][\s\S]*?<\/section>/g) ?? [])
    .map((s) => ({
      activity: s.match(/onActivitySelect\('([^']+-theory)'/)?.[1],
      videoIds: [...s.matchAll(/<LessonVideoCards lessonId="([^"]+)"/g)].map((m) => m[1]),
    }))
    .filter((l) => l.activity !== undefined);

afterEach(cleanup);

describe('Videókártyák a 2–12. évfolyam leckéinél', () => {
  it.each(GRADES)('%i. évfolyam: magyarázat → tananyag → gyakorlás → kvíz', async (grade) => {
    const module = (await import(`../components/math/views/Grade${grade}View.tsx`)) as Record<string, FC<GradeViewProps>>;
    const View = module[`Grade${grade}View`];
    const topics = [...new Set([...viewSource(grade).matchAll(/topicId === '([^']+)'/g)].map((m) => m[1]))];
    const lessons = new Set<string>(); // egy témakörnek két azonosítója is lehet (7. évf. százalékszámítás)
    for (const topicId of topics) {
      const { container } = render(
        <View topicId={topicId} activeSubSectionId={null} selectedGrade={null} onActivitySelect={() => {}} />,
      );
      for (const section of container.querySelectorAll('section')) {
        const cards = [...section.querySelectorAll('button')].filter((b) => b.querySelector('h4'));
        if (cards.length === 1) continue; // még kidolgozatlan témakör egyetlen „Hamarosan” kártyája
        lessons.add(section.querySelector('[id]')!.id);
        expect(cards).toHaveLength(4);
        expect(cards[0].textContent).toContain('Videós magyarázat');
        expect(cards[2].textContent).toContain('Videós gyakorlás');
        for (const card of [cards[0], cards[2]]) {
          expect(card.disabled).toBe(card.textContent?.includes('Hamarosan érkezik'));
        }
      }
      cleanup();
    }
    expect(lessons.size).toBe(LESSONS[grade]);
  });

  it.each(GRADES)('%i. évfolyam: a kártyák a saját leckéjük tananyagához vannak kötve', (grade) => {
    const docIds = theoryDocumentIds(grade);
    for (const { activity, videoIds } of lessonsOf(grade)) {
      expect(videoIds, activity).toHaveLength(2);
      expect(videoIds[0], activity).toBe(videoIds[1]);
      // kidolgozatlan tananyagnál (5–6. évf. év végi összefoglalás) nincs mihez hasonlítani
      if (docIds[activity!]) expect(videoIds[0], activity).toBe(docIds[activity!]);
    }
  });

  it('minden lecke azonosítója egyedi, és minden évfolyamos videó egy leckéhez tartozik', () => {
    const ids = GRADES.flatMap((g) => lessonsOf(g).map((l) => l.videoIds[0]));
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of Object.keys(videos).filter((k) => k.startsWith('grade-'))) expect(ids).toContain(id);
  });
});
