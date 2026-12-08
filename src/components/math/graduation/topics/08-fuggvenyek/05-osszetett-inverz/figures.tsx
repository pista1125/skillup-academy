/** 8.5 Összetett és inverz függvény (emelt szint) – egyedi SVG ábrák. */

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
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const DARK_EMERALD = '#065f46';
const DARK_ROSE = '#9f1239';
const DARK_AMBER = '#92400e';

/** Nyílhegy (x1, y1) -> (x2, y2) szakaszhoz, a hegy (x2, y2)-nél áll. */
function arrowLine(x1: number, y1: number, x2: number, y2: number, color: string, strokeWidth = 1.8) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const hx = x2 - ux * 7;
  const hy = y2 - uy * 7;
  const px = -uy * 4;
  const py = ux * 4;
  return (
    <g>
      <line x1={x1} y1={y1} x2={hx} y2={hy} stroke={color} strokeWidth={strokeWidth} />
      <polygon points={`${x2},${y2} ${hx + px},${hy + py} ${hx - px},${hy - py}`} fill={color} />
    </g>
  );
}

/** Magyar derékszög-jelölés (negyedkörív + benne pont) a 45°-os y = x tengely és merőlegese metszéspontjánál. */
function diagonalRightAngle(fx: number, fy: number, r = 13, color = SLATE) {
  const s = r * Math.SQRT1_2;
  const ax = fx + s;
  const ay = fy - s;
  const bx = fx + s;
  const by = fy + s;
  return (
    <g>
      <path
        d={`M ${ax.toFixed(1)} ${ay.toFixed(1)} A ${r} ${r} 0 0 1 ${bx.toFixed(1)} ${by.toFixed(1)}`}
        fill="none"
        stroke={color}
        strokeWidth={1.3}
      />
      <circle cx={fx + r * 0.56} cy={fy} r={2.2} fill={color} />
    </g>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. Függvénykompozíció géplánca: x -> g(x) -> f(g(x))
// ─────────────────────────────────────────────────────────────

export function CompositionChainFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 205"
      role="img"
      aria-label="Függvénykompozíció géplánca: x-ből először g képezi g(x)-et, majd f képezi f(g(x))-et"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={189} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Felső sáv: általános séma */}
      <text x={270} y={30} textAnchor="middle" fontSize={13} fontWeight={700} fill={SLATE}>
        Az (f ∘ g)(x) = f(g(x)) összetett függvény működése: jobbról balra!
      </text>

      {/* Bemenet x */}
      <circle cx={48} cy={82} r={22} fill={LILAC} stroke={PURPLE} strokeWidth={1.8} />
      <text x={48} y={87} textAnchor="middle" fontSize={14} fontWeight={700} fill={DARK_PURPLE}>
        x
      </text>

      {arrowLine(72, 82, 114, 82, PURPLE, 2)}

      {/* Belső gép: g */}
      <rect x={116} y={56} width={96} height={52} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <text x={164} y={78} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_INDIGO}>
        g (belső)
      </text>
      <text x={164} y={97} textAnchor="middle" fontSize={11.5} fill={INDIGO}>
        1. lépés
      </text>

      {arrowLine(214, 82, 248, 82, INDIGO, 2)}

      {/* Köztes érték g(x) */}
      <rect x={250} y={64} width={56} height={36} rx={18} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.6} />
      <text x={278} y={87} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_AMBER}>
        g(x)
      </text>

      {arrowLine(308, 82, 342, 82, AMBER, 2)}

      {/* Külső gép: f */}
      <rect x={344} y={56} width={96} height={52} rx={10} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      <text x={392} y={78} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_EMERALD}>
        f (külső)
      </text>
      <text x={392} y={97} textAnchor="middle" fontSize={11.5} fill={EMERALD}>
        2. lépés
      </text>

      {arrowLine(442, 82, 472, 82, EMERALD, 2)}

      {/* Kimenet f(g(x)) */}
      <rect x={474} y={62} width={50} height={40} rx={10} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.8} />
      <text x={499} y={86} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        f(g(x))
      </text>

      {/* Alsó nagy ív: f ∘ g */}
      <path d="M 48 110 C 120 154, 420 154, 494 108" fill="none" stroke={PURPLE} strokeWidth={1.8} strokeDasharray="5 4" />
      <polygon points="498,105 489,106 494,114" fill={PURPLE} />
      <rect x={218} y={131} width={104} height={24} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={270} y={147} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        f ∘ g kompozíció
      </text>

      {/* Konkrét számpélda alul */}
      <text x={270} y={182} textAnchor="middle" fontSize={12} fill={SLATE}>
        Példa: g(x) = x + 1, f(u) = u² esetén: 3 → g(3) = 4 → f(4) = 16, azaz (f ∘ g)(3) = 16
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Nem kommutatív: (f ∘ g)(x) ≠ (g ∘ f)(x)
// ─────────────────────────────────────────────────────────────

