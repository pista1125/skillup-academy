/** 11.2 Háromszögek, Pitagorasz-tétel – egyedi SVG ábrák (magyar derékszög-jelöléssel). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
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
  r = 13,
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
  const sweep = uAx * uBy - uAy * uBx >= 0 ? 1 : 0;
  return (
    <g>
      {fill !== 'none' && (
        <path
          d={`M ${vx.toFixed(1)} ${vy.toFixed(1)} L ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)} Z`}
          fill={fill}
          opacity={0.45}
        />
      )}
      <path
        d={`M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 0 ${sweep} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
      />
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Belső és külső szögek összege (párhuzamos húzása csúcson át)
// ─────────────────────────────────────────────────────────────

export function AngleSumFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 540 232" role="img" aria-label="A háromszög belső és külső szögeinek összege" style={{ maxWidth }}>
      {/* Bal panel: Belső szögek összege párhuzamossal */}
      <rect x={8} y={8} width={254} height={216} rx={12} fill="#f8fafc" stroke={INDIGO} strokeWidth={1.5} />
      <rect x={20} y={18} width={230} height={24} rx={6} fill={INDIGO_BG} />
      <text x={135} y={34} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Belső szögek összege: α + β + γ = 180°
      </text>

      {/* Párhuzamos egyenes C csúcson át */}
      <line x1={26} y1={68} x2={246} y2={68} stroke={PURPLE} strokeWidth={1.6} strokeDasharray="5 4" />
      <text x={242} y={62} textAnchor="end" fontSize={11} fontWeight={700} fill={PURPLE}>
        e ∥ AB
      </text>

      {/* Háromszög A(42,184), B(232,184), C(124,68) */}
      <polygon points="42,184 232,184 124,68" fill={LILAC} fillOpacity={0.35} stroke={SLATE} strokeWidth={2} />

      {/* Szögívek */}
      {angleArc(42, 184, 232, 184, 124, 68, 24, EMERALD, EMERALD_BG)}
      {angleArc(232, 184, 124, 68, 42, 184, 24, ROSE, ROSE_BG)}
      {angleArc(124, 68, 42, 184, 232, 184, 22, INDIGO, INDIGO_BG)}
      {/* Váltószögek a C csúcsnál */}
      {angleArc(124, 68, 26, 68, 42, 184, 24, EMERALD, EMERALD_BG)}
      {angleArc(124, 68, 232, 184, 246, 68, 24, ROSE, ROSE_BG)}

      {/* Szögfeliratok */}
      <text x={71} y={177} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>α</text>
      <text x={198} y={177} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>β</text>
      <text x={122} y={102} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>γ</text>
      <text x={93} y={81} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>α</text>
      <text x={151} y={81} fontSize={12} fontWeight={700} fill={DARK_ROSE}>β</text>

      {/* Csúcsok */}
      <text x={32} y={197} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={235} y={197} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={124} y={60} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>

      <text x={135} y={213} textAnchor="middle" fontSize={11} fill={MUTED}>
        Váltószögek miatt C-nél egyenesszög keletkezik
      </text>

      {/* Jobb panel: Külső szög tétele */}
      <rect x={274} y={8} width={258} height={216} rx={12} fill="#f8fafc" stroke={ROSE} strokeWidth={1.5} />
      <rect x={286} y={18} width={234} height={24} rx={6} fill={ROSE_BG} />
      <text x={403} y={34} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        Külső szög tétele: β′ = α + γ
      </text>

      {/* Háromszög A(298,180), B(438,180), C(354,74) + meghosszabbítás */}
      <polygon points="298,180 438,180 354,74" fill={AMBER_BG} fillOpacity={0.35} stroke={SLATE} strokeWidth={2} />
      <line x1={438} y1={180} x2={514} y2={180} stroke={ROSE} strokeWidth={2} strokeDasharray="5 3" />

      {angleArc(298, 180, 438, 180, 354, 74, 24, EMERALD, EMERALD_BG)}
      {angleArc(354, 74, 298, 180, 438, 180, 22, INDIGO, INDIGO_BG)}
      {angleArc(438, 180, 354, 74, 298, 180, 20, MUTED)}
      {angleArc(438, 180, 514, 180, 354, 74, 28, ROSE, ROSE_BG)}

      <text x={324} y={173} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>α</text>
      <text x={352} y={108} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>γ</text>
      <text x={410} y={174} fontSize={11.5} fontWeight={700} fill={MUTED}>β</text>
      <text x={462} y={160} fontSize={13} fontWeight={700} fill={DARK_ROSE}>β′</text>

      <text x={288} y={193} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={434} y={196} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={354} y={66} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>

      <text x={403} y={213} textAnchor="middle" fontSize={11} fill={MUTED}>
        β + β′ = 180° és α′ + β′ + γ′ = 360°
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Háromszög-egyenlőtlenség és nagyobb oldal ↔ nagyobb szög
// ─────────────────────────────────────────────────────────────

