/** 13.2 Pontok, felezőpont, osztópont, távolság – egyedi SVG ábrák (magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const LIGHT = '#cbd5e1';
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
 * Magyar derékszög-jelölés: negyedkörív + benne középponti pont.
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

/** 1. Két pont távolsága Pitagorasz-tétellel a koordináta-rendszerben. */
export function DistancePythagorasFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const ox = 65;
  const oy = 215;
  const A = { x: 145, y: 165 };
  const B = { x: 355, y: 65 };
  const C = { x: B.x, y: A.y };

  return (
    <svg
      viewBox="0 0 520 265"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két pont távolsága a koordináta-rendszerben Pitagorasz-tétellel"
    >
      <rect x={0} y={0} width={520} height={265} rx={12} fill="#f8fafc" />

      {/* Rács */}
      {[105, 145, 185, 225, 265, 305, 345, 385, 425].map((x) => (
        <line key={`gx-${x}`} x1={x} y1={25} x2={x} y2={230} stroke={GRID} strokeWidth={1} />
      ))}
      {[55, 95, 135, 175, 215].map((y) => (
        <line key={`gy-${y}`} x1={40} y1={y} x2={465} y2={y} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={35} y1={oy} x2={475} y2={oy} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="475,215 466,210 466,220" fill={SLATE} />
      <text x={483} y={220} fontSize={14} fontWeight={700} fill={SLATE} fontStyle="italic">
        x
      </text>

      <line x1={ox} y1={242} x2={ox} y2={20} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="65,20 60,29 70,29" fill={SLATE} />
      <text x={73} y={29} fontSize={14} fontWeight={700} fill={SLATE} fontStyle="italic">
        y
      </text>
      <text x={51} y={232} fontSize={12} fill={MUTED}>
        O
      </text>

      {/* Vetületek a tengelyekre */}
      <line x1={A.x} y1={A.y} x2={A.x} y2={oy} stroke={LIGHT} strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={A.x} y1={A.y} x2={ox} y2={A.y} stroke={LIGHT} strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={B.x} y1={B.y} x2={B.x} y2={oy} stroke={LIGHT} strokeWidth={1.4} strokeDasharray="4 4" />
      <line x1={B.x} y1={B.y} x2={ox} y2={B.y} stroke={LIGHT} strokeWidth={1.4} strokeDasharray="4 4" />

      {/* Tengelyfeliratok */}
      <text x={A.x} y={oy + 17} textAnchor="middle" fontSize={12} fill={SLATE}>
        x<tspan dy={3} fontSize={9}>A</tspan>
      </text>
      <text x={B.x} y={oy + 17} textAnchor="middle" fontSize={12} fill={SLATE}>
        x<tspan dy={3} fontSize={9}>B</tspan>
      </text>
      <text x={ox - 10} y={A.y + 4} textAnchor="end" fontSize={12} fill={SLATE}>
        y<tspan dy={3} fontSize={9}>A</tspan>
      </text>
      <text x={ox - 10} y={B.y + 4} textAnchor="end" fontSize={12} fill={SLATE}>
        y<tspan dy={3} fontSize={9}>B</tspan>
      </text>

      {/* Derékszögű háromszög kitöltés */}
      <polygon points={`${A.x},${A.y} ${C.x},${C.y} ${B.x},${B.y}`} fill={LILAC} opacity={0.55} />

      {/* Befogók */}
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={EMERALD} strokeWidth={2.4} />
      <line x1={C.x} y1={C.y} x2={B.x} y2={B.y} stroke={AMBER} strokeWidth={2.4} />

      {/* Átfogó (távolság) */}
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={PURPLE} strokeWidth={3} />

      {/* Magyar derékszög-jelölés C-nél */}
      {rightAngleMark(C.x, C.y, A.x, A.y, B.x, B.y, 16, SLATE)}

      {/* Oldalfeliratok */}
      <text x={(A.x + C.x) / 2} y={C.y + 20} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        |x<tspan dy={3} fontSize={10}>B</tspan><tspan dy={-3}> − x</tspan><tspan dy={3} fontSize={10}>A</tspan><tspan dy={-3}>|</tspan>
      </text>
      <text x={C.x + 12} y={(C.y + B.y) / 2 + 4} fontSize={13} fontWeight={700} fill={DARK_AMBER}>
        |y<tspan dy={3} fontSize={10}>B</tspan><tspan dy={-3}> − y</tspan><tspan dy={3} fontSize={10}>A</tspan><tspan dy={-3}>|</tspan>
      </text>

      {/* Átfogó címke */}
      <g transform="translate(222, 95)">
        <rect x={-38} y={-14} width={76} height={24} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
        <text x={0} y={3} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
          d(A, B)
        </text>
      </g>

      {/* Pontok */}
      <circle cx={A.x} cy={A.y} r={5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.8} />
      <text x={A.x - 10} y={A.y - 10} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        A(x<tspan dy={3} fontSize={10}>A</tspan><tspan dy={-3}>; y</tspan><tspan dy={3} fontSize={10}>A</tspan><tspan dy={-3}>)</tspan>
      </text>

      <circle cx={B.x} cy={B.y} r={5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.8} />
      <text x={B.x + 10} y={B.y - 8} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        B(x<tspan dy={3} fontSize={10}>B</tspan><tspan dy={-3}>; y</tspan><tspan dy={3} fontSize={10}>B</tspan><tspan dy={-3}>)</tspan>
      </text>

      <circle cx={C.x} cy={C.y} r={3.5} fill={SLATE} />
      <text x={C.x + 10} y={C.y + 15} fontSize={12} fontWeight={600} fill={MUTED}>
        C(x<tspan dy={3} fontSize={9}>B</tspan><tspan dy={-3}>; y</tspan><tspan dy={3} fontSize={9}>A</tspan><tspan dy={-3}>)</tspan>
      </text>
    </svg>
  );
}

/** 2. Szakasz felezőpontja és középpontos tükrözés. */
export function MidpointReflectionFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const A = { x: 95, y: 175 };
  const B = { x: 425, y: 65 };
  const F = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };

  return (
    <svg
      viewBox="0 0 520 245"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Szakasz felezőpontja és egy pont tükörképe egy középpontra"
    >
      <rect x={0} y={0} width={520} height={245} rx={12} fill="#f8fafc" />

      {/* Szakasz két fele */}
      <line x1={A.x} y1={A.y} x2={F.x} y2={F.y} stroke={INDIGO} strokeWidth={3} />
      <line x1={F.x} y1={F.y} x2={B.x} y2={B.y} stroke={EMERALD} strokeWidth={3} />

      {/* Egyenlő szakaszok jelölése (dupla vonás) */}
      <line x1={174} y1={141} x2={182} y2={155} stroke={INDIGO} strokeWidth={2} />
      <line x1={180} y1={139} x2={188} y2={153} stroke={INDIGO} strokeWidth={2} />

      <line x1={338} y1={86} x2={346} y2={100} stroke={EMERALD} strokeWidth={2} />
      <line x1={344} y1={84} x2={352} y2={98} stroke={EMERALD} strokeWidth={2} />

      {/* Tükrözés nyíl (ívben alul) */}
      <path
        d="M 110 188 Q 260 232 412 85"
        fill="none"
        stroke={ROSE}
        strokeWidth={1.8}
        strokeDasharray="6 4"
      />
      <polygon points="416,80 405,84 412,91" fill={ROSE} />

      {/* Képlet dobozok */}
      <rect x={28} y={24} width={225} height={46} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={140} y={43} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Felezőpont (számtani közép)
      </text>
      <text x={140} y={61} textAnchor="middle" fontSize={12} fill={SLATE}>
        F = ((x<tspan dy={2} fontSize={9}>A</tspan><tspan dy={-2}>+x</tspan><tspan dy={2} fontSize={9}>B</tspan><tspan dy={-2}>)/2 ; (y</tspan><tspan dy={2} fontSize={9}>A</tspan><tspan dy={-2}>+y</tspan><tspan dy={2} fontSize={9}>B</tspan><tspan dy={-2}>)/2)</tspan>
      </text>

      <rect x={265} y={176} width={230} height={48} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={380} y={196} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Tükrözés F-re (B = A′ visszakeresése)
      </text>
      <text x={380} y={214} textAnchor="middle" fontSize={12} fill={SLATE}>
        x<tspan dy={2} fontSize={9}>B</tspan><tspan dy={-2}> = 2x</tspan><tspan dy={2} fontSize={9}>F</tspan><tspan dy={-2}> − x</tspan><tspan dy={2} fontSize={9}>A</tspan><tspan dy={-2}>,  y</tspan><tspan dy={2} fontSize={9}>B</tspan><tspan dy={-2}> = 2y</tspan><tspan dy={2} fontSize={9}>F</tspan><tspan dy={-2}> − y</tspan><tspan dy={2} fontSize={9}>A</tspan>
      </text>

      {/* Pontok */}
      <circle cx={A.x} cy={A.y} r={5.5} fill={INDIGO} stroke="#ffffff" strokeWidth={2} />
      <text x={A.x - 10} y={A.y + 4} textAnchor="end" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        A
      </text>

      <circle cx={F.x} cy={F.y} r={6} fill={PURPLE} stroke="#ffffff" strokeWidth={2} />
      <text x={F.x - 14} y={F.y - 12} textAnchor="end" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        F (felezőpont)
      </text>

      <circle cx={B.x} cy={B.y} r={5.5} fill={EMERALD} stroke="#ffffff" strokeWidth={2} />
      <text x={B.x + 12} y={B.y + 4} fontSize={14} fontWeight={700} fill={DARK_EMERALD}>
        B = A′
      </text>
    </svg>
  );
}

