import { useEffect, useState } from 'react';
import { EXAM_TYPE_LABEL } from '../types';
import { InlineMarkdown, LessonMarkdown } from '../lesson/LessonMarkdown';
import { examMax, taskMax, type MockExam } from './types';

/**
 * Nyomtatható feladatlap. Képernyőn rejtett; nyomtatáskor (printExam) csak ez látszik.
 * A választható tételeknél a lehetőségek, a többinél kipontozott hely a válasznak.
 */
const PRINT_CSS = `
.mock-print { display: none; }
@media print {
  body.mock-printing * { visibility: hidden !important; }
  body.mock-printing .mock-print, body.mock-printing .mock-print * { visibility: visible !important; }
  body.mock-printing .mock-print { display: block !important; position: absolute; left: 0; top: 0; width: 100%; background: #fff; }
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

export function PrintableExam({ exam }: { exam: MockExam }) {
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
  return (
    <>
      <style>{PRINT_CSS}</style>
      <div className="mock-print text-black text-[12pt]">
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
          <section key={ti} className="mb-5">
            <div className="flex gap-2 font-bold">
              <span>{ti + 1}.</span>
              <span className="ml-auto text-[10pt]">{taskMax(t)} pont</span>
            </div>
            <LessonMarkdown className="text-black text-[12pt]">{t.intro}</LessonMarkdown>
            {t.figure && <div className="my-2 max-w-[360px]">{t.figure}</div>}
            <div className="space-y-2 mt-2">
              {t.items.map((it) => (
                <div key={it.id} className="flex gap-2">
                  <span className="font-bold">{it.id})</span>
                  <div className="flex-1">
                    {it.prompt && <InlineMarkdown>{it.prompt}</InlineMarkdown>}
                    {it.answer.kind === 'choice' ? (
                      <div className="flex flex-wrap gap-4 mt-1">
                        {it.answer.options.map((o, i) => (
                          <span key={i}>
                            ☐ <InlineMarkdown>{o}</InlineMarkdown>
                          </span>
                        ))}
                      </div>
                    ) : it.answer.kind === 'self' ? (
                      <div className="mt-1 h-28 border border-dashed border-gray-400 rounded" />
                    ) : (
                      <div className="mt-1">
                        {it.prefix} …………………………… {it.suffix}
                      </div>
                    )}
                  </div>
                  <span className="text-[9pt]">{it.points} p</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
