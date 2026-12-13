import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Bot, ListChecks, PenLine, SearchCheck, Video } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { AdmissionLessonRenderer } from '../admission/lesson/AdmissionLessonRenderer';
import { ERETTSEGI_WORDING, ExamWordingContext } from '../admission/lesson/examWording';
import { PracticeQuiz } from '../admission/quiz/PracticeQuiz';
import { GRAD_LEVEL_LABEL, type GradLevel, type GraduationSubtopic } from './types';
import { gradQuizKey, useGraduationProgress } from './progress/graduationProgress';
import { GradeLinks } from './GradeLinks';
import { ExamOccurrences } from './taskMap/ExamOccurrences';
import { logAnswers } from './errorLog/errorLog';
import { fixItCount } from './fixit/GradFixIt';
import { MathAiChatbot } from '../ai/MathAiChatbot';
import { graduationTutorBrief } from '../ai/tutorBrief';
import { ExamVideosPanel } from '@/components/video/ExamVideosPanel';
import { getLessonVideos } from '@/lib/lessonVideos';

export type SubtopicTab = 'lesson' | 'examples' | 'ai-assistant' | 'videos' | 'quiz';

/**
 * Tartalommal rendelkező altéma fülei, a felvételivel azonos sorrendben:
 * Tananyag / Kidolgozott feladatok / AI Korrepetitor / Videótár / Gyakorló kvíz.
 */
export function GraduationSubtopicView({
  subtopic,
  number,
  topicTitle,
  level,
  initialTab = 'lesson',
  onOpenFixIt,
}: {
  subtopic: GraduationSubtopic;
  number: string;
  /** a témakör címe (az AI korrepetitornak) */
  topicTitle: string;
  level: GradLevel;
  initialTab?: SubtopicTab;
  /** a „Javítsd ki!” megnyitása erre az altémára szűrve */
  onOpenFixIt?: () => void;
}) {
  const [tab, setTab] = useState<SubtopicTab>(initialTab);
  const { quizzes, record, signedIn } = useGraduationProgress();
  const quiz = subtopic.practiceQuiz?.[level];

  // Altémaváltáskor a Tananyag fülről indulunk.
  useEffect(() => setTab(initialTab), [subtopic.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const tabs: { id: SubtopicTab; label: string; icon: JSX.Element; show: boolean }[] = [
    { id: 'lesson', label: 'Tananyag', icon: <BookOpen className="w-4 h-4" />, show: !!subtopic.lesson },
    { id: 'examples', label: 'Kidolgozott feladatok', icon: <PenLine className="w-4 h-4" />, show: !!subtopic.workedExamples },
    { id: 'ai-assistant', label: 'AI Korrepetitor', icon: <Bot className="w-4 h-4 text-emerald-600" />, show: true },
    { id: 'videos', label: 'Videótár', icon: <Video className="w-4 h-4" />, show: true },
    { id: 'quiz', label: 'Gyakorló kvíz', icon: <ListChecks className="w-4 h-4" />, show: !!quiz },
  ];

  const tutorBrief = useMemo(
    () =>
      graduationTutorBrief({
        level,
        number,
        topicTitle,
        subtopicTitle: subtopic.title,
        requirements: level === 'kozep' ? subtopic.requirementsKozep : subtopic.requirementsEmelt || subtopic.requirementsKozep,
        lesson: subtopic.lesson,
        workedExamples: subtopic.workedExamples,
        hasQuiz: !!quiz,
        videoCount: getLessonVideos(subtopic.id).length,
      }),
    [subtopic, level, number, topicTitle, quiz],
  );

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

      <div className={cn('max-w-4xl mx-auto w-full text-left', tab === 'ai-assistant' ? 'p-3 sm:p-4' : 'p-6')}>
        {tab === 'lesson' && subtopic.lesson && (
          <>
            <AdmissionLessonRenderer
              key={`${subtopic.id}-${level}-lesson`}
              blocks={subtopic.lesson}
              examType={level}
              onOpenExamples={subtopic.workedExamples ? () => setTab('examples') : undefined}
            />
            <ExamOccurrences subtopicId={subtopic.id} level={level} />
            <GradeLinks subtopicId={subtopic.id} />
          </>
        )}
        {tab === 'examples' && subtopic.workedExamples && (
          <>
            <AdmissionLessonRenderer
              key={`${subtopic.id}-${level}-examples`}
              blocks={subtopic.workedExamples}
              examType={level}
              onOpenTheory={() => setTab('lesson')}
            />
            {onOpenFixIt && fixItCount(subtopic.id, level) > 0 && (
              <button
                onClick={onOpenFixIt}
                className="mt-8 w-full flex items-center gap-3 rounded-2xl border border-sky-200 bg-sky-50 hover:bg-sky-100 p-4 text-left transition-colors"
              >
                <SearchCheck className="w-6 h-6 text-sky-600 shrink-0" />
                <span className="flex-1">
                  <span className="block font-black text-slate-800">Javítsd ki! – {fixItCount(subtopic.id, level)} hibakereső feladat</span>
                  <span className="block text-sm text-slate-600">Egy diák megoldásában egy lépés hibás. Megtalálod?</span>
                </span>
              </button>
            )}
          </>
        )}
        {tab === 'ai-assistant' && (
          <MathAiChatbot
            key={`${subtopic.id}-${level}`}
            examType="graduation"
            topicTitle={topicTitle}
            subtopicTitle={`${number} ${subtopic.title}`}
            levelOrGrade={`${GRAD_LEVEL_LABEL[level].toLowerCase()}ű érettségi`}
            brief={tutorBrief}
          />
        )}
        {tab === 'videos' && <ExamVideosPanel subtopicId={subtopic.id} title={`${number} ${subtopic.shortTitle ?? subtopic.title}`} />}
        {tab === 'quiz' && quiz && (
          <PracticeQuiz
            key={`${subtopic.id}-${level}`}
            best={{
              1: quizzes[gradQuizKey(subtopic.id, level, 1)]?.best,
              2: quizzes[gradQuizKey(subtopic.id, level, 2)]?.best,
              3: quizzes[gradQuizKey(subtopic.id, level, 3)]?.best,
            }}
            title={`${number} ${subtopic.shortTitle ?? subtopic.title} – Gyakorló kvíz`}
            subtitle={`${quiz.easy.length + quiz.medium.length + quiz.hard.length} feladat 3 nehézségi szinten, ${GRAD_LEVEL_LABEL[level].toLowerCase()}.`}
            badge={`Érettségi • ${GRAD_LEVEL_LABEL[level]}`}
            set={quiz}
            onOpenTheory={() => setTab('lesson')}
            onComplete={({ level: diff, score, total, percentage, missed }) => {
              const { gain, improved } = record(subtopic.id, level, diff, score, total, missed);
              const asked = quiz[(['easy', 'medium', 'hard'] as const)[diff - 1]];
              logAnswers(
                level,
                asked.map((q) => ({ id: `quiz:${subtopic.id}:${q.id}`, subtopic: subtopic.id, correct: !missed.includes(q.id) })),
              );
              const extra = [improved && 'új legjobb eredmény', gain > 0 && `+${gain} XP`].filter(Boolean).join(' • ');
              toast.success(`${diff}. szint kész: ${percentage}%${extra ? ` • ${extra}` : ''}`, {
                description: signedIn ? 'Elmentve a profilodba.' : 'Ezen az eszközön elmentve. Jelentkezz be, hogy a profilodba is bekerüljön.',
              });
            }}
          />
        )}
      </div>
    </ExamWordingContext.Provider>
  );
}
