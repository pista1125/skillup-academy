/** 4.1 Hatványozás – középszintű kvíz segédábrái (megoldást nem árulnak el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const ROSE_BG = '#ffe4e6';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_ROSE = '#9f1239';

/** 1. Permanencia-lépcső 3-as alappal, ismeretlen értékekkel. */
export function MissingExponentLadder() {
  const cols = [
    { pow: '3²', val: '9', q: false },
    { pow: '3¹', val: '3', q: false },
    { pow: '3⁰', val: '?', q: true },
    { pow: '3⁻¹', val: '?', q: true },
    { pow: '3⁻²', val: '?', q: true },
  ];
  return (
    <svg viewBox="0 0 380 105" role="img" aria-label="3 hatványainak csökkenő lépcsője ismeretlen értékekkel" style={{ maxWidth: 380 }}>
      {cols.map((c, i) => {
        const x = 14 + i * 72;
        return (
          <g key={i}>
            <rect x={x} y={18} width={60} height={64} rx={7} fill={c.q ? LILAC : INDIGO_BG} stroke={c.q ? PURPLE : INDIGO} strokeWidth={1.5} />
            <text x={x + 30} y={42} textAnchor="middle" fontSize={15} fontWeight={700} fill={c.q ? DARK_PURPLE : DARK_INDIGO}>
              {c.pow}
            </text>
            <line x1={x + 8} y1={51} x2={x + 52} y2={51} stroke={GRID} strokeWidth={1.2} />
            <text x={x + 30} y={71} textAnchor="middle" fontSize={15} fontWeight={700} fill={c.q ? ROSE : SLATE}>
              {c.val}
            </text>
          </g>
        );
      })}
      <text x={190} y={98} textAnchor="middle" fontSize={11} fill={MUTED}>
        Minden lépés jobbra: osztás 3-mal
      </text>
    </svg>
  );
}

/** 2. Kocka élhossza 2⁴ cm – térfogat ismeretlen. */
export function CubeVolumeFigure() {
  return (
    <svg viewBox="0 0 260 148" role="img" aria-label="Kocka, amelynek élhossza 2 a 4-ediken centiméter, térfogata ismeretlen" style={{ maxWidth: 260 }}>
      {/* Kocka drótváz */}
      <polygon points="65,45 145,45 145,125 65,125" fill={INDIGO_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={1.8} />
      <polygon points="65,45 100,20 180,20 145,45" fill={LILAC} fillOpacity={0.75} stroke={PURPLE} strokeWidth={1.8} />
      <polygon points="145,45 180,20 180,100 145,125" fill={INDIGO_BG} fillOpacity={0.9} stroke={INDIGO} strokeWidth={1.8} />
      {/* Rejtett élek */}
      <line x1={100} y1={20} x2={100} y2={100} stroke={MUTED} strokeWidth={1.1} strokeDasharray="3 3" />
      <line x1={100} y1={100} x2={65} y2={125} stroke={MUTED} strokeWidth={1.1} strokeDasharray="3 3" />
      <line x1={100} y1={100} x2={180} y2={100} stroke={MUTED} strokeWidth={1.1} strokeDasharray="3 3" />
      {/* Feliratok */}
      <text x={105} y={142} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>
        a = 2⁴ cm
      </text>
      <text x={105} y={91} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        V = ?
      </text>
    </svg>
  );
}

/** 3. Közös alapra hozandó tört kártya (ismeretlen kitevő). */
export function PowerFractionBox() {
  return (
    <svg viewBox="0 0 340 112" role="img" aria-label="8 a 4-ediken szorozva 4 a mínusz 1-ediken osztva 16 a négyzeten egyenlő 2 az ismeretlenediken" style={{ maxWidth: 340 }}>
      <rect x={14} y={12} width={312} height={88} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <text x={112} y={44} textAnchor="middle" fontSize={18} fontWeight={700} fill={DARK_INDIGO}>
        8⁴ · 4⁻¹
      </text>
      <line x1={48} y1={56} x2={176} y2={56} stroke={SLATE} strokeWidth={2} />
      <text x={112} y={82} textAnchor="middle" fontSize={18} fontWeight={700} fill={DARK_INDIGO}>
        16²
      </text>
      <text x={206} y={63} textAnchor="middle" fontSize={20} fontWeight={700} fill={SLATE}>
        =
      </text>
      <rect x={232} y={32} width={74} height={48} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={262} y={67} textAnchor="middle" fontSize={22} fontWeight={700} fill={DARK_ROSE}>
        2
      </text>
      <text x={282} y={50} textAnchor="middle" fontSize={16} fontWeight={700} fill={ROSE}>
        ?
      </text>
    </svg>
  );
}

/** 4. Baktériumtenyészet duplázódása óránként. */
export function BacterialDoubling() {
  const steps = [
    { t: '0 óra', n: '100', q: false },
    { t: '1 óra', n: '200', q: false },
    { t: '2 óra', n: '400', q: false },
    { t: '…', n: '…', q: false },
    { t: '6 óra', n: '?', q: true },
  ];
  return (
    <svg viewBox="0 0 400 100" role="img" aria-label="Baktériumok száma óránként duplázódik: 0 órakor 100, 6 órakor ismeretlen" style={{ maxWidth: 400 }}>
      {steps.map((s, i) => {
        const x = 10 + i * 78;
        const isDots = s.t === '…';
        return (
          <g key={i}>
            {!isDots && (
              <rect x={x} y={16} width={66} height={58} rx={7} fill={s.q ? ROSE_BG : INDIGO_BG} stroke={s.q ? ROSE : INDIGO} strokeWidth={1.5} />
            )}
            <text x={x + 33} y={37} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={s.q ? DARK_ROSE : MUTED}>
              {s.t}
            </text>
            <text x={x + 33} y={60} textAnchor="middle" fontSize={15} fontWeight={700} fill={s.q ? ROSE : DARK_INDIGO}>
              {s.n}
            </text>
          </g>
        );
      })}
      <text x={200} y={92} textAnchor="middle" fontSize={11} fill={MUTED}>
        Minden órában megkétszereződik (· 2)
      </text>
    </svg>
  );
}

/** 5. Négyzet területe 16^(3/2), oldala ismeretlen. */
export function SquareAreaRational() {
  return (
    <svg viewBox="0 0 240 136" role="img" aria-label="Négyzet, amelynek területe 16 a 3 per 2-ediken, oldalhossza ismeretlen" style={{ maxWidth: 240 }}>
      <rect x={68} y={16} width={96} height={96} rx={4} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={116} y={68} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        T = 16
        <tspan dy="-5" fontSize={10}>3/2</tspan>
      </text>
      <text x={116} y={129} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={ROSE}>
        a = ?
      </text>
    </svg>
  );
}