export function TriangleInequalityFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 540 226" role="img" aria-label="Háromszög-egyenlőtlenség és oldalak-szögek kapcsolata" style={{ maxWidth }}>
      {/* Bal panel: Háromszög-egyenlőtlenség */}
      <rect x={8} y={8} width={256} height={210} rx={12} fill="#f8fafc" stroke={EMERALD} strokeWidth={1.5} />
      <rect x={20} y={18} width={232} height={24} rx={6} fill={EMERALD_BG} />
      <text x={136} y={34} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        Háromszög-egyenlőtlenség: a + b &gt; c
      </text>

      {/* Megszerkeszthető 4, 5, 7 */}
      <polygon points="40,136 222,136 114,63" fill={EMERALD_BG} fillOpacity={0.4} stroke={EMERALD} strokeWidth={2} />
      <text x={131} y={151} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>c = 7</text>
      <text x={66} y={96} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>b = 4</text>
      <text x={175} y={96} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>a = 5</text>
      <text x={136} y={56} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={EMERALD}>✓ 4 + 5 &gt; 7 (záródik)</text>

      {/* Elfajuló 3, 4, 7 */}
      <line x1={40} y1={182} x2={222} y2={182} stroke={SLATE} strokeWidth={2.5} />
      <line x1={40} y1={176} x2={118} y2={176} stroke={ROSE} strokeWidth={2.5} />
      <line x1={118} y1={176} x2={222} y2={176} stroke={AMBER} strokeWidth={2.5} />
      <circle cx={40} cy={182} r={3} fill={SLATE} />
      <circle cx={222} cy={182} r={3} fill={SLATE} />
      <circle cx={118} cy={176} r={3} fill={ROSE} />
      <text x={79} y={171} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>3</text>
      <text x={170} y={171} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_AMBER}>4</text>
      <text x={131} y={197} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>7</text>
      <text x={136} y={211} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        ✗ 3 + 4 = 7 (egyenesbe simul, nem háromszög!)
      </text>

      {/* Jobb panel: Nagyobb oldallal szemben nagyobb szög */}
      <rect x={276} y={8} width={256} height={210} rx={12} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.5} />
      <rect x={288} y={18} width={232} height={24} rx={6} fill={LILAC} />
      <text x={404} y={34} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Nagyobb oldal ↔ nagyobb szög
      </text>

      {/* A(308,164), B(498,164), C(356,88): c=190 (ROSE), a=161 (INDIGO), b=90 (EMERALD) */}
      <line x1={308} y1={164} x2={498} y2={164} stroke={ROSE} strokeWidth={2.8} />
      <line x1={498} y1={164} x2={356} y2={88} stroke={INDIGO} strokeWidth={2.4} />
      <line x1={308} y1={164} x2={356} y2={88} stroke={EMERALD} strokeWidth={2.2} />

      {angleArc(356, 88, 308, 164, 498, 164, 22, ROSE, ROSE_BG)}
      {angleArc(308, 164, 498, 164, 356, 88, 22, INDIGO, INDIGO_BG)}
      {angleArc(498, 164, 356, 88, 308, 164, 26, EMERALD, EMERALD_BG)}

      <text x={358} y={119} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>γ</text>
      <text x={335} y={156} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>α</text>
      <text x={458} y={158} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>β</text>

      <text x={403} y={180} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>c (legnagyobb)</text>
      <text x={436} y={118} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>a</text>
      <text x={317} y={120} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>b</text>

      <text x={404} y={205} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        c &gt; a &gt; b  ⇔  γ &gt; α &gt; β
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Magasságok és magasságpont (hegyesszögű és tompaszögű)
// ─────────────────────────────────────────────────────────────

