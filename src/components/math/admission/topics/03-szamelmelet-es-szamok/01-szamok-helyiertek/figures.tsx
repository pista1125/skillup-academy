/** 3.1 Számok és helyi érték – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_ROSE = '#ffe4e6';
const SOFT_EMERALD = '#d1fae5';

// ─────────────────────────────────────────────────────────────
// Helyiérték-táblázat (egész számokhoz és tizedes törtekhez is)
// ─────────────────────────────────────────────────────────────

/**
 * Helyiérték-táblázat adott oszlopfejlécekkel és számjegyekkel.
 * A vesszőt (`','`) keskeny elválasztóként rajzolja.
 * `highlight`: opcionálisan kiemelt oszlopindex (pl. vizsgált jegy).
 * `values`: opcionális alsó sor (pl. valódi értékek: "7000", "300" vagy helyi értékek: "1000", "100").
 * `footer`: opcionális összegző sor a táblázat alatt.
 */
export function PlaceValueTable({
  headers,
  digits,
  highlight,
  values,
  footer,
  maxWidth = 440,
}: {
  headers: string[];
  digits: string[];
  highlight?: number;
  values?: string[];
  footer?: string;
  maxWidth?: number;
}) {
  const pad = 16;
  const cw = 48;
  const commaW = 18;
  const xs: number[] = [];
  const ws: number[] = [];
  let cur = pad;
  for (let i = 0; i < digits.length; i++) {
    const w = digits[i] === ',' ? commaW : cw;
    xs.push(cur);
    ws.push(w);
    cur += w;
  }
  const totalW = cur + pad;
  const hasValues = Boolean(values && values.length > 0);
  const topY = 14;
  const headH = 26;
  const digitH = 42;
  const valH = hasValues ? 24 : 0;
  const footH = footer ? 28 : 0;
  const totalH = topY + headH + digitH + valH + footH + 10;

  return (
    <svg viewBox={`0 0 ${totalW} ${totalH}`} role="img" aria-label="Helyiérték-táblázat" style={{ maxWidth }}>
      {digits.map((d, i) => {
        const x = xs[i];
        const w = ws[i];
        const isComma = d === ',';
        const isHi = highlight === i;
        if (isComma) {
          return (
            <text key={i} x={x + w / 2} y={topY + headH + 30} textAnchor="middle" fontSize={22} fontWeight={700} fill={ROSE}>
              ,
            </text>
          );
        }
        return (
          <g key={i}>
            <rect
              x={x + 2}
              y={topY}
              width={w - 4}
              height={headH}
              rx={5}
              fill={isHi ? LILAC : '#f1f5f9'}
              stroke={isHi ? PURPLE : '#cbd5e1'}
              strokeWidth={1.2}
            />
            <text x={x + w / 2} y={topY + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={isHi ? '#4c1d95' : SLATE}>
              {headers[i] ?? ''}
            </text>
            <rect
              x={x + 2}
              y={topY + headH + 4}
              width={w - 4}
              height={digitH - 4}
              rx={6}
              fill={isHi ? SOFT_ROSE : '#fff'}
              stroke={isHi ? ROSE : '#cbd5e1'}
              strokeWidth={isHi ? 2 : 1.3}
            />
            <text x={x + w / 2} y={topY + headH + 29} textAnchor="middle" fontSize={19} fontWeight={700} fill={isHi ? '#9f1239' : SLATE}>
              {d}
            </text>
            {hasValues && values?.[i] && (
              <text x={x + w / 2} y={topY + headH + digitH + 17} textAnchor="middle" fontSize={11} fontWeight={isHi ? 700 : 500} fill={isHi ? ROSE : MUTED}>
                {values[i]}
              </text>
            )}
          </g>
        );
      })}
      {footer && (
        <text x={totalW / 2} y={topY + headH + digitH + valH + 20} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={INDIGO}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Alaki érték, helyi érték, valódi érték – hármas kártya
// ─────────────────────────────────────────────────────────────

export function DigitValueBreakdown({
  numberLabel,
  digit,
  placeName,
  placeValue,
  trueValue,
  maxWidth = 430,
}: {
  numberLabel: string;
  digit: string;
  placeName: string;
  placeValue: string;
  trueValue: string;
  maxWidth?: number;
}) {
  const W = 420;
  const H = 132;
  const cards = [
    { title: 'Alaki érték', sub: 'maga a számjegy', val: digit, bg: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
    { title: 'Helyi érték', sub: placeName, val: placeValue, bg: LILAC, stroke: PURPLE, text: '#4c1d95' },
    { title: 'Valódi érték', sub: `${digit} · ${placeValue}`, val: trueValue, bg: SOFT_ROSE, stroke: ROSE, text: '#9f1239' },
  ];
  const cw = 122;
  const gap = 12;
  const x0 = (W - (3 * cw + 2 * gap)) / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Alaki, helyi és valódi érték" style={{ maxWidth }}>
      <text x={W / 2} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        A(z) {numberLabel} számban a kiemelt {digit}-es jegy:
      </text>
      {cards.map((c, i) => {
        const x = x0 + i * (cw + gap);
        return (
          <g key={c.title}>
            <rect x={x} y={32} width={cw} height={88} rx={9} fill={c.bg} stroke={c.stroke} strokeWidth={1.6} />
            <text x={x + cw / 2} y={51} textAnchor="middle" fontSize={12} fontWeight={700} fill={c.text}>
              {c.title}
            </text>
            <text x={x + cw / 2} y={82} textAnchor="middle" fontSize={20} fontWeight={700} fill={c.text}>
              {c.val}
            </text>
            <text x={x + cw / 2} y={107} textAnchor="middle" fontSize={10.5} fill={MUTED}>
              {c.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Számszomszédok számegyenesen
// ─────────────────────────────────────────────────────────────

export function NeighborLine({
  left,
  center,
  right,
  leftStep,
  rightStep,
  subtitle,
  maxWidth = 420,
}: {
  left: string;
  center: string;
  right: string;
  leftStep?: string;
  rightStep?: string;
  subtitle?: string;
  maxWidth?: number;
}) {
  const W = 400;
  const H = subtitle ? 112 : 96;
  const y = 54;
  const xl = 64;
  const xc = 200;
  const xr = 336;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Számszomszédok számegyenesen" style={{ maxWidth }}>
      <line x1={26} x2={W - 26} y1={y} y2={y} stroke={SLATE} strokeWidth={2} />
      <path d={`M ${W - 20} ${y} l -8 -4.5 l 0 9 z`} fill={SLATE} />

      {/* Ívek a szomszédokhoz */}
      <path d={`M ${xc - 6} ${y - 8} Q ${(xl + xc) / 2} ${y - 34} ${xl + 6} ${y - 8}`} fill="none" stroke={INDIGO} strokeWidth={1.7} />
      <path d={`M ${xc + 6} ${y - 8} Q ${(xc + xr) / 2} ${y - 34} ${xr - 6} ${y - 8}`} fill="none" stroke={PURPLE} strokeWidth={1.7} />

      {leftStep && (
        <text x={(xl + xc) / 2} y={y - 26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
          {leftStep}
        </text>
      )}
      {rightStep && (
        <text x={(xc + xr) / 2} y={y - 26} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
          {rightStep}
        </text>
      )}

      {[
        { x: xl, label: left, color: INDIGO, bg: SOFT_INDIGO },
        { x: xc, label: center, color: ROSE, bg: SOFT_ROSE },
        { x: xr, label: right, color: PURPLE, bg: LILAC },
      ].map((p) => {
        const bw = Math.max(48, p.label.length * 8.6 + 14);
        return (
          <g key={p.label + p.x}>
            <circle cx={p.x} cy={y} r={5.5} fill={p.color} stroke="#fff" strokeWidth={1.6} />
            <rect x={p.x - bw / 2} y={y + 12} width={bw} height={24} rx={6} fill={p.bg} stroke={p.color} strokeWidth={1.4} />
            <text x={p.x} y={y + 29} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
              {p.label}
            </text>
          </g>
        );
      })}

      {subtitle && (
        <text x={W / 2} y={H - 6} textAnchor="middle" fontSize={11.5} fill={MUTED}>
          {subtitle}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Számkártyák (számképzéshez)
// ─────────────────────────────────────────────────────────────

export function DigitCards({
  digits,
  caption,
  highlightIndices = [],
  maxWidth = 340,
}: {
  digits: string[];
  caption?: string;
  highlightIndices?: number[];
  maxWidth?: number;
}) {
  const cw = 44;
  const ch = 52;
  const gap = 12;
  const pad = 16;
  const W = pad * 2 + digits.length * cw + (digits.length - 1) * gap;
  const H = caption ? ch + 40 : ch + 20;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Számkártyák" style={{ maxWidth }}>
      {digits.map((d, i) => {
        const x = pad + i * (cw + gap);
        const hi = highlightIndices.includes(i);
        return (
          <g key={`${d}-${i}`}>
            <rect x={x} y={10} width={cw} height={ch} rx={8} fill={hi ? SOFT_ROSE : LILAC} stroke={hi ? ROSE : PURPLE} strokeWidth={2} />
            <text x={x + cw / 2} y={44} textAnchor="middle" fontSize={23} fontWeight={700} fill={hi ? '#9f1239' : '#4c1d95'}>
              {d}
            </text>
          </g>
        );
      })}
      {caption && (
        <text x={W / 2} y={ch + 31} textAnchor="middle" fontSize={12} fill={MUTED}>
          {caption}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Helyiérték-rekeszek (számjegyes feltételek és megszámolás)
// ─────────────────────────────────────────────────────────────

export function DigitSlots({
  slots,
  footer,
  maxWidth = 420,
}: {
  slots: { header: string; value: string; note?: string; accent?: 'purple' | 'indigo' | 'rose' }[];
  footer?: string;
  maxWidth?: number;
}) {
  const sw = 88;
  const gap = 12;
  const pad = 16;
  const W = pad * 2 + slots.length * sw + (slots.length - 1) * gap;
  const H = footer ? 114 : 92;

  const palette = {
    purple: { bg: LILAC, stroke: PURPLE, text: '#4c1d95' },
    indigo: { bg: SOFT_INDIGO, stroke: INDIGO, text: '#312e81' },
    rose: { bg: SOFT_ROSE, stroke: ROSE, text: '#9f1239' },
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Számjegy-rekeszek" style={{ maxWidth }}>
      {slots.map((s, i) => {
        const x = pad + i * (sw + gap);
        const p = palette[s.accent ?? 'indigo'];
        return (
          <g key={`${s.header}-${i}`}>
            <text x={x + sw / 2} y={16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={MUTED}>
              {s.header}
            </text>
            <rect x={x} y={24} width={sw} height={42} rx={8} fill={p.bg} stroke={p.stroke} strokeWidth={1.8} />
            <text x={x + sw / 2} y={51} textAnchor="middle" fontSize={17} fontWeight={700} fill={p.text}>
              {s.value}
            </text>
            {s.note && (
              <text x={x + sw / 2} y={82} textAnchor="middle" fontSize={10.5} fill={SLATE}>
                {s.note}
              </text>
            )}
          </g>
        );
      })}
      {footer && (
        <text x={W / 2} y={105} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Tizedesvessző eltolása (10-zel, 100-zal szorzás / osztás)
// ─────────────────────────────────────────────────────────────

export function DecimalShift({
  before,
  op,
  after,
  note,
  maxWidth = 400,
}: {
  before: string;
  op: string;
  after: string;
  note?: string;
  maxWidth?: number;
}) {
  const W = 380;
  const H = note ? 92 : 72;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Helyiérték eltolódása" style={{ maxWidth }}>
      <rect x={16} y={14} width={126} height={42} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.6} />
      <text x={79} y={41} textAnchor="middle" fontSize={18} fontWeight={700} fill="#312e81">
        {before}
      </text>

      <line x1={150} x2={224} y1={35} y2={35} stroke={PURPLE} strokeWidth={2.2} />
      <path d="M 232 35 l -9 -5.5 l 0 11 z" fill={PURPLE} />
      <text x={188} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
        {op}
      </text>

      <rect x={238} y={14} width={126} height={42} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={301} y={41} textAnchor="middle" fontSize={18} fontWeight={700} fill="#4c1d95">
        {after}
      </text>

      {note && (
        <text x={W / 2} y={80} textAnchor="middle" fontSize={11.5} fill={MUTED}>
          {note}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Hármas tagolás nagy számoknál (milliárdok | milliók | ezresek | egyesek)
// ─────────────────────────────────────────────────────────────

export interface PlaceGroupItem {
  name: string;
  digits: string;
  sublabels?: string[];
  accent?: 'purple' | 'indigo' | 'rose' | 'emerald';
}

const DEFAULT_GROUPS: PlaceGroupItem[] = [
  { name: 'milliók', digits: '040', sublabels: ['szM', 'tM', 'M'], accent: 'purple' },
  { name: 'ezresek', digits: '305', sublabels: ['szE', 'tE', 'E'], accent: 'indigo' },
  { name: 'egyesek', digits: '070', sublabels: ['sz', 't', 'e'], accent: 'emerald' },
];

export function PlaceValueGrouping({
  groups = DEFAULT_GROUPS,
  footer = '40 305 070 = negyvenmillió-háromszázötezer-hetven',
  maxWidth = 450,
}: {
  groups?: PlaceGroupItem[];
  footer?: string;
  maxWidth?: number;
}) {
  const palette = {
    purple: { bg: LILAC, stroke: PURPLE, text: '#4c1d95', head: '#6d28d9' },
    indigo: { bg: SOFT_INDIGO, stroke: INDIGO, text: '#312e81', head: '#4338ca' },
    rose: { bg: SOFT_ROSE, stroke: ROSE, text: '#9f1239', head: '#be123c' },
    emerald: { bg: SOFT_EMERALD, stroke: EMERALD, text: '#065f46', head: '#047857' },
  };

  const pad = 14;
  const groupGap = 14;
  const cellW = 30;
  const cellGap = 3;
  const groupW = 3 * cellW + 2 * cellGap + 12;
  const W = pad * 2 + groups.length * groupW + (groups.length - 1) * groupGap;
  const H = footer ? 124 : 102;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Nagy számok hármas tagolása" style={{ maxWidth }}>
      {groups.map((g, gi) => {
        const gx = pad + gi * (groupW + groupGap);
        const p = palette[g.accent ?? 'indigo'];
        const chars = g.digits.padStart(3, ' ').slice(-3).split('');
        const subs = g.sublabels ?? ['sz', 't', 'e'];
        return (
          <g key={`${g.name}-${gi}`}>
            <rect x={gx} y={8} width={groupW} height={84} rx={9} fill={p.bg} stroke={p.stroke} strokeWidth={1.6} />
            <text x={gx + groupW / 2} y={24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={p.head}>
              {g.name}
            </text>
            {chars.map((ch, ci) => {
              const cx = gx + 6 + ci * (cellW + cellGap);
              const isLeadingBlank = ch === ' ';
              const isZero = ch === '0';
              return (
                <g key={ci}>
                  <text x={cx + cellW / 2} y={39} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={MUTED}>
                    {subs[ci] ?? ''}
                  </text>
                  <rect
                    x={cx}
                    y={44}
                    width={cellW}
                    height={36}
                    rx={6}
                    fill={isLeadingBlank ? 'transparent' : '#fff'}
                    stroke={isLeadingBlank ? 'none' : isZero ? ROSE : p.stroke}
                    strokeWidth={isZero ? 1.7 : 1.2}
                    strokeDasharray={isZero ? '3 2' : undefined}
                  />
                  {!isLeadingBlank && (
                    <text x={cx + cellW / 2} y={69} textAnchor="middle" fontSize={18} fontWeight={700} fill={isZero ? ROSE : p.text}>
                      {ch}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
      {footer && (
        <text x={W / 2} y={112} textAnchor="middle" fontSize={11.8} fontWeight={600} fill={SLATE}>
          {footer}
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Római számok táblázata (7 alapjel + 6 kivonásos pár)
// ─────────────────────────────────────────────────────────────

export function RomanNumeralsChart({ maxWidth = 450 }: { maxWidth?: number }) {
  const basics = [
    { r: 'I', v: '1' },
    { r: 'V', v: '5' },
    { r: 'X', v: '10' },
    { r: 'L', v: '50' },
    { r: 'C', v: '100' },
    { r: 'D', v: '500' },
    { r: 'M', v: '1000' },
  ];
  const subs = [
    { r: 'IV', v: '4' },
    { r: 'IX', v: '9' },
    { r: 'XL', v: '40' },
    { r: 'XC', v: '90' },
    { r: 'CD', v: '400' },
    { r: 'CM', v: '900' },
  ];
  const W = 440;
  const H = 166;
  const bw = 52;
  const bgap = 8;
  const bx0 = (W - (7 * bw + 6 * bgap)) / 2;
  const sw = 62;
  const sgap = 8;
  const sx0 = (W - (6 * sw + 5 * sgap)) / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Római számjelek és kivonásos párok" style={{ maxWidth }}>
      <text x={W / 2} y={17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        A 7 római alapjel
      </text>
      {basics.map((b, i) => {
        const x = bx0 + i * (bw + bgap);
        return (
          <g key={b.r}>
            <rect x={x} y={24} width={bw} height={52} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.5} />
            <text x={x + bw / 2} y={48} textAnchor="middle" fontSize={18} fontWeight={700} fill="#312e81">
              {b.r}
            </text>
            <text x={x + bw / 2} y={67} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
              {b.v}
            </text>
          </g>
        );
      })}

      <text x={W / 2} y={97} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        A 6 megengedett kivonásos pár (kisebb balra = kivonjuk)
      </text>
      {subs.map((s, i) => {
        const x = sx0 + i * (sw + sgap);
        return (
          <g key={s.r}>
            <rect x={x} y={105} width={sw} height={48} rx={8} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.5} />
            <text x={x + sw / 2} y={127} textAnchor="middle" fontSize={15} fontWeight={700} fill="#9f1239">
              {s.r}
            </text>
            <text x={x + sw / 2} y={145} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>
              {s.v}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Nyílmentes geometriai számegyenes pontok és osztásközök jelöléséhez
// ─────────────────────────────────────────────────────────────

export interface NumberLineMark {
  value: number;
  label: string;
  highlight?: boolean;
  above?: boolean;
}

export function NumberLinePlot({
  from,
  to,
  step,
  majorStep,
  marks = [],
  labels = [],
  subtitle,
  width = 430,
  maxWidth = 450,
}: {
  from: number;
  to: number;
  step: number;
  majorStep?: number;
  marks?: NumberLineMark[];
  labels?: { value: number; label: string }[];
  subtitle?: string;
  width?: number;
  maxWidth?: number;
}) {
  const pad = 34;
  const W = width - 2 * pad;
  const hasAbove = marks.some((m) => m.above !== false);
  const y = hasAbove ? 52 : 28;
  const H = y + (subtitle ? 58 : 38);
  const x = (v: number) => pad + ((v - from) / (to - from)) * W;
  const n = Math.round((to - from) / step);
  const isMajor = (v: number) => {
    if (majorStep === undefined) return false;
    const ratio = (v - from) / majorStep;
    return Math.abs(ratio - Math.round(ratio)) < 1e-6;
  };

  return (
    <svg viewBox={`0 0 ${width} ${H}`} role="img" aria-label="Számegyenes beosztásokkal és jelölt pontokkal" style={{ maxWidth }}>
      <line x1={pad - 14} x2={pad + W + 14} y1={y} y2={y} stroke={SLATE} strokeWidth={2} />
      {Array.from({ length: n + 1 }, (_, i) => {
        const v = from + i * step;
        const major = i === 0 || i === n || isMajor(v) || labels.some((l) => Math.abs(l.value - v) < step / 100);
        return (
          <line
            key={i}
            x1={x(v)}
            x2={x(v)}
            y1={y - (major ? 9 : 4.5)}
            y2={y + (major ? 9 : 4.5)}
            stroke={SLATE}
            strokeWidth={major ? 2 : 1.2}
          />
        );
      })}
      {labels.map((l, i) => (
        <text key={i} x={x(l.value)} y={y + 24} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
          {l.label}
        </text>
      ))}
      {marks.map((m, i) => {
        const mx = x(m.value);
        const color = m.highlight ? ROSE : PURPLE;
        const bg = m.highlight ? SOFT_ROSE : LILAC;
        const above = m.above !== false;
        const bw = Math.max(30, m.label.length * 7.8 + 12);
        const boxY = above ? y - 38 : y + 14;
        return (
          <g key={`${m.label}-${i}`}>
            <circle cx={mx} cy={y} r={5.5} fill={color} stroke="#fff" strokeWidth={1.6} />
            <rect x={mx - bw / 2} y={boxY} width={bw} height={22} rx={6} fill={bg} stroke={color} strokeWidth={1.4} />
            <text x={mx} y={boxY + 15} textAnchor="middle" fontSize={12} fontWeight={700} fill={m.highlight ? '#9f1239' : '#4c1d95'}>
              {m.label}
            </text>
          </g>
        );
      })}
      {subtitle && (
        <text x={width / 2} y={H - 8} textAnchor="middle" fontSize={11.5} fill={MUTED}>
          {subtitle}
        </text>
      )}
    </svg>
  );
}
