/** 9.5 Sorozat határértéke, végtelen mértani sor – emelt kvíz SVG ábrák (nem spoileresek). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const GRID = '#e2e8f0';
const DARK_INDIGO = '#312e81';
const DARK_PURPLE = '#4c1d95';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';

/** 1. Kvíz ábra: sorozat pontjai és ε-sáv (n₀ küszöbindex leolvasásához). */
export function QuizEpsilonBandFigure({ maxWidth = 420 }: { maxWidth?: number }) {
  // a_n = 3 + 4/n -> A = 3, ε = 0.5 -> |a_n - 3| = 4/n < 0.5 <=> n > 8 (n0 = 8)
  const ox = 46;
  const oy = 186;
  const sx = 32;
  const sy = 34;
  const yA = oy - 3 * sy;
  const yTop = oy - 3.5 * sy;
  const yBot = oy - 2.5 * sy;

  const pts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => {
    const val = Math.min(4.75, 3 + 4 / n);
    return { n, x: ox + n * sx, y: oy - val * sy, inside: 4 / n < 0.5 };
  });

  return (
    <svg
      viewBox="0 0 430 216"
      role="img"
      aria-label="Sorozat pontjai az A egyenlő 3 körüli 0,5 sugarú epszilon-sávval"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="430" height="216" rx="10" fill="#f8fafc" stroke={GRID} />
      <rect x={ox} y={yTop} width={360} height={yBot - yTop} fill={EMERALD_BG} opacity="0.65" />
      <line x1={ox} y1={yTop} x2={406} y2={yTop} stroke={EMERALD} strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1={ox} y1={yBot} x2={406} y2={yBot} stroke={EMERALD} strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1={ox} y1={yA} x2={406} y2={yA} stroke={INDIGO} strokeWidth="1.8" />

      <line x1={ox} y1={196} x2={ox} y2={16} stroke={SLATE} strokeWidth="1.4" />
      <line x1={36} y1={oy} x2={412} y2={oy} stroke={SLATE} strokeWidth="1.4" />

      <text x={ox - 6} y={yTop + 4} textAnchor="end" fontSize="9.5" fill={DARK_EMERALD}>3,5</text>
      <text x={ox - 6} y={yA + 4} textAnchor="end" fontSize="10.5" fontWeight="700" fill={DARK_INDIGO}>3</text>
      <text x={ox - 6} y={yBot + 4} textAnchor="end" fontSize="9.5" fill={DARK_EMERALD}>2,5</text>

      {pts.map((p) => (
        <g key={p.n}>
          <circle cx={p.x} cy={p.y} r="3.8" fill={p.inside ? EMERALD : ROSE} stroke="#fff" strokeWidth="1.2" />
          <text x={p.x} y={oy + 14} textAnchor="middle" fontSize="9.5" fill={MUTED}>{p.n}</text>
        </g>
      ))}
      <text x="412" y={oy + 14} textAnchor="end" fontSize="10" fontWeight="700" fill={SLATE}>n</text>
      <text x="236" y="24" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={SLATE}>
        a<tspan dy="2" fontSize="8">n</tspan><tspan dy="-2"> = 3 + 4/n, ε = 0,5</tspan>
      </text>
    </svg>
  );
}

