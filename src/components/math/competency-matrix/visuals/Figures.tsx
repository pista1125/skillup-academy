import React from 'react';

// Általános síkidom- és testábrák a 4. és 8. osztályos kompetenciafeladatokhoz.
// Koordináták egységekben; a síkábrán az y tengely felfelé nő (origó bal alul).
// Minden ábra legfeljebb 480 px széles.

type Pt = [number, number];

const INK = '#0f172a';
const LINE = '#1e40af';
const FILL = '#dbeafe';

const halo = { paintOrder: 'stroke' as const, stroke: 'white', strokeWidth: 4, strokeLinejoin: 'round' as const };

/**
 * Általános síkábra.
 * shapes elemei (kind szerint):
 *  - polygon: { points: [[x,y],...], fill?, stroke?, dashed?, label? }
 *  - circle:  { c: [x,y], r, fill?, stroke?, dashed? }
 *  - sector:  { c: [x,y], r, start, end (fok, +x-től az óramutatóval ellentétesen), fill? }
 *  - line:    { from, to, color?, dashed?, arrow?, width? }
 *  - point:   { at, label?, color? }
 *  - text:    { at, text, size?, anchor?, color?, bold? }
 *  - dim:     { from, to, text, offset? (egység, + = a from→to iránytól balra) }
 *  - rightAngle: { at, d1: [dx,dy], d2: [dx,dy] }  — magyar jelölés: negyedkörív + pont
 */