export function AltitudesOrthocenterFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 540 242" role="img" aria-label="Háromszög magasságvonalai és magasságpontja hegyesszögű és tompaszögű esetben" style={{ maxWidth }}>
      {/* Bal panel: Hegyesszögű – M belül */}
      <rect x={8} y={8} width={256} height={226} rx={12} fill="#f8fafc" stroke={INDIGO} strokeWidth={1.5} />
      <rect x={20} y={16} width={232} height={24} rx={6} fill={INDIGO_BG} />
      <text x={136} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Hegyesszögű: M a háromszögön belül
      </text>

      {/* A(36,198), B(240,198), C(112,54); Tc(112,198), Tb(80.4,113.8), Ta(150.0,96.7), M(112,130.4) */}
      <polygon points="36,198 240,198 112,54" fill={INDIGO_BG} fillOpacity={0.25} stroke={SLATE} strokeWidth={2} />

      <line x1={112} y1={54} x2={112} y2={198} stroke={ROSE} strokeWidth={1.6} />
      <line x1={240} y1={198} x2={80.4} y2={113.8} stroke={EMERALD} strokeWidth={1.6} />
      <line x1={36} y1={198} x2={150} y2={96.7} stroke={PURPLE} strokeWidth={1.6} />

      {/* Magyar derékszög-jelölések */}
      {rightAngleMark(112, 198, 240, 198, 112, 54, 12, ROSE)}
      {rightAngleMark(80.4, 113.8, 112, 54, 240, 198, 11, EMERALD)}
      {rightAngleMark(150, 96.7, 112, 54, 36, 198, 11, PURPLE)}

      <circle cx={112} cy={130.4} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1.4} />
      <text x={121} y={128} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>M</text>

      <text x={24} y={208} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={243} y={208} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={112} y={49} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={112} y={214} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        T<tspan dy={3} fontSize={8.5}>c</tspan>
      </text>

      {/* Jobb panel: Tompaszögű – M kívül */}
      <rect x={276} y={8} width={256} height={226} rx={12} fill="#f8fafc" stroke={AMBER} strokeWidth={1.5} />
      <rect x={288} y={16} width={232} height={24} rx={6} fill={AMBER_BG} />
      <text x={404} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        Tompaszögű: M a háromszögön kívül
      </text>

      {/* A(344,128), B(488,128), C(316,68); Tc(316,128), Tb(369.8,183.2), Ta(359.6,83.2), M(316,208.3) */}
      {/* Oldalmeghosszabbítások */}
      <line x1={296} y1={128} x2={344} y2={128} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={344} y1={128} x2={376} y2={196} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />

      <polygon points="344,128 488,128 316,68" fill={AMBER_BG} fillOpacity={0.35} stroke={SLATE} strokeWidth={2} />

      {/* Magasságok meghosszabbítva M-ig */}
      <line x1={316} y1={68} x2={316} y2={208.3} stroke={ROSE} strokeWidth={1.6} />
      <line x1={488} y1={128} x2={316} y2={208.3} stroke={EMERALD} strokeWidth={1.6} />
      <line x1={359.6} y1={83.2} x2={316} y2={208.3} stroke={PURPLE} strokeWidth={1.6} />

      {/* Magyar derékszögek */}
      {rightAngleMark(316, 128, 344, 128, 316, 68, 11, ROSE)}
      {rightAngleMark(369.8, 183.2, 344, 128, 488, 128, 10, EMERALD)}
      {rightAngleMark(359.6, 83.2, 488, 128, 344, 128, 10, PURPLE)}

      <circle cx={316} cy={208.3} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1.4} />
      <text x={324} y={216} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>M (kívül!)</text>

      <text x={346} y={122} fontSize={11.5} fontWeight={700} fill={SLATE}>A</text>
      <text x={492} y={132} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={312} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Súlyvonalak, súlypont (2 : 1) és középvonal tétele
