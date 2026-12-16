import { useMemo } from 'react';
import { ErrorLogView, type ErrorSeed, type TaskInfo } from '../../shared/prep/ErrorLogView';
import type { GradLevel } from '../types';
import { pdfUrl } from '../archive/ohExams';
import { useGradExamAttempts } from '../archive/examResults';
import { parseGradQuizKey, useGraduationProgress } from '../progress/graduationProgress';
import { gradQuickConfig } from '../quick/quickConfig';
import { examShortTitle, parseExamKey, taskInfo, taskRef } from '../taskMap/ohTaskMap';

/** Az érettségi hibanaplója: kvízhibák és az OH-próbaírások pontvesztéses feladatai. */
export function GradErrorLog({ level, onOpenSubtopic }: { level: GradLevel; onOpenSubtopic: (subtopicId: string) => void }) {
  const { quizzes } = useGraduationProgress();
  const { attempts } = useGradExamAttempts();

  const seeds = useMemo(() => {
    const items: ErrorSeed[] = [];
    for (const [key, rec] of Object.entries(quizzes)) {
      const k = parseGradQuizKey(key);
      if (!k || k.level !== level) continue;
      for (const q of rec.missed ?? []) items.push({ id: `quiz:${k.subtopicId}:${q}`, subtopic: k.subtopicId, at: rec.lastAt });
    }
    for (const a of attempts) {
      if (!a.examKey.endsWith(`_${level}`)) continue;
      a.taskPoints.forEach((p, i) => {
        if (p === null || p >= a.taskMax[i]) return;
        const info = taskInfo(a.examKey, i + 1);
        if (info) items.push({ id: `task:${a.examKey}#${i + 1}`, subtopic: info.subtopic, at: a.finishedAt });
      });
    }
    return items;
  }, [quizzes, attempts, level]);

  /** a legutóbbi próbaírás pontja egy vizsgafeladatra */
  const lostPoints = useMemo(() => {
    const m = new Map<string, { got: number; max: number }>();
    for (const a of attempts) a.taskPoints.forEach((p, i) => p !== null && m.set(`${a.examKey}#${i + 1}`, { got: p, max: a.taskMax[i] }));
    return m;
  }, [attempts]);

  const describe = (key: string): TaskInfo => {
    const [exam, n] = key.split('#');
    return {
      title: `${examShortTitle(exam)}, ${taskRef(Number(n), '')} feladat`,
      summary: taskInfo(exam, Number(n))?.summary,
      lost: lostPoints.get(key),
      links: [
        { label: 'feladatlap', href: pdfUrl(parseExamKey(exam), 'fl') },
        { label: 'útmutató', href: pdfUrl(parseExamKey(exam), 'ut') },
      ],
    };
  };

  return <ErrorLogView config={gradQuickConfig} level={level} seeds={seeds} taskInfo={describe} onOpenSubtopic={onOpenSubtopic} />;
}