export function Figure({ width = 10, height = 6, grid = false, shapes = [] }: { width?: number; height?: number; grid?: boolean | 'dots'; shapes?: any[] }) {
  const w = Number.isFinite(width) && width > 0 ? width : 10;
  const h = Number.isFinite(height) && height > 0 ? height : 6;
  const pad = 34;
  const s = Math.max(14, Math.min(40, (480 - pad * 2) / w));
  const W = w * s + pad * 2;
  const H = h * s + pad * 2;
  const P = ([x, y]: Pt): Pt => [pad + x * s, pad + (h - y) * s];
  const pts = (arr: Pt[]) => arr.map((p) => P(p).join(',')).join(' ');

  const gridEls: React.ReactNode[] = [];
  if (grid === true) {
    for (let x = 0; x <= w; x++) gridEls.push(<line key={'gx' + x} x1={P([x, 0])[0]} x2={P([x, h])[0]} y1={P([x, 0])[1]} y2={P([x, h])[1]} stroke="#cbd5e1" strokeWidth="1" />);
    for (let y = 0; y <= h; y++) gridEls.push(<line key={'gy' + y} x1={P([0, y])[0]} x2={P([w, y])[0]} y1={P([0, y])[1]} y2={P([w, y])[1]} stroke="#cbd5e1" strokeWidth="1" />);
  } else if (grid === 'dots') {
    for (let x = 0; x <= w; x++) for (let y = 0; y <= h; y++) {
      const [px, py] = P([x, y]);
      gridEls.push(<circle key={`d${x},${y}`} cx={px} cy={py} r="2.2" fill="#94a3b8" />);
    }
  }

  const render = (sh: any, i: number): React.ReactNode => {
    switch (sh.kind) {
      case 'polygon': {
        const c = sh.points.reduce((a: Pt, p: Pt) => [a[0] + p[0] / sh.points.length, a[1] + p[1] / sh.points.length], [0, 0] as Pt);
        return (
          <g key={i}>
            <polygon points={pts(sh.points)} fill={sh.fill ?? FILL} fillOpacity={sh.fill === 'none' ? 0 : 0.9} stroke={sh.stroke ?? LINE} strokeWidth="2" strokeDasharray={sh.dashed ? '6 4' : undefined} strokeLinejoin="round" />
            {sh.label && <text x={P(c)[0]} y={P(c)[1] + 5} fontSize="14" fontWeight="700" textAnchor="middle" fill={INK} style={halo}>{sh.label}</text>}
          </g>
        );
      }
      case 'circle': {
        const [cx, cy] = P(sh.c);
        return <circle key={i} cx={cx} cy={cy} r={sh.r * s} fill={sh.fill ?? FILL} fillOpacity={sh.fill === 'none' ? 0 : 0.9} stroke={sh.stroke ?? LINE} strokeWidth="2" strokeDasharray={sh.dashed ? '6 4' : undefined} />;
      }
      case 'sector': {
        const rad = (d: number) => (d * Math.PI) / 180;
        const at = (d: number): Pt => [sh.c[0] + sh.r * Math.cos(rad(d)), sh.c[1] + sh.r * Math.sin(rad(d))];
        const [x0, y0] = P(sh.c), [x1, y1] = P(at(sh.start)), [x2, y2] = P(at(sh.end));
        const sweep = (((sh.end - sh.start) % 360) + 360) % 360;
        const large = sweep > 180 ? 1 : 0;
        return <path key={i} d={`M${x0},${y0} L${x1},${y1} A${sh.r * s},${sh.r * s} 0 ${large} 0 ${x2},${y2} Z`} fill={sh.fill ?? FILL} fillOpacity="0.9" stroke={sh.stroke ?? LINE} strokeWidth="2" strokeLinejoin="round" />;
      }
      case 'line': {
        const [x1, y1] = P(sh.from), [x2, y2] = P(sh.to);
        const col = sh.color ?? '#334155';
        const ang = Math.atan2(y2 - y1, x2 - x1);
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={col} strokeWidth={sh.width ?? 2} strokeDasharray={sh.dashed ? '6 4' : undefined} />
            {sh.arrow && (
              <polygon points={`${x2},${y2} ${x2 - 10 * Math.cos(ang - 0.4)},${y2 - 10 * Math.sin(ang - 0.4)} ${x2 - 10 * Math.cos(ang + 0.4)},${y2 - 10 * Math.sin(ang + 0.4)}`} fill={col} />
            )}
          </g>
        );
      }
      case 'point': {
        const [x, y] = P(sh.at);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="5" fill={sh.color ?? '#ef4444'} stroke="white" strokeWidth="1.5" />
            {sh.label && <text x={x + 8} y={y - 8} fontSize="13" fontWeight="700" fill={INK} style={halo}>{sh.label}</text>}
          </g>
        );
      }
      case 'text': {
        const [x, y] = P(sh.at);
        return <text key={i} x={x} y={y + 4} fontSize={sh.size ?? 13} fontWeight={sh.bold === false ? 400 : 600} textAnchor={sh.anchor ?? 'middle'} fill={sh.color ?? INK} style={halo}>{sh.text}</text>;
      }
      case 'dim': {
        const [ax, ay] = sh.from as Pt, [bx, by] = sh.to as Pt;
        const len = Math.hypot(bx - ax, by - ay) || 1;
        const off = sh.offset ?? 0.45;
        const nx = (-(by - ay) / len) * off, ny = ((bx - ax) / len) * off;
        const [tx, ty] = P([(ax + bx) / 2 + nx, (ay + by) / 2 + ny]);
        return <text key={i} x={tx} y={ty + 4} fontSize="13" fontWeight="600" textAnchor="middle" fill={INK} style={halo}>{sh.text}</text>;
      }
      case 'rightAngle': {
        const norm = (v: Pt): Pt => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
        const d1 = norm(sh.d1), d2 = norm(sh.d2);
        const r = 14;
        const [x, y] = P(sh.at);
        const v1: Pt = [d1[0], -d1[1]], v2: Pt = [d2[0], -d2[1]];
        const sweep = v1[0] * v2[1] - v1[1] * v2[0] > 0 ? 1 : 0;
        const bis = norm([v1[0] + v2[0], v1[1] + v2[1]]);
        return (
          <g key={i}>
            <path d={`M${x + v1[0] * r},${y + v1[1] * r} A${r},${r} 0 0 ${sweep} ${x + v2[0] * r},${y + v2[1] * r}`} fill="none" stroke={INK} strokeWidth="1.5" />
            <circle cx={x + bis[0] * r * 0.5} cy={y + bis[1] * r * 0.5} r="1.8" fill={INK} />
          </g>
        );
      }
      default:
        return null;
    }
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: Math.min(480, W) }} role="img">
      {gridEls}
      {shapes.map(render)}
      {/* A rács a kitöltött alakzatokon is átlátszik, hogy a négyzetek megszámolhatók legyenek. */}
      {grid === true && <g opacity="0.35">{gridEls}</g>}
    </svg>
  );
}

