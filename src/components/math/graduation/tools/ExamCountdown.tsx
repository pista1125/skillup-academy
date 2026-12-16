import { CountdownCard } from '../../shared/prep/CountdownCard';
import { nextMathExam } from './examDates';

/** Hátralévő idő a következő matematika-írásbeliig. */
export function ExamCountdown() {
  const exam = nextMathExam();

  if (!exam) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
        A következő vizsgaidőpontot hamarosan felvesszük.
      </div>
    );
  }

  return (
    <CountdownCard
      iso={exam.iso}
      title="Visszaszámláló a matek írásbeliig"
      when={
        <>
          {exam.confirmed ? 'Időpont: ' : 'Várható időpont: '}
          <span className="font-bold text-slate-800">{exam.label}</span> (közép- és emelt szint egyaránt)
        </>
      }
      hint={({ weeks }) => (
        <>
          Ez nagyjából <b>{weeks} hét</b>: ha hetente 3–4 altémát átveszel, a vizsga előtt marad idő a teljes feladatsorokra is.
          {!exam.confirmed && ' A pontos dátumot a tanév rendjéről szóló rendelet és az iskolád adja meg.'}
        </>
      )}
    />
  );
}
