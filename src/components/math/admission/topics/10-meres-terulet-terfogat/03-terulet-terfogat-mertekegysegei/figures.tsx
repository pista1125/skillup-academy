import { useId } from 'react';

/** 10.3 Terület és térfogat mértékegységei – egyedi SVG-ábrák. */

const SLATE = '#334155';
const MUTED = '#64748b';
const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const SOFT_INDIGO = '#e0e7ff';
const SOFT_EMERALD = '#d1fae5';
const SOFT_AMBER = '#fef3c7';
const SOFT_ROSE = '#ffe4e6';
const SOFT_SLATE = '#f8fafc';
const BORDER = '#e2e8f0';

function wrapSvgText(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [''];
}

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 13,
  color = EMERALD,
}: {
  vx: number;
  vy: number;
  ux: number;
  uy: number;
  wx: number;
  wy: number;
  r?: number;
  color?: string;
}) {
  const lenU = Math.hypot(ux, uy) || 1;
  const lenW = Math.hypot(wx, wy) || 1;
  const nux = ux / lenU;
  const nuy = uy / lenU;
  const nwx = wx / lenW;
  const nwy = wy / lenW;

  const p1x = vx + r * nux;
  const p1y = vy + r * nuy;
  const p2x = vx + r * nwx;
  const p2y = vy + r * nwy;

  const cross = nux * nwy - nuy * nwx;
  const sweep = cross >= 0 ? 1 : 0;

  const dx = vx + 0.35 * r * (nux + nwx);
  const dy = vy + 0.35 * r * (nuy + nwy);

  return (
    <g data-right-angle="mark">
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
      <circle cx={Number(dx.toFixed(2))} cy={Number(dy.toFixed(2))} r={2} fill={color} />
    </g>
  );
}

/**
 * 1. 10 × 10-es terület-négyzetrács: miért 100 a váltószám (1 dm² = 100 cm²)?
 */