/** Henger: rLabel (sugár) vagy dLabel (átmérő), hLabel (magasság). */
export function Cylinder({ rLabel, dLabel, hLabel, label }: { rLabel?: string; dLabel?: string; hLabel?: string; label?: string }) {
  const cx = 130, rx = 70, ry = 18, top = 40, bottom = 190;
  return (
    <svg viewBox="0 0 300 240" width="100%" style={{ maxWidth: 300 }} role="img">
      <path d={`M${cx - rx},${top} L${cx - rx},${bottom} A${rx},${ry} 0 0 0 ${cx + rx},${bottom} L${cx + rx},${top}`} fill={FILL} stroke={LINE} strokeWidth="2" />
      <path d={`M${cx - rx},${bottom} A${rx},${ry} 0 0 1 ${cx + rx},${bottom}`} fill="none" stroke={LINE} strokeWidth="1.5" strokeDasharray="5 4" />
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} fill="#e0f2fe" stroke={LINE} strokeWidth="2" />
      <circle cx={cx} cy={top} r="2.5" fill={INK} />
      {rLabel && (<>
        <line x1={cx} y1={top} x2={cx + rx} y2={top} stroke="#ef4444" strokeWidth="2" />
        <text x={cx + rx / 2} y={top - 6} fontSize="13" fontWeight="700" textAnchor="middle" fill="#b91c1c" style={halo}>{rLabel}</text>
      </>)}
      {dLabel && (<>
        <line x1={cx - rx} y1={top} x2={cx + rx} y2={top} stroke="#ef4444" strokeWidth="2" />
        <text x={cx} y={top - 6} fontSize="13" fontWeight="700" textAnchor="middle" fill="#b91c1c" style={halo}>{dLabel}</text>
      </>)}
      {hLabel && (<>
        <line x1={cx + rx + 18} y1={top} x2={cx + rx + 18} y2={bottom} stroke="#334155" strokeWidth="1.5" />
        <line x1={cx + rx + 12} y1={top} x2={cx + rx + 24} y2={top} stroke="#334155" strokeWidth="1.5" />
        <line x1={cx + rx + 12} y1={bottom} x2={cx + rx + 24} y2={bottom} stroke="#334155" strokeWidth="1.5" />
        <text x={cx + rx + 28} y={(top + bottom) / 2 + 4} fontSize="13" fontWeight="700" fill={INK}>{hLabel}</text>
      </>)}
      {label && <text x={cx} y={232} fontSize="12" textAnchor="middle" fill="#475569">{label}</text>}
    </svg>
  );
}

