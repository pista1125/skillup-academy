/** 14.4 Gömb, összetett és hasonló testek – egyedi SVG ábrák (magyar derékszög-jelöléssel). */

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

/** 1. Gömb, főkör és síkmetszet (r² + d² = R²). */
export function SphereCrossSectionFigure({ maxWidth = 500 }: { maxWidth?: number }) {
  const cx = 175;
  const cy = 128;
  const R = 92;
  const d = 48;
  const r = Math.sqrt(R * R - d * d); // ~78.5
  const secY = cy - d;

  return (
    <svg
      viewBox="0 0 500 250"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="Gömb síkmetszete az r négyzet meg d négyzet egyenlő R négyzet Pitagorasz-összefüggéssel"
    >
      <defs>
        <radialGradient id="sphereGrad14" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor={INDIGO_BG} />
          <stop offset="100%" stopColor="#c7d2fe" />
        </radialGradient>
      </defs>

      {/* Gömb külső köre */}
      <circle cx={cx} cy={cy} r={R} fill="url(#sphereGrad14)" stroke={INDIGO} strokeWidth={2.2} />

      {/* Egyenlítő / főkör */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={R}
        ry={22}
        fill="none"
        stroke={MUTED}
        strokeWidth={1.3}
        strokeDasharray="5 4"
      />
      <path
        d={`M ${cx - R} ${cy} A ${R} 22 0 0 0 ${cx + R} ${cy}`}
        fill="none"
        stroke={SLATE}
        strokeWidth={1.5}
      />

      {/* Síkmetszet körlapja */}
      <ellipse
        cx={cx}
        cy={secY}
        rx={r}
        ry={17}
        fill={EMERALD_BG}
        fillOpacity={0.75}
        stroke={EMERALD}
        strokeWidth={2}
      />

      {/* Derékszögű háromszög O - M - P */}
      <polygon
        points={`${cx},${cy} ${cx},${secY} ${(cx + r).toFixed(1)},${secY}`}
        fill={AMBER_BG}
        fillOpacity={0.65}
      />
      <line x1={cx} y1={cy} x2={cx} y2={secY} stroke={AMBER} strokeWidth={2.2} />
      <line x1={cx} y1={secY} x2={cx + r} y2={secY} stroke={EMERALD} strokeWidth={2.4} />
      <line x1={cx} y1={cy} x2={cx + r} y2={secY} stroke={ROSE} strokeWidth={2.4} />

      {rightAngleMark(cx, secY, cx, cy, cx + r, secY, 13, SLATE)}

      {/* Pontok */}
      <circle cx={cx} cy={cy} r={3.5} fill={DARK_INDIGO} />
      <circle cx={cx} cy={secY} r={3.5} fill={DARK_EMERALD} />
      <circle cx={cx + r} cy={secY} r={3.5} fill={DARK_ROSE} />

      {/* Feliratok a gömbön */}
      <text x={cx - 16} y={cy + 15} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        O
      </text>
      <text x={cx - 18} y={secY - 4} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        M
      </text>
      <text x={cx + r + 8} y={secY + 4} fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        P
      </text>
      <text x={cx - 15} y={cy - d / 2 + 5} fontSize={14} fontWeight={700} fill={DARK_AMBER}>
        d
      </text>
      <text x={cx + r / 2 - 4} y={secY - 6} fontSize={14} fontWeight={700} fill={DARK_EMERALD}>
        r
      </text>
      <text x={cx + r / 2 + 12} y={cy - d / 2 + 15} fontSize={14} fontWeight={700} fill={DARK_ROSE}>
        R
      </text>

      {/* Jobb oldali magyarázó doboz */}
      <rect x={305} y={42} width={178} height={162} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={394} y={68} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        Síkmetszet összefüggése
      </text>
      <text x={394} y={96} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_ROSE}>
        r² + d² = R²
      </text>
      <text x={320} y={124} fontSize={12} fill={SLATE}>
        R: a gömb sugara
      </text>
      <text x={320} y={145} fontSize={12} fill={DARK_AMBER}>
        d: sík távolsága O-tól
      </text>
      <text x={320} y={166} fontSize={12} fill={DARK_EMERALD}>
        r: metszetkör sugara
      </text>
      <text x={320} y={190} fontSize={11.5} fontWeight={600} fill={MUTED}>
        Ha d = 0 → főkör (r = R)
      </text>
    </svg>
  );
}

