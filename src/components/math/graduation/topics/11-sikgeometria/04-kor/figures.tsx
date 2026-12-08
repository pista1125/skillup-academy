/** 11.4 A kör – elméleti és kidolgozott példa ábrák (magyar derékszög-jelöléssel). */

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
  r = 16,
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
        strokeWidth={1.6}
      />
      <circle cx={dotX} cy={dotY} r={2.2} fill={color} />
    </g>
  );
}

/** Szögív két irány (fokban, SVG-koordinátarendszerben: 0° jobbra, pozitív óramutatóval egyezően) között. */
function angleArcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number, sweep: 0 | 1 = 1) {
  const s = (startDeg * Math.PI) / 180;
  const e = (endDeg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(s);
  const y1 = cy + r * Math.sin(s);
  const x2 = cx + r * Math.cos(e);
  const y2 = cy + r * Math.sin(e);
  let diff = sweep === 1 ? (endDeg - startDeg + 360) % 360 : (startDeg - endDeg + 360) % 360;
  const largeArc = diff > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} ${sweep} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

// ─────────────────────────────────────────────────────────────
// 1. A kör részei: sugár, átmérő, húr, szelő, érintő ⊥ sugár
// ─────────────────────────────────────────────────────────────

export function CirclePartsFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const cx = 210;
  const cy = 148;
  const r = 92;
  // Érintési pont jobb-felső: -35° (SVG: 35° felfelé jobbra)
  const tAng = (-35 * Math.PI) / 180;
  const tx = cx + r * Math.cos(tAng);
  const ty = cy + r * Math.sin(tAng);
  // Érintő irányvektora (merőleges a sugárra)
  const dirX = -Math.sin(tAng);
  const dirY = Math.cos(tAng);
  const t1x = tx - 78 * dirX;
  const t1y = ty - 78 * dirY;
  const t2x = tx + 92 * dirX;
  const t2y = ty + 92 * dirY;

  // Húr alul vízszintesen (y = cy + 56)
  const chordY = cy + 56;
  const chordHalf = Math.sqrt(r * r - 56 * 56); // ~73.0
  const ch1x = cx - chordHalf;
  const ch2x = cx + chordHalf;

  // Szelő bal-felső
  const s1x = cx - 125;
  const s1y = cy - 42;
  const s2x = cx + 22;
  const s2y = cy - 118;

  // Átmérő: 155° és -25° helyett vízszinteshez közeli 170° – -10° helyett 195° – 15°
  const dAng = (195 * Math.PI) / 180;
  const d1x = cx + r * Math.cos(dAng);
  const d1y = cy + r * Math.sin(dAng);
  const d2x = cx - r * Math.cos(dAng);
  const d2y = cy - r * Math.sin(dAng);

  return (
    <svg viewBox="0 0 460 280" role="img" aria-label="A kör részei: sugár, átmérő, húr, szelő és az érintési sugárra merőleges érintő" style={{ maxWidth }}>
      {/* Kör */}
      <circle cx={cx} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.35} stroke={INDIGO} strokeWidth={2.2} />

      {/* Szelő */}
      <line x1={s1x} y1={s1y} x2={s2x} y2={s2y} stroke={TEAL} strokeWidth={2} />
      <text x={s1x + 4} y={s1y - 10} fontSize={13} fontWeight={700} fill={TEAL}>szelő</text>

      {/* Átmérő */}
      <line x1={d1x} y1={d1y} x2={d2x} y2={d2y} stroke={SLATE} strokeWidth={2} strokeDasharray="5 4" />
      <text x={cx - 48} y={cy + 20} fontSize={13} fontWeight={700} fill={SLATE}>átmérő (d = 2r)</text>

      {/* Húr és felezőmerőlegese */}
      <line x1={ch1x} y1={chordY} x2={ch2x} y2={chordY} stroke={AMBER} strokeWidth={2.4} />
      <line x1={cx} y1={cy} x2={cx} y2={chordY} stroke={MUTED} strokeWidth={1.5} strokeDasharray="3 3" />
      <RightAngle vx={cx} vy={chordY} ax={cx} ay={cy} bx={ch2x} by={chordY} r={14} color={MUTED} />
      <circle cx={ch1x} cy={chordY} r={3.5} fill={AMBER} />
      <circle cx={ch2x} cy={chordY} r={3.5} fill={AMBER} />
      <text x={cx + 28} y={chordY + 18} fontSize={13} fontWeight={700} fill={AMBER}>húr</text>

      {/* Érintési sugár */}
      <line x1={cx} y1={cy} x2={tx} y2={ty} stroke={PURPLE} strokeWidth={2.4} />
      <text x={(cx + tx) / 2 - 14} y={(cy + ty) / 2 - 8} fontSize={14} fontWeight={700} fill={PURPLE}>r</text>

      {/* Érintő */}
      <line x1={t1x} y1={t1y} x2={t2x} y2={t2y} stroke={ROSE} strokeWidth={2.4} />
      <RightAngle vx={tx} vy={ty} ax={cx} ay={cy} bx={t2x} by={t2y} r={16} color={ROSE} />
      <text x={t2x + 6} y={t2y - 2} fontSize={13} fontWeight={700} fill={ROSE}>érintő (e ⊥ OT)</text>

      {/* Pontok */}
      <circle cx={cx} cy={cy} r={4} fill={DARK_INDIGO} />
      <text x={cx - 16} y={cy - 6} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>O</text>

      <circle cx={tx} cy={ty} r={4} fill={ROSE} />
      <text x={tx + 10} y={ty - 10} fontSize={14} fontWeight={700} fill={ROSE}>T</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Külső pontból húzott két érintőszakasz egyenlősége
// ─────────────────────────────────────────────────────────────

export function TwoTangentsFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  const ox = 135;
  const oy = 120;
  const r = 74;
  const px = 370;
  const py = 120;
  const d = px - ox; // 235
  // cos(phi) = r / d
  const phi = Math.acos(r / d);
  const t1x = ox + r * Math.cos(-phi);
  const t1y = oy + r * Math.sin(-phi);
  const t2x = ox + r * Math.cos(phi);
  const t2y = oy + r * Math.sin(phi);

  return (
    <svg viewBox="0 0 440 240" role="img" aria-label="Külső P pontból a körhöz húzott két érintőszakasz egyenlő hosszú, PT₁ = PT₂" style={{ maxWidth }}>
      {/* Szimmetria-háromszögek halvány színezése */}
      <polygon points={`${ox},${oy} ${t1x},${t1y} ${px},${py}`} fill={LILAC} fillOpacity={0.55} />
      <polygon points={`${ox},${oy} ${t2x},${t2y} ${px},${py}`} fill={INDIGO_BG} fillOpacity={0.55} />

      {/* Kör */}
      <circle cx={ox} cy={oy} r={r} fill="none" stroke={INDIGO} strokeWidth={2.2} />

      {/* Szimmetriatengely OP */}
      <line x1={ox} y1={oy} x2={px} y2={py} stroke={MUTED} strokeWidth={1.6} strokeDasharray="5 4" />

      {/* Sugarak */}
      <line x1={ox} y1={oy} x2={t1x} y2={t1y} stroke={INDIGO} strokeWidth={2.2} />
      <line x1={ox} y1={oy} x2={t2x} y2={t2y} stroke={INDIGO} strokeWidth={2.2} />

      {/* Érintőszakaszok */}
      <line x1={px} y1={py} x2={t1x} y2={t1y} stroke={PURPLE} strokeWidth={2.6} />
      <line x1={px} y1={py} x2={t2x} y2={t2y} stroke={PURPLE} strokeWidth={2.6} />

      {/* Magyar derékszögek T₁-nél és T₂-nél */}
      <RightAngle vx={t1x} vy={t1y} ax={ox} ay={oy} bx={px} by={py} r={15} color={ROSE} />
      <RightAngle vx={t2x} vy={t2y} ax={ox} ay={oy} bx={px} by={py} r={15} color={ROSE} />

      {/* Szögfelező ívek P-nél */}
      <path d={angleArcPath(px, py, 34, 180, 180 + (Math.PI / 2 - phi) * (180 / Math.PI), 1)} fill="none" stroke={TEAL} strokeWidth={1.8} />
      <path d={angleArcPath(px, py, 34, 180 - (Math.PI / 2 - phi) * (180 / Math.PI), 180, 1)} fill="none" stroke={TEAL} strokeWidth={1.8} />

      {/* Pontok és feliratok */}
      <circle cx={ox} cy={oy} r={4} fill={DARK_INDIGO} />
      <text x={ox - 18} y={oy + 5} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>O</text>

      <circle cx={t1x} cy={t1y} r={4} fill={PURPLE} />
      <text x={t1x - 4} y={t1y - 12} fontSize={14} fontWeight={700} fill={DARK_PURPLE}>T₁</text>

      <circle cx={t2x} cy={t2y} r={4} fill={PURPLE} />
      <text x={t2x - 4} y={t2y + 20} fontSize={14} fontWeight={700} fill={DARK_PURPLE}>T₂</text>

      <circle cx={px} cy={py} r={4.2} fill={ROSE} />
      <text x={px + 10} y={py + 5} fontSize={14} fontWeight={700} fill={ROSE}>P</text>

      <text x={(ox + t1x) / 2 - 14} y={(oy + t1y) / 2 - 2} fontSize={13} fontWeight={700} fill={INDIGO}>r</text>
      <text x={(ox + t2x) / 2 - 14} y={(oy + t2y) / 2 + 12} fontSize={13} fontWeight={700} fill={INDIGO}>r</text>
      <text x={(px + t1x) / 2 + 6} y={(py + t1y) / 2 - 10} fontSize={13} fontWeight={700} fill={PURPLE}>t</text>
      <text x={(px + t2x) / 2 + 6} y={(py + t2y) / 2 + 18} fontSize={13} fontWeight={700} fill={PURPLE}>t</text>

      <text x={220} y={228} textAnchor="middle" fontSize={13} fontWeight={600} fill={SLATE}>
        PT₁ = PT₂ = √(OP² − r²) · OP felezi a T₁PT₂ szöget
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Thalész-tétel és megfordítása
// ─────────────────────────────────────────────────────────────

export function ThalesFigure({ maxWidth = 440 }: { maxWidth?: number }) {
  const cx = 210;
  const cy = 148;
  const r = 98;
  const ax = cx - r;
  const ay = cy;
  const bx = cx + r;
  const by = cy;

  // Két pont a felső félköríven: -125° és -52°
  const a1 = (-125 * Math.PI) / 180;
  const c1x = cx + r * Math.cos(a1);
  const c1y = cy + r * Math.sin(a1);

  const a2 = (-52 * Math.PI) / 180;
  const c2x = cx + r * Math.cos(a2);
  const c2y = cy + r * Math.sin(a2);

  return (
    <svg viewBox="0 0 420 265" role="img" aria-label="Thalész-tétel: az AB átmérő fölé írt kör minden C pontjából 90°-os szögben látszik az AB szakasz" style={{ maxWidth }}>
      {/* Teljes kör halványan + felső félkör erősebben */}
      <circle cx={cx} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.25} stroke={INDIGO} strokeWidth={1.6} strokeDasharray="5 4" />
      <path d={`M ${ax} ${ay} A ${r} ${r} 0 0 1 ${bx} ${by}`} fill="none" stroke={INDIGO} strokeWidth={2.4} />

      {/* Átmérő AB */}
      <line x1={ax} y1={ay} x2={bx} y2={by} stroke={SLATE} strokeWidth={2.4} />

      {/* AC₁B háromszög */}
      <line x1={ax} y1={ay} x2={c1x} y2={c1y} stroke={PURPLE} strokeWidth={2.2} />
      <line x1={bx} y1={by} x2={c1x} y2={c1y} stroke={PURPLE} strokeWidth={2.2} />
      <RightAngle vx={c1x} vy={c1y} ax={ax} ay={ay} bx={bx} by={by} r={16} color={PURPLE} />

      {/* AC₂B háromszög */}
      <line x1={ax} y1={ay} x2={c2x} y2={c2y} stroke={TEAL} strokeWidth={2.2} />
      <line x1={bx} y1={by} x2={c2x} y2={c2y} stroke={TEAL} strokeWidth={2.2} />
      <RightAngle vx={c2x} vy={c2y} ax={ax} ay={ay} bx={bx} by={by} r={16} color={TEAL} />

      {/* Sugár OC₁ halványan (emlékeztető: OA = OB = OC = r) */}
      <line x1={cx} y1={cy} x2={c1x} y2={c1y} stroke={MUTED} strokeWidth={1.3} strokeDasharray="3 3" />

      {/* Pontok */}
      <circle cx={cx} cy={cy} r={3.8} fill={SLATE} />
      <text x={cx - 4} y={cy + 18} fontSize={14} fontWeight={700} fill={SLATE}>O</text>

      <circle cx={ax} cy={ay} r={4} fill={DARK_INDIGO} />
      <text x={ax - 18} y={ay + 5} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>A</text>

      <circle cx={bx} cy={by} r={4} fill={DARK_INDIGO} />
      <text x={bx + 10} y={by + 5} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>B</text>

      <circle cx={c1x} cy={c1y} r={4.2} fill={PURPLE} />
      <text x={c1x - 16} y={c1y - 10} fontSize={14} fontWeight={700} fill={PURPLE}>C₁</text>

      <circle cx={c2x} cy={c2y} r={4.2} fill={TEAL} />
      <text x={c2x + 8} y={c2y - 10} fontSize={14} fontWeight={700} fill={TEAL}>C₂</text>

      <text x={cx} y={cy + 42} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={MUTED}>
        r = OA = OB = OC₁ = OC₂
      </text>
      <text x={cx} y={256} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        ∠AC₁B = ∠AC₂B = 90° (Thalész-tétel)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Középponti és kerületi szög (β = 2α)
// ─────────────────────────────────────────────────────────────

export function CentralInscribedFigure({ maxWidth = 440 }: { maxWidth?: number }) {
  const cx = 210;
  const cy = 136;
  const r = 98;
  // A: 142°, B: 38° (alsó ív 104° -> középponti szög β = 104°, kerületi szög α = 52°)
  const angA = (142 * Math.PI) / 180;
  const angB = (38 * Math.PI) / 180;
  const ax = cx + r * Math.cos(angA);
  const ay = cy + r * Math.sin(angA);
  const bx = cx + r * Math.cos(angB);
  const by = cy + r * Math.sin(angB);

  // C₁: -115°, C₂: -48° (felső íven)
  const angC1 = (-115 * Math.PI) / 180;
  const c1x = cx + r * Math.cos(angC1);
  const c1y = cy + r * Math.sin(angC1);

  const angC2 = (-48 * Math.PI) / 180;
  const c2x = cx + r * Math.cos(angC2);
  const c2y = cy + r * Math.sin(angC2);

  // Szögívek kiszámítása C₁ és C₂ csúcsoknál
  const deg = (dx: number, dy: number) => (Math.atan2(dy, dx) * 180) / Math.PI;
  const c1ToA = deg(ax - c1x, ay - c1y);
  const c1ToB = deg(bx - c1x, by - c1y);
  const c2ToA = deg(ax - c2x, ay - c2y);
  const c2ToB = deg(bx - c2x, by - c2y);

  return (
    <svg viewBox="0 0 420 272" role="img" aria-label="Középponti és kerületi szög ugyanazon az AB íven: β = 2α, a kerületi szögek egyenlők" style={{ maxWidth }}>
      {/* Kör */}
      <circle cx={cx} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.22} stroke={INDIGO} strokeWidth={1.8} />

      {/* Kiemelt alsó AB ív */}
      <path d={`M ${bx} ${by} A ${r} ${r} 0 0 1 ${ax} ${ay}`} fill="none" stroke={ROSE} strokeWidth={4} />

      {/* Középponti szög OAB */}
      <line x1={cx} y1={cy} x2={ax} y2={ay} stroke={ROSE} strokeWidth={2.2} />
      <line x1={cx} y1={cy} x2={bx} y2={by} stroke={ROSE} strokeWidth={2.2} />
      <path d={angleArcPath(cx, cy, 28, 38, 142, 1)} fill={ROSE_BG} fillOpacity={0.65} stroke={ROSE} strokeWidth={2} />
      <text x={cx} y={cy + 46} textAnchor="middle" fontSize={14} fontWeight={700} fill={ROSE}>2α</text>

      {/* Kerületi szög C₁ */}
      <line x1={c1x} y1={c1y} x2={ax} y2={ay} stroke={PURPLE} strokeWidth={2} />
      <line x1={c1x} y1={c1y} x2={bx} y2={by} stroke={PURPLE} strokeWidth={2} />
      <path d={angleArcPath(c1x, c1y, 26, c1ToB, c1ToA, 1)} fill="none" stroke={PURPLE} strokeWidth={2} />
      <text x={c1x + 8} y={c1y + 42} fontSize={14} fontWeight={700} fill={PURPLE}>α</text>

      {/* Kerületi szög C₂ */}
      <line x1={c2x} y1={c2y} x2={ax} y2={ay} stroke={TEAL} strokeWidth={2} />
      <line x1={c2x} y1={c2y} x2={bx} y2={by} stroke={TEAL} strokeWidth={2} />
      <path d={angleArcPath(c2x, c2y, 26, c2ToB, c2ToA, 1)} fill="none" stroke={TEAL} strokeWidth={2} />
      <text x={c2x - 20} y={c2y + 42} fontSize={14} fontWeight={700} fill={TEAL}>α</text>

      {/* Pontok */}
      <circle cx={cx} cy={cy} r={4} fill={DARK_INDIGO} />
      <text x={cx - 16} y={cy - 6} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>O</text>

      <circle cx={ax} cy={ay} r={4} fill={ROSE} />
      <text x={ax - 18} y={ay + 12} fontSize={14} fontWeight={700} fill={ROSE}>A</text>

      <circle cx={bx} cy={by} r={4} fill={ROSE} />
      <text x={bx + 8} y={by + 12} fontSize={14} fontWeight={700} fill={ROSE}>B</text>

      <circle cx={c1x} cy={c1y} r={4} fill={PURPLE} />
      <text x={c1x - 16} y={c1y - 10} fontSize={14} fontWeight={700} fill={PURPLE}>C₁</text>

      <circle cx={c2x} cy={c2y} r={4} fill={TEAL} />
      <text x={c2x + 8} y={c2y - 10} fontSize={14} fontWeight={700} fill={TEAL}>C₂</text>

      <text x={cx} y={260} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Ugyanazon AB íven: középponti szög = 2 · kerületi szög
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Körív hossza és körcikk területe (fok és radián)
// ─────────────────────────────────────────────────────────────

export function ArcSectorFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  const cx = 128;
  const cy = 122;
  const r = 84;
  // Körcikk: -65° és +15° között (80°-os középponti szög)
  const a1 = (-65 * Math.PI) / 180;
  const a2 = (15 * Math.PI) / 180;
  const x1 = cx + r * Math.cos(a1);
  const y1 = cy + r * Math.sin(a1);
  const x2 = cx + r * Math.cos(a2);
  const y2 = cy + r * Math.sin(a2);

  return (
    <svg viewBox="0 0 470 236" role="img" aria-label="Körív hossza és körcikk területe fokban és radiánban" style={{ maxWidth }}>
      {/* Teljes kör */}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={INDIGO} strokeWidth={1.6} strokeDasharray="5 4" />

      {/* Körcikk kitöltés */}
      <path d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`} fill={LILAC} stroke={PURPLE} strokeWidth={2} />

      {/* Kiemelt körív */}
      <path d={`M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`} fill="none" stroke={ROSE} strokeWidth={4} />

      {/* Szögív */}
      <path d={angleArcPath(cx, cy, 28, -65, 15, 1)} fill="none" stroke={PURPLE} strokeWidth={2} />
      <text x={cx + 38} y={cy - 10} fontSize={15} fontWeight={700} fill={DARK_PURPLE}>α</text>

      {/* Feliratok az ábrán */}
      <circle cx={cx} cy={cy} r={3.8} fill={DARK_INDIGO} />
      <text x={cx - 16} y={cy + 5} fontSize={14} fontWeight={700} fill={DARK_INDIGO}>O</text>
      <text x={(cx + x2) / 2 - 2} y={(cy + y2) / 2 + 18} fontSize={14} fontWeight={700} fill={PURPLE}>r</text>
      <text x={cx + r * Math.cos((-25 * Math.PI) / 180) + 12} y={cy + r * Math.sin((-25 * Math.PI) / 180) + 4} fontSize={15} fontWeight={700} fill={ROSE}>i</text>
      <text x={cx + 46} y={cy + 26} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>T</text>

      {/* Jobb oldali képletkártyák */}
      <rect x={242} y={24} width={212} height={86} rx={10} fill={INDIGO_BG} fillOpacity={0.65} stroke={INDIGO} strokeWidth={1.4} />
      <text x={256} y={46} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>Fokban (α° / 360° arány)</text>
      <text x={256} y={70} fontSize={13.5} fontWeight={600} fill={SLATE}>i = 2rπ · (α / 360°)</text>
      <text x={256} y={94} fontSize={13.5} fontWeight={600} fill={SLATE}>T = r²π · (α / 360°)</text>

      <rect x={242} y={124} width={212} height={86} rx={10} fill={TEAL_BG} fillOpacity={0.55} stroke={TEAL} strokeWidth={1.4} />
      <text x={256} y={146} fontSize={13} fontWeight={700} fill={TEAL}>Radiánban (és ívből)</text>
      <text x={256} y={170} fontSize={13.5} fontWeight={600} fill={SLATE}>i = r · α   (α radiánban)</text>
      <text x={256} y={194} fontSize={13.5} fontWeight={600} fill={SLATE}>T = ½ · r² · α = ½ · r · i</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Körgyűrű és körszelet (két paneles ábra)
// ─────────────────────────────────────────────────────────────

export function AnnulusSegmentFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  // Bal panel: körgyűrű
  const cx1 = 115;
  const cy1 = 118;
  const R = 76;
  const rInner = 44;

  // Jobb panel: körszelet
  const cx2 = 345;
  const cy2 = 118;
  const r2 = 76;
  const a1 = (-145 * Math.PI) / 180;
  const a2 = (-35 * Math.PI) / 180;
  const sx1 = cx2 + r2 * Math.cos(a1);
  const sy1 = cy2 + r2 * Math.sin(a1);
  const sx2 = cx2 + r2 * Math.cos(a2);
  const sy2 = cy2 + r2 * Math.sin(a2);

  return (
    <svg viewBox="0 0 470 245" role="img" aria-label="Körgyűrű és körszelet területe" style={{ maxWidth }}>
      {/* Bal panel: Körgyűrű */}
      <circle cx={cx1} cy={cy1} r={R} fill={LILAC} stroke={PURPLE} strokeWidth={2.2} />
      <circle cx={cx1} cy={cy1} r={rInner} fill="#ffffff" stroke={INDIGO} strokeWidth={2} />
      {/* Sugarak R és r */}
      <line x1={cx1} y1={cy1} x2={cx1 + R * Math.cos((-25 * Math.PI) / 180)} y2={cy1 + R * Math.sin((-25 * Math.PI) / 180)} stroke={PURPLE} strokeWidth={2} />
      <line x1={cx1} y1={cy1} x2={cx1 + rInner * Math.cos((35 * Math.PI) / 180)} y2={cy1 + rInner * Math.sin((35 * Math.PI) / 180)} stroke={INDIGO} strokeWidth={2} />
      <circle cx={cx1} cy={cy1} r={3.5} fill={DARK_INDIGO} />
      <text x={cx1 + 36} y={cy1 - 24} fontSize={14} fontWeight={700} fill={PURPLE}>R</text>
      <text x={cx1 + 14} y={cy1 + 26} fontSize={14} fontWeight={700} fill={INDIGO}>r</text>
      <text x={cx1} y={214} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_PURPLE}>Körgyűrű</text>
      <text x={cx1} y={234} textAnchor="middle" fontSize={13} fontWeight={600} fill={SLATE}>T = π · (R² − r²)</text>

      {/* Elválasztó vonal */}
      <line x1={232} y1={24} x2={232} y2={232} stroke="#cbd5e1" strokeWidth={1.2} strokeDasharray="4 4" />

      {/* Jobb panel: Körszelet */}
      <circle cx={cx2} cy={cy2} r={r2} fill="none" stroke={INDIGO} strokeWidth={1.6} strokeDasharray="5 4" />
      {/* Háromszög (OAB) */}
      <polygon points={`${cx2},${cy2} ${sx1},${sy1} ${sx2},${sy2}`} fill={INDIGO_BG} fillOpacity={0.55} stroke={INDIGO} strokeWidth={1.8} />
      {/* Körszelet (húr feletti rész) */}
      <path d={`M ${sx1} ${sy1} A ${r2} ${r2} 0 0 1 ${sx2} ${sy2} Z`} fill={ROSE_BG} stroke={ROSE} strokeWidth={2.2} />
      {/* Szögív */}
      <path d={angleArcPath(cx2, cy2, 24, -145, -35, 1)} fill="none" stroke={INDIGO} strokeWidth={1.8} />
      <text x={cx2} y={cy2 - 28} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>α</text>
      <circle cx={cx2} cy={cy2} r={3.5} fill={DARK_INDIGO} />
      <text x={cx2} y={cy2 + 16} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>O</text>
      <text x={sx1 - 14} y={sy1} fontSize={13} fontWeight={700} fill={ROSE}>A</text>
      <text x={sx2 + 8} y={sy2} fontSize={13} fontWeight={700} fill={ROSE}>B</text>
      <text x={cx2} y={cy2 - 58} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>szelet</text>
      <text x={cx2} y={214} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={ROSE}>Körszelet</text>
      <text x={cx2} y={234} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={SLATE}>T = T(cikk) − T(OAB)</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. A kerületi és középponti szögek tételének 3 esete (Emelt)
// ─────────────────────────────────────────────────────────────

export function InscribedProofCasesFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const r = 58;
  const cy = 96;

  // Segéd: pont a körön (cx, cy, r, fok)
  const pt = (cx: number, deg: number) => ({
    x: cx + r * Math.cos((deg * Math.PI) / 180),
    y: cy + r * Math.sin((deg * Math.PI) / 180),
  });

  // 1. eset: O az AC száron (cx = 86)
  const cx1 = 86;
  const c1 = pt(cx1, -130);
  const a1 = pt(cx1, 50); // átellenes: C-O-A átmérő
  const b1 = pt(cx1, 130);

  // 2. eset: O a szög belsejében (cx = 250)
  const cx2 = 250;
  const c2 = pt(cx2, -100);
  const d2 = pt(cx2, 80); // C-O-D átmérő
  const a2 = pt(cx2, 145);
  const b2 = pt(cx2, 30);

  // 3. eset: O a szög külsejében (cx = 414)
  const cx3 = 414;
  const c3 = pt(cx3, -135);
  const d3 = pt(cx3, 45); // C-O-D átmérő
  const a3 = pt(cx3, 95);
  const b3 = pt(cx3, 155);

  return (
    <svg viewBox="0 0 500 212" role="img" aria-label="A kerületi és középponti szögek tételének három esete: O a száron, O belül, O kívül" style={{ maxWidth }}>
      {/* 1. eset */}
      <text x={cx1} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>1. O az egyik száron</text>
      <circle cx={cx1} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.22} stroke={INDIGO} strokeWidth={1.6} />
      <line x1={c1.x} y1={c1.y} x2={a1.x} y2={a1.y} stroke={PURPLE} strokeWidth={2} />
      <line x1={c1.x} y1={c1.y} x2={b1.x} y2={b1.y} stroke={PURPLE} strokeWidth={2} />
      <line x1={cx1} y1={cy} x2={b1.x} y2={b1.y} stroke={ROSE} strokeWidth={2} />
      <circle cx={cx1} cy={cy} r={3.2} fill={DARK_INDIGO} />
      <text x={cx1 + 6} y={cy - 4} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>O</text>
      <text x={c1.x - 14} y={c1.y - 4} fontSize={12} fontWeight={700} fill={PURPLE}>C</text>
      <text x={a1.x + 6} y={a1.y + 10} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={b1.x - 14} y={b1.y + 10} fontSize={12} fontWeight={700} fill={ROSE}>B</text>
      <text x={cx1} y={180} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>OC = OB = r</text>
      <text x={cx1} y={197} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>β = α + α = 2α</text>

      {/* 2. eset */}
      <text x={cx2} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>2. O a szög belsejében</text>
      <circle cx={cx2} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.22} stroke={INDIGO} strokeWidth={1.6} />
      <line x1={c2.x} y1={c2.y} x2={d2.x} y2={d2.y} stroke={TEAL} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={c2.x} y1={c2.y} x2={a2.x} y2={a2.y} stroke={PURPLE} strokeWidth={2} />
      <line x1={c2.x} y1={c2.y} x2={b2.x} y2={b2.y} stroke={PURPLE} strokeWidth={2} />
      <line x1={cx2} y1={cy} x2={a2.x} y2={a2.y} stroke={ROSE} strokeWidth={2} />
      <line x1={cx2} y1={cy} x2={b2.x} y2={b2.y} stroke={ROSE} strokeWidth={2} />
      <circle cx={cx2} cy={cy} r={3.2} fill={DARK_INDIGO} />
      <text x={cx2 + 6} y={cy - 4} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>O</text>
      <text x={c2.x - 14} y={c2.y - 4} fontSize={12} fontWeight={700} fill={PURPLE}>C</text>
      <text x={a2.x - 14} y={a2.y + 8} fontSize={12} fontWeight={700} fill={ROSE}>A</text>
      <text x={b2.x + 6} y={b2.y + 8} fontSize={12} fontWeight={700} fill={ROSE}>B</text>
      <text x={d2.x + 4} y={d2.y + 12} fontSize={11.5} fontWeight={700} fill={TEAL}>D</text>
      <text x={cx2} y={180} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>CD átmérő kettévágja</text>
      <text x={cx2} y={197} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>β = 2α₁ + 2α₂ = 2α</text>

      {/* 3. eset */}
      <text x={cx3} y={20} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>3. O a szög külsejében</text>
      <circle cx={cx3} cy={cy} r={r} fill={INDIGO_BG} fillOpacity={0.22} stroke={INDIGO} strokeWidth={1.6} />
      <line x1={c3.x} y1={c3.y} x2={d3.x} y2={d3.y} stroke={TEAL} strokeWidth={1.6} strokeDasharray="4 3" />
      <line x1={c3.x} y1={c3.y} x2={a3.x} y2={a3.y} stroke={PURPLE} strokeWidth={2} />
      <line x1={c3.x} y1={c3.y} x2={b3.x} y2={b3.y} stroke={PURPLE} strokeWidth={2} />
      <line x1={cx3} y1={cy} x2={a3.x} y2={a3.y} stroke={ROSE} strokeWidth={2} />
      <line x1={cx3} y1={cy} x2={b3.x} y2={b3.y} stroke={ROSE} strokeWidth={2} />
      <circle cx={cx3} cy={cy} r={3.2} fill={DARK_INDIGO} />
      <text x={cx3 + 6} y={cy - 4} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>O</text>
      <text x={c3.x - 14} y={c3.y - 4} fontSize={12} fontWeight={700} fill={PURPLE}>C</text>
      <text x={a3.x - 4} y={a3.y + 14} fontSize={12} fontWeight={700} fill={ROSE}>A</text>
      <text x={b3.x - 14} y={b3.y + 8} fontSize={12} fontWeight={700} fill={ROSE}>B</text>
      <text x={d3.x + 6} y={d3.y + 10} fontSize={11.5} fontWeight={700} fill={TEAL}>D</text>
      <text x={cx3} y={180} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={SLATE}>CD átmérőn kívül</text>
      <text x={cx3} y={197} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>β = 2α₁ − 2α₂ = 2α</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Látószögkörív (két szimmetrikus ív + érintőszárú szerkesztés)
// ─────────────────────────────────────────────────────────────

export function ViewingArcFigure({ maxWidth = 460 }: { maxWidth?: number }) {
  // AB vízszintes szakasz: A(140, 145), B(300, 145), félhossz = 80
  // Látószög α = 60° => középponti szög = 120° => r = 80 / sin(60°) ≈ 92.38, O₁ magassága = 80 / tan(60°) ≈ 46.19
  const ax = 140;
  const bx = 300;
  const abY = 145;
  const mx = 220;
  const r = 92.38;
  const h = 46.19;
  const o1y = abY - h; // 98.81 (felső ív középpontja)
  const o2y = abY + h; // 191.19 (alsó szimmetrikus ív középpontja)

  // Egy P pont a felső íven (kb. -115° az O₁-ből)
  const pAng = (-115 * Math.PI) / 180;
  const px = mx + r * Math.cos(pAng);
  const py = o1y + r * Math.sin(pAng);

  // Érintő A-ban a felső körhöz: merőleges O₁A-ra
  // O₁A vektor: (ax - mx, abY - o1y) = (-80, 46.19)
  // Merőleges lefelé-jobbra: (46.19, 80) -> egységvektor (0.5, 0.866)
  const tx1 = ax - 42 * 0.5;
  const ty1 = abY - 42 * 0.866;
  const tx2 = ax + 78 * 0.5;
  const ty2 = abY + 78 * 0.866;

  return (
    <svg viewBox="0 0 440 295" role="img" aria-label="Látószögkörív: az AB szakasz két oldalán szimmetrikus két körív, és az érintőszárú szög szerkesztése" style={{ maxWidth }}>
      {/* Szakaszfelező merőleges */}
      <line x1={mx} y1={14} x2={mx} y2={282} stroke="#cbd5e1" strokeWidth={1.3} strokeDasharray="4 4" />

      {/* Felső látószögkörív (nagy ív A-tól B-ig O₁ körül) */}
      <path d={`M ${ax} ${abY} A ${r} ${r} 0 1 1 ${bx} ${abY}`} fill="none" stroke={PURPLE} strokeWidth={2.8} />

      {/* Alsó szimmetrikus látószögkörív (nagy ív B-től A-ig O₂ körül) */}
      <path d={`M ${bx} ${abY} A ${r} ${r} 0 1 1 ${ax} ${abY}`} fill="none" stroke={INDIGO} strokeWidth={2.2} strokeDasharray="6 4" />

      {/* AB szakasz */}
      <line x1={ax} y1={abY} x2={bx} y2={abY} stroke={SLATE} strokeWidth={2.6} />

      {/* P pontból látószög */}
      <line x1={px} y1={py} x2={ax} y2={abY} stroke={TEAL} strokeWidth={1.8} />
      <line x1={px} y1={py} x2={bx} y2={abY} stroke={TEAL} strokeWidth={1.8} />
      <circle cx={px} cy={py} r={3.8} fill={TEAL} />
      <text x={px - 14} y={py - 8} fontSize={13.5} fontWeight={700} fill={TEAL}>P</text>
      <text x={px + 6} y={py + 30} fontSize={13.5} fontWeight={700} fill={TEAL}>α</text>

      {/* Szerkesztés: érintő A-ban és merőleges AO₁ */}
      <line x1={tx1} y1={ty1} x2={tx2} y2={ty2} stroke={ROSE} strokeWidth={2} />
      <line x1={ax} y1={abY} x2={mx} y2={o1y} stroke={MUTED} strokeWidth={1.6} strokeDasharray="4 3" />
      <RightAngle vx={ax} vy={abY} ax={mx} ay={o1y} bx={tx2} by={ty2} r={14} color={ROSE} />
      {/* Érintőszárú α szög jelölése AB és érintő között */}
      <path d={angleArcPath(ax, abY, 30, 0, 60, 1)} fill="none" stroke={ROSE} strokeWidth={2} />
      <text x={ax + 34} y={abY + 24} fontSize={13.5} fontWeight={700} fill={ROSE}>α</text>

      {/* Középpontok */}
      <circle cx={mx} cy={o1y} r={3.5} fill={PURPLE} />
      <text x={mx + 8} y={o1y + 4} fontSize={13} fontWeight={700} fill={PURPLE}>O₁</text>
      <circle cx={mx} cy={o2y} r={3.2} fill={INDIGO} />
      <text x={mx + 8} y={o2y + 4} fontSize={13} fontWeight={700} fill={INDIGO}>O₂</text>

      {/* Végpontok (üres karika: A és B nem tartozik a látószögkörívhez!) */}
      <circle cx={ax} cy={abY} r={4.5} fill="#ffffff" stroke={SLATE} strokeWidth={2.2} />
      <text x={ax - 18} y={abY + 4} fontSize={14} fontWeight={700} fill={SLATE}>A</text>
      <circle cx={bx} cy={abY} r={4.5} fill="#ffffff" stroke={SLATE} strokeWidth={2.2} />
      <text x={bx + 10} y={abY + 4} fontSize={14} fontWeight={700} fill={SLATE}>B</text>

      <text x={mx} y={291} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={SLATE}>
        Két szimmetrikus körív (A és B nélkül) · e ⊥ O₁A
      </text>
    </svg>
  );
}
