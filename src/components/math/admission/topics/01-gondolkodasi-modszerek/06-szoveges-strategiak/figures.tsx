/** 1.6 Szöveges feladatok stratégiái – altéma-specifikus ábrák. */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';

// ─────────────────────────────────────────────────────────────
// Szalagmodell (szakaszos ábra)
// ─────────────────────────────────────────────────────────────

/** Egy szakasz a szalagon. `w`: szélesség egységekben. */
export interface TapeSeg {
  w: number;
  text?: string;
  /** unit: egység (lila), extra: többlet (indigó), used: elköltött/elvitt (szürke), rest: kiemelt (rózsaszín), ghost: szaggatott. */
  tone?: 'unit' | 'extra' | 'used' | 'rest' | 'ghost';
}

export interface TapeRow {
  label: string;
  segs: TapeSeg[];
}

/** Kapcsos zárójel egy sor felett/alatt; `from`–`to`: helyzet egységekben a sor elejétől. */
export interface TapeBrace {
  row: number;
  from: number;
  to: number;
  text: string;
  side?: 'top' | 'bottom';
}

const TONES: Record<NonNullable<TapeSeg['tone']>, { fill: string; stroke: string; text: string; dash?: string }> = {
  unit: { fill: '#ede9fe', stroke: PURPLE, text: '#4c1d95' },
  extra: { fill: '#e0e7ff', stroke: INDIGO, text: '#312e81' },
  used: { fill: '#e2e8f0', stroke: '#94a3b8', text: '#475569' },
  rest: { fill: '#ffe4e6', stroke: ROSE, text: '#9f1239' },
  ghost: { fill: '#ffffff', stroke: '#94a3b8', text: MUTED, dash: '5 4' },
};

/** Vízszintes kapcsos zárójel x1-től x2-ig; dir = 1: lefelé mutat, dir = -1: felfelé. */
function hBrace(x1: number, x2: number, y: number, dir: 1 | -1) {
  const h = 10 * dir;
  const m = (x1 + x2) / 2;
  const r = Math.min(6, (x2 - x1) / 4);
  return `M ${x1} ${y} q 0 ${h / 2} ${r} ${h / 2} L ${m - r} ${y + h / 2} q ${r} 0 ${r} ${h / 2} q 0 ${-h / 2} ${r} ${-h / 2} L ${x2 - r} ${y + h / 2} q ${r} 0 ${r} ${-h / 2}`;
}

/** Függőleges kapcsos zárójel y1-től y2-ig, jobbra mutat. */
function vBrace(x: number, y1: number, y2: number) {
  const w = 10;
  const m = (y1 + y2) / 2;
  const r = Math.min(6, (y2 - y1) / 4);
  return `M ${x} ${y1} q ${w / 2} 0 ${w / 2} ${r} L ${x + w / 2} ${m - r} q 0 ${r} ${w / 2} ${r} q ${-w / 2} 0 ${-w / 2} ${r} L ${x + w / 2} ${y2 - r} q 0 ${r} ${-w / 2} ${r}`;
}

/**
 * Paraméterezhető szalagmodell: soronként egy-egy szereplő szalagja,
 * kapcsos zárójelek feliratokkal, és opcionálisan egy összesítő zárójel jobbra.
 */