// ─────────────────────────────────────────────────────────────

export function MediansCentroidFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 540 232" role="img" aria-label="Súlyvonalak, súlypont 2:1 osztási aránya és a középvonal tétele" style={{ maxWidth }}>
      {/* Bal panel: Súlyvonalak és súlypont */}
      <rect x={8} y={8} width={256} height={216} rx={12} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.5} />
      <rect x={20} y={16} width={232} height={24} rx={6} fill={LILAC} />
      <text x={136} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Súlyvonalak és súlypont (2 : 1 arány)
      </text>

      {/* A(36,196), B(238,196), C(116,52); Fc(137,196), Fa(177,124), Fb(76,124); S(130,148) */}
      <polygon points="36,196 238,196 116,52" fill={LILAC} fillOpacity={0.28} stroke={SLATE} strokeWidth={2} />

      <line x1={36} y1={196} x2={177} y2={124} stroke={MUTED} strokeWidth={1.5} />
      <line x1={238} y1={196} x2={76} y2={124} stroke={MUTED} strokeWidth={1.5} />
      {/* Kiemelt súlyvonal C-ből: CS = 2x, SFc = x */}
      <line x1={116} y1={52} x2={130} y2={148} stroke={PURPLE} strokeWidth={2.5} />
      <line x1={130} y1={148} x2={137} y2={196} stroke={AMBER} strokeWidth={2.5} />

      {/* Felezőpontok */}
      <circle cx={137} cy={196} r={3} fill={SLATE} />
      <circle cx={177} cy={124} r={3} fill={SLATE} />
      <circle cx={76} cy={124} r={3} fill={SLATE} />

      {/* Súlypont */}
      <circle cx={130} cy={148} r={4.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.5} />
      <text x={140} y={147} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>S</text>

      <text x={110} y={108} textAnchor="end" fontSize={12} fontWeight={700} fill={PURPLE}>2x</text>
      <text x={143} y={178} fontSize={12} fontWeight={700} fill={DARK_AMBER}>x</text>

      <text x={24} y={207} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={242} y={207} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={116} y={48} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>
      <text x={137} y={213} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        F<tspan dy={3} fontSize={8.5}>c</tspan>
      </text>

      {/* Jobb panel: Középvonal tétele */}
      <rect x={276} y={8} width={256} height={216} rx={12} fill="#f8fafc" stroke={EMERALD} strokeWidth={1.5} />
      <rect x={288} y={16} width={232} height={24} rx={6} fill={EMERALD_BG} />
      <text x={404} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        Középvonal tétele
      </text>

      {/* A(302,190), B(506,190), C(384,54); Fb(343,122), Fa(445,122) */}
      <polygon points="302,190 506,190 384,54" fill={EMERALD_BG} fillOpacity={0.28} stroke={SLATE} strokeWidth={2} />
      <line x1={343} y1={122} x2={445} y2={122} stroke={EMERALD} strokeWidth={2.6} />

      <circle cx={343} cy={122} r={3.5} fill={EMERALD} />
      <circle cx={445} cy={122} r={3.5} fill={EMERALD} />

      <text x={332} y={120} textAnchor="end" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        F<tspan dy={3} fontSize={8.5}>b</tspan>
      </text>
      <text x={455} y={120} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        F<tspan dy={3} fontSize={8.5}>a</tspan>
      </text>
      <text x={394} y={115} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>c / 2</text>
      <text x={404} y={204} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>c</text>

      <text x={291} y={199} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={510} y={199} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={384} y={49} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>

      <text x={404} y={217} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        Középvonal ∥ AB és hossza c / 2
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Köré írt kör és oldalfelező merőlegesek
// ─────────────────────────────────────────────────────────────

