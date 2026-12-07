/** 3.2 Számrendszerek – középszintű kvízábrák (a megoldást nem árulják el!). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

const SUP_DIGITS = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
function toSup(n: number): string {
  return String(n)
    .split('')
    .map((ch) => (ch === '-' ? '⁻' : SUP_DIGITS[Number(ch)] ?? ch))
    .join('');
}

/** 1. Bináris lámpasor (világító = 1, sötét = 0), az összeg elrejtve. */
export function BinaryLamps({ bits, maxWidth = 380 }: { bits: (0 | 1)[]; maxWidth?: number }) {
  const n = bits.length;
  const step = 62;
  const x0 = 24;
  const w = x0 * 2 + (n - 1) * step + 44;

  return (
    <svg viewBox={`0 0 ${w} 106`} role="img" aria-label={`Bináris lámpasor: ${bits.join('')}`} style={{ maxWidth }}>
      <text x={w / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Világító lámpa = 1, sötét lámpa = 0
      </text>
      {bits.map((b, i) => {
        const cx = x0 + 22 + i * step;
        const on = b === 1;
        return (
          <g key={i}>
            <circle
              cx={cx}
              cy={54}
              r={20}
              fill={on ? LILAC : '#f8fafc'}
              stroke={on ? PURPLE : GRID}
              strokeWidth={on ? 2.4 : 1.6}
            />
            <text x={cx} y={60} textAnchor="middle" fontSize={17} fontWeight={800} fill={on ? DARK_PURPLE : MUTED}>
              {b}
            </text>
            <text x={cx} y={92} textAnchor="middle" fontSize={11} fontWeight={600} fill={MUTED}>
              2{toSup(n - 1 - i)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 2. Helyiérték-kártyák ismeretlen 10-es értékkel. */
export function PlaceCards({ digits, base, maxWidth = 360 }: { digits: string[]; base: number; maxWidth?: number }) {
  const n = digits.length;
  const bw = 64;
  const gap = 14;
  const x0 = 20;
  const w = x0 * 2 + n * bw + (n - 1) * gap + 64;

  return (
    <svg viewBox={`0 0 ${w} 96`} role="img" aria-label={`${digits.join('')} a ${base}-es számrendszerben`} style={{ maxWidth }}>
      {digits.map((d, i) => {
        const x = x0 + i * (bw + gap);
        return (
          <g key={i}>
            <rect x={x} y={14} width={bw} height={42} rx={7} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
            <text x={x + bw / 2} y={42} textAnchor="middle" fontSize={22} fontWeight={800} fill={DARK_PURPLE}>
              {d}
            </text>
            <text x={x + bw / 2} y={76} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
              {base}{toSup(n - 1 - i)}
            </text>
          </g>
        );
      })}
      <text x={x0 + n * (bw + gap) + 22} y={42} textAnchor="middle" fontSize={17} fontWeight={800} fill={INDIGO}>
        = ?₁₀
      </text>
    </svg>
  );
}

/** 3. Bitcsoportosítás ismeretlen eredménydobozokkal. */
export function BitGroupBox({
  bits,
  groupSize,
  targetBase,
  maxWidth = 380,
}: {
  bits: string;
  groupSize: 3 | 4;
  targetBase: 8 | 16;
  maxWidth?: number;
}) {
  const groups: string[] = [];
  for (let i = 0; i < bits.length; i += groupSize) {
    groups.push(bits.slice(i, i + groupSize));
  }
  const bw = groupSize === 4 ? 86 : 74;
  const gap = 18;
  const x0 = 24;
  const w = x0 * 2 + groups.length * bw + (groups.length - 1) * gap;

  return (
    <svg
      viewBox={`0 0 ${w} 136`}
      role="img"
      aria-label={`${bits} kettes szám ${groupSize}-es bitcsoportokban, átváltás ${targetBase}-os rendszerbe`}
      style={{ maxWidth }}
    >
      <text x={w / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Csoportosítás {targetBase}-os számrendszerhez ({groupSize} bit / jegy)
      </text>
      {groups.map((g, i) => {
        const x = x0 + i * (bw + gap);
        const cx = x + bw / 2;
        return (
          <g key={i}>
            <rect x={x} y={30} width={bw} height={34} rx={7} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.6} />
            <text x={cx} y={53} textAnchor="middle" fontSize={17} fontWeight={800} fill={DARK_INDIGO}>
              {g}
            </text>
            <line x1={cx} y1={64} x2={cx} y2={84} stroke={PURPLE} strokeWidth={1.5} />
            <polygon points={`${cx},88 ${cx - 4},81 ${cx + 4},81`} fill={PURPLE} />
            <rect x={cx - 22} y={90} width={44} height={32} rx={6} fill="#ffffff" stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />
            <text x={cx} y={112} textAnchor="middle" fontSize={17} fontWeight={800} fill={PURPLE}>
              ?
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 4. Maradékos osztás létra a végeredmény elrejtésével. */
export function LadderQuiz({ value, base, maxWidth = 360 }: { value: number; base: number; maxWidth?: number }) {
  const rows: { n: number; q: number; r: number }[] = [];
  let cur = value;
  while (cur > 0) {
    rows.push({ n: cur, q: Math.floor(cur / base), r: cur % base });
    cur = Math.floor(cur / base);
  }
  const rowH = 26;
  const topY = 30;
  const h = topY + rows.length * rowH + 14;

  return (
    <svg viewBox={`0 0 340 ${h}`} role="img" aria-label={`${value} ismételt osztása ${base}-vel`} style={{ maxWidth }}>
      <text x={170} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        {value}₁₀ ismételt osztása {base}-vel
      </text>
      {rows.map((row, i) => {
        const y = topY + i * rowH;
        return (
          <g key={i}>
            <rect x={16} y={y} width={220} height={22} rx={4} fill="#ffffff" stroke={GRID} strokeWidth={1.2} />
            <text x={28} y={y + 15} fontSize={12} fontWeight={600} fill={SLATE}>
              {row.n} : {base} = {row.q}
            </text>
            <text x={226} y={y + 15} textAnchor="end" fontSize={11} fill={MUTED}>
              maradék:
            </text>
            <rect x={246} y={y} width={38} height={22} rx={4} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
            <text x={265} y={y + 15} textAnchor="middle" fontSize={13} fontWeight={800} fill={DARK_PURPLE}>
              {row.r}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
