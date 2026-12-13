/** 9.4 Vegyes sorozatfeladatok – emelt szintű kvíz ábrák (nem árulják el a megoldást). */

const INDIGO = '#4f46e5';
const INDIGO_BG = '#e0e7ff';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const PURPLE = '#7c3aed';
const LILAC = '#ede9fe';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const SLATE = '#334155';
const MUTED = '#64748b';
const BORDER = '#cbd5e1';

/** 1. Kiemelt tagok egy számtani sorozatból (nem-spoileres). */
export function PickedIndicesQuizSvg({
  labels = ['a₁', 'a₄', 'a₁₀'],
  maxWidth = 420,
}: {
  labels?: [string, string, string];
  maxWidth?: number;
}) {
  const xs = [70, 185, 350];
  return (
    <svg
      viewBox="0 0 420 135"
      role="img"
      aria-label="Egy számtani sorozat három kiemelt tagja mértani sorozatot alkot"
      style={{ maxWidth }}
    >
      <line x1={30} y1={92} x2={390} y2={92} stroke={BORDER} strokeWidth={2} />
      <path d={`M ${xs[0]} 74 Q ${(xs[0] + xs[1]) / 2} 18 ${xs[1]} 74`} fill="none" stroke={TEAL} strokeWidth={2} />
      <text x={(xs[0] + xs[1]) / 2} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>
        ·q
      </text>
      <path d={`M ${xs[1]} 74 Q ${(xs[1] + xs[2]) / 2} 18 ${xs[2]} 74`} fill="none" stroke={TEAL} strokeWidth={2} />
      <text x={(xs[1] + xs[2]) / 2} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>
        ·q
      </text>
      {labels.map((lab, i) => (
        <g key={i}>
          <circle cx={xs[i]} cy={92} r={16} fill={TEAL_BG} stroke={TEAL} strokeWidth={2} />
          <text x={xs[i]} y={97} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
            {lab}
          </text>
        </g>
      ))}
      <text x={210} y={126} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        Alap: nem állandó számtani sorozat (d ≠ 0)
      </text>
    </svg>
  );
}

/** 2. Logaritmus híd kvízábra. */
export function LogMapQuizSvg({
  baseLabel = 'log₂',
  maxWidth = 420,
}: {
  baseLabel?: string;
  maxWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 420 120"
      role="img"
      aria-label="Logaritmus leképezés pozitív mértani sorozatból számtani sorozatba"
      style={{ maxWidth }}
    >
      <rect x={14} y={24} width={150} height={72} rx={10} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.6} />
      <text x={89} y={52} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        (aₙ) mértani
      </text>
      <text x={89} y={76} textAnchor="middle" fontSize={11.5} fill={TEAL} fontWeight={700}>
        aₙ &gt; 0,  hányados: q
      </text>

      <line x1={170} y1={60} x2={244} y2={60} stroke={PURPLE} strokeWidth={2.2} />
      <path d="M 238 54 L 250 60 L 238 66 Z" fill={PURPLE} />
      <text x={210} y={48} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        {baseLabel}
      </text>

      <rect x={256} y={24} width={150} height={72} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={331} y={52} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        (bₙ) számtani
      </text>
      <text x={331} y={76} textAnchor="middle" fontSize={11.5} fill={INDIGO} fontWeight={700}>
        különbség: d = ?
      </text>
    </svg>
  );
}

/** 3. Másodfokú egyenlet két gyöke és egy harmadik szám a számegyenesen (Viète). */
export function VieteParabolaQuizSvg({ maxWidth = 380 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 380 145"
      role="img"
      aria-label="Másodfokú függvény két gyöke és egy harmadik tag a számegyenesen"
      style={{ maxWidth }}
    >
      {/* x-tengely */}
      <line x1={20} y1={98} x2={360} y2={98} stroke={SLATE} strokeWidth={1.6} />
      <path d="M 354 94 L 364 98 L 354 102 Z" fill={SLATE} />
      {/* Parabola vázlat */}
      <path d="M 65 26 Q 145 182 225 26" fill="none" stroke={INDIGO} strokeWidth={2.2} />
      {/* Gyökök és 3. pont */}
      {[
        { x: 96, label: 'x₁', color: INDIGO },
        { x: 194, label: 'x₂', color: INDIGO },
        { x: 310, label: 'c', color: TEAL },
      ].map((pt, i) => (
        <g key={i}>
          <circle cx={pt.x} cy={98} r={5.5} fill={pt.color} />
          <text x={pt.x} y={122} textAnchor="middle" fontSize={13} fontWeight={700} fill={pt.color}>
            {pt.label}
          </text>
        </g>
      ))}
      <text x={190} y={20} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        x₁ &lt; x₂  (Viète: x₁ + x₂ és x₁ · x₂)
      </text>
    </svg>
  );
}

