/** 13.3 Az egyenes egyenlete – egyedi SVG ábrák (magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const GRID = '#e2e8f0';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const EMERALD_BG = '#d1fae5';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/**
 * Magyar derékszög-jelölés: negyedkörív + benne egy pont.
 * (vx, vy): a derékszög csúcsa; (ax, ay) és (bx, by): a két merőleges szár egy-egy pontja.
 */
function rightAngleMark(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  r = 14,
  color = SLATE,
) {
  const lenA = Math.hypot(ax - vx, ay - vy) || 1;
  const lenB = Math.hypot(bx - vx, by - vy) || 1;
  const uAx = (ax - vx) / lenA;
  const uAy = (ay - vy) / lenA;
  const uBx = (bx - vx) / lenB;
  const uBy = (by - vy) / lenB;

  const p1x = vx + r * uAx;
  const p1y = vy + r * uAy;
  const p2x = vx + r * uBx;
  const p2y = vy + r * uBy;
  const cross = uAx * uBy - uAy * uBx;
  const sweep = cross >= 0 ? 1 : 0;

  const dotX = vx + 0.38 * r * (uAx + uBx);
  const dotY = vy + 0.38 * r * (uAy + uBy);

  return (
    <g>
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** Szögív (vx, vy) csúcsnál (ax, ay) felől (bx, by) felé (kisebbik szög, < 180°). */
function angleArc(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  r: number,
  color: string,
  fill = 'none',
) {
  const lenA = Math.hypot(ax - vx, ay - vy) || 1;
  const lenB = Math.hypot(bx - vx, by - vy) || 1;
  const uAx = (ax - vx) / lenA;
  const uAy = (ay - vy) / lenA;
  const uBx = (bx - vx) / lenB;
  const uBy = (by - vy) / lenB;

  const p1x = vx + r * uAx;
  const p1y = vy + r * uAy;
  const p2x = vx + r * uBx;
  const p2y = vy + r * uBy;
  const cross = uAx * uBy - uAy * uBx;
  const sweep = cross >= 0 ? 1 : 0;

  if (fill !== 'none') {
    return (
      <g>
        <path
          d={`M ${vx} ${vy} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)} Z`}
          fill={fill}
          opacity={0.7}
        />
        <path
          d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
          fill="none"
          stroke={color}
          strokeWidth={1.6}
        />
      </g>
    );
  }
  return (
    <path
      d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
      fill="none"
      stroke={color}
      strokeWidth={1.6}
    />
  );
}

/** Nyílhegy (x1, y1)-ből (x2, y2) felé mutató vektor végére. */
function arrowVector(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  strokeWidth = 2.4,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const headLen = 10;
  const headHalf = 4.5;
  const bx = x2 - ux * headLen;
  const by = y2 - uy * headLen;
  const p1x = bx - uy * headHalf;
  const p1y = by + ux * headHalf;
  const p2x = bx + uy * headHalf;
  const p2y = by - ux * headHalf;

  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}`} fill={color} />
    </g>
  );
}

/** 1. Irányvektor és normálvektor viszonya az egyeneshez. */
export function DirectionNormalVectorFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // P0 = (190, 180), egyenes iránya (3, -2) SVG-ben => v = (90, -60), n = (-48, -72)
  const p0 = { x: 190, y: 180 };
  const vEnd = { x: 280, y: 120 };
  const nEnd = { x: 142, y: 108 };
  const pAny = { x: 355, y: 70 };

  return (
    <svg
      viewBox="0 0 520 260"
      role="img"
      aria-label="Egyenes irányvektora, normálvektora és egy tetszőleges pontja"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Tengelyek */}
      <line x1={35} y1={225} x2={485} y2={225} stroke={MUTED} strokeWidth={1.3} />
      <polygon points="490,225 480,221 480,229" fill={MUTED} />
      <line x1={75} y1={248} x2={75} y2={18} stroke={MUTED} strokeWidth={1.3} />
      <polygon points="75,13 71,23 79,23" fill={MUTED} />
      <text x={485} y={243} fontSize={13} fill={MUTED} fontStyle="italic">x</text>
      <text x={58} y={24} fontSize={13} fill={MUTED} fontStyle="italic">y</text>

      {/* Egyenes e */}
      <line x1={95} y1={243} x2={445} y2={10} stroke={INDIGO} strokeWidth={2.5} />
      <text x={448} y={24} fontSize={15} fontWeight={700} fill={DARK_INDIGO} fontStyle="italic">e</text>

      {/* Merőlegesség jelölése v és n között */}
      {rightAngleMark(p0.x, p0.y, vEnd.x, vEnd.y, nEnd.x, nEnd.y, 16, SLATE)}

      {/* Irányvektor v */}
      {arrowVector(p0.x, p0.y, vEnd.x, vEnd.y, EMERALD, 2.8)}
      <text x={242} y={168} fontSize={14} fontWeight={700} fill={DARK_EMERALD}>
        v(v<tspan dy={3} fontSize={10}>1</tspan><tspan dy={-3}>; v</tspan><tspan dy={3} fontSize={10}>2</tspan><tspan dy={-3}>)</tspan>
      </text>

      {/* Normálvektor n */}
      {arrowVector(p0.x, p0.y, nEnd.x, nEnd.y, ROSE, 2.8)}
      <text x={82} y={102} fontSize={14} fontWeight={700} fill={DARK_ROSE}>
        n(A; B)
      </text>

      {/* Pontok P0 és P */}
      <circle cx={p0.x} cy={p0.y} r={5} fill={PURPLE} stroke="#fff" strokeWidth={1.5} />
      <text x={196} y={202} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        P<tspan dy={3} fontSize={10}>0</tspan><tspan dy={-3}>(x</tspan><tspan dy={3} fontSize={10}>0</tspan><tspan dy={-3}>; y</tspan><tspan dy={3} fontSize={10}>0</tspan><tspan dy={-3}>)</tspan>
      </text>

      <circle cx={pAny.x} cy={pAny.y} r={4.5} fill={INDIGO} stroke="#fff" strokeWidth={1.5} />
      <text x={365} y={84} fontSize={13} fontWeight={600} fill={DARK_INDIGO}>P(x; y)</text>

      {/* Képletdoboz */}
      <rect x={295} y={180} width={205} height={36} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={397} y={203} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        n · P<tspan dy={3} fontSize={9}>0</tspan><tspan dy={-3}>P = 0  ⇔  Ax + By = C</tspan>
      </text>
    </svg>
  );
}

/** 2. Meredekség, irányszög és y-tengelymetszet (y = mx + b). */
export function SlopeAngleFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // O = (130, 200), 1 egység = 38px. Egyenes: y = 0.75x + 1.5
  const ox = 130;
  const oy = 200;
  const u = 38;
  const toX = (x: number) => ox + x * u;
  const toY = (y: number) => oy - y * u;

  // x-tengelymetszet: (-2, 0), y-tengelymetszet: (0, 1.5)
  // Lépcső: (2, 3) -> (3, 3) -> (3, 3.75) vagy (1, 2.25) -> (3, 2.25) -> (3, 3.75)
  const xInt = { x: toX(-2), y: toY(0) };
  const yInt = { x: toX(0), y: toY(1.5) };
  const p1 = { x: toX(1), y: toY(2.25) };
  const pCorner = { x: toX(3), y: toY(2.25) };
  const p2 = { x: toX(3), y: toY(3.75) };

  return (
    <svg
      viewBox="0 0 520 260"
      role="img"
      aria-label="Egyenes iránytényezős alakja, meredeksége és irányszöge"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Rácsvonalak */}
      {[-2, -1, 1, 2, 3, 4, 5].map((gx) => (
        <line key={`gx-${gx}`} x1={toX(gx)} y1={25} x2={toX(gx)} y2={235} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4].map((gy) => (
        <line key={`gy-${gy}`} x1={35} y1={toY(gy)} x2={475} y2={toY(gy)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={30} y1={oy} x2={480} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`486,${oy} 476,${oy - 4} 476,${oy + 4}`} fill={SLATE} />
      <line x1={ox} y1={242} x2={ox} y2={20} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},14 ${ox - 4},24 ${ox + 4},24`} fill={SLATE} />
      <text x={480} y={oy + 18} fontSize={13} fill={SLATE} fontStyle="italic">x</text>
      <text x={ox - 16} y={24} fontSize={13} fill={SLATE} fontStyle="italic">y</text>
      <text x={ox - 14} y={oy + 16} fontSize={12} fill={MUTED}>0</text>

      {/* Irányszög α az x-tengelymetszetnél */}
      {angleArc(xInt.x, xInt.y, xInt.x + 60, xInt.y, p1.x, p1.y, 34, AMBER, AMBER_BG)}
      <text x={xInt.x + 40} y={xInt.y - 10} fontSize={14} fontWeight={700} fill={DARK_AMBER}>α</text>

      {/* Egyenes y = mx + b */}
      <line x1={toX(-2.5)} y1={toY(-0.375)} x2={toX(4.8)} y2={toY(5.1)} stroke={INDIGO} strokeWidth={2.6} />

      {/* Meredekség-háromszög (Δx, Δy) */}
      <line x1={p1.x} y1={p1.y} x2={pCorner.x} y2={pCorner.y} stroke={EMERALD} strokeWidth={2} strokeDasharray="5 3" />
      <line x1={pCorner.x} y1={pCorner.y} x2={p2.x} y2={p2.y} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />
      {rightAngleMark(pCorner.x, pCorner.y, p1.x, p1.y, p2.x, p2.y, 12, SLATE)}
      <text x={(p1.x + pCorner.x) / 2} y={pCorner.y + 17} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>Δx</text>
      <text x={pCorner.x + 16} y={(pCorner.y + p2.y) / 2 + 4} fontSize={13} fontWeight={700} fill={DARK_ROSE}>Δy</text>

      {/* y-tengelymetszet b */}
      <circle cx={yInt.x} cy={yInt.y} r={5} fill={PURPLE} stroke="#fff" strokeWidth={1.5} />
      <text x={yInt.x - 46} y={yInt.y - 6} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>(0; b)</text>

      {/* x-tengelymetszet */}
      <circle cx={xInt.x} cy={xInt.y} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.5} />

      {/* Képletdoboz */}
      <rect x={312} y={142} width={182} height={46} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.2} />
      <text x={403} y={162} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>y = mx + b</text>
      <text x={403} y={180} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK_INDIGO}>m = Δy / Δx = tg α</text>
    </svg>
  );
}