/** 2. Kvíz ábra: alternáló sor részletösszegeinek alakulása. */
export function QuizPartialSumsFigure({ maxWidth = 420 }: { maxWidth?: number }) {
  const ox = 46;
  const oy = 178;
  const sx = 46;
  const sy = 10;
  // a1 = 12, q = -0.5 -> S1=12, S2=6, S3=9, S4=7.5, S5=8.25, S6=7.875, S = 8
  const vals = [12, 6, 9, 7.5, 8.25, 7.875, 8.0625];

  return (
    <svg
      viewBox="0 0 430 208"
      role="img"
      aria-label="Alternáló végtelen mértani sor részletösszegeinek közelítése az S határértékhez"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="430" height="208" rx="10" fill="#f8fafc" stroke={GRID} />
      <line x1={ox} y1={oy} x2={398} y2={oy} stroke={SLATE} strokeWidth="1.4" />
      <line x1={ox} y1={oy + 6} x2={ox} y2={20} stroke={SLATE} strokeWidth="1.4" />
      <line x1={ox} y1={oy - 8 * sy} x2={398} y2={oy - 8 * sy} stroke={PURPLE} strokeWidth="1.5" strokeDasharray="5 4" />
      <text x={ox - 6} y={oy - 8 * sy + 4} textAnchor="end" fontSize="10.5" fontWeight="700" fill={DARK_PURPLE}>S = ?</text>
      <text x={ox - 6} y={oy - 12 * sy + 4} textAnchor="end" fontSize="9.5" fill={MUTED}>12</text>
      <text x={ox - 6} y={oy - 6 * sy + 4} textAnchor="end" fontSize="9.5" fill={MUTED}>6</text>

      <polyline
        fill="none"
        stroke={INDIGO}
        strokeWidth="1.6"
        strokeDasharray="3 2"
        points={vals.map((v, i) => `${ox + (i + 1) * sx},${oy - v * sy}`).join(' ')}
      />
      {vals.map((v, i) => (
        <g key={i}>
          <circle cx={ox + (i + 1) * sx} cy={oy - v * sy} r="4" fill={INDIGO} stroke="#fff" strokeWidth="1.2" />
          <text x={ox + (i + 1) * sx} y={oy + 15} textAnchor="middle" fontSize="9.5" fill={MUTED}>
            S<tspan dy="2" fontSize="7.5">{i + 1}</tspan>
          </text>
        </g>
      ))}
      <text x="226" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill={DARK_INDIGO}>
        Alternáló sor: 12 − 6 + 3 − 1,5 + …
      </text>
    </svg>
  );
}