/** 3. Szakasz harmadolópontjai (H1 és H2). */
export function TrisectionPointsFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const A = { x: 70, y: 120 };
  const B = { x: 450, y: 120 };
  const H1 = { x: A.x + (B.x - A.x) / 3, y: 120 };
  const H2 = { x: A.x + (2 * (B.x - A.x)) / 3, y: 120 };

  return (
    <svg
      viewBox="0 0 520 225"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Egy AB szakasz két harmadolópontja és az 1:2 illetve 2:1 arányok"
    >
      <rect x={0} y={0} width={520} height={225} rx={12} fill="#f8fafc" />

      {/* Három egyenlő harmad */}
      <line x1={A.x} y1={A.y} x2={H1.x} y2={H1.y} stroke={INDIGO} strokeWidth={3.2} />
      <line x1={H1.x} y1={H1.y} x2={H2.x} y2={H2.y} stroke={PURPLE} strokeWidth={3.2} />
      <line x1={H2.x} y1={H2.y} x2={B.x} y2={B.y} stroke={EMERALD} strokeWidth={3.2} />

      {/* Egyenlő szakaszok jelölése */}
      {[133, 260, 387].map((mx) => (
        <line key={mx} x1={mx} y1={112} x2={mx} y2={128} stroke={SLATE} strokeWidth={2} />
      ))}

      {/* Felső kapcsok: 1 rész - 1 rész - 1 rész */}
      <path d="M 74 102 Q 133 82 192 102" fill="none" stroke={MUTED} strokeWidth={1.4} />
      <text x={133} y={84} textAnchor="middle" fontSize={12} fontWeight={600} fill={MUTED}>
        1/3
      </text>
      <path d="M 201 102 Q 260 82 319 102" fill="none" stroke={MUTED} strokeWidth={1.4} />
      <text x={260} y={84} textAnchor="middle" fontSize={12} fontWeight={600} fill={MUTED}>
        1/3
      </text>
      <path d="M 328 102 Q 387 82 446 102" fill="none" stroke={MUTED} strokeWidth={1.4} />
      <text x={387} y={84} textAnchor="middle" fontSize={12} fontWeight={600} fill={MUTED}>
        1/3
      </text>

      {/* Pontok */}
      <circle cx={A.x} cy={A.y} r={6} fill={SLATE} stroke="#ffffff" strokeWidth={2} />
      <text x={A.x} y={A.y - 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        A
      </text>

      <circle cx={H1.x} cy={H1.y} r={6.5} fill={PURPLE} stroke="#ffffff" strokeWidth={2} />
      <text x={H1.x} y={H1.y - 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        H<tspan dy={3} fontSize={10}>1</tspan>
      </text>

      <circle cx={H2.x} cy={H2.y} r={6.5} fill={EMERALD} stroke="#ffffff" strokeWidth={2} />
      <text x={H2.x} y={H2.y - 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_EMERALD}>
        H<tspan dy={3} fontSize={10}>2</tspan>
      </text>

      <circle cx={B.x} cy={B.y} r={6} fill={SLATE} stroke="#ffffff" strokeWidth={2} />
      <text x={B.x} y={B.y - 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        B
      </text>

      {/* Alsó kártyák a súlyozott képletekkel */}
      <rect x={42} y={148} width={205} height={56} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={144} y={169} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        H<tspan dy={2} fontSize={9}>1</tspan><tspan dy={-2}> (A-hoz közelebbi, 1 : 2)</tspan>
      </text>
      <text x={144} y={191} textAnchor="middle" fontSize={13} fontWeight={600} fill={SLATE}>
        H<tspan dy={2} fontSize={9}>1</tspan><tspan dy={-2}> = (2·A + B) / 3</tspan>
      </text>

      <rect x={273} y={148} width={205} height={56} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.3} />
      <text x={375} y={169} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        H<tspan dy={2} fontSize={9}>2</tspan><tspan dy={-2}> (B-hez közelebbi, 2 : 1)</tspan>
      </text>
      <text x={375} y={191} textAnchor="middle" fontSize={13} fontWeight={600} fill={SLATE}>
        H<tspan dy={2} fontSize={9}>2</tspan><tspan dy={-2}> = (A + 2·B) / 3</tspan>
      </text>
    </svg>
  );
}

/** 4. A háromszög súlypontja és súlyvonalai (2:1 arány). */
export function TriangleCentroidFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const A = { x: 85, y: 210 };
  const B = { x: 425, y: 200 };
  const C = { x: 220, y: 38 };
  const Fa = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
  const Fb = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
  const Fc = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
  const S = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };

  return (
    <svg
      viewBox="0 0 520 250"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Háromszög súlyvonalai és S súlypontja a 2:1 arányú osztással"
    >
      <rect x={0} y={0} width={520} height={250} rx={12} fill="#f8fafc" />

      {/* Háromszög kitöltés */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill={INDIGO_BG}
        opacity={0.45}
        stroke={INDIGO}
        strokeWidth={2.4}
      />

      {/* Súlyvonalak */}
      <line x1={A.x} y1={A.y} x2={Fa.x} y2={Fa.y} stroke={MUTED} strokeWidth={1.6} strokeDasharray="5 4" />
      <line x1={B.x} y1={B.y} x2={Fb.x} y2={Fb.y} stroke={MUTED} strokeWidth={1.6} strokeDasharray="5 4" />
      {/* Kiemelt súlyvonal C-ből Fc-be */}
      <line x1={C.x} y1={C.y} x2={S.x} y2={S.y} stroke={PURPLE} strokeWidth={2.8} />
      <line x1={S.x} y1={S.y} x2={Fc.x} y2={Fc.y} stroke={AMBER} strokeWidth={2.8} />

      {/* 2 rész és 1 rész jelölés */}
      <text x={(C.x + S.x) / 2 + 16} y={(C.y + S.y) / 2} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        2 rész
      </text>
      <text x={(S.x + Fc.x) / 2 + 16} y={(S.y + Fc.y) / 2 + 4} fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        1 rész
      </text>

      {/* Oldalfelezőpontok */}
      {[
        { p: Fa, label: 'F', sub: 'a', dx: 12, dy: -4 },
        { p: Fb, label: 'F', sub: 'b', dx: -16, dy: -4 },
        { p: Fc, label: 'F', sub: 'c', dx: 0, dy: 20 },
      ].map((item) => (
        <g key={item.sub}>
          <circle cx={item.p.x} cy={item.p.y} r={4} fill={EMERALD} stroke="#ffffff" strokeWidth={1.5} />
          <text
            x={item.p.x + item.dx}
            y={item.p.y + item.dy}
            textAnchor="middle"
            fontSize={12}
            fontWeight={700}
            fill={DARK_EMERALD}
          >
            {item.label}
            <tspan dy={3} fontSize={9}>
              {item.sub}
            </tspan>
          </text>
        </g>
      ))}

      {/* Csúcsok */}
      <circle cx={A.x} cy={A.y} r={5.5} fill={INDIGO} stroke="#ffffff" strokeWidth={2} />
      <text x={A.x - 14} y={A.y + 8} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        A
      </text>

      <circle cx={B.x} cy={B.y} r={5.5} fill={INDIGO} stroke="#ffffff" strokeWidth={2} />
      <text x={B.x + 12} y={B.y + 6} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>

      <circle cx={C.x} cy={C.y} r={5.5} fill={INDIGO} stroke="#ffffff" strokeWidth={2} />
      <text x={C.x} y={C.y - 12} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        C
      </text>

      {/* Súlypont */}
      <circle cx={S.x} cy={S.y} r={6.5} fill={ROSE} stroke="#ffffff" strokeWidth={2} />
      <text x={S.x - 16} y={S.y - 8} textAnchor="end" fontSize={15} fontWeight={700} fill={DARK_ROSE}>
        S
      </text>

      {/* Képlet doboz jobb felül */}
      <rect x={312} y={24} width={186} height={54} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={405} y={44} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Súlypont koordinátái
      </text>
      <text x={405} y={65} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={SLATE}>
        S = ((A + B + C) / 3)
      </text>
    </svg>
  );
}

