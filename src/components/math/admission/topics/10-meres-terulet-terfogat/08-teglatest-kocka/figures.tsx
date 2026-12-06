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
