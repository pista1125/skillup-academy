import type { ErrorSeed } from '../../shared/prep/ErrorLogView';
import type { ExamAttempt } from '../archive/examResults';
import { mockExamsFor } from '../mock/registry';
import { mockKey } from '../mock/types';
import { parseQuizKey, type QuizRecord } from '../progress/admissionProgress';
import { admissionQuickConfig } from '../quick/quickConfig';
import type { ExamType } from '../types';

/** A szint próbafelvételijeinek legutóbbi, feladatonként pontozott megírása. */
export function latestMockAttempts(attempts: ExamAttempt[], level: ExamType) {
  return mockExamsFor(level).flatMap((exam) => {
    const mine = attempts.filter((a) => a.examKey === mockKey(exam) && a.taskPoints && a.taskMax);
    if (mine.length === 0) return [];
    return [{ exam, attempt: mine.reduce((x, y) => (y.finishedAt > x.finishedAt ? y : x)) }];
  });
}

/**
 * Hibák a mentett eredményekből: a kvízek utolsó kitöltésének rontott kérdései és a próbafelvételik legutóbbi
 * megírásának pontvesztéses feladatai. (Az OH-feladatsorok feladatai a feladattérképpel együtt kerülnek be.)
 */
export function admissionErrorSeeds(quizzes: Record<string, QuizRecord>, attempts: ExamAttempt[], level: ExamType): ErrorSeed[] {
  const seeds: ErrorSeed[] = [];
  for (const [key, rec] of Object.entries(quizzes)) {
    const k = parseQuizKey(key);
    if (!k || k.examType !== level) continue;
    for (const q of rec.missed ?? []) {
      const id = `quiz:${k.subtopicId}:${q}`;
      // a megszűnt altémák régi kérdései nem kerülnek be
      if (admissionQuickConfig.resolve(id, level)) seeds.push({ id, subtopic: k.subtopicId, at: rec.lastAt });
    }
  }
  for (const { exam, attempt } of latestMockAttempts(attempts, level))
    exam.tasks.forEach((t, i) => {
      if (t.subtopic && (attempt.taskPoints![i] ?? 0) < attempt.taskMax![i])
        seeds.push({ id: `task:${mockKey(exam)}#${i + 1}`, subtopic: t.subtopic, at: attempt.finishedAt });
    });
  return seeds;
}
