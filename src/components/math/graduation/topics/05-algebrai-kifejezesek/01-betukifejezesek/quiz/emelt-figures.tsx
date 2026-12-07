import type { ReactElement } from 'react';

const C = {
  bg: '#f8fafc',
  card: '#ffffff',
  border: '#e2e8f0',
  ink: '#0f172a',
  muted: '#64748b',
  blue: '#2563eb',
  blueBg: '#eff6ff',
  green: '#059669',
  greenBg: '#ecfdf5',
  amber: '#d97706',
  amberBg: '#fffbeb',
  red: '#dc2626',
  violet: '#7c3aed',
  violetBg: '#f5f3ff',
};

/** 1. Kivágott téglalap (L-alak) paraméteres oldalakkal, T = ? */
export function EmeltLShapeAreaFig(): ReactElement {
  return (
    <svg
      viewBox="0 0 320 160"
      className="w-full max-w-[320px] mx-auto block"
      role="img"
      aria-label="Kivágott téglalap: külső oldalai 2x + p és x + 3, a kivágott sarok oldalai x és p, területe kérdőjeles"
    >
      <rect x={4} y={4} width={312} height={152} rx={10} fill={C.bg} stroke={C.border} />
      {/* L-alak */}
      <polygon
        points="58,34 186,34 186,74 252,74 252,130 58,130"
        fill={C.blueBg}
        stroke={C.blue}
        strokeWidth={2}
      />
      {/* Kivágott rész szaggatottan */}
      <polyline points="186,34 252,34 252,74" fill="none" stroke={C.muted} strokeWidth={1.4} strokeDasharray="4 3" />
      {/* Magyar derékszög a bal alsó sarokban */}
      <path d="M 58 114 A 16 16 0 0 1 74 130" fill="none" stroke={C.blue} strokeWidth={1.4} />
      <circle cx={64.5} cy={123.5} r={2.2} fill={C.blue} />

      <text x={155} y={147} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.blue}>
        2x + p
      </text>
      <text x={32} y={86} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.green}>
        x + 3
      </text>
      <text x={219} y={26} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.red}>
        x
      </text>
      <text x={266} y={58} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.red}>
        p
      </text>
      <text x={125} y={96} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.violet}>
        T = ?
      </text>
    </svg>
  );
}

/** 2. Párhuzamos ellenállások kapcsolási vázlata, R₁ = ? */
export function EmeltParallelResistorsFig(): ReactElement {
  return (
    <svg
      viewBox="0 0 320 150"
      className="w-full max-w-[320px] mx-auto block"
      role="img"
      aria-label="Két párhuzamosan kapcsolt ellenállás: R₁ kérdőjeles és R₂"
    >
      <rect x={4} y={4} width={312} height={142} rx={10} fill={C.bg} stroke={C.border} />
      {/* Vezetékek */}
      <line x1={34} y1={66} x2={86} y2={66} stroke={C.ink} strokeWidth={2} />
      <line x1={234} y1={66} x2={286} y2={66} stroke={C.ink} strokeWidth={2} />
      <line x1={86} y1={38} x2={86} y2={94} stroke={C.ink} strokeWidth={2} />
      <line x1={234} y1={38} x2={234} y2={94} stroke={C.ink} strokeWidth={2} />
      <line x1={86} y1={38} x2={122} y2={38} stroke={C.ink} strokeWidth={2} />
      <line x1={198} y1={38} x2={234} y2={38} stroke={C.ink} strokeWidth={2} />
      <line x1={86} y1={94} x2={122} y2={94} stroke={C.ink} strokeWidth={2} />
      <line x1={198} y1={94} x2={234} y2={94} stroke={C.ink} strokeWidth={2} />
      <circle cx={86} cy={66} r={3} fill={C.ink} />
      <circle cx={234} cy={66} r={3} fill={C.ink} />

      {/* Ellenállások */}
      <rect x={122} y={24} width={76} height={28} rx={4} fill={C.violetBg} stroke={C.violet} strokeWidth={1.8} />
      <text x={160} y={43} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.violet}>
        R₁ = ?
      </text>

      <rect x={122} y={80} width={76} height={28} rx={4} fill={C.amberBg} stroke={C.amber} strokeWidth={1.8} />
      <text x={160} y={99} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.amber}>
        R₂
      </text>

      <text x={160} y={132} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
        1/R = 1/R₁ + 1/R₂
      </text>
    </svg>
  );
}

