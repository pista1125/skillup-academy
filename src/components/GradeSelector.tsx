import { GradeLevel } from '@/types/education';
import { GraduationCap, School } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GradeSelectorProps {
  selectedGrade: GradeLevel | null;
  onSelectGrade: (grade: GradeLevel) => void;
}

interface Stage {
  name: string;
  grades: GradeLevel[];
  /** Csempe: telt szín, hover és kiválasztott állapot */
  tile: string;
  selected: string;
  heading: string;
}

/** Tagozatonként egy szín (a logó színeiből): alsó zöld, felső kék, középiskola narancs. */
const stages: Stage[] = [
  {
    name: 'Alsó tagozat',
    grades: [1, 2, 3, 4],
    tile: 'bg-emerald-700 hover:bg-emerald-800 focus-visible:ring-emerald-300',
    selected: 'bg-emerald-900 ring-4 ring-emerald-300',
    heading: 'text-emerald-700 dark:text-emerald-400',
  },
  {
    name: 'Felső tagozat',
    grades: [5, 6, 7, 8],
    tile: 'bg-blue-700 hover:bg-blue-800 focus-visible:ring-blue-300',
    selected: 'bg-blue-900 ring-4 ring-blue-300',
    heading: 'text-blue-700 dark:text-blue-400',
  },
  {
    name: 'Középiskola',
    grades: ['high-1', 'high-2', 'high-3', 'high-4'],
    tile: 'bg-amber-700 hover:bg-amber-800 focus-visible:ring-amber-300',
    selected: 'bg-amber-900 ring-4 ring-amber-300',
    heading: 'text-amber-700 dark:text-amber-400',
  },
];

const gradeNumber = (grade: GradeLevel): number | string => {
  if (typeof grade === 'number') return grade;
  const m = /^high-(\d)$/.exec(grade);
  return m ? 8 + Number(m[1]) : grade;
};

export function GradeSelector({ selectedGrade, onSelectGrade }: GradeSelectorProps) {
  return (
    <div className="space-y-5">
      {/* Évfolyamok tagozatonként */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-4 sm:px-5 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 shadow-sm">
        {stages.map((stage) => (
          <div key={stage.name}>
            <h2 className={cn('font-display font-semibold text-[15px] mb-2', stage.heading)}>{stage.name}</h2>
            <div className="grid grid-cols-4 md:grid-cols-2 gap-2">
              {stage.grades.map((grade) => {
                const isSelected = selectedGrade === grade;
                return (
                  <button
                    key={grade}
                    type="button"
                    onClick={() => onSelectGrade(grade)}
                    aria-pressed={isSelected}
                    aria-label={`${gradeNumber(grade)}. osztály`}
                    className={cn(
                      'h-12 sm:h-[52px] rounded-lg text-white flex items-center justify-center gap-1.5 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4',
                      isSelected ? stage.selected : stage.tile,
                    )}
                  >
                    <span className="font-display font-bold text-xl sm:text-2xl leading-none">{gradeNumber(grade)}.</span>
                    <span className="hidden sm:inline text-[13px] font-bold">osztály</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Vizsgafelkészítés */}
      <div>
        <h2 className="mb-2 text-xs font-extrabold tracking-[0.08em] uppercase text-slate-600 dark:text-zinc-400">Vizsgafelkészítés</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => onSelectGrade('admission')}
            aria-pressed={selectedGrade === 'admission'}
            className={cn(
              'text-left flex items-center gap-3.5 px-4 py-3 rounded-xl border transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300',
              'bg-blue-50 border-blue-200 dark:bg-blue-950/40 dark:border-blue-900',
              selectedGrade === 'admission' && 'ring-4 ring-blue-300',
            )}
          >
            <span className="shrink-0 w-10 h-10 rounded-lg bg-blue-700 text-white flex items-center justify-center">
              <School className="w-5 h-5" />
            </span>
            <span className="min-w-0">
              <span className="block font-display font-bold text-base sm:text-lg text-blue-900 dark:text-blue-200">Felvételi felkészítés</span>
              <span className="block text-sm text-slate-700 dark:text-zinc-300">Központi írásbeli: témakörök, feladatsorok, próbafelvételi.</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectGrade('graduation')}
            aria-pressed={selectedGrade === 'graduation'}
            className={cn(
              'text-left flex items-center gap-3.5 px-4 py-3 rounded-xl border transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300',
              'bg-orange-50 border-orange-200 dark:bg-orange-950/30 dark:border-orange-900',
              selectedGrade === 'graduation' && 'ring-4 ring-amber-300',
            )}
          >
            <span className="shrink-0 w-10 h-10 rounded-lg bg-amber-700 text-white flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </span>
            <span className="min-w-0">
              <span className="block font-display font-bold text-base sm:text-lg text-orange-900 dark:text-orange-200">Érettségi felkészítés</span>
              <span className="block text-sm text-slate-700 dark:text-zinc-300">Közép- és emelt szint: témakörök és korábbi feladatsorok.</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
