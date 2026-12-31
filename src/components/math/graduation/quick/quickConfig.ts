import { mcItem, type QuickItem, type QuickTestConfig } from '../../shared/prep/QuickTest';
import { pdfUrl } from '../archive/ohExams';
import { gradErrorLog } from '../errorLog/errorLog';
import { findSubtopic, graduationTopics, subtopicNumber, visibleSubtopics } from '../registry';
import { OH_QUICK, examShortTitle, parseExamKey, taskRef, type OhQuickItem } from '../taskMap/ohTaskMap';
import type { GradLevel } from '../types';
import { isFreeGraduationTopic } from '@/lib/graduationPaywall';

const ohItem = (item: OhQuickItem): QuickItem => ({
  kind: 'oh',
  id: `oh:${item.id}`,
  subtopic: item.subtopic,
  seconds: Math.max(60, item.points * 75),
  item,
});

const quizItems = (level: GradLevel, freeOnly: boolean): QuickItem[] =>
  graduationTopics
    .filter((t) => !freeOnly || isFreeGraduationTopic(t.id))
    .flatMap((t) =>
      visibleSubtopics(t, level).flatMap((s) => {
        const set = s.practiceQuiz?.[level];
        return set ? [...set.easy, ...set.medium].map((q) => mcItem(s.id, q)) : [];
      }),
    );

const sourcesFor = (freeOnly: boolean) => (level: GradLevel) => {
  const quiz = quizItems(level, freeOnly);
  const quizSource = { id: 'quiz', label: 'Gyakorló kvízek', desc: 'Feleletválasztós kérdések a kész altémákból.', items: quiz };
  if (level === 'emelt') return [quizSource];
  const oh = OH_QUICK.map(ohItem);
  return [
    { id: 'oh', label: 'Érettségi I. rész', desc: 'Valódi OH-feladatok 2020–2026-ból, számmal felelsz.', items: oh },
    quizSource,
    { id: 'mixed', label: 'Vegyes', desc: 'A kettő együtt.', items: [...oh, ...quiz] },
  ];
};

/** Az érettségi villámteszt és hibanapló kérdésforrásai: a középszintű OH-feladatsorok I. része és a gyakorló kvízek (könnyű, közepes). */
export const gradQuickConfig: QuickTestConfig<GradLevel> = {
  historyKey: 'diakzona_grad_quicktest_history',
  intro:
    'Rövid, időre menő vegyes feladatsor, mint az írásbeli első része. A feladatok vegyesen jönnek a témakörökből, és csak a végén derül ki, melyik lett jó.',
  sources: sourcesFor(false),
  resolve: (id, level) => {
    if (id.startsWith('oh:')) {
      const item = OH_QUICK.find((q) => `oh:${q.id}` === id);
      return item ? ohItem(item) : null;
    }
    if (id.startsWith('quiz:')) {
      const [, subId, qId] = id.split(':');
      const set = findSubtopic(subId)?.subtopic.practiceQuiz?.[level];
      const q = set && [...set.easy, ...set.medium, ...set.hard].find((x) => x.id === qId);
      return q ? mcItem(subId, q) : null;
    }
    return null;
  },
  subtopicLabel: (id) => {
    const f = findSubtopic(id);
    return f ? `${subtopicNumber(f.topic, f.subtopic)} ${f.subtopic.shortTitle ?? f.subtopic.title}` : null;
  },
  subtopicOrder: () => graduationTopics.flatMap((t) => t.subtopics.map((s) => s.id)),
  ohLink: (item) => ({
    href: pdfUrl(parseExamKey(item.exam), 'ut'),
    label: `OH ${examShortTitle(item.exam)}, ${taskRef(item.n, '')} feladat – útmutató`,
  }),
  note: (level) => (level === 'emelt' ? 'Emelt szinten nincs rövid válaszos rész, ezért itt a gyakorló kvízek kérdései jönnek.' : undefined),
  log: gradErrorLog,
};

/** Vásárlás nélkül: a kvízkérdések csak az ingyenes témakörökből jönnek (az OH-feladatok mind maradnak). */
export const freeGradQuickConfig: QuickTestConfig<GradLevel> = { ...gradQuickConfig, sources: sourcesFor(true) };
