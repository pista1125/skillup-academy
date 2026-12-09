import { GRADE1 } from './grade1';
import { GRADE2 } from './grade2';
import { GRADE3 } from './grade3';
import { GRADE4 } from './grade4';
import { GRADE5 } from './grade5';
import { GRADE6 } from './grade6';
import { GRADE7 } from './grade7';
import { GRADE8 } from './grade8';
import { GRADE9 } from './grade9';
import { GRADE10 } from './grade10';
import { GRADE11 } from './grade11';
import { GRADE12 } from './grade12';
import type { Task, TaskType } from './types';
import { hashString, makeRng } from './util';

export const TASK_TYPES: TaskType[] = [
  ...GRADE1, ...GRADE2, ...GRADE3, ...GRADE4, ...GRADE5, ...GRADE6,
  ...GRADE7, ...GRADE8, ...GRADE9, ...GRADE10, ...GRADE11, ...GRADE12,
];

export const TYPE_BY_ID: Record<string, TaskType> = Object.fromEntries(TASK_TYPES.map((t) => [t.id, t]));

/** Az eszközben megjelenő évfolyamok; amelyikhez még nincs típus, az „Hamarosan”. */
export const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

export const typesForGrade = (grade: number) => TASK_TYPES.filter((t) => t.grade === grade);

/** Egy évfolyam típusai témakörönként, a felvétel sorrendjében. */
export function groupsForGrade(grade: number): { group: string; types: TaskType[] }[] {
  const out: { group: string; types: TaskType[] }[] = [];
  for (const t of typesForGrade(grade)) {
    const g = out.find((x) => x.group === t.group);
    if (g) g.types.push(t);
    else out.push({ group: t.group, types: [t] });
  }
  return out;
}

/**
 * Egy típus feladatsora adott seeddel. A `take(n)` mindig ugyanannak a sorozatnak
 * az elejét adja, ismétlődés nélkül; ha a típus készlete kimerül, kevesebbet.
 */
export interface TaskStream {
  take: (n: number) => Task[];
}

export function taskStream(type: TaskType, seed: number): TaskStream {
  const rng = makeRng(hashString(`${seed}:${type.id}`));
  const tasks: Task[] = [];
  const seen = new Set<string>();
  let exhausted = false;
  return {
    take(n) {
      while (tasks.length < n && !exhausted) {
        let found = false;
        for (let attempt = 0; attempt < 80 && !found; attempt++) {
          const task = type.gen(rng);
          if (seen.has(task.key)) continue;
          seen.add(task.key);
          tasks.push(task);
          found = true;
        }
        if (!found) exhausted = true;
      }
      return tasks.slice(0, n);
    },
  };
}
