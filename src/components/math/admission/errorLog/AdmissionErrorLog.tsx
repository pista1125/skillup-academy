import { useMemo } from 'react';
import { ErrorLogView, type TaskInfo } from '../../shared/prep/ErrorLogView';
import type { ExamAttempt } from '../archive/examResults';
import { mockExamsFor } from '../mock/registry';
import { mockKey } from '../mock/types';
import type { QuizRecord } from '../progress/admissionProgress';
import { admissionQuickConfig } from '../quick/quickConfig';
import type { ExamType } from '../types';
import { admissionErrorSeeds, latestMockAttempts } from './seeds';

/** A felvételi hibanaplója: kvíz- és villámteszthibák, valamint a próbafelvételik pontvesztéses feladatai. */
export function AdmissionErrorLog({
  level,
  quizzes,
  attempts,
  onOpenSubtopic,
  onOpenMock,
}: {
  level: ExamType;
  quizzes: Record<string, QuizRecord>;
  attempts: ExamAttempt[];
  onOpenSubtopic: (subtopicId: string) => void;
  onOpenMock: () => void;
}) {
  const seeds = useMemo(() => admissionErrorSeeds(quizzes, attempts, level), [quizzes, attempts, level]);
  const latest = useMemo(() => latestMockAttempts(attempts, level), [attempts, level]);

  const describe = (key: string): TaskInfo | null => {
    const [examKey, n] = key.split('#');
    const exam = mockExamsFor(level).find((e) => mockKey(e) === examKey);
    const i = Number(n) - 1;
    if (!exam?.tasks[i]) return null;
    const a = latest.find((l) => l.exam === exam)?.attempt;
    return {
      title: `${exam.index}. próbafelvételi, ${n}. feladat`,
      summary: exam.tasks[i].badge,
      lost: a ? { got: a.taskPoints![i] ?? 0, max: a.taskMax![i] } : undefined,
      links: [{ label: 'próbafelvételik', onClick: onOpenMock }],
    };
  };

  return <ErrorLogView config={admissionQuickConfig} level={level} seeds={seeds} taskInfo={describe} onOpenSubtopic={onOpenSubtopic} />;
}
