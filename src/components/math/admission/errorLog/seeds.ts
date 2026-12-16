import type { ErrorSeed } from '../../shared/prep/ErrorLogView';
import type { ExamAttempt } from '../archive/examResults';
import { mockExamsFor } from '../mock/registry';
import { mockKey } from '../mock/types';
import { parseQuizKey, type QuizRecord } from '../progress/admissionProgress';
import { admissionQuickConfig } from '../quick/quickConfig';
import { mappedExams, taskInfo } from '../taskMap/ohTaskMap';
import type { ExamType } from '../types';

const latest = (attempts: ExamAttempt[]) => attempts.reduce((x, y) => (y.finishedAt > x.finishedAt ? y : x));

/** A szint OH-feladatsorainak legutóbbi, feladatonként pontozott megírása (kulcs: „M8_2025_1”). */
export function latestOhAttempts(attempts: ExamAttempt[], level: ExamType) {
  return mappedExams(level).flatMap((key) => {
    const mine = attempts.filter((a) => a.examKey === key && a.taskPoints && a.taskMax);
    return mine.length ? [{ key, attempt: latest(mine) }] : [];
  });
}

/** A szint próbafelvételijeinek legutóbbi, feladatonként pontozott megírása. */
export function latestMockAttempts(attempts: ExamAttempt[], level: ExamType) {
  return mockExamsFor(level).flatMap((exam) => {
    const mine = attempts.filter((a) => a.examKey === mockKey(exam) && a.taskPoints && a.taskMax);
    return mine.length ? [{ exam, attempt: latest(mine) }] : [];
  });
}

/**
 * Hibák a mentett eredményekből: a kvízek utolsó kitöltésének rontott kérdései, valamint a próbafelvételik és az
 * OH-feladatsorok legutóbbi megírásának pontvesztéses feladatai.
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
  for (const { key, attempt } of latestOhAttempts(attempts, level))
    attempt.taskPoints!.forEach((p, i) => {
      const info = taskInfo(key, i + 1);
      if (info && p < attempt.taskMax![i]) seeds.push({ id: `task:${key}#${i + 1}`, subtopic: info.subtopic, at: attempt.finishedAt });
    });
  return seeds;
}
