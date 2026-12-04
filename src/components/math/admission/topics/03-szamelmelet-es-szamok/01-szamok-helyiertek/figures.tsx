/** 3.1 Számok és helyi érték – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const LILAC = '#ede9fe';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_ROSE = '#ffe4e6';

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
