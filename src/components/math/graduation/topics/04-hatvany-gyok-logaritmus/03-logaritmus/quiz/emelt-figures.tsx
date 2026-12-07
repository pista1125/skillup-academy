/** 4.3 Logaritmus – emelt szintű kvíz segítő ábrái (megoldást nem árulnak el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** 1. Alap és argumentum hatványa: log₈ 32 = log(2^?) (2^?) */
export function EmeltBasePowerFigure() {
  return (
    <svg viewBox="0 0 420 112" className="w-full max-w-[380px] mx-auto block" role="img" aria-label="Az alap és az argumentum felírása azonos kettes alapú hatványként">
      <rect x={16} y={16} width={150} height={78} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={91} y={42} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={MUTED}>EREDETI</text>
      <text x={91} y={70} textAnchor="middle" fontSize={22} fontWeight={800} fill={DARK_PURPLE}>
        log<tspan dy={5} fontSize={14} fill={INDIGO}>8</tspan><tspan dy={-5}> 32</tspan>
      </text>

      <line x1={174} y1={55} x2={204} y2={55} stroke={PURPLE} strokeWidth={2} />
      <polygon points="210,55 201,50 201,60" fill={PURPLE} />

      <rect x={216} y={16} width={188} height={78} rx={12} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} />
      <text x={310} y={40} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={AMBER}>KÖZÖS PRÍMALAP (2)</text>
      <text x={310} y={69} textAnchor="middle" fontSize={17} fontWeight={800} fill={SLATE}>
        log<tspan dy={4} fontSize={11} fill={INDIGO}>(2?)</tspan><tspan dy={-4}> (2</tspan><tspan dy={-7} fontSize={12} fill={ROSE}>?</tspan><tspan dy={7}>) = </tspan><tspan fill={ROSE}>? / ?</tspan>
      </text>
    </svg>
  );
}

/** 2. Láncszabály séma: log₂ 3 · log₃ 5 · log₅ 16 */
export function EmeltBaseChangeChainFigure() {
  return (
    <svg viewBox="0 0 440 110" className="w-full max-w-[400px] mx-auto block" role="img" aria-label="Logaritmusok szorzata láncszabállyal">
      <rect x={12} y={18} width={286} height={74} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={155} y={42} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>LÁNCSZABÁLY (KÖZÉPSŐK KIESNEK)</text>
      <text x={155} y={71} textAnchor="middle" fontSize={17} fontWeight={800} fill={SLATE}>
        log<tspan dy={4} fontSize={11} fill={PURPLE}>2</tspan><tspan dy={-4}> 3 · log</tspan>
        <tspan dy={4} fontSize={11} fill={TEAL}>3</tspan><tspan dy={-4}> 5 · log</tspan>
        <tspan dy={4} fontSize={11} fill={TEAL}>5</tspan><tspan dy={-4}> 16</tspan>
      </text>

      <line x1={304} y1={55} x2={330} y2={55} stroke={PURPLE} strokeWidth={2} />
      <polygon points="336,55 327,50 327,60" fill={PURPLE} />

      <rect x={342} y={18} width={86} height={74} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={385} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        log<tspan dy={3} fontSize={9}>2</tspan><tspan dy={-3}> 16</tspan>
      </text>
      <text x={385} y={74} textAnchor="middle" fontSize={18} fontWeight={800} fill={ROSE}>= ?</text>
    </svg>
  );
}

/** 3. Paraméteres kifejezés séma: lg 2 = a, lg 3 = b → log₆ 15 */
export function EmeltParamTreeFigure() {
  return (
    <svg viewBox="0 0 430 120" className="w-full max-w-[390px] mx-auto block" role="img" aria-label="Alapváltás tízes alapra paraméteres kifejezéshez">
      <rect x={14} y={12} width={156} height={96} rx={12} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={92} y={35} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>ADATOK</text>
      <text x={92} y={60} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>lg 2 = a</text>
      <text x={92} y={82} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>lg 3 = b</text>
      <text x={92} y={100} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>(és lg 5 = 1 − ?)</text>

      <line x1={178} y1={60} x2={208} y2={60} stroke={PURPLE} strokeWidth={2} />
      <polygon points="214,60 205,55 205,65" fill={PURPLE} />

      <rect x={220} y={12} width={196} height={96} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={318} y={35} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>ÁTTÉRÉS 10-ES ALAPRA</text>
      <text x={318} y={66} textAnchor="middle" fontSize={17} fontWeight={800} fill={DARK_PURPLE}>
        log<tspan dy={4} fontSize={11}>6</tspan><tspan dy={-4}> 15 = lg 15 / lg 6</tspan>
      </text>
      <text x={318} y={94} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>= ? (a és b segítségével)</text>
    </svg>
  );
}

/** 4. Reciprokok összege: 1/log₂ x + 1/log₃ x + 1/log₅ x */
export function EmeltReciprocalSumFigure() {
  return (
    <svg viewBox="0 0 430 112" className="w-full max-w-[390px] mx-auto block" role="img" aria-label="Logaritmusok reciprokainak összege közös x alapra hozva">
      <rect x={14} y={16} width={250} height={78} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={139} y={39} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>RECIPROK-SZABÁLY: 1 / logₐ x = logₓ a</text>
      <text x={139} y={70} textAnchor="middle" fontSize={15} fontWeight={800} fill={SLATE}>
        1/log₂ x + 1/log₃ x + 1/log₅ x
      </text>

      <line x1={270} y1={55} x2={298} y2={55} stroke={PURPLE} strokeWidth={2} />
      <polygon points="304,55 295,50 295,60" fill={PURPLE} />

      <rect x={310} y={16} width={106} height={78} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={363} y={44} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>KÖZÖS ALAP</text>
      <text x={363} y={72} textAnchor="middle" fontSize={18} fontWeight={800} fill={ROSE}>logₓ ?</text>
    </svg>
  );
}
