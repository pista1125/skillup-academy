/** 8.1 A függvény fogalma – középszintű kvíz saját ábrái (a megoldást nem árulják el). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

function arrow(x1: number, y1: number, x2: number, y2: number, color = INDIGO) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const hx = x2 - ux * 7;
  const hy = y2 - uy * 7;
  const px = -uy * 3.8;
  const py = ux * 3.8;
  return (
    <g>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={color} strokeWidth={1.7} />
      <polygon points={`${x2},${y2} ${hx + px},${hy + py} ${hx - px},${hy - py}`} fill={color} />
    </g>
  );
}

/** 1. Nyíldiagram függvény-felismeréshez (nem árulja el, hogy függvény-e). */
export function QuizArrowDiagram({
  left = ['1', '2', '3'],
  right = ['a', 'b', 'c'],
  edges = [
    [0, 0],
    [1, 0],
    [2, 2],
  ],
  maxWidth = 340,
}: {
  left?: string[];
  right?: string[];
  edges?: [number, number][];
  maxWidth?: number;
}) {
  const ly = (i: number) => 46 + i * 40;
  const ry = (i: number) => 46 + i * 40;
  return (
    <svg viewBox="0 0 320 175" role="img" aria-label="Nyíldiagram hozzárendelés vizsgálatához" style={{ maxWidth }}>
      <ellipse cx={82} cy={88} rx={42} ry={66} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <ellipse cx={238} cy={88} rx={42} ry={66} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={82} y={170} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        A
      </text>
      <text x={238} y={170} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>
      {left.map((lab, i) => (
        <g key={`l${i}`}>
          <circle cx={96} cy={ly(i)} r={3.5} fill={DARK_PURPLE} />
          <text x={84} y={ly(i) + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
            {lab}
          </text>
        </g>
      ))}
      {right.map((lab, i) => (
        <g key={`r${i}`}>
          <circle cx={224} cy={ry(i)} r={3.5} fill={DARK_INDIGO} />
          <text x={236} y={ry(i) + 4} textAnchor="start" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
            {lab}
          </text>
        </g>
      ))}
      {edges.map(([a, b], idx) => (
        <g key={`e${idx}`}>{arrow(102, ly(a), 218, ry(b), INDIGO)}</g>
      ))}
    </svg>
  );
}

/** 2. Törött/sima grafikon teli és üres végpontokkal (Df, Rf, f(x0) leolvasáshoz). */
export function QuizCurveGraph({ maxWidth = 380 }: { maxWidth?: number }) {
  // x ∈ [-4, 5], y ∈ [-3, 4], pontok: (-3, 2) teli -> (-1, -2) -> (2, 3) -> (4, 0) üres
  const sc = 34;
  const ox = 42 + 4 * sc; // 178
  const oy = 22 + 4 * sc; // 158
  const px = (x: number) => ox + x * sc;
  const py = (y: number) => oy - y * sc;

  return (
    <svg viewBox="0 0 380 262" role="img" aria-label="Függvény grafikonja koordináta-rendszerben" style={{ maxWidth }}>
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((xv) => (
        <line key={`vx${xv}`} x1={px(xv)} y1={py(4)} x2={px(xv)} y2={py(-3)} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 0, 1, 2, 3, 4].map((yv) => (
        <line key={`hy${yv}`} x1={px(-4)} y1={py(yv)} x2={px(5)} y2={py(yv)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={px(-4) - 6} y1={oy} x2={px(5) + 12} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <line x1={ox} y1={py(-3) + 6} x2={ox} y2={py(4) - 10} stroke={SLATE} strokeWidth={1.6} />
      <text x={px(5) + 15} y={oy + 4} fontSize={12.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 7} y={py(4) - 2} fontSize={12.5} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>
      {[-3, -2, -1, 1, 2, 3, 4].map((xv) => (
        <text key={`tx${xv}`} x={px(xv)} y={oy + 15} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          {String(xv).replace('-', '−')}
        </text>
      ))}
      {[-2, -1, 1, 2, 3].map((yv) => (
        <text key={`ty${yv}`} x={ox - 9} y={py(yv) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
          {String(yv).replace('-', '−')}
        </text>
      ))}
      <polyline
        points={`${px(-3)},${py(2)} ${px(-1)},${py(-2)} ${px(2)},${py(3)} ${px(4)},${py(0)}`}
        fill="none"
        stroke={INDIGO}
        strokeWidth={2.6}
      />
      <circle cx={px(-3)} cy={py(2)} r={5} fill={INDIGO} />
      <circle cx={px(-1)} cy={py(-2)} r={4} fill={INDIGO} />
      <circle cx={px(2)} cy={py(3)} r={4} fill={INDIGO} />
      <circle cx={px(4)} cy={py(0)} r={5} fill="#ffffff" stroke={INDIGO} strokeWidth={2.4} />
    </svg>
  );
}

/** 3. Négy kis grafikon (A, B, C, D) – függőleges egyenes próba kvízkérdéshez. */
export function QuizVerticalTestGrid({ maxWidth = 440 }: { maxWidth?: number }) {
  const box = (x: number, y: number, label: string, content: React.ReactNode) => (
    <g key={label}>
      <rect x={x} y={y} width={196} height={106} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <text x={x + 12} y={y + 20} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        {label}
      </text>
      <line x1={x + 30} y1={y + 56} x2={x + 178} y2={y + 56} stroke={MUTED} strokeWidth={1.1} />
      <line x1={x + 104} y1={y + 94} x2={x + 104} y2={y + 18} stroke={MUTED} strokeWidth={1.1} />
      {content}
    </g>
  );
  return (
    <svg viewBox="0 0 420 232" role="img" aria-label="Négy grafikon: melyik nem függvény?" style={{ maxWidth }}>
      {/* A: vízszintes egyenes (függvény) */}
      {box(8, 8, 'A)', <line x1={46} y1={44} x2={176} y2={44} stroke={INDIGO} strokeWidth={2.4} />)}
      {/* B: V-alak (függvény) */}
      {box(216, 8, 'B)', <polyline points="264,34 320,76 376,34" fill="none" stroke={INDIGO} strokeWidth={2.4} />)}
      {/* C: fekvő parabola (NEM függvény) */}
      {box(8, 120, 'C)', <path d="M 164 142 Q 66 176 164 210" fill="none" stroke={INDIGO} strokeWidth={2.4} />)}
      {/* D: köbös görbe (függvény) */}
      {box(216, 120, 'D)', <path d="M 262 204 C 296 204 306 176 320 176 C 334 176 344 148 378 148" fill="none" stroke={INDIGO} strokeWidth={2.4} />)}
    </svg>
  );
}

/** 4. Parkolási díj lépcsős grafikon (szöveges/grafikonos feladathoz). */
export function QuizStepGraph({ maxWidth = 380 }: { maxWidth?: number }) {
  // x: idő (óra) 0..4, y: díj (Ft) 0..1600
  const left = 58;
  const bottom = 186;
  const scX = 68;
  const scY = 38; // 400 Ft = 38 px
  const px = (t: number) => left + t * scX;
  const py = (ft: number) => bottom - (ft / 400) * scY;

  return (
    <svg viewBox="0 0 370 225" role="img" aria-label="Parkolási díj az idő függvényében" style={{ maxWidth }}>
      {[1, 2, 3, 4].map((t) => (
        <line key={`v${t}`} x1={px(t)} y1={py(1600)} x2={px(t)} y2={bottom} stroke={GRID} strokeWidth={1} />
      ))}
      {[400, 800, 1200, 1600].map((ft) => (
        <line key={`h${ft}`} x1={left} y1={py(ft)} x2={px(4)} y2={py(ft)} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={left} y1={bottom} x2={px(4) + 18} y2={bottom} stroke={SLATE} strokeWidth={1.6} />
      <line x1={left} y1={bottom} x2={left} y2={py(1600) - 14} stroke={SLATE} strokeWidth={1.6} />
      <text x={px(4) + 16} y={bottom + 16} textAnchor="end" fontSize={11} fontWeight={700} fill={SLATE}>
        idő (óra)
      </text>
      <text x={left + 6} y={py(1600) - 8} fontSize={11} fontWeight={700} fill={SLATE}>
        díj (Ft)
      </text>
      {[0, 1, 2, 3, 4].map((t) => (
        <text key={`tx${t}`} x={px(t)} y={bottom + 16} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          {t}
        </text>
      ))}
      {[400, 800, 1200, 1600].map((ft) => (
        <text key={`ty${ft}`} x={left - 8} y={py(ft) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
          {ft}
        </text>
      ))}
      {/* Lépcsők: (0;1] -> 400, (1;2] -> 800, (2;3] -> 1200, (3;4] -> 1600 */}
      {[
        { a: 0, b: 1, y: 400 },
        { a: 1, b: 2, y: 800 },
        { a: 2, b: 3, y: 1200 },
        { a: 3, b: 4, y: 1600 },
      ].map((s) => (
        <g key={s.a}>
          <line x1={px(s.a)} y1={py(s.y)} x2={px(s.b)} y2={py(s.y)} stroke={PURPLE} strokeWidth={2.8} />
          <circle cx={px(s.a)} cy={py(s.y)} r={4.2} fill="#ffffff" stroke={PURPLE} strokeWidth={2} />
          <circle cx={px(s.b)} cy={py(s.y)} r={4.2} fill={PURPLE} />
        </g>
      ))}
    </svg>
  );
}
