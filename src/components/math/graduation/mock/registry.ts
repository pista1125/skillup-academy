import type { GradLevel } from '../types';
import type { GradMockExam } from './types';
import { kozep1 } from './sets/kozep-01';
import { kozep2 } from './sets/kozep-02';
import { kozep3 } from './sets/kozep-03';
import { kozep4 } from './sets/kozep-04';
import { kozep5 } from './sets/kozep-05';
import { emelt1 } from './sets/emelt-01';
import { emelt2 } from './sets/emelt-02';
import { emelt3 } from './sets/emelt-03';
import { emelt4 } from './sets/emelt-04';
import { emelt5 } from './sets/emelt-05';

/** Az összes saját próbaérettségi. Ellenőrzés: src/test/graduationMock.test.ts. */
export const GRAD_MOCK_EXAMS: GradMockExam[] = [kozep1, kozep2, kozep3, kozep4, kozep5, emelt1, emelt2, emelt3, emelt4, emelt5];

export const gradMocksFor = (level: GradLevel) => GRAD_MOCK_EXAMS.filter((e) => e.level === level).sort((a, b) => a.index - b.index);