/** 5. Paralelogramma negyedik csúcsa (átlók közös felezőpontja és egyenlő vektorok). */
export function ParallelogramFourthVertexFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const A = { x: 90, y: 190 };
  const B = { x: 310, y: 190 };
  const C = { x: 400, y: 65 };
  const D = { x: A.x + (C.x - B.x), y: A.y + (C.y - B.y) };
  const K = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };

  return (
    <svg
      viewBox="0 0 520 245"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="ABCD paralelogramma negyedik D csúcsának meghatározása az átlók közös K felezőpontjával"
    >
      <rect x={0} y={0} width={520} height={245} rx={12} fill="#f8fafc" />

      {/* Paralelogramma */}
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill={EMERALD_BG}
        opacity={0.35}
        stroke={INDIGO}
        strokeWidth={2.2}
      />

      {/* Átlók */}
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={PURPLE} strokeWidth={2} strokeDasharray="6 4" />
      <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={AMBER} strokeWidth={2} strokeDasharray="6 4" />

      {/* Egyenlő oldalirányú vektorok kiemelése (AB és DC) */}
      <line x1={A.x} y1={A.y} x2={B.x - 6} y2={B.y} stroke={EMERALD} strokeWidth={3} />
      <polygon points={`${B.x - 2},${B.y} ${B.x - 13},${B.y - 5} ${B.x - 13},${B.y + 5}`} fill={EMERALD} />
      <line x1={D.x} y1={D.y} x2={C.x - 6} y2={C.y} stroke={EMERALD} strokeWidth={3} />
      <polygon points={`${C.x - 2},${C.y} ${C.x - 13},${C.y - 5} ${C.x - 13},${C.y + 5}`} fill={EMERALD} />

      {/* Közös felezőpont K */}
      <circle cx={K.x} cy={K.y} r={5.5} fill={PURPLE} stroke="#ffffff" strokeWidth={2} />
      <text x={K.x + 12} y={K.y + 4} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        K (közös felezőpont)
      </text>

      {/* Csúcsok */}
      <circle cx={A.x} cy={A.y} r={5.5} fill={INDIGO} stroke="#ffffff" strokeWidth={2} />
      <text x={A.x - 14} y={A.y + 6} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        A
      </text>

      <circle cx={B.x} cy={B.y} r={5.5} fill={INDIGO} stroke="#ffffff" strokeWidth={2} />
      <text x={B.x + 12} y={B.y + 6} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>

      <circle cx={C.x} cy={C.y} r={5.5} fill={INDIGO} stroke="#ffffff" strokeWidth={2} />
      <text x={C.x + 12} y={C.y + 4} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        C
      </text>

      <circle cx={D.x} cy={D.y} r={6.5} fill={ROSE} stroke="#ffffff" strokeWidth={2} />
      <text x={D.x - 14} y={D.y - 6} textAnchor="end" fontSize={14} fontWeight={700} fill={DARK_ROSE}>
        D (?)
      </text>

      {/* Képlet */}
      <rect x={28} y={14} width={225} height={36} rx={8} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={140} y={37} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        A + C = B + D  ⇒  D = A + C − B
      </text>
    </svg>
  );
}