/** 3. Párhuzamos és merőleges egyenesek meredeksége és normálvektorai. */
export function ParallelPerpendicularFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // O = (180, 175), u = 32
  // e1: y = 0.5x + 1, e2: y = 0.5x - 1, e3: y = -2x + 3.5 -> metszés e1-gyel: 0.5x + 1 = -2x + 3.5 => x = 1, y = 1.5
  const ox = 180;
  const oy = 175;
  const u = 32;
  const toX = (x: number) => ox + x * u;
  const toY = (y: number) => oy - y * u;

  const m13 = { x: toX(1), y: toY(1.5) };
  // e2 és e3 metszése: 0.5x - 1 = -2x + 3.5 => 2.5x = 4.5 => x = 1.8, y = -0.1
  const m23 = { x: toX(1.8), y: toY(-0.1) };

  return (
    <svg
      viewBox="0 0 520 260"
      role="img"
      aria-label="Párhuzamos és merőleges egyenesek koordináta-rendszerben"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Tengelyek */}
      <line x1={30} y1={oy} x2={475} y2={oy} stroke={MUTED} strokeWidth={1.3} />
      <polygon points={`481,${oy} 471,${oy - 4} 471,${oy + 4}`} fill={MUTED} />
      <line x1={ox} y1={248} x2={ox} y2={16} stroke={MUTED} strokeWidth={1.3} />
      <polygon points={`${ox},10 ${ox - 4},20 ${ox + 4},20`} fill={MUTED} />
      <text x={476} y={oy + 17} fontSize={12} fill={MUTED} fontStyle="italic">x</text>
      <text x={ox - 15} y={22} fontSize={12} fill={MUTED} fontStyle="italic">y</text>

      {/* e1: y = 0.5x + 1 */}
      <line x1={toX(-4)} y1={toY(-1)} x2={toX(6)} y2={toY(4)} stroke={INDIGO} strokeWidth={2.5} />
      <text x={toX(5.2)} y={toY(4.1)} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        e<tspan dy={3} fontSize={9}>1</tspan><tspan dy={-3}> (m = 1/2)</tspan>
      </text>

      {/* e2: y = 0.5x - 1 */}
      <line x1={toX(-3.5)} y1={toY(-2.75)} x2={toX(6.5)} y2={toY(2.25)} stroke={EMERALD} strokeWidth={2.5} />
      <text x={toX(5.1)} y={toY(1.3)} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        e<tspan dy={3} fontSize={9}>2</tspan><tspan dy={-3}> (m = 1/2)</tspan>
      </text>

      {/* e3: y = -2x + 3.5 */}
      <line x1={toX(-0.5)} y1={toY(4.5)} x2={toX(2.9)} y2={toY(-2.3)} stroke={ROSE} strokeWidth={2.5} />
      <text x={toX(-0.3)} y={toY(4.2)} fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        e<tspan dy={3} fontSize={9}>3</tspan><tspan dy={-3}> (m = −2)</tspan>
      </text>

      {/* Magyar derékszög-jelölések */}
      {rightAngleMark(m13.x, m13.y, toX(3), toY(2.5), toX(0), toY(3.5), 14, SLATE)}
      {rightAngleMark(m23.x, m23.y, toX(3.8), toY(0.9), toX(1), toY(1.5), 14, SLATE)}

      {/* Összefoglaló dobozok */}
      <rect x={22} y={24} width={145} height={44} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.2} />
      <text x={94} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>Párhuzamos (e₁ ∥ e₂)</text>
      <text x={94} y={59} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK_EMERALD}>m₁ = m₂</text>

      <rect x={22} y={78} width={145} height={44} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={94} y={96} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>Merőleges (e₁ ⊥ e₃)</text>
      <text x={94} y={113} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK_ROSE}>m₁ · m₃ = −1</text>
    </svg>
  );
}

