/** 2. Törtek és tizedes törtek – a témakör KÖZÖS ábrakomponensei (minden altéma innen importál: '../figures'). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';

// ─────────────────────────────────────────────────────────────
// Közös segédek: emeletes tört felirat, kapcsos zárójel
// ─────────────────────────────────────────────────────────────

/** Felirat: sima szöveg vagy emeletes tört ({ n, d }), opcionálisan egészrésszel (vegyes szám) és előjellel. */
export type Lbl = string | { n: number | string; d: number | string; whole?: number | string; neg?: boolean };

/** Felirat kirajzolása; `y` a törtvonal (sima szövegnél a szöveg közepe) magassága. */
function Label({ lbl, x, y, size = 13, color = SLATE, anchor = 'middle' }: { lbl: Lbl; x: number; y: number; size?: number; color?: string; anchor?: 'start' | 'middle' | 'end' }) {
  if (typeof lbl === 'string') {
    return (
      <text x={x} y={y + size * 0.36} textAnchor={anchor} fontSize={size} fontWeight={700} fill={color}>
        {lbl}
      </text>
    );
  }
  const fw = Math.max(String(lbl.n).length, String(lbl.d).length) * size * 0.62 + 6;
  const pre = `${lbl.neg ? '−' : ''}${lbl.whole ?? ''}`;
  const preW = pre ? pre.length * size * 0.62 + 2 : 0;
  const total = preW + fw;
  const left = anchor === 'start' ? x : anchor === 'end' ? x - total : x - total / 2;
  const fx = left + preW + fw / 2;
  return (
    <g>
      {pre && (
        <text x={left + preW - 1} y={y + size * 0.36} textAnchor="end" fontSize={size} fontWeight={700} fill={color}>
          {pre}
        </text>
      )}
      <text x={fx} y={y - 3} textAnchor="middle" fontSize={size} fontWeight={700} fill={color}>
        {lbl.n}
      </text>
      <line x1={fx - fw / 2 + 1} x2={fx + fw / 2 - 1} y1={y} y2={y} stroke={color} strokeWidth={1.4} />
      <text x={fx} y={y + size + 1} textAnchor="middle" fontSize={size} fontWeight={700} fill={color}>
        {lbl.d}
      </text>
    </g>
  );
}

/** Vízszintes kapcsos zárójel x1-től x2-ig; dir = 1: lefelé nyílik (a sor alatt), dir = -1: felfelé (a sor felett). */
function hBrace(x1: number, x2: number, y: number, dir: 1 | -1) {
  const h = 10 * dir;
  const m = (x1 + x2) / 2;
  const r = Math.min(6, (x2 - x1) / 4);
  return `M ${x1} ${y} q 0 ${h / 2} ${r} ${h / 2} L ${m - r} ${y + h / 2} q ${r} 0 ${r} ${h / 2} q 0 ${-h / 2} ${r} ${-h / 2} L ${x2 - r} ${y + h / 2} q ${r} 0 ${r} ${-h / 2}`;
}

// ─────────────────────────────────────────────────────────────
// Törtszalag (téglalap-modell), több sor egymás alatt
// ─────────────────────────────────────────────────────────────

/** on: kiválasztott rész (lila), on2: második kiválasztott rész (indigó), used: elhasznált (szürke), rest: kiemelt (rózsaszín), off: üres, ghost: szaggatott. */
export type PartTone = 'on' | 'on2' | 'used' | 'rest' | 'off' | 'ghost';

const PART_TONES: Record<PartTone, { fill: string; stroke: string; text: string; dash?: string }> = {
  on: { fill: '#ddd6fe', stroke: PURPLE, text: '#4c1d95' },
  on2: { fill: '#c7d2fe', stroke: INDIGO, text: '#312e81' },
  used: { fill: '#e2e8f0', stroke: '#94a3b8', text: '#475569' },
  rest: { fill: '#ffe4e6', stroke: ROSE, text: '#9f1239' },
  off: { fill: '#ffffff', stroke: PURPLE, text: MUTED },
  ghost: { fill: '#ffffff', stroke: '#94a3b8', text: MUTED, dash: '5 4' },
};

