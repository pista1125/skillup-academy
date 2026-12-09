import type { ReactNode } from 'react';

/**
 * Felvételi felkészítő – közös típusok.
 *
 * Vizsgatípusok (a központi írásbeli szerint):
 *  - '9-osztaly' : 8. osztályosok, 9. évfolyamra (4 évfolyamos gimnázium / szakgimnázium)
 *  - '6-osztaly' : 6. osztályosok, 6 évfolyamos gimnáziumba
 *  - '8-osztaly' : 4. osztályosok, 8 évfolyamos gimnáziumba
 */
export type ExamType = '9-osztaly' | '6-osztaly' | '8-osztaly';

export const ALL_EXAM_TYPES: ExamType[] = ['9-osztaly', '6-osztaly', '8-osztaly'];

export const EXAM_TYPE_LABEL: Record<ExamType, string> = {
  '9-osztaly': '8. osztályosoknak',
  '6-osztaly': '6. osztályosoknak',
  '8-osztaly': '4. osztályosoknak',
};

/** Markdown + KaTeX ($…$) szöveg. */
export type Md = string;

// ─────────────────────────────────────────────────────────────
// Kvíz
// ─────────────────────────────────────────────────────────────

export interface AdmissionQuizQuestion {
  id: string;
  question: Md;
  options: Md[];
  correctAnswer: number; // 0-based index
  explanation: Md;
  /** Rövid feladattípus-címke (pl. „Ágrajz”, „Szorzási szabály”). */
  badge?: string;
  /** Segítő ábra – nem árulhatja el a megoldást (az ismeretlen „?”). */
  figure?: ReactNode;
  /** Mely vizsgatípusnál jelenjen meg; ha hiányzik: mindegyiknél. */
  levels?: ExamType[];
}

// ─────────────────────────────────────────────────────────────
// Gyakorló kvíz (az évfolyamok kvízsablonjával jelenik meg)
// ─────────────────────────────────────────────────────────────

export interface PracticeQuestion {
  id: string;
  /** Kérdés (markdown + KaTeX megengedett). */
  question: Md;
  /** 4 válaszlehetőség; a sablon megkeveri őket. Mind különböző legyen! */
  options: Md[];
  /** A helyes válasz indexe az options tömbben. */
  correctAnswer: number;
  /** Magyarázat a válasz után (rövid, a megoldás menetével). */
  explanation: Md;
  /** Rövid feladattípus-címke (pl. „Venn-diagram”). */
  questionTypeBadge: string;
  /** Segítő ábra – nem árulhatja el a megoldást. */
  figure?: ReactNode;
}

export interface PracticeQuizSet {
  easy: PracticeQuestion[];
  medium: PracticeQuestion[];
  hard: PracticeQuestion[];
  /** A kvíz „Segédlet” paneljének kártyái. */
  cheatSheets?: { title: string; items: string[] }[];
}

// ─────────────────────────────────────────────────────────────
// Kidolgozott tananyag – blokkok
// ─────────────────────────────────────────────────────────────

interface BlockBase<L extends string = ExamType> {
  /** Mely vizsgatípusnál / szinten jelenjen meg; ha hiányzik: mindegyiknél. */
  levels?: L[];
}

export interface SolutionStep {
  text: Md;
  figure?: ReactNode;
}

