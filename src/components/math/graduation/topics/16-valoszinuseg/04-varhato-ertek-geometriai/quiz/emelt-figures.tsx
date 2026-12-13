/** 16.4 Várható érték, geometriai valószínűség – emelt szintű kvíz SVG ábrái (nem spoileres). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const GRID = '#e2e8f0';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

function arrowLine(x1: number, y1: number, x2: number, y2: number, color: string, strokeWidth = 1.4) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const hx = x2 - ux * 6.5;
  const hy = y2 - uy * 6.5;
  const px = -uy * 3.3;
  const py = ux * 3.3;
  return (
    <g>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={color} strokeWidth={strokeWidth} />
      <polygon points={`${x2},${y2} ${hx + px},${hy + py} ${hx - px},${hy - py}`} fill={color} />
    </g>
  );
}

/** Magyar derékszög-jelölés (negyedkörív + benne középponti pont). */
function hungarianRightAngle(
  vx: number,
  vy: number,
  ux1: number,
  uy1: number,
  ux2: number,
  uy2: number,
  r = 11,
  color = SLATE,
) {
  const ax = vx + ux1 * r;
  const ay = vy + uy1 * r;
  const bx = vx + ux2 * r;
  const by = vy + uy2 * r;
  const cross = ux1 * uy2 - uy1 * ux2;
  const sweep = cross > 0 ? 1 : 0;
  const mx = ux1 + ux2;
  const my = uy1 + uy2;
  const mlen = Math.hypot(mx, my) || 1;
  const dotX = vx + (mx / mlen) * (r * 0.56);
  const dotY = vy + (my / mlen) * (r * 0.56);

  return (
    <g>
      <path
        d={`M ${ax.toFixed(1)} ${ay.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${bx.toFixed(1)} ${by.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.3}
      />
      <circle cx={dotX} cy={dotY} r={2} fill={color} />
    </g>
  );
}

/** 1. Kvíz ábra: eloszlás oszlopdiagram ismeretlen p oszloppal. */
export function QuizDistChartFigure() {
  const baseY = 148;
  const bars = [
    { x: 0, h: 24, label: '0,1', fill: INDIGO_BG, stroke: INDIGO, text: DARK_INDIGO },
    { x: 1, h: 72, label: '0,3', fill: INDIGO_BG, stroke: INDIGO, text: DARK_INDIGO },
    { x: 2, h: 96, label: 'p = ?', fill: AMBER_BG, stroke: AMBER, text: DARK_AMBER },
    { x: 3, h: 48, label: '0,2', fill: INDIGO_BG, stroke: INDIGO, text: DARK_INDIGO },
  ];
  const toX = (i: number) => 85 + i * 74;

  return (
    <svg
      viewBox="0 0 380 185"
      style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Diszkrét eloszlás oszlopdiagramja 0, 1, 2 és 3 értékekkel, a 2-esnél ismeretlen p valószínűséggel"
    >
      <rect x={0} y={0} width={380} height={185} rx={8} fill="#f8fafc" stroke={GRID} />
      {arrowLine(36, baseY, 352, baseY, SLATE, 1.5)}
      {arrowLine(36, baseY, 36, 24, SLATE, 1.4)}
      <text x={358} y={baseY + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={22} y={28} fontSize={11} fontWeight={700} fill={SLATE}>
        p
      </text>
      {bars.map((b, i) => {
        const cx = toX(i);
        return (
          <g key={b.x}>
            <rect
              x={cx - 20}
              y={baseY - b.h}
              width={40}
              height={b.h}
              rx={4}
              fill={b.fill}
              stroke={b.stroke}
              strokeWidth={1.7}
            />
            <text x={cx} y={baseY - b.h - 6} textAnchor="middle" fontSize={11} fontWeight={700} fill={b.text}>
              {b.label}
            </text>
            <text x={cx} y={baseY + 16} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
              {b.x}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** 2. Kvíz ábra: 1D szakasz [0; 20] kiemelt [4; 10] résszel. */
export function QuizInterval1DFigure() {
  const y = 76;
  const x0 = 36;
  const x20 = 344;
  const toX = (v: number) => x0 + (v / 20) * (x20 - x0);

  return (
    <svg
      viewBox="0 0 380 130"
      style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="A [0; 20] intervallum a számegyenesen, kiemelve a [4; 10] kedvező részszakasszal"
    >
      <rect x={0} y={0} width={380} height={130} rx={8} fill="#f8fafc" stroke={GRID} />
      <rect x={x0} y={y - 8} width={x20 - x0} height={16} rx={4} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <rect
        x={toX(4)}
        y={y - 8}
        width={toX(10) - toX(4)}
        height={16}
        rx={4}
        fill={EMERALD_BG}
        stroke={EMERALD}
        strokeWidth={2}
      />
      {[0, 4, 10, 20].map((v) => (
        <g key={v}>
          <line x1={toX(v)} y1={y - 13} x2={toX(v)} y2={y + 13} stroke={SLATE} strokeWidth={1.5} />
          <text x={toX(v)} y={y + 28} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
            {v}
          </text>
        </g>
      ))}
      <text x={(toX(4) + toX(10)) / 2} y={44} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        Kedvező rész
      </text>
    </svg>
  );
}

/** 3. Kvíz ábra: koncentrikus céltábla r, 2r, 3r sugarakkal (területek nélkül). */
export function QuizTargetRingsFigure() {
  const cx = 190;
  const cy = 96;

  return (
    <svg
      viewBox="0 0 380 192"
      style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Koncentrikus céltábla r, 2r és 3r sugarú körökkel"
    >
      <rect x={0} y={0} width={380} height={192} rx={8} fill="#f8fafc" stroke={GRID} />
      <circle cx={cx} cy={cy} r={78} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      <circle cx={cx} cy={cy} r={52} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.8} />
      <circle cx={cx} cy={cy} r={26} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <circle cx={cx} cy={cy} r={2.5} fill={DARK_ROSE} />

      <line x1={cx} y1={cy} x2={cx + 26} y2={cy} stroke={DARK_ROSE} strokeWidth={1.5} />
      <text x={cx + 13} y={cy - 5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_ROSE}>
        r
      </text>
      <line x1={cx} y1={cy} x2={cx - 37} y2={cy - 37} stroke={DARK_AMBER} strokeWidth={1.4} strokeDasharray="3,3" />
      <text x={cx - 28} y={cy - 34} fontSize={10.5} fontWeight={700} fill={DARK_AMBER}>
        2r
      </text>
      <line x1={cx} y1={cy} x2={cx} y2={cy + 78} stroke={DARK_INDIGO} strokeWidth={1.4} strokeDasharray="3,3" />
      <text x={cx + 7} y={cy + 65} fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        3r
      </text>
    </svg>
  );
}

/** 4. Kvíz ábra: négyzetbe írt, oldalfelezőket összekötő négyzet (magyar derékszöggel). */
export function QuizSquareInscribedDiamondFigure() {
  const sx = 120;
  const sy = 26;
  const side = 136;
  const mx = sx + side / 2;
  const my = sy + side / 2;
  const diamond = `${mx},${sy} ${sx + side},${my} ${mx},${sy + side} ${sx},${my}`;

  return (
    <svg
      viewBox="0 0 380 192"
      style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Négyzet az oldalfelező pontjait összekötő beírt négyzettel"
    >
      <rect x={0} y={0} width={380} height={192} rx={8} fill="#f8fafc" stroke={GRID} />
      <rect x={sx} y={sy} width={side} height={side} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.8} />
      {hungarianRightAngle(sx, sy, 1, 0, 0, 1, 13, DARK_INDIGO)}
      <polygon points={diamond} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      <circle cx={mx} cy={sy} r={3} fill={PURPLE} />
      <circle cx={sx + side} cy={my} r={3} fill={PURPLE} />
      <circle cx={mx} cy={sy + side} r={3} fill={PURPLE} />
      <circle cx={sx} cy={my} r={3} fill={PURPLE} />
      <text x={mx} y={sy + side + 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        a
      </text>
    </svg>
  );
}

/** 5. Kvíz ábra: találkozási feladat [0; 60] × [0; 60] négyzet vázlata. */
export function QuizMeetingSquareFigure() {
  const ox = 112;
  const oy = 166;
  const size = 132;
  const frac = 0.25;
  const band = [
    `${ox},${oy}`,
    `${ox + size * frac},${oy}`,
    `${ox + size},${oy - size * (1 - frac)}`,
    `${ox + size},${oy - size}`,
    `${ox + size * (1 - frac)},${oy - size}`,
    `${ox},${oy - size * frac}`,
  ].join(' ');

  return (
    <svg
      viewBox="0 0 380 196"
      style={{ width: '100%', maxWidth: 380, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Találkozási feladat vázlata a [0; 60] szorzatnégyzetben a |x − y| ≤ d sávval"
    >
      <rect x={0} y={0} width={380} height={196} rx={8} fill="#f8fafc" stroke={GRID} />
      <rect x={ox} y={oy - size} width={size} height={size} fill={ROSE_BG} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={band} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.8} />
      {hungarianRightAngle(ox, oy - size, 1, 0, 0, 1, 11, DARK_ROSE)}
      {hungarianRightAngle(ox + size, oy, -1, 0, 0, -1, 11, DARK_ROSE)}
      {arrowLine(ox - 8, oy, ox + size + 22, oy, SLATE, 1.4)}
      {arrowLine(ox, oy + 8, ox, oy - size - 20, SLATE, 1.4)}
      <text x={ox + size + 26} y={oy + 4} fontSize={11} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox - 4} y={oy - size - 24} fontSize={11} fontWeight={700} fill={SLATE}>
        y
      </text>
      <text x={ox + size} y={oy + 14} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        60
      </text>
      <text x={ox - 12} y={oy - size + 4} textAnchor="end" fontSize={10.5} fill={SLATE}>
        60
      </text>
      <text x={ox + size * frac} y={oy + 14} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>
        d
      </text>
      <text x={ox - 12} y={oy - size * frac + 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>
        d
      </text>
    </svg>
  );
}
