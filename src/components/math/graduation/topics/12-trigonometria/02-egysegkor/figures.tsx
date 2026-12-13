/** 12.2 A szögfüggvények általánosítása, egységkör – elméleti és példa ábrák (magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const TEAL = '#0d9488';
const AMBER = '#d97706';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const TEAL_BG = '#ccfbf1';
const ROSE_BG = '#ffe4e6';
const AMBER_BG = '#fef3c7';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';

/**
 * Magyar derékszög-jelölés: negyedkörív + benne egy pont.
 * A (vx, vy) csúcsból az (ax, ay) és (bx, by) irányokba mutató merőleges szárak közé rajzolja.
 */
function RightAngle({
  vx,
  vy,
  ax,
  ay,
  bx,
  by,
  r = 14,
  color = SLATE,
}: {
  vx: number;
  vy: number;
  ax: number;
  ay: number;
  bx: number;
  by: number;
  r?: number;
  color?: string;
}) {
  const la = Math.hypot(ax - vx, ay - vy) || 1;
  const lb = Math.hypot(bx - vx, by - vy) || 1;
  const ux = (ax - vx) / la;
  const uy = (ay - vy) / la;
  const vx2 = (bx - vx) / lb;
  const vy2 = (by - vy) / lb;
  const p1x = vx + r * ux;
  const p1y = vy + r * uy;
  const p2x = vx + r * vx2;
  const p2y = vy + r * vy2;
  const cross = ux * vy2 - uy * vx2;
  const sweep = cross > 0 ? 1 : 0;
  const dotX = vx + 0.37 * r * (ux + vx2);
  const dotY = vy + 0.37 * r * (uy + vy2);
  return (
    <g>
      <path
        d={`M ${p1x.toFixed(2)} ${p1y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** Matematikai fokból (0° jobbra, óramutatóval ellentétesen növekvő) SVG pont. */
function polar(cx: number, cy: number, r: number, mathDeg: number) {
  const rad = (mathDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy - r * Math.sin(rad),
  };
}

/** Pozitív irányú (CCW) szögív startDeg-től endDeg-ig (matematikai fokokban, endDeg > startDeg). */
function ccwArcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number) {
  const p1 = polar(cx, cy, r, startDeg);
  const p2 = polar(cx, cy, r, endDeg);
  const diff = endDeg - startDeg;
  const largeArc = diff > 180 ? 1 : 0;
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
}

// ─────────────────────────────────────────────────────────────
// 1. Egységkör: P(cos α; sin α) koordináták és forgásszög
// ─────────────────────────────────────────────────────────────

export function UnitCircleCoordsFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  const cx = 200;
  const cy = 148;
  const r = 98;
  const deg = 52;
  const p = polar(cx, cy, r, deg);

  return (
    <svg viewBox="0 0 440 296" role="img" aria-label="Egységkörön forgatott P(cos α; sin α) pont koordinátái" style={{ maxWidth, width: '100%' }} className="mx-auto block">
      {/* Tengelyek */}
      <line x1={55} y1={cy} x2={355} y2={cy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="355,148 347,144 347,152" fill={SLATE} />
      <line x1={cx} y1={274} x2={cx} y2={22} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="200,22 196,30 204,30" fill={SLATE} />
      <text x={362} y={153} fontSize={14} fontWeight={700} fill={SLATE}>x</text>
      <text x={208} y={28} fontSize={14} fontWeight={700} fill={SLATE}>y</text>

      {/* Egységkör */}
      <circle cx={cx} cy={cy} r={r} fill={LILAC} fillOpacity={0.28} stroke={PURPLE} strokeWidth={2.2} />

      {/* Tengelymetszetek */}
      <circle cx={cx + r} cy={cy} r={3} fill={SLATE} />
      <text x={cx + r + 8} y={cy + 16} fontSize={12} fill={MUTED}>(1; 0)</text>
      <circle cx={cx} cy={cy - r} r={3} fill={SLATE} />
      <text x={cx + 8} y={cy - r - 6} fontSize={12} fill={MUTED}>(0; 1)</text>
      <circle cx={cx - r} cy={cy} r={3} fill={SLATE} />
      <text x={cx - r - 38} y={cy + 16} fontSize={12} fill={MUTED}>(−1; 0)</text>
      <circle cx={cx} cy={cy + r} r={3} fill={SLATE} />
      <text x={cx + 8} y={cy + r + 15} fontSize={12} fill={MUTED}>(0; −1)</text>

      {/* Vetületek */}
      <line x1={p.x} y1={p.y} x2={p.x} y2={cy} stroke={ROSE} strokeWidth={2.4} />
      <line x1={cx} y1={cy} x2={p.x} y2={cy} stroke={TEAL} strokeWidth={2.6} />
      <line x1={p.x} y1={p.y} x2={cx} y2={p.y} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4 4" />

      {/* Magyar derékszög a vetületnél */}
      <RightAngle vx={p.x} vy={cy} ax={cx} ay={cy} bx={p.x} by={p.y} r={13} color={SLATE} />

      {/* Sugár OP */}
      <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={INDIGO} strokeWidth={2.5} />
      <text x={(cx + p.x) / 2 - 22} y={(cy + p.y) / 2 - 6} fontSize={13} fontWeight={700} fill={INDIGO}>r = 1</text>

      {/* Forgásszög ív */}
      <path d={ccwArcPath(cx, cy, 32, 0, deg)} fill="none" stroke={PURPLE} strokeWidth={2} />
      <text x={cx + 38} y={cy - 13} fontSize={14} fontWeight={700} fill={DARK_PURPLE}>α</text>

      {/* P pont és felirat */}
      <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
      <text x={cx - 16} y={cy + 16} fontSize={12} fontWeight={700} fill={SLATE}>O</text>
      <circle cx={p.x} cy={p.y} r={5} fill={PURPLE} stroke="#fff" strokeWidth={1.8} />
      <text x={p.x + 10} y={p.y - 8} fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>P(cos α; sin α)</text>

      {/* Koordináta feliratok */}
      <text x={(cx + p.x) / 2 - 16} y={cy + 18} fontSize={12.5} fontWeight={700} fill={TEAL}>cos α</text>
      <text x={p.x + 7} y={(cy + p.y) / 2 + 4} fontSize={12.5} fontWeight={700} fill={ROSE}>sin α</text>
      <circle cx={cx} cy={p.y} r={3} fill={ROSE} />
      <text x={cx - 42} y={p.y + 4} fontSize={12} fontWeight={600} fill={ROSE}>sin α</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Ívmérték (radián) definíciója: i = r → 1 rad ≈ 57,3°
// ─────────────────────────────────────────────────────────────

export function RadianDefinitionFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const cx1 = 118;
  const cy1 = 128;
  const r1 = 76;
  const deg1 = 57.3;
  const p1 = polar(cx1, cy1, r1, deg1);

  const cx2 = 342;
  const cy2 = 128;
  const r2 = 76;

  return (
    <svg viewBox="0 0 460 245" role="img" aria-label="1 radián és a félkör π radián definíciója" style={{ maxWidth, width: '100%' }} className="mx-auto block">
      {/* Bal oldal: 1 radián */}
      <text x={cx1} y={24} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>
        1 radián definíciója
      </text>
      <circle cx={cx1} cy={cy1} r={r1} fill="#f8fafc" stroke={MUTED} strokeWidth={1.6} />
      <path
        d={`M ${cx1} ${cy1} L ${cx1 + r1} ${cy1} A ${r1} ${r1} 0 0 0 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} Z`}
        fill={LILAC}
        fillOpacity={0.65}
      />
      <line x1={cx1} y1={cy1} x2={cx1 + r1} y2={cy1} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={cx1} y1={cy1} x2={p1.x} y2={p1.y} stroke={INDIGO} strokeWidth={2.2} />
      <path d={ccwArcPath(cx1, cy1, r1, 0, deg1)} fill="none" stroke={ROSE} strokeWidth={3.2} />
      <path d={ccwArcPath(cx1, cy1, 26, 0, deg1)} fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <circle cx={cx1} cy={cy1} r={3.5} fill={SLATE} />
      <text x={cx1 + 36} y={cy1 + 16} fontSize={13} fontWeight={700} fill={INDIGO}>r</text>
      <text x={cx1 + 12} y={cy1 - 36} fontSize={13} fontWeight={700} fill={INDIGO}>r</text>
      <text x={cx1 + r1 + 6} y={cy1 - 32} fontSize={13} fontWeight={700} fill={ROSE}>i = r</text>
      <text x={cx1 + 31} y={cy1 - 10} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>1 rad</text>
      <text x={cx1} y={226} textAnchor="middle" fontSize={12} fill={SLATE}>1 rad ≈ 57,3°</text>

      {/* Jobb oldal: π radián = 180° */}
      <text x={cx2} y={24} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>
        Félkör: π rad = 180°
      </text>
      <circle cx={cx2} cy={cy2} r={r2} fill="#f8fafc" stroke={MUTED} strokeWidth={1.6} />
      <path
        d={`M ${cx2 - r2} ${cy2} A ${r2} ${r2} 0 0 1 ${cx2 + r2} ${cy2} Z`}
        fill={INDIGO_BG}
        fillOpacity={0.7}
      />
      <line x1={cx2 - r2} y1={cy2} x2={cx2 + r2} y2={cy2} stroke={INDIGO} strokeWidth={2.2} />
      <path d={ccwArcPath(cx2, cy2, r2, 0, 180)} fill="none" stroke={TEAL} strokeWidth={3.2} />
      <path d={ccwArcPath(cx2, cy2, 26, 0, 180)} fill="none" stroke={INDIGO} strokeWidth={1.8} />
      <circle cx={cx2} cy={cy2} r={3.5} fill={SLATE} />
      <text x={cx2} y={cy2 - r2 - 8} textAnchor="middle" fontSize={13} fontWeight={700} fill={TEAL}>i = r · π</text>
      <text x={cx2} y={cy2 - 32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>π rad = 180°</text>
      <text x={cx2} y={226} textAnchor="middle" fontSize={12} fill={SLATE}>Teljes kör: 2π rad = 360°</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Nevezetes szögek az egységkörön (fok és radián)
// ─────────────────────────────────────────────────────────────

export function SpecialAnglesCircleFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const cx = 225;
  const cy = 156;
  const r = 104;

  const angles: { deg: number; label: string; color: string }[] = [
    { deg: 0, label: '0° (0)', color: SLATE },
    { deg: 30, label: '30° (π/6)', color: PURPLE },
    { deg: 45, label: '45° (π/4)', color: INDIGO },
    { deg: 60, label: '60° (π/3)', color: TEAL },
    { deg: 90, label: '90° (π/2)', color: SLATE },
    { deg: 120, label: '120° (2π/3)', color: TEAL },
    { deg: 135, label: '135° (3π/4)', color: INDIGO },
    { deg: 150, label: '150° (5π/6)', color: PURPLE },
    { deg: 180, label: '180° (π)', color: SLATE },
    { deg: 270, label: '270° (3π/2)', color: SLATE },
  ];

  return (
    <svg viewBox="0 0 450 310" role="img" aria-label="Nevezetes szögek fokban és radiánban az egységkörön" style={{ maxWidth, width: '100%' }} className="mx-auto block">
      {/* Tengelyek */}
      <line x1={72} y1={cy} x2={378} y2={cy} stroke="#cbd5e1" strokeWidth={1.5} />
      <line x1={cx} y1={288} x2={cx} y2={24} stroke="#cbd5e1" strokeWidth={1.5} />

      {/* Kör */}
      <circle cx={cx} cy={cy} r={r} fill={LILAC} fillOpacity={0.2} stroke={PURPLE} strokeWidth={2} />

      {angles.map(({ deg, label, color }) => {
        const pt = polar(cx, cy, r, deg);
        const lbl = polar(cx, cy, r + 26, deg);
        const anchor =
          deg === 90 || deg === 270
            ? 'middle'
            : deg > 90 && deg < 270
              ? 'end'
              : 'start';
        const dx = deg === 0 ? 6 : deg === 180 ? -6 : 0;
        const dy = deg === 90 ? -2 : deg === 270 ? 10 : 4;
        return (
          <g key={deg}>
            <line x1={cx} y1={cy} x2={pt.x} y2={pt.y} stroke={color} strokeWidth={1.2} strokeDasharray="3 3" opacity={0.65} />
            <circle cx={pt.x} cy={pt.y} r={4} fill={color} stroke="#fff" strokeWidth={1.2} />
            <text
              x={lbl.x + dx}
              y={lbl.y + dy}
              textAnchor={anchor}
              fontSize={11.5}
              fontWeight={600}
              fill={color}
            >
              {label}
            </text>
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Tangens-tengely (x = 1 érintő) és tg α geometriai értelmezése
// ─────────────────────────────────────────────────────────────

export function TangentAxisFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  const cx = 175;
  const cy = 165;
  const r = 92;
  const deg = 38;
  const p = polar(cx, cy, r, deg);
  const tanVal = Math.tan((deg * Math.PI) / 180);
  const tx = cx + r;
  const ty = cy - r * tanVal;

  return (
    <svg viewBox="0 0 430 290" role="img" aria-label="A tangens-tengely és a tg α geometriai értelmezése" style={{ maxWidth, width: '100%' }} className="mx-auto block">
      {/* Tengelyek */}
      <line x1={48} y1={cy} x2={345} y2={cy} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="345,165 337,161 337,169" fill={SLATE} />
      <line x1={cx} y1={274} x2={cx} y2={24} stroke={SLATE} strokeWidth={1.6} />
      <polygon points="175,24 171,32 179,32" fill={SLATE} />
      <text x={352} y={170} fontSize={13.5} fontWeight={700} fill={SLATE}>x</text>
      <text x={182} y={30} fontSize={13.5} fontWeight={700} fill={SLATE}>y</text>

      {/* Egységkör */}
      <circle cx={cx} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.28} stroke={INDIGO} strokeWidth={2} />

      {/* Tangens-tengely x = 1 */}
      <line x1={tx} y1={32} x2={tx} y2={266} stroke={AMBER} strokeWidth={2} strokeDasharray="5 4" />
      <text x={tx + 8} y={44} fontSize={12} fontWeight={700} fill={AMBER}>x = 1 (tangens-tengely)</text>

      {/* Magyar derékszög az (1; 0) pontnál */}
      <RightAngle vx={tx} vy={cy} ax={cx} ay={cy} bx={tx} by={ty} r={13} color={SLATE} />

      {/* OP és meghosszabbítása T-ig */}
      <line x1={cx} y1={cy} x2={tx} y2={ty} stroke={PURPLE} strokeWidth={2.2} />

      {/* tg α szakasz kiemelve */}
      <line x1={tx} y1={cy} x2={tx} y2={ty} stroke={ROSE} strokeWidth={3.4} />
      <text x={tx + 10} y={(cy + ty) / 2 + 4} fontSize={13.5} fontWeight={700} fill={ROSE}>tg α</text>

      {/* Szögív */}
      <path d={ccwArcPath(cx, cy, 32, 0, deg)} fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <text x={cx + 38} y={cy - 10} fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>α</text>

      {/* Pontok */}
      <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
      <text x={cx - 15} y={cy + 16} fontSize={12} fontWeight={700} fill={SLATE}>O</text>
      <circle cx={tx} cy={cy} r={3.5} fill={SLATE} />
      <text x={tx + 6} y={cy + 16} fontSize={12} fill={SLATE}>A(1; 0)</text>
      <circle cx={p.x} cy={p.y} r={4.5} fill={INDIGO} stroke="#fff" strokeWidth={1.5} />
      <text x={p.x - 16} y={p.y - 10} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>P</text>
      <circle cx={tx} cy={ty} r={5} fill={ROSE} stroke="#fff" strokeWidth={1.5} />
      <text x={tx + 10} y={ty - 4} fontSize={13} fontWeight={700} fill={ROSE}>T(1; tg α)</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. A négy síknegyed előjelszabályai (sin, cos, tg)
// ─────────────────────────────────────────────────────────────

export function QuadrantSignsFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  const cx = 220;
  const cy = 148;
  const r = 108;

  return (
    <svg viewBox="0 0 440 296" role="img" aria-label="A szögfüggvények előjelei a négy síknegyedben" style={{ maxWidth, width: '100%' }} className="mx-auto block">
      {/* Negyedek kitöltése */}
      <path d={`M ${cx} ${cy} L ${cx + r} ${cy} A ${r} ${r} 0 0 0 ${cx} ${cy - r} Z`} fill={TEAL_BG} fillOpacity={0.55} />
      <path d={`M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 0 0 ${cx - r} ${cy} Z`} fill={LILAC} fillOpacity={0.55} />
      <path d={`M ${cx} ${cy} L ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx} ${cy + r} Z`} fill={AMBER_BG} fillOpacity={0.55} />
      <path d={`M ${cx} ${cy} L ${cx} ${cy + r} A ${r} ${r} 0 0 0 ${cx + r} ${cy} Z`} fill={ROSE_BG} fillOpacity={0.55} />

      {/* Kör és tengelyek */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={SLATE} strokeWidth={1.8} />
      <line x1={48} y1={cy} x2={392} y2={cy} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="392,148 384,144 384,152" fill={SLATE} />
      <line x1={cx} y1={278} x2={cx} y2={18} stroke={SLATE} strokeWidth={1.8} />
      <polygon points="220,18 216,26 224,26" fill={SLATE} />

      <text x={398} y={152} fontSize={13} fontWeight={700} fill={SLATE}>x (cos)</text>
      <text x={228} y={24} fontSize={13} fontWeight={700} fill={SLATE}>y (sin)</text>

      {/* I. síknegyed */}
      <text x={274} y={82} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={TEAL}>I. (0°–90°)</text>
      <text x={274} y={102} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={SLATE}>sin: +  cos: +</text>
      <text x={274} y={120} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TEAL}>tg: +</text>

      {/* II. síknegyed */}
      <text x={166} y={82} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>II. (90°–180°)</text>
      <text x={166} y={102} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={SLATE}>sin: +  cos: −</text>
      <text x={166} y={120} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>tg: −</text>

      {/* III. síknegyed */}
      <text x={166} y={184} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={AMBER}>III. (180°–270°)</text>
      <text x={166} y={204} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={SLATE}>sin: −  cos: −</text>
      <text x={166} y={222} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={AMBER}>tg: +</text>

      {/* IV. síknegyed */}
      <text x={274} y={184} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={ROSE}>IV. (270°–360°)</text>
      <text x={274} y={204} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={SLATE}>sin: −  cos: +</text>
      <text x={274} y={222} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={ROSE}>tg: −</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Alapösszefüggés: sin²α + cos²α = 1 (Pitagorasz az egységkörben)
// ─────────────────────────────────────────────────────────────

export function PythagoreanIdentityFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  const cx = 178;
  const cy = 152;
  const r = 98;
  const deg = 40;
  const p = polar(cx, cy, r, deg);

  return (
    <svg viewBox="0 0 450 278" role="img" aria-label="A sin²α + cos²α = 1 alapösszefüggés az egységkörben" style={{ maxWidth, width: '100%' }} className="mx-auto block">
      {/* Tengelyek */}
      <line x1={52} y1={cy} x2={310} y2={cy} stroke="#cbd5e1" strokeWidth={1.5} />
      <line x1={cx} y1={264} x2={cx} y2={30} stroke="#cbd5e1" strokeWidth={1.5} />

      {/* Egységkör */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 4" />

      {/* Derékszögű háromszög kitöltése */}
      <polygon points={`${cx},${cy} ${p.x},${cy} ${p.x},${p.y}`} fill={LILAC} fillOpacity={0.7} />

      {/* Befogók és átfogó */}
      <line x1={cx} y1={cy} x2={p.x} y2={cy} stroke={TEAL} strokeWidth={3} />
      <line x1={p.x} y1={cy} x2={p.x} y2={p.y} stroke={ROSE} strokeWidth={3} />
      <line x1={cx} y1={cy} x2={p.x} y2={p.y} stroke={INDIGO} strokeWidth={3} />

      {/* Magyar derékszög */}
      <RightAngle vx={p.x} vy={cy} ax={cx} ay={cy} bx={p.x} by={p.y} r={14} color={SLATE} />

      {/* Szögív */}
      <path d={ccwArcPath(cx, cy, 28, 0, deg)} fill="none" stroke={PURPLE} strokeWidth={1.8} />
      <text x={cx + 33} y={cy - 8} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>α</text>

      {/* Feliratok */}
      <circle cx={p.x} cy={p.y} r={4.5} fill={PURPLE} stroke="#fff" strokeWidth={1.5} />
      <text x={(cx + p.x) / 2 - 20} y={cy + 19} fontSize={13} fontWeight={700} fill={TEAL}>|cos α|</text>
      <text x={p.x + 8} y={(cy + p.y) / 2 + 4} fontSize={13} fontWeight={700} fill={ROSE}>|sin α|</text>
      <text x={(cx + p.x) / 2 - 14} y={(cy + p.y) / 2 - 9} fontSize={13.5} fontWeight={700} fill={INDIGO}>1</text>

      {/* Képlet doboz jobb oldalon */}
      <rect x={316} y={96} width={122} height={92} rx={10} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.6} />
      <text x={377} y={120} textAnchor="middle" fontSize={12} fontWeight={700} fill={MUTED}>Pitagorasz-tétel:</text>
      <text x={377} y={145} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>sin²α + cos²α = 1</text>
      <text x={377} y={170} textAnchor="middle" fontSize={12} fill={SLATE}>minden α-ra igaz</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Szimmetriák az egységkörön: 180°−α, 180°+α, 360°−α
// ─────────────────────────────────────────────────────────────

export function SupplementarySymmetryFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  const cx = 220;
  const cy = 148;
  const r = 96;
  const deg = 35;
  const p1 = polar(cx, cy, r, deg);
  const p2 = polar(cx, cy, r, 180 - deg);
  const p3 = polar(cx, cy, r, 180 + deg);
  const p4 = polar(cx, cy, r, 360 - deg);

  return (
    <svg viewBox="0 0 440 296" role="img" aria-label="Szimmetrikus szögek az egységkörön: α, 180° − α, 180° + α, 360° − α" style={{ maxWidth, width: '100%' }} className="mx-auto block">
      {/* Tengelyek */}
      <line x1={52} y1={cy} x2={388} y2={cy} stroke={SLATE} strokeWidth={1.5} />
      <line x1={cx} y1={276} x2={cx} y2={20} stroke={SLATE} strokeWidth={1.5} />

      {/* Kör */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={MUTED} strokeWidth={1.8} />

      {/* Téglalap a 4 szimmetrikus pont között */}
      <polygon
        points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y} ${p4.x},${p4.y}`}
        fill={LILAC}
        fillOpacity={0.32}
        stroke={PURPLE}
        strokeWidth={1.5}
        strokeDasharray="4 4"
      />

      {/* Sugarak */}
      <line x1={cx} y1={cy} x2={p1.x} y2={p1.y} stroke={TEAL} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={p2.x} y2={p2.y} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={p3.x} y2={p3.y} stroke={AMBER} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={p4.x} y2={p4.y} stroke={ROSE} strokeWidth={2.2} />

      {/* Pontok */}
      <circle cx={p1.x} cy={p1.y} r={4.5} fill={TEAL} stroke="#fff" strokeWidth={1.4} />
      <text x={p1.x + 8} y={p1.y - 6} fontSize={12.5} fontWeight={700} fill={TEAL}>α</text>
      <text x={p1.x + 8} y={p1.y + 10} fontSize={11} fill={SLATE}>(+c; +s)</text>

      <circle cx={p2.x} cy={p2.y} r={4.5} fill={INDIGO} stroke="#fff" strokeWidth={1.4} />
      <text x={p2.x - 8} y={p2.y - 6} textAnchor="end" fontSize={12.5} fontWeight={700} fill={INDIGO}>180° − α</text>
      <text x={p2.x - 8} y={p2.y + 10} textAnchor="end" fontSize={11} fill={SLATE}>(−c; +s)</text>

      <circle cx={p3.x} cy={p3.y} r={4.5} fill={AMBER} stroke="#fff" strokeWidth={1.4} />
      <text x={p3.x - 8} y={p3.y + 6} textAnchor="end" fontSize={12.5} fontWeight={700} fill={AMBER}>180° + α</text>
      <text x={p3.x - 8} y={p3.y + 21} textAnchor="end" fontSize={11} fill={SLATE}>(−c; −s)</text>

      <circle cx={p4.x} cy={p4.y} r={4.5} fill={ROSE} stroke="#fff" strokeWidth={1.4} />
      <text x={p4.x + 8} y={p4.y + 6} fontSize={12.5} fontWeight={700} fill={ROSE}>360° − α</text>
      <text x={p4.x + 8} y={p4.y + 21} fontSize={11} fill={SLATE}>(+c; −s)</text>

      <circle cx={cx} cy={cy} r={3.5} fill={SLATE} />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Emelt: Pótszögek (y = x tükrözés) és 360°-os periodicitás