/** 3. Polinom-azonosság séma */
export function EmeltPolyCoeffFig(): ReactElement {
  return (
    <svg
      viewBox="0 0 320 125"
      className="w-full max-w-[320px] mx-auto block"
      role="img"
      aria-label="Polinom-azonosság: (ax + b)(x − 2) + c = 3x² − 4x + 5 minden valós x-re"
    >
      <rect x={4} y={4} width={312} height={117} rx={10} fill={C.bg} stroke={C.border} />
      <rect x={18} y={20} width={284} height={42} rx={8} fill={C.card} stroke={C.blue} strokeWidth={1.5} />
      <text x={160} y={46} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={C.ink}>
        (ax + b)(x − 2) + c = 3x² − 4x + 5
      </text>
      <text x={160} y={82} textAnchor="middle" fontSize={12} fill={C.muted}>
        minden x ∈ ℝ esetén
      </text>
      <text x={160} y={104} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={C.violet}>
        a + b + c = ?
      </text>
    </svg>
  );
}

/** 4. Törtes kifejezés átrendezése x-re */
export function EmeltFractionalInvFig(): ReactElement {
  return (
    <svg
      viewBox="0 0 320 120"
      className="w-full max-w-[320px] mx-auto block"
      role="img"
      aria-label="Törtes egyenlet átrendezése: y = (2x − 1) / (x + 3) képletből x kifejezése"
    >
      <rect x={4} y={4} width={312} height={112} rx={10} fill={C.bg} stroke={C.border} />
      <rect x={20} y={24} width={136} height={72} rx={8} fill={C.card} stroke={C.blue} strokeWidth={1.5} />
      <text x={88} y={50} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
        2x − 1
      </text>
      <line x1={52} y1={58} x2={124} y2={58} stroke={C.ink} strokeWidth={1.5} />
      <text x={88} y={76} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
        x + 3
      </text>
      <text x={36} y={63} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.blue}>
        y =
      </text>

      <text x={182} y={65} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.muted}>
        ⇒
      </text>

      <rect x={208} y={24} width={92} height={72} rx={8} fill={C.violetBg} stroke={C.violet} strokeWidth={1.5} />
      <text x={254} y={65} textAnchor="middle" fontSize={16} fontWeight={800} fill={C.violet}>
        x = ?
      </text>
    </svg>
  );
}

/** 5. Paraméteres trapéz (magyar derékszöggel), T = ? */
export function EmeltTrapezoidParamFig(): ReactElement {
  return (
    <svg
      viewBox="0 0 320 155"
      className="w-full max-w-[320px] mx-auto block"
      role="img"
      aria-label="Paraméteres trapéz: alapjai 3x − k és x + k, magassága 2x, területe kérdőjeles"
    >
      <rect x={4} y={4} width={312} height={147} rx={10} fill={C.bg} stroke={C.border} />
      <polygon points="50,120 270,120 226,38 106,38" fill={C.greenBg} stroke={C.green} strokeWidth={2} />
      <line x1={106} y1={38} x2={106} y2={120} stroke={C.red} strokeWidth={1.8} strokeDasharray="5 3" />
      {/* Magyar derékszög */}
      <path d="M 106 104 A 16 16 0 0 1 122 120" fill="none" stroke={C.red} strokeWidth={1.5} />
      <circle cx={112.5} cy={113.5} r={2.2} fill={C.red} />

      <text x={166} y={28} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.green}>
        x + k
      </text>
      <text x={160} y={140} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.green}>
        3x − k
      </text>
      <text x={90} y={84} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.red}>
        2x
      </text>
      <text x={172} y={86} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.violet}>
        T = ?
      </text>
    </svg>
  );
}