export function AreaHundredGridFigure({
  sideLabel = '1 dm = 10 cm',
  unitLabel = '1 cm²',
  totalLabel = '1 dm² = 100 cm²',
  hideTotalFormula = false,
  highlightRow = true,
  title = 'Miért 100 a terület váltószáma?',
  footer,
  ariaLabel,
  maxWidth = 460,
}: {
  sideLabel?: string;
  unitLabel?: string;
  totalLabel?: string;
  hideTotalFormula?: boolean;
  highlightRow?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const isHidden = hideTotalFormula || totalLabel.includes('?');
  const computedAriaLabel =
    ariaLabel ??
    (isHidden
      ? '10 szer 10-es négyzetrács a terület mértékegységének szemléltetéséhez'
      : '10 szer 10-es négyzetrács, amely 1 dm² = 100 cm² összefüggést szemlélteti');
  const footerText =
    footer ??
    (isHidden
      ? 'Számold meg a rács kis négyzeteit!'
      : 'Mivel mindkét irányban 10-szeres a szorzó, a területnél 10 × 10 = 100 a váltószám.');
  const footerLines = wrapSvgText(footerText, 68);
  const extraH = (footerLines.length - 1) * 14;
  const W = 460;
  const H = 368 + extraH;
  const gx = 38;
  const gy = 48;
  const cell = 26;
  const size = cell * 10; // 260

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={computedAriaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Külső 10×10 négyzet */}
      <rect x={gx} y={gy} width={size} height={size} fill={SOFT_SLATE} stroke={INDIGO} strokeWidth={2.2} />

      {/* Kiemelt 1. sor (10 db 1 cm²) és 1. cella (1 cm²) */}
      {highlightRow && (
        <rect x={gx} y={gy} width={size} height={cell} fill="rgba(79, 70, 229, 0.16)" stroke="none" />
      )}
      <rect x={gx} y={gy} width={cell} height={cell} fill="rgba(225, 29, 72, 0.28)" stroke={ROSE} strokeWidth={1.6} />

      {/* Belső rácsvonalak (<line>) */}
      {Array.from({ length: 9 }, (_, i) => {
        const off = (i + 1) * cell;
        return (
          <g key={i}>
            <line x1={gx + off} y1={gy} x2={gx + off} y2={gy + size} stroke="#cbd5e1" strokeWidth={1} />
            <line x1={gx} y1={gy + off} x2={gx + size} y2={gy + off} stroke="#cbd5e1" strokeWidth={1} />
          </g>
        );
      })}

      {/* Magyar derékszög-jelölés a jobb alsó sarokban */}
      <RightAngleMark vx={gx + size} vy={gy + size} ux={-1} uy={0} wx={0} wy={-1} r={14} color={EMERALD} />

      {/* Oldalfeliratok */}
      <text x={gx + size / 2} y={gy - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {sideLabel}
      </text>
      <text x={gx + size / 2} y={gy + size + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        10 kis négyzet egy sorban
      </text>

      {/* Jobb oldali magyarázó kártyák */}
      <rect x={316} y={66} width={128} height={54} rx={8} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.4} />
      <text x={380} y={88} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        1 kis négyzet:
      </text>
      <text x={380} y={108} textAnchor="middle" fontSize={13.5} fontWeight={800} fill={SLATE}>
        {unitLabel}
      </text>

      <rect x={316} y={136} width={128} height={58} rx={8} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.4} />
      <text x={380} y={158} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {isHidden ? 'Rács beosztása:' : '10 sor × 10 oszlop:'}
      </text>
      <text x={380} y={179} textAnchor="middle" fontSize={13} fontWeight={800} fill={SLATE}>
        {isHidden ? '10 sor, 10 oszlop' : '10 × 10 = 100 db'}
      </text>

      <rect
        x={316}
        y={210}
        width={128}
        height={58}
        rx={8}
        fill={totalLabel.includes('?') ? SOFT_AMBER : SOFT_EMERALD}
        stroke={totalLabel.includes('?') ? AMBER : EMERALD}
        strokeWidth={1.6}
      />
      <text x={380} y={232} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={totalLabel.includes('?') ? AMBER : EMERALD}>
        Összesen:
      </text>
      <text x={380} y={253} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {totalLabel}
      </text>

      <text x={18} y={354} fontSize={11} fill={MUTED}>
        {footerLines.map((line, idx) => (
          <tspan key={idx} x={18} dy={idx === 0 ? 0 : 14}>
            {line}
          </tspan>
        ))}
      </text>
    </svg>
  );
}

/**
 * 2. Izometrikus 10 × 10 × 10-es kockafelbontás: miért 1000 a térfogat váltószáma?
 */
