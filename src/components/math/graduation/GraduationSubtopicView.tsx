import { useEffect, useState } from 'react';
import { BookOpen, ListChecks, PenLine } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { AdmissionLessonRenderer } from '../admission/lesson/AdmissionLessonRenderer';
import { ERETTSEGI_WORDING, ExamWordingContext } from '../admission/lesson/examWording';
import { PracticeQuiz } from '../admission/quiz/PracticeQuiz';
import { GRAD_LEVEL_LABEL, type GradLevel, type GraduationSubtopic } from './types';
import { gradQuizKey, useGraduationQuizBest } from './progress/quizBest';

export type SubtopicTab = 'lesson' | 'examples' | 'quiz';

/** Tartalommal rendelkező altéma: Tananyag / Kidolgozott feladatok / Gyakorló kvíz fülek. */
export function GraduationSubtopicView({
  subtopic,
  number,
  level,
  initialTab = 'lesson',
}: {
  subtopic: GraduationSubtopic;
  number: string;
  level: GradLevel;
  initialTab?: SubtopicTab;
}) {
  const [tab, setTab] = useState<SubtopicTab>(initialTab);
  const { best, record } = useGraduationQuizBest();
  const quiz = subtopic.practiceQuiz?.[level];

  // Altémaváltáskor a Tananyag fülről indulunk.
  useEffect(() => setTab(initialTab), [subtopic.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const tabs: { id: SubtopicTab; label: string; icon: JSX.Element; show: boolean }[] = [
    { id: 'lesson', label: 'Tananyag', icon: <BookOpen className="w-4 h-4" />, show: !!subtopic.lesson },
    { id: 'examples', label: 'Kidolgozott feladatok', icon: <PenLine className="w-4 h-4" />, show: !!subtopic.workedExamples },
    { id: 'quiz', label: 'Gyakorló kvíz', icon: <ListChecks className="w-4 h-4" />, show: !!quiz },
  ];

  return (
    <ExamWordingContext.Provider value={ERETTSEGI_WORDING}>
      <div className="border-b border-slate-200 bg-slate-50 px-6 py-2 shrink-0 flex overflow-x-auto gap-1 md:gap-2 no-scrollbar">
        {tabs
          .filter((t) => t.show)
          .map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                'rounded-xl text-xs font-bold flex items-center gap-2 px-4 py-2 flex-shrink-0 transition-all',
                tab === t.id
                  ? 'bg-purple-50 text-purple-700 border-b-2 border-purple-600 rounded-b-none font-extrabold'
                  : 'text-slate-600 hover:bg-slate-100',
              )}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
      </div>

      <div className="p-6 max-w-4xl mx-auto w-full text-left">
        {tab === 'lesson' && subtopic.lesson && (
          <AdmissionLessonRenderer
            key={`${subtopic.id}-${level}-lesson`}
            blocks={subtopic.lesson}
            examType={level}
            onOpenExamples={subtopic.workedExamples ? () => setTab('examples') : undefined}
          />
        )}
        {tab === 'examples' && subtopic.workedExamples && (
          <AdmissionLessonRenderer
            key={`${subtopic.id}-${level}-examples`}
            blocks={subtopic.workedExamples}
            examType={level}
            onOpenTheory={() => setTab('lesson')}
          />
        )}
        {tab === 'quiz' && quiz && (
          <PracticeQuiz
            key={`${subtopic.id}-${level}`}
            best={{
              1: best[gradQuizKey(subtopic.id, level, 1)],
              2: best[gradQuizKey(subtopic.id, level, 2)],
              3: best[gradQuizKey(subtopic.id, level, 3)],
            }}
            title={`${number} ${subtopic.shortTitle ?? subtopic.title} – Gyakorló kvíz`}
            subtitle={`${quiz.easy.length + quiz.medium.length + quiz.hard.length} feladat 3 nehézségi szinten, ${GRAD_LEVEL_LABEL[level].toLowerCase()}.`}
            badge={`Érettségi • ${GRAD_LEVEL_LABEL[level]}`}
            set={quiz}
            onOpenTheory={() => setTab('lesson')}
            onComplete={({ level: diff, percentage }) => {
              const improved = record(gradQuizKey(subtopic.id, level, diff), percentage);
              toast.success(`${diff}. szint kész: ${percentage}%${improved ? ' • új legjobb eredmény' : ''}`);
            }}
          />
        )}
      </div>
    </ExamWordingContext.Provider>
  );
}