/** 6. Szakasz adott m:n arányú osztópontja (keresztbe súlyozás). */
export function RatioDivisionPointFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const A = { x: 75, y: 115 };
  const B = { x: 445, y: 115 };
  // m : n = 2 : 3 arányú szemléltetés
  const H = { x: A.x + ((B.x - A.x) * 2) / 5, y: 115 };

  return (
    <svg
      viewBox="0 0 520 235"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Szakasz adott m az n-hez arányú H osztópontja és a keresztbe súlyozott átlag képlete"
    >
      <rect x={0} y={0} width={520} height={235} rx={12} fill="#f8fafc" />

      {/* Szakasz két része */}
      <line x1={A.x} y1={A.y} x2={H.x} y2={H.y} stroke={PURPLE} strokeWidth={3.6} />
      <line x1={H.x} y1={H.y} x2={B.x} y2={B.y} stroke={AMBER} strokeWidth={3.6} />

      {/* Felső arányívek */}
      <path d={`M ${A.x + 4} 98 Q ${(A.x + H.x) / 2} 66 ${H.x - 4} 98`} fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <text x={(A.x + H.x) / 2} y={70} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        m rész
      </text>

      <path d={`M ${H.x + 4} 98 Q ${(H.x + B.x) / 2} 66 ${B.x - 4} 98`} fill="none" stroke={AMBER} strokeWidth={1.8} />
      <text x={(H.x + B.x) / 2} y={70} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_AMBER}>
        n rész
      </text>

      {/* Keresztbe súlyozás nyilak */}
      <path d={`M ${A.x + 6} 130 Q 170 165 235 168`} fill="none" stroke={AMBER} strokeWidth={1.6} strokeDasharray="4 3" />
      <text x={115} y={160} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        súlya: n
      </text>

      <path d={`M ${B.x - 6} 130 Q 360 165 295 168`} fill="none" stroke={PURPLE} strokeWidth={1.6} strokeDasharray="4 3" />
      <text x={365} y={160} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        súlya: m
      </text>

      {/* Pontok */}
      <circle cx={A.x} cy={A.y} r={6} fill={INDIGO} stroke="#ffffff" strokeWidth={2} />
      <text x={A.x - 14} y={A.y + 5} textAnchor="end" fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        A
      </text>

      <circle cx={H.x} cy={H.y} r={7} fill={ROSE} stroke="#ffffff" strokeWidth={2} />
      <text x={H.x} y={H.y - 16} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_ROSE}>
        H
      </text>

      <circle cx={B.x} cy={B.y} r={6} fill={INDIGO} stroke="#ffffff" strokeWidth={2} />
      <text x={B.x + 14} y={B.y + 5} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>

      {/* Képlet doboz alul */}
      <rect x={110} y={172} width={300} height={46} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={260} y={191} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        AH : HB = m : n  (keresztbe súlyozott átlag!)
      </text>
      <text x={260} y={209} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        H = (n · A + m · B) / (m + n)
      </text>
    </svg>
  );
}

