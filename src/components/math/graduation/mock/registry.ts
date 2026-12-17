import type { GradLevel } from '../types';
import type { GradMockExam } from './types';
import { kozep1 } from './sets/kozep-01';
import { emelt1 } from './sets/emelt-01';

/** Az összes saját próbaérettségi. Ellenőrzés: src/test/graduationMock.test.ts. */
export const GRAD_MOCK_EXAMS: GradMockExam[] = [kozep1, emelt1];

export const gradMocksFor = (level: GradLevel) => GRAD_MOCK_EXAMS.filter((e) => e.level === level).sort((a, b) => a.index - b.index);