/** Háromszög alapú hasáb („sátor”): baseLabel (alapél), heightLabel (a háromszög magassága), lengthLabel (hasáb hossza), sideLabel? (szár). */
export function TriPrism({ baseLabel, heightLabel, lengthLabel, sideLabel, label }: { baseLabel?: string; heightLabel?: string; lengthLabel?: string; sideLabel?: string; label?: string }) {
  const A: Pt = [40, 200], B: Pt = [190, 200], C: Pt = [115, 90];
  const dx = 120, dy = -60;
  const A2: Pt = [A[0] + dx, A[1] + dy], B2: Pt = [B[0] + dx, B[1] + dy], C2: Pt = [C[0] + dx, C[1] + dy];
  const M: Pt = [(A[0] + B[0]) / 2, A[1]];
  const j = (p: Pt) => p.join(',');
  return (
    <svg viewBox="0 0 340 240" width="100%" style={{ maxWidth: 340 }} role="img">
      <polygon points={`${j(C)} ${j(C2)} ${j(B2)} ${j(B)}`} fill="#bfdbfe" stroke={LINE} strokeWidth="2" strokeLinejoin="round" />
      <line x1={A2[0]} y1={A2[1]} x2={B2[0]} y2={B2[1]} stroke={LINE} strokeWidth="1.5" strokeDasharray="5 4" />
      <line x1={A2[0]} y1={A2[1]} x2={C2[0]} y2={C2[1]} stroke={LINE} strokeWidth="1.5" strokeDasharray="5 4" />
      <line x1={A[0]} y1={A[1]} x2={A2[0]} y2={A2[1]} stroke={LINE} strokeWidth="1.5" strokeDasharray="5 4" />
      <polygon points={`${j(A)} ${j(B)} ${j(C)}`} fill={FILL} stroke={LINE} strokeWidth="2" strokeLinejoin="round" />
      {heightLabel && (<>
        <line x1={C[0]} y1={C[1]} x2={M[0]} y2={M[1]} stroke="#ef4444" strokeWidth="1.5" strokeDasharray="4 3" />
        <path d={`M${M[0] + 12},${M[1]} A12,12 0 0 0 ${M[0]},${M[1] - 12}`} fill="none" stroke={INK} strokeWidth="1.3" />
        <circle cx={M[0] + 4.5} cy={M[1] - 4.5} r="1.6" fill={INK} />
        <text x={M[0] - 6} y={(C[1] + M[1]) / 2 + 4} fontSize="13" fontWeight="700" textAnchor="end" fill="#b91c1c" style={halo}>{heightLabel}</text>
      </>)}
      {baseLabel && <text x={M[0]} y={M[1] + 20} fontSize="13" fontWeight="700" textAnchor="middle" fill={INK}>{baseLabel}</text>}
      {sideLabel && <text x={(A[0] + C[0]) / 2 - 10} y={(A[1] + C[1]) / 2} fontSize="13" fontWeight="700" textAnchor="end" fill={INK} style={halo}>{sideLabel}</text>}
      {lengthLabel && <text x={(B[0] + B2[0]) / 2 + 10} y={(B[1] + B2[1]) / 2 + 12} fontSize="13" fontWeight="700" fill={INK} style={halo}>{lengthLabel}</text>}
      {label && <text x={170} y={234} fontSize="12" textAnchor="middle" fill="#475569">{label}</text>}
    </svg>
  );
}

/**
 * Egységkockákból épített test (ferde axonometria).
 * heights[sor][oszlop]: az oszlopok magassága; a 0. sor a leghátsó, az utolsó sor van elöl.
 * front: ha true, „ELÖL” felirat jelzi a nézés irányát.
 */
export function CubeStack({ heights = [[1]], front = true, label }: { heights?: number[][]; front?: boolean; label?: string }) {
  const rows = heights.length;
  const cols = Math.max(...heights.map((r) => r.length));
  const maxH = Math.max(1, ...heights.flat());
  const s = Math.max(18, Math.min(34, 300 / (cols + rows * 0.5 + 1)));
  const dX = s * 0.5, dY = s * 0.5;
  const W = cols * s + rows * dX + 40;
  const H = maxH * s + rows * dY + (front ? 56 : 36);
  const ox = 20, oy = 16 + maxH * s + rows * dY;
  const cubes: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const d = rows - 1 - r; // mélység: 0 = elöl
    for (let c = 0; c < cols; c++) {
      const hh = heights[r][c] || 0;
      for (let z = 0; z < hh; z++) {
        const x = ox + c * s + d * dX;
        const y = oy - (z + 1) * s - d * dY;
        cubes.push(
          <g key={`${r}-${c}-${z}`} stroke="#1e3a8a" strokeWidth="1.2" strokeLinejoin="round">
            <rect x={x} y={y} width={s} height={s} fill="#93c5fd" />
            <polygon points={`${x},${y} ${x + dX},${y - dY} ${x + s + dX},${y - dY} ${x + s},${y}`} fill="#dbeafe" />
            <polygon points={`${x + s},${y} ${x + s + dX},${y - dY} ${x + s + dX},${y + s - dY} ${x + s},${y + s}`} fill="#60a5fa" />
          </g>
        );
      }
    }
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: 320 }} role="img">
      {cubes}
      {front && <text x={ox + (cols * s) / 2} y={oy + 24} fontSize="12" fontWeight="700" textAnchor="middle" fill="#475569">▲ ELÖL</text>}
      {label && <text x={W / 2} y={H - 4} fontSize="12" textAnchor="middle" fill="#475569">{label}</text>}
    </svg>
  );
}
