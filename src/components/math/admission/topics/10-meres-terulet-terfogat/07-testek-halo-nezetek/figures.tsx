/** 10.7 Testek: felismerés, háló, nézetek, kiskocka-építmények – egyedi SVG-ábrák (szigorúan nyílmentes). */

const SLATE = '#334155';
const MUTED = '#64748b';
const INDIGO = '#4f46e5';
const PURPLE = '#7c3aed';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const BORDER = '#e2e8f0';

function wrapFooterLines(text: string | undefined, boxW: number): string[] {
  if (!text) return [];
  const maxChars = Math.max(24, Math.floor((boxW - 36) / 6.0));
  if (text.length <= maxChars) return [text];
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    const candidate = cur ? `${cur} ${w}` : w;
    if (candidate.length <= maxChars) {
      cur = candidate;
    } else {
      if (cur) lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

/** Magyar derékszög-jelölés: negyedkörív + belső pont (SOHA nem kis négyzet). */
export function RightAngleMark({
  vx,
  vy,
  ux,
  uy,
  wx,
  wy,
  r = 11,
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

  const dx = vx + 0.36 * r * (nux + nwx);
  const dy = vy + 0.36 * r * (nuy + nwy);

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
 * 1. Mértani testek galériája (kocka, téglatest, gúla, hasáb, henger, kúp, gömb).
 */
export function SolidsGalleryFigure({
  variant = 'basic',
  showLabels = true,
  title = 'Alapvető mértani testek',
  footer = 'Sík lapokkal határolt testek (kocka, téglatest, hasáb, gúla) és görbült felületű testek (henger, kúp, gömb).',
  ariaLabel = 'Mértani testek áttekintő ábrája',
  maxWidth = 540,
}: {
  variant?: 'basic' | 'prisms-pyramids' | 'curved';
  showLabels?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 540;
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = 228 + footerExtra;

  if (variant === 'prisms-pyramids') {
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>

        {/* 1. Háromszög alapú hasáb */}
        <g>
          <polygon points="50,152 126,152 104,126" fill="rgba(79,70,229,0.08)" stroke={INDIGO} strokeWidth={1.4} strokeDasharray="4 3" />
          <polygon points="50,74 126,74 104,48" fill="rgba(79,70,229,0.16)" stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />
          <line x1={50} y1={74} x2={50} y2={152} stroke={INDIGO} strokeWidth={2} />
          <line x1={126} y1={74} x2={126} y2={152} stroke={INDIGO} strokeWidth={2} />
          <line x1={104} y1={48} x2={104} y2={126} stroke={INDIGO} strokeWidth={1.4} strokeDasharray="4 3" />
          <line x1={50} y1={152} x2={126} y2={152} stroke={INDIGO} strokeWidth={2} />
          <RightAngleMark vx={50} vy={152} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
          {showLabels && (
            <>
              <text x={88} y={175} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
                Háromszög alapú hasáb
              </text>
              <text x={88} y={191} textAnchor="middle" fontSize={10.5} fill={MUTED}>
                5 lap · 9 él · 6 csúcs
              </text>
            </>
          )}
        </g>

        {/* 2. Négyoldalú gúla */}
        <g>
          <polygon points="196,154 278,154 304,132 222,132" fill="rgba(124,58,237,0.1)" stroke={PURPLE} strokeWidth={1.6} strokeLinejoin="round" />
          <line x1={222} y1={132} x2={304} y2={132} stroke={PURPLE} strokeWidth={1.3} strokeDasharray="4 3" />
          <line x1={196} y1={154} x2={222} y2={132} stroke={PURPLE} strokeWidth={1.3} strokeDasharray="4 3" />
          <line x1={250} y1={52} x2={196} y2={154} stroke={PURPLE} strokeWidth={2} />
          <line x1={250} y1={52} x2={278} y2={154} stroke={PURPLE} strokeWidth={2} />
          <line x1={250} y1={52} x2={304} y2={132} stroke={PURPLE} strokeWidth={2} />
          <line x1={250} y1={52} x2={222} y2={132} stroke={PURPLE} strokeWidth={1.3} strokeDasharray="4 3" />
          <circle cx={250} cy={52} r={3.2} fill={ROSE} />
          {showLabels && (
            <>
              <text x={250} y={175} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
                Négyoldalú gúla
              </text>
              <text x={250} y={191} textAnchor="middle" fontSize={10.5} fill={MUTED}>
                5 lap · 8 él · 5 csúcs
              </text>
            </>
          )}
        </g>

        {/* 3. Hatszög alapú hasáb */}
        <g>
          <polygon
            points="396,60 442,60 462,76 442,92 396,92 376,76"
            fill="rgba(5,150,105,0.15)"
            stroke={EMERALD}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <line x1={376} y1={76} x2={376} y2={140} stroke={EMERALD} strokeWidth={2} />
          <line x1={396} y1={92} x2={396} y2={156} stroke={EMERALD} strokeWidth={2} />
          <line x1={442} y1={92} x2={442} y2={156} stroke={EMERALD} strokeWidth={2} />
          <line x1={462} y1={76} x2={462} y2={140} stroke={EMERALD} strokeWidth={2} />
          <line x1={376} y1={140} x2={396} y2={156} stroke={EMERALD} strokeWidth={2} />
          <line x1={396} y1={156} x2={442} y2={156} stroke={EMERALD} strokeWidth={2} />
          <line x1={442} y1={156} x2={462} y2={140} stroke={EMERALD} strokeWidth={2} />
          <line x1={396} y1={60} x2={396} y2={124} stroke={EMERALD} strokeWidth={1.2} strokeDasharray="4 3" />
          <line x1={442} y1={60} x2={442} y2={124} stroke={EMERALD} strokeWidth={1.2} strokeDasharray="4 3" />
          <line x1={376} y1={140} x2={396} y2={124} stroke={EMERALD} strokeWidth={1.2} strokeDasharray="4 3" />
          <line x1={396} y1={124} x2={442} y2={124} stroke={EMERALD} strokeWidth={1.2} strokeDasharray="4 3" />
          <line x1={442} y1={124} x2={462} y2={140} stroke={EMERALD} strokeWidth={1.2} strokeDasharray="4 3" />
          {showLabels && (
            <>
              <text x={419} y={175} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
                Hatszög alapú hasáb
              </text>
              <text x={419} y={191} textAnchor="middle" fontSize={10.5} fill={MUTED}>
                8 lap · 18 él · 12 csúcs
              </text>
            </>
          )}
        </g>

        {footerLines.map((line, i) => (
          <text key={i} x={18} y={214 + i * 14} fontSize={10.5} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // variant === 'basic' vagy 'curved'
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* 1. Kocka */}
      <g>
        <polygon points="34,84 82,84 82,132 34,132" fill="rgba(79,70,229,0.12)" stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />
        <polygon points="34,84 52,68 100,68 82,84" fill="rgba(79,70,229,0.22)" stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />
        <polygon points="82,84 100,68 100,116 82,132" fill="rgba(79,70,229,0.16)" stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />
        <RightAngleMark vx={34} vy={132} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
        {showLabels && (
          <text x={67} y={156} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
            Kocka
          </text>
        )}
      </g>

      {/* 2. Téglatest */}
      <g>
        <polygon points="124,94 196,94 196,134 124,134" fill="rgba(124,58,237,0.12)" stroke={PURPLE} strokeWidth={2} strokeLinejoin="round" />
        <polygon points="124,94 144,76 216,76 196,94" fill="rgba(124,58,237,0.22)" stroke={PURPLE} strokeWidth={2} strokeLinejoin="round" />
        <polygon points="196,94 216,76 216,116 196,134" fill="rgba(124,58,237,0.16)" stroke={PURPLE} strokeWidth={2} strokeLinejoin="round" />
        <RightAngleMark vx={124} vy={134} ux={1} uy={0} wx={0} wy={-1} r={9} color={EMERALD} />
        {showLabels && (
          <text x={170} y={156} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
            Téglatest
          </text>
        )}
      </g>

      {/* 3. Gúla */}
      <g>
        <polygon points="244,134 294,134 310,118 260,118" fill="rgba(217,119,6,0.1)" stroke={AMBER} strokeWidth={1.6} strokeLinejoin="round" />
        <line x1={277} y1={64} x2={244} y2={134} stroke={AMBER} strokeWidth={2} />
        <line x1={277} y1={64} x2={294} y2={134} stroke={AMBER} strokeWidth={2} />
        <line x1={277} y1={64} x2={310} y2={118} stroke={AMBER} strokeWidth={2} />
        <line x1={277} y1={64} x2={260} y2={118} stroke={AMBER} strokeWidth={1.3} strokeDasharray="3 3" />
        {showLabels && (
          <text x={277} y={156} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
            Gúla
          </text>
        )}
      </g>

      {/* 4. Henger */}
      <g>
        <path
          d="M 340 74 L 340 128 A 24 9 0 0 0 388 128 L 388 74"
          fill="rgba(5,150,105,0.13)"
          stroke={EMERALD}
          strokeWidth={2}
        />
        <ellipse cx={364} cy={74} rx={24} ry={9} fill="rgba(5,150,105,0.22)" stroke={EMERALD} strokeWidth={2} />
        <path d="M 340 128 A 24 9 0 0 1 388 128" fill="none" stroke={EMERALD} strokeWidth={1.2} strokeDasharray="3 3" />
        {showLabels && (
          <text x={364} y={156} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
            Henger
          </text>
        )}
      </g>

      {/* 5. Kúp */}
      <g>
        <path d="M 412 128 A 22 8 0 0 0 456 128 L 434 62 Z" fill="rgba(225,29,72,0.12)" stroke={ROSE} strokeWidth={2} strokeLinejoin="round" />
        <path d="M 412 128 A 22 8 0 0 1 456 128" fill="none" stroke={ROSE} strokeWidth={1.2} strokeDasharray="3 3" />
        {showLabels && (
          <text x={434} y={156} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
            Kúp
          </text>
        )}
      </g>

      {/* 6. Gömb */}
      <g>
        <circle cx={496} cy={104} r={28} fill="rgba(79,70,229,0.11)" stroke={INDIGO} strokeWidth={2} />
        <ellipse cx={496} cy={104} rx={28} ry={9} fill="none" stroke={INDIGO} strokeWidth={1.3} strokeDasharray="4 3" />
        {showLabels && (
          <text x={496} y={156} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
            Gömb
          </text>
        )}
      </g>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={208 + i * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

export interface NetCell {
  col: number;
  row: number;
  label?: string;
  tone?: 'base' | 'accent' | 'rose' | 'emerald' | 'amber';
  wScale?: number;
  hScale?: number;
}

const CELL_FILLS: Record<NonNullable<NetCell['tone']>, string> = {
  base: 'rgba(79,70,229,0.10)',
  accent: 'rgba(124,58,237,0.18)',
  rose: 'rgba(225,29,72,0.16)',
  emerald: 'rgba(5,150,105,0.17)',
  amber: 'rgba(217,119,6,0.16)',
};

/**
 * 2. Kocka- és téglatestháló (28 px-nél nagyobb cellákkal + RightAngleMark).
 */
export function CubeAndCuboidNetFigure({
  cells,
  cellSize = 36,
  title = 'A kocka testhálója',
  footer = 'A zölddel jelölt lapok összehajtás után pontosan egymással szemben helyezkednek el.',
  ariaLabel = 'Kocka vagy téglatest kiterített hálója',
  showRightAngle = true,
  maxWidth = 420,
}: {
  cells: NetCell[];
  cellSize?: number;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  showRightAngle?: boolean;
  maxWidth?: number;
}) {
  const minC = Math.min(...cells.map((c) => c.col));
  const maxRight = Math.max(...cells.map((c) => c.col + (c.wScale ?? 1)));
  const minR = Math.min(...cells.map((c) => c.row));
  const maxBottom = Math.max(...cells.map((c) => c.row + (c.hScale ?? 1)));

  const safeCell = Math.max(28, cellSize);
  const spanC = maxRight - minC;
  const spanR = maxBottom - minR;
  const W = Math.max(460, Math.ceil(spanC * safeCell + 100));
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = Math.max(200, Math.ceil(spanR * safeCell + 84)) + footerExtra;
  const originX = (W - spanC * safeCell) / 2;
  const originY = 44;

  const firstCell = cells[0];
  const rx = originX + (firstCell.col - minC) * safeCell;
  const ry = originY + (firstCell.row - minR) * safeCell;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {cells.map((c, idx) => {
        const w = safeCell * (c.wScale ?? 1);
        const h = safeCell * (c.hScale ?? 1);
        const x = originX + (c.col - minC) * safeCell;
        const y = originY + (c.row - minR) * safeCell;
        const fill = CELL_FILLS[c.tone ?? 'base'];
        return (
          <g key={`${c.col}-${c.row}-${idx}`}>
            <polygon
              points={`${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h}`}
              fill={fill}
              stroke={INDIGO}
              strokeWidth={1.8}
              strokeLinejoin="round"
            />
            {c.label && (
              <text
                x={x + w / 2}
                y={y + h / 2 + 5}
                textAnchor="middle"
                fontSize={c.label.length > 4 ? 10.5 : c.label.length > 2 ? 12 : 14}
                fontWeight={700}
                fill={c.tone === 'rose' ? ROSE : c.tone === 'emerald' ? EMERALD : SLATE}
              >
                {c.label}
              </text>
            )}
          </g>
        );
      })}

      {showRightAngle && (
        <RightAngleMark vx={rx} vy={ry} ux={1} uy={0} wx={0} wy={1} r={10} color={EMERALD} />
      )}

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={H - 14 - (footerLines.length - 1 - i) * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 3. Kiskocka-építmény izometrikus 3D-s ábrája (back-to-front festőalgoritmus).
 * `heights[r][c]`: az r. sor (hátrafelé->előrefelé) és c. oszlop (balról->jobbra) oszlopmagassága.
 */
export function UnitCubeStackFigure({
  heights,
  cubeSize = 24,
  title = 'Kiskocka-építmény',
  footer = 'Számold meg a kiskockákat rétegenként vagy oszloponként!',
  ariaLabel = 'Egységkockákból álló háromdimenziós építmény',
  showLayerHint = false,
  showRightAngleOnCard = false,
  maxWidth = 380,
}: {
  heights: number[][];
  cubeSize?: number;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  showLayerHint?: boolean;
  showRightAngleOnCard?: boolean;
  maxWidth?: number;
}) {
  const rows = heights.length;
  const cols = Math.max(1, ...heights.map((r) => r.length));
  const maxH = Math.max(1, ...heights.flat());

  // Izometrikus vetítés: +col (jobbra-le), +row (balra-le), +z (felfelé)
  const dx = cubeSize * 0.866;
  const dy = cubeSize * 0.5;
  const dz = cubeSize;

  const proj = (c: number, r: number, z: number) => ({
    x: (c - r) * dx,
    y: (c + r) * dy - z * dz,
  });

  // Határolódoboz kiszámítása minden nem-üres kocka csúcsából
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  const cubes: { r: number; c: number; z: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < (heights[r]?.length ?? 0); c++) {
      const h = heights[r][c];
      for (let z = 0; z < h; z++) {
        cubes.push({ r, c, z });
        for (const dc of [0, 1]) {
          for (const dr of [0, 1]) {
            for (const dzz of [0, 1]) {
              const p = proj(c + dc, r + dr, z + dzz);
              if (p.x < minX) minX = p.x;
              if (p.x > maxX) maxX = p.x;
              if (p.y < minY) minY = p.y;
              if (p.y > maxY) maxY = p.y;
            }
          }
        }
      }
    }
  }

  if (!Number.isFinite(minX)) {
    minX = -cubeSize;
    maxX = cubeSize;
    minY = -cubeSize;
    maxY = cubeSize;
  }

  // Festősorrend: kisebb (r + c) hátul van, azonos (r + c)-n belül alulról felfelé
  cubes.sort((a, b) => a.r + a.c - (b.r + b.c) || a.z - b.z);

  const shapeW = maxX - minX;
  const shapeH = maxY - minY;
  const W = Math.max(420, Math.ceil(shapeW + 90));
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = Math.max(210, Math.ceil(shapeH + 92)) + footerExtra;
  const ox = (W - shapeW) / 2 - minX;
  const oy = 42 - minY;

  const ptStr = (p: { x: number; y: number }) => `${(ox + p.x).toFixed(1)},${(oy + p.y).toFixed(1)}`;
  const frontScreenX = ox + proj(cols, rows, 0).x;
  const leftLabelX = Math.max(106, Math.min(W - 120, frontScreenX - 18));
  const rightLabelX = Math.max(leftLabelX + 36, Math.min(W - 76, frontScreenX + 18));
  const labelY = H - 34 - footerExtra;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {cubes.map(({ r, c, z }) => {
        const p001 = proj(c, r, z + 1);
        const p101 = proj(c + 1, r, z + 1);
        const p111 = proj(c + 1, r + 1, z + 1);
        const p011 = proj(c, r + 1, z + 1);
        const p010 = proj(c, r + 1, z);
        const p110 = proj(c + 1, r + 1, z);
        const p100 = proj(c + 1, r, z);

        const topFill = z === maxH - 1 && showLayerHint ? '#fde68a' : '#eef2ff';
        const leftFill = z === 0 && showLayerHint ? '#a7f3d0' : '#c7d2fe';
        const rightFill = z === 0 && showLayerHint ? '#6ee7b7' : '#a5b4fc';

        return (
          <g key={`cube-${r}-${c}-${z}`}>
            {/* Felső lap */}
            <polygon
              points={`${ptStr(p001)} ${ptStr(p101)} ${ptStr(p111)} ${ptStr(p011)}`}
              fill={topFill}
              stroke={INDIGO}
              strokeWidth={1.35}
              strokeLinejoin="round"
            />
            {/* Bal-elülső lap (r+1 oldal) */}
            <polygon
              points={`${ptStr(p011)} ${ptStr(p111)} ${ptStr(p110)} ${ptStr(p010)}`}
              fill={leftFill}
              stroke={INDIGO}
              strokeWidth={1.35}
              strokeLinejoin="round"
            />
            {/* Jobb-elülső lap (c+1 oldal) */}
            <polygon
              points={`${ptStr(p111)} ${ptStr(p101)} ${ptStr(p100)} ${ptStr(p110)}`}
              fill={rightFill}
              stroke={INDIGO}
              strokeWidth={1.35}
              strokeLinejoin="round"
            />
          </g>
        );
      })}

      {/* Iránycímkék: Elölről / Oldalról (vízszintesen elválasztva, min. 36 px rés) */}
      <text x={leftLabelX} y={labelY} textAnchor="end" fontSize={10.5} fontWeight={700} fill={ROSE}>
        Elölnézet iránya
      </text>
      <text x={rightLabelX} y={labelY} textAnchor="start" fontSize={10.5} fontWeight={700} fill={EMERALD}>
        Oldalnézet
      </text>

      {showRightAngleOnCard && (
        <RightAngleMark vx={W - 24} vy={26} ux={-1} uy={0} wx={0} wy={1} r={9} color={EMERALD} />
      )}

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={H - 13 - (footerLines.length - 1 - i) * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

export interface ViewPanel {
  label: string;
  /** 2D rács: 1 = kitöltött négyzet, 0 = üres. Felülről lefelé sorok. */
  grid: number[][];
  tone?: 'indigo' | 'emerald' | 'purple' | 'amber';
}

const VIEW_TONES: Record<NonNullable<ViewPanel['tone']>, { fill: string; stroke: string }> = {
  indigo: { fill: 'rgba(79,70,229,0.22)', stroke: INDIGO },
  emerald: { fill: 'rgba(5,150,105,0.22)', stroke: EMERALD },
  purple: { fill: 'rgba(124,58,237,0.22)', stroke: PURPLE },
  amber: { fill: 'rgba(217,119,6,0.22)', stroke: AMBER },
};

/**
 * 4. Három ortogonális nézet (Elölnézet, Oldalnézet, Felülnézet) vagy választható nézet-panelek.
 */
export function OrthogonalViewsFigure({
  panels,
  cellSize = 26,
  title = 'Az építmény nézetei',
  footer = 'Minden nézet egy adott irányból látható sziluettet (négyzethálós képet) mutat.',
  ariaLabel = 'Kiskocka-építmény elölnézete, oldalnézete és felülnézete',
  maxWidth = 520,
}: {
  panels: ViewPanel[];
  cellSize?: number;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const safeCell = Math.max(26, cellSize);
  const maxRows = Math.max(1, ...panels.map((p) => p.grid.length));
  const panelSlots = panels.map((p) => {
    const gridW = Math.max(1, ...p.grid.map((r) => r.length)) * safeCell;
    const labelEstW = Math.ceil(p.label.length * 6.5);
    return { gridW, slotW: Math.max(gridW, labelEstW) };
  });
  const gap = 28;
  const totalPanelsW = panelSlots.reduce((a, s) => a + s.slotW, 0) + gap * Math.max(0, panels.length - 1);
  const W = Math.max(460, totalPanelsW + 64);
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = Math.max(185, maxRows * safeCell + 98) + footerExtra;

  let curX = (W - totalPanelsW) / 2;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {panels.map((panel, pIdx) => {
        const rows = panel.grid.length;
        const cols = Math.max(1, ...panel.grid.map((r) => r.length));
        const pw = cols * safeCell;
        const ph = rows * safeCell;
        const slotW = panelSlots[pIdx].slotW;
        const px = curX + (slotW - pw) / 2;
        const labelX = curX + slotW / 2;
        const py = 54 + (maxRows - rows) * safeCell;
        const palette = VIEW_TONES[panel.tone ?? 'indigo'];
        curX += slotW + gap;

        return (
          <g key={`${panel.label}-${pIdx}`}>
            <text x={labelX} y={44} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
              {panel.label}
            </text>

            {/* Halvány háttérrács vonalakkal (nem <=24 rect!) */}
            {Array.from({ length: cols + 1 }).map((_, ci) => (
              <line
                key={`vg-${ci}`}
                x1={px + ci * safeCell}
                y1={py}
                x2={px + ci * safeCell}
                y2={py + ph}
                stroke={BORDER}
                strokeWidth={1}
              />
            ))}
            {Array.from({ length: rows + 1 }).map((_, ri) => (
              <line
                key={`hg-${ri}`}
                x1={px}
                y1={py + ri * safeCell}
                x2={px + pw}
                y2={py + ri * safeCell}
                stroke={BORDER}
                strokeWidth={1}
              />
            ))}

            {/* Kitöltött cellák polygonnal */}
            {panel.grid.map((rowArr, ri) =>
              rowArr.map((val, ci) => {
                if (!val) return null;
                const cx = px + ci * safeCell;
                const cy = py + ri * safeCell;
                return (
                  <polygon
                    key={`cell-${ri}-${ci}`}
                    points={`${cx},${cy} ${cx + safeCell},${cy} ${cx + safeCell},${cy + safeCell} ${cx},${cy + safeCell}`}
                    fill={palette.fill}
                    stroke={palette.stroke}
                    strokeWidth={1.8}
                    strokeLinejoin="round"
                  />
                );
              }),
            )}

            {pIdx === 0 && (
              <RightAngleMark vx={px} vy={py + ph} ux={1} uy={0} wx={0} wy={-1} r={9} color={EMERALD} />
            )}
          </g>
        );
      })}

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={H - 13 - (footerLines.length - 1 - i) * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}
