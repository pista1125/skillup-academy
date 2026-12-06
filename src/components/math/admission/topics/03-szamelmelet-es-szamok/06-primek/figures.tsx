/** 3.6 Prímszámok és összetett számok – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_ROSE = '#ffe4e6';
const EMERALD = '#059669';
const SOFT_EMERALD = '#d1fae5';

function isPrimeNumber(n: number): boolean {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let d = 3; d * d <= n; d += 2) {
    if (n % d === 0) return false;
  }
  return true;
}

// ─────────────────────────────────────────────────────────────
// 1. A pozitív egészek három csoportja: 1 | Prímek | Összetettek
// ─────────────────────────────────────────────────────────────

export function NumberThreeGroups({
  highlightGroup,
  maxWidth = 450,
}: {
  highlightGroup?: 'one' | 'prime' | 'composite';
  maxWidth?: number;
}) {
  const w = 444;
  const h = 192;
  const cols = [
    {
      key: 'one' as const,
      x: 10,
      cw: 120,
      title: 'Az 1-es szám',
      sub: 'pontosan 1 osztó',
      fill: SOFT_ROSE,
      stroke: ROSE,
      titleColor: '#9f1239',
      badge: '1',
      note1: 'Osztója: csak {1}',
      note2: 'Sem nem prím,',
      note3: 'sem nem összetett!',
    },
    {
      key: 'prime' as const,
      x: 142,
      cw: 144,
      title: 'Prímszámok',
      sub: 'pontosan 2 osztó',
      fill: LILAC,
      stroke: PURPLE,
      titleColor: '#4c1d95',
      badge: '2, 3, 5, 7, 11…',
      note1: 'Osztói: 1 és önmaga',
      note2: 'A 2 az egyetlen',
      note3: 'páros prímszám!',
    },
    {
      key: 'composite' as const,
      x: 298,
      cw: 136,
      title: 'Összetett számok',
      sub: 'legalább 3 osztó',
      fill: SOFT_INDIGO,
      stroke: INDIGO,
      titleColor: '#312e81',
      badge: '4, 6, 8, 9, 10…',
      note1: 'Van más osztójuk is',
      note2: 'Pl. 4 = 2 · 2',
      note3: 'Legkisebb: 4',
    },
  ];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="A pozitív egész számok három csoportja" style={{ maxWidth }}>
      <text x={w / 2} y={17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        A pozitív egész számok felosztása az osztók száma szerint
      </text>
      {cols.map((c) => {
        const isHi = highlightGroup === c.key;
        const dim = highlightGroup && !isHi;
        return (
          <g key={c.key} opacity={dim ? 0.45 : 1}>
            <rect
              x={c.x}
              y={28}
              width={c.cw}
              height={154}
              rx={10}
              fill="#ffffff"
              stroke={c.stroke}
              strokeWidth={isHi ? 2.6 : 1.7}
            />
            <rect x={c.x} y={28} width={c.cw} height={42} rx={10} fill={c.fill} />
            <rect x={c.x} y={56} width={c.cw} height={14} fill={c.fill} />
            <text x={c.x + c.cw / 2} y={47} textAnchor="middle" fontSize={13} fontWeight={800} fill={c.titleColor}>
              {c.title}
            </text>
            <text x={c.x + c.cw / 2} y={63} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={c.titleColor}>
              {c.sub}
            </text>
            <rect x={c.x + 10} y={82} width={c.cw - 20} height={28} rx={6} fill={c.fill} stroke={c.stroke} strokeWidth={1.1} />
            <text x={c.x + c.cw / 2} y={101} textAnchor="middle" fontSize={13} fontWeight={800} fill={c.titleColor}>
              {c.badge}
            </text>
            <text x={c.x + c.cw / 2} y={128} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
              {c.note1}
            </text>
            <text x={c.x + c.cw / 2} y={149} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {c.note2}
            </text>
            <text x={c.x + c.cw / 2} y={165} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={c.titleColor}>
              {c.note3}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Eratoszthenész szitája (1–30, 1–50 vagy 1–100 rács)
// ─────────────────────────────────────────────────────────────

export function EratosthenesGrid({
  max = 50,
  hideMarks = false,
  highlightNumbers = [],
  stepUpTo,
  title,
  maxWidth = 440,
}: {
  max?: 30 | 50 | 100;
  hideMarks?: boolean;
  highlightNumbers?: number[];
  /** Ha megadjuk (pl. 2 vagy 3), csak az eddig kiszűrt többszörösöket húzza át. */
  stepUpTo?: 2 | 3 | 5 | 7;
  title?: string;
  maxWidth?: number;
}) {
  const cols = 10;
  const rows = max / 10;
  const padX = 12;
  const topY = title ? 26 : 10;
  const gap = 3;
  const cw = 37;
  const ch = max === 100 ? 18 : 26;
  const totalW = padX * 2 + cols * cw + (cols - 1) * gap;
  const legendH = hideMarks ? 10 : 28;
  const totalH = topY + rows * ch + (rows - 1) * gap + legendH;

  const isCrossedByStep = (n: number) => {
    if (n === 1) return true;
    if (!stepUpTo) return !isPrimeNumber(n);
    const sievePrimes = [2, 3, 5, 7].filter((p) => p <= stepUpTo);
    return sievePrimes.some((p) => n > p && n % p === 0);
  };

  return (
    <svg viewBox={`0 0 ${totalW} ${totalH}`} role="img" aria-label={`Számrács 1-től ${max}-ig`} style={{ maxWidth }}>
      {title && (
        <text x={totalW / 2} y={17} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
          {title}
        </text>
      )}
      {Array.from({ length: max }, (_, idx) => {
        const n = idx + 1;
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const x = padX + c * (cw + gap);
        const y = topY + r * (ch + gap);
        const isHi = highlightNumbers.includes(n);

        let fill = '#ffffff';
        let stroke = '#cbd5e1';
        let textColor = SLATE;
        let crossed = false;
        let bold = false;

        if (hideMarks) {
          if (isHi) {
            fill = LILAC;
            stroke = PURPLE;
            textColor = '#4c1d95';
            bold = true;
          }
        } else {
          const prime = isPrimeNumber(n);
          const sievePrimeActive = !stepUpTo ? prime : [2, 3, 5, 7].includes(n) && n <= stepUpTo;
          if (n === 1) {
            fill = SOFT_ROSE;
            stroke = ROSE;
            textColor = '#9f1239';
            crossed = true;
          } else if (stepUpTo) {
            if (sievePrimeActive) {
              fill = LILAC;
              stroke = PURPLE;
              textColor = '#4c1d95';
              bold = true;
            } else if (isCrossedByStep(n)) {
              fill = '#f1f5f9';
              stroke = '#e2e8f0';
              textColor = '#94a3b8';
              crossed = true;
            }
          } else if (prime) {
            fill = LILAC;
            stroke = PURPLE;
            textColor = '#4c1d95';
            bold = true;
          } else {
            fill = '#f8fafc';
            stroke = '#e2e8f0';
            textColor = '#94a3b8';
            crossed = true;
          }
          if (isHi) {
            stroke = ROSE;
          }
        }

        return (
          <g key={n}>
            <rect x={x} y={y} width={cw} height={ch} rx={4} fill={fill} stroke={stroke} strokeWidth={isHi ? 2 : 1.1} />
            <text
              x={x + cw / 2}
              y={y + ch / 2 + (max === 100 ? 4 : 4.5)}
              textAnchor="middle"
              fontSize={max === 100 ? 11 : 12.5}
              fontWeight={bold ? 800 : 600}
              fill={textColor}
            >
              {n}
            </text>
            {crossed && (
              <line
                x1={x + 5}
                y1={y + ch - 4}
                x2={x + cw - 5}
                y2={y + 4}
                stroke={n === 1 ? ROSE : '#cbd5e1'}
                strokeWidth={n === 1 ? 1.5 : 1.3}
              />
            )}
          </g>
        );
      })}
      {!hideMarks && (
        <g transform={`translate(${padX}, ${topY + rows * (ch + gap) + 5})`}>
          <rect x={0} y={0} width={14} height={14} rx={3} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
          <text x={20} y={11} fontSize={11} fontWeight={700} fill="#4c1d95">
            Prímszám
          </text>
          <rect x={100} y={0} width={14} height={14} rx={3} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.2} />
          <line x1={102} y1={12} x2={112} y2={2} stroke={ROSE} strokeWidth={1.3} />
          <text x={120} y={11} fontSize={11} fontWeight={600} fill="#9f1239">
            1 (nem prím)
          </text>
          <rect x={218} y={0} width={14} height={14} rx={3} fill="#f8fafc" stroke="#e2e8f0" strokeWidth={1.2} />
          <line x1={220} y1={12} x2={230} y2={2} stroke="#cbd5e1" strokeWidth={1.3} />
          <text x={238} y={11} fontSize={11} fill={MUTED}>
            Kiszűrt (összetett)
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Prímség gyors eldöntése: próbaosztás √n-ig
// ─────────────────────────────────────────────────────────────

export interface PrimeCheckItem {
  p: number;
  status: 'no' | 'yes' | 'unknown';
  note?: string;
}

export function PrimeCheckSteps({
  targetLabel,
  boundLabel,
  checks,
  verdict = '?',
  verdictTone = 'unknown',
  maxWidth = 440,
}: {
  targetLabel: string;
  boundLabel: string;
  checks: PrimeCheckItem[];
  verdict?: string;
  verdictTone?: 'prime' | 'composite' | 'unknown';
  maxWidth?: number;
}) {
  const bw = 66;
  const gap = 10;
  const count = checks.length;
  const gridW = count * bw + (count - 1) * gap;
  const totalW = Math.max(380, gridW + 40);
  const startX = (totalW - gridW) / 2;

  const vFill = verdictTone === 'prime' ? SOFT_EMERALD : verdictTone === 'composite' ? SOFT_ROSE : '#f1f5f9';
  const vStroke = verdictTone === 'prime' ? EMERALD : verdictTone === 'composite' ? ROSE : '#94a3b8';
  const vText = verdictTone === 'prime' ? '#065f46' : verdictTone === 'composite' ? '#9f1239' : SLATE;

  return (
    <svg viewBox={`0 0 ${totalW} 152`} role="img" aria-label="Prímség eldöntése próbaosztással" style={{ maxWidth }}>
      <rect x={14} y={8} width={120} height={32} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={74} y={29} textAnchor="middle" fontSize={15} fontWeight={800} fill="#4c1d95">
        {targetLabel}
      </text>
      <rect x={146} y={8} width={totalW - 160} height={32} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.3} />
      <text x={146 + (totalW - 160) / 2} y={29} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#312e81">
        {boundLabel}
      </text>

      {checks.map((c, i) => {
        const x = startX + i * (bw + gap);
        const y = 52;
        const fill = c.status === 'yes' ? SOFT_ROSE : c.status === 'no' ? '#f8fafc' : '#ffffff';
        const stroke = c.status === 'yes' ? ROSE : c.status === 'no' ? '#cbd5e1' : PURPLE;
        const mark = c.status === 'yes' ? 'osztja!' : c.status === 'no' ? 'nem osztja' : '?';
        const markColor = c.status === 'yes' ? ROSE : c.status === 'no' ? MUTED : PURPLE;
        return (
          <g key={c.p}>
            <rect x={x} y={y} width={bw} height={50} rx={8} fill={fill} stroke={stroke} strokeWidth={c.status === 'yes' ? 2 : 1.3} />
            <text x={x + bw / 2} y={y + 21} textAnchor="middle" fontSize={15} fontWeight={800} fill={SLATE}>
              : {c.p}
            </text>
            <text x={x + bw / 2} y={y + 39} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={markColor}>
              {c.note ?? mark}
            </text>
          </g>
        );
      })}

      <rect x={44} y={114} width={totalW - 88} height={30} rx={8} fill={vFill} stroke={vStroke} strokeWidth={1.6} />
      <text x={totalW / 2} y={134} textAnchor="middle" fontSize={13} fontWeight={800} fill={vText}>
        {verdict}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Paritási séma prímek összegéhez / különbségéhez
// ─────────────────────────────────────────────────────────────

export function ParityPrimeDiagram({
  left,
  op,
  right,
  result,
  caption,
  maxWidth = 440,
}: {
  left: string;
  op: '+' | '−';
  right: string;
  result: string;
  caption?: string;
  maxWidth?: number;
}) {
  const w = 432;
  const h = caption ? 104 : 80;
  const bw = 114;
  const rw = 116;
  const box = (x: number, txt: string, tone: 'purple' | 'indigo' | 'rose') => {
    const fill = tone === 'purple' ? LILAC : tone === 'indigo' ? SOFT_INDIGO : SOFT_ROSE;
    const stroke = tone === 'purple' ? PURPLE : tone === 'indigo' ? INDIGO : ROSE;
    const color = tone === 'purple' ? '#4c1d95' : tone === 'indigo' ? '#312e81' : '#9f1239';
    return (
      <g>
        <rect x={x} y={14} width={bw} height={46} rx={9} fill={fill} stroke={stroke} strokeWidth={1.8} />
        <text x={x + bw / 2} y={42} textAnchor="middle" fontSize={14} fontWeight={800} fill={color}>
          {txt}
        </text>
      </g>
    );
  };

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Prímek paritási összefüggése" style={{ maxWidth }}>
      {box(14, left, left === '2' ? 'rose' : 'purple')}
      <text x={143} y={43} textAnchor="middle" fontSize={20} fontWeight={800} fill={SLATE}>
        {op}
      </text>
      {box(158, right, right === '2' ? 'rose' : 'indigo')}
      <text x={287} y={43} textAnchor="middle" fontSize={20} fontWeight={800} fill={SLATE}>
        =
      </text>
      <rect x={302} y={14} width={rw} height={46} rx={9} fill="#fff" stroke={SLATE} strokeWidth={1.8} />
      <text x={302 + rw / 2} y={42} textAnchor="middle" fontSize={14} fontWeight={800} fill={SLATE}>
        {result}
      </text>
      {caption && (
        <text x={w / 2} y={88} textAnchor="middle" fontSize={12} fontWeight={600} fill={MUTED}>
          {caption}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Gyors összetett-szűrők: ránézésre kizárható számok
// ─────────────────────────────────────────────────────────────

export function QuickCompositeFilters({
  highlight,
  maxWidth = 450,
}: {
  highlight?: 'even' | 'five' | 'sum3' | 'trap';
  maxWidth?: number;
}) {
  const w = 446;
  const h = 216;
  const cards = [
    {
      key: 'even' as const,
      x: 10,
      y: 34,
      cw: 206,
      ch: 74,
      fill: SOFT_INDIGO,
      stroke: INDIGO,
      titleColor: '#312e81',
      title: '1. Páros végződés (n > 2)',
      rule: 'Utolsó jegy: 0, 2, 4, 6, 8',
      note: 'Biztosan osztható 2-vel (pl. 134)',
    },
    {
      key: 'five' as const,
      x: 230,
      y: 34,
      cw: 206,
      ch: 74,
      fill: SOFT_INDIGO,
      stroke: INDIGO,
      titleColor: '#312e81',
      title: '2. Ötös végződés (n > 5)',
      rule: 'Utolsó jegy: 0 vagy 5',
      note: 'Biztosan osztható 5-tel (pl. 145)',
    },
    {
      key: 'sum3' as const,
      x: 10,
      y: 120,
      cw: 206,
      ch: 74,
      fill: LILAC,
      stroke: PURPLE,
      titleColor: '#4c1d95',
      title: '3. Számjegyösszeg 3-mal',
      rule: 'A jegyek összege osztható 3-mal',
      note: 'Pl. 111 (1+1+1=3), 87 (8+7=15)',
    },
    {
      key: 'trap' as const,
      x: 230,
      y: 120,
      cw: 206,
      ch: 74,
      fill: SOFT_ROSE,
      stroke: ROSE,
      titleColor: '#9f1239',
      title: '4. Végződés: 1, 3, 7, 9 ≠ prím!',
      rule: 'Csak a 2 és 5 van kizárva',
      note: '77 = 7·11, 91 = 7·13, 143 = 11·13',
    },
  ];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Gyors szűrők az összetett számok felismeréséhez" style={{ maxWidth }}>
      <text x={w / 2} y={19} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Mikor biztosan összetett egy 5-nél nagyobb szám?
      </text>
      {cards.map((c) => {
        const isHi = highlight === c.key;
        const dim = highlight && !isHi;
        return (
          <g key={c.key} opacity={dim ? 0.45 : 1}>
            <rect
              x={c.x}
              y={c.y}
              width={c.cw}
              height={c.ch}
              rx={9}
              fill="#ffffff"
              stroke={c.stroke}
              strokeWidth={isHi ? 2.5 : 1.5}
            />
            <rect x={c.x} y={c.y} width={c.cw} height={24} rx={9} fill={c.fill} />
            <rect x={c.x} y={c.y + 14} width={c.cw} height={10} fill={c.fill} />
            <text x={c.x + c.cw / 2} y={c.y + 16} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={c.titleColor}>
              {c.title}
            </text>
            <text x={c.x + c.cw / 2} y={c.y + 43} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
              {c.rule}
            </text>
            <text x={c.x + c.cw / 2} y={c.y + 62} textAnchor="middle" fontSize={10.5} fill={c.key === 'trap' ? '#9f1239' : MUTED} fontWeight={c.key === 'trap' ? 700 : 500}>
              {c.note}
            </text>
          </g>
        );
      })}
      <text x={w / 2} y={208} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
        Ha 2, 3, 5 nem osztja, még mindig ellenőrizni kell a 7, 11, 13… prímeket √n-ig!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Prímek összegének paritási esetei (2 prím / 3 prím)
// ─────────────────────────────────────────────────────────────

export function PrimeSumParityCases({
  highlightCase,
  maxWidth = 450,
}: {
  highlightCase?: 'two-odd' | 'three-even' | 'two-even';
  maxWidth?: number;
}) {
  const w = 446;
  const h = 196;
  const rows = [
    {
      key: 'two-odd' as const,
      y: 32,
      tag: '2 prím = PÁRATLAN',
      expr: '2  +  páratlan prím',
      note: 'Az egyikük biztosan 2!',
      fill: SOFT_ROSE,
      stroke: ROSE,
      text: '#9f1239',
    },
    {
      key: 'three-even' as const,
      y: 84,
      tag: '3 prím = PÁROS',
      expr: '2  +  páratlan  +  páratlan',
      note: 'Különbözőknél biztosan van 2!',
      fill: LILAC,
      stroke: PURPLE,
      text: '#4c1d95',
    },
    {
      key: 'two-even' as const,
      y: 136,
      tag: '2 prím = PÁROS',
      expr: 'páratlan  +  páratlan',
      note: 'Goldbach-keresés n/2-ig (pl. 24 = 5+19)',
      fill: SOFT_EMERALD,
      stroke: EMERALD,
      text: '#065f46',
    },
  ];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Prímszámok összegének paritási esetei" style={{ maxWidth }}>
      <text x={w / 2} y={18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Prímek összegének három klasszikus paritási esete
      </text>
      {rows.map((r) => {
        const isHi = highlightCase === r.key;
        const dim = highlightCase && !isHi;
        return (
          <g key={r.key} opacity={dim ? 0.45 : 1}>
            <rect
              x={10}
              y={r.y}
              width={426}
              height={42}
              rx={8}
              fill="#ffffff"
              stroke={r.stroke}
              strokeWidth={isHi ? 2.4 : 1.4}
            />
            <rect x={16} y={r.y + 6} width={132} height={30} rx={6} fill={r.fill} stroke={r.stroke} strokeWidth={1.1} />
            <text x={82} y={r.y + 25} textAnchor="middle" fontSize={11} fontWeight={800} fill={r.text}>
              {r.tag}
            </text>
            <text x={160} y={r.y + 18} fontSize={11.5} fontWeight={700} fill={SLATE}>
              {r.expr}
            </text>
            <text x={160} y={r.y + 34} fontSize={10.5} fontWeight={600} fill={r.text}>
              {r.note}
            </text>
          </g>
        );
      })}
      <text x={w / 2} y={190} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        Ha a 3 prím nem feltétlenül különböző: 2 + 2 + 2 = 6 is páros összeg!
      </text>
    </svg>
  );
}
