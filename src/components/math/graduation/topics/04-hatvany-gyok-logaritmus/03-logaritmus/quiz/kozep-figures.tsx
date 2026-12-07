/** 4.3 Logaritmus – középszintű kvíz segítő ábrái (megoldást nem árulnak el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/** 1. Definíció átírása: log₂ 32 = ? ⇔ 2^? = 32 */
export function KozepPowerBoxFigure() {
  return (
    <svg viewBox="0 0 420 110" className="w-full max-w-[380px] mx-auto block" role="img" aria-label="Logaritmus átírása hatványra: kettő alapú logaritmus 32 egyenlő kérdőjel">
      <rect x={16} y={16} width={160} height={76} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={96} y={62} textAnchor="middle" fontSize={22} fontWeight={800} fill={DARK_PURPLE}>
        log<tspan dy={5} fontSize={14} fill={INDIGO}>2</tspan><tspan dy={-5}> 32 = </tspan><tspan fill={ROSE}>?</tspan>
      </text>

      <text x={210} y={60} textAnchor="middle" fontSize={20} fontWeight={700} fill={PURPLE}>⇔</text>

      <rect x={244} y={16} width={160} height={76} rx={12} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={324} y={64} textAnchor="middle" fontSize={24} fontWeight={800} fill={DARK_INDIGO}>
        2<tspan dy={-10} fontSize={16} fill={ROSE}>?</tspan><tspan dy={10}> = 32</tspan>
      </text>
    </svg>
  );
}

/** 2. Összevonás segítő séma: log₆ 4 + log₆ 9 */
export function KozepCombineFigure() {
  return (
    <svg viewBox="0 0 420 112" className="w-full max-w-[380px] mx-auto block" role="img" aria-label="Két azonos alapú logaritmus összeadása">
      <rect x={14} y={18} width={186} height={74} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={107} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>AZONOS ALAP (a = 6)</text>
      <text x={107} y={76} textAnchor="middle" fontSize={18} fontWeight={800} fill={DARK_PURPLE}>
        log<tspan dy={4} fontSize={12}>6</tspan><tspan dy={-4}> 4 + log</tspan><tspan dy={4} fontSize={12}>6</tspan><tspan dy={-4}> 9</tspan>
      </text>

      <line x1={206} y1={55} x2={236} y2={55} stroke={PURPLE} strokeWidth={2} />
      <polygon points="242,55 233,50 233,60" fill={PURPLE} />

      <rect x={248} y={18} width={158} height={74} rx={12} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.5} />
      <text x={327} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>ÖSSZEVONVA</text>
      <text x={327} y={76} textAnchor="middle" fontSize={18} fontWeight={800} fill={SLATE}>
        log<tspan dy={4} fontSize={12}>6</tspan><tspan dy={-4}> (? · ?) = </tspan><tspan fill={ROSE}>?</tspan>
      </text>
    </svg>
  );
}

/** 3. Értelmezési tartomány számegyenes: 2x − 8 > 0 */
export function KozepDomainLineFigure() {
  return (
    <svg viewBox="0 0 420 105" className="w-full max-w-[380px] mx-auto block" role="img" aria-label="Számegyenes a logaritmus argumentumának pozitivitási feltételéhez">
      <text x={210} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        Feltétel: 2x − 8 &gt; 0  (az argumentum szigorúan pozitív!)
      </text>
      {/* Tengely */}
      <line x1={30} y1={62} x2={386} y2={62} stroke={SLATE} strokeWidth={2} />
      <polygon points="392,62 382,57 382,67" fill={SLATE} />
      {/* Kijelölt félegyenes */}
      <line x1={180} y1={62} x2={380} y2={62} stroke={TEAL} strokeWidth={4.5} />
      {/* Nyitott karika */}
      <circle cx={180} cy={62} r={6} fill="#ffffff" stroke={ROSE} strokeWidth={2.4} />
      <text x={180} y={88} textAnchor="middle" fontSize={14} fontWeight={800} fill={ROSE}>?</text>
      <text x={290} y={50} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>értelmezett tartomány</text>
    </svg>
  );
}

/** 4. Decibel-skála oszlopdiagram: 100× hangintenzitás → +? dB */
export function KozepDecibelFigure() {
  return (
    <svg viewBox="0 0 420 135" className="w-full max-w-[380px] mx-auto block" role="img" aria-label="Decibel skála összehasonlítása: 50 decibelről százszoros hangintenzitásra">
      <text x={210} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        L = 10 · lg (I / I₀)
      </text>
      {/* Bal oszlop */}
      <rect x={68} y={64} width={96} height={46} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
      <text x={116} y={92} textAnchor="middle" fontSize={15} fontWeight={800} fill={DARK_INDIGO}>50 dB</text>
      <text x={116} y={125} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>intenzitás: I₁</text>

      {/* Nyíl */}
      <line x1={174} y1={84} x2={240} y2={84} stroke={PURPLE} strokeWidth={2} />
      <polygon points="246,84 236,79 236,89" fill={PURPLE} />
      <text x={208} y={74} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={PURPLE}>× 100</text>

      {/* Jobb oszlop */}
      <rect x={256} y={38} width={96} height={72} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={304} y={80} textAnchor="middle" fontSize={17} fontWeight={800} fill={ROSE}>? dB</text>
      <text x={304} y={125} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>intenzitás: 100 · I₁</text>
    </svg>
  );
}
