/** 15.2 Középértékek és szóródás – emelt szintű kvíz ábrák (nem spoileresek). */

const INDIGO = '#4f46e5';
const INDIGO_BG = '#e0e7ff';
const SLATE = '#334155';
const MUTED = '#64748b';
const EMERALD = '#059669';
const EMERALD_BG = '#d1fae5';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const PURPLE = '#7c3aed';
const LILAC = '#ede9fe';

/** 1. Dobozdiagram kiugró érték / IQR vizsgálathoz (min=12, Q1=20, Me=26, Q3=32, max=58). */
export function QuizEmeltBoxplotOutlierFigure({ maxWidth = 440 }: { maxWidth?: number }) {
  const sx = (v: number) => 35 + v * 6.2;
  const cy = 58;
  return (
    <svg
      viewBox="0 0 440 125"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Dobozdiagram kiugró érték vizsgálatához: min 12, Q1 20, medián 26, Q3 32, max 58"
    >
      {[0, 10, 20, 30, 40, 50, 60].map((t) => (
        <g key={t}>
          <line x1={sx(t)} y1={20} x2={sx(t)} y2={94} stroke="#e2e8f0" strokeWidth={1} />
          <text x={sx(t)} y={112} textAnchor="middle" fontSize={10.5} fill={MUTED} fontWeight={600}>
            {t}
          </text>
        </g>
      ))}
      <line x1={28} y1={94} x2={420} y2={94} stroke={SLATE} strokeWidth={1.8} />

      <line x1={sx(12)} y1={cy} x2={sx(20)} y2={cy} stroke={SLATE} strokeWidth={2.2} />
      <line x1={sx(12)} y1={cy - 12} x2={sx(12)} y2={cy + 12} stroke={SLATE} strokeWidth={2.4} />
      <line x1={sx(32)} y1={cy} x2={sx(58)} y2={cy} stroke={SLATE} strokeWidth={2.2} />
      <line x1={sx(58)} y1={cy - 12} x2={sx(58)} y2={cy + 12} stroke={ROSE} strokeWidth={2.6} />

      <rect x={sx(20)} y={cy - 18} width={sx(32) - sx(20)} height={36} rx={3} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={sx(26)} y1={cy - 18} x2={sx(26)} y2={cy + 18} stroke={INDIGO} strokeWidth={3} />
    </svg>
  );
}

/** 2. Lineáris transzformáció sematikus ábrája (x -> ax + b). */
export function QuizEmeltTransformFigure({ maxWidth = 440 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 440 120"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Sematikus ábra az x adatsor y = ax + b lineáris transzformációjáról"
    >
      <rect x={22} y={24} width={135} height={70} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <text x={89} y={52} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Eredeti adatsor (x)
      </text>
      <text x={89} y={74} textAnchor="middle" fontSize={12} fontWeight={600} fill={INDIGO}>
        x̄, Me, R, σ
      </text>

      <line x1={165} y1={59} x2={265} y2={59} stroke={PURPLE} strokeWidth={2.6} />
      <polygon points="274,59 262,52 262,66" fill={PURPLE} />
      <rect x={175} y={22} width={88} height={26} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={219} y={39} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        y = a·x + b
      </text>

      <rect x={282} y={24} width={136} height={70} rx={10} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      <text x={350} y={52} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Új adatsor (y)
      </text>
      <text x={350} y={74} textAnchor="middle" fontSize={12} fontWeight={600} fill={EMERALD}>
        ȳ, Me(y), R(y), σ(y)
      </text>
    </svg>
  );
}

/** 3. Hisztogram osztályba sorolt adatokkal: [0;10): 2, [10;20): 5, [20;30): 3 (n=10). */
export function QuizEmeltHistogramFigure({ maxWidth = 420 }: { maxWidth?: number }) {
  const bars = [
    { label: '[0; 10)', freq: 2 },
    { label: '[10; 20)', freq: 5 },
    { label: '[20; 30]', freq: 3 },
  ];
  const baseX = 78;
  const baseY = 148;
  const barW = 92;
  const scaleY = 22;

  return (
    <svg
      viewBox="0 0 420 185"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Osztályba sorolt adatok hisztogramja: [0; 10) gyakoriság 2, [10; 20) gyakoriság 5, [20; 30] gyakoriság 3"
    >
      <line x1={baseX} y1={22} x2={baseX} y2={baseY} stroke={SLATE} strokeWidth={1.8} />
      <line x1={baseX} y1={baseY} x2={375} y2={baseY} stroke={SLATE} strokeWidth={1.8} />
      {[0, 1, 2, 3, 4, 5].map((f) => (
        <g key={f}>
          <line x1={baseX} y1={baseY - f * scaleY} x2={370} y2={baseY - f * scaleY} stroke="#e2e8f0" strokeWidth={1} />
          <text x={baseX - 10} y={baseY - f * scaleY + 4} textAnchor="end" fontSize={10.5} fill={MUTED} fontWeight={600}>
            {f}
          </text>
        </g>
      ))}
      {bars.map((b, i) => {
        const x = baseX + i * barW;
        const h = b.freq * scaleY;
        return (
          <g key={i}>
            <rect x={x} y={baseY - h} width={barW} height={h} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
            <text x={x + barW / 2} y={baseY - h - 6} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              {b.freq}
            </text>
            <text x={x + barW / 2} y={baseY + 18} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
              {b.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 4. Két részcsoport egyesítése (A csoport + B csoport -> Összesített). */
export function QuizEmeltMergeGroupsFigure({ maxWidth = 440 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 440 135"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két részcsoport egyesítése: A csoport és B csoport adatai egy közös csoporttá vonódnak össze"
    >
      <rect x={18} y={14} width={150} height={46} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={93} y={33} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        A csoport (n₁)
      </text>
      <text x={93} y={50} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={INDIGO}>
        x̄₁, σ₁
      </text>

      <rect x={18} y={74} width={150} height={46} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <text x={93} y={93} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        B csoport (n₂)
      </text>
      <text x={93} y={110} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={ROSE}>
        x̄₂, σ₂
      </text>

      <line x1={174} y1={37} x2={252} y2={62} stroke={MUTED} strokeWidth={2} />
      <line x1={174} y1={97} x2={252} y2={72} stroke={MUTED} strokeWidth={2} />
      <polygon points="262,67 248,60 248,74" fill={MUTED} />

      <rect x={268} y={32} width={154} height={70} rx={10} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      <text x={345} y={58} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Egyesített (n₁ + n₂)
      </text>
      <text x={345} y={80} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        x̄ = ?,  σ = ?
      </text>
    </svg>
  );
}