export function CircumcircleFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // O(156, 128), R = 80
  // A(85.4, 165.6), B(226.6, 165.6), C(180.7, 51.9)
  // Fc(156, 165.6), Fa(203.7, 108.8), Fb(133.1, 108.8)
  return (
    <svg viewBox="0 0 540 236" role="img" aria-label="Háromszög köré írt köre és oldalfelező merőlegesei" style={{ maxWidth }}>
      {/* Bal panel: Köré írt kör */}
      <rect x={8} y={8} width={302} height={220} rx={12} fill="#f8fafc" stroke={INDIGO} strokeWidth={1.5} />
      <rect x={20} y={16} width={278} height={24} rx={6} fill={INDIGO_BG} />
      <text x={159} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Köré írt kör (oldalfelező merőlegesek)
      </text>

      {/* Kör */}
      <circle cx={156} cy={128} r={80} fill={INDIGO_BG} fillOpacity={0.22} stroke={INDIGO} strokeWidth={1.8} />

      {/* Háromszög */}
      <polygon points="85.4,165.6 226.6,165.6 180.7,51.9" fill="#ffffff" fillOpacity={0.55} stroke={SLATE} strokeWidth={2} />

      {/* Oldalfelező merőlegesek */}
      <line x1={156} y1={182} x2={156} y2={128} stroke={PURPLE} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={216} y1={104} x2={156} y2={128} stroke={PURPLE} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={122} y1={100} x2={156} y2={128} stroke={PURPLE} strokeWidth={1.5} strokeDasharray="4 3" />

      {/* Sugarak O-ból */}
      <line x1={156} y1={128} x2={85.4} y2={165.6} stroke={ROSE} strokeWidth={1.4} strokeDasharray="3 3" />
      <line x1={156} y1={128} x2={226.6} y2={165.6} stroke={ROSE} strokeWidth={1.4} strokeDasharray="3 3" />
      <line x1={156} y1={128} x2={180.7} y2={51.9} stroke={ROSE} strokeWidth={1.4} strokeDasharray="3 3" />

      {/* Magyar derékszögek a felezőpontokban */}
      {rightAngleMark(156, 165.6, 226.6, 165.6, 156, 128, 11, PURPLE)}
      {rightAngleMark(203.7, 108.8, 180.7, 51.9, 156, 128, 10, PURPLE)}
      {rightAngleMark(133.1, 108.8, 180.7, 51.9, 156, 128, 10, PURPLE)}

      <circle cx={156} cy={128} r={4.2} fill={ROSE} stroke="#ffffff" strokeWidth={1.4} />
      <text x={144} y={126} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>O</text>
      <text x={175} y={92} fontSize={11.5} fontWeight={700} fill={ROSE}>R</text>
      <text x={115} y={145} fontSize={11.5} fontWeight={700} fill={ROSE}>R</text>

      <text x={72} y={175} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={232} y={175} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={184} y={48} fontSize={12} fontWeight={700} fill={SLATE}>C</text>

      {/* Jobb panel: Hol helyezkedik el O? */}
      <rect x={320} y={8} width={212} height={220} rx={12} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.5} />
      <rect x={332} y={16} width={188} height={24} rx={6} fill={LILAC} />
      <text x={426} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Derékszögű eset: O az átfogón!
      </text>

      {/* Kis Thalész-ábra: O(426, 122), R = 48 */}
      <circle cx={426} cy={122} r={48} fill={LILAC} fillOpacity={0.25} stroke={PURPLE} strokeWidth={1.6} />
      <polygon points="378,122 474,122 404,79" fill="#ffffff" fillOpacity={0.6} stroke={SLATE} strokeWidth={1.8} />
      {rightAngleMark(404, 79, 378, 122, 474, 122, 10, ROSE)}
      <circle cx={426} cy={122} r={3.8} fill={ROSE} />
      <text x={426} y={137} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>O (R = c / 2)</text>

      <text x={336} y={190} fontSize={11} fill={SLATE}>• Hegyesszögű: O belül</text>
      <text x={336} y={205} fontSize={11} fontWeight={700} fill={DARK_PURPLE}>• Derékszögű: O az átfogó felezőpontja</text>
      <text x={336} y={220} fontSize={11} fill={SLATE}>• Tompaszögű: O kívül</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Beírt kör és szögfelezők