/** 3. Kvíz ábra: egymásba írt négyzetek a₁ = 6 cm-rel, magyar derékszög-jelöléssel. */
export function QuizNestedSquaresFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const cx = 160;
  const cy = 114;
  const r0 = 76;
  const sq = (scale: number, rotDeg: number) => {
    const rad = (rotDeg * Math.PI) / 180;
    return [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]
      .map(([dx, dy]) => {
        const x = cx + scale * r0 * (dx * Math.cos(rad) - dy * Math.sin(rad));
        const y = cy + scale * r0 * (dx * Math.sin(rad) + dy * Math.cos(rad));
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  };

  return (
    <svg
      viewBox="0 0 320 220"
      role="img"
      aria-label="Egymásba írt négyzetek végtelen sorozata, a külső négyzet oldala 6 cm"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="320" height="220" rx="10" fill="#f8fafc" stroke={GRID} />
      <polygon points={sq(1, 0)} fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
      <polygon points={sq(Math.SQRT1_2, 45)} fill={LILAC} stroke={PURPLE} strokeWidth="1.8" />
      <polygon points={sq(0.5, 0)} fill={EMERALD_BG} stroke={EMERALD} strokeWidth="1.6" />
      <polygon points={sq(0.5 * Math.SQRT1_2, 45)} fill="#ffffff" stroke={SLATE} strokeWidth="1.2" />

      {/* Magyar derékszög-jelölés bal felső sarokban */}
      <path
        d={`M ${cx - r0} ${cy - r0 + 16} A 16 16 0 0 0 ${cx - r0 + 16} ${cy - r0}`}
        fill="none"
        stroke={DARK_INDIGO}
        strokeWidth="1.3"
      />
      <circle cx={cx - r0 + 6.8} cy={cy - r0 + 6.8} r="2" fill={DARK_INDIGO} />

      <text x={cx} y={cy - r0 - 10} textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        a₁ = 6 cm
      </text>
      <text x={cx} y={cy + r0 + 18} textAnchor="middle" fontSize="10.5" fill={MUTED}>
        Minden új négyzet csúcsai az előző oldalfelező pontjai
      </text>
    </svg>
  );
}

/** 4. Kvíz ábra: pattogó labda h₀ = 12 m-ről ejtve, q = 2/3 visszapattanási aránnyal. */
export function QuizBouncingBallFigure({ maxWidth = 420 }: { maxWidth?: number }) {
  const gY = 176;
  const h0 = 126;
  const q = 2 / 3;
  const h1 = h0 * q;
  const h2 = h1 * q;
  const h3 = h2 * q;

  return (
    <svg
      viewBox="0 0 430 206"
      role="img"
      aria-label="Pattogó labda 12 méter magasságból ejtve, kétharmados visszapattanási aránnyal"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="430" height="206" rx="10" fill="#f8fafc" stroke={GRID} />
      <line x1="20" y1={gY} x2="410" y2={gY} stroke={SLATE} strokeWidth="2.2" />

      <line x1="64" y1={gY - h0} x2="64" y2={gY - 3} stroke={ROSE} strokeWidth="2.2" strokeDasharray="4 3" />
      <circle cx="64" cy={gY - h0} r="6" fill={ROSE} />
      <text x="52" y={gY - h0 / 2} textAnchor="end" fontSize="11" fontWeight="700" fill={DARK_ROSE}>12 m</text>

      <path d={`M 64 ${gY} Q 124 ${gY - 2 * h1} 184 ${gY}`} fill="none" stroke={INDIGO} strokeWidth="2" />
      <circle cx="124" cy={gY - h1} r="4.5" fill={INDIGO} />
      <text x="124" y={gY - h1 - 9} textAnchor="middle" fontSize="10" fontWeight="700" fill={DARK_INDIGO}>h₁ = 8 m</text>

      <path d={`M 184 ${gY} Q 232 ${gY - 2 * h2} 280 ${gY}`} fill="none" stroke={PURPLE} strokeWidth="2" />
      <circle cx="232" cy={gY - h2} r="4" fill={PURPLE} />
      <text x="232" y={gY - h2 - 9} textAnchor="middle" fontSize="10" fontWeight="600" fill={DARK_PURPLE}>h₂</text>

      <path d={`M 280 ${gY} Q 318 ${gY - 2 * h3} 356 ${gY}`} fill="none" stroke={EMERALD} strokeWidth="1.8" />
      <circle cx="318" cy={gY - h3} r="3.5" fill={EMERALD} />
      <text x="382" y={gY - 12} fontSize="13" fontWeight="700" fill={MUTED}>…</text>

      <text x="260" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill={SLATE}>
        h₀ = 12 m, visszapattanás: q = 2/3
      </text>
    </svg>
  );
}

/** 5. Kvíz ábra: egymásba írt szabályos háromszögek a₁ = 8 cm oldallal. */
export function QuizNestedTrianglesFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const A = [60, 184];
  const B = [260, 184];
  const C = [160, 184 - 100 * Math.sqrt(3)];
  const mid = (p: number[], q: number[]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const m1 = mid(A, B);
  const m2 = mid(B, C);
  const m3 = mid(C, A);
  const n1 = mid(m1, m2);
  const n2 = mid(m2, m3);
  const n3 = mid(m3, m1);
  const s = (arr: number[][]) => arr.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

  return (
    <svg
      viewBox="0 0 320 216"
      role="img"
      aria-label="Egymásba írt szabályos háromszögek sorozata 8 cm-es külső oldallal"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <rect x="0" y="0" width="320" height="216" rx="10" fill="#f8fafc" stroke={GRID} />
      <polygon points={s([A, B, C])} fill={INDIGO_BG} stroke={INDIGO} strokeWidth="2" />
      <polygon points={s([m1, m2, m3])} fill={LILAC} stroke={PURPLE} strokeWidth="1.8" />
      <polygon points={s([n1, n2, n3])} fill={EMERALD_BG} stroke={EMERALD} strokeWidth="1.5" />
      <text x="160" y="203" textAnchor="middle" fontSize="12" fontWeight="700" fill={DARK_INDIGO}>
        a₁ = 8 cm (középvonal-háromszögek)
      </text>
      <circle cx="160" cy="126" r="3" fill={AMBER} />
    </svg>
  );
}
