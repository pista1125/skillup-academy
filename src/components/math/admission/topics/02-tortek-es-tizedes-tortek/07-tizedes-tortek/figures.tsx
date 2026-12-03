/** 2.7 Tizedes törtek – altéma-specifikus SVG-ábrák (a közösek: '../figures', pl. DecimalPlaceTable). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';

// ─────────────────────────────────────────────────────────────
// 1. CommaShiftDiagram – tizedesvessző eltolása ·10 / ·100 / :10 / :100
// ─────────────────────────────────────────────────────────────

export function CommaShiftDiagram({
  fromText,
  op,
  toText,
  direction,
  steps,
}: {
  fromText: string;
  op: string;
  toText: string;
  direction: 'right' | 'left';
  steps: number;
}) {
  const width = 360;
  const height = 86;
  const isRight = direction === 'right';
  const color = isRight ? PURPLE : INDIGO;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Tizedesvessző eltolása" style={{ maxWidth: 400 }}>
      <defs>
        <marker id="cs-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M 0 0.8 L 6.5 3.5 L 0 6.2 Z" fill={color} />
        </marker>
      </defs>

      <rect x={14} y={24} width={108} height={36} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.6} />
      <text x={68} y={47} textAnchor="middle" fontSize={17} fontWeight={800} fill={SLATE}>
        {fromText}
      </text>

      <line x1={130} y1={42} x2={224} y2={42} stroke={color} strokeWidth={2.2} markerEnd="url(#cs-arr)" />
      <rect x={146} y={12} width={66} height={22} rx={6} fill="#f5f3ff" stroke={color} strokeWidth={1.2} />
      <text x={179} y={27} textAnchor="middle" fontSize={13} fontWeight={800} fill={color}>
        {op}
      </text>
      <text x={179} y={64} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
        {steps} helyiérték {isRight ? 'jobbra →' : '← balra'}
      </text>

      <rect x={236} y={24} width={110} height={36} rx={8} fill="#f5f3ff" stroke={color} strokeWidth={1.8} />
      <text x={291} y={47} textAnchor="middle" fontSize={17} fontWeight={800} fill={toText.includes('?') ? ROSE : color}>
        {toText}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. DecimalDivShift – tizedes törttel osztás bővítéssel (egész osztó!)
// ─────────────────────────────────────────────────────────────

export function DecimalDivShift({
  a,
  b,
  factor,
  aNew,
  bNew,
  result,
}: {
  a: string;
  b: string;
  factor: number;
  aNew: string;
  bNew: string;
  result: string;
}) {
  const width = 380;
  const height = 84;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Osztás tizedes törttel bővítéssel" style={{ maxWidth: 420 }}>
      <defs>
        <marker id="dd-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M 0 0.8 L 6.5 3.5 L 0 6.2 Z" fill={ROSE} />
        </marker>
      </defs>

      <rect x={10} y={24} width={124} height={36} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.6} />
      <text x={72} y={47} textAnchor="middle" fontSize={15.5} fontWeight={800} fill={SLATE}>
        {a} : {b}
      </text>

      <line x1={140} y1={42} x2={208} y2={42} stroke={ROSE} strokeWidth={2} markerEnd="url(#dd-arr)" />
      <text x={174} y={32} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={ROSE}>
        · {factor}
      </text>
      <text x={174} y={62} textAnchor="middle" fontSize={11} fontWeight={700} fill={MUTED}>
        mindkettőt!
      </text>

      <rect x={216} y={24} width={154} height={36} rx={8} fill="#fff1f2" stroke={ROSE} strokeWidth={1.6} />
      <text x={293} y={47} textAnchor="middle" fontSize={15.5} fontWeight={800} fill={ROSE}>
        {aNew} : {bNew} = {result}
      </text>
    </svg>
  );
}
