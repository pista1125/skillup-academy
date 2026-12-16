/**
 * Feladattérkép (érettségi, felvételi): az OH-feladatsorok (rész)feladatai altémák szerint.
 * Minden részfeladatnak 1–3 altémája van, az első a fő téma.
 */
export interface RawTask {
  n: number;
  /** rövid leírás */
  s: string;
  /** részfeladatok: címke ('' ha nincs), pont, altémák */
  p: { l: string; pt: number; st: string[] }[];
}

export interface TaskHit {
  exam: string;
  n: number;
  /** részfeladat betűjele ('' ha nincs) */
  label: string;
  points: number;
  summary: string;
  /** az altéma a részfeladat fő témája-e */
  primary: boolean;
}

export interface CellStat {
  /** fő témaként érintett részfeladatok pontjainak összege */
  primaryPoints: number;
  /** mellékes előfordulások száma */
  secondary: number;
  tasks: string[];
}

/** „13. b)” feladathivatkozás. */
export const taskRef = (n: number, label: string) => `${n}.${label ? ` ${label})` : ''}`;

export function createTaskMap<L extends string>(
  exams: Record<string, RawTask[]>,
  /** a feladatsor kulcsa az adott szinthez tartozik-e, és a legújabbal kezdődő sorrend */
  { hasLevel, compare }: { hasLevel: (key: string, level: L) => boolean; compare: (a: string, b: string) => number },
) {
  /** A feltérképezett feladatsorok kulcsai az adott szinten, a legújabbal kezdve. */
  const mappedExams = (level: L): string[] =>
    Object.keys(exams)
      .filter((k) => hasLevel(k, level))
      .sort(compare);

  /** Az altémát érintő (rész)feladatok az adott szint feladatsoraiban, a legújabbal kezdve. */
  const tasksForSubtopic = (subtopicId: string, level: L): TaskHit[] =>
    mappedExams(level).flatMap((exam) =>
      exams[exam].flatMap((t) =>
        t.p.flatMap((p) => {
          const i = p.st.indexOf(subtopicId);
          return i >= 0 ? [{ exam, n: t.n, label: p.l, points: p.pt, summary: t.s, primary: i === 0 }] : [];
        }),
      ),
    );

  /** Altéma × feladatsor mátrix: melyik vizsgán mennyi pont jutott az altémára. */
  const subtopicExamMatrix = (level: L): Map<string, Map<string, CellStat>> => {
    const m = new Map<string, Map<string, CellStat>>();
    for (const exam of mappedExams(level))
      for (const t of exams[exam])
        for (const p of t.p)
          p.st.forEach((sub, i) => {
            const row = m.get(sub) ?? new Map<string, CellStat>();
            m.set(sub, row);
            const c = row.get(exam) ?? { primaryPoints: 0, secondary: 0, tasks: [] };
            row.set(exam, c);
            if (i === 0) c.primaryPoints += p.pt;
            else c.secondary += 1;
            const ref = taskRef(t.n, p.l);
            if (!c.tasks.includes(ref)) c.tasks.push(ref);
          });
    return m;
  };

  /** Egy feladat fő altémája (a legtöbb pontot érő részfeladat fő témája) és rövid leírása. */
  const taskInfo = (exam: string, n: number): { subtopic: string; summary: string } | null => {
    const t = exams[exam]?.find((x) => x.n === n);
    if (!t) return null;
    const main = [...t.p].sort((a, b) => b.pt - a.pt)[0];
    return { subtopic: main.st[0], summary: t.s };
  };

  return { mappedExams, tasksForSubtopic, subtopicExamMatrix, taskInfo };
}
