import React, { useState, useEffect, useMemo, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import confetti from 'canvas-confetti';
import {
  GraduationCap,
  BookOpen,
  Video,
  Award,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  Info,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  Home,
  LayoutGrid,
  Download,
  Sparkles,
  Lightbulb,
  PenLine
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import { exportElementToPDF } from '@/utils/pdfExport';

import { AdmissionQuizQuestion, ExamType, EXAM_TYPE_LABEL, isForLevel } from './types';
import { PracticeQuiz } from './quiz/PracticeQuiz';
import { admissionTopics } from './registry';
import { ComingSoonPanel } from './ComingSoonPanel';
import { ExamArchive } from './archive/ExamArchive';
import { MockExams } from './mock/MockExams';
import { AdmissionOverview } from './AdmissionOverview';
import { AdmissionTaskMap } from './taskMap/AdmissionTaskMap';
import { AdmissionOccurrences } from './taskMap/AdmissionOccurrences';
import { QuickTest } from '../shared/prep/QuickTest';
import { admissionQuickConfig } from './quick/quickConfig';
import { admissionErrorLog } from './errorLog/errorLog';
import { AdmissionErrorLog } from './errorLog/AdmissionErrorLog';
import { PrepToolsMenu, type PrepSection } from '../shared/prep/PrepToolsMenu';
import { completedLevels, computeAdmissionXp, quizKey, useAdmissionProgress } from './progress/admissionProgress';
import { useExamAttempts } from './archive/examResults';
import { AdmissionLessonRenderer } from './lesson/AdmissionLessonRenderer';

const MD_PLUGINS = {
  remarkPlugins: [remarkGfm, remarkMath],
  rehypePlugins: [rehypeKatex]
};

import { MathAiChatbot } from '../ai/MathAiChatbot';
import { ADMISSION_LEVEL_TEXT, admissionTutorBrief } from '../ai/tutorBrief';
import { ExamVideosPanel } from '@/components/video/ExamVideosPanel';
import { getLessonVideos } from '@/lib/lessonVideos';
import { Bot } from 'lucide-react';
import { FixItBanner } from '../shared/prep/FixIt';
import { AdmissionFixIt, admissionFixItCount } from './fixit/AdmissionFixIt';
import { AdmissionFormulas } from './tools/AdmissionFormulas';
import { PointsCalculator } from './tools/PointsCalculator';
import { GradeLinksPanel } from '../shared/prep/GradeLinks';
import { admissionGradeLinks } from './gradeLinks';

interface AdmissionPrepProps {
  onBack: () => void;
}

type SectionView = 'papers' | 'mock' | 'map' | 'quick' | 'errors' | 'fixit' | 'formulas' | 'tools';
type TabType = 'lesson' | 'examples' | 'ai-assistant' | 'videos' | 'quiz' | 'overview' | SectionView;
/** Önálló nézetek (nem altémához tartoznak). */
const STANDALONE: TabType[] = ['overview', 'papers', 'mock', 'map', 'quick', 'errors', 'fixit', 'formulas', 'tools'];

/** A „Gyakorlás és vizsga” menüblokk csempéi. */
const SECTIONS: PrepSection<SectionView>[] = [
  {
    view: 'papers',
    group: 'exam',
    icon: '📝',
    label: 'Felvételi feladatsorok (OH, 2020–2026)',
    short: 'OH-feladatsorok',
    tone: 'border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200',
    active: 'bg-amber-500 text-white border-amber-400 shadow-md shadow-amber-900/30',
  },
  {
    view: 'mock',
    group: 'exam',
    icon: '🎯',
    label: 'Próbafelvételi (a gép javítja)',
    short: 'Próbafelvételi',
    tone: 'border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200',
    active: 'bg-emerald-500 text-white border-emerald-400 shadow-md shadow-emerald-900/30',
  },
  {
    view: 'map',
    group: 'practice',
    icon: '🗺️',
    label: 'Feladattérkép',
    short: 'Feladattérkép',
    tone: 'border-orange-500/30 bg-orange-500/10 hover:bg-orange-500/20 text-orange-200',
    active: 'bg-orange-500 text-white border-orange-400 shadow-md shadow-orange-900/30',
  },
  {
    view: 'quick',
    group: 'practice',
    icon: '⚡',
    label: 'Villámteszt',
    short: 'Villámteszt',
    tone: 'border-yellow-500/30 bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-200',
    active: 'bg-yellow-500 text-white border-yellow-400 shadow-md shadow-yellow-900/30',
  },
  {
    view: 'errors',
    group: 'practice',
    icon: '📕',
    label: 'Hibanapló',
    short: 'Hibanapló',
    tone: 'border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-200',
    active: 'bg-rose-500 text-white border-rose-400 shadow-md shadow-rose-900/30',
  },
  {
    view: 'fixit',
    group: 'practice',
    icon: '🔍',
    label: 'Javítsd ki! (hibakereső feladatok)',
    short: 'Javítsd ki!',
    tone: 'border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/20 text-sky-200',
    active: 'bg-sky-500 text-white border-sky-400 shadow-md shadow-sky-900/30',
  },
  {
    view: 'formulas',
    group: 'practice',
    icon: '📐',
    label: 'Képlettár (képletek és szabályok)',
    short: 'Képlettár',
    tone: 'border-teal-500/30 bg-teal-500/10 hover:bg-teal-500/20 text-teal-200',
    active: 'bg-teal-500 text-white border-teal-400 shadow-md shadow-teal-900/30',
  },
  {
    view: 'tools',
    group: 'practice',
    icon: '🧮',
    label: 'Felvételipont-kalkulátor',
    short: 'Pontkalkulátor',
    tone: 'border-violet-500/30 bg-violet-500/10 hover:bg-violet-500/20 text-violet-200',
    active: 'bg-violet-500 text-white border-violet-400 shadow-md shadow-violet-900/30',
  },
];

export default function AdmissionPrep({ onBack }: AdmissionPrepProps) {
  admissionErrorLog.useErrorLogSync(); // a hibanapló felhős szinkronja (belépett diáknál)
  // Sidebar states
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Set default topic/subtopic
  const [selectedTopicId, setSelectedTopicId] = useState<string>(admissionTopics[0].id);
  const [selectedSubtopicId, setSelectedSubtopicId] = useState<string>(admissionTopics[0].subtopics[0].id);

  // Exam type: regular 9th grade, 6-class, or 8-class gymnasium
  const [examType, setExamType] = useState<ExamType>('9-osztaly');

  // Active view tab inside the subtopic
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // Quiz states
  const [quizQuestions, setQuizQuestions] = useState<AdmissionQuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [scorePercentage, setScorePercentage] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);

  // Felvételi eredmények (helyben + Firestore): gyakorló kvízek és próbaírások; az XP ezekből számolódik.
  const { quizzes: quizProgress, record: recordQuiz } = useAdmissionProgress();
  const { attempts: examAttempts } = useExamAttempts();
  const userXp = useMemo(() => computeAdmissionXp(quizProgress, examAttempts), [quizProgress, examAttempts]);
  const completedCount = useMemo(() => completedLevels(quizProgress), [quizProgress]);

  // Find active topic & subtopic objects
  const activeTopic = useMemo(() => {
    return admissionTopics.find((t) => t.id === selectedTopicId) || admissionTopics[0];
  }, [selectedTopicId]);

  // Az adott vizsgatípusnál látható altémák
  const visibleSubtopics = (topic: typeof admissionTopics[number]) =>
    topic.subtopics.filter((s) => isForLevel(s.levels, examType));

  const activeSubtopic = useMemo(() => {
    const visible = activeTopic.subtopics.filter((s) => isForLevel(s.levels, examType));
    return visible.find((s) => s.id === selectedSubtopicId) || visible[0] || activeTopic.subtopics[0];
  }, [activeTopic, selectedSubtopicId, examType]);

  // Szintváltáskor: ha a kiválasztott témakörnek ezen a szinten nincs altémája, az első témakörre lépünk.
  useEffect(() => {
    if (visibleSubtopics(activeTopic).length === 0) {
      const first = admissionTopics.find((t) => visibleSubtopics(t).length > 0);
      if (first) {
        setSelectedTopicId(first.id);
        setSelectedSubtopicId(visibleSubtopics(first)[0].id);
      }
    }
  }, [examType, activeTopic]); // eslint-disable-line react-hooks/exhaustive-deps

  /** A „Javítsd ki!” altémaszűrője (a Tananyag alatti gombból vagy mélylinkből). */
  const [fixitSubtopic, setFixitSubtopic] = useState<string | undefined>();

  /** Az altéma sorszáma a témakörön belül (pl. „1.1”). */
  const subtopicNo = useMemo(() => {
    const topicNo = activeTopic.title.match(/^(\d+)\./)?.[1];
    const idx = activeTopic.subtopics.findIndex((s) => s.id === activeSubtopic.id);
    return topicNo && idx >= 0 ? `${topicNo}.${idx + 1}` : undefined;
  }, [activeTopic, activeSubtopic]);

  /** Az AI korrepetitor eligazítása: oldaltérkép, vizsgaszabályok, az altéma tartalomjegyzéke. */
  const tutorBrief = useMemo(
    () =>
      admissionTutorBrief({
        level: examType,
        number: subtopicNo,
        topicTitle: activeTopic.title,
        subtopicTitle: activeSubtopic.title,
        requirements:
          examType === '9-osztaly' ? activeSubtopic.requirements9th : examType === '6-osztaly' ? activeSubtopic.requirements6th : activeSubtopic.requirements8th,
        lesson: activeSubtopic.lesson,
        workedExamples: activeSubtopic.workedExamples,
        hasQuiz: !!activeSubtopic.practiceQuiz?.[examType],
        videoCount: getLessonVideos(activeSubtopic.id).length,
      }),
    [examType, subtopicNo, activeTopic, activeSubtopic],
  );

  /** Tervezett, még tartalom nélküli altéma: a fülek helyett az előzetes kártya látszik. */
  const showComingSoon = !!activeSubtopic.comingSoon && !STANDALONE.includes(activeTab);

  // Mélylink (pl. kiosztott feladatból): /felveteli?ful=quiz|mock|papers|lesson&szint=<ExamType>&altema=<altéma-id>
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const szint = p.get('szint');
    if (szint === '9-osztaly' || szint === '6-osztaly' || szint === '8-osztaly') setExamType(szint);
    const altema = p.get('altema');
    if (altema) {
      const topic = admissionTopics.find((t) => t.subtopics.some((s) => s.id === altema));
      if (topic) {
        setSelectedTopicId(topic.id);
        setSelectedSubtopicId(altema);
        setActiveTab('lesson');
      }
    }
    const ful = p.get('ful');
    if (ful === 'quiz' || ful === 'mock' || ful === 'papers' || ful === 'map' || ful === 'quick' || ful === 'errors' || ful === 'fixit' || ful === 'formulas' || ful === 'tools' || ful === 'lesson' || ful === 'examples') setActiveTab(ful);
    if (ful === 'fixit' && altema) setFixitSubtopic(altema);
  }, []);

  /** Témakör megnyitása (menüből, áttekintésről): az első látható altémával. */
  const openTopic = (topicId: string) => {
    const topic = admissionTopics.find((t) => t.id === topicId);
    if (!topic) return;
    setSelectedTopicId(topic.id);
    if (STANDALONE.includes(activeTab)) setActiveTab('lesson');
    const firstVisible = visibleSubtopics(topic)[0];
    if (firstVisible) setSelectedSubtopicId(firstVisible.id);
  };

  /** Altéma tananyagának megnyitása azonosító alapján (villámteszt-eredményből, hibanaplóból). */
  const openSubtopic = (subtopicId: string) => {
    const topic = admissionTopics.find((t) => t.subtopics.some((s) => s.id === subtopicId));
    if (!topic) return;
    setSelectedTopicId(topic.id);
    setSelectedSubtopicId(subtopicId);
    setActiveTab('lesson');
  };

  const openSection = (target: SectionView | 'overview') => {
    if (target === 'fixit') setFixitSubtopic(undefined);
    setActiveTab(target);
    setIsMobileMenuOpen(false);
    if (isSidebarCollapsed) setIsSidebarCollapsed(false);
  };

  const VIEW_TITLES: Partial<Record<TabType, string>> = {
    overview: 'Matematika felvételi felkészítő',
    papers: 'Felvételi feladatsorok',
    mock: 'Próbafelvételi',
    map: 'Feladattérkép',
    quick: 'Villámteszt',
    errors: 'Hibanapló',
    fixit: 'Javítsd ki!',
    formulas: 'Képlettár',
    tools: 'Felvételipont-kalkulátor',
  };
  const headerTitle = VIEW_TITLES[activeTab] ?? activeSubtopic.title;

  /** A próbafelvételi eredményéből: ugrás a témakör (altéma) tananyagára / gyakorló kvízére. */
  const openTopicFromMock = (topicNumber: number, subtopicId: string | undefined, tab: 'lesson' | 'quiz') => {
    const topic = admissionTopics[topicNumber - 1];
    if (!topic) return;
    const visible = visibleSubtopics(topic);
    const sub = visible.find((s) => s.id === subtopicId) ?? visible[0];
    setSelectedTopicId(topic.id);
    if (sub) setSelectedSubtopicId(sub.id);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [quizDifficulty, setQuizDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [quizStarted, setQuizStarted] = useState<boolean>(false);
  const [showSolutionSteps, setShowSolutionSteps] = useState<boolean>(false);

  // Load questions when subtopic, examType or quizDifficulty changes
  useEffect(() => {
    let questions: AdmissionQuizQuestion[] = [];
    if (quizDifficulty === 'easy' && activeSubtopic.quizEasy && activeSubtopic.quizEasy.length > 0) {
      questions = activeSubtopic.quizEasy;
    } else if (quizDifficulty === 'medium' && activeSubtopic.quizMedium && activeSubtopic.quizMedium.length > 0) {
      questions = activeSubtopic.quizMedium;
    } else if (quizDifficulty === 'hard' && activeSubtopic.quizHard && activeSubtopic.quizHard.length > 0) {
      questions = activeSubtopic.quizHard;
    } else {
      if (examType === '6-osztaly') questions = activeSubtopic.quiz6th || [];
      else if (examType === '8-osztaly') questions = activeSubtopic.quiz8th || [];
      else questions = activeSubtopic.quiz9th || [];
    }

    setQuizQuestions(questions.filter((q) => isForLevel(q.levels, examType)));
    resetQuizState();
  }, [activeSubtopic, examType, quizDifficulty]);

  const resetQuizState = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption(null);
    setIsAnswerChecked(false);
    setCorrectAnswersCount(0);
    setIsQuizFinished(false);
    setShowSolutionSteps(false);
  };

  // Handle quiz answer check
  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    setIsAnswerChecked(true);

    const isCorrect = selectedOption === quizQuestions[currentQuestionIndex].correctAnswer;
    if (isCorrect) {
      setCorrectAnswersCount((prev) => prev + 1);
      toast.success('Helyes válasz! Szép munka! 🎉');
    } else {
      toast.error('Sajnos helytelen válasz. Nézd meg a magyarázatot! 💡');
    }
  };

  // Handle next question
  const handleNextQuestion = () => {
    setSelectedOption(null);
    setIsAnswerChecked(false);
    setShowSolutionSteps(false);

    if (currentQuestionIndex + 1 < quizQuestions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Quiz complete
      const correct = correctAnswersCount + (selectedOption === quizQuestions[currentQuestionIndex].correctAnswer ? 1 : 0);
      const pct = Math.round((correct / quizQuestions.length) * 100);
      const legacyLevel = quizDifficulty === 'hard' ? 3 : quizDifficulty === 'medium' ? 2 : 1;
      const earned = recordQuiz(activeSubtopic.id, examType, legacyLevel, correct, quizQuestions.length, []);

      setScorePercentage(pct);
      setXpEarned(earned);
      setIsQuizFinished(true);

      // Celebrate
      if (pct === 100) {
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
      }
    }
  };

  // Altéma- és menüpontváltáskor a tartalom a tetejéről induljon (a bal oldali menü görgetése marad).
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [activeSubtopic.id, STANDALONE.includes(activeTab) ? activeTab : 'subtopic']); // eslint-disable-line react-hooks/exhaustive-deps

  // Shared sidebar nav content – sima függvényként hívjuk (nem <Komponens />-ként),
  // különben minden rendereléskor újraépülne a <nav>, és a menü görgetése a tetejére ugrana.
  const renderSidebarContent = (showFull: boolean) => (
    <>
      <nav className="flex-1 overflow-y-auto p-3 space-y-4">
        <button
          onClick={() => openSection('overview')}
          title="Áttekintés"
          className={cn(
            'w-full text-left p-2.5 rounded-xl transition-all font-semibold text-xs flex items-center gap-2.5',
            activeTab === 'overview' ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-900/35' : 'hover:bg-slate-800 text-slate-300',
          )}
        >
          <LayoutGrid className="w-4 h-4" />
          {showFull && <span>Áttekintés</span>}
        </button>
        <PrepToolsMenu
          sections={SECTIONS}
          activeView={activeTab}
          inSubtopic={!STANDALONE.includes(activeTab)}
          showFull={showFull}
          onOpen={openSection}
        />
        <div className="border-t border-slate-800" />
        {admissionTopics.map((topic) => {
          // Ha az adott szinten egyetlen altéma sem látszik (pl. 4. osztályosoknak a 9. témakör), a témakör sem jelenik meg.
          if (visibleSubtopics(topic).length === 0) return null;
          const isTopicActive = selectedTopicId === topic.id && !STANDALONE.includes(activeTab);
          return (
            <div key={topic.id} className="space-y-1">
              <button
                onClick={() => {
                  openTopic(topic.id);
                  if (isSidebarCollapsed) {
                    setIsSidebarCollapsed(false);
                  }
                }}
                className={cn(
                  "w-full text-left p-2.5 rounded-xl transition-all font-semibold text-xs flex items-center gap-2.5",
                  isTopicActive
                    ? "bg-purple-600 text-white font-bold shadow-md shadow-purple-900/35"
                    : "hover:bg-slate-800 text-slate-300"
                )}
              >
                <span className="text-base">{topic.icon}</span>
                {showFull && <span className="line-clamp-2">{topic.title}</span>}
              </button>

              {/* Subtopics List */}
              {isTopicActive && showFull && (
                <div className="pl-2 pr-1 py-1 border-l-2 border-purple-500/30 space-y-1 ml-3 mt-1">
                  {visibleSubtopics(topic).map((subtopic) => {
                    const isSubtopicActive = activeSubtopic.id === subtopic.id;
                    const topicNo = topic.title.match(/^(\d+)\./)?.[1];
                    const isQuizDone = ([1, 2, 3] as const).some((lv) => (quizProgress[quizKey(subtopic.id, examType, lv)]?.best ?? 0) >= 80);

                    return (
                      <button
                        key={subtopic.id}
                        onClick={() => {
                          setSelectedSubtopicId(subtopic.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={cn(
                          "w-full text-left py-2 pr-3 pl-3 rounded-lg text-[11px] font-medium transition-all flex items-center justify-between",
                          isSubtopicActive
                            ? "bg-purple-950/60 text-purple-300 font-bold border-l-2 border-purple-400 pl-2"
                            : "hover:bg-slate-800/50 text-slate-400 hover:text-slate-200"
                        )}
                      >
                        <span className="line-clamp-2 mr-2" title={subtopic.title}>
                          {topicNo && <span className="opacity-60 mr-1 tabular-nums">{topicNo}.{topic.subtopics.indexOf(subtopic) + 1}</span>}
                          {subtopic.shortTitle ?? subtopic.title}
                        </span>
                        {subtopic.comingSoon && (
                          <span className="text-[9px] font-black uppercase tracking-wide text-slate-500 border border-slate-700 rounded-full px-1.5 py-0.5 flex-shrink-0">
                            Hamarosan
                          </span>
                        )}
                        {isQuizDone && (
                          <span className="text-emerald-500 text-xs flex-shrink-0" title="Kvíz sikeresen teljesítve">
                            ✓
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Sidebar Footer - Stats */}
      {showFull && (
        <div className="p-4 border-t border-slate-800 bg-slate-950">
          <div className="flex items-center gap-3 justify-between text-xs text-slate-400">
            <span className="font-semibold text-slate-300 flex items-center gap-1">
              <Award className="w-4 h-4 text-amber-500" />
              Felvételi XP:
            </span>
            <span className="font-black text-amber-400 text-sm">{userXp} XP</span>
          </div>
          <div className="mt-2 text-[10px] text-slate-500 flex items-center justify-between">
            <span>Teljesített szintek (≥80%):</span>
            <span className="font-bold text-slate-300">{completedCount} szint</span>
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="flex flex-col lg:flex-row h-full w-full bg-slate-50 text-slate-900 overflow-hidden relative text-left">
      
      {/* ── DESKTOP SIDEBAR (lg+) ─────────────────────────────────── */}
      <aside
        className={cn(
          "hidden lg:flex bg-slate-900 text-slate-100 flex-col border-r border-slate-800 transition-all duration-300 relative z-30 shrink-0",
          isSidebarCollapsed ? "lg:w-16" : "lg:w-80"
        )}
      >
        <div className="p-4 flex items-center justify-between border-b border-slate-800 bg-slate-950">
          {!isSidebarCollapsed && (
            <div className="flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-purple-400" />
              <span className="font-display font-black text-sm uppercase tracking-wider text-purple-200">
                Felvételi Menü
              </span>
            </div>
          )}
          {isSidebarCollapsed && (
            <GraduationCap className="w-6 h-6 text-purple-400 mx-auto" />
          )}
          <button
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-100"
          >
            {isSidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>
        {renderSidebarContent(!isSidebarCollapsed)}
      </aside>

      {/* ── MOBILE BOTTOM DRAWER (< lg) ──────────────────────────── */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <div
        className={cn(
          "fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-slate-900 text-slate-100 rounded-t-2xl shadow-2xl border-t border-slate-700 transition-transform duration-300 ease-in-out",
          isMobileMenuOpen ? "translate-y-0" : "translate-y-[calc(100%-3rem)]"
        )}
        style={{ maxHeight: '75vh' }}
      >
        {/* Drawer handle / toggle strip */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="w-full h-12 flex items-center justify-between px-5 bg-slate-950 rounded-t-2xl border-b border-slate-800 flex-shrink-0"
        >
          <div className="flex items-center gap-2 min-w-0">
            <GraduationCap className="w-5 h-5 text-purple-400 flex-shrink-0" />
            <span className="font-black text-xs uppercase tracking-wider text-purple-200 flex-shrink-0">
              Témakörök
            </span>
            <span className="bg-purple-700/50 text-purple-300 text-[10px] font-bold px-2 py-0.5 rounded-full truncate">
              {headerTitle}
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-400 flex-shrink-0">
            <span className="text-[10px] font-semibold">{isMobileMenuOpen ? 'Bezárás' : 'Megnyitás'}</span>
            {isMobileMenuOpen ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
          </div>
        </button>

        <div className="overflow-y-auto" style={{ maxHeight: 'calc(75vh - 3rem)' }}>
          {renderSidebarContent(true)}
        </div>
      </div>

      {/* ── MAIN CONTENT AREA ────────────────────────────────────── */}
      <main ref={mainRef} className="flex-1 flex flex-col min-w-0 bg-white pb-12 lg:pb-0 overflow-y-auto">
        <header className="py-3 px-6 shrink-0 bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-800 text-white shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full transform translate-x-20 -translate-y-20 pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/5 rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all border border-white/10"
                title="Főoldal"
              >
                <Home className="w-5 h-5 text-white" />
              </button>
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="bg-purple-500/35 border border-purple-400/40 text-purple-200 text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full">
                    Középiskolai Felvételi Felkészítő
                  </span>
                </div>
                <h1 className="text-xl md:text-2xl font-black font-display tracking-tight text-white leading-tight">
                  {headerTitle}
                </h1>
                <p className="text-xs text-purple-200 mt-1 line-clamp-1">
                  Megfelel a 2020-as NAT {examType === '8-osztaly' ? '1–4.' : examType === '6-osztaly' ? '1–6.' : '5–8.'} osztályos kerettantervének követelményeinek.
                </p>
              </div>
            </div>

            {/* Exam Type Selector */}
            <div className="flex items-center shrink-0 whitespace-nowrap bg-black/35 p-1 rounded-2xl border border-white/10 self-start md:self-auto shadow-inner">
              <button
                onClick={() => {
                  setExamType('9-osztaly');
                }}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-[10px] font-black transition-all",
                  examType === '9-osztaly'
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg"
                    : "text-slate-300 hover:text-white"
                )}
              >
                9. évf. (8-ról)
              </button>
              <button
                onClick={() => {
                  setExamType('6-osztaly');
                }}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-[10px] font-black transition-all",
                  examType === '6-osztaly'
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg"
                    : "text-slate-300 hover:text-white"
                )}
              >
                6 évf. gimn.
              </button>
              <button
                onClick={() => {
                  setExamType('8-osztaly');
                }}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-[10px] font-black transition-all",
                  examType === '8-osztaly'
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg"
                    : "text-slate-300 hover:text-white"
                )}
              >
                8 évf. gimn.
              </button>
            </div>
          </div>
        </header>

        {/* Horizontal Navigation Menu */}
        {!STANDALONE.includes(activeTab) && !showComingSoon && (
        <div className="border-b border-slate-200 bg-slate-50 px-6 py-2 shrink-0 flex overflow-x-auto gap-1 md:gap-2 no-scrollbar">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setActiveTab('lesson')}
            className={cn(
              "rounded-xl text-xs font-bold gap-2 px-4 flex-shrink-0 transition-all",
              activeTab === 'lesson'
                ? "bg-purple-50 text-purple-700 hover:bg-purple-100 border-b-2 border-purple-600 rounded-b-none font-extrabold"
                : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <BookOpen className="w-4 h-4" />
            Tananyag
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setActiveTab('examples')}
            className={cn(
              "rounded-xl text-xs font-bold gap-2 px-4 flex-shrink-0 transition-all",
              activeTab === 'examples'
                ? "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-b-2 border-indigo-600 rounded-b-none font-extrabold"
                : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <PenLine className="w-4 h-4 text-indigo-600" />
            Kidolgozott feladatok
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setActiveTab('ai-assistant')}
            className={cn(
              "rounded-xl text-xs font-bold gap-2 px-4 flex-shrink-0 transition-all",
              activeTab === 'ai-assistant'
                ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-b-2 border-emerald-600 rounded-b-none font-extrabold"
                : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <Bot className="w-4 h-4 text-emerald-600" />
            AI Korrepetitor
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setActiveTab('videos')}
            className={cn(
              "rounded-xl text-xs font-bold gap-2 px-4 flex-shrink-0 transition-all",
              activeTab === 'videos'
                ? "bg-purple-50 text-purple-700 hover:bg-purple-100 border-b-2 border-purple-600 rounded-b-none font-extrabold"
                : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <Video className="w-4 h-4" />
            Videótár
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setActiveTab('quiz')}
            className={cn(
              "rounded-xl text-xs font-bold gap-2 px-4 flex-shrink-0 transition-all",
              activeTab === 'quiz'
                ? "bg-purple-50 text-purple-700 hover:bg-purple-100 border-b-2 border-purple-600 rounded-b-none font-extrabold"
                : "text-slate-600 hover:bg-slate-100"
            )}
          >
            <HelpCircle className="w-4 h-4" />
            Gyakorló Kvíz
          </Button>


        </div>
        )}

        {activeTab === 'overview' && (
          <AdmissionOverview examType={examType} quizzes={quizProgress} onOpenTopic={openTopic} onOpenSection={openSection} />
        )}

        {activeTab === 'map' && <AdmissionTaskMap key={examType} level={examType} onOpenSubtopic={openSubtopic} />}
        {activeTab === 'quick' && <QuickTest key={examType} config={admissionQuickConfig} level={examType} onOpenSubtopic={openSubtopic} />}
        {activeTab === 'fixit' && (
          <AdmissionFixIt key={`${examType}-${fixitSubtopic}`} level={examType} initialSubtopic={fixitSubtopic} onOpenSubtopic={openSubtopic} />
        )}
        {activeTab === 'formulas' && <AdmissionFormulas key={examType} level={examType} onOpenSubtopic={openSubtopic} />}
        {activeTab === 'tools' && <PointsCalculator key={examType} level={examType} attempts={examAttempts} />}
        {activeTab === 'errors' && (
          <AdmissionErrorLog
            key={examType}
            level={examType}
            quizzes={quizProgress}
            attempts={examAttempts}
            onOpenSubtopic={openSubtopic}
            onOpenMock={() => openSection('mock')}
          />
        )}

        {showComingSoon && (
          <ComingSoonPanel
            subtopic={activeSubtopic}
            examType={examType}
            number={(() => {
              const topicNo = activeTopic.title.match(/^(\d+)\./)?.[1];
              const idx = activeTopic.subtopics.findIndex((s) => s.id === activeSubtopic.id);
              return topicNo && idx >= 0 ? `${topicNo}.${idx + 1}` : undefined;
            })()}
          />
        )}

        {/* Tab Contents */}
        {!showComingSoon && !['overview', 'map', 'quick', 'errors', 'fixit', 'formulas', 'tools'].includes(activeTab) && (
        <div className={cn("p-6 max-w-5xl mx-auto w-full", activeTab === 'ai-assistant' && "p-3 sm:p-4")}>
          {/* Worked Examples Tab */}
          {activeTab === 'examples' && (
            <div id="admission-examples-printable" className="animate-slide-up text-left bg-white border border-slate-150 shadow-sm rounded-2xl p-6 md:p-10 relative">
              <div className="flex items-start justify-between gap-4 mb-6 border-b pb-4 no-pdf">
                <div className="flex items-start gap-2.5 flex-1 min-w-0">
                  <PenLine className="w-6 h-6 text-indigo-600 shrink-0 mt-1" />
                  <h2 className="text-lg font-black text-slate-800 m-0 leading-snug">
                    {activeSubtopic.title} – Kidolgozott feladatok
                  </h2>
                </div>
                {activeSubtopic.workedExamples && (
                  <Button
                    onClick={() => exportElementToPDF('admission-examples-printable', `${activeSubtopic.title} – feladatok`)}
                    variant="outline"
                    size="sm"
                    className="gap-2 border-indigo-200 text-indigo-700 hover:bg-indigo-50 font-bold rounded-xl shadow-xs shrink-0 whitespace-nowrap"
                  >
                    <Download className="w-4 h-4 text-indigo-600" />
                    Mentés PDF-ben
                  </Button>
                )}
              </div>
              {activeSubtopic.workedExamples ? (
                <AdmissionLessonRenderer
                  key={`${activeSubtopic.id}-${examType}`}
                  blocks={activeSubtopic.workedExamples}
                  examType={examType}
                  onOpenTheory={() => setActiveTab('lesson')}
                />
              ) : (
                <div className="text-center py-12 text-slate-500">
                  <PenLine className="w-10 h-10 mx-auto mb-3 text-slate-300" />
                  <p className="font-semibold">Ehhez a témához a kidolgozott feladatok hamarosan elkészülnek.</p>
                  <p className="text-sm mt-1">Addig nézd át a Tananyagot, és próbáld ki a Gyakorló kvízt!</p>
                </div>
              )}
            </div>
          )}

          {/* Written Lesson Tab */}
          {activeTab === 'lesson' && (
            <div id="admission-lesson-printable" className="animate-slide-up text-left bg-white border border-slate-150 shadow-sm rounded-2xl p-6 md:p-10 prose max-w-none relative">
              <div className="flex items-start justify-between gap-4 mb-6 border-b pb-4 no-pdf">
                <div className="flex items-start gap-2.5 flex-1 min-w-0">
                  <BookOpen className="w-6 h-6 text-purple-600 shrink-0 mt-1" />
                  <h2 className="text-lg font-black text-slate-800 m-0 leading-snug">
                    {activeSubtopic.title} – Tananyag
                  </h2>
                </div>
                <Button
                  onClick={() => exportElementToPDF('admission-lesson-printable', activeSubtopic.title)}
                  variant="outline"
                  size="sm"
                  className="gap-2 border-purple-200 text-purple-700 hover:bg-purple-50 font-bold rounded-xl shadow-xs shrink-0 whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-purple-600" />
                  Mentés PDF-ben
                </Button>
              </div>

              {activeSubtopic.lesson ? (
                <AdmissionLessonRenderer
                  key={`${activeSubtopic.id}-${examType}`}
                  blocks={activeSubtopic.lesson}
                  examType={examType}
                  onOpenExamples={activeSubtopic.workedExamples ? () => setActiveTab('examples') : undefined}
                />
              ) : (
              <ReactMarkdown
                {...MD_PLUGINS}
                components={{
                  h1: ({ children }) => (
                    <h1 className="text-2xl md:text-3xl font-black text-center text-purple-950 my-6 pb-4 border-b border-purple-100">
                      {children}
                    </h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-xl font-black text-slate-800 mt-8 mb-4 border-b border-slate-100 pb-2">
                      {children}
                    </h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-base md:text-lg font-bold text-purple-900 mt-6 mb-3">
                      {children}
                    </h3>
                  ),
                  p: ({ children }) => (
                    <p className="text-justify text-slate-700 leading-relaxed md:leading-loose my-4">
                      {children}
                    </p>
                  ),
                  li: ({ children }) => (
                    <li className="text-justify text-slate-700 leading-relaxed md:leading-loose my-2">
                      {children}
                    </li>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-purple-500 bg-purple-50/60 p-4 rounded-r-xl my-4 text-justify leading-relaxed">
                      {children}
                    </blockquote>
                  )
                }}
              >
                {(examType === '9-osztaly' ? activeSubtopic.lesson9th :
                 examType === '6-osztaly' ? activeSubtopic.lesson6th :
                 activeSubtopic.lesson8th) ?? ''}
              </ReactMarkdown>
              )}
            </div>
          )}
          {activeTab === 'lesson' && (
            <FixItBanner
              count={admissionFixItCount(activeSubtopic.id, examType)}
              onOpen={() => {
                setFixitSubtopic(activeSubtopic.id);
                setActiveTab('fixit');
              }}
            />
          )}
          {activeTab === 'lesson' && <AdmissionOccurrences subtopicId={activeSubtopic.id} level={examType} />}
          {activeTab === 'lesson' && (
            <GradeLinksPanel
              links={admissionGradeLinks(activeSubtopic.id, examType)}
              intro="Ha valami nem világos, nézd meg az évfolyamos leckéket, ahol ezt részletesen vettük."
            />
          )}

          {/* 2. AI Assistant Tab */}
          {activeTab === 'ai-assistant' && (
            <div className="animate-slide-up">
              <MathAiChatbot
                key={`${activeSubtopic.id}-${examType}`}
                examType="admission"
                topicTitle={activeTopic.title}
                subtopicTitle={subtopicNo ? `${subtopicNo} ${activeSubtopic.title}` : activeSubtopic.title}
                levelOrGrade={ADMISSION_LEVEL_TEXT[examType]}
                brief={tutorBrief}
              />
            </div>
          )}

          {/* 3. Videos Tab */}
          {activeTab === 'videos' && (
            <ExamVideosPanel subtopicId={activeSubtopic.id} title={activeSubtopic.shortTitle ?? activeSubtopic.title} />
          )}

          {/* 4. Quiz Tab */}
          {activeTab === 'quiz' && activeSubtopic.practiceQuiz?.[examType] && (() => {
            const set = activeSubtopic.practiceQuiz![examType]!;
            return (
              <div className="animate-slide-up">
                <PracticeQuiz
                  key={`${activeSubtopic.id}-${examType}`}
                  best={{
                    1: quizProgress[quizKey(activeSubtopic.id, examType, 1)]?.best,
                    2: quizProgress[quizKey(activeSubtopic.id, examType, 2)]?.best,
                    3: quizProgress[quizKey(activeSubtopic.id, examType, 3)]?.best,
                  }}
                  title={`${subtopicNo ? `${subtopicNo} ` : ''}${activeSubtopic.shortTitle ?? activeSubtopic.title} – Gyakorló kvíz`}
                  subtitle={`${set.easy.length + set.medium.length + set.hard.length} feladat 3 nehézségi szinten, ${EXAM_TYPE_LABEL[examType]}.`}
                  badge={`Felvételi • ${EXAM_TYPE_LABEL[examType]}`}
                  set={set}
                  onOpenTheory={() => setActiveTab('lesson')}
                  onComplete={({ score, total, percentage, level, missed }) => {
                    const earned = recordQuiz(activeSubtopic.id, examType, level, score, total, missed);
                    admissionErrorLog.logAnswers(
                      examType,
                      set[(['easy', 'medium', 'hard'] as const)[level - 1]].map((q) => ({
                        id: `quiz:${activeSubtopic.id}:${q.id}`,
                        subtopic: activeSubtopic.id,
                        correct: !missed.includes(q.id),
                      })),
                    );
                    toast.success(`${level}. szint kész: ${percentage}%${earned > 0 ? ` • +${earned} XP` : ' • a legjobb eredményed nem változott'}`);
                  }}
                />
              </div>
            );
          })()}

          {activeTab === 'quiz' && !activeSubtopic.practiceQuiz?.[examType] && (
            <div>
              {!quizStarted ? (
                /* Level Selection Landing Screen */
                <div className="animate-slide-up space-y-6 max-w-3xl mx-auto text-left">
                  <div className="text-center space-y-2 bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs font-bold text-purple-200 uppercase tracking-widest mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                      Gyakorló Kvíz
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black font-display tracking-tight text-white">
                      Válaszd ki a nehézségi szintet!
                    </h2>
                    <p className="text-sm text-purple-200/90 max-w-lg mx-auto leading-relaxed">
                      Teszteld a tudásodat a(z) <span className="font-bold text-white">{activeSubtopic.title}</span> fejezetből 3 különböző nehézségi szinten!
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* Easy Level Card */}
                    <div
                      onClick={() => {
                        setQuizDifficulty('easy');
                        setQuizStarted(true);
                        resetQuizState();
                      }}
                      className="bg-white hover:bg-emerald-50/50 border-2 border-emerald-200 hover:border-emerald-500 rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between group relative overflow-hidden"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 font-black text-lg flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                            1
                          </span>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-full border border-emerald-200">
                            🟢 Könnyű
                          </span>
                        </div>
                        <div>
                          <h3 className="text-lg font-black text-slate-800 group-hover:text-emerald-800 transition-colors">
                            Alapszintű Kvíz
                          </h3>
                          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                            Alapvető típusfeladatok, szisztematikus felsorolás és közérthető feladványok.
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-emerald-100 flex items-center justify-between text-xs font-extrabold text-emerald-700">
                        <span>10 Kérdés</span>
                        <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Indítás →
                        </span>
                      </div>
                    </div>

                    {/* Medium Level Card */}
                    <div
                      onClick={() => {
                        setQuizDifficulty('medium');
                        setQuizStarted(true);
                        resetQuizState();
                      }}
                      className="bg-white hover:bg-amber-50/50 border-2 border-amber-200 hover:border-amber-500 rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between group relative overflow-hidden"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 font-black text-lg flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                            2
                          </span>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700 bg-amber-100/80 px-2.5 py-1 rounded-full border border-amber-200">
                            🟡 Közepes
                          </span>
                        </div>
                        <div>
                          <h3 className="text-lg font-black text-slate-800 group-hover:text-amber-800 transition-colors">
                            Középhaladó Kvíz
                          </h3>
                          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                            Összetettebb sorrendek, gondolkodtató feladatok és logikai kapcsolatok.
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-amber-100 flex items-center justify-between text-xs font-extrabold text-amber-700">
                        <span>10 Kérdés</span>
                        <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Indítás →
                        </span>
                      </div>
                    </div>

                    {/* Hard Level Card */}
                    <div
                      onClick={() => {
                        setQuizDifficulty('hard');
                        setQuizStarted(true);
                        resetQuizState();
                      }}
                      className="bg-white hover:bg-rose-50/50 border-2 border-rose-200 hover:border-rose-500 rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between group relative overflow-hidden"
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 font-black text-lg flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                            3
                          </span>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 bg-rose-100/80 px-2.5 py-1 rounded-full border border-rose-200">
                            🔴 Nehéz
                          </span>
                        </div>
                        <div>
                          <h3 className="text-lg font-black text-slate-800 group-hover:text-rose-800 transition-colors">
                            Haladó Kvíz
                          </h3>
                          <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                            Nehezebb felvételi típusfeladatok és mélyebb gondolkodást igénylő kérdések.
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-rose-100 flex items-center justify-between text-xs font-extrabold text-rose-700">
                        <span>10 Kérdés</span>
                        <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Indítás →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Active Quiz View */
                <div className="animate-slide-up text-left max-w-3xl mx-auto w-full">
                  {quizQuestions.length === 0 ? (
                    <div className="text-center py-12 p-8 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                      <Info className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                      <p className="text-slate-500 text-sm">Ehhez a témakörhöz és felvételi típushoz jelenleg még nincsenek feltöltve tesztkérdések.</p>
                      <Button onClick={() => setQuizStarted(false)} variant="outline" className="mt-4 rounded-xl text-xs font-bold">
                        Vissza a szintválasztáshoz
                      </Button>
                    </div>
                  ) : isQuizFinished ? (
                    /* Quiz Complete Card */
                    <Card className="rounded-3xl border-slate-100 shadow-lg text-center overflow-hidden">
                      <div className="h-32 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 flex items-center justify-center text-white relative">
                        <Award className="w-16 h-16 text-yellow-300 drop-shadow-md animate-bounce" />
                        <div className="absolute bottom-2 text-xs font-bold text-purple-100">Kvíz befejezve!</div>
                      </div>
                      <CardContent className="p-6 space-y-6">
                        <div>
                          <h3 className="text-lg font-black text-slate-800">Szép munka!</h3>
                          <p className="text-xs text-slate-400 mt-1">Sikeresen megválaszoltad az összes kérdést.</p>
                        </div>

                        <div className="flex items-center justify-center gap-6 py-2">
                          <div className="text-center">
                            <div className="text-2xl font-black text-slate-800">{correctAnswersCount} / {quizQuestions.length}</div>
                            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Helyes válasz</div>
                          </div>
                          <div className="w-px h-10 bg-slate-200" />
                          <div className="text-center">
                            <div className="text-2xl font-black text-amber-500">+{xpEarned} XP</div>
                            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">XP jutalom</div>
                          </div>
                          <div className="w-px h-10 bg-slate-200" />
                          <div className="text-center">
                            <div className="text-2xl font-black text-purple-600">{scorePercentage}%</div>
                            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Eredmény</div>
                          </div>
                        </div>

                        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-xs text-slate-600">
                          {scorePercentage === 100 ? (
                            <p className="font-bold text-emerald-600">Hibátlan teljesítmény! Gratulálunk a 100%-hoz! 🌟</p>
                          ) : scorePercentage >= 60 ? (
                            <p className="font-semibold text-indigo-600">Sikeres teszt! Már jó úton jársz a felkészülésben. 👍</p>
                          ) : (
                            <p className="text-amber-600 font-semibold">Gyakorolj még egy kicsit a kidolgozott tananyag segítségével, majd próbáld újra! 💪</p>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                          <Button
                            onClick={resetQuizState}
                            variant="outline"
                            className="flex-1 rounded-xl h-11 text-xs font-bold gap-2"
                          >
                            <RotateCcw className="w-4 h-4" />
                            Újraindítás
                          </Button>
                          <Button
                            onClick={() => setQuizStarted(false)}
                            variant="outline"
                            className="flex-1 border-purple-200 text-purple-700 hover:bg-purple-50 rounded-xl h-11 text-xs font-bold gap-2"
                          >
                            Szintváltás
                          </Button>
                          <Button
                            onClick={() => setActiveTab('lesson')}
                            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white rounded-xl h-11 text-xs font-bold"
                          >
                            Vissza a Tananyaghoz
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ) : (
                    /* Question Card */
                    <Card className="rounded-3xl border-slate-100 shadow-md">
                      <CardHeader className="p-6 pb-2">
                        <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
                          <span className={cn(
                            "px-3 py-1 rounded-full font-bold text-xs flex items-center gap-1.5",
                            quizDifficulty === 'easy' && "bg-emerald-100 text-emerald-800 border border-emerald-200",
                            quizDifficulty === 'medium' && "bg-amber-100 text-amber-800 border border-amber-200",
                            quizDifficulty === 'hard' && "bg-rose-100 text-rose-800 border border-rose-200"
                          )}>
                            <span>{currentQuestionIndex + 1}. Kérdés / {quizQuestions.length}</span>
                            <span className="opacity-70">&bull; {quizDifficulty === 'easy' ? 'Könnyű' : quizDifficulty === 'medium' ? 'Közepes' : 'Nehéz'}</span>
                          </span>
                          <button
                            onClick={() => setQuizStarted(false)}
                            className="text-xs font-bold text-purple-600 hover:text-purple-800 hover:underline flex items-center gap-1"
                          >
                            ← Szintváltás
                          </button>
                        </div>
                    <Progress value={((currentQuestionIndex) / quizQuestions.length) * 100} className="h-1.5 bg-slate-100" />
                  </CardHeader>
                  <CardContent className="p-6 space-y-6">
                    <div className="text-sm font-bold text-slate-800 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-150">
                      {quizQuestions[currentQuestionIndex].badge && (
                        <span className="inline-block mb-2 px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-black uppercase tracking-wide">
                          {quizQuestions[currentQuestionIndex].badge}
                        </span>
                      )}
                      <ReactMarkdown {...MD_PLUGINS}>
                        {quizQuestions[currentQuestionIndex].question}
                      </ReactMarkdown>
                      {quizQuestions[currentQuestionIndex].figure && (
                        <div className="mt-3 flex justify-center [&_svg]:max-w-full [&_svg]:h-auto">
                          {quizQuestions[currentQuestionIndex].figure}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      {quizQuestions[currentQuestionIndex].options.map((option, idx) => {
                        const isSelected = selectedOption === idx;
                        const isCorrectAnswer = idx === quizQuestions[currentQuestionIndex].correctAnswer;
                        const showCorrect = isAnswerChecked && isCorrectAnswer;
                        const showIncorrect = isAnswerChecked && isSelected && !isCorrectAnswer;

                        return (
                          <button
                            key={idx}
                            disabled={isAnswerChecked}
                            onClick={() => setSelectedOption(idx)}
                            className={cn(
                              "w-full text-left p-3.5 rounded-2xl border-2 transition-all flex items-start gap-3 text-xs font-semibold select-none",
                              isSelected && !isAnswerChecked && "border-purple-600 bg-purple-50/40 text-purple-900",
                              !isSelected && !isAnswerChecked && "border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50/30 text-slate-700",
                              showCorrect && "border-emerald-500 bg-emerald-50/40 text-emerald-900",
                              showIncorrect && "border-red-500 bg-red-50/40 text-red-900"
                            )}
                          >
                            <span className={cn(
                              "w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5 border",
                              isSelected && !isAnswerChecked && "bg-purple-600 text-white border-transparent",
                              !isSelected && !isAnswerChecked && "bg-slate-100 text-slate-500 border-slate-200",
                              showCorrect && "bg-emerald-500 text-white border-transparent",
                              showIncorrect && "bg-red-500 text-white border-transparent"
                            )}>
                              {idx === 0 ? 'A' : idx === 1 ? 'B' : idx === 2 ? 'C' : 'D'}
                            </span>
                            <span className="flex-1">
                              <ReactMarkdown {...MD_PLUGINS}>
                                {option}
                              </ReactMarkdown>
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="space-y-4">
                      {/* Solution Steps Button & Card */}
                      <div className="space-y-3 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setShowSolutionSteps((prev) => !prev)}
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-all shadow-2xs"
                        >
                          <Lightbulb className="w-4 h-4 text-amber-600 animate-pulse" />
                          <span>{showSolutionSteps || isAnswerChecked ? 'Megoldási lépések elrejtése' : '💡 Megoldási lépések megjelenítése'}</span>
                          {showSolutionSteps || isAnswerChecked ? <ChevronUp className="w-3.5 h-3.5 text-amber-700" /> : <ChevronDown className="w-3.5 h-3.5 text-amber-700" />}
                        </button>

                        {(showSolutionSteps || isAnswerChecked) && (
                          <div className="p-4 bg-gradient-to-br from-amber-50/90 via-purple-50/40 to-indigo-50/60 border border-amber-200/80 rounded-2xl text-xs text-slate-700 space-y-2 animate-slide-up shadow-sm">
                            <div className="flex items-center gap-2 text-amber-900 font-extrabold text-xs border-b border-amber-200/60 pb-2">
                              <Lightbulb className="w-4 h-4 text-amber-600" />
                              <span>Részletes Megoldási Lépések & Magyarázat:</span>
                            </div>
                            <div className="prose prose-sm max-w-none text-slate-800 leading-relaxed pt-1">
                              <ReactMarkdown {...MD_PLUGINS}>
                                {quizQuestions[currentQuestionIndex].explanation}
                              </ReactMarkdown>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        {!isAnswerChecked ? (
                          <Button
                            disabled={selectedOption === null}
                            onClick={handleCheckAnswer}
                            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold h-11 rounded-xl text-xs"
                          >
                            Ellenőrzés
                          </Button>
                        ) : (
                          <Button
                            onClick={handleNextQuestion}
                            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold h-11 rounded-xl text-xs gap-2"
                          >
                            {currentQuestionIndex + 1 < quizQuestions.length ? 'Következő Kérdés' : 'Kvíz Befejezése'}
                            <ArrowRight className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      )}

          {/* 5. Felvételi feladatsorok (önálló menüpont) */}
          {activeTab === 'papers' && <ExamArchive examType={examType} />}
          {activeTab === 'mock' && <MockExams examType={examType} onOpenTopic={openTopicFromMock} />}
        </div>
        )}
      </main>
    </div>
  );
}
