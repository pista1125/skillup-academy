import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { EXAM_TYPE_LABEL } from '../types';
import { InlineMarkdown, LessonMarkdown } from '../lesson/LessonMarkdown';
import { examMax, taskMax, type MockExam, type MockItem } from './types';

/**
 * Nyomtatható feladatlap (a próbafelvételi és a próbaérettségi közös kerete). Képernyőn rejtett; nyomtatáskor
 * (printExam) csak ez látszik. Közvetlenül a <body>-ba kerül, mert az oldal görgethető dobozai egy lapra vágnák.
 * A választható tételeknél a lehetőségek, a többinél kipontozott hely a válasznak.
 */
const PRINT_CSS = `
.mock-print { display: none; }
@media print {
  html, body.mock-printing { height: auto !important; overflow: visible !important; background: #fff !important; }
  body.mock-printing > *:not(.mock-print) { display: none !important; }
  body.mock-printing > .mock-print { display: block !important; width: 100%; background: #fff; }
  /* az index.css nyomtatáskor mindent elrejt (body *), ezért itt vissza kell kapcsolni */
  body.mock-printing > .mock-print, body.mock-printing > .mock-print * { visibility: visible !important; }
  .mock-print section { break-inside: avoid; }
  @page { margin: 14mm; }
}`;

/**
 * Nyomtatás indítása. A nyomtatható példány csak ilyenkor kerül az oldalra – különben az ábrák SVG-azonosítói
 * (nyílhegy, vágómaszk) kétszer szerepelnének, és a böngésző a rejtett példányét használná (láthatatlan nyilak).
 */
export function printExam() {
  window.dispatchEvent(new Event('mock-print'));
}

/** A nyomtatási keret: csak nyomtatás idejére rajzolja ki a tartalmát. */
export function PrintShell({ children }: { children: () => ReactNode }) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const on = () => setActive(true);
    window.addEventListener('mock-print', on);
    return () => window.removeEventListener('mock-print', on);
  }, []);
  useEffect(() => {
    if (!active) return;
    document.body.classList.add('mock-printing');
    const done = () => {
      document.body.classList.remove('mock-printing');
      setActive(false);
    };
    window.addEventListener('afterprint', done, { once: true });
    const t = window.setTimeout(() => window.print(), 50);
    return () => window.clearTimeout(t);
  }, [active]);
  if (!active) return null;
  return createPortal(
    <div className="mock-print text-black text-[12pt] text-left">
      <style>{PRINT_CSS}</style>
      {children()}
    </div>,
    document.body,
  );
}

/** Egy feladat a nyomtatott lapon. A `selfSpace` az önjavított tételek munkaterülete (üresen: nincs keret). */
export function PrintTask({
  n,
  max,
  intro,
  figure,
  items,
  selfSpace = true,
}: {
  n: number;
  max: number;
  intro: string;
  figure?: ReactNode;
  items: MockItem[];
  selfSpace?: boolean;
}) {
  return (
    <section className="mb-5">
      <div className="flex gap-2 font-bold">
        <span>{n}.</span>
        <span className="ml-auto text-[10pt]">{max} pont</span>
      </div>
      <LessonMarkdown className="text-black text-[12pt]">{intro}</LessonMarkdown>
      {figure && <div className="my-2 max-w-[360px]">{figure}</div>}
      <div className="space-y-2 mt-2">
        {items.map((it) => (
          <div key={it.id} className="flex gap-2">
            {it.id && <span className="font-bold">{it.id})</span>}
            <div className="flex-1">
              {it.prompt && <InlineMarkdown>{it.prompt}</InlineMarkdown>}
              {it.answer.kind === 'choice' ? (
                <div className="flex flex-wrap gap-4 mt-1">
                  {it.answer.options.map((o, i) => (
                    <span key={i}>
                      ☐{' '}
                      <span className="inline-block align-top">
                        <InlineMarkdown>{o}</InlineMarkdown>
                      </span>
                    </span>
                  ))}
                </div>
              ) : it.answer.kind === 'self' ? (
                selfSpace && <div className="mt-1 h-28 border border-dashed border-gray-400 rounded" />
              ) : (
                <div className="mt-1">
                  {it.prefix && (
                    <span className="inline-block">
                      <InlineMarkdown>{it.prefix}</InlineMarkdown>
                    </span>
                  )}{' '}
                  …………………………… {it.suffix}
                </div>
              )}
            </div>
            <span className="text-[9pt]">{it.points} p</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PrintableExam({ exam }: { exam: MockExam }) {
  return (
    <PrintShell>
      {() => (
        <>
          <header className="border-b-2 border-black pb-2 mb-4">
            <div className="text-[10pt]">DiákZóna – próbafelvételi</div>
            <h1 className="text-[16pt] font-bold">
              {exam.index}. próbafelvételi – matematika, {EXAM_TYPE_LABEL[exam.examType]}
            </h1>
            <div className="text-[10pt]">
              Időtartam: 45 perc • Összesen {examMax(exam)} pont • Zsebszámológépet nem használhatsz. Név: ……………………………………
            </div>
          </header>
          {exam.tasks.map((t, ti) => (
            <PrintTask key={ti} n={ti + 1} max={taskMax(t)} intro={t.intro} figure={t.figure} items={t.items} />
          ))}
        </>
      )}
    </PrintShell>
  );
}