// ─────────────────────────────────────────────────────────────

export function IncircleFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // A(44, 192), B(268, 192), C(134, 54); I(142.2, 138.8), r = 53.2
  // Ec(142.2, 192), Eb(97.6, 109.7), Ea(180.4, 101.7)
  return (
    <svg viewBox="0 0 540 236" role="img" aria-label="Háromszög beírt köre, szögfelezői és érintési pontjai" style={{ maxWidth }}>
      {/* Bal panel: Beírt kör */}
      <rect x={8} y={8} width={302} height={220} rx={12} fill="#f8fafc" stroke={EMERALD} strokeWidth={1.5} />
      <rect x={20} y={16} width={278} height={24} rx={6} fill={EMERALD_BG} />
      <text x={159} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        Beírt kör (belső szögfelezők metszéspontja)
      </text>

      <polygon points="44,192 268,192 134,54" fill={EMERALD_BG} fillOpacity={0.22} stroke={SLATE} strokeWidth={2} />
      <circle cx={142.2} cy={138.8} r={53.2} fill="#ffffff" fillOpacity={0.65} stroke={EMERALD} strokeWidth={2} />

      {/* Szögfelezők */}
      <line x1={44} y1={192} x2={142.2} y2={138.8} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={268} y1={192} x2={142.2} y2={138.8} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={134} y1={54} x2={142.2} y2={138.8} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4 3" />

      {/* Érintési sugarak */}
      <line x1={142.2} y1={138.8} x2={142.2} y2={192} stroke={ROSE} strokeWidth={1.7} />
      <line x1={142.2} y1={138.8} x2={97.6} y2={109.7} stroke={ROSE} strokeWidth={1.7} />
      <line x1={142.2} y1={138.8} x2={180.4} y2={101.7} stroke={ROSE} strokeWidth={1.7} />

      {/* Magyar derékszögek az érintési pontokban */}
      {rightAngleMark(142.2, 192, 268, 192, 142.2, 138.8, 11, ROSE)}
      {rightAngleMark(97.6, 109.7, 134, 54, 142.2, 138.8, 10, ROSE)}
      {rightAngleMark(180.4, 101.7, 134, 54, 142.2, 138.8, 10, ROSE)}

      <circle cx={142.2} cy={138.8} r={4.2} fill={EMERALD} stroke="#ffffff" strokeWidth={1.4} />
      <text x={151} y={142} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>I</text>
      <text x={131} y={172} fontSize={12} fontWeight={700} fill={ROSE}>r</text>
      <text x={115} y={120} fontSize={12} fontWeight={700} fill={ROSE}>r</text>
      <text x={166} y={124} fontSize={12} fontWeight={700} fill={ROSE}>r</text>

      <text x={32} y={204} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={272} y={204} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={134} y={49} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>

      {/* Jobb panel: Összefüggések */}
      <rect x={320} y={8} width={212} height={220} rx={12} fill="#f8fafc" stroke={EMERALD} strokeWidth={1.5} />
      <rect x={332} y={16} width={188} height={24} rx={6} fill={EMERALD_BG} />
      <text x={426} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        A beírt kör tulajdonságai
      </text>

      <rect x={334} y={54} width={184} height={46} rx={8} fill={LILAC} />
      <text x={426} y={73} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        T = s · r   ⇒   r = T / s
      </text>
      <text x={426} y={91} textAnchor="middle" fontSize={11} fill={SLATE}>
        ahol s = (a + b + c) / 2
      </text>

      <text x={336} y={124} fontSize={11.5} fontWeight={700} fill={SLATE}>Fontos tények:</text>
      <text x={336} y={144} fontSize={11} fill={SLATE}>• I mindig a háromszögön belül van.</text>
      <text x={336} y={164} fontSize={11} fill={SLATE}>• Az érintési sugár merőleges</text>
      <text x={344} y={178} fontSize={11} fill={SLATE}>az érintett oldalra (90°).</text>
      <text x={336} y={198} fontSize={11} fill={SLATE}>• Egy csúcsból húzott két érintő-</text>
      <text x={344} y={212} fontSize={11} fill={SLATE}>szakasz egyenlő hosszú.</text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Pitagorasz-tétel és nevezetes derékszögű háromszögek
// ─────────────────────────────────────────────────────────────

export function PythagorasSpecialTrianglesFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 540 226" role="img" aria-label="Pitagorasz-tétel és a két nevezetes derékszögű háromszög" style={{ maxWidth }}>
      {/* Panel 1: Pitagorasz */}
      <rect x={6} y={8} width={170} height={210} rx={12} fill="#f8fafc" stroke={INDIGO} strokeWidth={1.5} />
      <rect x={16} y={16} width={150} height={24} rx={6} fill={INDIGO_BG} />
      <text x={91} y={32} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        Pitagorasz-tétel
      </text>

      <polygon points="32,166 150,166 32,74" fill={INDIGO_BG} fillOpacity={0.35} stroke={SLATE} strokeWidth={2} />
      {rightAngleMark(32, 166, 150, 166, 32, 74, 14, INDIGO)}
      <text x={20} y={124} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>a</text>
      <text x={91} y={182} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>b</text>
      <text x={102} y={114} fontSize={13} fontWeight={700} fill={ROSE}>c</text>

      <text x={91} y={205} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        a² + b² = c²
      </text>

      {/* Panel 2: 45°-45°-90° */}
      <rect x={185} y={8} width={170} height={210} rx={12} fill="#f8fafc" stroke={EMERALD} strokeWidth={1.5} />
      <rect x={195} y={16} width={150} height={24} rx={6} fill={EMERALD_BG} />
      <text x={270} y={32} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        45°–45°–90° (félnégyzet)
      </text>

      <polygon points="214,166 320,166 214,60" fill={EMERALD_BG} fillOpacity={0.35} stroke={SLATE} strokeWidth={2} />
      {rightAngleMark(214, 166, 320, 166, 214, 60, 14, EMERALD)}
      {angleArc(320, 166, 214, 60, 214, 166, 22, EMERALD)}
      {angleArc(214, 60, 214, 166, 320, 166, 22, EMERALD)}
      <text x={286} y={159} fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>45°</text>
      <text x={220} y={93} fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>45°</text>

      <text x={202} y={116} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>a</text>
      <text x={267} y={182} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>a</text>
      <text x={278} y={108} fontSize={12.5} fontWeight={700} fill={ROSE}>a√2</text>

      <text x={270} y={205} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        1 : 1 : √2
      </text>

      {/* Panel 3: 30°-60°-90° */}
      <rect x={364} y={8} width={170} height={210} rx={12} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.5} />
      <rect x={374} y={16} width={150} height={24} rx={6} fill={LILAC} />
      <text x={449} y={32} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        30°–60°–90° (félszabályos)
      </text>

      {/* a = 60, a√3 = 104 */}
      <polygon points="396,166 500,166 396,106" fill={LILAC} fillOpacity={0.4} stroke={SLATE} strokeWidth={2} />
      {rightAngleMark(396, 166, 500, 166, 396, 106, 13, PURPLE)}
      {angleArc(500, 166, 396, 106, 396, 166, 26, PURPLE)}
      {angleArc(396, 106, 396, 166, 500, 166, 20, PURPLE)}
      <text x={456} y={159} fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>30°</text>
      <text x={402} y={136} fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>60°</text>

      <text x={384} y={140} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>a</text>
      <text x={448} y={182} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>a√3</text>
      <text x={458} y={128} fontSize={12.5} fontWeight={700} fill={ROSE}>2a</text>

      <text x={449} y={205} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        1 : √3 : 2
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Szögfelezőtétel (a : b = x : y) és Pitagorasz-tétel bizonyítása
// ─────────────────────────────────────────────────────────────

export function AngleBisectorPythagorasProofFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Jobb panel: négyzet (334, 52) méret 136 = a(50) + b(86)
  // Belső négyzet csúcsai: (384, 52), (470, 102), (420, 188), (334, 138)
  return (
    <svg viewBox="0 0 540 242" role="img" aria-label="Szögfelezőtétel és a Pitagorasz-tétel átdarabolásos bizonyítása" style={{ maxWidth }}>
      {/* Bal panel: Szögfelezőtétel */}
      <rect x={8} y={8} width={256} height={226} rx={12} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.5} />
      <rect x={20} y={16} width={232} height={24} rx={6} fill={LILAC} />
      <text x={136} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        Szögfelezőtétel: a : b = x : y
      </text>

      {/* A(34,186), B(240,186), C(108,58); D(126.5, 186) */}
      <polygon points="34,186 240,186 108,58" fill={LILAC} fillOpacity={0.22} stroke={SLATE} strokeWidth={2} />
      <line x1={108} y1={58} x2={126.5} y2={186} stroke={ROSE} strokeWidth={2.2} />

      {/* Egyenlő szögek C-nél */}
      {angleArc(108, 58, 34, 186, 126.5, 186, 22, ROSE, ROSE_BG)}
      {angleArc(108, 58, 126.5, 186, 240, 186, 26, ROSE, ROSE_BG)}

      <text x={60} y={118} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>b</text>
      <text x={182} y={118} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>a</text>
      <text x={80} y={202} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>y</text>
      <text x={184} y={202} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>x</text>

      <circle cx={126.5} cy={186} r={3.5} fill={ROSE} />
      <text x={126.5} y={203} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>D</text>
      <text x={24} y={196} fontSize={12} fontWeight={700} fill={SLATE}>A</text>
      <text x={244} y={196} fontSize={12} fontWeight={700} fill={SLATE}>B</text>
      <text x={108} y={53} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>C</text>

      <text x={136} y={222} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        BD / DA = BC / AC  (x / y = a / b)
      </text>

      {/* Jobb panel: Pitagorasz-tétel bizonyítása */}
      <rect x={276} y={8} width={256} height={226} rx={12} fill="#f8fafc" stroke={INDIGO} strokeWidth={1.5} />
      <rect x={288} y={16} width={232} height={24} rx={6} fill={INDIGO_BG} />
      <text x={404} y={32} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Pitagorasz-tétel bizonyítása
      </text>

      {/* Külső (a+b) oldalú négyzet */}
      <rect x={336} y={52} width={136} height={136} fill={AMBER_BG} fillOpacity={0.4} stroke={SLATE} strokeWidth={2} />
      {/* Belső c oldalú négyzet */}
      <polygon points="386,52 472,102 422,188 336,138" fill={LILAC} fillOpacity={0.8} stroke={PURPLE} strokeWidth={2} />

      {/* Magyar derékszög-jelölések a külső négyzet 4 sarkán és a belső négyzet egyik csúcsán */}
      {rightAngleMark(336, 52, 386, 52, 336, 138, 11, SLATE)}
      {rightAngleMark(472, 52, 472, 102, 386, 52, 11, SLATE)}
      {rightAngleMark(472, 188, 422, 188, 472, 102, 11, SLATE)}
      {rightAngleMark(336, 188, 336, 138, 422, 188, 11, SLATE)}
      {rightAngleMark(386, 52, 472, 102, 336, 138, 11, PURPLE)}

      <text x={404} y={125} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>c²</text>
      <text x={361} y={48} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>a</text>
      <text x={430} y={48} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>b</text>
      <text x={327} y={96} textAnchor="end" fontSize={11} fontWeight={700} fill={SLATE}>b</text>
      <text x={327} y={166} textAnchor="end" fontSize={11} fontWeight={700} fill={SLATE}>a</text>
      <text x={428} y={88} fontSize={11.5} fontWeight={700} fill={PURPLE}>c</text>

      <text x={404} y={208} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        (a + b)² = c² + 4 · (ab / 2)
      </text>
      <text x={404} y={224} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        ⇒  a² + b² = c²
      </text>
    </svg>
  );
}
