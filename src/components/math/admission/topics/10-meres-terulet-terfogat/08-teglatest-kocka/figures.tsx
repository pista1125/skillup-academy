/** 10.8 Téglatest és kocka felszíne és térfogata – egyedi SVG-ábrák (szigorúan nyílmentes). */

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
 * 1. Téglatest (a, b, c) és/vagy kocka (a) élei szaggatott láthatatlan élekkel és derékszög-jelöléssel.
 */
export function CuboidDimensionsFigure({
  mode = 'both',
  aLabel = 'a',
  bLabel = 'b',
  cLabel = 'c',
  cubeEdgeLabel = 'a',
  title = 'A téglatest és a kocka élei',
  footer = 'Az elülső lap derékszögei és a három különböző irányú él (a, b, c).',
  ariaLabel = 'Téglatest és kocka méretekkel és szaggatott rejtett élekkel',
  maxWidth = 480,
}: {
  mode?: 'both' | 'cuboid' | 'cube';
  aLabel?: string;
  bLabel?: string;
  cLabel?: string;
  cubeEdgeLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = mode === 'both' ? 480 : 420;
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = 224 + footerExtra;

  const drawCuboid = (ox: number, oy: number, w: number, h: number, dx: number, dy: number, color: string) => {
    // Elülső lap: (ox, oy) bal felső -> (ox+w, oy+h) jobb alsó
    // Hátsó lap eltolva (+dx, -dy)
    const fTL = { x: ox, y: oy };
    const fTR = { x: ox + w, y: oy };
    const fBR = { x: ox + w, y: oy + h };
    const fBL = { x: ox, y: oy + h };

    const bTL = { x: ox + dx, y: oy - dy };
    const bTR = { x: ox + w + dx, y: oy - dy };
    const bBR = { x: ox + w + dx, y: oy + h - dy };
    const bBL = { x: ox + dx, y: oy + h - dy };

    return (
      <g>
        {/* Rejtett élek */}
        <line x1={fBL.x} y1={fBL.y} x2={bBL.x} y2={bBL.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
        <line x1={bBL.x} y1={bBL.y} x2={bTL.x} y2={bTL.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
        <line x1={bBL.x} y1={bBL.y} x2={bBR.x} y2={bBR.y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />

        {/* Látható lapok */}
        <polygon
          points={`${fTL.x},${fTL.y} ${fTR.x},${fTR.y} ${fBR.x},${fBR.y} ${fBL.x},${fBL.y}`}
          fill="rgba(79,70,229,0.10)"
          stroke={color}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <polygon
          points={`${fTL.x},${fTL.y} ${bTL.x},${bTL.y} ${bTR.x},${bTR.y} ${fTR.x},${fTR.y}`}
          fill="rgba(79,70,229,0.18)"
          stroke={color}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <polygon
          points={`${fTR.x},${fTR.y} ${bTR.x},${bTR.y} ${bBR.x},${bBR.y} ${fBR.x},${fBR.y}`}
          fill="rgba(79,70,229,0.14)"
          stroke={color}
          strokeWidth={2}
          strokeLinejoin="round"
        />

        <RightAngleMark vx={fBL.x} vy={fBL.y} ux={1} uy={0} wx={0} wy={-1} r={11} color={EMERALD} />
      </g>
    );
  };

  if (mode === 'cuboid') {
    const ox = 124;
    const oy = 84;
    const w = 136;
    const h = 84;
    const dx = 46;
    const dy = 28;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
        {drawCuboid(ox, oy, w, h, dx, dy, INDIGO)}
        <text x={ox + w / 2} y={oy + h + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={INDIGO}>
          {aLabel}
        </text>
        <text x={ox + w + dx / 2 + 12} y={oy + h - dy / 2 + 12} fontSize={13} fontWeight={700} fill={PURPLE}>
          {bLabel}
        </text>
        <text x={ox + w + dx + 10} y={oy + h / 2 - dy / 2 + 4} fontSize={13} fontWeight={700} fill={ROSE}>
          {cLabel}
        </text>
        {footerLines.map((line, i) => (
          <text key={i} x={18} y={208 + i * 14} fontSize={10.5} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  if (mode === 'cube') {
    const ox = 146;
    const oy = 82;
    const s = 88;
    const dx = 36;
    const dy = 26;
    return (
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
        <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
        <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
          {title}
        </text>
        {drawCuboid(ox, oy, s, s, dx, dy, PURPLE)}
        <text x={ox + s / 2} y={oy + s + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={PURPLE}>
          {cubeEdgeLabel}
        </text>
        <text x={ox - 12} y={oy + s / 2 + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={PURPLE}>
          {cubeEdgeLabel}
        </text>
        {footerLines.map((line, i) => (
          <text key={i} x={18} y={208 + i * 14} fontSize={10.5} fill={MUTED}>
            {line}
          </text>
        ))}
      </svg>
    );
  }

  // mode === 'both'
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Balra: Téglatest */}
      {drawCuboid(46, 84, 128, 82, 42, 26, INDIGO)}
      <text x={110} y={183} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
        {aLabel}
      </text>
      <text x={198} y={160} fontSize={12.5} fontWeight={700} fill={PURPLE}>
        {bLabel}
      </text>
      <text x={224} y={114} fontSize={12.5} fontWeight={700} fill={ROSE}>
        {cLabel}
      </text>

      {/* Jobbra: Kocka */}
      {drawCuboid(302, 82, 86, 86, 36, 24, PURPLE)}
      <text x={345} y={184} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        {cubeEdgeLabel}
      </text>
      <text x={290} y={128} textAnchor="end" fontSize={12.5} fontWeight={700} fill={PURPLE}>
        {cubeEdgeLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={208 + i * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 2. Téglatest / doboz kitöltése egységkockákkal rétegenként (4. és 6. osztályhoz).
 */
export function CuboidLayerCubesFigure({
  cols = 4,
  rows = 3,
  layers = 2,
  filledCols = 4,
  filledRows = 3,
  filledLayers = 2,
  showBoxOutline = true,
  title = 'Rétegenkénti számolás: hány kiskocka fér a dobozba?',
  footer = 'Az alsó rétegben 4 × 3 = 12 kiskocka van, és 2 réteg fér egymás fölé.',
  ariaLabel = 'Egységkockákkal részben vagy teljesen kitöltött téglatest doboz',
  maxWidth = 420,
}: {
  cols?: number;
  rows?: number;
  layers?: number;
  filledCols?: number;
  filledRows?: number;
  filledLayers?: number;
  showBoxOutline?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const s = 22;
  const dx = s * 0.866;
  const dy = s * 0.5;
  const dz = s;

  const proj = (c: number, r: number, z: number) => ({
    x: (c - r) * dx,
    y: (c + r) * dy - z * dz,
  });

  // Határoló doboz csúcsai
  const boxPts = [
    proj(0, 0, 0),
    proj(cols, 0, 0),
    proj(cols, rows, 0),
    proj(0, rows, 0),
    proj(0, 0, layers),
    proj(cols, 0, layers),
    proj(cols, rows, layers),
    proj(0, rows, layers),
  ];

  const minX = Math.min(...boxPts.map((p) => p.x));
  const maxX = Math.max(...boxPts.map((p) => p.x));
  const minY = Math.min(...boxPts.map((p) => p.y));
  const maxY = Math.max(...boxPts.map((p) => p.y));

  const W = Math.max(440, Math.ceil(maxX - minX + 180));
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = Math.max(220, Math.ceil(maxY - minY + 96)) + footerExtra;
  const ox = (W - 90 - (maxX - minX)) / 2 - minX;
  const oy = 42 - minY;
  const pt = (p: { x: number; y: number }) => `${(ox + p.x).toFixed(1)},${(oy + p.y).toFixed(1)}`;

  const cubes: { r: number; c: number; z: number }[] = [];
  for (let r = 0; r < filledRows; r++) {
    for (let c = 0; c < filledCols; c++) {
      for (let z = 0; z < filledLayers; z++) {
        cubes.push({ r, c, z });
      }
    }
  }
  cubes.sort((a, b) => a.r + a.c - (b.r + b.c) || a.z - b.z);

  const b000 = proj(0, 0, 0);
  const b100 = proj(cols, 0, 0);
  const b110 = proj(cols, rows, 0);
  const b010 = proj(0, rows, 0);
  const b001 = proj(0, 0, layers);
  const b101 = proj(cols, 0, layers);
  const b111 = proj(cols, rows, layers);
  const b011 = proj(0, rows, layers);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {showBoxOutline && (
        <g stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" fill="none">
          <line x1={ox + b000.x} y1={oy + b000.y} x2={ox + b100.x} y2={oy + b100.y} />
          <line x1={ox + b000.x} y1={oy + b000.y} x2={ox + b010.x} y2={oy + b010.y} />
          <line x1={ox + b000.x} y1={oy + b000.y} x2={ox + b001.x} y2={oy + b001.y} />
        </g>
      )}

      {cubes.map(({ r, c, z }) => {
        const p001 = proj(c, r, z + 1);
        const p101 = proj(c + 1, r, z + 1);
        const p111 = proj(c + 1, r + 1, z + 1);
        const p011 = proj(c, r + 1, z + 1);
        const p010 = proj(c, r + 1, z);
        const p110 = proj(c + 1, r + 1, z);
        const p100 = proj(c + 1, r, z);

        const isBottom = z === 0;
        const topFill = isBottom ? '#fef3c7' : '#eef2ff';
        const leftFill = isBottom ? '#fcd34d' : '#c7d2fe';
        const rightFill = isBottom ? '#f59e0b' : '#a5b4fc';

        return (
          <g key={`bc-${r}-${c}-${z}`}>
            <polygon
              points={`${pt(p001)} ${pt(p101)} ${pt(p111)} ${pt(p011)}`}
              fill={topFill}
              stroke={INDIGO}
              strokeWidth={1.2}
              strokeLinejoin="round"
            />
            <polygon
              points={`${pt(p011)} ${pt(p111)} ${pt(p110)} ${pt(p010)}`}
              fill={leftFill}
              stroke={INDIGO}
              strokeWidth={1.2}
              strokeLinejoin="round"
            />
            <polygon
              points={`${pt(p111)} ${pt(p101)} ${pt(p100)} ${pt(p110)}`}
              fill={rightFill}
              stroke={INDIGO}
              strokeWidth={1.2}
              strokeLinejoin="round"
            />
          </g>
        );
      })}

      {showBoxOutline && (
        <g stroke={SLATE} strokeWidth={1.6} fill="none">
          <polyline points={`${pt(b010)} ${pt(b110)} ${pt(b100)}`} />
          <polyline points={`${pt(b001)} ${pt(b101)} ${pt(b111)} ${pt(b011)} ${pt(b001)}`} />
          <line x1={ox + b010.x} y1={oy + b010.y} x2={ox + b011.x} y2={oy + b011.y} />
          <line x1={ox + b110.x} y1={oy + b110.y} x2={ox + b111.x} y2={oy + b111.y} />
          <line x1={ox + b100.x} y1={oy + b100.y} x2={ox + b101.x} y2={oy + b101.y} />
        </g>
      )}

      {/* Méretcímkék */}
      <text x={(ox + b010.x + ox + b110.x) / 2 - 10} y={(oy + b010.y + oy + b110.y) / 2 + 16} textAnchor="end" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {rows} db
      </text>
      <text x={(ox + b110.x + ox + b100.x) / 2 + 10} y={(oy + b110.y + oy + b100.y) / 2 + 16} fontSize={11.5} fontWeight={700} fill={PURPLE}>
        {cols} db
      </text>
      <text x={ox + b100.x + 12} y={(oy + b100.y + oy + b101.y) / 2 + 4} fontSize={11.5} fontWeight={700} fill={ROSE}>
        {layers} réteg
      </text>

      {/* Egységkocka egy négyzetlapja derékszög-jelöléssel */}
      <g>
        <text x={W - 49} y={53} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
          1 lap
        </text>
        <polygon
          points={`${W - 66},60 ${W - 32},60 ${W - 32},94 ${W - 66},94`}
          fill="rgba(254,243,199,0.7)"
          stroke={INDIGO}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        <RightAngleMark vx={W - 66} vy={94} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
      </g>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={H - 13 - (footerLines.length - 1 - i) * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 3. A téglatest 3 egybevágó lappárja (kiterített hálón, színkódolva és derékszög-jelöléssel).
 */
export function CuboidSurfacePairsFigure({
  aLabel = 'a = 5',
  bLabel = 'b = 3',
  cLabel = 'c = 2',
  openTop = false,
  title = 'A téglatest felszíne: 3 pár egybevágó téglalap',
  footer = 'A = 2 · (a·b + a·c + b·c) — minden színből pontosan kettő van!',
  ariaLabel = 'A téglatest kiterített hálója a három színkódolt egybevágó lappárral',
  maxWidth = 480,
}: {
  aLabel?: string;
  bLabel?: string;
  cLabel?: string;
  openTop?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 480;
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = 250 + footerExtra;
  // Szélességek: b=52, a=86, b=52, a=86 (össz 276); magasság: c=40, b=52? Inkább:
  // Középső sáv (magasság c = 48): [b=52] [a=88] [b=52] [a=88]
  // Felül és alul az [a=88] felett/alatt: [a=88 × b=52]
  const aW = 88;
  const bW = 52;
  const cH = 48;
  const x0 = 96;
  const yMid = 96;

  const faces: { x: number; y: number; w: number; h: number; fill: string; stroke: string; text: string; faded?: boolean }[] = [
    // Felső alaplap (a × b)
    {
      x: x0 + bW,
      y: yMid - bW,
      w: aW,
      h: bW,
      fill: openTop ? 'rgba(148,163,184,0.12)' : 'rgba(5,150,105,0.18)',
      stroke: openTop ? MUTED : EMERALD,
      text: openTop ? '(nyitott)' : `${aLabel.split('=')[0].trim()}·${bLabel.split('=')[0].trim()}`,
      faded: openTop,
    },
    // Alsó alaplap (a × b)
    {
      x: x0 + bW,
      y: yMid + cH,
      w: aW,
      h: bW,
      fill: 'rgba(5,150,105,0.18)',
      stroke: EMERALD,
      text: `${aLabel.split('=')[0].trim()}·${bLabel.split('=')[0].trim()}`,
    },
    // Bal oldallap (b × c)
    {
      x: x0,
      y: yMid,
      w: bW,
      h: cH,
      fill: 'rgba(217,119,6,0.18)',
      stroke: AMBER,
      text: `${bLabel.split('=')[0].trim()}·${cLabel.split('=')[0].trim()}`,
    },
    // Elülső lap (a × c)
    {
      x: x0 + bW,
      y: yMid,
      w: aW,
      h: cH,
      fill: 'rgba(79,70,229,0.16)',
      stroke: INDIGO,
      text: `${aLabel.split('=')[0].trim()}·${cLabel.split('=')[0].trim()}`,
    },
    // Jobb oldallap (b × c)
    {
      x: x0 + bW + aW,
      y: yMid,
      w: bW,
      h: cH,
      fill: 'rgba(217,119,6,0.18)',
      stroke: AMBER,
      text: `${bLabel.split('=')[0].trim()}·${cLabel.split('=')[0].trim()}`,
    },
    // Hátsó lap (a × c)
    {
      x: x0 + bW + aW + bW,
      y: yMid,
      w: aW,
      h: cH,
      fill: 'rgba(79,70,229,0.16)',
      stroke: INDIGO,
      text: `${aLabel.split('=')[0].trim()}·${cLabel.split('=')[0].trim()}`,
    },
  ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {faces.map((f, idx) => (
        <g key={idx}>
          <polygon
            points={`${f.x},${f.y} ${f.x + f.w},${f.y} ${f.x + f.w},${f.y + f.h} ${f.x},${f.y + f.h}`}
            fill={f.fill}
            stroke={f.stroke}
            strokeWidth={1.8}
            strokeDasharray={f.faded ? '4 3' : undefined}
            strokeLinejoin="round"
          />
          <text
            x={f.x + f.w / 2}
            y={f.y + f.h / 2 + 4}
            textAnchor="middle"
            fontSize={f.faded ? 10.5 : 12.5}
            fontWeight={700}
            fill={f.stroke}
          >
            {f.text}
          </text>
        </g>
      ))}

      <RightAngleMark vx={x0 + bW} vy={yMid + cH} ux={1} uy={0} wx={0} wy={1} r={10} color={EMERALD} />

      {/* Élfeliratok */}
      <text x={x0 + bW + aW / 2} y={yMid + cH + bW + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        {aLabel}
      </text>
      <text x={x0 + bW / 2} y={yMid - 7} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={AMBER}>
        {bLabel}
      </text>
      <text x={x0 - 8} y={yMid + cH / 2 + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={ROSE}>
        {cLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={H - 13 - (footerLines.length - 1 - i) * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 4. Egybevágó kockákból / hasábokból ragasztott összetett test (8. osztályos felvételi #9).
 */
export function GluedCubeCompositeFigure({
  heights,
  cubeEdgeLabel = '2 cm',
  highlightRemovedCorner = false,
  title = 'Ragasztott kockákból álló összetett test',
  footer = 'Minden ragasztásnál 2 összefekvő négyzetlap tűnik el a felszínből!',
  ariaLabel = 'Egybevágó kiskockákból ragasztott háromdimenziós test',
  maxWidth = 380,
}: {
  heights: number[][];
  cubeEdgeLabel?: string;
  highlightRemovedCorner?: boolean;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const rows = heights.length;
  const s = 24;
  const dx = s * 0.866;
  const dy = s * 0.5;
  const dz = s;

  const proj = (c: number, r: number, z: number) => ({
    x: (c - r) * dx,
    y: (c + r) * dy - z * dz,
  });

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  const cubes: { r: number; c: number; z: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < (heights[r]?.length ?? 0); c++) {
      for (let z = 0; z < heights[r][c]; z++) {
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

  cubes.sort((a, b) => a.r + a.c - (b.r + b.c) || a.z - b.z);

  const shapeW = maxX - minX;
  const shapeH = maxY - minY;
  const W = Math.max(430, Math.ceil(shapeW + 180));
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = Math.max(210, Math.ceil(shapeH + 92)) + footerExtra;
  const ox = (W - 90 - shapeW) / 2 - minX;
  const oy = 42 - minY;
  const pt = (p: { x: number; y: number }) => `${(ox + p.x).toFixed(1)},${(oy + p.y).toFixed(1)}`;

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

        const isHighlight = highlightRemovedCorner && z === 1 && r === 1 && c === 0;
        const topFill = isHighlight ? '#fecdd3' : '#eef2ff';
        const leftFill = isHighlight ? '#fda4af' : '#c7d2fe';
        const rightFill = isHighlight ? '#fb7185' : '#a5b4fc';

        return (
          <g key={`gc-${r}-${c}-${z}`}>
            <polygon points={`${pt(p001)} ${pt(p101)} ${pt(p111)} ${pt(p011)}`} fill={topFill} stroke={INDIGO} strokeWidth={1.4} strokeLinejoin="round" />
            <polygon points={`${pt(p011)} ${pt(p111)} ${pt(p110)} ${pt(p010)}`} fill={leftFill} stroke={INDIGO} strokeWidth={1.4} strokeLinejoin="round" />
            <polygon points={`${pt(p111)} ${pt(p101)} ${pt(p100)} ${pt(p110)}`} fill={rightFill} stroke={INDIGO} strokeWidth={1.4} strokeLinejoin="round" />
          </g>
        );
      })}

      {/* Élfelirat */}
      <text x={24} y={H - 36 - footerExtra} fontSize={11.5} fontWeight={700} fill={INDIGO}>
        Egy kiskocka éle: {cubeEdgeLabel}
      </text>

      {/* Egy kiskocka négyzetlapja derékszög-jelöléssel */}
      <g>
        <text x={W - 49} y={53} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
          1 lap
        </text>
        <polygon
          points={`${W - 66},60 ${W - 32},60 ${W - 32},94 ${W - 66},94`}
          fill="rgba(79,70,229,0.10)"
          stroke={INDIGO}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        <RightAngleMark vx={W - 66} vy={94} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />
        <text x={W - 49} y={109} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={INDIGO}>
          {cubeEdgeLabel}
        </text>
      </g>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={H - 13 - (footerLines.length - 1 - i) * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}


/**
 * 5. Téglatest és kocka élösszege: 4(a + b + c) és 12a színkódolt élcsoportokkal.
 */
export function CuboidEdgeSumFigure({
  aLabel = '4 · a',
  bLabel = '4 · b',
  cLabel = '4 · c',
  cubeLabel = '12 · a',
  title = 'A téglatest és a kocka éleinek összege',
  footer = 'A téglatest 12 éle 3 négyes csoportba osztható: 4(a + b + c). A kocka mind a 12 éle egyenlő: 12a.',
  ariaLabel = 'Téglatest és kocka színkódolt élekkel az élösszeg kiszámításához',
  maxWidth = 500,
}: {
  aLabel?: string;
  bLabel?: string;
  cLabel?: string;
  cubeLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 500;
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = 228 + footerExtra;

  // Bal oldali téglatest
  const ox = 46;
  const oy = 84;
  const w = 132;
  const h = 80;
  const dx = 42;
  const dy = 26;

  // Jobb oldali kocka
  const cx = 318;
  const cy = 82;
  const s = 82;
  const cdx = 34;
  const cdy = 24;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Téglatest élei 3 színnel */}
      {/* 4 db a (vízszintes, INDIGO) */}
      <line x1={ox} y1={oy} x2={ox + w} y2={oy} stroke={INDIGO} strokeWidth={2.5} />
      <line x1={ox} y1={oy + h} x2={ox + w} y2={oy + h} stroke={INDIGO} strokeWidth={2.5} />
      <line x1={ox + dx} y1={oy - dy} x2={ox + w + dx} y2={oy - dy} stroke={INDIGO} strokeWidth={2.5} />
      <line x1={ox + dx} y1={oy + h - dy} x2={ox + w + dx} y2={oy + h - dy} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="4 3" />

      {/* 4 db b (mélység, PURPLE) */}
      <line x1={ox} y1={oy} x2={ox + dx} y2={oy - dy} stroke={PURPLE} strokeWidth={2.5} />
      <line x1={ox + w} y1={oy} x2={ox + w + dx} y2={oy - dy} stroke={PURPLE} strokeWidth={2.5} />
      <line x1={ox + w} y1={oy + h} x2={ox + w + dx} y2={oy + h - dy} stroke={PURPLE} strokeWidth={2.5} />
      <line x1={ox} y1={oy + h} x2={ox + dx} y2={oy + h - dy} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />

      {/* 4 db c (függőleges, ROSE) */}
      <line x1={ox} y1={oy} x2={ox} y2={oy + h} stroke={ROSE} strokeWidth={2.5} />
      <line x1={ox + w} y1={oy} x2={ox + w} y2={oy + h} stroke={ROSE} strokeWidth={2.5} />
      <line x1={ox + w + dx} y1={oy - dy} x2={ox + w + dx} y2={oy + h - dy} stroke={ROSE} strokeWidth={2.5} />
      <line x1={ox + dx} y1={oy - dy} x2={ox + dx} y2={oy + h - dy} stroke={ROSE} strokeWidth={1.6} strokeDasharray="4 3" />

      <RightAngleMark vx={ox} vy={oy + h} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

      <text x={ox + w / 2} y={oy + h + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {aLabel}
      </text>
      <text x={ox + w + dx / 2 + 12} y={oy + h - dy / 2 + 10} fontSize={12} fontWeight={700} fill={PURPLE}>
        {bLabel}
      </text>
      <text x={ox - 10} y={oy + h / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill={ROSE}>
        {cLabel}
      </text>

      {/* Jobbra: Kocka (minden éle EMERALD) */}
      <line x1={cx} y1={cy + s} x2={cx + cdx} y2={cy + s - cdy} stroke={EMERALD} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={cx + cdx} y1={cy - cdy} x2={cx + cdx} y2={cy + s - cdy} stroke={EMERALD} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={cx + cdx} y1={cy + s - cdy} x2={cx + s + cdx} y2={cy + s - cdy} stroke={EMERALD} strokeWidth={1.5} strokeDasharray="4 3" />

      <polygon points={`${cx},${cy} ${cx + s},${cy} ${cx + s},${cy + s} ${cx},${cy + s}`} fill="rgba(5,150,105,0.08)" stroke={EMERALD} strokeWidth={2.2} strokeLinejoin="round" />
      <polygon points={`${cx},${cy} ${cx + cdx},${cy - cdy} ${cx + s + cdx},${cy - cdy} ${cx + s},${cy}`} fill="rgba(5,150,105,0.14)" stroke={EMERALD} strokeWidth={2.2} strokeLinejoin="round" />
      <polygon points={`${cx + s},${cy} ${cx + s + cdx},${cy - cdy} ${cx + s + cdx},${cy + s - cdy} ${cx + s},${cy + s}`} fill="rgba(5,150,105,0.11)" stroke={EMERALD} strokeWidth={2.2} strokeLinejoin="round" />
      <RightAngleMark vx={cx} vy={cy + s} ux={1} uy={0} wx={0} wy={-1} r={10} color={INDIGO} />

      <text x={cx + s / 2} y={cy + s + 18} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={EMERALD}>
        {cubeLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={214 + i * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 6. Téglatest alakú akvárium / víztartály folyadékszinttel (V = a · b · h, 1 dm³ = 1 liter).
 */
export function WaterTankLevelFigure({
  aLabel = 'a = 5 dm',
  bLabel = 'b = 3 dm',
  cLabel = 'c = 4 dm',
  hLabel = 'h = 2,5 dm',
  title = 'Vízszint téglatest alakú tartályban (1 dm³ = 1 liter)',
  footer = 'A víz maga is egy téglatest: V(víz) = a · b · h, innen a vízmagasság h = V / (a · b).',
  ariaLabel = 'Téglatest alakú akvárium vízszinttel és méretekkel',
  maxWidth = 460,
}: {
  aLabel?: string;
  bLabel?: string;
  cLabel?: string;
  hLabel?: string;
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 460;
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = 236 + footerExtra;

  const ox = 112;
  const oy = 68;
  const w = 156;
  const totalH = 104;
  const waterH = 62;
  const dx = 52;
  const dy = 28;
  const wy = oy + totalH - waterH;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Rejtett hátsó élek */}
      <line x1={ox} y1={oy + totalH} x2={ox + dx} y2={oy + totalH - dy} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={ox + dx} y1={oy - dy} x2={ox + dx} y2={oy + totalH - dy} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={ox + dx} y1={oy + totalH - dy} x2={ox + w + dx} y2={oy + totalH - dy} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 3" />

      {/* Víztest */}
      <polygon
        points={`${ox},${wy} ${ox + w},${wy} ${ox + w},${oy + totalH} ${ox},${oy + totalH}`}
        fill="rgba(56,189,248,0.26)"
        stroke="#0284c7"
        strokeWidth={1.4}
      />
      <polygon
        points={`${ox + w},${wy} ${ox + w + dx},${wy - dy} ${ox + w + dx},${oy + totalH - dy} ${ox + w},${oy + totalH}`}
        fill="rgba(56,189,248,0.20)"
        stroke="#0284c7"
        strokeWidth={1.4}
      />
      <polygon
        points={`${ox},${wy} ${ox + dx},${wy - dy} ${ox + w + dx},${wy - dy} ${ox + w},${wy}`}
        fill="rgba(56,189,248,0.36)"
        stroke="#0284c7"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />

      {/* Akvárium kerete */}
      <polygon points={`${ox},${oy} ${ox + w},${oy} ${ox + w},${oy + totalH} ${ox},${oy + totalH}`} fill="none" stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />
      <polyline points={`${ox},${oy} ${ox + dx},${oy - dy} ${ox + w + dx},${oy - dy} ${ox + w},${oy}`} fill="none" stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />
      <polyline points={`${ox + w + dx},${oy - dy} ${ox + w + dx},${oy + totalH - dy} ${ox + w},${oy + totalH}`} fill="none" stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />

      <RightAngleMark vx={ox} vy={oy + totalH} ux={1} uy={0} wx={0} wy={-1} r={10} color={EMERALD} />

      <text x={ox + w / 2} y={oy + totalH + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        {aLabel}
      </text>
      <text x={ox + w + dx / 2 + 12} y={oy + totalH - dy / 2 + 12} fontSize={12} fontWeight={700} fill={PURPLE}>
        {bLabel}
      </text>
      <text x={ox + w + dx + 12} y={oy + totalH / 2 - dy / 2 + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        {cLabel}
      </text>
      <text x={ox - 10} y={wy + waterH / 2 + 4} textAnchor="end" fontSize={12} fontWeight={700} fill="#0284c7">
        {hLabel}
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={222 + i * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 7. Élhossz k-szoros növelésének hatása a felszínre (k²) és a térfogatra (k³).
 */
export function ScalingCubeComparisonFigure({
  title = 'Az él duplázása (k = 2): felszín 4-szeres, térfogat 8-szoros!',
  footer = 'Általánosan k-szoros élhossz esetén: felszín k²-szeres, térfogat k³-szoros.',
  ariaLabel = 'Két kocka összehasonlítása az él kétszerezésének hatásával a felszínre és a térfogatra',
  maxWidth = 500,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 500;
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = 228 + footerExtra;

  // Balra: kis kocka (s = 40)
  const lx = 74;
  const ly = 114;
  const s1 = 42;
  const dx1 = 18;
  const dy1 = 13;

  // Jobbra: 2x nagy kocka (s = 84)
  const rx = 270;
  const ry = 72;
  const s2 = 84;
  const dx2 = 36;
  const dy2 = 26;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Kis kocka */}
      <polygon points={`${lx},${ly} ${lx + s1},${ly} ${lx + s1},${ly + s1} ${lx},${ly + s1}`} fill="rgba(79,70,229,0.14)" stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />
      <polygon points={`${lx},${ly} ${lx + dx1},${ly - dy1} ${lx + s1 + dx1},${ly - dy1} ${lx + s1},${ly}`} fill="rgba(79,70,229,0.22)" stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />
      <polygon points={`${lx + s1},${ly} ${lx + s1 + dx1},${ly - dy1} ${lx + s1 + dx1},${ly + s1 - dy1} ${lx + s1},${ly + s1}`} fill="rgba(79,70,229,0.18)" stroke={INDIGO} strokeWidth={2} strokeLinejoin="round" />
      <RightAngleMark vx={lx} vy={ly + s1} ux={1} uy={0} wx={0} wy={-1} r={9} color={EMERALD} />
      <text x={lx + s1 / 2} y={ly + s1 + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        él = a
      </text>
      <text x={lx + s1 / 2} y={ly + s1 + 33} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        A = 6a² · V = a³
      </text>

      {/* Középen szöveges kiemelés */}
      <text x={202} y={108} textAnchor="middle" fontSize={12} fontWeight={700} fill={ROSE}>
        k = 2
      </text>
      <text x={202} y={126} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={EMERALD}>
        A: × 4
      </text>
      <text x={202} y={142} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        V: × 8
      </text>

      {/* Nagy kocka (2×2×2 osztással) */}
      <polygon points={`${rx},${ry} ${rx + s2},${ry} ${rx + s2},${ry + s2} ${rx},${ry + s2}`} fill="rgba(5,150,105,0.12)" stroke={EMERALD} strokeWidth={2} strokeLinejoin="round" />
      <polygon points={`${rx},${ry} ${rx + dx2},${ry - dy2} ${rx + s2 + dx2},${ry - dy2} ${rx + s2},${ry}`} fill="rgba(5,150,105,0.20)" stroke={EMERALD} strokeWidth={2} strokeLinejoin="round" />
      <polygon points={`${rx + s2},${ry} ${rx + s2 + dx2},${ry - dy2} ${rx + s2 + dx2},${ry + s2 - dy2} ${rx + s2},${ry + s2}`} fill="rgba(5,150,105,0.16)" stroke={EMERALD} strokeWidth={2} strokeLinejoin="round" />
      {/* Osztóvonalak az elülső, felső és jobb lapon */}
      <line x1={rx + s2 / 2} y1={ry} x2={rx + s2 / 2} y2={ry + s2} stroke={EMERALD} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={rx} y1={ry + s2 / 2} x2={rx + s2} y2={ry + s2 / 2} stroke={EMERALD} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={rx + s2 / 2} y1={ry} x2={rx + s2 / 2 + dx2} y2={ry - dy2} stroke={EMERALD} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={rx + dx2 / 2} y1={ry - dy2 / 2} x2={rx + s2 + dx2 / 2} y2={ry - dy2 / 2} stroke={EMERALD} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={rx + s2 + dx2 / 2} y1={ry - dy2 / 2} x2={rx + s2 + dx2 / 2} y2={ry + s2 - dy2 / 2} stroke={EMERALD} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={rx + s2} y1={ry + s2 / 2} x2={rx + s2 + dx2} y2={ry + s2 / 2 - dy2} stroke={EMERALD} strokeWidth={1.2} strokeDasharray="3 3" />

      <RightAngleMark vx={rx} vy={ry + s2} ux={1} uy={0} wx={0} wy={-1} r={10} color={INDIGO} />
      <text x={rx + s2 / 2} y={ry + s2 + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={EMERALD}>
        él = 2a
      </text>
      <text x={rx + s2 / 2} y={ry + s2 + 33} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        A = 4 · (6a²) · V = 8 · a³
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={214 + i * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}

/**
 * 8. Sarokkocka kivétele egy nagy kockából: 3 külső lap helyére 3 új belső lap kerül (felszín változatlan!).
 */
export function CornerCutoutSurfaceFigure({
  title = 'Sarokkocka kivágása: a térfogat csökken, a felszín VÁLTOZATLAN!',
  footer = '3 eltűnő külső négyzetlap helyett pontosan 3 új belső (zöld) négyzetlap nyílik meg: −3 + 3 = 0.',
  ariaLabel = 'Sarokkocka kivágása utáni felszínváltozás szemléltetése',
  maxWidth = 500,
}: {
  title?: string;
  footer?: string;
  ariaLabel?: string;
  maxWidth?: number;
}) {
  const W = 500;
  const footerLines = wrapFooterLines(footer, W);
  const footerExtra = Math.max(0, footerLines.length - 1) * 14;
  const H = 224 + footerExtra;

  // Balra: teljes 2×2-es kocka (egy elülső-jobb-felső sarok pirossal jelölve)
  const s = 38;
  const dx = 18;
  const dy = 12;
  const lx = 58;
  const ly = 72;

  // Jobbra: kivágott sarok 3 új zöld lappal
  const rx = 286;
  const ry = 72;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" style={{ maxWidth }} role="img" aria-label={ariaLabel}>
      <rect x={0} y={0} width={W} height={H} rx={10} fill="#ffffff" stroke={BORDER} strokeWidth={1.2} />
      <text x={18} y={24} fontSize={title.length * 7.2 > W - 36 ? 11.0 : 12.5} fontWeight={700} fill={SLATE}>
        {title}
      </text>

      {/* Balra: teljes kocka, kivágandó sarok pirossal */}
      <polygon points={`${lx},${ly} ${lx + 2 * s},${ly} ${lx + 2 * s},${ly + 2 * s} ${lx},${ly + 2 * s}`} fill="rgba(79,70,229,0.10)" stroke={INDIGO} strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points={`${lx},${ly} ${lx + 2 * dx},${ly - 2 * dy} ${lx + 2 * s + 2 * dx},${ly - 2 * dy} ${lx + 2 * s},${ly}`} fill="rgba(79,70,229,0.18)" stroke={INDIGO} strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points={`${lx + 2 * s},${ly} ${lx + 2 * s + 2 * dx},${ly - 2 * dy} ${lx + 2 * s + 2 * dx},${ly + 2 * s - 2 * dy} ${lx + 2 * s},${ly + 2 * s}`} fill="rgba(79,70,229,0.14)" stroke={INDIGO} strokeWidth={1.8} strokeLinejoin="round" />
      {/* Kivágandó jobb-felső-elülső sarokkocka (piros) */}
      <polygon points={`${lx + s},${ly} ${lx + 2 * s},${ly} ${lx + 2 * s},${ly + s} ${lx + s},${ly + s}`} fill="rgba(225,29,72,0.22)" stroke={ROSE} strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points={`${lx + s},${ly} ${lx + s + dx},${ly - dy} ${lx + 2 * s + dx},${ly - dy} ${lx + 2 * s},${ly}`} fill="rgba(225,29,72,0.30)" stroke={ROSE} strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points={`${lx + 2 * s},${ly} ${lx + 2 * s + dx},${ly - dy} ${lx + 2 * s + dx},${ly + s - dy} ${lx + 2 * s},${ly + s}`} fill="rgba(225,29,72,0.26)" stroke={ROSE} strokeWidth={1.8} strokeLinejoin="round" />
      <RightAngleMark vx={lx} vy={ly + 2 * s} ux={1} uy={0} wx={0} wy={-1} r={9} color={EMERALD} />
      <text x={lx + s} y={ly + 2 * s + 18} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        −3 külső lap (piros)
      </text>

      {/* Középen egyenlőség */}
      <text x={228} y={114} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        A változatlan
      </text>
      <text x={228} y={132} textAnchor="middle" fontSize={11} fill={EMERALD} fontWeight={700}>
        (−3 + 3 = 0)
      </text>

      {/* Jobbra: kivágott sarok, 3 új zöld belső lap */}
      <polygon points={`${rx},${ry} ${rx + s},${ry} ${rx + s},${ry + s} ${rx + 2 * s},${ry + s} ${rx + 2 * s},${ry + 2 * s} ${rx},${ry + 2 * s}`} fill="rgba(79,70,229,0.10)" stroke={INDIGO} strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points={`${rx},${ry} ${rx + 2 * dx},${ry - 2 * dy} ${rx + 2 * s + 2 * dx},${ry - 2 * dy} ${rx + 2 * s + dx},${ry - dy} ${rx + s + dx},${ry - dy} ${rx + s},${ry}`} fill="rgba(79,70,229,0.18)" stroke={INDIGO} strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points={`${rx + 2 * s},${ry + s} ${rx + 2 * s + dx},${ry + s - dy} ${rx + 2 * s + dx},${ry - dy} ${rx + 2 * s + 2 * dx},${ry - 2 * dy} ${rx + 2 * s + 2 * dx},${ry + 2 * s - 2 * dy} ${rx + 2 * s},${ry + 2 * s}`} fill="rgba(79,70,229,0.14)" stroke={INDIGO} strokeWidth={1.8} strokeLinejoin="round" />
      {/* 3 új belső zöld lap */}
      <polygon points={`${rx + s},${ry} ${rx + s + dx},${ry - dy} ${rx + s + dx},${ry + s - dy} ${rx + s},${ry + s}`} fill="rgba(5,150,105,0.24)" stroke={EMERALD} strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points={`${rx + s + dx},${ry - dy} ${rx + 2 * s + dx},${ry - dy} ${rx + 2 * s + dx},${ry + s - dy} ${rx + s + dx},${ry + s - dy}`} fill="rgba(5,150,105,0.18)" stroke={EMERALD} strokeWidth={1.8} strokeLinejoin="round" />
      <polygon points={`${rx + s},${ry + s} ${rx + s + dx},${ry + s - dy} ${rx + 2 * s + dx},${ry + s - dy} ${rx + 2 * s},${ry + s}`} fill="rgba(5,150,105,0.30)" stroke={EMERALD} strokeWidth={1.8} strokeLinejoin="round" />
      <RightAngleMark vx={rx} vy={ry + 2 * s} ux={1} uy={0} wx={0} wy={-1} r={9} color={EMERALD} />
      <text x={rx + s} y={ry + 2 * s + 18} textAnchor="middle" fontSize={11} fontWeight={700} fill={EMERALD}>
        +3 új belső lap (zöld)
      </text>

      {footerLines.map((line, i) => (
        <text key={i} x={18} y={210 + i * 14} fontSize={10.5} fill={MUTED}>
          {line}
        </text>
      ))}
    </svg>
  );
}