export interface BarRow {
  /** Bal oldali felirat (pl. { n: 1, d: 2 }). */
  label?: Lbl;
  /** Hány egyenlő részre osztjuk ezt a sort. */
  parts: number;
  /** Az első `filled` rész lila. */
  filled?: number;
  /** Utána `filled2` rész indigó (pl. két tört összeadásánál). */
  filled2?: number;
  /** Részenkénti szín (felülírja a filled/filled2-t). */
  tones?: PartTone[];
  /** Vékony belső osztóvonalak részenként (közös nevező szemléltetése). */
  sub?: number;
  /** Felirat az egyes részekben. */
  texts?: string[];
  /** A sor kezdete és hossza az egész szalag arányában (alapértelmezés: 0 és 1) – a „maradék” sorokhoz. */
  start?: number;
  span?: number;
}

/** Kapcsos zárójel egy sor felett/alatt; `from`–`to`: helyzet a sor részeiben mérve. */
export interface BarBrace {
  row: number;
  from: number;
  to: number;
  text: Lbl;
  side?: 'top' | 'bottom';
}

/** Paraméterezhető törtszalag: soronként egy-egy n részre osztott szalag, színezett részekkel és zárójelekkel. */
export function FractionBars({
  rows,
  braces = [],
  width = 360,
  labelWidth,
  rowHeight = 32,
  maxWidth = 460,
}: {
  rows: BarRow[];
  braces?: BarBrace[];
  width?: number;
  labelWidth?: number;
  rowHeight?: number;
  maxWidth?: number;
}) {
  const H = rowHeight;
  const L = labelWidth ?? (rows.some((r) => r.label) ? 56 : 6);
  let y = 6;
  const rowY: number[] = [];
  rows.forEach((_, i) => {
    const space = (top: boolean) =>
      Math.max(0, ...braces.filter((b) => b.row === i && (b.side === 'top') === top).map((b) => (typeof b.text === 'string' ? 32 : 46)));
    y += space(true);
    rowY.push(y);
    y += H;
    y += space(false);
    y += 12;
  });
  const height = y - 4;
  const total = L + width + 10;
  const xOf = (row: BarRow, k: number) => {
    const s = (row.start ?? 0) * width;
    const w = (row.span ?? 1) * width;
    return L + s + (k * w) / row.parts;
  };
  return (
    <svg viewBox={`0 0 ${total} ${height}`} role="img" aria-label="Törtszalag" style={{ maxWidth: Math.min(maxWidth, total * 1.15) }}>
      {rows.map((row, i) => {
        const tones: PartTone[] =
          row.tones ??
          Array.from({ length: row.parts }, (_, k) =>
            k < (row.filled ?? 0) ? 'on' : k < (row.filled ?? 0) + (row.filled2 ?? 0) ? 'on2' : 'off',
          );
        return (
          <g key={i}>
            {row.label !== undefined && <Label lbl={row.label} x={L - 12} y={rowY[i] + H / 2} anchor="end" size={13} />}
            {tones.map((t, k) => {
              const x1 = xOf(row, k);
              const x2 = xOf(row, k + 1);
              const tone = PART_TONES[t];
              return (
                <g key={k}>
                  <rect x={x1} y={rowY[i]} width={x2 - x1} height={H} fill={tone.fill} stroke={tone.stroke} strokeWidth={1.8} strokeDasharray={tone.dash} />
                  {row.sub &&
                    row.sub > 1 &&
                    Array.from({ length: row.sub - 1 }, (_, s) => {
                      const sx = x1 + ((s + 1) * (x2 - x1)) / row.sub!;
                      return <line key={s} x1={sx} x2={sx} y1={rowY[i] + 3} y2={rowY[i] + H - 3} stroke={tone.stroke} strokeWidth={0.9} strokeDasharray="3 3" />;
                    })}
                  {row.texts?.[k] && (
                    <text x={(x1 + x2) / 2} y={rowY[i] + H / 2 + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={tone.text}>
                      {row.texts[k]}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
      {braces.map((b, i) => {
        const row = rows[b.row];
        const x1 = xOf(row, b.from) + 1;
        const x2 = xOf(row, b.to) - 1;
        const top = b.side === 'top';
        const yb = top ? rowY[b.row] - 4 : rowY[b.row] + H + 4;
        const isFrac = typeof b.text !== 'string';
        const ty = top ? yb - (isFrac ? 27 : 20) : yb + (isFrac ? 27 : 22);
        return (
          <g key={i}>
            <path d={hBrace(x1, x2, yb, top ? -1 : 1)} fill="none" stroke={ROSE} strokeWidth={1.6} />
            <Label lbl={b.text} x={(x1 + x2) / 2} y={ty} size={12.5} color="#9f1239" />
          </g>
        );
      })}
    </svg>
  );
}

/** Rövidítés: n részre osztott szalag, k rész színezve. */
export const bar = (parts: number, filled: number, extra: Partial<BarRow> = {}): BarRow => ({ parts, filled, ...extra });

// ─────────────────────────────────────────────────────────────
// Kör-cikkes tört (pizza)
// ─────────────────────────────────────────────────────────────

export interface Pie {
  parts: number;
  filled: number;
  /** Második színnel jelölt cikkek a lilák után. */
  filled2?: number;
  label?: Lbl;
}

function sectorPath(cx: number, cy: number, r: number, a1: number, a2: number) {
  // szögek: 0 = fent (12 óra), az óramutató járásával megegyezően
  const p = (a: number) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  const [x1, y1] = p(a1);
  const [x2, y2] = p(a2);
  const large = a2 - a1 > Math.PI ? 1 : 0;
  return `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
}

/** Egy vagy több „pizza”: n egyenlő cikkre osztott kör, k cikk színezve, alatta felirat. */
export function FractionPies({ pies, r = 46, maxWidth }: { pies: Pie[]; r?: number; maxWidth?: number }) {
  const G = 26;
  const hasLabel = pies.some((p) => p.label !== undefined);
  const width = pies.length * (2 * r) + (pies.length - 1) * G + 12;
  const height = 2 * r + 12 + (hasLabel ? 44 : 0);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Kör alakú törtmodell" style={{ maxWidth: maxWidth ?? Math.min(460, width * 1.25) }}>
      {pies.map((p, i) => {
        const cx = 6 + r + i * (2 * r + G);
        const cy = 6 + r;
        const step = (2 * Math.PI) / p.parts;
        return (
          <g key={i}>
            {Array.from({ length: p.parts }, (_, k) => {
              const tone = k < p.filled ? PART_TONES.on : k < p.filled + (p.filled2 ?? 0) ? PART_TONES.on2 : PART_TONES.off;
              return p.parts === 1 ? (
                <circle key={k} cx={cx} cy={cy} r={r} fill={tone.fill} stroke={PURPLE} strokeWidth={1.8} />
              ) : (
                <path key={k} d={sectorPath(cx, cy, r, k * step, (k + 1) * step)} fill={tone.fill} stroke={PURPLE} strokeWidth={1.6} strokeLinejoin="round" />
              );
            })}
            {p.label !== undefined && <Label lbl={p.label} x={cx} y={2 * r + 12 + 18} size={14} />}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Számegyenes törtekkel / tizedes törtekkel
// ─────────────────────────────────────────────────────────────

export interface LineMark {
  value: number;
  label: Lbl;
  /** A felirat a vonal alá kerüljön (alapértelmezés: fölé). */
  below?: boolean;
  /** Kiemelt (rózsaszín) pont. */
  highlight?: boolean;
}

/**
 * Számegyenes `from`-tól `to`-ig, egységenként `ticks` beosztással.
 * Az egész számok a vonal alatt, a megjelölt pontok felirata (alapból) fölötte.
 */
export function FractionNumberLine({
  from = 0,
  to = 1,
  ticks = 4,
  marks = [],
  width = 420,
  intLabels = true,
}: {
  from?: number;
  to?: number;
  ticks?: number;
  marks?: LineMark[];
  width?: number;
  intLabels?: boolean;
}) {
  const PAD = 26;
  const yL = marks.some((m) => !m.below) ? 50 : 14;
  const bottom = marks.some((m) => m.below) ? 62 : 30;
  const height = yL + bottom;
  const X = (v: number) => PAD + ((v - from) / (to - from)) * (width - 2 * PAD);
  const n = Math.round((to - from) * ticks);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Számegyenes" style={{ maxWidth: Math.min(480, width * 1.1) }}>
      <line x1={PAD - 14} x2={width - PAD + 14} y1={yL} y2={yL} stroke={SLATE} strokeWidth={1.8} />
      <path d={`M ${width - PAD + 14} ${yL} l -8 -4.5 v 9 z`} fill={SLATE} />
      {Array.from({ length: n + 1 }, (_, k) => {
        const v = from + k / ticks;
        const isInt = Math.abs(v - Math.round(v)) < 1e-9;
        const iv = Math.round(v);
        return (
          <g key={k}>
            <line x1={X(v)} x2={X(v)} y1={yL - (isInt ? 8 : 5)} y2={yL + (isInt ? 8 : 5)} stroke={isInt ? SLATE : MUTED} strokeWidth={isInt ? 1.8 : 1.1} />
            {isInt && intLabels && (
              <text x={X(v)} y={yL + 24} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
                {iv < 0 ? `−${Math.abs(iv)}` : iv}
              </text>
            )}
          </g>
        );
      })}
      {marks.map((m, i) => {
        const c = m.highlight ? ROSE : PURPLE;
        const frac = typeof m.label !== 'string';
        const ly = m.below ? yL + (frac ? 42 : 40) : yL - (frac ? 26 : 18);
        return (
          <g key={i}>
            <circle cx={X(m.value)} cy={yL} r={4.6} fill={c} />
            <Label lbl={m.label} x={X(m.value)} y={ly} size={12.5} color={m.highlight ? '#9f1239' : '#4c1d95'} />
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Helyiérték-táblázat tizedes törtekhez
// ─────────────────────────────────────────────────────────────

const INT_COLS = ['ezresek', 'százasok', 'tízesek', 'egyesek'];
const DEC_COLS = ['tizedek', 'századok', 'ezredek', 'tízezredek'];

/**
 * Helyiérték-táblázat: a számokat (pl. "23,407") a tizedesvesszőnél igazítja.
 * `intCols`: hány egész helyiérték-oszlop, `decCols`: hány tizedes oszlop.
 */
export function DecimalPlaceTable({ numbers, intCols = 2, decCols = 3 }: { numbers: string[]; intCols?: number; decCols?: number }) {
  const heads = [...INT_COLS.slice(4 - intCols), ...DEC_COLS.slice(0, decCols)];
  const CW = 66;
  const HH = 30;
  const RH = 36;
  const width = heads.length * CW + 8;
  const height = HH + numbers.length * RH + 8;
  const commaX = 4 + intCols * CW;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Helyiérték-táblázat" style={{ maxWidth: Math.min(460, width * 1.15) }}>
      {heads.map((h, j) => {
        const isDec = j >= intCols;
        return (
          <g key={h}>
            <rect x={4 + j * CW} y={4} width={CW} height={HH} fill={isDec ? '#ede9fe' : '#e0e7ff'} stroke="#c4b5fd" />
            <text x={4 + j * CW + CW / 2} y={4 + HH / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={isDec ? '#5b21b6' : '#3730a3'}>
              {h}
            </text>
          </g>
        );
      })}
      {numbers.map((num, i) => {
        const [ip, dp = ''] = num.split(',');
        const cells: string[] = [...Array(intCols).fill(''), ...Array(decCols).fill('')];
        const ipd = ip.replace(/\s/g, '');
        for (let k = 0; k < ipd.length; k++) cells[intCols - ipd.length + k] = ipd[k];
        for (let k = 0; k < dp.length && k < decCols; k++) cells[intCols + k] = dp[k];
        const y = 4 + HH + i * RH;
        return (
          <g key={i}>
            {cells.map((c, j) => (
              <g key={j}>
                <rect x={4 + j * CW} y={y} width={CW} height={RH} fill="#ffffff" stroke="#cbd5e1" />
                <text x={4 + j * CW + CW / 2} y={y + RH / 2 + 6} textAnchor="middle" fontSize={17} fontWeight={800} fill={c === '?' ? ROSE : SLATE}>
                  {c}
                </text>
              </g>
            ))}
            {dp !== '' && <circle cx={commaX} cy={y + RH - 8} r={3.6} fill={ROSE} />}
          </g>
        );
      })}
      <line x1={commaX} x2={commaX} y1={4} y2={height - 4} stroke={ROSE} strokeWidth={2.2} />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Téglalap-modell a törtek szorzásához
// ─────────────────────────────────────────────────────────────

/**
 * Négyzet `rows` × `cols` mezővel. Az első `shadeCols` oszlop (függőleges sáv) és
 * az első `shadeRows` sor (vízszintes sáv) színezve; a közös rész sötétebb.
 */
export function AreaModel({
  rows,
  cols,
  shadeRows,
  shadeCols,
  colLabel,
  rowLabel,
}: {
  rows: number;
  cols: number;
  shadeRows: number;
  shadeCols: number;
  colLabel?: Lbl;
  rowLabel?: Lbl;
}) {
  const S = 180;
  const L = rowLabel !== undefined ? 58 : 8;
  const T = colLabel !== undefined ? 52 : 8;
  const cw = S / cols;
  const rh = S / rows;
  const width = L + S + 12;
  const height = T + S + 10;
  const yr = T + shadeRows * rh;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Téglalap-modell" style={{ maxWidth: Math.min(320, width * 1.25) }}>
      {Array.from({ length: rows }, (_, i) =>
        Array.from({ length: cols }, (_, j) => {
          const inC = j < shadeCols;
          const inR = i < shadeRows;
          const fill = inC && inR ? '#a78bfa' : inC ? '#ede9fe' : inR ? '#e0e7ff' : '#ffffff';
          return <rect key={`${i}-${j}`} x={L + j * cw} y={T + i * rh} width={cw} height={rh} fill={fill} stroke="#94a3b8" strokeWidth={1} />;
        }),
      )}
      <rect x={L} y={T} width={S} height={S} fill="none" stroke={SLATE} strokeWidth={2} />
      {colLabel !== undefined && (
        <g>
          <path d={hBrace(L + 1, L + shadeCols * cw - 1, T - 4, -1)} fill="none" stroke={PURPLE} strokeWidth={1.6} />
          <Label lbl={colLabel} x={L + (shadeCols * cw) / 2} y={T - 31} size={12.5} color="#5b21b6" />
        </g>
      )}
      {rowLabel !== undefined && (
        <g>
          <path
            d={`M ${L - 4} ${T + 1} q -5 0 -5 6 L ${L - 9} ${(T + yr) / 2 - 6} q 0 6 -5 6 q 5 0 5 6 L ${L - 9} ${yr - 7} q 0 6 5 6`}
            fill="none"
            stroke={INDIGO}
            strokeWidth={1.6}
          />
          <Label lbl={rowLabel} x={L - 18} y={(T + yr) / 2} size={12.5} color="#3730a3" anchor="end" />
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Csokoládétábla
// ─────────────────────────────────────────────────────────────

/** Csokoládétábla `rows` × `cols` kockával; az első `eaten` kocka (soronként balról) már elfogyott (szaggatott). */
export function ChocolateBar({ rows, cols, eaten = 0 }: { rows: number; cols: number; eaten?: number }) {
  const C = 40;
  const G = 4;
  const width = cols * (C + G) + 12;
  const height = rows * (C + G) + 12;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Csokoládétábla" style={{ maxWidth: Math.min(300, width * 1.3) }}>
      <rect x={2} y={2} width={width - 4} height={height - 4} rx={6} fill="#fef3c7" stroke="#b45309" strokeWidth={1.5} />
      {Array.from({ length: rows * cols }, (_, k) => {
        const i = Math.floor(k / cols);
        const j = k % cols;
        const gone = k < eaten;
        return (
          <rect
            key={k}
            x={8 + j * (C + G)}
            y={8 + i * (C + G)}
            width={C}
            height={C}
            rx={4}
            fill={gone ? '#ffffff' : '#92400e'}
            stroke={gone ? '#b45309' : '#78350f'}
            strokeWidth={1.5}
            strokeDasharray={gone ? '4 3' : undefined}
          />
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Óra: negyed, fél, háromnegyed óra
// ─────────────────────────────────────────────────────────────

/** Óralapok; mindegyiken a 12-től indulva `quarters` negyed van színezve (ennyi negyedórát ment előre a nagymutató). */
export function ClockQuarters({ items }: { items: { quarters: 1 | 2 | 3; label: string }[] }) {
  const R = 44;
  const CELL = Math.max(2 * R + 24, ...items.map((it) => it.label.length * 7.6 + 8));
  const width = items.length * CELL + 8;
  const height = 2 * R + 46;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Óralapok" style={{ maxWidth: Math.min(440, width * 1.2) }}>
      {items.map((it, i) => {
        const cx = 4 + CELL / 2 + i * CELL;
        const cy = 8 + R;
        const a2 = (it.quarters * Math.PI) / 2;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={R} fill="#ffffff" stroke={SLATE} strokeWidth={2} />
            <path d={sectorPath(cx, cy, R - 1, 0, a2)} fill="#ddd6fe" stroke={PURPLE} strokeWidth={1.2} />
            {Array.from({ length: 12 }, (_, h) => {
              const a = (h * Math.PI) / 6;
              const r1 = h % 3 === 0 ? R - 8 : R - 5;
              return (
                <line
                  key={h}
                  x1={cx + r1 * Math.sin(a)}
                  y1={cy - r1 * Math.cos(a)}
                  x2={cx + R * Math.sin(a)}
                  y2={cy - R * Math.cos(a)}
                  stroke={SLATE}
                  strokeWidth={h % 3 === 0 ? 2 : 1}
                />
              );
            })}
            {(
              [
                ['12', 0],
                ['3', 1],
                ['6', 2],
                ['9', 3],
              ] as const
            ).map(([t, q]) => {
              const a = (q * Math.PI) / 2;
              return (
                <text key={t} x={cx + (R - 17) * Math.sin(a)} y={cy - (R - 17) * Math.cos(a) + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
                  {t}
                </text>
              );
            })}
            <line x1={cx} y1={cy} x2={cx + (R - 30) * Math.sin(a2)} y2={cy - (R - 30) * Math.cos(a2)} stroke={ROSE} strokeWidth={2.6} strokeLinecap="round" />
            <circle cx={cx} cy={cy} r={3.2} fill={SLATE} />
            <text x={cx} y={2 * R + 36} textAnchor="middle" fontSize={13} fontWeight={700} fill="#4c1d95">
              {it.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
