/** 4.2 Négyzetgyök és n-edik gyök – emelt szintű kvíz segítő SVG ábrái (megoldást nem árulnak el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** 1. Téglalap T = 6 területtel, egyik oldala √5 − √2, másik oldala ? (magyar derékszög-jelölés). */
export function EmeltConjRectFig() {
  return (
    <svg
      viewBox="0 0 280 155"
      style={{ width: '100%', maxWidth: 280 }}
      role="img"
      aria-label="Téglalap területe 6, egyik oldala gyök 5 mínusz gyök 2, másik oldala ismeretlen"
    >
      <rect x={40} y={22} width={176} height={92} rx={4} fill={LILAC} stroke={PURPLE} strokeWidth={2.2} />
      {/* Magyar derékszög-jelölés (negyedkörív + pont) */}
      <path d="M 40 94 A 20 20 0 0 1 60 114" fill="none" stroke={DARK_PURPLE} strokeWidth={1.6} />
      <circle cx={47} cy={107} r={2.2} fill={DARK_PURPLE} />
      <text x={128} y={74} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        T = 6
      </text>
      <text x={128} y={136} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        a = √5 − √2
      </text>
      <text x={228} y={73} textAnchor="start" fontSize={14} fontWeight={700} fill={ROSE}>
        b = ?
      </text>
    </svg>
  );
}

/** 2. Számegyenes a (−2; 3) nyílt intervallummal paraméteres feladathoz. */
export function EmeltIntervalFig() {
  return (
    <svg
      viewBox="0 0 300 84"
      style={{ width: '100%', maxWidth: 300 }}
      role="img"
      aria-label="Számegyenes a mínusz 2 és 3 közötti nyílt intervallum kiemelésével"
    >
      <line x1={20} y1={44} x2={276} y2={44} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="282,44 273,39 273,49" fill={SLATE} />
      {/* Kiemelt intervallum */}
      <line x1={88} y1={44} x2={212} y2={44} stroke={EMERALD} strokeWidth={5} />
      <circle cx={88} cy={44} r={5} fill="#ffffff" stroke={EMERALD} strokeWidth={2.2} />
      <circle cx={212} cy={44} r={5} fill="#ffffff" stroke={EMERALD} strokeWidth={2.2} />
      <text x={88} y={68} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        −2
      </text>
      <text x={212} y={68} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        3
      </text>
      <text x={150} y={28} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        −2 &lt; x &lt; 3
      </text>
    </svg>
  );
}

/** 3. Teleszkopikus gyökös összeg vázlata. */
export function EmeltTelescopeFig() {
  const boxes = [
    { x: 14, text: '1/(√1+√2)' },
    { x: 112, text: '1/(√2+√3)' },
    { x: 242, text: '1/(√24+√25)' },
  ];
  return (
    <svg
      viewBox="0 0 360 92"
      style={{ width: '100%', maxWidth: 360 }}
      role="img"
      aria-label="Teleszkopikus gyökös összeg első, második és utolsó tagja"
    >
      {boxes.map((b) => (
        <g key={b.text}>
          <rect x={b.x} y={24} width={86} height={38} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
          <text x={b.x + 43} y={48} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
            {b.text}
          </text>
        </g>
      ))}
      <text x={106} y={48} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        +
      </text>
      <text x={220} y={48} textAnchor="middle" fontSize={14} fontWeight={700} fill={MUTED}>
        + … +
      </text>
      <text x={342} y={48} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
        = ?
      </text>
    </svg>
  );
}

/** 4. Négyzet T = 11 − 6√2 területtel, oldala a = ? (magyar derékszög-jelölés). */
export function EmeltNestedSquareFig() {
  return (
    <svg
      viewBox="0 0 240 165"
      style={{ width: '100%', maxWidth: 240 }}
      role="img"
      aria-label="11 mínusz 6 gyök 2 területű négyzet, oldala ismeretlen"
    >
      <rect x={58} y={20} width={116} height={116} rx={4} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2.2} />
      {/* Magyar derékszög-jelölés (negyedkörív + pont) */}
      <path d="M 58 114 A 22 22 0 0 1 80 136" fill="none" stroke={DARK_INDIGO} strokeWidth={1.6} />
      <circle cx={66} cy={128} r={2.2} fill={DARK_INDIGO} />
      <text x={116} y={76} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        T = 11 − 6√2
      </text>
      <text x={116} y={156} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>
        a = ?
      </text>
    </svg>
  );
}

/** 5. Köbgyökös konjugált séma hiányzó tényezővel. */
export function EmeltCubeRootCardFig() {
  return (
    <svg
      viewBox="0 0 340 82"
      style={{ width: '100%', maxWidth: 340 }}
      role="img"
      aria-label="Köbgyökös konjugált szorzat séma ismeretlen második tényezővel"
    >
      <rect x={12} y={20} width={96} height={42} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={60} y={46} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        ³√5 − ³√2
      </text>
      <text x={120} y={46} textAnchor="middle" fontSize={16} fontWeight={700} fill={SLATE}>
        ·
      </text>
      <rect x={132} y={20} width={108} height={42} rx={8} fill="#fff1f2" stroke={ROSE} strokeWidth={1.8} strokeDasharray="4 3" />
      <text x={186} y={46} textAnchor="middle" fontSize={15} fontWeight={700} fill={ROSE}>
        ?
      </text>
      <text x={254} y={46} textAnchor="middle" fontSize={15} fontWeight={700} fill={SLATE}>
        =
      </text>
      <rect x={268} y={20} width={60} height={42} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <text x={298} y={46} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        5 − 2
      </text>
    </svg>
  );
}
