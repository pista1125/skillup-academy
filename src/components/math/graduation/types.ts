import type { LessonBlock, PracticeQuizSet } from '../admission/types';

/**
 * Érettségi felkészítő – közös típusok.
 *
 * Szintek: 'kozep' = középszint, 'emelt' = emelt szint (a 2024-től érvényes vizsgaleírás szerint).
 * Az emelt szint a középszint anyagát is tartalmazza: a csak emelt szintű altéma `levels: ['emelt']`,
 * a közös altémák emelt többletét a `requirementsEmelt` írja le.
 */
export type GradLevel = 'kozep' | 'emelt';

export const ALL_GRAD_LEVELS: GradLevel[] = ['kozep', 'emelt'];

export const GRAD_LEVEL_LABEL: Record<GradLevel, string> = {
  kozep: 'Középszint',
  emelt: 'Emelt szint',
};

/** A vizsgaleírás öt nagy témaköre (az oldalsáv szakaszcímei). */
export type GradBlockId = 'gondolkodas' | 'algebra' | 'fuggvenyek' | 'geometria' | 'statisztika';

/** Tananyagblokk érettségi szintekkel (a felvételi LessonBlock-ja). */
export type GradLessonBlock = LessonBlock<GradLevel>;
export type { PracticeQuizSet };

export interface GradBlock {
  id: GradBlockId;
  /** Római szám + név, pl. „I. Gondolkodási módszerek”. */
  title: string;
  /** A feladatsorokban képviselt arány a vizsgaleírás szerint (%). */
  weight: Record<GradLevel, number>;
}

export interface GraduationSubtopic {
  id: string;
  title: string;
  /** Menüben használt rövid cím (ha hiányzik: title). */
  shortTitle?: string;
  /** Mely szintek anyaga; ha hiányzik: mindkettőé. A csak emelt szintű altéma: ['emelt']. */
  levels?: GradLevel[];
  /**
   * Tervezett, még tartalom nélküli altéma: a menüben „Hamarosan” címkével látszik, a tartalom helyén
   * előzetes kártya jelenik meg (a requirements* mezők szövegével).
   */
  comingSoon?: boolean;
  /** Mit kell tudni középszinten (üres, ha az altéma csak emelt szintű). */
  requirementsKozep: string;
  /** Mit kell tudni emelt szinten (a középszint fölötti többlet kiemelve). */
  requirementsEmelt: string;

  /** „Tananyag” fül: blokkos elméleti tananyag (a felvételi blokkjaival, a szintek: kozep | emelt). */
  lesson?: GradLessonBlock[];
  /** „Kidolgozott feladatok” fül: lépésenként megoldott példák, tipikus hibák, érettségi feladatok pontozással. */
  workedExamples?: GradLessonBlock[];
  /** Gyakorló kvíz szintenként (3 nehézség × 10 kérdés). */
  practiceQuiz?: Partial<Record<GradLevel, PracticeQuizSet>>;
}

export interface GraduationTopic {
  id: string;
  /** Számozott cím, pl. „6. Egyenletek és egyenlőtlenségek”. */
  title: string;
  icon: string;
  block: GradBlockId;
  /** Mely szintek anyaga; ha hiányzik: mindkettőé (az Analízis csak emelt). */
  levels?: GradLevel[];
  subtopics: GraduationSubtopic[];
}

/** Van-e már tartalma az altémának (nem „Hamarosan”). */
export const hasContent = (s: Pick<GraduationSubtopic, 'comingSoon'>) => !s.comingSoon;

/** Tervezett („Hamarosan”) altéma létrehozása – a tartalom később kerül bele. */
export const comingSoonSubtopic = (s: Omit<GraduationSubtopic, 'comingSoon'>): GraduationSubtopic => ({ ...s, comingSoon: true });

/** Az adott szinten látható-e az elem. */
export const isForGradLevel = (levels: GradLevel[] | undefined, level: GradLevel) => !levels || levels.includes(level);

/** Csak emelt szintű-e az elem. */
export const isEmeltOnly = (levels: GradLevel[] | undefined) => !!levels && levels.length === 1 && levels[0] === 'emelt';