/** 4. Páratlan sok tag szimmetriája (középső tag kiemelve). */
export function OddSumProductSymSvg({ count = 7, maxWidth = 420 }: { count?: number; maxWidth?: number }) {
  const subs = ['₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉'];
  const mid = Math.floor(count / 2);
  const gap = 360 / Math.max(1, count - 1);
  return (
    <svg
      viewBox="0 0 420 120"
      role="img"
      aria-label="Páratlan sok tag szimmetrikus elrendezése a középső tag körül"
      style={{ maxWidth }}
    >
      {/* Szimmetrikus párok ívei */}
      {Array.from({ length: mid }, (_, i) => {
        const x1 = 30 + i * gap;
        const x2 = 30 + (count - 1 - i) * gap;
        const h = 16 + (mid - i) * 14;
        return (
          <path
            key={i}
            d={`M ${x1} 58 Q 210 ${58 - h} ${x2} 58`}
            fill="none"
            stroke={PURPLE}
            strokeWidth={1.4}
            strokeDasharray="4 3"
          />
        );
      })}
      {/* Tagok */}
      {Array.from({ length: count }, (_, i) => {
        const x = 30 + i * gap;
        const isMid = i === mid;
        return (
          <g key={i}>
            <circle
              cx={x}
              cy={72}
              r={isMid ? 16 : 12}
              fill={isMid ? ROSE_BG : LILAC}
              stroke={isMid ? ROSE : PURPLE}
              strokeWidth={isMid ? 2.2 : 1.4}
            />
            <text x={x} y={77} textAnchor="middle" fontSize={isMid ? 13 : 11.5} fontWeight={700} fill={isMid ? ROSE : SLATE}>
              {`a${subs[i] ?? i + 1}`}
            </text>
          </g>
        );
      })}
      <text x={210} y={110} textAnchor="middle" fontSize={11.5} fill={MUTED}>
        Szimmetrikus párok a középső tag körül
      </text>
    </svg>
  );
}

/** 5. Két sorozat közös első taggal (számtani vs. mértani). */
export function DualSumCompareSvg({ maxWidth = 380 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 380 140"
      role="img"
      aria-label="Közös első tagból induló számtani és mértani sorozat vázlata"
      style={{ maxWidth }}
    >
      <line x1={30} y1={115} x2={350} y2={115} stroke={BORDER} strokeWidth={1.6} />
      {/* Számtani (egyenes) */}
      <polyline points="60,96 150,78 240,60 330,42" fill="none" stroke={INDIGO} strokeWidth={2} strokeDasharray="5 3" />
      {/* Mértani (görbe) */}
      <polyline points="60,96 150,78 240,50 330,18" fill="none" stroke={TEAL} strokeWidth={2.2} />
      {/* Pontok */}
      {[
        { x: 60, y: 96 },
        { x: 150, y: 78 },
      ].map((p, i) => (
        <circle key={`c${i}`} cx={p.x} cy={p.y} r={5.5} fill={PURPLE} />
      ))}
      <circle cx={240} cy={60} r={4.5} fill={INDIGO} />
      <circle cx={330} cy={42} r={4.5} fill={INDIGO} />
      <circle cx={240} cy={50} r={4.5} fill={TEAL} />
      <circle cx={330} cy={18} r={4.5} fill={TEAL} />

      <text x={60} y={132} textAnchor="middle" fontSize={11.5} fill={MUTED}>n = 1</text>
      <text x={150} y={132} textAnchor="middle" fontSize={11.5} fill={MUTED}>n = 2</text>
      <text x={240} y={132} textAnchor="middle" fontSize={11.5} fill={MUTED}>n = 3</text>
      <text x={330} y={132} textAnchor="middle" fontSize={11.5} fill={MUTED}>n = 4</text>
      <text x={285} y={14} fontSize={11} fontWeight={700} fill={TEAL}>bₙ (mértani)</text>
      <text x={285} y={56} fontSize={11} fontWeight={700} fill={INDIGO}>aₙ (számtani)</text>
    </svg>
  );
}