export function VolumeThousandCubeFigure({
  edgeLabel = '1 dm = 10 cm',
  layerLabel,
  volumeLabel = '1 dm³ = 1000 cm³ = 1 l',
  unitCubeLabel = '1 cm³ = 1 ml',
  title = 'Miért 1000 a térfogat váltószáma?',
  footer,
  ariaLabel,
  maxWidth = 480,
}: {
  edgeLabel?: string;
  layerLabel?: string;
  volumeLabel?: string;
  unitCubeLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const isHidden = volumeLabel.includes('?');
  const effectiveLayerLabel =
    layerLabel ?? (isHidden ? '10 × 10 db (10 réteg van)' : '100 cm³ (10 réteg van)');
  const computedAriaLabel =
    ariaLabel ?? `10 szer 10 szer 10-es kiskockákból álló nagy kocka (${edgeLabel}): ${volumeLabel}`;
  const footerText =
    footer ??
    (isHidden
      ? '10 réteg, mindegyikben 10 × 10 kiskocka található.'
      : '10 réteg, mindegyikben 10 × 10 = 100 kiskocka: összesen 1000 cm³.');
  const footerLines = wrapSvgText(footerText, 82);
  const extraH = (footerLines.length - 1) * 14;
  const W = 540;
  const H = 288 + extraH;

  // Izometrikus vetítés: 10×10×10-es kocka
  const ox = 216;
  const oy = 114;
  const ux = 11.2;
  const uy = 5.4;
  const vz = 11.4;

  const iso = (i: number, j: number, k: number) => ({
    x: ox + (i - j) * ux,
    y: oy + (i + j) * uy - k * vz,
  });

  // Külső nagy kocka (0..10)
  const p0010 = iso(0, 0, 10);
  const p10010 = iso(10, 0, 10);
  const p101010 = iso(10, 10, 10);
  const p01010 = iso(0, 10, 10);
  const p1000 = iso(10, 0, 0);
  const p10100 = iso(10, 10, 0);
  const p0100 = iso(0, 10, 0);

  // Kiemelt felső réteg (k = 9..10)
  const l009 = iso(0, 10, 9);
  const l109 = iso(10, 10, 9);
  const l1009 = iso(10, 0, 9);

  // Külön álló 1 cm³ kiskocka jobbra lent
  const cx = 434;
  const cy = 200;
  const cu = 13;
  const cyu = 6.5;
  const cz = 14;
  const cTop = `${cx},${cy - cz} ${cx + cu},${cy + cyu - cz} ${cx},${cy + 2 * cyu - cz} ${cx - cu},${cy + cyu - cz}`;
  const cLeft = `${cx - cu},${cy + cyu - cz} ${cx},${cy + 2 * cyu - cz} ${cx},${cy + 2 * cyu} ${cx - cu},${cy + cyu}`;
  const cRight = `${cx},${cy + 2 * cyu - cz} ${cx + cu},${cy + cyu - cz} ${cx + cu},${cy + cyu} ${cx},${cy + 2 * cyu}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={computedAriaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Bal, jobb és felső lap */}
      <polygon
        points={`${p01010.x},${p01010.y} ${p101010.x},${p101010.y} ${p10100.x},${p10100.y} ${p0100.x},${p0100.y}`}
        fill={SOFT_INDIGO}
        stroke={INDIGO}
        strokeWidth={1.8}
      />
      <polygon
        points={`${p101010.x},${p101010.y} ${p10010.x},${p10010.y} ${p1000.x},${p1000.y} ${p10100.x},${p10100.y}`}
        fill="#c7d2fe"
        stroke={INDIGO}
        strokeWidth={1.8}
      />
      <polygon
        points={`${p0010.x},${p0010.y} ${p10010.x},${p10010.y} ${p101010.x},${p101010.y} ${p01010.x},${p01010.y}`}
        fill="#eef2ff"
        stroke={INDIGO}
        strokeWidth={1.8}
      />

      {/* Kiemelt felső réteg oldalsávja (100 db kiskocka) */}
      <polygon
        points={`${p01010.x},${p01010.y} ${p101010.x},${p101010.y} ${l109.x},${l109.y} ${l009.x},${l009.y}`}
        fill="rgba(225, 29, 72, 0.22)"
        stroke={ROSE}
        strokeWidth={1.2}
      />
      <polygon
        points={`${p101010.x},${p101010.y} ${p10010.x},${p10010.y} ${l1009.x},${l1009.y} ${l109.x},${l109.y}`}
        fill="rgba(225, 29, 72, 0.30)"
        stroke={ROSE}
        strokeWidth={1.2}
      />

      {/* Rácsvonalak a kocka 3 látható lapján */}
      {Array.from({ length: 9 }, (_, n) => {
        const t = n + 1;
        const a1 = iso(t, 0, 10);
        const a2 = iso(t, 10, 10);
        const a3 = iso(t, 10, 0);
        const b1 = iso(0, t, 10);
        const b2 = iso(10, t, 10);
        const b3 = iso(10, t, 0);
        const c1 = iso(0, 10, t);
        const c2 = iso(10, 10, t);
        const c3 = iso(10, 0, t);
        return (
          <g key={t} stroke="rgba(79, 70, 229, 0.35)" strokeWidth={0.8}>
            <line x1={a1.x} y1={a1.y} x2={a2.x} y2={a2.y} />
            <line x1={a2.x} y1={a2.y} x2={a3.x} y2={a3.y} />
            <line x1={b1.x} y1={b1.y} x2={b2.x} y2={b2.y} />
            <line x1={b2.x} y1={b2.y} x2={b3.x} y2={b3.y} />
            <line x1={c1.x} y1={c1.y} x2={c2.x} y2={c2.y} />
            <line x1={c2.x} y1={c2.y} x2={c3.x} y2={c3.y} />
          </g>
        );
      })}

      {/* Élfeliratok */}
      <text x={p0100.x - 10} y={(p01010.y + p0100.y) / 2} textAnchor="end" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {edgeLabel}
      </text>
      <text x={p10100.x - 4} y={p10100.y + 18} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        10 × 10 × 10 kiskocka
      </text>

      {/* Jobb oldali magyarázó dobozok */}
      <rect x={346} y={54} width={176} height={52} rx={8} fill={SOFT_ROSE} stroke={ROSE} strokeWidth={1.4} />
      <text x={434} y={74} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        1 réteg = 10 × 10 db
      </text>
      <text x={434} y={94} textAnchor="middle" fontSize={12.5} fontWeight={800} fill={SLATE}>
        {effectiveLayerLabel}
      </text>

      <rect
        x={346}
        y={116}
        width={176}
        height={52}
        rx={8}
        fill={isHidden ? SOFT_AMBER : SOFT_EMERALD}
        stroke={isHidden ? AMBER : EMERALD}
        strokeWidth={1.6}
      />
      <text x={434} y={136} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={isHidden ? AMBER : EMERALD}>
        Teljes nagy kocka:
      </text>
      <text x={434} y={156} textAnchor="middle" fontSize={12} fontWeight={800} fill={SLATE}>
        {volumeLabel}
      </text>

      {/* Különálló 1 cm³ kiskocka */}
      <polygon points={cTop} fill="#fde68a" stroke={AMBER} strokeWidth={1.5} />
      <polygon points={cLeft} fill="#fcd34d" stroke={AMBER} strokeWidth={1.5} />
      <polygon points={cRight} fill="#f59e0b" stroke={AMBER} strokeWidth={1.5} />
      <text x={cx} y={cy + 36} textAnchor="middle" fontSize={11.5} fontWeight={800} fill={SLATE}>
        {unitCubeLabel}
      </text>

      <text x={18} y={276} fontSize={11} fill={MUTED}>
        {footerLines.map((line, idx) => (
          <tspan key={idx} x={18} dy={idx === 0 ? 0 : 14}>
            {line}
          </tspan>
        ))}
      </text>
    </svg>
  );
}

/**
 * 3. Kettős váltószám-létra területre (×100 / ha / km²) és térfogatra (×1000).
 */
export function AreaVolumeLadderFigure({
  mode = 'both',
  includeHectare = true,
  hideFactor = false,
  title,
  footer,
  ariaLabel = 'Terület és térfogat mértékegységeinek váltószám-létrája',
  maxWidth = 540,
}: {
  mode?: 'area' | 'volume' | 'both';
  includeHectare?: boolean;
  hideFactor?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const uid = useId().replace(/:/g, '');
  const arrowRightId = `avl-r-${uid}`;
  const arrowLeftId = `avl-l-${uid}`;

  const areaUnits = includeHectare
    ? ['km²', 'ha', 'a', 'm²', 'dm²', 'cm²', 'mm²']
    : ['m²', 'dm²', 'cm²', 'mm²'];
  const volumeUnits = ['m³', 'dm³', 'cm³', 'mm³'];

  const W = 540;
  const H = mode === 'both' ? 332 : 196;

  const renderRow = (
    units: string[],
    rowY: number,
    factorTextRight: string,
    factorTextLeft: string,
    accent: string,
    soft: string,
    label: string,
  ) => {
    const n = units.length;
    const boxW = n >= 7 ? 48 : 74;
    const boxH = 34;
    const gap = n >= 7 ? 24 : 46;
    const totalW = n * boxW + (n - 1) * gap;
    const startX = (W - totalW) / 2;

    return (
      <g>
        <text x={18} y={rowY - 46} fontSize={12} fontWeight={700} fill={accent}>
          {label}
        </text>
        {units.map((u, i) => {
          const bx = startX + i * (boxW + gap);
          const cx = bx + boxW / 2;
          const nextCx = startX + (i + 1) * (boxW + gap) + boxW / 2;
          const midX = (cx + nextCx) / 2;
          return (
            <g key={u}>
              <rect x={bx} y={rowY} width={boxW} height={boxH} rx={7} fill={soft} stroke={accent} strokeWidth={1.6} />
              <text x={cx} y={rowY + 22} textAnchor="middle" fontSize={n >= 7 ? 12.5 : 14} fontWeight={800} fill={SLATE}>
                {u}
              </text>
              {i < n - 1 && (
                <>
                  <path
                    data-arrow-kind="conversion"
                    d={`M ${cx + 4} ${rowY - 4} Q ${midX} ${rowY - 26} ${nextCx - 4} ${rowY - 4}`}
                    fill="none"
                    stroke={ROSE}
                    strokeWidth={1.5}
                    markerEnd={`url(#${arrowRightId})`}
                  />
                  <text x={midX} y={rowY - 19} textAnchor="middle" fontSize={n >= 7 ? 9.5 : 11} fontWeight={700} fill={ROSE}>
                    {hideFactor ? '?' : factorTextRight}
                  </text>
                  <path
                    data-arrow-kind="conversion"
                    d={`M ${nextCx - 4} ${rowY + boxH + 4} Q ${midX} ${rowY + boxH + 26} ${cx + 4} ${rowY + boxH + 4}`}
                    fill="none"
                    stroke={EMERALD}
                    strokeWidth={1.5}
                    markerEnd={`url(#${arrowLeftId})`}
                  />
                  <text x={midX} y={rowY + boxH + 29} textAnchor="middle" fontSize={n >= 7 ? 9.5 : 11} fontWeight={700} fill={EMERALD}>
                    {hideFactor ? '?' : factorTextLeft}
                  </text>
                </>
              )}
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <defs>
        <marker id={arrowRightId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={ROSE} />
        </marker>
        <marker id={arrowLeftId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" fill={EMERALD} />
        </marker>
      </defs>

      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        {title ?? 'Terület- és térfogat-mértékegységek váltószámai'}
      </text>

      {mode === 'area' &&
        renderRow(
          areaUnits,
          96,
          '×100',
          ':100',
          INDIGO,
          SOFT_INDIGO,
          hideFactor ? 'Terület mértékegységei:' : 'Terület (szomszédos lépések között 100):',
        )}
      {mode === 'volume' &&
        renderRow(
          volumeUnits,
          96,
          '×1000',
          ':1000',
          PURPLE,
          '#ede9fe',
          hideFactor ? 'Térfogat mértékegységei:' : 'Térfogat (szomszédos lépések között 1000):',
        )}
      {mode === 'both' && (
        <>
          {renderRow(
            areaUnits,
            96,
            '×100',
            ':100',
            INDIGO,
            SOFT_INDIGO,
            hideFactor ? 'Terület mértékegységei:' : 'Terület (szomszédos lépések között 100):',
          )}
          {renderRow(
            volumeUnits,
            232,
            '×1000',
            ':1000',
            PURPLE,
            '#ede9fe',
            hideFactor ? 'Térfogat mértékegységei:' : 'Térfogat (szomszédos lépések között 1000):',
          )}
        </>
      )}

      <text x={18} y={H - 12} fontSize={11} fill={MUTED}>
        {footer ??
          (hideFactor
            ? 'Használd a szomszédos egységek közötti helyes váltószámot!'
            : 'Területnél 100-zal, térfogatnál 1000-rel szorzunk/osztunk minden szomszédos lépésnél!')}
      </text>
    </svg>
  );
}

/**
 * 4. Híd a térfogat és az űrtartalom között: 1 dm³ = 1 liter, 1 cm³ = 1 ml, 1 m³ = 1000 l.
 */
export function VolumeCapacityBridgeFigure({
  cubeLabel = '1 dm³',
  jugLabel = '1 liter',
  bottomNote = '1 m³ = 1000 l  ·  1 dm³ = 1 l  ·  1 cm³ = 1 ml',
  title = 'Kapcsolat a térfogat és az űrtartalom között',
  ariaLabel = '1 köbdeciméteres kocka és 1 literes kancsó összehasonlítása: 1 dm³ = 1 liter',
  maxWidth = 460,
}: {
  cubeLabel?: string;
  jugLabel?: string;
  bottomNote?: string;
  title?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const H = 224;

  // Bal oldali 1 dm³ kocka
  const cx = 112;
  const cy = 96;
  const dx = 38;
  const dy = 18;
  const dz = 56;
  const top = `${cx},${cy - dz} ${cx + dx},${cy + dy - dz} ${cx},${cy + 2 * dy - dz} ${cx - dx},${cy + dy - dz}`;
  const left = `${cx - dx},${cy + dy - dz} ${cx},${cy + 2 * dy - dz} ${cx},${cy + 2 * dy} ${cx - dx},${cy + dy}`;
  const right = `${cx},${cy + 2 * dy - dz} ${cx + dx},${cy + dy - dz} ${cx + dx},${cy + dy} ${cx},${cy + 2 * dy}`;

  // Jobb oldali 1 literes mérőkancsó
  const jx = 286;
  const jy = 58;
  const jw = 116;
  const jh = 92;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={13} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Kocka */}
      <polygon points={top} fill="#eef2ff" stroke={INDIGO} strokeWidth={1.8} />
      <polygon points={left} fill={SOFT_INDIGO} stroke={INDIGO} strokeWidth={1.8} />
      <polygon points={right} fill="#c7d2fe" stroke={INDIGO} strokeWidth={1.8} />
      <text x={cx} y={cy + 58} textAnchor="middle" fontSize={14} fontWeight={800} fill={INDIGO}>
        {cubeLabel}
      </text>

      {/* Egyenlőségjel középen */}
      <text x={218} y={114} textAnchor="middle" fontSize={28} fontWeight={800} fill={EMERALD}>
        =
      </text>

      {/* Mérőkancsó */}
      <rect x={jx} y={jy + 22} width={jw} height={jh - 22} rx={4} fill="rgba(5, 150, 105, 0.18)" stroke="none" />
      <rect x={jx} y={jy} width={jw} height={jh} rx={6} fill="none" stroke={EMERALD} strokeWidth={2} />
      <path d={`M ${jx + jw} ${jy + 16} C ${jx + jw + 22} ${jy + 16} ${jx + jw + 22} ${jy + 64} ${jx + jw} ${jy + 64}`} fill="none" stroke={EMERALD} strokeWidth={2} />
      <line x1={jx} y1={jy + 22} x2={jx + 22} y2={jy + 22} stroke={EMERALD} strokeWidth={1.8} />
      <text x={jx + jw / 2} y={jy + 56} textAnchor="middle" fontSize={jugLabel.length > 10 ? 12 : 13.5} fontWeight={800} fill={jugLabel.includes('?') ? ROSE : EMERALD}>
        {jugLabel}
      </text>
      <text x={jx + jw / 2} y={cy + 58} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        folyadék
      </text>

      {/* Alsó összefoglaló sáv */}
      <rect x={30} y={176} width={400} height={30} rx={7} fill={SOFT_SLATE} stroke={BORDER} strokeWidth={1.2} />
      <text x={230} y={195} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        {bottomNote}
      </text>
    </svg>
  );
}
