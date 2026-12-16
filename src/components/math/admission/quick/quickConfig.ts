import { mcItem, type QuickTestConfig } from '../../shared/prep/QuickTest';
import { admissionErrorLog } from '../errorLog/errorLog';
import { topicsForLevel } from '../examFormat';
import { admissionTopics } from '../registry';
import { subtopicInfo } from '../subtopicIndex';
import type { ExamType } from '../types';

/** Egy kérdésre jutó idő másodpercben: a kisebbeknek több. */
const SECONDS: Record<ExamType, number> = { '9-osztaly': 60, '6-osztaly': 75, '8-osztaly': 90 };

/** A felvételi villámteszt és hibanapló kérdésforrása: a gyakorló kvízek (a villámtesztben a könnyű és a közepes kérdések). */
export const admissionQuickConfig: QuickTestConfig<ExamType> = {
  historyKey: 'diakzona_admission_quicktest_history',
  intro: 'Rövid, időre menő feladatsor vegyes témákból. Bármelyik kérdésre visszaléphetsz, és a végén derül ki, melyik lett jó.',
  sources: (level) => [
    {
      id: 'quiz',
      label: 'Gyakorló kvízek',
      desc: 'Feleletválasztós kérdések az összes témakörből.',
      items: topicsForLevel(level).flatMap(({ subs }) =>
        subs.flatMap((s) => {
          const set = s.practiceQuiz?.[level];
          return set ? [...set.easy, ...set.medium].map((q) => mcItem(s.id, q, SECONDS[level])) : [];
        }),
      ),
    },
  ],
  resolve: (id, level) => {
    const m = id.match(/^quiz:([^:]+):(.+)$/);
    if (!m) return null;
    const set = subtopicInfo(m[1])?.sub.practiceQuiz?.[level];
    const q = set && [...set.easy, ...set.medium, ...set.hard].find((x) => x.id === m[2]);
    return q ? mcItem(m[1], q, SECONDS[level]) : null;
  },
  subtopicLabel: (id) => {
    const i = subtopicInfo(id);
    return i ? `${i.number} ${i.title}` : null;
  },
  subtopicOrder: () => admissionTopics.flatMap((t) => t.subtopics.map((s) => s.id)),
  large: (level) => level === '8-osztaly',
  log: admissionErrorLog,
};
