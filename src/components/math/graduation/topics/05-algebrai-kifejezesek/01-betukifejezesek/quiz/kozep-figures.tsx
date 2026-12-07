import type { ReactElement } from 'react';

const C = {
  bg: '#f8fafc',
  border: '#e2e8f0',
  ink: '#0f172a',
  blue: '#2563eb',
  blueBg: '#eff6ff',
  green: '#059669',
  greenBg: '#ecfdf5',
  amber: '#d97706',
  amberBg: '#fffbeb',
  red: '#dc2626',
  violet: '#7c3aed',
};

/** 1. Téglalap betűs oldalakkal: (2x + 3) és (x − 1), T = ? */
export function KozepRectAreaFig(): ReactElement {
  return (
    <svg
      viewBox="0 0 320 150"
      className="w-full max-w-[320px] mx-auto block"
      role="img"
      aria-label="Téglalap, amelynek oldalai 2x + 3 és x − 1, területe kérdőjeles"
    >
      <rect x={4} y={4} width={312} height={142} rx={10} fill={C.bg} stroke={C.border} />
      <rect x={54} y={36} width={186} height={82} fill={C.blueBg} stroke={C.blue} strokeWidth={2} />
      {/* Magyar derékszög a bal alsó sarokban */}
      <path d="M 54 102 A 16 16 0 0 1 70 118" fill="none" stroke={C.blue} strokeWidth={1.4} />
      <circle cx={60.5} cy={111.5} r={2.2} fill={C.blue} />

      <text x={147} y={26} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.blue}>
        2x + 3
      </text>
      <text x={274} y={82} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.green}>
        x − 1
      </text>
      <text x={147} y={83} textAnchor="middle" fontSize={16} fontWeight={800} fill={C.violet}>
        T = ?
      </text>
    </svg>
  );
}

/** 2. Trapéz képletátrendezéshez (magyar derékszöggel), a = ? */
export function KozepTrapezoidFig(): ReactElement {
  return (
    <svg
      viewBox="0 0 320 155"
      className="w-full max-w-[320px] mx-auto block"
      role="img"
      aria-label="Trapéz c felső alappal, m magassággal és kérdőjeles a alsó alappal"
    >
      <rect x={4} y={4} width={312} height={147} rx={10} fill={C.bg} stroke={C.border} />
      <polygon points="56,120 264,120 226,38 104,38" fill={C.greenBg} stroke={C.green} strokeWidth={2} />
      <line x1={104} y1={38} x2={104} y2={120} stroke={C.red} strokeWidth={1.8} strokeDasharray="5 3" />
      {/* Magyar derékszög */}
      <path d="M 104 104 A 16 16 0 0 1 120 120" fill="none" stroke={C.red} strokeWidth={1.5} />
      <circle cx={110.5} cy={113.5} r={2.2} fill={C.red} />

      <text x={165} y={29} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.green}>
        c
      </text>
      <text x={160} y={140} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.violet}>
        a = ?
      </text>
      <text x={91} y={84} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.red}>
        m
      </text>
      <text x={168} y={86} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
        T
      </text>
    </svg>
  );
}

/** 3. Háromszög betűs oldalakkal, kerület K = ? */
export function KozepTrianglePerimeterFig(): ReactElement {
  return (
    <svg
      viewBox="0 0 320 155"
      className="w-full max-w-[320px] mx-auto block"
      role="img"
      aria-label="Háromszög, amelynek oldalai x + 4, 2x − 1 és 3x − 5, kerülete kérdőjeles"
    >
      <rect x={4} y={4} width={312} height={147} rx={10} fill={C.bg} stroke={C.border} />
      <polygon points="62,126 258,126 154,28" fill={C.amberBg} stroke={C.amber} strokeWidth={2} />
      <text x={88} y={70} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
        x + 4
      </text>
      <text x={228} y={70} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
        2x − 1
      </text>
      <text x={160} y={143} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
        3x − 5
      </text>
      <text x={158} y={96} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.amber}>
        K = ?
      </text>
    </svg>
  );
}

/** 4. Derékszögű háromszög befogói 2a és 3a − 4 (magyar derékszöggel), T = ? */
export function KozepRightTriangleFig(): ReactElement {
  return (
    <svg
      viewBox="0 0 320 155"
      className="w-full max-w-[320px] mx-auto block"
      role="img"
      aria-label="Derékszögű háromszög 2a és 3a − 4 befogókkal, területe kérdőjeles"
    >
      <rect x={4} y={4} width={312} height={147} rx={10} fill={C.bg} stroke={C.border} />
      <polygon points="74,122 252,122 74,30" fill={C.blueBg} stroke={C.blue} strokeWidth={2} />
      {/* Magyar derékszög a (74, 122) csúcsnál */}
      <path d="M 74 104 A 18 18 0 0 1 92 122" fill="none" stroke={C.red} strokeWidth={1.6} />
      <circle cx={81} cy={115} r={2.2} fill={C.red} />

      <text x={52} y={80} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.blue}>
        2a
      </text>
      <text x={163} y={141} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.green}>
        3a − 4
      </text>
      <text x={126} y={98} textAnchor="middle" fontSize={15} fontWeight={800} fill={C.violet}>
        T = ?
      </text>
    </svg>
  );
}

/** 5. Téglatest élei a, b, c = ? felszínképlet átrendezéséhez */
export function KozepBoxSurfaceFig(): ReactElement {
  return (
    <svg
      viewBox="0 0 320 160"
      className="w-full max-w-[320px] mx-auto block"
      role="img"
      aria-label="Téglatest a, b és kérdőjeles c éllel, A = 2ab + 2ac + 2bc felszínképlettel"
    >
      <rect x={4} y={4} width={312} height={152} rx={10} fill={C.bg} stroke={C.border} />
      {/* Elülső lap */}
      <rect x={44} y={58} width={116} height={74} fill={C.blueBg} stroke={C.blue} strokeWidth={1.8} />
      {/* Felső lap */}
      <polygon points="44,58 82,30 198,30 160,58" fill="#dbeafe" stroke={C.blue} strokeWidth={1.8} />
      {/* Jobb oldalsó lap */}
      <polygon points="160,58 198,30 198,104 160,132" fill="#bfdbfe" stroke={C.blue} strokeWidth={1.8} />

      <text x={102} y={147} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.blue}>
        a
      </text>
      <text x={188} y={128} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.green}>
        b
      </text>
      <text x={28} y={99} textAnchor="middle" fontSize={14} fontWeight={800} fill={C.violet}>
        c = ?
      </text>

      <text x={256} y={76} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
        A = 2ab + 2ac + 2bc
      </text>
      <text x={256} y={98} textAnchor="middle" fontSize={12} fill={C.violet}>
        Fejezd ki c-t!
      </text>
    </svg>
  );
}