export function NonCommutativeFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Közös skála mindkét panelhez: x in [-4, 3], y in [-1, 10]
  const mapX1 = (x: number) => 152 + x * 24;
  const mapX2 = (x: number) => 416 + x * 24;
  const mapY = (y: number) => 192 - y * 13;

  // (f ∘ g)(x) = (x + 2)²
  const pts1: string[] = [];
  for (let x = -4.6; x <= 1.2; x += 0.1) {
    const y = (x + 2) * (x + 2);
    if (y <= 10.2) pts1.push(`${mapX1(x).toFixed(1)},${mapY(y).toFixed(1)}`);
  }

  // (g ∘ f)(x) = x² + 2
  const pts2: string[] = [];
  for (let x = -2.85; x <= 2.85; x += 0.1) {
    const y = x * x + 2;
    if (y <= 10.2) pts2.push(`${mapX2(x).toFixed(1)},${mapY(y).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 540 232"
      role="img"
      aria-label="A függvénykompozíció nem kommutatív: (x + 2)² és x² + 2 grafikonjának összehasonlítása"
      style={{ maxWidth }}
    >
      {/* Bal panel: (f ∘ g)(x) = (x + 2)² */}
      <rect x={8} y={8} width={254} height={216} rx={12} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.5} />
      <rect x={20} y={16} width={230} height={26} rx={6} fill={LILAC} />
      <text x={135} y={33} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        (f ∘ g)(x) = f(g(x)) = (x + 2)²
      </text>

      {/* Tengelyek bal */}
      {arrowLine(24, mapY(0), 246, mapY(0), SLATE, 1.3)}
      {arrowLine(mapX1(0), 208, mapX1(0), 50, SLATE, 1.3)}
      <text x={242} y={mapY(0) + 14} fontSize={11} fill={SLATE}>
        x
      </text>
      <text x={mapX1(0) + 7} y={56} fontSize={11} fill={SLATE}>
        y
      </text>

      {/* Görbe 1 */}
      <polyline points={pts1.join(' ')} fill="none" stroke={PURPLE} strokeWidth={2.5} />
      {/* Csúcspont (-2; 0) */}
      <circle cx={mapX1(-2)} cy={mapY(0)} r={3.5} fill={PURPLE} />
      <text x={mapX1(-2)} y={mapY(0) + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        (−2; 0)
      </text>
      {/* Kiemelt pont x = 1 -> y = 9 */}
      <line x1={mapX1(1)} y1={mapY(0)} x2={mapX1(1)} y2={mapY(9)} stroke={ROSE} strokeWidth={1.3} strokeDasharray="3 3" />
      <line x1={mapX1(0)} y1={mapY(9)} x2={mapX1(1)} y2={mapY(9)} stroke={ROSE} strokeWidth={1.3} strokeDasharray="3 3" />
      <circle cx={mapX1(1)} cy={mapY(9)} r={4} fill={ROSE} />
      <text x={mapX1(1) + 7} y={mapY(9) + 4} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        (1; 9)
      </text>

      {/* Középen ≠ jel */}
      <circle cx={270} cy={120} r={14} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.6} />
      <text x={270} y={125} textAnchor="middle" fontSize={16} fontWeight={800} fill={DARK_ROSE}>
        ≠
      </text>

      {/* Jobb panel: (g ∘ f)(x) = x² + 2 */}
      <rect x={278} y={8} width={254} height={216} rx={12} fill="#f8fafc" stroke={EMERALD} strokeWidth={1.5} />
      <rect x={290} y={16} width={230} height={26} rx={6} fill={EMERALD_BG} />
      <text x={405} y={33} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        (g ∘ f)(x) = g(f(x)) = x² + 2
      </text>

      {/* Tengelyek jobb */}
      {arrowLine(294, mapY(0), 516, mapY(0), SLATE, 1.3)}
      {arrowLine(mapX2(0), 208, mapX2(0), 50, SLATE, 1.3)}
      <text x={512} y={mapY(0) + 14} fontSize={11} fill={SLATE}>
        x
      </text>
      <text x={mapX2(0) + 7} y={56} fontSize={11} fill={SLATE}>
        y
      </text>

      {/* Görbe 2 */}
      <polyline points={pts2.join(' ')} fill="none" stroke={EMERALD} strokeWidth={2.5} />
      {/* Csúcspont (0; 2) */}
      <circle cx={mapX2(0)} cy={mapY(2)} r={3.5} fill={EMERALD} />
      <text x={mapX2(0) - 8} y={mapY(2) + 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={DARK_EMERALD}>
        (0; 2)
      </text>
      {/* Kiemelt pont x = 1 -> y = 3 */}
      <line x1={mapX2(1)} y1={mapY(0)} x2={mapX2(1)} y2={mapY(3)} stroke={ROSE} strokeWidth={1.3} strokeDasharray="3 3" />
      <line x1={mapX2(0)} y1={mapY(3)} x2={mapX2(1)} y2={mapY(3)} stroke={ROSE} strokeWidth={1.3} strokeDasharray="3 3" />
      <circle cx={mapX2(1)} cy={mapY(3)} r={4} fill={ROSE} />
      <text x={mapX2(1) + 7} y={mapY(3) + 4} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        (1; 3)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Összetett függvény értelmezési tartománya (belső ∩ külső)
// ─────────────────────────────────────────────────────────────

export function CompositionDomainFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Példa: f(u) = 1 / (u − 2), g(x) = √(x + 1) -> (f ∘ g)(x) = 1 / (√(x + 1) − 2)
  // Belső kikötés: x ≥ −1; Külső kikötés: √(x + 1) ≠ 2 ⇔ x ≠ 3
  // Skála: x in [-3, 6] -> px in [170, 505]
  const sx = (x: number) => 170 + ((x + 3) / 9) * 335;

  return (
    <svg
      viewBox="0 0 540 218"
      role="img"
      aria-label="Összetett függvény értelmezési tartománya: a belső és külső kikötés metszete számegyenesen"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={202} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />
      <text x={270} y={30} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={SLATE}>
        Példa: f(u) = 1/(u − 2) és g(x) = √(x + 1) kompozíciójának tartománya
      </text>

      {/* 1. sor: Belső kikötés */}
      <text x={22} y={70} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        1. Belső (g):
      </text>
      <text x={22} y={86} fontSize={11} fill={INDIGO}>
        x + 1 ≥ 0 ⇔ x ≥ −1
      </text>
      {arrowLine(160, 74, 514, 74, MUTED, 1.3)}
      <line x1={sx(-1)} y1={74} x2={508} y2={74} stroke={INDIGO} strokeWidth={4} />
      <circle cx={sx(-1)} cy={74} r={4.5} fill={INDIGO} />
      <text x={sx(-1)} y={94} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_INDIGO}>
        −1
      </text>

      {/* 2. sor: Külső kikötés */}
      <text x={22} y={122} fontSize={12} fontWeight={700} fill={DARK_AMBER}>
        2. Külső (f):
      </text>
      <text x={22} y={138} fontSize={11} fill={AMBER}>
        √(x + 1) ≠ 2 ⇔ x ≠ 3
      </text>
      {arrowLine(160, 126, 514, 126, MUTED, 1.3)}
      <line x1={164} y1={126} x2={sx(3) - 5} y2={126} stroke={AMBER} strokeWidth={4} />
      <line x1={sx(3) + 5} y1={126} x2={508} y2={126} stroke={AMBER} strokeWidth={4} />
      <circle cx={sx(3)} cy={126} r={4.5} fill="#ffffff" stroke={ROSE} strokeWidth={2.2} />
      <text x={sx(3)} y={146} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        3 (kizárva)
      </text>

      {/* Függőleges segédvonalak */}
      <line x1={sx(-1)} y1={78} x2={sx(-1)} y2={176} stroke={INDIGO} strokeWidth={1.1} strokeDasharray="3 3" />
      <line x1={sx(3)} y1={131} x2={sx(3)} y2={176} stroke={ROSE} strokeWidth={1.1} strokeDasharray="3 3" />

      {/* 3. sor: Metszet */}
      <text x={22} y={175} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        Metszet:
      </text>
      <text x={22} y={191} fontSize={11} fill={EMERALD}>
        [−1; 3) ∪ (3; +∞)
      </text>
      {arrowLine(160, 179, 514, 179, SLATE, 1.4)}
      <line x1={sx(-1)} y1={179} x2={sx(3) - 5} y2={179} stroke={EMERALD} strokeWidth={5} />
      <line x1={sx(3) + 5} y1={179} x2={508} y2={179} stroke={EMERALD} strokeWidth={5} />
      <circle cx={sx(-1)} cy={179} r={4.8} fill={EMERALD} />
      <circle cx={sx(3)} cy={179} r={4.8} fill="#ffffff" stroke={ROSE} strokeWidth={2.2} />
      <text x={sx(-1)} y={199} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        −1
      </text>
      <text x={sx(3)} y={199} textAnchor="middle" fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        3
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Vízszintes egyenes próba: x³ (invertálható) vs x² (nem)
// ─────────────────────────────────────────────────────────────

export function HorizontalLineTestFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Bal panel: f(x) = x³ (középpont 135, 132)
  const bx = (x: number) => 135 + x * 42;
  const by = (y: number) => 132 - y * 22;
  const cubePts: string[] = [];
  for (let x = -1.55; x <= 1.55; x += 0.06) {
    cubePts.push(`${bx(x).toFixed(1)},${by(x * x * x).toFixed(1)}`);
  }

  // Jobb panel: g(x) = x² (középpont 405, 180)
  const rx = (x: number) => 405 + x * 42;
  const ry = (y: number) => 180 - y * 26;
  const sqPts: string[] = [];
  for (let x = -2.1; x <= 2.1; x += 0.06) {
    sqPts.push(`${rx(x).toFixed(1)},${ry(x * x).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 540 226"
      role="img"
      aria-label="Vízszintes egyenes próba: az x³ függvény kölcsönösen egyértelmű, az x² függvény a teljes valós halmazon nem"
      style={{ maxWidth }}
    >
      {/* Bal panel: x³ */}
      <rect x={8} y={8} width={254} height={210} rx={12} fill="#f8fafc" stroke={EMERALD} strokeWidth={1.6} />
      <rect x={20} y={16} width={230} height={26} rx={6} fill={EMERALD_BG} />
      <text x={135} y={33} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        ✓ f(x) = x³ — kölcsönösen egyértelmű
      </text>

      {arrowLine(26, by(0), 246, by(0), SLATE, 1.3)}
      {arrowLine(bx(0), 208, bx(0), 50, SLATE, 1.3)}
      <polyline points={cubePts.join(' ')} fill="none" stroke={EMERALD} strokeWidth={2.5} />

      {/* Vízszintes próbavonal y = 1.5 */}
      <line x1={30} y1={by(1.5)} x2={240} y2={by(1.5)} stroke={INDIGO} strokeWidth={1.5} strokeDasharray="5 3" />
      <text x={34} y={by(1.5) - 5} fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        y = c
      </text>
      <circle cx={bx(Math.cbrt(1.5))} cy={by(1.5)} r={4.5} fill={EMERALD} stroke="#ffffff" strokeWidth={1.5} />
      <text x={135} y={208} textAnchor="middle" fontSize={11} fill={DARK_EMERALD}>
        Minden vízszintes egyenes 1 pontban metszi
      </text>

      {/* Jobb panel: x² */}
      <rect x={278} y={8} width={254} height={210} rx={12} fill="#f8fafc" stroke={ROSE} strokeWidth={1.6} />
      <rect x={290} y={16} width={230} height={26} rx={6} fill={ROSE_BG} />
      <text x={405} y={33} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        ✗ g(x) = x² (ℝ-en) — NEM invertálható
      </text>

      {arrowLine(296, ry(0), 516, ry(0), SLATE, 1.3)}
      {arrowLine(rx(0), 204, rx(0), 50, SLATE, 1.3)}
      <polyline points={sqPts.join(' ')} fill="none" stroke={ROSE} strokeWidth={2.5} />

      {/* Vízszintes próbavonal y = 2 */}
      <line x1={300} y1={ry(2)} x2={510} y2={ry(2)} stroke={INDIGO} strokeWidth={1.5} strokeDasharray="5 3" />
      <text x={304} y={ry(2) - 5} fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
        y = 2
      </text>
      <circle cx={rx(-Math.SQRT2)} cy={ry(2)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
      <circle cx={rx(Math.SQRT2)} cy={ry(2)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
      <text x={405} y={208} textAnchor="middle" fontSize={11} fill={DARK_ROSE}>
        2 metszéspont: g(−√2) = g(√2) = 2
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. x² szűkítése [0; +∞)-re -> √x inverz
// ─────────────────────────────────────────────────────────────

export function DomainRestrictionFigure({ maxWidth = 520 }: { maxWidth?: number }) {
  // Egyenlő skála: 1 egység = 34 px, origó (130, 195)
  const ox = 130;
  const oy = 195;
  const u = 34;
  const px = (x: number) => ox + x * u;
  const py = (y: number) => oy - y * u;

  // Bal (elhagyott) ág: x in [-2.2, 0]
  const leftBranch: string[] = [];
  for (let x = -2.2; x <= 0.01; x += 0.08) {
    leftBranch.push(`${px(x).toFixed(1)},${py(x * x).toFixed(1)}`);
  }
  // Jobb (megtartott) ág: x in [0, 2.25]
  const rightBranch: string[] = [];
  for (let x = 0; x <= 2.25; x += 0.06) {
    rightBranch.push(`${px(x).toFixed(1)},${py(x * x).toFixed(1)}`);
  }
  // Inverz √x: x in [0, 5]
  const sqrtBranch: string[] = [];
  for (let x = 0; x <= 5.05; x += 0.08) {
    sqrtBranch.push(`${px(x).toFixed(1)},${py(Math.sqrt(x)).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 520 236"
      role="img"
      aria-label="Az x² függvény szűkítése a nemnegatív számokra és a √x inverz függvény tükrözéssel az y = x egyenesre"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={504} height={220} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Rács */}
      {[-2, -1, 1, 2, 3, 4, 5].map((i) => (
        <line key={`gx-${i}`} x1={px(i)} y1={24} x2={px(i)} y2={212} stroke={GRID} strokeWidth={0.9} />
      ))}
      {[1, 2, 3, 4, 5].map((i) => (
        <line key={`gy-${i}`} x1={40} y1={py(i)} x2={326} y2={py(i)} stroke={GRID} strokeWidth={0.9} />
      ))}

      {/* Tengelyek */}
      {arrowLine(36, oy, 330, oy, SLATE, 1.5)}
      {arrowLine(ox, 214, ox, 20, SLATE, 1.5)}
      <text x={324} y={oy + 15} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 8} y={28} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* y = x tengely */}
      <line x1={px(-0.6)} y1={py(-0.6)} x2={px(4.9)} y2={py(4.9)} stroke={MUTED} strokeWidth={1.5} strokeDasharray="6 4" />
      <text x={px(4.65)} y={py(4.85)} fontSize={11.5} fontWeight={700} fill={MUTED}>
        y = x
      </text>

      {/* Elhagyott bal ág */}
      <polyline points={leftBranch.join(' ')} fill="none" stroke={ROSE} strokeWidth={2} strokeDasharray="5 4" opacity={0.65} />
      <text x={px(-2.25)} y={py(3.7)} fontSize={10.5} fill={ROSE}>
        elhagyva (x &lt; 0)
      </text>

      {/* Megtartott jobb ág f(x) = x² */}
      <polyline points={rightBranch.join(' ')} fill="none" stroke={PURPLE} strokeWidth={2.8} />
      <text x={px(2.15)} y={py(4.7)} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        f(x) = x² (x ≥ 0)
      </text>

      {/* Inverz f⁻¹(x) = √x */}
      <polyline points={sqrtBranch.join(' ')} fill="none" stroke={EMERALD} strokeWidth={2.8} />
      <text x={px(4.1)} y={py(1.45)} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        f⁻¹(x) = √x
      </text>

      {/* Tükörpár (2; 4) és (4; 2), felezőpont (3; 3) + magyar derékszög */}
      <line x1={px(2)} y1={py(4)} x2={px(4)} y2={py(2)} stroke={AMBER} strokeWidth={1.5} strokeDasharray="4 3" />
      {diagonalRightAngle(px(3), py(3), 11, AMBER)}
      <circle cx={px(2)} cy={py(4)} r={4.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.4} />
      <circle cx={px(4)} cy={py(2)} r={4.2} fill={EMERALD} stroke="#ffffff" strokeWidth={1.4} />
      <text x={px(2) - 8} y={py(4) + 3} textAnchor="end" fontSize={11} fontWeight={700} fill={DARK_PURPLE}>
        (2; 4)
      </text>
      <text x={px(4) + 8} y={py(2) + 4} fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        (4; 2)
      </text>

      {/* Jobb oldali magyarázó doboz */}
      <rect x={344} y={32} width={154} height={172} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <text x={421} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        Szűkítés lényege
      </text>
      <text x={356} y={78} fontSize={11} fill={DARK_PURPLE} fontWeight={700}>
        f(x) = x² szűkítve:
      </text>
      <text x={356} y={95} fontSize={11} fill={SLATE}>
        D = [0; +∞)
      </text>
      <text x={356} y={111} fontSize={11} fill={SLATE}>
        R = [0; +∞)
      </text>
      <line x1={356} y1={124} x2={486} y2={124} stroke={GRID} strokeWidth={1} />
      <text x={356} y={143} fontSize={11} fill={DARK_EMERALD} fontWeight={700}>
        Inverze: f⁻¹(x) = √x
      </text>
      <text x={356} y={160} fontSize={11} fill={SLATE}>
        D = [0; +∞)
      </text>
      <text x={356} y={176} fontSize={11} fill={SLATE}>
        R = [0; +∞)
      </text>
      <text x={356} y={194} fontSize={10.5} fill={MUTED}>
        Fixpontok: (0; 0), (1; 1)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Tükrözés az y = x egyenesre: (a; b) ↔ (b; a) magyar derékszöggel
// ─────────────────────────────────────────────────────────────

export function ReflectionAxisFigure({ maxWidth = 500 }: { maxWidth?: number }) {
  // Egyenlő skála: 1 egység = 38 px, origó (78, 212)
  const ox = 78;
  const oy = 212;
  const u = 38;
  const px = (x: number) => ox + x * u;
  const py = (y: number) => oy - y * u;

  return (
    <svg
      viewBox="0 0 500 246"
      role="img"
      aria-label="Tükrözés az y = x egyenesre: az (1; 4) pont tükörképe a (4; 1) pont, a két pontot összekötő szakasz merőleges az y = x egyenesre"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={484} height={230} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Rács */}
      {[1, 2, 3, 4, 5].map((i) => (
        <g key={`rg-${i}`}>
          <line x1={px(i)} y1={22} x2={px(i)} y2={224} stroke={GRID} strokeWidth={0.9} />
          <line x1={52} y1={py(i)} x2={292} y2={py(i)} stroke={GRID} strokeWidth={0.9} />
          <text x={px(i)} y={oy + 15} textAnchor="middle" fontSize={10.5} fill={MUTED}>
            {i}
          </text>
          <text x={ox - 10} y={py(i) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
            {i}
          </text>
        </g>
      ))}

      {/* Tengelyek */}
      {arrowLine(48, oy, 298, oy, SLATE, 1.5)}
      {arrowLine(ox, 228, ox, 18, SLATE, 1.5)}
      <text x={294} y={oy + 15} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 8} y={26} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* y = x tükörtengely */}
      <line x1={px(-0.4)} y1={py(-0.4)} x2={px(5.1)} y2={py(5.1)} stroke={INDIGO} strokeWidth={2} strokeDasharray="6 4" />
      <text x={px(4.8)} y={py(5.05)} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        y = x
      </text>

      {/* Összekötő merőleges szakasz P(1; 4) és P'(4; 1) között */}
      <line x1={px(1)} y1={py(4)} x2={px(4)} y2={py(1)} stroke={ROSE} strokeWidth={1.8} strokeDasharray="4 3" />

      {/* Felezőpont F(2.5; 2.5) és magyar derékszög-jelölés */}
      {diagonalRightAngle(px(2.5), py(2.5), 14, ROSE)}
      <circle cx={px(2.5)} cy={py(2.5)} r={3} fill={INDIGO} />

      {/* Egyenlő távolság jelölése (d és d) */}
      <text x={px(1.6)} y={py(3.1)} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        d
      </text>
      <text x={px(3.15)} y={py(1.6)} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        d
      </text>

      {/* P(1; 4) és P'(4; 1) pontok */}
      <circle cx={px(1)} cy={py(4)} r={5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.6} />
      <text x={px(1) + 9} y={py(4) - 6} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        P(a; b) = (1; 4)
      </text>

      <circle cx={px(4)} cy={py(1)} r={5} fill={EMERALD} stroke="#ffffff" strokeWidth={1.6} />
      <text x={px(4) - 2} y={py(1) + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        P′(b; a) = (4; 1)
      </text>

      {/* Fixpont Q(3.5; 3.5) az y = x egyenesen */}
      <circle cx={px(3.5)} cy={py(3.5)} r={4.5} fill={AMBER} stroke="#ffffff" strokeWidth={1.5} />
      <text x={px(3.5) + 9} y={py(3.5) + 4} fontSize={11} fontWeight={700} fill={DARK_AMBER}>
        Fixpont: f(c) = c
      </text>

      {/* Jobb oldali összefoglaló kártya */}
      <rect x={312} y={32} width={168} height={180} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <text x={396} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        Tükrözés az y = x-re
      </text>
      <text x={324} y={80} fontSize={11} fill={SLATE}>
        • (a; b) ∈ f grafikonja
      </text>
      <text x={332} y={97} fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        ⇔ (b; a) ∈ f⁻¹ grafikonja
      </text>
      <text x={324} y={122} fontSize={11} fill={SLATE}>
        • PP′ ⊥ (y = x) és a felező-
      </text>
      <text x={332} y={138} fontSize={11} fill={SLATE}>
        pont az y = x egyenesen van
      </text>
      <text x={324} y={163} fontSize={11} fill={SLATE}>
        • Az y = x egyenes pontjai
      </text>
      <text x={332} y={179} fontSize={11} fill={DARK_AMBER} fontWeight={700}>
        helyben maradnak (fixpont)
      </text>
      <text x={324} y={200} fontSize={10.5} fill={MUTED}>
        (45°-os első síknegyed felező)
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. D_{f⁻¹} = R_f és R_{f⁻¹} = D_f csere-séma
// ─────────────────────────────────────────────────────────────

export function DomainRangeSwapFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg
      viewBox="0 0 540 212"
      role="img"
      aria-label="Az inverz függvény értelmezési tartománya az eredeti értékkészlete, értékkészlete pedig az eredeti értelmezési tartománya"
      style={{ maxWidth }}
    >
      <rect x={8} y={8} width={524} height={196} rx={12} fill="#f8fafc" stroke={GRID} strokeWidth={1.5} />

      {/* Bal halmaz: D_f = R_{f⁻¹} */}
      <ellipse cx={128} cy={110} rx={72} ry={66} fill={LILAC} stroke={PURPLE} strokeWidth={2} />
      <text x={128} y={34} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        D(f) = R(f⁻¹)
      </text>
      <circle cx={128} cy={110} r={20} fill="#ffffff" stroke={PURPLE} strokeWidth={1.8} />
      <text x={128} y={115} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_PURPLE}>
        x
      </text>
      <text x={128} y={154} textAnchor="middle" fontSize={11} fill={PURPLE}>
        f bemenete / f⁻¹ kimenete
      </text>

      {/* Jobb halmaz: R_f = D_{f⁻¹} */}
      <ellipse cx={412} cy={110} rx={72} ry={66} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={2} />
      <text x={412} y={34} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        R(f) = D(f⁻¹)
      </text>
      <circle cx={412} cy={110} r={20} fill="#ffffff" stroke={EMERALD} strokeWidth={1.8} />
      <text x={412} y={115} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_EMERALD}>
        y
      </text>
      <text x={412} y={154} textAnchor="middle" fontSize={11} fill={EMERALD}>
        f kimenete / f⁻¹ bemenete
      </text>

      {/* Felső nyíl: f */}
      <path d="M 152 94 C 220 48, 320 48, 386 92" fill="none" stroke={PURPLE} strokeWidth={2.4} />
      <polygon points="391,95 381,95 386,87" fill={PURPLE} />
      <rect x={225} y={47} width={90} height={24} rx={12} fill={LILAC} stroke={PURPLE} strokeWidth={1.4} />
      <text x={270} y={63} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        f : x ↦ y
      </text>

      {/* Alsó nyíl: f⁻¹ */}
      <path d="M 388 126 C 320 172, 220 172, 154 128" fill="none" stroke={EMERALD} strokeWidth={2.4} />
      <polygon points="149,125 159,125 154,133" fill={EMERALD} />
      <rect x={218} y={149} width={104} height={24} rx={12} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.4} />
      <text x={270} y={165} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        f⁻¹ : y ↦ x
      </text>

      {/* Középen a két azonosság */}
      <text x={270} y={104} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        f⁻¹(f(x)) = x
      </text>
      <text x={270} y={122} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        f(f⁻¹(y)) = y
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Klasszikus inverz párok: aˣ ↔ logₐ x, lineáris, törtlineáris
// ─────────────────────────────────────────────────────────────

export function ClassicInversePairsFigure({ maxWidth = 560 }: { maxWidth?: number }) {
  // 1. panel: 2^x és log_2(x), origó (84, 134), skála u = 20
  const p1x = (x: number) => 84 + x * 20;
  const p1y = (y: number) => 134 - y * 20;
  const expPts: string[] = [];
  const logPts: string[] = [];
  for (let t = -2.4; t <= 2.15; t += 0.08) {
    expPts.push(`${p1x(t).toFixed(1)},${p1y(Math.pow(2, t)).toFixed(1)}`);
    logPts.push(`${p1x(Math.pow(2, t)).toFixed(1)},${p1y(t).toFixed(1)}`);
  }

  // 2. panel: f(x) = 2x - 2 és f^-1(x) = (x + 2)/2, origó (266, 134), skála u = 20
  const p2x = (x: number) => 266 + x * 20;
  const p2y = (y: number) => 134 - y * 20;

  // 3. panel: f(x) = (x + 1)/(x - 1) (önmaga inverze!), origó (458, 128), skála u = 18
  const p3x = (x: number) => 458 + x * 18;
  const p3y = (y: number) => 128 - y * 18;
  const ratL: string[] = [];
  const ratR: string[] = [];
  for (let x = -2.8; x <= 0.58; x += 0.06) {
    const y = (x + 1) / (x - 1);
    if (y >= -3.6 && y <= 4.2) ratL.push(`${p3x(x).toFixed(1)},${p3y(y).toFixed(1)}`);
  }
  for (let x = 1.42; x <= 4.4; x += 0.06) {
    const y = (x + 1) / (x - 1);
    if (y >= -3.6 && y <= 4.2) ratR.push(`${p3x(x).toFixed(1)},${p3y(y).toFixed(1)}`);
  }

  return (
    <svg
      viewBox="0 0 560 218"
      role="img"
      aria-label="Klasszikus inverz függvénypárok: exponenciális és logaritmus, lineáris pár, valamint önmaga inverze törtlineáris függvény"
      style={{ maxWidth }}
    >
      {/* 1. Panel: Exponenciális és logaritmus */}
      <rect x={6} y={8} width={176} height={202} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={94} y={27} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        2ˣ ↔ log₂ x
      </text>
      {arrowLine(20, p1y(0), 172, p1y(0), SLATE, 1.1)}
      {arrowLine(p1x(0), 192, p1x(0), 40, SLATE, 1.1)}
      <line x1={p1x(-2.4)} y1={p1y(-2.4)} x2={p1x(3.8)} y2={p1y(3.8)} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 3" />
      <polyline points={expPts.join(' ')} fill="none" stroke={PURPLE} strokeWidth={2.2} />
      <polyline points={logPts.join(' ')} fill="none" stroke={EMERALD} strokeWidth={2.2} />
      <circle cx={p1x(0)} cy={p1y(1)} r={3} fill={PURPLE} />
      <circle cx={p1x(1)} cy={p1y(0)} r={3} fill={EMERALD} />
      <text x={94} y={202} textAnchor="middle" fontSize={10} fill={MUTED}>
        (0; 1) ↔ (1; 0), aszimptoták cseréje
      </text>

      {/* 2. Panel: Lineáris */}
      <rect x={192} y={8} width={176} height={202} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={280} y={27} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        2x − 2 ↔ (x + 2)/2
      </text>
      {arrowLine(206, p2y(0), 358, p2y(0), SLATE, 1.1)}
      {arrowLine(p2x(0), 192, p2x(0), 40, SLATE, 1.1)}
      <line x1={p2x(-2.2)} y1={p2y(-2.2)} x2={p2x(3.8)} y2={p2y(3.8)} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={p2x(-0.4)} y1={p2y(-2.8)} x2={p2x(3.1)} y2={p2y(4.2)} stroke={PURPLE} strokeWidth={2.2} />
      <line x1={p2x(-2.8)} y1={p2y(-0.4)} x2={p2x(4.2)} y2={p2y(3.1)} stroke={EMERALD} strokeWidth={2.2} />
      <circle cx={p2x(2)} cy={p2y(2)} r={3.5} fill={AMBER} />
      <text x={p2x(2) + 6} y={p2y(2) - 5} fontSize={10} fontWeight={700} fill={DARK_AMBER}>
        (2; 2)
      </text>
      <text x={280} y={202} textAnchor="middle" fontSize={10} fill={MUTED}>
        m ↔ 1/m, fixpont az y = x-en
      </text>

      {/* 3. Panel: Törtlineáris */}
      <rect x={378} y={8} width={176} height={202} rx={10} fill="#f8fafc" stroke={GRID} strokeWidth={1.4} />
      <text x={466} y={27} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        (x + 1)/(x − 1) (involúció)
      </text>
      {arrowLine(392, p3y(0), 544, p3y(0), SLATE, 1.1)}
      {arrowLine(p3x(0), 192, p3x(0), 40, SLATE, 1.1)}
      {/* Aszimptoták x = 1 és y = 1 */}
      <line x1={p3x(1)} y1={42} x2={p3x(1)} y2={190} stroke={ROSE} strokeWidth={1.1} strokeDasharray="3 3" />
      <line x1={394} y1={p3y(1)} x2={542} y2={p3y(1)} stroke={ROSE} strokeWidth={1.1} strokeDasharray="3 3" />
      {/* y = x */}
      <line x1={p3x(-2.8)} y1={p3y(-2.8)} x2={p3x(4.2)} y2={p3y(4.2)} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 3" />
      <polyline points={ratL.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.2} />
      <polyline points={ratR.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.2} />
      <text x={466} y={202} textAnchor="middle" fontSize={10} fill={MUTED}>
        Szimmetrikus y = x-re: f⁻¹ = f
      </text>
    </svg>
  );
}