// ─────────────────────────────────────────────────────────────

export function PeriodicityComplementaryFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const cx1 = 115;
  const cy1 = 140;
  const r1 = 76;
  const deg = 28;
  const pA = polar(cx1, cy1, r1, deg);
  const pB = polar(cx1, cy1, r1, 90 - deg);

  const cx2 = 345;
  const cy2 = 140;
  const r2 = 76;
  const pP = polar(cx2, cy2, r2, 42);

  return (
    <svg viewBox="0 0 460 260" role="img" aria-label="Pótszögek tükrözése az y = x egyenesre és a 360°-os periodicitás" style={{ maxWidth, width: '100%' }} className="mx-auto block">
      {/* Bal oldal: Pótszögek (90° − α) */}
      <text x={cx1} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        Pótszögek: y = x tükrözés
      </text>
      <line x1={cx1 - 92} y1={cy1} x2={cx1 + 92} y2={cy1} stroke="#cbd5e1" strokeWidth={1.4} />
      <line x1={cx1} y1={cy1 + 92} x2={cx1} y2={cy1 - 92} stroke="#cbd5e1" strokeWidth={1.4} />
      <circle cx={cx1} cy={cy1} r={r1} fill="none" stroke={MUTED} strokeWidth={1.6} />

      {/* y = x tengely */}
      <line x1={cx1 - 68} y1={cy1 + 68} x2={cx1 + 78} y2={cy1 - 78} stroke={AMBER} strokeWidth={1.6} strokeDasharray="5 4" />
      <text x={cx1 + 76} y={cy1 - 80} fontSize={11.5} fontWeight={700} fill={AMBER}>y = x</text>

      <line x1={cx1} y1={cy1} x2={pA.x} y2={pA.y} stroke={TEAL} strokeWidth={2.2} />
      <line x1={cx1} y1={cy1} x2={pB.x} y2={pB.y} stroke={PURPLE} strokeWidth={2.2} />
      <circle cx={pA.x} cy={pA.y} r={4.2} fill={TEAL} stroke="#fff" strokeWidth={1.3} />
      <circle cx={pB.x} cy={pB.y} r={4.2} fill={PURPLE} stroke="#fff" strokeWidth={1.3} />

      <text x={pA.x + 6} y={pA.y + 4} fontSize={11.5} fontWeight={700} fill={TEAL}>α</text>
      <text x={pB.x + 5} y={pB.y - 6} fontSize={11.5} fontWeight={700} fill={PURPLE}>90° − α</text>
      <text x={cx1} y={244} textAnchor="middle" fontSize={11.5} fill={SLATE}>sin(90° − α) = cos α</text>

      {/* Jobb oldal: Periodicitás (α + 360°·k) */}
      <text x={cx2} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        Periodicitás: α + k · 360°
      </text>
      <line x1={cx2 - 92} y1={cy2} x2={cx2 + 92} y2={cy2} stroke="#cbd5e1" strokeWidth={1.4} />
      <line x1={cx2} y1={cy2 + 92} x2={cx2} y2={cy2 - 92} stroke="#cbd5e1" strokeWidth={1.4} />
      <circle cx={cx2} cy={cy2} r={r2} fill={INDIGO_BG} fillOpacity={0.22} stroke={INDIGO} strokeWidth={1.8} />

      {/* Belső spirál-jellegű körbejárás (+360°) */}
      <circle cx={cx2} cy={cy2} r={34} fill="none" stroke={ROSE} strokeWidth={1.6} strokeDasharray="4 3" />
      <path d={ccwArcPath(cx2, cy2, 22, 0, 42)} fill="none" stroke={PURPLE} strokeWidth={2} />
      <line x1={cx2} y1={cy2} x2={pP.x} y2={pP.y} stroke={INDIGO} strokeWidth={2.4} />
      <circle cx={pP.x} cy={pP.y} r={4.8} fill={ROSE} stroke="#fff" strokeWidth={1.4} />

      <text x={pP.x + 8} y={pP.y - 4} fontSize={12} fontWeight={700} fill={ROSE}>P</text>
      <text x={cx2 + 27} y={cy2 - 6} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>α</text>
      <text x={cx2} y={244} textAnchor="middle" fontSize={11.5} fill={SLATE}>α és α + 360° ugyanaz a P pont</text>
    </svg>
  );
}