/** A blokk-típus a szint típusára generikus: a felvételinél ExamType, az érettséginél GradLevel. */
export type LessonBlock<L extends string = ExamType> = BlockBase<L> &
  (
    /** Nyitó doboz: mit és hogyan kér ebből a felvételi. */
    | { type: 'exam-focus'; body: Md; typicalTasks?: Md[] }
    /** Számozott szakaszcím (a tartalomjegyzék is ebből épül). */
    | { type: 'section'; title: string }
    /** Folyó elméleti szöveg. */
    | { type: 'text'; body: Md }
    /** Kiemelt fogalom. */
    | { type: 'definition'; term: string; body: Md }
    /** Szabály / képlet / módszer kiemelve. */
    | { type: 'rule'; title: string; body: Md }
    /** Önálló ábra felirattal. */
    | { type: 'figure'; figure: ReactNode; caption?: Md }
    /** Kidolgozott példa lépésenként lenyitható megoldással. */
    | {
        type: 'example';
        title: string;
        difficulty: 1 | 2 | 3;
        /** Melyik elméleti részre épül (a Tananyag szakaszcíme). */
        basedOn?: string;
        problem: Md;
        figure?: ReactNode;
        steps: SolutionStep[];
        answer: Md;
      }
    /** „Így jöhet a felvételin” – felvételi stílusú, pontozott feladat. */
    | {
        type: 'exam-task';
        title: string;
        points: number;
        problem: Md;
        figure?: ReactNode;
        steps: SolutionStep[];
        answer: Md;
        scoring?: Md[];
      }
    /** Tipikus hiba: rossz gondolatmenet → miért rossz → helyesen. */
    | { type: 'mistake'; title: string; wrong: Md; why: Md; right: Md; figure?: ReactNode }
    /** Trükk, ellenőrzési fogás. */
    | { type: 'tip'; title: string; body: Md }
    /** Gyors önellenőrzés: azonnali visszajelzéses mini-kérdések. */
    | {
        type: 'check';
        questions: { question: Md; options: Md[]; correct: number; feedback: Md; levels?: L[] }[];
      }
    /** Összefoglaló kártya. */
    | { type: 'summary'; items: Md[] }
    /** Átvezetés a másik fülre (Tananyag ↔ Kidolgozott feladatok). */
    | { type: 'link'; target: 'examples' | 'theory'; body: Md }
  );

// ─────────────────────────────────────────────────────────────
// Altéma, témakör
// ─────────────────────────────────────────────────────────────

export interface AdmissionSubtopicContent {
  id: string;
  title: string;
  /** Menüben használt rövid cím (ha hiányzik: title). */
  shortTitle?: string;
  level: number; // Nesting depth: 0, 1, 2...
  /** Mely vizsgatípusok anyaga; ha hiányzik: mindegyiké. */
  levels?: ExamType[];
  /**
   * Tervezett, még tartalom nélküli altéma: a menüben „Hamarosan” címkével látszik, a tartalom helyén egy
   * előzetes kártya jelenik meg (a requirements* mezők szövegével). A haladás, a kiosztás és a kvíz kihagyja.
   */
  comingSoon?: boolean;

  requirements9th: string;
  requirements6th: string;
  requirements8th: string;

  /** „Tananyag” fül: blokkos elméleti tananyag. Ha megvan, ez jelenik meg. */
  lesson?: LessonBlock[];
  /** „Kidolgozott feladatok” fül: lépésenként megoldott példák, tipikus hibák, felvételi feladatok. */
  workedExamples?: LessonBlock[];

  /** Régi markdown-tananyag (fallback, amíg az altéma nincs átdolgozva). */
  lesson9th?: Md;
  lesson6th?: Md;
  lesson8th?: Md;

  /** Új gyakorló kvíz vizsgatípusonként (3 nehézség × 10 kérdés). Ha megvan, ez jelenik meg. */
  practiceQuiz?: Partial<Record<ExamType, PracticeQuizSet>>;

  quiz9th?: AdmissionQuizQuestion[];
  quiz6th?: AdmissionQuizQuestion[];
  quiz8th?: AdmissionQuizQuestion[];
  quizEasy?: AdmissionQuizQuestion[];
  quizMedium?: AdmissionQuizQuestion[];
  quizHard?: AdmissionQuizQuestion[];
}

export interface AdmissionTopic {
  id: string;
  title: string;
  icon: string;
  color: string;
  subtopics: AdmissionSubtopicContent[];
}

/** Van-e már tartalma az altémának (nem „Hamarosan”). */
export const hasContent = (s: Pick<AdmissionSubtopicContent, 'comingSoon'>) => !s.comingSoon;

/** Tervezett („Hamarosan”) altéma létrehozása – a tartalom később kerül bele. */
export const comingSoonSubtopic = (
  s: Pick<AdmissionSubtopicContent, 'id' | 'title' | 'levels' | 'requirements9th' | 'requirements6th' | 'requirements8th'> & { shortTitle?: string },
): AdmissionSubtopicContent => ({ ...s, level: 0, comingSoon: true });

/** Segédfüggvény: az adott vizsgatípusnál látható-e az elem. */
export const isForLevel = <L extends string>(levels: L[] | undefined, exam: L) =>
  !levels || levels.includes(exam);