/** 7. Pont és egyenes merőleges távolsága (magyar derékszög-jelöléssel). */
export function PointLineDistanceFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // e egyenes: (60, 210) -> (460, 110), irányvektor (400, -100) ~ (4, -1), normálvektor (1, 4)
  const L1 = { x: 55, y: 215 };
  const L2 = { x: 465, y: 112.5 };
  // Talppont T az egyenesen
  const T = { x: 260, y: 163.75 };
  // P0 a talppontból a (-1, -4) irányban eltolva (merőleges felfelé-balra)
  const scale = 28;
  const P0 = { x: T.x - 1 * scale, y: T.y - 4 * scale };
  // Normálvektor szemléltetése T-ből
  const Nend = { x: T.x + 1 * 16, y: T.y + 4 * 16 };

  return (
    <svg
      viewBox="0 0 520 250"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Pont és egyenes merőleges távolsága talpponttal és magyar derékszög-jelöléssel"
    >
      <rect x={0} y={0} width={520} height={250} rx={12} fill="#f8fafc" />

      {/* Egyenes e */}
      <line x1={L1.x} y1={L1.y} x2={L2.x} y2={L2.y} stroke={INDIGO} strokeWidth={2.8} />
      <text x={450} y={102} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        e: Ax + By + C = 0
      </text>

      {/* Merőleges távolságszakasz P0 -> T */}
      <line x1={P0.x} y1={P0.y} x2={T.x} y2={T.y} stroke={ROSE} strokeWidth={3} />

      {/* Magyar derékszög-jelölés T-nél */}
      {rightAngleMark(T.x, T.y, P0.x, P0.y, L2.x, L2.y, 16, SLATE)}

      {/* Normálvektor jelölése T-ből lefelé */}
      <line x1={T.x} y1={T.y} x2={Nend.x} y2={Nend.y} stroke={EMERALD} strokeWidth={2.4} />
      <polygon
        points={`${Nend.x + 2},${Nend.y + 7} ${Nend.x - 6},${Nend.y - 1} ${Nend.x + 5},${Nend.y - 4}`}
        fill={EMERALD}
      />
      <text x={Nend.x + 12} y={Nend.y + 4} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        n(A; B)
      </text>

      {/* d(P0, e) felirat */}
      <g transform="translate(186, 102)">
        <rect x={-38} y={-13} width={76} height={24} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
        <text x={0} y={3} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
          d(P<tspan dy={2} fontSize={9}>0</tspan><tspan dy={-2}>, e)</tspan>
        </text>
      </g>

      {/* Pontok */}
      <circle cx={P0.x} cy={P0.y} r={6} fill={ROSE} stroke="#ffffff" strokeWidth={2} />
      <text x={P0.x - 12} y={P0.y - 6} textAnchor="end" fontSize={13.5} fontWeight={700} fill={DARK_ROSE}>
        P<tspan dy={3} fontSize={10}>0</tspan><tspan dy={-3}>(x</tspan><tspan dy={3} fontSize={10}>0</tspan><tspan dy={-3}>; y</tspan><tspan dy={3} fontSize={10}>0</tspan><tspan dy={-3}>)</tspan>
      </text>

      <circle cx={T.x} cy={T.y} r={4.5} fill={SLATE} stroke="#ffffff" strokeWidth={1.5} />
      <text x={T.x - 12} y={T.y + 18} textAnchor="end" fontSize={12.5} fontWeight={700} fill={SLATE}>
        T (talppont)
      </text>

      {/* Képlet doboz bal felül */}
      <rect x={28} y={18} width={220} height={44} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.2} />
      <text x={138} y={36} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Pont–egyenes távolságképlet
      </text>
      <text x={138} y={54} textAnchor="middle" fontSize={12} fontWeight={600} fill={SLATE}>
        d = |Ax<tspan dy={2} fontSize={9}>0</tspan><tspan dy={-2}> + By</tspan><tspan dy={2} fontSize={9}>0</tspan><tspan dy={-2}> + C| / √(A² + B²)</tspan>
      </text>
    </svg>
  );
}

