import type { ReactNode } from 'react';
import type { MockItem } from '../../admission/mock/types';
import { EXAM_RULES, PART1_MAX, partsFor, type ExamPart } from '../archive/ohExams';
import type { GradLevel } from '../types';

/**
 * Próbaérettségi – saját feladatsorok a hivatalos írásbeli szerkezetében.
 *  - középszint: I. rész 12 feladat (30 pont, 45 perc); II. A 3 feladat (36 pont), II. B 3 × 17 pontból 2 (135 perc);
 *  - emelt szint: I. rész 4 feladat (51 pont), II. rész 5 × 16 pontból 4 (240 perc).
 * A tételek a próbafelvételi formátumát használják (gépi válasz vagy önjavítás kulccsal), altémával kiegészítve.
 */

/** Önjavított tétel végeredménye, amelyet a gép összevet a beírttal (pontot nem ad rá, csak jelzi, egyezik-e). */
export interface FinalResult {
  label: string;
  value: number;
  /** megengedett eltérés a kerekítés miatt (alapból 0) */
  tol?: number;
  suffix?: string;
}

export interface GradMockItem extends MockItem {
  /** Az altéma (GraduationSubtopic.id), amelyhez a tétel tartozik: ez alapján készül a témakörönkénti kép. */
  subtopic: string;
  finals?: FinalResult[];
  /** Ábra a mintamegoldáshoz (csak a javításkor látszik). */
  solutionFigure?: ReactNode;
}

export interface GradMockTask {
  badge: string;
  intro: string;
  figure?: ReactNode;
  items: GradMockItem[];
}

export interface GradMockExam {
  level: GradLevel;
  /** Sorszám a szinten belül. */
  index: number;
  tasks: GradMockTask[];
}

/** pl. „proba_1_kozep” – a harmadik tag a szint, mint az OH-soroknál („2024_maj_kozep”). */
export const gradMockKey = (e: Pick<GradMockExam, 'level' | 'index'>) => `proba_${e.index}_${e.level}`;
export const gradMockTitle = (e: Pick<GradMockExam, 'level' | 'index'>) => `${e.index}. próbaérettségi – ${e.level === 'kozep' ? 'középszint' : 'emelt szint'}`;

export const gradTaskMax = (t: GradMockTask) => t.items.reduce((s, it) => s + it.points, 0);
export const gradMockParts = (e: GradMockExam): ExamPart[] => partsFor(e.level, e.tasks.length);
export const gradMockMax = (e: GradMockExam, mode: 'full' | 'part1') => (mode === 'part1' ? PART1_MAX : EXAM_RULES[e.level].maxPoints);

/** A tétel kulcsa a válaszokban és a mentett tételpontokban, pl. „13.a” (a feladat sorszáma 1-től). */
export const gradItemKey = (n: number, it: Pick<MockItem, 'id'>) => `${n}.${it.id}`;
