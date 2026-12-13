/** 15.2 Középértékek és szóródás – középszintű kvíz ábrák (nem spoileresek). */

const INDIGO = '#4f46e5';
const INDIGO_BG = '#e0e7ff';
const SLATE = '#334155';
const MUTED = '#64748b';
const EMERALD = '#059669';
const EMERALD_BG = '#d1fae5';
const ROSE = '#e11d48';
const PURPLE = '#7c3aed';
const LILAC = '#ede9fe';

/** 1. Egyszerű dobozdiagram leolvasáshoz (min=10, Q1=25, Q2=40, Q3=60, max=85). */
export function QuizKozepBoxplotReadFigure({ maxWidth = 440 }: { maxWidth?: number }) {
  const sx = (v: number) => 35 + v * 3.8;
  const cy = 62;
  return (
    <svg
      viewBox="0 0 440 130"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Dobozdiagram leolvasáshoz 0 és 100 közötti skálán"
    >
      {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((t) => (
        <g key={t}>
          <line x1={sx(t)} y1={24} x2={sx(t)} y2={98} stroke="#e2e8f0" strokeWidth={1} />
          <line x1={sx(t)} y1={94} x2={sx(t)} y2={102} stroke={SLATE} strokeWidth={1.3} />
          <text x={sx(t)} y={118} textAnchor="middle" fontSize={10.5} fill={MUTED} fontWeight={600}>
            {t}
          </text>
        </g>
      ))}
      <line x1={28} y1={98} x2={422} y2={98} stroke={SLATE} strokeWidth={1.8} />

      {/* Bajuszok */}
      <line x1={sx(10)} y1={cy} x2={sx(25)} y2={cy} stroke={SLATE} strokeWidth={2.2} />
      <line x1={sx(10)} y1={cy - 14} x2={sx(10)} y2={cy + 14} stroke={SLATE} strokeWidth={2.5} />
      <line x1={sx(60)} y1={cy} x2={sx(85)} y2={cy} stroke={SLATE} strokeWidth={2.2} />
      <line x1={sx(85)} y1={cy - 14} x2={sx(85)} y2={cy + 14} stroke={SLATE} strokeWidth={2.5} />

      {/* Doboz és medián */}
      <rect x={sx(25)} y={cy - 20} width={sx(60) - sx(25)} height={40} rx={3} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={sx(40)} y1={cy - 20} x2={sx(40)} y2={cy + 20} stroke={ROSE} strokeWidth={3.2} />
    </svg>
  );
}

/** 2. Gyakorisági oszlopdiagram (érdemjegyek: 1->1, 2->2, 3->4, 4->6, 5->2; n=15). */
export function QuizKozepBarChartFigure({ maxWidth = 420 }: { maxWidth?: number }) {
  const data = [
    { grade: 1, freq: 1 },
    { grade: 2, freq: 2 },
    { grade: 3, freq: 4 },
    { grade: 4, freq: 6 },
    { grade: 5, freq: 2 },
  ];
  const baseY = 148;
  const scaleY = 18;
  return (
    <svg
      viewBox="0 0 420 185"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Érdemjegyek gyakorisági oszlopdiagramja: 1-es 1 fő, 2-es 2 fő, 3-as 4 fő, 4-es 6 fő, 5-ös 2 fő"
    >
      <line x1={55} y1={22} x2={55} y2={baseY} stroke={SLATE} strokeWidth={1.8} />
      <line x1={55} y1={baseY} x2={385} y2={baseY} stroke={SLATE} strokeWidth={1.8} />
      {[0, 2, 4, 6].map((f) => (
        <g key={f}>
          <line x1={55} y1={baseY - f * scaleY} x2={380} y2={baseY - f * scaleY} stroke="#e2e8f0" strokeWidth={1} />
          <text x={45} y={baseY - f * scaleY + 4} textAnchor="end" fontSize={11} fill={MUTED} fontWeight={600}>
            {f}
          </text>
        </g>
      ))}
      {data.map((d, i) => {
        const x = 82 + i * 58;
        const h = d.freq * scaleY;
        return (
          <g key={d.grade}>
            <rect x={x} y={baseY - h} width={36} height={h} rx={3} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
            <text x={x + 18} y={baseY - h - 6} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
              {d.freq}
            </text>
            <text x={x + 18} y={baseY + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              {d.grade}
            </text>
          </g>
        );
      })}
      <text x={220} y={178} textAnchor="middle" fontSize={11} fill={MUTED} fontWeight={600}>
        Érdemjegy
      </text>
    </svg>
  );
}

/** 3. Két pontdiagram szórás összehasonlításához (A tömör, B szétszórt, azonos átlag). */
export function QuizKozepDotPlotsFigure({ maxWidth = 440 }: { maxWidth?: number }) {
  const sx = (v: number) => 45 + v * 36;
  return (
    <svg
      viewBox="0 0 440 165"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két azonos átlagú pontdiagram: A adatsor tömörebb, B adatsor szétszórtabb"
    >
      {/* A sor */}
      <text x={20} y={24} fontSize={12} fontWeight={700} fill={SLATE}>
        A adatsor
      </text>
      <line x1={35} y1={56} x2={415} y2={56} stroke="#94a3b8" strokeWidth={1.8} />
      {[4, 5, 5, 5, 6].map((v, idx) => (
        <circle
          key={`a-${idx}`}
          cx={sx(v)}
          cy={v === 5 ? 46 - (idx - 1) * 12 : 46}
          r={5.5}
          fill={EMERALD}
        />
      ))}

      {/* B sor */}
      <text x={20} y={96} fontSize={12} fontWeight={700} fill={SLATE}>
        B adatsor
      </text>
      <line x1={35} y1={128} x2={415} y2={128} stroke="#94a3b8" strokeWidth={1.8} />
      {[1, 3, 5, 7, 9].map((v, idx) => (
        <circle key={`b-${idx}`} cx={sx(v)} cy={118} r={5.5} fill={INDIGO} />
      ))}

      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((t) => (
        <text key={t} x={sx(t)} y={148} textAnchor="middle" fontSize={10.5} fill={MUTED} fontWeight={600}>
          {t}
        </text>
      ))}
    </svg>
  );
}

