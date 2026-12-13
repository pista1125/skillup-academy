/** 16.1 Klasszikus valószínűség – emelt szintű kvíz SVG ábrák (nem-spoileres). */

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

/** 1. Venn-diagram két eseménnyel: P(A) = 0,55, P(B) = 0,45, P(A ∩ B) = 0,15. */
export function QuizEmeltVennTwoFigure({ maxWidth = 360 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 360 198"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Venn-diagram két eseménnyel: P(A) = 0,55, P(B) = 0,45 és P(A metszet B) = 0,15"
    >
      <rect x={24} y={24} width={312} height={154} rx={12} fill="#f8fafc" stroke={SLATE} strokeWidth={1.6} />
      <text x={38} y={44} fontSize={12} fontWeight={700} fill={SLATE}>
        Ω
      </text>

      <circle cx={142} cy={102} r={54} fill={LILAC} fillOpacity={0.72} stroke={PURPLE} strokeWidth={1.8} />
      <circle cx={218} cy={102} r={54} fill={INDIGO_BG} fillOpacity={0.72} stroke={INDIGO} strokeWidth={1.8} />

      <text x={108} y={76} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        A
      </text>
      <text x={252} y={76} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        B
      </text>
      <text x={180} y={106} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        0,15
      </text>

      <text x={180} y={192} textAnchor="middle" fontSize={11} fontWeight={600} fill={SLATE}>
        Adott: P(A) = 0,55;  P(B) = 0,45;  P(A ∩ B) = 0,15
      </text>
    </svg>
  );
}

/** 2. Hat személyes kerek asztal számozott székekkel (1–6). */
export function QuizEmeltRoundTableFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const cx = 180;
  const cy = 108;
  const tableR = 46;
  const seatR = 72;

  return (
    <svg
      viewBox="0 0 360 216"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Hat személyes kerek asztal 6 egyenletesen elhelyezett székkel"
    >
      <text x={180} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        6 személyes kerek asztal
      </text>
      <circle cx={cx} cy={cy} r={tableR} fill={AMBER_BG} stroke={AMBER} strokeWidth={2} />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        Asztal
      </text>

      {[1, 2, 3, 4, 5, 6].map((n, i) => {
        const ang = (i * 60 - 90) * (Math.PI / 180);
        const sx = cx + seatR * Math.cos(ang);
        const sy = cy + seatR * Math.sin(ang);
        return (
          <g key={n}>
            <circle cx={sx} cy={sy} r={14} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
            <text x={sx} y={sy + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
              {n}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 3. Három színű urna: 3 piros, 3 kék, 2 zöld golyó (összesen 8 golyó). */
export function QuizEmeltTriUrnFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  const balls = [
    { cx: 92, cy: 108, fill: ROSE },
    { cx: 122, cy: 108, fill: ROSE },
    { cx: 152, cy: 108, fill: ROSE },
    { cx: 92, cy: 138, fill: INDIGO },
    { cx: 122, cy: 138, fill: INDIGO },
    { cx: 152, cy: 138, fill: INDIGO },
    { cx: 107, cy: 168, fill: EMERALD },
    { cx: 137, cy: 168, fill: EMERALD },
  ];

  return (
    <svg
      viewBox="0 0 360 206"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Urna 8 golyóval: 3 piros, 3 kék és 2 zöld golyó"
    >
      <path
        d="M 66 72 L 66 178 Q 66 192 82 192 L 162 192 Q 178 192 178 178 L 178 72"
        fill="#f8fafc"
        stroke={SLATE}
        strokeWidth={2}
      />
      <line x1={56} y1={72} x2={188} y2={72} stroke={SLATE} strokeWidth={2.2} strokeLinecap="round" />
      {balls.map((b, i) => (
        <circle key={i} cx={b.cx} cy={b.cy} r={11} fill={b.fill} stroke="#ffffff" strokeWidth={1.2} />
      ))}
      <text x={122} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Urna (8 golyó)
      </text>

      <text x={210} y={96} fontSize={12} fontWeight={700} fill={ROSE}>
        ● 3 piros
      </text>
      <text x={210} y={124} fontSize={12} fontWeight={700} fill={INDIGO}>
        ● 3 kék
      </text>
      <text x={210} y={152} fontSize={12} fontWeight={700} fill={EMERALD}>
        ● 2 zöld
      </text>
    </svg>
  );
}

/** 4. Három számozott boríték és három levél (fixpontmentes permutáció szemléltetése). */
export function QuizEmeltEnvelopesFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 360 156"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Négy számozott boríték (1, 2, 3, 4) és négy számozott levél (1, 2, 3, 4)"
    >
      <text x={180} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        4 megszámozott levél → 4 megszámozott boríték
      </text>

      {[1, 2, 3, 4].map((n, i) => {
        const x = 36 + i * 76;
        return (
          <g key={n}>
            {/* Levél */}
            <rect x={x + 12} y={32} width={36} height={30} rx={5} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
            <text x={x + 30} y={52} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
              L{n}
            </text>

            {/* Nyíl */}
            <line x1={x + 30} y1={66} x2={x + 30} y2={88} stroke={MUTED} strokeWidth={1.4} strokeDasharray="3 2" />

            {/* Boríték */}
            <rect x={x} y={92} width={60} height={42} rx={6} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.6} />
            <polyline points={`${x},94 ${x + 30},112 ${x + 60},94`} fill="none" stroke={EMERALD} strokeWidth={1.3} />
            <text x={x + 30} y={128} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
              B{n}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 5. Három rekesz (doboz) és négy megkülönböztethető golyó. */
export function QuizEmeltBoxesFigure({ maxWidth = 340 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 360 154"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Három számozott doboz (I, II, III) és négy megkülönböztethető golyó (1, 2, 3, 4)"
    >
      <text x={180} y={18} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        4 különböző golyó véletlenszerű dobása 3 dobozba
      </text>

      {/* 4 golyó felül */}
      {[1, 2, 3, 4].map((n, i) => {
        const cx = 96 + i * 56;
        return (
          <g key={n}>
            <circle cx={cx} cy={48} r={14} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
            <text x={cx} y={52.5} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
              {n}
            </text>
          </g>
        );
      })}

      {/* 3 doboz alul */}
      {['I.', 'II.', 'III.'].map((label, i) => {
        const x = 44 + i * 96;
        return (
          <g key={label}>
            <rect x={x} y={84} width={80} height={54} rx={8} fill="#f8fafc" stroke={SLATE} strokeWidth={1.8} />
            <text x={x + 40} y={116} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
              {label} doboz
            </text>
          </g>
        );
      })}
    </svg>
  );
}