export function TapeDiagram({
  rows,
  braces = [],
  total,
  unit = 48,
  labelWidth = 64,
}: {
  rows: TapeRow[];
  braces?: TapeBrace[];
  /** Jobb oldali, az összes sort átfogó zárójel felirata (pl. „36”). */
  total?: string;
  unit?: number;
  labelWidth?: number;
}) {
  const H = 30;
  const L = labelWidth;
  const maxUnits = Math.max(...rows.map((r) => r.segs.reduce((s, g) => s + g.w, 0)));
  const totalW = total ? 22 + Math.max(40, total.length * 7.5) : 10;
  const width = L + maxUnits * unit + totalW;

  // sorok függőleges helyzete
  let y = 6;
  const rowY: number[] = [];
  rows.forEach((_, i) => {
    if (braces.some((b) => b.row === i && b.side === 'top')) y += 28;
    rowY.push(y);
    y += H;
    if (braces.some((b) => b.row === i && b.side !== 'top')) y += 30;
    y += 12;
  });
  const height = y - 6;
  const tapeTop = rowY[0];
  const tapeBottom = rowY[rowY.length - 1] + H;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Szakaszos ábra" style={{ maxWidth: Math.min(480, width * 1.1) }}>
      {rows.map((row, i) => {
        let x = L;
        return (
          <g key={i}>
            <text x={L - 8} y={rowY[i] + H / 2 + 4.5} textAnchor="end" fontSize={12.5} fontWeight={700} fill={SLATE}>
              {row.label}
            </text>
            {row.segs.map((s, j) => {
              const t = TONES[s.tone ?? 'unit'];
              const w = s.w * unit;
              const el = (
                <g key={j}>
                  <rect x={x} y={rowY[i]} width={w} height={H} fill={t.fill} stroke={t.stroke} strokeWidth={1.8} strokeDasharray={t.dash} />
                  {s.text && (
                    <text x={x + w / 2} y={rowY[i] + H / 2 + 4.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={t.text}>
                      {s.text}
                    </text>
                  )}
                </g>
              );
              x += w;
              return el;
            })}
          </g>
        );
      })}
      {braces.map((b, k) => {
        const x1 = L + b.from * unit + 2;
        const x2 = L + b.to * unit - 2;
        const top = b.side === 'top';
        const by = top ? rowY[b.row] - 3 : rowY[b.row] + H + 3;
        return (
          <g key={`b${k}`}>
            <path d={hBrace(x1, x2, by, top ? -1 : 1)} fill="none" stroke={ROSE} strokeWidth={1.6} />
            <text x={(x1 + x2) / 2} y={top ? by - 14 : by + 23} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
              {b.text}
            </text>
          </g>
        );
      })}
      {total && (
        <g>
          <path d={vBrace(L + maxUnits * unit + 6, tapeTop, tapeBottom)} fill="none" stroke={ROSE} strokeWidth={1.6} />
          <text x={L + maxUnits * unit + 22} y={(tapeTop + tapeBottom) / 2 + 4.5} fontSize={12.5} fontWeight={800} fill={ROSE}>
            {total}
          </text>
        </g>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// A megoldás négy lépése
// ─────────────────────────────────────────────────────────────

/** A szöveges feladat megoldásának négy lépése, visszacsatoló nyíllal. */
export function SolutionStepsFlow() {
  const steps = [
    { t: '1. Megértés', a: 'Mit tudunk?', b: 'Mit kérdeznek?' },
    { t: '2. Terv', a: 'rajz, táblázat,', b: 'stratégia' },
    { t: '3. Végrehajtás', a: 'számolás', b: 'lépésenként' },
    { t: '4. Ellenőrzés', a: 'a szöveg alapján', b: '+ szöveges válasz' },
  ];
  const BW = 104;
  const G = 18;
  const BH = 64;
  const width = 4 + 4 * BW + 3 * G + 4;
  const height = BH + 50;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="A megoldás négy lépése" style={{ maxWidth: 480 }}>
      <defs>
        <marker id="szs-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={PURPLE} />
        </marker>
        <marker id="szs-arr-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={ROSE} />
        </marker>
      </defs>
      {steps.map((s, i) => {
        const x = 4 + i * (BW + G);
        return (
          <g key={i}>
            <rect x={x} y={4} width={BW} height={BH} rx={9} fill={i === 3 ? '#ffe4e6' : '#ede9fe'} stroke={i === 3 ? ROSE : PURPLE} strokeWidth={1.8} />
            <text x={x + BW / 2} y={24} textAnchor="middle" fontSize={12} fontWeight={800} fill={i === 3 ? '#9f1239' : '#4c1d95'}>
              {s.t}
            </text>
            <text x={x + BW / 2} y={42} textAnchor="middle" fontSize={10.5} fill={SLATE}>
              {s.a}
            </text>
            <text x={x + BW / 2} y={56} textAnchor="middle" fontSize={10.5} fill={SLATE}>
              {s.b}
            </text>
            {i < 3 && <line x1={x + BW + 2} y1={4 + BH / 2} x2={x + BW + G - 2} y2={4 + BH / 2} stroke={PURPLE} strokeWidth={2} markerEnd="url(#szs-arr)" />}
          </g>
        );
      })}
      {/* visszacsatolás: ellenőrzés → terv */}
      <path
        d={`M ${4 + 3 * (BW + G) + BW / 2} ${4 + BH + 2} C ${4 + 3 * (BW + G) + BW / 2} ${BH + 34}, ${4 + (BW + G) + BW / 2} ${BH + 34}, ${4 + (BW + G) + BW / 2} ${4 + BH + 4}`}
        fill="none"
        stroke={ROSE}
        strokeWidth={1.6}
        strokeDasharray="5 4"
        markerEnd="url(#szs-arr-r)"
      />
      <text x={4 + 2 * (BW + G) + BW / 2 - G / 2} y={BH + 40} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        ha nem stimmel: új terv
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Visszafelé következtetés: nyíldiagram
// ─────────────────────────────────────────────────────────────

/**
 * Műveletlánc: felül a műveletek előre (lila nyilak), alul a fordított
 * műveletek visszafelé (rózsaszín nyilak). A „?” dobozok kiemelve.
 */
export function BackwardChain({ boxes, ops, inverse }: { boxes: string[]; ops: string[]; inverse?: string[] }) {
  const n = boxes.length;
  const BW = n > 4 ? 46 : 52;
  const AW = n > 4 ? 56 : 66;
  const BH = 34;
  const top = 26;
  const width = 8 + n * BW + (n - 1) * AW + 8;
  const height = top + BH + (inverse ? 46 : 8);
  const bx = (i: number) => 8 + i * (BW + AW);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Visszafelé következtetés nyíldiagramja" style={{ maxWidth: Math.min(480, width * 1.15) }}>
      <defs>
        <marker id="szs-bc-f" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={PURPLE} />
        </marker>
        <marker id="szs-bc-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={ROSE} />
        </marker>
      </defs>
      {boxes.map((b, i) => {
        const q = b.includes('?');
        const last = i === n - 1;
        return (
          <g key={i}>
            <rect
              x={bx(i)}
              y={top}
              width={BW}
              height={BH}
              rx={7}
              fill={q ? '#ffe4e6' : last ? '#ede9fe' : '#ffffff'}
              stroke={q ? ROSE : PURPLE}
              strokeWidth={1.8}
            />
            <text x={bx(i) + BW / 2} y={top + BH / 2 + 5.5} textAnchor="middle" fontSize={15} fontWeight={800} fill={q ? '#9f1239' : '#4c1d95'}>
              {b}
            </text>
          </g>
        );
      })}
      {ops.map((o, i) => {
        const x1 = bx(i) + BW + 4;
        const x2 = bx(i + 1) - 4;
        return (
          <g key={`o${i}`}>
            <line x1={x1} y1={top + 11} x2={x2} y2={top + 11} stroke={PURPLE} strokeWidth={2} markerEnd="url(#szs-bc-f)" />
            <text x={(x1 + x2) / 2} y={top - 6} textAnchor="middle" fontSize={13} fontWeight={800} fill={PURPLE}>
              {o}
            </text>
            {inverse && inverse[i] && (
              <g>
                <line x1={x2} y1={top + BH - 9} x2={x1} y2={top + BH - 9} stroke={ROSE} strokeWidth={2} markerEnd="url(#szs-bc-b)" />
                <text x={(x1 + x2) / 2} y={top + BH + 22} textAnchor="middle" fontSize={13} fontWeight={800} fill={ROSE}>
                  {inverse[i]}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {inverse && (
        <text x={width / 2} y={height - 4} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          felül: előre, a szöveg szerint · alul: visszafelé, fordított művelettel
        </text>
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Próbálgatós táblázat
// ─────────────────────────────────────────────────────────────

/** Egyszerű táblázat-ábra (próbálgatáshoz); a `highlightRow` sor kiemelve, a „?” cellák rózsaszínek. */
export function TrialTable({
  headers,
  rows,
  highlightRow,
  colWidth,
}: {
  headers: string[];
  rows: string[][];
  highlightRow?: number;
  colWidth?: number;
}) {
  const CW = colWidth ?? Math.max(64, Math.min(110, Math.floor(440 / headers.length)));
  const RH = 26;
  const HH = 30;
  const width = 4 + headers.length * CW + 4;
  const height = 4 + HH + rows.length * RH + 4;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Próbálgatós táblázat" style={{ maxWidth: Math.min(480, width * 1.1) }}>
      {headers.map((h, c) => (
        <g key={`h${c}`}>
          <rect x={4 + c * CW} y={4} width={CW} height={HH} fill="#ede9fe" stroke="#a78bfa" strokeWidth={1} />
          <text x={4 + c * CW + CW / 2} y={4 + HH / 2 + 4.5} textAnchor="middle" fontSize={12} fontWeight={800} fill="#4c1d95">
            {h}
          </text>
        </g>
      ))}
      {rows.map((r, i) =>
        r.map((cell, c) => {
          const hl = i === highlightRow;
          const q = cell.includes('?');
          const ok = cell.includes('✓');
          const bad = cell.includes('✗');
          return (
            <g key={`${i}-${c}`}>
              <rect
                x={4 + c * CW}
                y={4 + HH + i * RH}
                width={CW}
                height={RH}
                fill={hl ? '#ddd6fe' : q ? '#ffe4e6' : '#ffffff'}
                stroke="#cbd5e1"
                strokeWidth={1}
              />
              <text
                x={4 + c * CW + CW / 2}
                y={4 + HH + i * RH + RH / 2 + 4.5}
                textAnchor="middle"
                fontSize={12.5}
                fontWeight={hl || ok ? 800 : 500}
                fill={ok ? '#15803d' : bad ? ROSE : q ? '#9f1239' : hl ? '#4c1d95' : SLATE}
              >
                {cell}
              </text>
            </g>
          );
        }),
      )}
      {highlightRow !== undefined && (
        <rect x={4} y={4 + HH + highlightRow * RH} width={headers.length * CW} height={RH} fill="none" stroke={PURPLE} strokeWidth={2.2} />
      )}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Logikai táblázat
// ─────────────────────────────────────────────────────────────

/**
 * Logikai táblázat ✓/✗ jelekkel. `cells[i][j]`: '✓', '✗', '?' vagy ''.
 * `fresh[i][j]`: az adott lépésben újonnan beírt jel (halvány lila háttér).
 */
export function LogicGrid({
  rowLabels,
  colLabels,
  cells,
  fresh,
}: {
  rowLabels: string[];
  colLabels: string[];
  cells: string[][];
  fresh?: boolean[][];
}) {
  const L = 76;
  const CW = Math.max(58, Math.min(76, Math.floor(380 / colLabels.length)));
  const HH = 30;
  const RH = 32;
  const width = L + colLabels.length * CW + 6;
  const height = HH + rowLabels.length * RH + 6;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Logikai táblázat" style={{ maxWidth: Math.min(480, width * 1.15) }}>
      {colLabels.map((c, j) => (
        <text key={`c${j}`} x={L + j * CW + CW / 2} y={HH - 10} textAnchor="middle" fontSize={12} fontWeight={800} fill={INDIGO}>
          {c}
        </text>
      ))}
      {rowLabels.map((r, i) => (
        <g key={`r${i}`}>
          <text x={L - 8} y={HH + i * RH + RH / 2 + 4.5} textAnchor="end" fontSize={12.5} fontWeight={800} fill={PURPLE}>
            {r}
          </text>
          {colLabels.map((_, j) => {
            const v = cells[i]?.[j] ?? '';
            const f = fresh?.[i]?.[j];
            return (
              <g key={j}>
                <rect
                  x={L + j * CW}
                  y={HH + i * RH}
                  width={CW}
                  height={RH}
                  fill={v === '?' ? '#ffe4e6' : f ? '#ede9fe' : '#ffffff'}
                  stroke="#94a3b8"
                  strokeWidth={1}
                />
                {v && (
                  <text
                    x={L + j * CW + CW / 2}
                    y={HH + i * RH + RH / 2 + 6}
                    textAnchor="middle"
                    fontSize={v === '?' ? 15 : 17}
                    fontWeight={800}
                    fill={v === '✓' ? '#15803d' : v === '✗' ? ROSE : '#9f1239'}
                  >
                    {v}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      ))}
      <rect x={L} y={HH} width={colLabels.length * CW} height={rowLabels.length * RH} fill="none" stroke={SLATE} strokeWidth={1.6} />
    </svg>
  );
}

/** Logikai táblázat cellái rövid kódból: soronként egy sztring, pl. 'v.x.' → ✓ ✗ ''; '?' marad. */
export const grid = (...rowsCode: string[]) =>
  rowsCode.map((r) => r.split('').map((ch) => (ch === 'v' ? '✓' : ch === 'x' ? '✗' : ch === '?' ? '?' : '')));