/** 4. Két csoport dobozdiagramjának összehasonlítása (X és Y csoport). */
export function QuizKozepTwoBoxplotsFigure({ maxWidth = 440 }: { maxWidth?: number }) {
  const sx = (v: number) => 55 + v * 3.5;
  return (
    <svg
      viewBox="0 0 440 160"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="X és Y csoport eredményeinek összehasonlítása közös skálán lévő dobozdiagramokkal"
    >
      {[0, 20, 40, 60, 80, 100].map((t) => (
        <g key={t}>
          <line x1={sx(t)} y1={18} x2={sx(t)} y2={128} stroke="#e2e8f0" strokeWidth={1} />
          <text x={sx(t)} y={146} textAnchor="middle" fontSize={10.5} fill={MUTED} fontWeight={600}>
            {t}
          </text>
        </g>
      ))}
      <line x1={48} y1={128} x2={415} y2={128} stroke={SLATE} strokeWidth={1.6} />

      {/* X csoport: min=25, Q1=40, Me=55, Q3=70, max=85 */}
      <text x={18} y={48} fontSize={12.5} fontWeight={700} fill={INDIGO}>
        X
      </text>
      <line x1={sx(25)} y1={44} x2={sx(40)} y2={44} stroke={INDIGO} strokeWidth={2} />
      <line x1={sx(25)} y1={34} x2={sx(25)} y2={54} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={sx(70)} y1={44} x2={sx(85)} y2={44} stroke={INDIGO} strokeWidth={2} />
      <line x1={sx(85)} y1={34} x2={sx(85)} y2={54} stroke={INDIGO} strokeWidth={2.2} />
      <rect x={sx(40)} y={30} width={sx(70) - sx(40)} height={28} rx={3} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <line x1={sx(55)} y1={30} x2={sx(55)} y2={58} stroke={INDIGO} strokeWidth={3} />

      {/* Y csoport: min=10, Q1=30, Me=60, Q3=80, max=95 */}
      <text x={18} y={102} fontSize={12.5} fontWeight={700} fill={EMERALD}>
        Y
      </text>
      <line x1={sx(10)} y1={98} x2={sx(30)} y2={98} stroke={EMERALD} strokeWidth={2} />
      <line x1={sx(10)} y1={88} x2={sx(10)} y2={108} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={sx(80)} y1={98} x2={sx(95)} y2={98} stroke={EMERALD} strokeWidth={2} />
      <line x1={sx(95)} y1={88} x2={sx(95)} y2={108} stroke={EMERALD} strokeWidth={2.2} />
      <rect x={sx(30)} y={84} width={sx(80) - sx(30)} height={28} rx={3} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      <line x1={sx(60)} y1={84} x2={sx(60)} y2={112} stroke={EMERALD} strokeWidth={3} />
    </svg>
  );
}

/** 5. Számegyenes adatsorral hiányzó adat / egyensúlypont feladatához. */
export function QuizKozepBalanceFigure({ maxWidth = 420 }: { maxWidth?: number }) {
  const sx = (v: number) => 35 + (v - 2) * 32;
  return (
    <svg
      viewBox="0 0 420 110"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Négy ismert adatpont (4, 6, 8, 12) és egy ismeretlen x adatpont a számegyenesen"
    >
      <line x1={24} y1={64} x2={396} y2={64} stroke={SLATE} strokeWidth={2.2} />
      {[2, 4, 6, 8, 10, 12, 14].map((t) => (
        <g key={t}>
          <line x1={sx(t)} y1={59} x2={sx(t)} y2={69} stroke={MUTED} strokeWidth={1.3} />
          <text x={sx(t)} y={86} textAnchor="middle" fontSize={11} fill={MUTED} fontWeight={600}>
            {t}
          </text>
        </g>
      ))}
      {[4, 6, 8, 12].map((v) => (
        <circle key={v} cx={sx(v)} cy={52} r={7} fill={PURPLE} />
      ))}
      <rect x={285} y={14} width={96} height={26} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={333} y={31} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        + egy x adat
      </text>
    </svg>
  );
}
