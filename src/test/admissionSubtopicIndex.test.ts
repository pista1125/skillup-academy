import { describe, expect, it } from 'vitest';
import { subtopicInfo, subtopicLabel, subtopicAvailable, allSubtopicInfos } from '@/components/math/admission/subtopicIndex';
import { itemUnavailable, admissionQuizOptions } from '@/components/assignments/catalog';
import { admissionTopics } from '@/components/math/admission/registry';

describe('felvételi altéma-index', () => {
  it('11 témakör, minden altéma-id egyedi, a sorszám fix hely', () => {
    expect(admissionTopics).toHaveLength(11);
    const ids = allSubtopicInfos().map((i) => i.sub.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(subtopicInfo('a-frac-ertelmezes')?.number).toBe('2.1');
    expect(subtopicInfo('a-alg-mozgas')?.number).toBe('4.8');
    expect(subtopicLabel('a-num-kerekites')).toBe('3.2 Kerekítés és becslés');
    expect(subtopicLabel('a-num-tobbszoros')).toBe('Többszörös (régi tananyag)');
  });
  it('minden altéma elérhető (nincs Hamarosan), az ismeretlen/régi id-t a kiosztás jelzi', () => {
    expect(subtopicAvailable('a-frac-ertelmezes')).toBe(true);
    expect(subtopicAvailable('a-num-tortek')).toBe(true);
    expect(subtopicAvailable('a-stat-valoszinuseg')).toBe(true);
    expect(allSubtopicInfos().filter((i) => i.sub.comingSoon)).toHaveLength(0);
    expect(subtopicAvailable('a-num-tobbszoros')).toBe(false);
    const item = { kind: 'admission-quiz', examType: '9-osztaly', subtopicId: 'a-num-tobbszoros', level: 2, title: 'x' } as const;
    expect(itemUnavailable(item)).toBe(true);
    expect(itemUnavailable({ ...item, subtopicId: 'a-frac-ertelmezes' })).toBe(false);
  });
  it('a kiosztás-választó csak kész altémákat ad, sorszámmal', () => {
    const opts = admissionQuizOptions('9-osztaly');
    expect(opts.every((o) => subtopicAvailable(o.subtopicId) && /^\d+\.\d+$/.test(o.number))).toBe(true);
  });
});

import { TOPIC_NAMES } from '@/components/math/admission/mock/types';
it('a próbafelvételi témakörnevei egyeznek a menüvel', () => {
  admissionTopics.forEach((t, i) => expect(`${i + 1}. ${TOPIC_NAMES[i + 1]}`).toBe(t.title));
});
