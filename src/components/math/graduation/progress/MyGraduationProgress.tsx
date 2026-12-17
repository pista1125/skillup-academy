import { useNavigate } from 'react-router-dom';
import { useGradExamAttempts } from '../archive/examResults';
import { useGraduationProgress } from './graduationProgress';
import { GraduationProgressPanel } from './GraduationProgressPanel';

/** A profil Aktivitásaim → „Érettségi” alfüle: a bejelentkezett diák saját érettségis eredményei. */
export default function MyGraduationProgress() {
  const { quizzes } = useGraduationProgress();
  const { attempts } = useGradExamAttempts();
  const navigate = useNavigate();
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
          A gyakorló kvízek, az OH-feladatsorok és a próbaérettségik eredményei. A tanárod is ezt látja.
        </p>
        <button onClick={() => navigate('/erettsegi')} className="rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs h-10 px-4 shadow-md">
          Érettségi felkészítő megnyitása
        </button>
      </div>
      <GraduationProgressPanel quizzes={quizzes} attempts={attempts} />
    </div>
  );
}
