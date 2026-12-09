/**
 * Halvány matekos háttér (ábrák + képletek) a képernyő két szélén.
 * Csak a főmenün használjuk; 1280 px alatt rejtve, a képletek csak 1500 px-től (keskenyebben belelógnának a tartalomba).
 * Nem fogja el a kattintásokat.
 */
const formulas: { t: string; left?: string; right?: string; top: string; size: number; rot: number }[] = [
  { t: 'π ≈ 3,14', left: '1.5%', top: '14%', size: 24, rot: 6 },
  { t: 'a² + b² = c²', left: '1%', top: '40%', size: 18, rot: -8 },
  { t: '√x', left: '3%', top: '63%', size: 32, rot: -10 },
  { t: '½ + ¼ = ¾', left: '1%', top: '92%', size: 17, rot: -5 },
  { t: 'K = 2rπ', right: '2%', top: '15%', size: 20, rot: 7 },
  { t: 'f(x) = 2x + 1', right: '1%', top: '39%', size: 17, rot: -6 },
  { t: '∞', right: '3.5%', top: '60%', size: 38, rot: 0 },
  { t: '3 · 4 = 12', right: '1.5%', top: '92%', size: 19, rot: -7 },
];

export function MathBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="hidden xl:block fixed inset-0 -z-10 pointer-events-none select-none overflow-hidden text-slate-500 dark:text-zinc-500 opacity-[0.35] dark:opacity-25"
    >
      <svg className="absolute left-0 top-0 h-full w-[140px]" viewBox="0 0 140 1000" preserveAspectRatio="xMinYMid meet" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M30 330 L120 330 L30 210 Z" />
        <path d="M30 316 a14 14 0 0 1 14 14" />
        <circle cx="30" cy="325" r="1.8" fill="currentColor" />
        <circle cx="75" cy="560" r="46" />
        <path d="M75 560 L121 560" />
        <path d="M20 860 Q75 700 130 860" />
        <path d="M14 860 H136 M75 700 V880" />
      </svg>
      <svg className="absolute right-0 top-0 h-full w-[140px]" viewBox="1300 0 140 1000" preserveAspectRatio="xMaxYMid meet" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M1320 250 h90 v90 h-90 z M1320 250 l90 90" />
        <path d="M1310 560 L1365 470 L1420 560 Z M1365 470 V560" />
        <path d="M1310 800 C1335 720 1360 880 1385 800 S1420 760 1430 800" />
        <path d="M1305 800 H1435" />
      </svg>
      {formulas.map((f) => (
        <span
          key={f.t}
          className="hidden min-[1500px]:block absolute whitespace-nowrap italic"
          style={{
            left: f.left,
            right: f.right,
            top: f.top,
            fontSize: f.size,
            transform: `rotate(${f.rot}deg)`,
            fontFamily: "'Cambria Math', Cambria, Georgia, serif",
          }}
        >
          {f.t}
        </span>
      ))}
    </div>
  );
}