/** 2. Félgömb felszíne: domború palást (2R²π) + sík főkörlap (R²π) = 3R²π. */
export function HemisphereSurfaceFigure({ maxWidth = 500 }: { maxWidth?: number }) {
  const cx = 148;
  const cy = 152;
  const R = 82;

  return (
    <svg
      viewBox="0 0 500 220"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="Félgömb felszínének két része: a domború félgömbfelület és a sík főkörlap"
    >
      <defs>
        <radialGradient id="hemiGrad14" cx="38%" cy="28%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor={LILAC} />
          <stop offset="100%" stopColor="#ddd6fe" />
        </radialGradient>
      </defs>

      {/* Domború félgömb */}
      <path
        d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z`}
        fill="url(#hemiGrad14)"
        stroke={PURPLE}
        strokeWidth={2.2}
      />
      {/* Alaplap (főkör) */}
      <ellipse
        cx={cx}
        cy={cy}
        rx={R}
        ry={22}
        fill={AMBER_BG}
        fillOpacity={0.85}
        stroke={AMBER}
        strokeWidth={2}
      />
      {/* Sugár */}
      <line x1={cx} y1={cy} x2={cx + R} y2={cy} stroke={DARK_AMBER} strokeWidth={2.2} />
      <circle cx={cx} cy={cy} r={3.2} fill={DARK_AMBER} />
      <text x={cx + R / 2 - 4} y={cy - 6} fontSize={13.5} fontWeight={700} fill={DARK_AMBER}>
        R
      </text>
      <text x={cx} y={cy - R - 12} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        Domború felület: 2R²π
      </text>
      <text x={cx} y={cy + 42} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>
        Alaplap (főkör): R²π
      </text>

      {/* Jobb oldali összegző kártya */}
      <rect x={270} y={32} width={212} height={154} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={376} y={58} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>
        Tömör félgömb képletei
      </text>
      <text x={286} y={88} fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        A = 2R²π + R²π = 3R²π
      </text>
      <text x={286} y={116} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        V = (2/3) · R³π
      </text>
      <line x1={286} y1={134} x2={466} y2={134} stroke="#cbd5e1" strokeWidth={1} />
      <text x={286} y={154} fontSize={11.5} fill={DARK_ROSE} fontWeight={600}>
        Figyelem! Nyitott félgömbhéj
      </text>
      <text x={286} y={171} fontSize={11.5} fill={SLATE}>
        külső felülete csak 2R²π!
      </text>
    </svg>
  );
}

/** 3. Összetett test: henger + rátett kúp (közös körlap elhagyása a felszínnél). */
export function CompositeCapsuleFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const cx = 148;
  const r = 56;
  const topY = 34;
  const midY = 112;
  const botY = 204;

  return (
    <svg
      viewBox="0 0 520 245"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="Hengerre illesztett kúp összetett testként, jelölve a közös, nem látható érintkezési körlapot"
    >
      {/* Henger palást */}
      <path
        d={`M ${cx - r} ${midY} L ${cx - r} ${botY} A ${r} 15 0 0 0 ${cx + r} ${botY} L ${cx + r} ${midY} Z`}
        fill={INDIGO_BG}
        fillOpacity={0.75}
        stroke={INDIGO}
        strokeWidth={2}
      />
      {/* Henger alsó alaplap */}
      <ellipse cx={cx} cy={botY} rx={r} ry={15} fill="#c7d2fe" fillOpacity={0.6} stroke={INDIGO} strokeWidth={1.8} />

      {/* Kúp palást */}
      <polygon
        points={`${cx},${topY} ${cx - r},${midY} ${cx + r},${midY}`}
        fill={EMERALD_BG}
        fillOpacity={0.75}
        stroke={EMERALD}
        strokeWidth={2}
      />

      {/* Közös körlap (belső, elhagyandó!) */}
      <ellipse
        cx={cx}
        cy={midY}
        rx={r}
        ry={14}
        fill={ROSE_BG}
        fillOpacity={0.7}
        stroke={ROSE}
        strokeWidth={1.8}
        strokeDasharray="5 3"
      />

      {/* Tengely és méretek */}
      <line x1={cx} y1={topY} x2={cx} y2={botY} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={cx} y1={botY} x2={cx + r} y2={botY} stroke={DARK_INDIGO} strokeWidth={1.8} />
      <text x={cx + r / 2 - 4} y={botY - 5} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        r
      </text>
      <text x={cx + r + 10} y={(midY + botY) / 2 + 4} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        m₁
      </text>
      <text x={cx + 8} y={(topY + midY) / 2 + 4} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        m₂
      </text>
      <text x={cx - r / 2 - 22} y={(topY + midY) / 2 - 2} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        a
      </text>

      {/* Mutató a közös lapra */}
      <line x1={cx + r + 2} y1={midY} x2={252} y2={midY} stroke={ROSE} strokeWidth={1.4} />
      <text x={258} y={midY + 4} fontSize={12} fontWeight={700} fill={DARK_ROSE}>
        Közös körlap → NEM külső felszín!
      </text>

      {/* Jobb oldali képletkártya */}
      <rect x={256} y={30} width={246} height={66} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={270} y={54} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Térfogat (egyszerű összeg):
      </text>
      <text x={270} y={78} fontSize={13} fontWeight={700} fill={SLATE}>
        V = V(henger) + V(kúp)
      </text>

      <rect x={256} y={136} width={246} height={82} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={270} y={160} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        Felszín (csak a külső felületek!):
      </text>
      <text x={270} y={184} fontSize={13} fontWeight={700} fill={SLATE}>
        A = r²π + 2rπm₁ + rπa
      </text>
      <text x={270} y={204} fontSize={11.2} fill={MUTED}>
        (1 alsó alaplap + hengerpalást + kúppalást)
      </text>
    </svg>
  );
}

/** 4. Kivájt test: hengerből kivájt kúp (térfogat kivonás, belső palást HOZZÁADÁS). */
export function HollowedSolidFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  const cx = 148;
  const r = 58;
  const topY = 48;
  const botY = 198;

  return (
    <svg
      viewBox="0 0 520 240"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="Hengerből kivájt kúp: a térfogatot kivonjuk, de a belső kúppalástot hozzáadjuk a felszínhez"
    >
      {/* Henger külső teste */}
      <path
        d={`M ${cx - r} ${topY} L ${cx - r} ${botY} A ${r} 15 0 0 0 ${cx + r} ${botY} L ${cx + r} ${topY} Z`}
        fill={INDIGO_BG}
        fillOpacity={0.7}
        stroke={INDIGO}
        strokeWidth={2}
      />
      <ellipse cx={cx} cy={botY} rx={r} ry={15} fill="#c7d2fe" fillOpacity={0.6} stroke={INDIGO} strokeWidth={1.8} />

      {/* Kivájt belső kúp */}
      <polygon
        points={`${cx - r},${topY} ${cx + r},${topY} ${cx},${botY}`}
        fill={AMBER_BG}
        fillOpacity={0.85}
        stroke={AMBER}
        strokeWidth={2}
        strokeDasharray="6 3"
      />
      {/* Felső nyitott perem */}
      <ellipse cx={cx} cy={topY} rx={r} ry={15} fill="#ffffff" fillOpacity={0.85} stroke={ROSE} strokeWidth={2} />

      {/* Méretek */}
      <line x1={cx} y1={topY} x2={cx + r} y2={topY} stroke={DARK_ROSE} strokeWidth={1.8} />
      <text x={cx + r / 2 - 4} y={topY - 5} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        r
      </text>
      <text x={cx - r - 22} y={(topY + botY) / 2 + 4} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        m
      </text>
      <text x={cx + 22} y={(topY + botY) / 2 + 12} fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>
        a
      </text>
      <text x={cx} y={topY - 22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        Nyitott felső kör (hiányzik!)
      </text>

      {/* Jobb oldali magyarázó kártyák */}
      <rect x={252} y={32} width={250} height={74} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={266} y={56} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Térfogat (kivonás):
      </text>
      <text x={266} y={80} fontSize={13} fontWeight={700} fill={SLATE}>
        V = V(henger) − V(kúp) = (2/3)r²πm
      </text>

      <rect x={252} y={122} width={250} height={94} rx={8} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.3} />
      <text x={266} y={146} fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>
        Felszín (belső felület HOZZÁADVA!):
      </text>
      <text x={266} y={170} fontSize={13} fontWeight={700} fill={SLATE}>
        A = r²π + 2rπm + rπa
      </text>
      <text x={266} y={192} fontSize={11.2} fill={MUTED}>
        Minden felület számít, amit ecsettel
      </text>
      <text x={266} y={207} fontSize={11.2} fill={MUTED}>
        be lehet festeni (kívül és belül is)!
      </text>
    </svg>
  );
}

/** 5. Hasonló testek arányai: él λ, felszín λ², térfogat λ³ (két kocka λ = 2 aránnyal). */
export function SimilarSolidsFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 520 225"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="Két hasonló kocka lambda egyenlő kettő aránnyal: az él kétszeres, a felszín négyszeres, a térfogat nyolcszoros"
    >
      {/* Kis kocka (a) */}
      <g transform="translate(54, 118)">
        <polygon points="0,0 44,0 44,44 0,44" fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
        <polygon points="0,0 18,-14 62,-14 44,0" fill="#c7d2fe" stroke={INDIGO} strokeWidth={2} />
        <polygon points="44,0 62,-14 62,30 44,44" fill="#a5b4fc" stroke={INDIGO} strokeWidth={2} />
        <text x={22} y={62} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
          él = a
        </text>
        <text x={22} y={80} textAnchor="middle" fontSize={11.5} fill={MUTED}>
          A₁, V₁
        </text>
      </g>

      {/* Nyíl */}
      <g>
        <line x1={134} y1={134} x2={182} y2={134} stroke={PURPLE} strokeWidth={2.4} />
        <polygon points="190,134 178,128 178,140" fill={PURPLE} />
        <text x={160} y={120} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
          × λ (= 2)
        </text>
      </g>

      {/* Nagy kocka (2a) */}
      <g transform="translate(206, 74)">
        <polygon points="0,0 88,0 88,88 0,88" fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
        <polygon points="0,0 36,-28 124,-28 88,0" fill="#a7f3d0" stroke={EMERALD} strokeWidth={2} />
        <polygon points="88,0 124,-28 124,60 88,88" fill="#6ee7b7" stroke={EMERALD} strokeWidth={2} />
        {/* 2×2 rács a frontlapon */}
        <line x1={44} y1={0} x2={44} y2={88} stroke={EMERALD} strokeWidth={1} strokeDasharray="3 3" />
        <line x1={0} y1={44} x2={88} y2={44} stroke={EMERALD} strokeWidth={1} strokeDasharray="3 3" />
        <text x={44} y={106} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
          él = λ·a (= 2a)
        </text>
        <text x={44} y={124} textAnchor="middle" fontSize={11.5} fill={MUTED}>
          A₂ = 4A₁, V₂ = 8V₁
        </text>
      </g>

      {/* Jobb oldali aránykártya */}
      <rect x={354} y={32} width={150} height={158} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={429} y={58} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        Hasonlósági arány
      </text>
      <text x={368} y={88} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        Hosszak: a₂/a₁ = λ
      </text>
      <text x={368} y={118} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        Felszín: A₂/A₁ = λ²
      </text>
      <text x={368} y={148} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        Térfogat: V₂/V₁ = λ³
      </text>
      <text x={368} y={176} fontSize={11} fill={MUTED}>
        Minden hasonló testre!
      </text>
    </svg>
  );
}

/** 6. Kúp köré írt és beírt gömbjének tengelymetszete (emelt szint). */
export function ConeCircumInSphereFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Bal oldal: köré írt gömb tengelymetszete
  const lx = 132;
  const ly = 122;
  const R = 78;
  const baseY = ly + 42;
  const halfBase = Math.sqrt(R * R - 42 * 42); // ~65.7
  const topY = ly - R;

  // Jobb oldal: beírt gömb tengelymetszete (egyenlő szárú háromszög r=54, m=120 -> a=131.6)
  const rx = 382;
  const rBaseY = 198;
  const rTopY = 44;
  const rHalf = 66;
  const slant = Math.hypot(rHalf, rBaseY - rTopY); // ~167.5
  const inR = (rHalf * (rBaseY - rTopY)) / (rHalf + slant); // ~43.5
  const inCy = rBaseY - inR;
  // Érintési pont a jobb oldali alkotón
  const dx = rHalf;
  const dy = rBaseY - rTopY;
  const t = ((rx - rx) * dx + (inCy - rTopY) * dy) / (dx * dx + dy * dy);
  const tx = rx + t * dx;
  const ty = rTopY + t * dy;

  return (
    <svg
      viewBox="0 0 520 238"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="Kúp köré írt gömbjének és beírt gömbjének tengelymetszete"
    >
      {/* Bal panel: köré írt gömb */}
      <text x={lx} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        Köré írt gömb (R)
      </text>
      <circle cx={lx} cy={ly} r={R} fill={INDIGO_BG} fillOpacity={0.5} stroke={INDIGO} strokeWidth={2} />
      <polygon
        points={`${lx},${topY} ${(lx - halfBase).toFixed(1)},${baseY} ${(lx + halfBase).toFixed(1)},${baseY}`}
        fill="#ffffff"
        fillOpacity={0.85}
        stroke={SLATE}
        strokeWidth={2}
      />
      {/* Tengely és O -> sarok R */}
      <line x1={lx} y1={topY} x2={lx} y2={baseY} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={lx} y1={ly} x2={lx + halfBase} y2={baseY} stroke={ROSE} strokeWidth={2.2} />
      <line x1={lx} y1={ly} x2={lx} y2={baseY} stroke={AMBER} strokeWidth={2} />
      {rightAngleMark(lx, baseY, lx, ly, lx + halfBase, baseY, 12, SLATE)}
      <circle cx={lx} cy={ly} r={3.2} fill={DARK_ROSE} />
      <text x={lx - 15} y={ly + 4} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        O
      </text>
      <text x={lx + 28} y={ly + 16} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        R
      </text>
      <text x={lx - 26} y={ly + 24} fontSize={11.5} fontWeight={700} fill={DARK_AMBER}>
        m−R
      </text>
      <text x={lx + halfBase / 2 - 4} y={baseY + 15} fontSize={12} fontWeight={700} fill={SLATE}>
        r
      </text>
      <text x={lx} y={224} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        r² + (m − R)² = R²
      </text>

      {/* Elválasztó */}
      <line x1={260} y1={24} x2={260} y2={224} stroke="#cbd5e1" strokeWidth={1.3} strokeDasharray="4 4" />

      {/* Jobb panel: beírt gömb */}
      <text x={rx} y={24} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        Beírt gömb (ρ)
      </text>
      <polygon
        points={`${rx},${rTopY} ${rx - rHalf},${rBaseY} ${rx + rHalf},${rBaseY}`}
        fill={EMERALD_BG}
        fillOpacity={0.45}
        stroke={SLATE}
        strokeWidth={2}
      />
      <circle cx={rx} cy={inCy} r={inR} fill="#ffffff" fillOpacity={0.9} stroke={EMERALD} strokeWidth={2.2} />
      <line x1={rx} y1={rTopY} x2={rx} y2={rBaseY} stroke={MUTED} strokeWidth={1.4} strokeDasharray="4 3" />
      <line x1={rx} y1={inCy} x2={tx} y2={ty} stroke={EMERALD} strokeWidth={2.2} />
      {rightAngleMark(tx, ty, rx, inCy, rx + rHalf, rBaseY, 11, SLATE)}
      {rightAngleMark(rx, rBaseY, rx, rTopY, rx + rHalf, rBaseY, 11, SLATE)}
      <circle cx={rx} cy={inCy} r={3.2} fill={DARK_EMERALD} />
      <text x={rx - 15} y={inCy + 4} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        I
      </text>
      <text x={rx + 18} y={inCy - 8} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        ρ
      </text>
      <text x={rx + rHalf / 2 + 12} y={rTopY + 58} fontSize={12.5} fontWeight={700} fill={SLATE}>
        a
      </text>
      <text x={rx} y={224} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        ρ = r·m / (r + a) = 3V / A
      </text>
    </svg>
  );
}

/** 7. Derékszögű háromszög megforgatása átfogó körül (kettős kúp, r = mc). */
export function RotatedRightTriangleFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Átfogó vízszintes tengelyen: A(68, 126), B(298, 126), c = 230
  // C csúcs: x = 68 + 80 = 148, y = 126 - sqrt(80*150) = 126 - 109.5 -> skálázva r = 74
  // P = 68 + 64 = 132, q = 166? Ellenőrizzük: p*q = r^2 -> p = 60, q = 170? r = sqrt(10200)=101
  // Legyen A(60, 125), B(285, 125), c = 225, p = 75, q = 150? r = sqrt(75*150) = 106 -> túl magas.
  // Legyen A(68, 122), B(278, 122), c = 210, p = 70, q = 140? r = sqrt(9800) = 99 -> legyen c = 180, p = 60, q = 120 -> r = 84.85!
  const ax = 66;
  const bx = 246;
  const ty = 122;
  const tx = 126; // p = 60, q = 120
  const r = Math.sqrt(60 * 120); // ~84.85
  const cyTop = ty - r;
  const cyBot = ty + r;

  return (
    <svg
      viewBox="0 0 520 244"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="Derékszögű háromszög megforgatása az átfogó körül: közös alapkörű kettős kúp keletkezik"
    >
      {/* Forgástengely */}
      <line x1={38} y1={ty} x2={278} y2={ty} stroke={MUTED} strokeWidth={1.6} strokeDasharray="6 4" />

      {/* Kettős kúp körvonala */}
      <polygon
        points={`${ax},${ty} ${tx},${cyTop.toFixed(1)} ${bx},${ty} ${tx},${cyBot.toFixed(1)}`}
        fill={LILAC}
        fillOpacity={0.55}
        stroke={PURPLE}
        strokeWidth={2}
      />

      {/* Eredeti derékszögű háromszög (felső fél) */}
      <polygon
        points={`${ax},${ty} ${tx},${cyTop.toFixed(1)} ${bx},${ty}`}
        fill={INDIGO_BG}
        fillOpacity={0.8}
        stroke={INDIGO}
        strokeWidth={2.2}
      />

      {/* Közös alapkör ellipszis */}
      <ellipse
        cx={tx}
        cy={ty}
        rx={16}
        ry={r}
        fill={AMBER_BG}
        fillOpacity={0.4}
        stroke={AMBER}
        strokeWidth={1.8}
      />

      {/* Magasság r = mc */}
      <line x1={tx} y1={ty} x2={tx} y2={cyTop} stroke={ROSE} strokeWidth={2.4} />
      {rightAngleMark(tx, ty, tx, cyTop, bx, ty, 12, SLATE)}
      {rightAngleMark(tx, cyTop, ax, ty, bx, ty, 13, INDIGO)}

      {/* Csúcsok és feliratok */}
      <text x={ax - 16} y={ty + 5} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        A
      </text>
      <text x={bx + 8} y={ty + 5} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        B
      </text>
      <text x={tx - 4} y={cyTop - 8} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        C
      </text>
      <text x={tx + 6} y={ty - r / 2 + 4} fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        r = m
      </text>
      <text x={(ax + tx) / 2 - 14} y={(ty + cyTop) / 2 - 4} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        b
      </text>
      <text x={(bx + tx) / 2 + 6} y={(ty + cyTop) / 2 - 4} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        a
      </text>
      <text x={(ax + tx) / 2} y={ty + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        p
      </text>
      <text x={(bx + tx) / 2} y={ty + 16} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        q
      </text>

      {/* Jobb oldali képletkártya */}
      <rect x={294} y={32} width={210} height={180} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={399} y={58} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        Kettős kúp (p + q = c)
      </text>
      <text x={308} y={88} fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        Közös sugár: r = a·b / c
      </text>
      <text x={308} y={118} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        V = (1/3)r²π(p + q)
      </text>
      <text x={308} y={138} fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        V = (1/3)r²π·c
      </text>
      <text x={308} y={168} fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        A = rπ·a + rπ·b = rπ(a + b)
      </text>
      <text x={308} y={194} fontSize={11} fill={MUTED}>
        (A közös alapkör belső!)
      </text>
    </svg>
  );
}

/** 8. Gömbbe írt henger tengelymetszete: r² + (m/2)² = R² (emelt szint). */
export function CylinderInSphereFigure({ maxWidth = 500 }: { maxWidth?: number }) {
  const cx = 165;
  const cy = 122;
  const R = 88;
  const halfM = 50;
  const r = Math.sqrt(R * R - halfM * halfM); // ~72.4

  return (
    <svg
      viewBox="0 0 500 244"
      className="mx-auto w-full"
      style={{ maxWidth }}
      role="img"
      aria-label="Gömbbe írt henger tengelymetszete a félmagasság, hengersugár és gömbsugár derékszögű háromszögével"
    >
      {/* Gömb tengelymetszete */}
      <circle cx={cx} cy={cy} r={R} fill={INDIGO_BG} fillOpacity={0.5} stroke={INDIGO} strokeWidth={2.2} />

      {/* Henger tengelymetszete (téglalap) */}
      <rect
        x={cx - r}
        y={cy - halfM}
        width={2 * r}
        height={2 * halfM}
        fill={EMERALD_BG}
        fillOpacity={0.65}
        stroke={EMERALD}
        strokeWidth={2.2}
      />

      {/* Kiemelt derékszögű háromszög */}
      <polygon
        points={`${cx},${cy} ${cx},${cy - halfM} ${(cx + r).toFixed(1)},${cy - halfM}`}
        fill={AMBER_BG}
        fillOpacity={0.75}
      />
      <line x1={cx} y1={cy - halfM} x2={cx} y2={cy + halfM} stroke={MUTED} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={cx} y1={cy} x2={cx} y2={cy - halfM} stroke={AMBER} strokeWidth={2.2} />
      <line x1={cx} y1={cy - halfM} x2={cx + r} y2={cy - halfM} stroke={EMERALD} strokeWidth={2.4} />
      <line x1={cx} y1={cy} x2={cx + r} y2={cy - halfM} stroke={ROSE} strokeWidth={2.4} />

      {rightAngleMark(cx, cy - halfM, cx, cy, cx + r, cy - halfM, 12, SLATE)}

      <circle cx={cx} cy={cy} r={3.4} fill={DARK_INDIGO} />
      <text x={cx - 16} y={cy + 14} fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        O
      </text>
      <text x={cx - 32} y={cy - halfM / 2 + 4} fontSize={12.5} fontWeight={700} fill={DARK_AMBER}>
        m/2
      </text>
      <text x={cx + r / 2 - 4} y={cy - halfM - 6} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        r
      </text>
      <text x={cx + r / 2 + 12} y={cy - halfM / 2 + 14} fontSize={13.5} fontWeight={700} fill={DARK_ROSE}>
        R
      </text>
      <text x={cx - r - 18} y={cy + 4} fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        m
      </text>

      {/* Jobb oldali képletkártya */}
      <rect x={286} y={38} width={198} height={168} rx={10} fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.4} />
      <text x={385} y={64} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        Tengelymetszet (téglalap)
      </text>
      <text x={385} y={94} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={DARK_ROSE}>
        r² + (m/2)² = R²
      </text>
      <text x={300} y={124} fontSize={12} fill={SLATE}>
        r² = R² − m²/4
      </text>
      <text x={300} y={148} fontSize={12} fill={DARK_EMERALD} fontWeight={700}>
        V(m) = π·(R²m − m³/4)
      </text>
      <text x={300} y={174} fontSize={11.5} fill={DARK_PURPLE} fontWeight={600}>
        Max. térfogat: m = 2R/√3
      </text>
      <text x={300} y={192} fontSize={11} fill={MUTED}>
        (deriválással: V&apos;(m) = 0)
      </text>
    </svg>
  );
}