/** 4. Két egyenes metszéspontja egyenletrendszerrel. */
export function LineIntersectionFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // O = (110, 215), u = 34. e1: x + y = 5, e2: 2x - y = 1 => M(2; 3)
  const ox = 110;
  const oy = 215;
  const u = 34;
  const toX = (x: number) => ox + x * u;
  const toY = (y: number) => oy - y * u;

  const M = { x: toX(2), y: toY(3) };

  return (
    <svg
      viewBox="0 0 520 260"
      role="img"
      aria-label="Két egyenes metszéspontja a koordináta-rendszerben"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Rács */}
      {[-1, 1, 2, 3, 4, 5, 6].map((gx) => (
        <line key={`gx-${gx}`} x1={toX(gx)} y1={22} x2={toX(gx)} y2={240} stroke={GRID} strokeWidth={1} />
      ))}
      {[1, 2, 3, 4, 5].map((gy) => (
        <line key={`gy-${gy}`} x1={45} y1={toY(gy)} x2={345} y2={toY(gy)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={40} y1={oy} x2={355} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`361,${oy} 351,${oy - 4} 351,${oy + 4}`} fill={SLATE} />
      <line x1={ox} y1={245} x2={ox} y2={18} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},12 ${ox - 4},22 ${ox + 4},22`} fill={SLATE} />
      <text x={355} y={oy + 17} fontSize={12} fill={SLATE} fontStyle="italic">x</text>
      <text x={ox - 15} y={24} fontSize={12} fill={SLATE} fontStyle="italic">y</text>

      {/* Tengelyfeliratok */}
      {[1, 2, 3, 4, 5].map((n) => (
        <text key={`tx-${n}`} x={toX(n)} y={oy + 15} textAnchor="middle" fontSize={11} fill={MUTED}>{n}</text>
      ))}
      {[1, 2, 3, 4, 5].map((n) => (
        <text key={`ty-${n}`} x={ox - 12} y={toY(n) + 4} textAnchor="end" fontSize={11} fill={MUTED}>{n}</text>
      ))}

      {/* e1: x + y = 5 */}
      <line x1={toX(-0.5)} y1={toY(5.5)} x2={toX(5.5)} y2={toY(-0.5)} stroke={INDIGO} strokeWidth={2.5} />
      <text x={toX(3.8)} y={toY(1.6)} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>e₁: x + y = 5</text>

      {/* e2: 2x - y = 1 */}
      <line x1={toX(0)} y1={toY(-1)} x2={toX(3.2)} y2={toY(5.4)} stroke={EMERALD} strokeWidth={2.5} />
      <text x={toX(2.9)} y={toY(4.9)} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>e₂: 2x − y = 1</text>

      {/* Vetítővonalak M(2;3)-hoz */}
      <line x1={M.x} y1={M.y} x2={M.x} y2={oy} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={M.x} y1={M.y} x2={ox} y2={M.y} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 3" />
      <circle cx={M.x} cy={M.y} r={5.5} fill={ROSE} stroke="#fff" strokeWidth={1.8} />
      <text x={M.x + 10} y={M.y - 8} fontSize={13} fontWeight={700} fill={DARK_ROSE}>M(2; 3)</text>

      {/* Jobb oldali egyenletrendszer-doboz */}
      <rect x={372} y={62} width={135} height={116} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={439} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>Egyenletrendszer</text>
      <text x={439} y={108} textAnchor="middle" fontSize={12} fill={SLATE}>x + y = 5</text>
      <text x={439} y={126} textAnchor="middle" fontSize={12} fill={SLATE}>2x − y = 1</text>
      <line x1={388} y1={136} x2={490} y2={136} stroke={PURPLE} strokeWidth={1} />
      <text x={439} y={154} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>3x = 6 ⇒ x = 2</text>
      <text x={439} y={170} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>y = 3</text>
    </svg>
  );
}

/** 5. Háromszög nevezetes egyenesei: magasságvonal és oldalfelező merőleges. */
export function TriangleLinesFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // A(80, 210), B(420, 210), C(320, 48)
  const A = { x: 80, y: 210 };
  const B = { x: 420, y: 210 };
  const C = { x: 320, y: 48 };
  const Fab = { x: 250, y: 210 }; // AB felezőpontja
  const Tc = { x: 320, y: 210 };  // C-ből bocsátott magasság talppontja

  return (
    <svg
      viewBox="0 0 520 260"
      role="img"
      aria-label="Háromszög magasságvonala, oldalfelező merőlegese és súlyvonala"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Háromszög kitöltés */}
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill={INDIGO_BG} opacity={0.45} />
      <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} fill="none" stroke={SLATE} strokeWidth={2.2} />

      {/* Magasságvonal m_c (C -> Tc) */}
      <line x1={C.x} y1={24} x2={Tc.x} y2={242} stroke={ROSE} strokeWidth={2.2} />
      {rightAngleMark(Tc.x, Tc.y, B.x, B.y, C.x, C.y, 14, ROSE)}
      <text x={Tc.x + 8} y={128} fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        m<tspan dy={3} fontSize={9}>c</tspan><tspan dy={-3}> (⊥ AB)</tspan>
      </text>

      {/* Oldalfelező merőleges f_AB */}
      <line x1={Fab.x} y1={24} x2={Fab.x} y2={242} stroke={EMERALD} strokeWidth={2.2} strokeDasharray="6 4" />
      {rightAngleMark(Fab.x, Fab.y, A.x, A.y, Fab.x, 40, 14, EMERALD)}
      <text x={Fab.x - 10} y={42} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        f<tspan dy={3} fontSize={9}>AB</tspan><tspan dy={-3}> (⊥ AB)</tspan>
      </text>

      {/* Súlyvonal s_c (C -> Fab) */}
      <line x1={C.x} y1={C.y} x2={Fab.x} y2={Fab.y} stroke={PURPLE} strokeWidth={2} strokeDasharray="3 3" />
      <text x={274} y={118} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        s<tspan dy={3} fontSize={9}>c</tspan>
      </text>

      {/* Felezés jelei az AB oldalon */}
      <line x1={162} y1={204} x2={162} y2={216} stroke={EMERALD} strokeWidth={1.8} />
      <line x1={167} y1={204} x2={167} y2={216} stroke={EMERALD} strokeWidth={1.8} />
      <line x1={332} y1={204} x2={332} y2={216} stroke={EMERALD} strokeWidth={1.8} />
      <line x1={337} y1={204} x2={337} y2={216} stroke={EMERALD} strokeWidth={1.8} />

      {/* Pontok */}
      <circle cx={A.x} cy={A.y} r={4.5} fill={SLATE} />
      <text x={A.x - 16} y={A.y + 6} fontSize={14} fontWeight={700} fill={SLATE}>A</text>

      <circle cx={B.x} cy={B.y} r={4.5} fill={SLATE} />
      <text x={B.x + 10} y={B.y + 6} fontSize={14} fontWeight={700} fill={SLATE}>B</text>

      <circle cx={C.x} cy={C.y} r={4.5} fill={SLATE} />
      <text x={C.x + 9} y={C.y - 6} fontSize={14} fontWeight={700} fill={SLATE}>C</text>

      <circle cx={Fab.x} cy={Fab.y} r={4.5} fill={EMERALD} stroke="#fff" strokeWidth={1.5} />
      <text x={Fab.x - 6} y={Fab.y + 20} textAnchor="end" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        F<tspan dy={3} fontSize={9}>AB</tspan>
      </text>

      <circle cx={Tc.x} cy={Tc.y} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <text x={Tc.x + 8} y={Tc.y + 20} fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        T<tspan dy={3} fontSize={9}>c</tspan>
      </text>
    </svg>
  );
}

/** 6. Két egyenes hajlásszöge (hegyesszög φ) és normálvektoraik szöge. */
export function AngleBetweenLinesFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Metszéspont M(230, 145)
  // e1: vízszinteshez képest -15° (jobbra felfelé), e2: -62° (meredekebb)
  const M = { x: 230, y: 145 };
  const e1A = { x: 65, y: 189 };
  const e1B = { x: 425, y: 93 };
  const e2A = { x: 170, y: 245 };
  const e2B = { x: 295, y: 36 };

  // Normálvektorok M-ből indulva: n1 merőleges e1-re, n2 merőleges e2-re
  const n1End = { x: 211, y: 74 };
  const n2End = { x: 168, y: 108 };

  return (
    <svg
      viewBox="0 0 520 260"
      role="img"
      aria-label="Két metsző egyenes hajlásszöge és normálvektoraik közötti szög"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Hegyesszög φ és tompaszög 180° - φ */}
      {angleArc(M.x, M.y, e1B.x, e1B.y, e2B.x, e2B.y, 44, EMERALD, EMERALD_BG)}
      {angleArc(M.x, M.y, e2B.x, e2B.y, e1A.x, e1A.y, 26, MUTED, '#f1f5f9')}

      {/* Egyenesek */}
      <line x1={e1A.x} y1={e1A.y} x2={e1B.x} y2={e1B.y} stroke={INDIGO} strokeWidth={2.5} />
      <text x={428} y={96} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>e₁</text>

      <line x1={e2A.x} y1={e2A.y} x2={e2B.x} y2={e2B.y} stroke={PURPLE} strokeWidth={2.5} />
      <text x={302} y={40} fontSize={14} fontWeight={700} fill={DARK_PURPLE}>e₂</text>

      {/* Normálvektorok */}
      {arrowVector(M.x, M.y, n1End.x, n1End.y, INDIGO, 2.2)}
      <text x={208} y={64} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>n₁</text>

      {arrowVector(M.x, M.y, n2End.x, n2End.y, PURPLE, 2.2)}
      <text x={152} y={108} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>n₂</text>

      {/* Normálvektorok közötti φ szög */}
      {angleArc(M.x, M.y, n1End.x, n1End.y, n2End.x, n2End.y, 38, ROSE, ROSE_BG)}
      <text x={198} y={107} fontSize={12} fontWeight={700} fill={DARK_ROSE}>φ</text>

      {/* Hegyesszög felirat */}
      <text x={282} y={115} fontSize={15} fontWeight={700} fill={DARK_EMERALD}>φ</text>
      <text x={170} y={156} fontSize={11} fill={MUTED}>180° − φ</text>

      <circle cx={M.x} cy={M.y} r={4.5} fill={SLATE} stroke="#fff" strokeWidth={1.5} />

      {/* Képletdoboz */}
      <rect x={335} y={164} width={172} height={74} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.2} />
      <text x={421} y={184} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>Mindig 0° ≤ φ ≤ 90°</text>
      <text x={421} y={205} textAnchor="middle" fontSize={12} fontWeight={600} fill={DARK_EMERALD}>cos φ = |n₁ · n₂| / (|n₁|·|n₂|)</text>
      <text x={421} y={226} textAnchor="middle" fontSize={11} fill={DARK_EMERALD}>(abszolútérték miatt ≥ 0)</text>
    </svg>
  );
}

/** 7. Ponthalmazok egyenlete: oldalfelező merőleges és szögfelező egyenespár. */
export function LocusAngleBisectorFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Bal oldalon: PA = PB (oldalfelező merőleges)
  // Jobb oldalon: két metsző egyenes két egymásra merőleges szögfelezője
  const A = { x: 65, y: 185 };
  const B = { x: 205, y: 185 };
  const F = { x: 135, y: 185 };
  const P = { x: 135, y: 78 };

  const M = { x: 385, y: 135 };

  return (
    <svg
      viewBox="0 0 520 250"
      role="img"
      aria-label="Két ponttól egyenlő távolságra lévő pontok halmaza és két egyenes szögfelezői"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Bal panel: PA = PB */}
      <text x={135} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>PA = PB (felezőmerőleges)</text>
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={SLATE} strokeWidth={2} />
      <line x1={F.x} y1={42} x2={F.x} y2={228} stroke={INDIGO} strokeWidth={2.4} />
      {rightAngleMark(F.x, F.y, B.x, B.y, P.x, P.y, 13, INDIGO)}
      <line x1={P.x} y1={P.y} x2={A.x} y2={A.y} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="5 3" />
      <line x1={P.x} y1={P.y} x2={B.x} y2={B.y} stroke={EMERALD} strokeWidth={1.8} strokeDasharray="5 3" />
      <circle cx={A.x} cy={A.y} r={4.5} fill={SLATE} />
      <text x={A.x - 14} y={A.y + 18} fontSize={13} fontWeight={700} fill={SLATE}>A</text>
      <circle cx={B.x} cy={B.y} r={4.5} fill={SLATE} />
      <text x={B.x + 6} y={B.y + 18} fontSize={13} fontWeight={700} fill={SLATE}>B</text>
      <circle cx={P.x} cy={P.y} r={5} fill={EMERALD} stroke="#fff" strokeWidth={1.5} />
      <text x={P.x + 9} y={P.y + 4} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>P(x; y)</text>
      <text x={85} y={128} fontSize={12} fontWeight={600} fill={DARK_EMERALD}>d</text>
      <text x={178} y={128} fontSize={12} fontWeight={600} fill={DARK_EMERALD}>d</text>

      {/* Elválasztó vonal */}
      <line x1={255} y1={20} x2={255} y2={235} stroke={GRID} strokeWidth={1.5} strokeDasharray="4 4" />

      {/* Jobb panel: Szögfelező pár s1 ⊥ s2 */}
      <text x={385} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>Két egyenes szögfelezői (s₁ ⊥ s₂)</text>
      {/* e1: vízszinteshez ±28° */}
      <line x1={285} y1={188} x2={485} y2={82} stroke={SLATE} strokeWidth={2} />
      <text x={487} y={84} fontSize={12} fontWeight={700} fill={SLATE}>e₁</text>
      <line x1={285} y1={82} x2={485} y2={188} stroke={SLATE} strokeWidth={2} />
      <text x={487} y={193} fontSize={12} fontWeight={700} fill={SLATE}>e₂</text>

      {/* s1 (vízszintes) és s2 (függőleges) */}
      <line x1={275} y1={M.y} x2={495} y2={M.y} stroke={ROSE} strokeWidth={2.2} strokeDasharray="6 3" />
      <text x={488} y={M.y - 6} fontSize={12} fontWeight={700} fill={DARK_ROSE}>s₁</text>
      <line x1={M.x} y1={42} x2={M.x} y2={228} stroke={PURPLE} strokeWidth={2.2} strokeDasharray="6 3" />
      <text x={M.x + 8} y={54} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>s₂</text>

      {rightAngleMark(M.x, M.y, 450, M.y, M.x, 70, 14, PURPLE)}
      <circle cx={M.x} cy={M.y} r={4} fill={SLATE} />
    </svg>
  );
}

/** 8. Pont tükörképe egyenesre (merőleges, talppont, tükörkép). */
export function PointReflectionLineFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Tükörtengely e: (90, 225) -> (430, 55), meredekség -0.5 SVG-ben
  // Talppont T(260, 140)
  // Merőleges irány: (1, 2) -> egységben (0.447, 0.894), távolság d = 80
  // P = (260 - 36, 140 - 72) = (224, 68)
  // P' = (260 + 36, 140 + 72) = (296, 212)
  const T = { x: 260, y: 140 };
  const P = { x: 224, y: 68 };
  const Pp = { x: 296, y: 212 };

  return (
    <svg
      viewBox="0 0 520 260"
      role="img"
      aria-label="Pont tükörképe egyenesre a merőleges talppontján keresztül"
      style={{ width: '100%', maxWidth, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      {/* Tükörtengely e */}
      <line x1={75} y1={232} x2={445} y2={48} stroke={INDIGO} strokeWidth={2.6} />
      <text x={450} y={50} fontSize={15} fontWeight={700} fill={DARK_INDIGO} fontStyle="italic">e</text>

      {/* Merőleges egyenes m */}
      <line x1={206} y1={32} x2={314} y2={248} stroke={ROSE} strokeWidth={2} strokeDasharray="6 4" />
      <text x={200} y={38} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_ROSE}>m ⊥ e</text>

      {/* Magyar derékszög-jelölés T-nél */}
      {rightAngleMark(T.x, T.y, 445, 48, P.x, P.y, 15, SLATE)}

      {/* Egyenlő távolság jelölése */}
      <text x={228} y={114} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>d</text>
      <text x={265} y={186} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>d</text>

      {/* Pontok P, T, P' */}
      <circle cx={P.x} cy={P.y} r={5.5} fill={PURPLE} stroke="#fff" strokeWidth={1.6} />
      <text x={P.x + 12} y={P.y + 4} fontSize={14} fontWeight={700} fill={DARK_PURPLE}>P</text>

      <circle cx={T.x} cy={T.y} r={5} fill={EMERALD} stroke="#fff" strokeWidth={1.6} />
      <text x={T.x + 14} y={T.y + 18} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>T (talppont)</text>

      <circle cx={Pp.x} cy={Pp.y} r={5.5} fill={ROSE} stroke="#fff" strokeWidth={1.6} />
      <text x={Pp.x + 12} y={Pp.y + 6} fontSize={14} fontWeight={700} fill={DARK_ROSE}>P′</text>

      {/* 3 lépéses doboz */}
      <rect x={22} y={24} width={166} height={106} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={105} y={44} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>Tükrözés 3 lépése</text>
      <text x={32} y={66} fontSize={11.5} fill={SLATE}>1. m ⊥ e egyenes P-n át</text>
      <text x={32} y={86} fontSize={11.5} fill={SLATE}>2. T = e ∩ m talppont</text>
      <text x={32} y={106} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>3. P′ = 2T − P</text>
    </svg>
  );
}
