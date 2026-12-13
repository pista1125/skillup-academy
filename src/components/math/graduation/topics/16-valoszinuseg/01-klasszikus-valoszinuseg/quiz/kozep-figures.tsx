/** 16.1 Klasszikus valószínűség – középszintű kvíz SVG ábrák (nem-spoileres). */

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
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const LIGHT_GRAY = '#e2e8f0';

/** 1. Szerencsekerék 8 egyenlő cikkelyre osztva (3 piros, 2 kék, 2 zöld, 1 sárga). */
export function QuizKozepSpinnerFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const cx = 140;
  const cy = 112;
  const r = 82;
  const sectors = [
    { color: ROSE, bg: ROSE_BG, label: 'P' },
    { color: INDIGO, bg: INDIGO_BG, label: 'K' },
    { color: ROSE, bg: ROSE_BG, label: 'P' },
    { color: EMERALD, bg: EMERALD_BG, label: 'Z' },
    { color: AMBER, bg: AMBER_BG, label: 'S' },
    { color: INDIGO, bg: INDIGO_BG, label: 'K' },
    { color: ROSE, bg: ROSE_BG, label: 'P' },
    { color: EMERALD, bg: EMERALD_BG, label: 'Z' },
  ];

  return (
    <svg
      viewBox="0 0 360 220"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Nyolc egyenlő körcikkre osztott szerencsekerék: 3 piros (P), 2 kék (K), 2 zöld (Z) és 1 sárga (S) mezővel"
    >
      {sectors.map((s, i) => {
        const a0 = (i * 45 - 90) * (Math.PI / 180);
        const a1 = ((i + 1) * 45 - 90) * (Math.PI / 180);
        const am = ((i + 0.5) * 45 - 90) * (Math.PI / 180);
        const x0 = cx + r * Math.cos(a0);
        const y0 = cy + r * Math.sin(a0);
        const x1 = cx + r * Math.cos(a1);
        const y1 = cy + r * Math.sin(a1);
        const lx = cx + r * 0.64 * Math.cos(am);
        const ly = cy + r * 0.64 * Math.sin(am);
        return (
          <g key={i}>
            <path
              d={`M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z`}
              fill={s.bg}
              stroke={s.color}
              strokeWidth={1.6}
            />
            <text x={lx} y={ly + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={s.color}>
              {s.label}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={8} fill={SLATE} />
      {/* Mutató nyíl */}
      <polygon points={`${cx},${cy - r - 12} ${cx - 7},${cy - r - 2} ${cx + 7},${cy - r - 2}`} fill={SLATE} />

      {/* Jelmagyarázat */}
      <text x={244} y={66} fontSize={12} fontWeight={700} fill={SLATE}>
        8 egyenlő cikkely
      </text>
      <text x={244} y={92} fontSize={11.5} fontWeight={600} fill={ROSE}>
        P = Piros (3 db)
      </text>
      <text x={244} y={114} fontSize={11.5} fontWeight={600} fill={INDIGO}>
        K = Kék (2 db)
      </text>
      <text x={244} y={136} fontSize={11.5} fontWeight={600} fill={EMERALD}>
        Z = Zöld (2 db)
      </text>
      <text x={244} y={158} fontSize={11.5} fontWeight={600} fill={AMBER}>
        S = Sárga (1 db)
      </text>
    </svg>
  );
}

/** 2. Urna 4 piros, 3 kék és 3 zöld golyóval. */
export function QuizKozepUrnFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const balls = [
    { cx: 92, cy: 112, fill: ROSE },
    { cx: 122, cy: 112, fill: ROSE },
    { cx: 152, cy: 112, fill: ROSE },
    { cx: 182, cy: 112, fill: ROSE },
    { cx: 107, cy: 142, fill: INDIGO },
    { cx: 137, cy: 142, fill: INDIGO },
    { cx: 167, cy: 142, fill: INDIGO },
    { cx: 107, cy: 172, fill: EMERALD },
    { cx: 137, cy: 172, fill: EMERALD },
    { cx: 167, cy: 172, fill: EMERALD },
  ];

  return (
    <svg
      viewBox="0 0 360 212"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Urna 10 golyóval: 4 piros, 3 kék és 3 zöld golyó"
    >
      <path
        d="M 68 74 L 68 182 Q 68 196 84 196 L 190 196 Q 206 196 206 182 L 206 74"
        fill="#f8fafc"
        stroke={SLATE}
        strokeWidth={2}
      />
      <line x1={58} y1={74} x2={216} y2={74} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
      {balls.map((b, i) => (
        <circle key={i} cx={b.cx} cy={b.cy} r={11} fill={b.fill} stroke="#ffffff" strokeWidth={1.2} />
      ))}
      <text x={137} y={56} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Doboz (10 golyó)
      </text>

      <text x={232} y={96} fontSize={12} fontWeight={700} fill={ROSE}>
        ● 4 piros
      </text>
      <text x={232} y={124} fontSize={12} fontWeight={700} fill={INDIGO}>
        ● 3 kék
      </text>
      <text x={232} y={152} fontSize={12} fontWeight={700} fill={EMERALD}>
        ● 3 zöld
      </text>
    </svg>
  );
}

/** 3. Két 4-oldalú szabályos tetraéder (1–4) dobásainak 4×4-es táblázata. */
export function QuizKozepTetraGridFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const startX = 112;
  const startY = 56;
  const cell = 34;

  return (
    <svg
      viewBox="0 0 360 218"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két négyoldalú dobótest (1-től 4-ig) dobásainak 4 szor 4-es üres rácstáblázata"
    >
      <text x={180} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Két négyoldalú dobótest (1–4)
      </text>
      <text x={startX + 2 * cell} y={40} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
        2. dobótest
      </text>
      {[1, 2, 3, 4].map((n, i) => (
        <g key={n}>
          <text x={startX + i * cell + cell / 2} y={startY - 6} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
            {n}
          </text>
          <text x={startX - 12} y={startY + i * cell + cell / 2 + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
            {n}
          </text>
        </g>
      ))}
      {[1, 2, 3, 4].map((r, ri) =>
        [1, 2, 3, 4].map((c, ci) => (
          <g key={`${r}-${c}`}>
            <rect
              x={startX + ci * cell}
              y={startY + ri * cell}
              width={cell}
              height={cell}
              fill="#ffffff"
              stroke={LIGHT_GRAY}
              strokeWidth={1.3}
            />
            <text
              x={startX + ci * cell + cell / 2}
              y={startY + ri * cell + cell / 2 + 4}
              textAnchor="middle"
              fontSize={11}
              fill={MUTED}
            >
              ({r};{c})
            </text>
          </g>
        )),
      )}
    </svg>
  );
}

/** 4. Számkártyák: 1, 2, 3, 4, 5. */
export function QuizKozepCardsFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const nums = [1, 2, 3, 4, 5];
  return (
    <svg
      viewBox="0 0 360 116"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Öt darab számozott kártya: 1, 2, 3, 4, 5"
    >
      <text x={180} y={20} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Számkártyák (ismétlés nélkül)
      </text>
      {nums.map((n, i) => {
        const x = 36 + i * 60;
        const isEven = n % 2 === 0;
        return (
          <g key={n}>
            <rect
              x={x}
              y={34}
              width={48}
              height={66}
              rx={8}
              fill={isEven ? LILAC : '#f8fafc'}
              stroke={isEven ? PURPLE : SLATE}
              strokeWidth={1.8}
            />
            <text x={x + 24} y={74} textAnchor="middle" fontSize={22} fontWeight={700} fill={isEven ? PURPLE : SLATE}>
              {n}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 5. Kísérleti gyakorisági oszlopdiagram: 100 dobás eredménye egy dobókockával. */
export function QuizKozepFreqFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  const data = [
    { face: '1', freq: 14 },
    { face: '2', freq: 18 },
    { face: '3', freq: 15 },
    { face: '4', freq: 21 },
    { face: '5', freq: 16 },
    { face: '6', freq: 16 },
  ];
  const baseY = 166;
  const scaleY = 5.2;

  return (
    <svg
      viewBox="0 0 360 206"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Oszlopdiagram 100 kockadobás gyakoriságairól: 1-es 14, 2-es 18, 3-as 15, 4-es 21, 5-ös 16, 6-os 16"
    >
      <text x={180} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        100 kockadobás gyakoriságai
      </text>
      <line x1={42} y1={baseY} x2={336} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      <line x1={42} y1={34} x2={42} y2={baseY} stroke={SLATE} strokeWidth={1.5} />
      {data.map((d, i) => {
        const x = 58 + i * 44;
        const h = d.freq * scaleY;
        const y = baseY - h;
        return (
          <g key={d.face}>
            <rect x={x} y={y} width={30} height={h} rx={4} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
            <text x={x + 15} y={y - 5} textAnchor="middle" fontSize={11} fontWeight={700} fill={INDIGO}>
              {d.freq}
            </text>
            <text x={x + 15} y={baseY + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
              {d.face}
            </text>
          </g>
        );
      })}
      <text x={188} y={198} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Dobott szám (összesen n = 100 dobás)
      </text>
    </svg>
  );
}
