import { mcItem, type OhQuickItem, type QuickItem, type QuickTestConfig } from '../../shared/prep/QuickTest';
import { admissionErrorLog } from '../errorLog/errorLog';
import { topicsForLevel } from '../examFormat';
import { admissionTopics } from '../registry';
import { subtopicInfo } from '../subtopicIndex';
import { taskRef } from '../../shared/prep/taskMap';
import { OH_QUICK, ohLongTitle, ohPdf, parseOhKey } from '../taskMap/ohTaskMap';
import { ohCode } from '../archive/ohExams';
import type { ExamType } from '../types';

/** Egy kérdésre jutó idő másodpercben: a kisebbeknek több. */
const SECONDS: Record<ExamType, number> = { '9-osztaly': 60, '6-osztaly': 75, '8-osztaly': 90 };

/** Ennél több pontot érő (hosszú szöveges) OH-feladat nem kerül a villámtesztbe. */
const QUICK_MAX_POINTS = 3;

const ohItem = (item: OhQuickItem, level: ExamType): QuickItem => ({
  kind: 'oh',
  id: `oh:${item.id}`,
  subtopic: item.subtopic,
  seconds: SECONDS[level] + (item.points - 1) * 30,
  item,
});

/** A felvételi villámteszt és hibanapló kérdésforrásai: a központi írásbelik rövid kérdései és a gyakorló kvízek (könnyű, közepes). */
export const admissionQuickConfig: QuickTestConfig<ExamType> = {
  historyKey: 'diakzona_admission_quicktest_history',
  intro: 'Rövid, időre menő feladatsor vegyes témákból. Bármelyik kérdésre visszaléphetsz, és a végén derül ki, melyik lett jó.',
  sources: (level) => {
    const oh = OH_QUICK.filter((q) => q.points <= QUICK_MAX_POINTS && parseOhKey(q.exam).code === ohCode(level)).map((q) => ohItem(q, level));
    const quiz = topicsForLevel(level).flatMap(({ subs }) =>
      subs.flatMap((s) => {
        const set = s.practiceQuiz?.[level];
        return set ? [...set.easy, ...set.medium].map((q) => mcItem(s.id, q, SECONDS[level])) : [];
      }),
    );
    return [
      { id: 'oh', label: 'Igazi felvételi kérdések', desc: 'Rövid kérdések a 2020–2026-os központi írásbelikből.', items: oh },
      { id: 'quiz', label: 'Gyakorló kvízek', desc: 'Feleletválasztós kérdések az összes témakörből.', items: quiz },
      { id: 'mixed', label: 'Vegyes', desc: 'A kettő együtt.', items: [...oh, ...quiz] },
    ];
  },
  resolve: (id, level) => {
    if (id.startsWith('oh:')) {
      const item = OH_QUICK.find((q) => `oh:${q.id}` === id);
      return item ? ohItem(item, level) : null;
    }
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
  ohLink: (item) => ({ href: ohPdf(item.exam, 'ut'), label: `${ohLongTitle(item.exam)}, ${taskRef(item.n, '')} feladat – útmutató` }),
  large: (level) => level === '8-osztaly',
  log: admissionErrorLog,
};
