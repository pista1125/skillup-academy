/** 9.4 Vegyes sorozatfeladatok – középszintű kvíz ábrák (nem árulják el a megoldást). */

const INDIGO = '#4f46e5';
const INDIGO_BG = '#e0e7ff';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const PURPLE = '#7c3aed';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const SLATE = '#334155';
const MUTED = '#64748b';
const BORDER = '#cbd5e1';

/** 1. Három elem módosítása (számtani ↔ mértani) nem-spoileres vázlat. */
export function ArithGeoBoxTriplet({
  top,
  deltas,
  topCaption = 'Számtani',
  bottomCaption = 'Mértani',
  maxWidth = 420,
}: {
  top: [string, string, string];
  deltas: [string, string, string];
  topCaption?: string;
  bottomCaption?: string;
  maxWidth?: number;
}) {
  const xs = [85, 210, 335];
  return (
    <svg
      viewBox="0 0 420 155"
      role="img"
      aria-label="Három tag módosítása egyik sorozatból a másikba"
      style={{ maxWidth }}
    >
      <text x={14} y={20} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {topCaption}
      </text>
      {top.map((t, i) => (
        <g key={`t${i}`}>
          <rect x={xs[i] - 42} y={28} width={84} height={32} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
          <text x={xs[i]} y={49} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
            {t}
          </text>
        </g>
      ))}
      {deltas.map((d, i) => {
        const changed = d !== '0' && d !== '';
        return (
          <g key={`d${i}`}>
            <line
              x1={xs[i]}
              y1={64}
              x2={xs[i]}
              y2={96}
              stroke={changed ? ROSE : BORDER}
              strokeWidth={changed ? 2 : 1.4}
              strokeDasharray={changed ? undefined : '4 3'}
            />
            <path d={`M ${xs[i] - 4} 92 L ${xs[i]} 99 L ${xs[i] + 4} 92 Z`} fill={changed ? ROSE : BORDER} />
            {changed && (
              <g>
                <rect x={xs[i] + 8} y={71} width={38} height={20} rx={5} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.1} />
                <text x={xs[i] + 27} y={85} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
                  {d}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {xs.map((x, i) => (
        <g key={`b${i}`}>
          <rect x={x - 42} y={102} width={84} height={32} rx={7} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
          <text x={x} y={123} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={TEAL}>
            ?
          </text>
        </g>
      ))}
      <text x={14} y={150} fontSize={11.5} fontWeight={700} fill={TEAL}>
        {bottomCaption}
      </text>
    </svg>
  );
}

/** 2. Négyelemű vegyes lánc kvízábra. */
export function FourChainQuizSvg({
  labels,
  topLabel = 'Számtani',
  bottomLabel = 'Mértani',
  maxWidth = 420,
}: {
  labels: [string, string, string, string];
  topLabel?: string;
  bottomLabel?: string;
  maxWidth?: number;
}) {
  const xs = [65, 162, 258, 355];
  return (
    <svg
      viewBox="0 0 420 140"
      role="img"
      aria-label="Négy szám vegyes láncban: első három egyik, utolsó három másik sorozat"
      style={{ maxWidth }}
    >
      <path d="M 38 46 L 38 34 L 285 34 L 285 46" fill="none" stroke={INDIGO} strokeWidth={1.8} />
      <text x={162} y={24} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {topLabel}
      </text>
      {labels.map((lab, i) => {
        const isQ = lab.includes('?');
        return (
          <g key={i}>
            <rect
              x={xs[i] - 32}
              y={52}
              width={64}
              height={36}
              rx={7}
              fill={isQ ? ROSE_BG : '#f8fafc'}
              stroke={isQ ? ROSE : PURPLE}
              strokeWidth={1.6}
            />
            <text x={xs[i]} y={75} textAnchor="middle" fontSize={14} fontWeight={700} fill={isQ ? ROSE : SLATE}>
              {lab}
            </text>
          </g>
        );
      })}
      <path d="M 135 94 L 135 106 L 382 106 L 382 94" fill="none" stroke={TEAL} strokeWidth={1.8} />
      <text x={258} y={126} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>
        {bottomLabel}
      </text>
    </svg>
  );
}

/** 3. Derékszögű háromszög magyar derékszög-jelöléssel (negyedkör ív + középponti pont). */
export function RightTriangleArithSvg({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 185"
      role="img"
      aria-label="Derékszögű háromszög számtani sorozatot alkotó oldalakkal"
      style={{ maxWidth }}
    >
      {/* Háromszög: derékszög a (60, 150) csúcsban */}
      <polygon points="60,150 260,150 60,35" fill={INDIGO_BG} fillOpacity={0.45} stroke={INDIGO} strokeWidth={2.2} />
      {/* Magyar derékszög-jelölés: negyedkör ív + pont */}
      <path d="M 60 124 A 26 26 0 0 1 86 150" fill="none" stroke={INDIGO} strokeWidth={1.8} />
      <circle cx={71} cy={139} r={2.4} fill={INDIGO} />

      {/* Oldalfeliratok */}
      <text x={32} y={96} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        a − d
      </text>
      <text x={160} y={172} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        a
      </text>
      <text x={176} y={82} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={PURPLE}>
        a + d
      </text>
    </svg>
  );
}

/** 4. Téglatest vázlat mértani sorozatot alkotó élekkel. */
export function CuboidGeoSvg({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 340 175"
      role="img"
      aria-label="Téglatest vázlat mértani sorozatot alkotó élekkel"
      style={{ maxWidth }}
    >
      {/* Hátsó élek (szaggatott) */}
      <line x1={105} y1={35} x2={105} y2={110} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={105} y1={110} x2={275} y2={110} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={60} y1={142} x2={105} y2={110} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />

      {/* Elülső lap és látható élek */}
      <polygon points="60,67 230,67 230,142 60,142" fill={TEAL_BG} fillOpacity={0.5} stroke={TEAL} strokeWidth={2} />
      <polygon points="60,67 105,35 275,35 230,67" fill={INDIGO_BG} fillOpacity={0.45} stroke={TEAL} strokeWidth={2} />
      <polygon points="230,67 275,35 275,110 230,142" fill={TEAL_BG} fillOpacity={0.75} stroke={TEAL} strokeWidth={2} />

      {/* Élfeliratok */}
      <text x={145} y={162} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        b · q
      </text>
      <text x={274} y={136} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        b
      </text>
      <text x={34} y={108} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        b / q
      </text>
    </svg>
  );
}

/** 5. Két növekedési terv vázlatos összehasonlítása (lineáris vs. exponenciális). */
export function TwoPlansBarSvg({ maxWidth = 380 }: { maxWidth?: number }) {
  const heightsA = [44, 58, 72, 86];
  const heightsB = [38, 52, 71, 98];
  return (
    <svg
      viewBox="0 0 380 165"
      role="img"
      aria-label="Számtani és mértani növekedési terv vázlatos oszlopdiagramja"
      style={{ maxWidth }}
    >
      <line x1={24} y1={134} x2={356} y2={134} stroke={SLATE} strokeWidth={1.6} />
      {[0, 1, 2, 3].map((i) => {
        const baseX = 48 + i * 78;
        return (
          <g key={i}>
            <rect x={baseX} y={134 - heightsA[i]} width={22} height={heightsA[i]} rx={4} fill={INDIGO} />
            <rect x={baseX + 26} y={134 - heightsB[i]} width={22} height={heightsB[i]} rx={4} fill={TEAL} />
            <text x={baseX + 24} y={152} textAnchor="middle" fontSize={11.5} fill={MUTED}>
              {`${i + 1}. év`}
            </text>
          </g>
        );
      })}
      {/* Jelmagyarázat */}
      <rect x={24} y={12} width={12} height={12} rx={3} fill={INDIGO} />
      <text x={42} y={22} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        A terv (+d, számtani)
      </text>
      <rect x={196} y={12} width={12} height={12} rx={3} fill={TEAL} />
      <text x={214} y={22} fontSize={11.5} fontWeight={700} fill={TEAL}>
        B terv (·q, mértani)
      </text>
    </svg>
  );
}
