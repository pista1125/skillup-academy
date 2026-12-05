import { getBaseIndex } from '@/lib/search/searchIndex';
import { admissionTopics } from '@/components/math/admission/registry';
import { ALL_EXAM_TYPES, EXAM_TYPE_LABEL, hasContent, isForLevel, type ExamType } from '@/components/math/admission/types';
import { OH_EXAMS, examKey, ohCode, roundLabel } from '@/components/math/admission/archive/ohExams';
import { MOCK_EXAMS } from '@/components/math/admission/mock/registry';
import { mockKey } from '@/components/math/admission/mock/types';
import type { AssignmentItem } from './assignmentService';
import { subtopicAvailable, subtopicInfo } from '@/components/math/admission/subtopicIndex';
import { findSubtopic, graduationTopics, subtopicNumber, visibleSubtopics } from '@/components/math/graduation/registry';
import { hasContent as gradHasContent, type GradLevel } from '@/components/math/graduation/types';

/** A kiosztható elemek katalógusa a tanári választóhoz. */

export interface LessonOption {
  gradeNum: number;
  gradeLabel: string;
  topicTitle: string;
  item: Extract<AssignmentItem, { kind: 'lesson' }>;
}

/** Évfolyamos leckék – ugyanabból a konfigurációból, amit a kereső és az évfolyamoldal oldalsávja használ. */
export function lessonOptions(): LessonOption[] {
  return getBaseIndex()
    .filter((e) => e.kind === 'lesson' && e.gradeNum && e.topicId)
    .map((e) => {
      // id: lesson:<slug>:<alszekció>; path: /<slug>/<témakör>?szekcio=<alszekció>
      const [, slug, ...rest] = e.id.split(':');
      const section = rest.join(':');
      const [gradeLabel, topicTitle] = (e.subtitle ?? '').split(' › ');
      return {
        gradeNum: e.gradeNum!,
        gradeLabel: gradeLabel ?? '',
        topicTitle: topicTitle ?? '',
        item: { kind: 'lesson' as const, lessonKey: `${slug}/${e.topicId}/${section}`, path: e.path, title: e.title, subtitle: e.subtitle },
      };
    });
}

export interface AdmissionQuizOption {
  topicTitle: string;
  /** az altéma fix sorszáma, pl. „2.1” */
  number: string;
  subtopicId: string;
  title: string;
  hasQuiz: boolean;
}

export function admissionQuizOptions(examType: ExamType): AdmissionQuizOption[] {
  return admissionTopics.flatMap((t) =>
    t.subtopics
      .filter((s) => hasContent(s) && isForLevel(s.levels, examType))
      .map((s) => ({ topicTitle: t.title, number: subtopicInfo(s.id)?.number ?? '', subtopicId: s.id, title: s.shortTitle ?? s.title, hasQuiz: !!s.practiceQuiz?.[examType] })),
  );
}

/** Érettségi kvízek a szinten: csak a kész (kvízzel rendelkező) altémák. */
export function graduationQuizOptions(level: GradLevel): AdmissionQuizOption[] {
  return graduationTopics.flatMap((t) =>
    visibleSubtopics(t, level)
      .filter((s) => gradHasContent(s) && !!s.practiceQuiz?.[level])
      .map((s) => ({ topicTitle: t.title, number: subtopicNumber(t, s), subtopicId: s.id, title: s.shortTitle ?? s.title, hasQuiz: true })),
  );
}

/** Az érettségi kvíz nehézségi szintjei (a 3. az „Érettségi szint”). */
const GRAD_LEVEL_NAMES = { 1: 'könnyű', 2: 'közepes', 3: 'érettségi' } as const;
export const gradDifficultyName = (l: 1 | 2 | 3) => GRAD_LEVEL_NAMES[l];

export function mockOptions(examType: ExamType) {
  return MOCK_EXAMS.filter((e) => e.examType === examType)
    .sort((a, b) => a.index - b.index)
    .map((e) => ({ examKey: mockKey(e), title: `${e.index}. próbafelvételi (${EXAM_TYPE_LABEL[examType]})` }));
}

export function ohOptions(examType: ExamType) {
  const code = ohCode(examType);
  return OH_EXAMS.map((e) => ({ examKey: examKey(code, e), title: `OH ${e.year}, ${roundLabel(e.round).toLowerCase()} (${EXAM_TYPE_LABEL[examType]})` }));
}

export { ALL_EXAM_TYPES, EXAM_TYPE_LABEL };

const LEVEL_NAMES = { 1: 'könnyű', 2: 'közepes', 3: 'nehéz' } as const;
export const levelName = (l: 1 | 2 | 3) => LEVEL_NAMES[l];

/**
 * Már nem teljesíthető elem: régi felvételis kvízkiosztás, amelynek altémája most átdolgozás alatt áll („Hamarosan”),
 * vagy megszűnt. A diák „Átdolgozás alatt” jelzést kap link helyett, a tanár figyelmeztetést.
 */
export const itemUnavailable = (item: AssignmentItem): boolean =>
  (item.kind === 'admission-quiz' && !subtopicAvailable(item.subtopicId)) ||
  (item.kind === 'graduation-quiz' && !findSubtopic(item.subtopicId)?.subtopic.practiceQuiz?.[item.gradLevel]);
