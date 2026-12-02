import { useNavigate } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { useExamAttempts } from '../archive/examResults';
import { useAdmissionProgress } from './admissionProgress';
import { AdmissionProgressPanel } from './AdmissionProgressPanel';

/** A profil „Felvételi” füle: a bejelentkezett diák saját felvételis eredményei. */
export default function MyAdmissionProgress({ embedded = false }: { embedded?: boolean }) {
  const { quizzes } = useAdmissionProgress();
  const { attempts } = useExamAttempts();
  const navigate = useNavigate();
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className={embedded ? 'flex justify-end' : 'flex flex-col'}>
      {embedded ? (
        <button onClick={() => navigate('/felveteli')} className="rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs h-10 px-4 shadow-md">
          Felvételi felkészítő megnyitása
        </button>
      ) : (
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/70 dark:border-slate-800">
        <div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white tracking-tight mb-1 flex items-center gap-2.5">
            <GraduationCap className="w-7 h-7 text-purple-600" />
            Felvételi felkészülés
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
            A gyakorló kvízek, a hivatalos feladatsorok próbaírásai és a próbafelvételik eredményei. A tanárod is ezt látja.
          </p>
        </div>
        <button
          onClick={() => navigate('/felveteli')}
          className="rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs h-10 px-4 shadow-md self-start sm:self-auto"
        >
          Felvételi felkészítő megnyitása
        </button>
      </div>
      )}
      </div>
      <AdmissionProgressPanel quizzes={quizzes} attempts={attempts} />
    </div>
  );
}
