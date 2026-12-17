import { PrintShell, PrintTask } from '../../admission/mock/PrintableExam';
import { EXAM_RULES, PART1_MINUTES } from '../archive/ohExams';
import { gradMockParts, gradMockTitle, gradTaskMax, type GradMockExam } from './types';

/** A próbaérettségi nyomtatható feladatlapja. A kidolgozandó feladatokat külön lapon kell megoldani. */
export function GradPrintable({ exam }: { exam: GradMockExam }) {
  const rules = EXAM_RULES[exam.level];
  return (
    <PrintShell>
      {() => (
        <>
          <header className="border-b-2 border-black pb-2 mb-4">
            <div className="text-[10pt]">DiákZóna – próbaérettségi</div>
            <h1 className="text-[16pt] font-bold">Matematika, {gradMockTitle(exam)}</h1>
            <div className="text-[10pt]">
              Időtartam: {rules.minutes} perc
              {exam.level === 'kozep' && ` (I. rész: ${PART1_MINUTES} perc, II. rész: ${rules.minutes - PART1_MINUTES} perc)`} • Elérhető: {rules.maxPoints} pont • Név: ……………………………………
            </div>
            <div className="text-[10pt]">
              Használható: függvénytáblázat, szöveg tárolására nem alkalmas zsebszámológép, körző, vonalzó, szögmérő. A hosszabb feladatokat külön lapon, részletesen dolgozza ki!
            </div>
          </header>
          {gradMockParts(exam).map((p, pi) => (
            <div key={p.id} style={pi > 0 ? { breakBefore: 'page' } : undefined}>
              <h2 className="text-[14pt] font-bold mb-2">{p.label}</h2>
              {p.tasks.length > p.required && (
                <p className="text-[10pt] mb-3">
                  {p.tasks[0] === 5 ? 'Az' : 'A'} {p.tasks[0]}–{p.tasks[p.tasks.length - 1]}. feladatok közül csak {p.required} feladatot kell megoldania. A nem választott feladat sorszáma: ………
                </p>
              )}
              {p.tasks.map((n) => {
                const t = exam.tasks[n - 1];
                return <PrintTask key={n} n={n} max={gradTaskMax(t)} intro={t.intro} figure={t.figure} items={t.items} selfSpace={p.id === 'I' && exam.level === 'kozep'} />;
              })}
            </div>
          ))}
        </>
      )}
    </PrintShell>
  );
}