/** 8. Párhuzamos egyenesek távolsága (magyar derékszög-jelöléssel). */
export function ParallelLinesDistanceFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Két párhuzamos egyenes: irány (400, -100) ~ (4, -1), merőleges (1, 4)
  const e1A = { x: 50, y: 155 };
  const e1B = { x: 460, y: 52.5 };
  const e2A = { x: 60, y: 235 };
  const e2B = { x: 470, y: 132.5 };

  // Merőleges szakasz P1 (e1-en) -> P2 (e2-n)
  // e1: x + 4y = 670, e2: x + 4y = 1000 -> delta = 330, norm^2 = 17, t = 330/17 = 19.41
  const P1 = { x: 220, y: (670 - 220) / 4 }; // (220, 112.5)
  const t = 330 / 17;
  const P2 = { x: P1.x + t, y: P1.y + 4 * t };

  return (
    <svg
      viewBox="0 0 520 255"
      style={{ width: '100%', maxWidth, display: 'block', margin: '0 auto' }}
      role="img"
      aria-label="Két párhuzamos egyenes távolsága merőleges szakasszal és magyar derékszög-jelöléssel"
    >
      <rect x={0} y={0} width={520} height={255} rx={12} fill="#f8fafc" />

      {/* Egyenesek */}
      <line x1={e1A.x} y1={e1A.y} x2={e1B.x} y2={e1B.y} stroke={INDIGO} strokeWidth={2.8} />
      <text x={455} y={42} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        e<tspan dy={3} fontSize={9}>1</tspan><tspan dy={-3}>: Ax + By + C</tspan><tspan dy={3} fontSize={9}>1</tspan><tspan dy={-3}> = 0</tspan>
      </text>

      <line x1={e2A.x} y1={e2A.y} x2={e2B.x} y2={e2B.y} stroke={EMERALD} strokeWidth={2.8} />
      <text x={465} y={122} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        e<tspan dy={3} fontSize={9}>2</tspan><tspan dy={-3}>: Ax + By + C</tspan><tspan dy={3} fontSize={9}>2</tspan><tspan dy={-3}> = 0</tspan>
      </text>

      {/* Merőleges távolságszakasz */}
      <line x1={P1.x} y1={P1.y} x2={P2.x} y2={P2.y} stroke={ROSE} strokeWidth={3} />

      {/* Magyar derékszög-jelölés mindkét talppontnál */}
      {rightAngleMark(P1.x, P1.y, e1B.x, e1B.y, P2.x, P2.y, 15, SLATE)}
      {rightAngleMark(P2.x, P2.y, P1.x, P1.y, e2B.x, e2B.y, 15, SLATE)}

      {/* Pontok */}
      <circle cx={P1.x} cy={P1.y} r={5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.8} />
      <text x={P1.x - 10} y={P1.y - 10} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        P<tspan dy={2} fontSize={9}>1</tspan><tspan dy={-2}> ∈ e</tspan><tspan dy={2} fontSize={9}>1</tspan>
      </text>

      <circle cx={P2.x} cy={P2.y} r={5} fill={EMERALD} stroke="#ffffff" strokeWidth={1.8} />

      {/* Távolságcímke */}
      <g transform="translate(278, 148)">
        <rect x={-36} y={-13} width={72} height={24} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
        <text x={0} y={3} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
          d(e<tspan dy={2} fontSize={9}>1</tspan><tspan dy={-2}>, e</tspan><tspan dy={2} fontSize={9}>2</tspan><tspan dy={-2}>)</tspan>
        </text>
      </g>

      {/* Képlet doboz bal felül */}
      <rect x={28} y={18} width={220} height={44} rx={8} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={138} y={36} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        Azonos A és B együtthatók esetén
      </text>
      <text x={138} y={54} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        d = |C<tspan dy={2} fontSize={9}>1</tspan><tspan dy={-2}> − C</tspan><tspan dy={2} fontSize={9}>2</tspan><tspan dy={-2}>| / √(A² + B²)</tspan>
      </text>
    </svg>
  );
}
