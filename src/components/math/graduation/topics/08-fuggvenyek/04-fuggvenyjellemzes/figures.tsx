/** 8.4 Függvények jellemzése – egyedi SVG-ábrák (0 nyers ^ és _). */

const PURPLE = '#7c3aed';
const INDIGO = '#4f46e5';
const SLATE = '#334155';
const MUTED = '#64748b';
const ROSE = '#e11d48';
const ROSE_BG = '#ffe4e6';
const LILAC = '#ede9fe';
const INDIGO_BG = '#e0e7ff';
const GRID = '#e2e8f0';
const DARK_PURPLE = '#4c1d95';
const DARK_INDIGO = '#312e81';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';

/** Segédfüggvény sima görbe path generálásához. */
function buildCurvePath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  steps: number,
  toX: (x: number) => number,
  toY: (y: number) => number,
): string {
  const parts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = xMin + ((xMax - xMin) * i) / steps;
    const y = fn(x);
    const px = toX(x).toFixed(1);
    const py = toY(y).toFixed(1);
    parts.push(`${i === 0 ? 'M' : 'L'} ${px} ${py}`);
  }
  return parts.join(' ');
}

// ─────────────────────────────────────────────────────────────
// 1. Zérushelyek, y-tengelymetszet és előjelváltás
// ─────────────────────────────────────────────────────────────

export function ZerosAndSignFigure() {
  // f(x) = (1/3)(x + 2)(x - 1)(x - 3)
  // Zérushelyek: x = -2, 1, 3; y-tengelymetszet: (0; 2)
  const ox = 220;
  const oy = 148;
  const sx = 54;
  const sy = 26;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;
  const fn = (x: number) => ((x + 2) * (x - 1) * (x - 3)) / 3;
  const path = buildCurvePath(fn, -2.55, 3.65, 90, toX, toY);

  return (
    <svg
      viewBox="0 0 540 264"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Zérushelyek, y-tengelymetszet és előjelváltás grafikonon: x = −2, 1, 3 zérushelyek és (0; 2) y-tengelymetszet"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Zérushelyek, y-tengelymetszet és előjelváltás
      </text>

      {/* Előjelsávok az x-tengely mentén */}
      <rect x={toX(-2.8)} y={oy} width={toX(-2) - toX(-2.8)} height={22} fill={ROSE_BG} opacity={0.85} />
      <rect x={toX(-2)} y={oy - 22} width={toX(1) - toX(-2)} height={22} fill={TEAL_BG} opacity={0.8} />
      <rect x={toX(1)} y={oy} width={toX(3) - toX(1)} height={22} fill={ROSE_BG} opacity={0.85} />
      <rect x={toX(3)} y={oy - 22} width={toX(3.85) - toX(3)} height={22} fill={TEAL_BG} opacity={0.8} />

      {/* Rácsvonalak */}
      {[-3, -2, -1, 1, 2, 3, 4].map((xi) => (
        <line key={`gx-${xi}`} x1={toX(xi)} y1={38} x2={toX(xi)} y2={234} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 1, 2, 3, 4].map((yi) => (
        <line key={`gy-${yi}`} x1={54} y1={toY(yi)} x2={466} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={50} y1={oy} x2={472} y2={oy} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`478,${oy} 469,${oy - 4} 469,${oy + 4}`} fill={SLATE} />
      <text x={483} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={240} x2={ox} y2={38} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${ox},32 ${ox - 4},41 ${ox + 4},41`} fill={SLATE} />
      <text x={ox - 14} y={40} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skála */}
      {[-2, -1, 1, 2, 3].map((xi) => (
        <text key={`tx-${xi}`} x={toX(xi)} y={oy + 35} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[2, 4].map((yi) => (
        <text key={`ty-${yi}`} x={ox - 9} y={toY(yi) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
          {yi}
        </text>
      ))}
      <text x={ox - 9} y={toY(-2) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
        −2
      </text>

      {/* Görbe */}
      <path d={path} fill="none" stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />

      {/* Zérushelyek */}
      {[-2, 1, 3].map((zx) => (
        <g key={`z-${zx}`}>
          <circle cx={toX(zx)} cy={oy} r={5.2} fill={ROSE} stroke="#ffffff" strokeWidth={1.6} />
        </g>
      ))}
      <text x={toX(-2) - 4} y={oy - 28} textAnchor="end" fontSize={10.5} fontWeight={700} fill={ROSE}>
        zérushely: x = −2
      </text>
      <text x={toX(1) + 4} y={oy - 28} textAnchor="start" fontSize={10.5} fontWeight={700} fill={ROSE}>
        x = 1
      </text>
      <text x={toX(3) + 6} y={oy + 18} textAnchor="start" fontSize={10.5} fontWeight={700} fill={ROSE}>
        x = 3
      </text>

      {/* y-tengelymetszet */}
      <circle cx={ox} cy={toY(2)} r={5.2} fill={PURPLE} stroke="#ffffff" strokeWidth={1.6} />
      <text x={ox + 10} y={toY(2) - 6} fontSize={10.5} fontWeight={700} fill={DARK_PURPLE}>
        y-tengelymetszet: (0; 2)
      </text>

      {/* Előjel feliratok */}
      <text x={toX(-2.4)} y={oy + 15} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        f(x) &lt; 0
      </text>
      <text x={toX(-0.5)} y={oy - 7} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        f(x) &gt; 0
      </text>
      <text x={toX(2)} y={oy + 15} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        f(x) &lt; 0
      </text>
      <text x={toX(3.45)} y={oy - 7} textAnchor="middle" fontSize={11} fontWeight={700} fill={TEAL}>
        f(x) &gt; 0
      </text>

      {/* Alsó összefoglaló sáv */}
      <rect x={44} y={240} width={452} height={20} rx={6} fill={LILAC} />
      <text x={270} y={254} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={DARK_PURPLE}>
        Zérushely: f(x) = 0 megoldása (szám!) · y-tengelymetszet: (0; f(0)) pont
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Monotonitás intervallumai grafikonon (nyilakkal az x-tengelyen)
// ─────────────────────────────────────────────────────────────

export function MonotonicityIntervalsFigure() {
  const ox = 230;
  const oy = 148;
  const sx = 46;
  const sy = 26;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  return (
    <svg
      viewBox="0 0 540 274"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Monotonitás intervallumai: szigorúan növekvő a [−4; −1], konstans a [−1; 2] és szigorúan csökkenő a [2; 5] x-intervallumon"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Monotonitás: mindig x-intervallumon adjuk meg!
      </text>

      {/* Rács */}
      {[-4, -3, -2, -1, 1, 2, 3, 4, 5].map((xi) => (
        <line key={`mgx-${xi}`} x1={toX(xi)} y1={38} x2={toX(xi)} y2={206} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2, 3].map((yi) => (
        <line key={`mgy-${yi}`} x1={40} y1={toY(yi)} x2={472} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={38} y1={oy} x2={480} y2={oy} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`486,${oy} 477,${oy - 4} 477,${oy + 4}`} fill={SLATE} />
      <text x={492} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={206} x2={ox} y2={38} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${ox},32 ${ox - 4},41 ${ox + 4},41`} fill={SLATE} />
      <text x={ox - 14} y={40} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skála */}
      {[-4, -1, 2, 5].map((xi) => (
        <text key={`mtx-${xi}`} x={toX(xi)} y={oy + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
          {xi < 0 ? `−${Math.abs(xi)}` : xi}
        </text>
      ))}
      {[3].map((yi) => (
        <text key={`mty-${yi}`} x={ox - 9} y={toY(yi) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
          {yi}
        </text>
      ))}
      <text x={ox - 9} y={toY(-2) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
        −2
      </text>

      {/* Szaggatott töréspont-vetületek */}
      {[-4, -1, 2, 5].map((xi) => (
        <line
          key={`mv-${xi}`}
          x1={toX(xi)}
          y1={xi === -4 ? toY(-2) : xi === 5 ? toY(-1.5) : toY(3)}
          x2={toX(xi)}
          y2={224}
          stroke={MUTED}
          strokeWidth={1.1}
          strokeDasharray="3,3"
        />
      ))}

      {/* Három szakasz különböző színnel */}
      <line x1={toX(-4)} y1={toY(-2)} x2={toX(-1)} y2={toY(3)} stroke={TEAL} strokeWidth={3} strokeLinecap="round" />
      <line x1={toX(-1)} y1={toY(3)} x2={toX(2)} y2={toY(3)} stroke={AMBER} strokeWidth={3} strokeLinecap="round" />
      <line x1={toX(2)} y1={toY(3)} x2={toX(5)} y2={toY(-1.5)} stroke={ROSE} strokeWidth={3} strokeLinecap="round" />

      {/* Végpontok és töréspontok */}
      {[
        { x: -4, y: -2, c: TEAL },
        { x: -1, y: 3, c: INDIGO },
        { x: 2, y: 3, c: INDIGO },
        { x: 5, y: -1.5, c: ROSE },
      ].map((p, i) => (
        <circle key={i} cx={toX(p.x)} cy={toY(p.y)} r={4.5} fill={p.c} stroke="#ffffff" strokeWidth={1.5} />
      ))}

      {/* Feliratok a szakaszok fölött */}
      <text x={toX(-2.8)} y={toY(1.3)} textAnchor="end" fontSize={11} fontWeight={700} fill={TEAL}>
        szig. növő ↗
      </text>
      <text x={toX(0.5)} y={toY(3) - 10} textAnchor="middle" fontSize={11} fontWeight={700} fill={AMBER}>
        konstans →
      </text>
      <text x={toX(3.7)} y={toY(1.3)} textAnchor="start" fontSize={11} fontWeight={700} fill={ROSE}>
        ↘ szig. csökkenő
      </text>

      {/* x-tengely alatti intervallum-nyilak */}
      {/* [-4; -1] */}
      <rect x={toX(-4)} y={214} width={toX(-1) - toX(-4)} height={26} rx={5} fill={TEAL_BG} stroke={TEAL} strokeWidth={1.2} />
      <text x={(toX(-4) + toX(-1)) / 2} y={231} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TEAL}>
        [−4; −1] ↗
      </text>

      {/* [-1; 2] */}
      <rect x={toX(-1)} y={214} width={toX(2) - toX(-1)} height={26} rx={5} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.2} />
      <text x={(toX(-1) + toX(2)) / 2} y={231} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={AMBER}>
        [−1; 2] →
      </text>

      {/* [2; 5] */}
      <rect x={toX(2)} y={214} width={toX(5) - toX(2)} height={26} rx={5} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.2} />
      <text x={(toX(2) + toX(5)) / 2} y={231} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ROSE}>
        [2; 5] ↘
      </text>

      <text x={270} y={261} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
        Balról jobbra haladva nézzük: nő, állandó vagy csökken az y-érték? Az intervallum mindig x-ből való!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Szélsőérték helye (x₀) vs értéke (f(x₀)) és globális vs lokális
// ─────────────────────────────────────────────────────────────

export function ExtremaPlaceVsValueFigure() {
  const ox = 196;
  const oy = 172;
  const sx = 52;
  const sy = 28;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  // Sima görbe pontos vezérlőpontokkal:
  // (-3; 1) -> (-1; 4) [globális max] -> (1.5; 0.5) [lokális min] -> (3.5; 2.5) [lokális max] -> (5; -1.5) [globális min]
  const d = [
    `M ${toX(-3)} ${toY(1)}`,
    `C ${toX(-2.2)} ${toY(2.8)}, ${toX(-1.7)} ${toY(4)}, ${toX(-1)} ${toY(4)}`,
    `C ${toX(-0.1)} ${toY(4)}, ${toX(0.6)} ${toY(0.5)}, ${toX(1.5)} ${toY(0.5)}`,
    `C ${toX(2.3)} ${toY(0.5)}, ${toX(2.8)} ${toY(2.5)}, ${toX(3.5)} ${toY(2.5)}`,
    `C ${toX(4.2)} ${toY(2.5)}, ${toX(4.6)} ${toY(0.2)}, ${toX(5)} ${toY(-1.5)}`,
  ].join(' ');

  return (
    <svg
      viewBox="0 0 540 272"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Szélsőérték helye és értéke, valamint globális és lokális minimum és maximum megkülönböztetése grafikonon"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Szélsőérték: helye (x₀) vs. értéke (f(x₀)) — globális és lokális
      </text>

      {/* Rács */}
      {[-3, -2, -1, 1, 2, 3, 4, 5].map((xi) => (
        <line key={`egx-${xi}`} x1={toX(xi)} y1={36} x2={toX(xi)} y2={232} stroke={GRID} strokeWidth={1} />
      ))}
      {[-2, -1, 1, 2, 3, 4].map((yi) => (
        <line key={`egy-${yi}`} x1={34} y1={toY(yi)} x2={474} y2={toY(yi)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={32} y1={oy} x2={480} y2={oy} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`486,${oy} 477,${oy - 4} 477,${oy + 4}`} fill={SLATE} />
      <text x={492} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={236} x2={ox} y2={38} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${ox},32 ${ox - 4},41 ${ox + 4},41`} fill={SLATE} />
      <text x={ox - 14} y={40} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Vetületek a globális maximumhoz (-1; 4) */}
      <line x1={toX(-1)} y1={toY(4)} x2={toX(-1)} y2={oy} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4,3" />
      <line x1={toX(-1)} y1={toY(4)} x2={ox} y2={toY(4)} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4,3" />

      {/* Vetületek a globális minimumhoz (5; -1.5) */}
      <line x1={toX(5)} y1={toY(-1.5)} x2={toX(5)} y2={oy} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4,3" />
      <line x1={toX(5)} y1={toY(-1.5)} x2={ox} y2={toY(-1.5)} stroke={ROSE} strokeWidth={1.4} strokeDasharray="4,3" />

      {/* Görbe */}
      <path d={d} fill="none" stroke={INDIGO} strokeWidth={2.8} strokeLinecap="round" />

      {/* Zárt végpont bal oldalon */}
      <circle cx={toX(-3)} cy={toY(1)} r={4.5} fill={INDIGO} stroke="#ffffff" strokeWidth={1.5} />

      {/* Globális maximum (-1; 4) */}
      <circle cx={toX(-1)} cy={toY(4)} r={5.5} fill={PURPLE} stroke="#ffffff" strokeWidth={1.6} />
      <rect x={toX(-2.85)} y={36} width={128} height={32} rx={6} fill={LILAC} stroke={PURPLE} strokeWidth={1.1} />
      <text x={toX(-2.85) + 64} y={50} textAnchor="middle" fontSize={10} fontWeight={700} fill={DARK_PURPLE}>
        Globális maximum
      </text>
      <text x={toX(-2.85) + 64} y={63} textAnchor="middle" fontSize={9.5} fill={DARK_PURPLE}>
        helye: x = −1 · értéke: 4
      </text>

      {/* Hely és érték címke a tengelyeken */}
      <text x={toX(-1)} y={oy + 15} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        −1 (hely)
      </text>
      <text x={ox + 8} y={toY(4) + 4} textAnchor="start" fontSize={10.5} fontWeight={700} fill={PURPLE}>
        4 (érték)
      </text>

      {/* Lokális minimum (1.5; 0.5) */}
      <circle cx={toX(1.5)} cy={toY(0.5)} r={5} fill={TEAL} stroke="#ffffff" strokeWidth={1.5} />
      <text x={toX(1.5)} y={toY(0.5) + 28} textAnchor="middle" fontSize={10} fontWeight={700} fill={TEAL}>
        Lokális min. (1,5; 0,5)
      </text>

      {/* Lokális maximum (3.5; 2.5) */}
      <circle cx={toX(3.5)} cy={toY(2.5)} r={5} fill={AMBER} stroke="#ffffff" strokeWidth={1.5} />
      <text x={toX(3.5)} y={toY(2.5) - 11} textAnchor="middle" fontSize={10} fontWeight={700} fill={AMBER}>
        Lokális max. (3,5; 2,5)
      </text>

      {/* Globális minimum (5; -1.5) */}
      <circle cx={toX(5)} cy={toY(-1.5)} r={5.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.6} />
      <rect x={toX(2.45)} y={214} width={132} height={32} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.1} />
      <text x={toX(2.45) + 66} y={228} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
        Globális minimum (végpont!)
      </text>
      <text x={toX(2.45) + 66} y={241} textAnchor="middle" fontSize={9.5} fill={ROSE}>
        helye: x = 5 · értéke: −1,5
      </text>

      <text x={270} y={263} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={MUTED}>
        Hely = x-koordináta · Érték = y-koordináta · Zárt végponton is lehet globális szélsőérték!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Teljes függvényjellemzés kártyája (6 alap + 4 emelt tulajdonság)
// ─────────────────────────────────────────────────────────────

export function CharacterizationChecklistFigure() {
  const kozepItems = [
    { n: '1', name: 'Értelmezési tartomány (D)', desc: 'Mely x-ekre értelmezett?' },
    { n: '2', name: 'Értékkészlet (R)', desc: 'Milyen y-értékeket vesz fel?' },
    { n: '3', name: 'Zérushely és y-metszet', desc: 'f(x) = 0 és (0; f(0))' },
    { n: '4', name: 'Előjelvizsgálat', desc: 'Hol f(x) > 0, hol f(x) < 0?' },
    { n: '5', name: 'Monotonitás', desc: 'Növő / csökkenő x-intervallumok' },
    { n: '6', name: 'Szélsőérték', desc: 'Min/max helye (x₀) és értéke (f(x₀))' },
  ];
  const emeltItems = [
    { n: '7', name: 'Paritás', desc: 'Páros: f(−x) = f(x) · Páratlan: f(−x) = −f(x)' },
    { n: '8', name: 'Periodicitás', desc: 'f(x + T) = f(x), legkisebb T > 0' },
    { n: '9', name: 'Korlátosság', desc: 'Van-e k alsó és/vagy K felső korlát?' },
    { n: '10', name: 'Konvexitás', desc: 'Alulról konvex (∪) vagy konkáv (∩)?' },
  ];

  return (
    <svg
      viewBox="0 0 540 286"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Teljes függvényjellemzés ellenőrzőlistája: 6 középszintű alap- és 4 emelt szintű tulajdonság"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        A teljes függvényjellemzés 10 szempontja
      </text>

      {/* Bal kártya: 6 középszintű */}
      <rect x={14} y={34} width={250} height={240} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <rect x={14} y={34} width={250} height={28} rx={10} fill={INDIGO} />
      <text x={139} y={53} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#ffffff">
        Középszint (6 alaptulajdonság)
      </text>
      {kozepItems.map((it, idx) => {
        const y = 78 + idx * 32;
        return (
          <g key={it.n}>
            <circle cx={32} cy={y} r={10} fill={INDIGO} />
            <text x={32} y={y + 4} textAnchor="middle" fontSize={10} fontWeight={700} fill="#ffffff">
              {it.n}
            </text>
            <text x={48} y={y - 2} fontSize={10.5} fontWeight={700} fill={DARK_INDIGO}>
              {it.name}
            </text>
            <text x={48} y={y + 11} fontSize={9.3} fill={SLATE}>
              {it.desc}
            </text>
          </g>
        );
      })}

      {/* Jobb kártya: 4 emelt */}
      <rect x={276} y={34} width={250} height={240} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <rect x={276} y={34} width={250} height={28} rx={10} fill={PURPLE} />
      <text x={401} y={53} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#ffffff">
        Emelt szint (+4 tulajdonság)
      </text>
      {emeltItems.map((it, idx) => {
        const y = 84 + idx * 42;
        return (
          <g key={it.n}>
            <circle cx={294} cy={y} r={10.5} fill={PURPLE} />
            <text x={294} y={y + 4} textAnchor="middle" fontSize={10} fontWeight={700} fill="#ffffff">
              {it.n}
            </text>
            <text x={311} y={y - 2} fontSize={10.8} fontWeight={700} fill={DARK_PURPLE}>
              {it.name}
            </text>
            <text x={311} y={y + 12} fontSize={9.3} fill={SLATE}>
              {it.desc}
            </text>
          </g>
        );
      })}

      {/* Alul megjegyzés a jobb kártyában */}
      <rect x={288} y={238} width={226} height={26} rx={6} fill="#ffffff" stroke={PURPLE} strokeWidth={1} />
      <text x={401} y={255} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={DARK_PURPLE}>
        Emelt szinten minden tulajdonságot indokolj!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Paritás: páros vs páratlan vs egyik sem (nem szimmetrikus D)
// ─────────────────────────────────────────────────────────────

export function ParityComparisonFigure() {
  const panels = [
    {
      cx: 92,
      cy: 132,
      title: 'Páros: f(−x) = f(x)',
      sub: 'y-tengelyre szimmetrikus',
      color: TEAL,
      bg: TEAL_BG,
      kind: 'even' as const,
    },
    {
      cx: 270,
      cy: 132,
      title: 'Páratlan: f(−x) = −f(x)',
      sub: 'Origóra szimmetrikus',
      color: INDIGO,
      bg: INDIGO_BG,
      kind: 'odd' as const,
    },
    {
      cx: 448,
      cy: 132,
      title: 'Egyik sem (csapda!)',
      sub: 'D = [−1; 2] nem szimmetrikus!',
      color: ROSE,
      bg: ROSE_BG,
      kind: 'neither' as const,
    },
  ];

  return (
    <svg
      viewBox="0 0 540 242"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Paritás összehasonlítása: páros függvény y-tengelyre, páratlan origóra szimmetrikus, illetve egyik sem nem szimmetrikus értelmezési tartomány miatt"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Paritás: páros, páratlan vagy egyik sem?
      </text>

      {panels.map((p) => {
        const s = 22;
        const toX = (x: number) => p.cx + x * s;
        const toY = (y: number) => p.cy - y * s;
        let curve = '';
        if (p.kind === 'even') {
          curve = buildCurvePath((x) => 0.45 * x * x - 1, -2.3, 2.3, 48, toX, toY);
        } else if (p.kind === 'odd') {
          curve = buildCurvePath((x) => 0.25 * x * x * x, -2.15, 2.15, 48, toX, toY);
        } else {
          curve = buildCurvePath((x) => 0.5 * x * x - 0.8, -1, 2, 36, toX, toY);
        }

        return (
          <g key={p.kind}>
            <rect x={p.cx - 82} y={32} width={164} height={198} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
            <rect x={p.cx - 82} y={32} width={164} height={24} rx={10} fill={p.bg} />
            <text x={p.cx} y={48} textAnchor="middle" fontSize={10.3} fontWeight={700} fill={p.color}>
              {p.title}
            </text>

            {/* Tengelyek */}
            <line x1={p.cx - 64} y1={p.cy} x2={p.cx + 66} y2={p.cy} stroke={SLATE} strokeWidth={1.3} />
            <line x1={p.cx} y1={p.cy + 58} x2={p.cx} y2={p.cy - 58} stroke={SLATE} strokeWidth={1.3} />
            <text x={p.cx + 69} y={p.cy + 4} fontSize={9.5} fill={MUTED}>
              x
            </text>
            <text x={p.cx - 10} y={p.cy - 54} fontSize={9.5} fill={MUTED}>
              y
            </text>

            {/* Szimmetria-jelölés */}
            {p.kind === 'even' && (
              <>
                <line x1={toX(-1.8)} y1={toY(0.45 * 1.8 * 1.8 - 1)} x2={toX(1.8)} y2={toY(0.45 * 1.8 * 1.8 - 1)} stroke={TEAL} strokeWidth={1.2} strokeDasharray="3,3" />
                <circle cx={toX(-1.8)} cy={toY(0.45 * 1.8 * 1.8 - 1)} r={3.5} fill={TEAL} />
                <circle cx={toX(1.8)} cy={toY(0.45 * 1.8 * 1.8 - 1)} r={3.5} fill={TEAL} />
              </>
            )}
            {p.kind === 'odd' && (
              <>
                <line x1={toX(-1.8)} y1={toY(-1.458)} x2={toX(1.8)} y2={toY(1.458)} stroke={INDIGO} strokeWidth={1.2} strokeDasharray="3,3" />
                <circle cx={toX(-1.8)} cy={toY(-1.458)} r={3.5} fill={INDIGO} />
                <circle cx={toX(1.8)} cy={toY(1.458)} r={3.5} fill={INDIGO} />
                <circle cx={p.cx} cy={p.cy} r={3.5} fill={ROSE} />
              </>
            )}
            {p.kind === 'neither' && (
              <>
                <circle cx={toX(-1)} cy={toY(-0.3)} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
                <circle cx={toX(2)} cy={toY(1.2)} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1.2} />
                <text x={toX(-1) - 4} y={p.cy + 14} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
                  −1
                </text>
                <text x={toX(2)} y={p.cy + 14} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={ROSE}>
                  2
                </text>
              </>
            )}

            {/* Görbe */}
            <path d={curve} fill="none" stroke={p.color} strokeWidth={2.5} strokeLinecap="round" />

            <text x={p.cx} y={216} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={SLATE}>
              {p.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. Periodicitás (legkisebb pozitív periódus T = 2π)
// ─────────────────────────────────────────────────────────────

export function PeriodicityFigure() {
  const ox = 152;
  const oy = 132;
  // 1 egység = π/2 -> 42px => 2π = 168px
  const stepPi2 = 42;
  const sy = 56;
  const toX = (rad: number) => ox + (rad / (Math.PI / 2)) * stepPi2;
  const toY = (y: number) => oy - y * sy;

  const fullPath = buildCurvePath((x) => Math.sin(x), -Math.PI, 3.5 * Math.PI, 140, toX, toY);
  const onePeriodPath = buildCurvePath((x) => Math.sin(x), 0, 2 * Math.PI, 60, toX, toY);

  const ticks = [
    { val: -Math.PI, label: '−π' },
    { val: Math.PI / 2, label: 'π/2' },
    { val: Math.PI, label: 'π' },
    { val: (3 * Math.PI) / 2, label: '3π/2' },
    { val: 2 * Math.PI, label: '2π' },
    { val: (5 * Math.PI) / 2, label: '5π/2' },
    { val: 3 * Math.PI, label: '3π' },
  ];

  return (
    <svg
      viewBox="0 0 540 242"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Periodikus függvény: f(x) = sin x, legkisebb pozitív periódusa T = 2π, egy teljes periódus kiemelve"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Periodicitás: f(x + T) = f(x) · legkisebb pozitív periódus T
      </text>

      {/* Egy periódus háttérsáv */}
      <rect x={toX(0)} y={52} width={toX(2 * Math.PI) - toX(0)} height={154} fill={LILAC} opacity={0.55} />

      {/* Rács */}
      {ticks.map((t) => (
        <line key={t.label} x1={toX(t.val)} y1={52} x2={toX(t.val)} y2={206} stroke={GRID} strokeWidth={1} />
      ))}
      <line x1={48} y1={toY(1)} x2={490} y2={toY(1)} stroke={GRID} strokeWidth={1} strokeDasharray="3,3" />
      <line x1={48} y1={toY(-1)} x2={490} y2={toY(-1)} stroke={GRID} strokeWidth={1} strokeDasharray="3,3" />

      {/* Tengelyek */}
      <line x1={44} y1={oy} x2={496} y2={oy} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`502,${oy} 493,${oy - 4} 493,${oy + 4}`} fill={SLATE} />
      <text x={508} y={oy + 4} fontSize={12} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={208} x2={ox} y2={44} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${ox},38 ${ox - 4},47 ${ox + 4},47`} fill={SLATE} />
      <text x={ox - 14} y={46} fontSize={12} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Skála */}
      {ticks.map((t) => (
        <text key={`lbl-${t.label}`} x={toX(t.val)} y={oy + 16} textAnchor="middle" fontSize={10} fill={MUTED}>
          {t.label}
        </text>
      ))}
      <text x={ox - 8} y={toY(1) + 4} textAnchor="end" fontSize={10} fill={MUTED}>
        1
      </text>
      <text x={ox - 8} y={toY(-1) + 4} textAnchor="end" fontSize={10} fill={MUTED}>
        −1
      </text>

      {/* Teljes szinuszgörbe halványabban + 1 periódus kiemelve */}
      <path d={fullPath} fill="none" stroke={INDIGO} strokeWidth={2.2} opacity={0.45} />
      <path d={onePeriodPath} fill="none" stroke={PURPLE} strokeWidth={3.2} strokeLinecap="round" />

      {/* Periódus T jelölése két csúcs között (π/2 és 5π/2) */}
      <line x1={toX(Math.PI / 2)} y1={toY(1)} x2={toX(Math.PI / 2)} y2={58} stroke={ROSE} strokeWidth={1.2} strokeDasharray="3,3" />
      <line x1={toX((5 * Math.PI) / 2)} y1={toY(1)} x2={toX((5 * Math.PI) / 2)} y2={58} stroke={ROSE} strokeWidth={1.2} strokeDasharray="3,3" />
      <line x1={toX(Math.PI / 2) + 4} y1={60} x2={toX((5 * Math.PI) / 2) - 4} y2={60} stroke={ROSE} strokeWidth={2} />
      <polygon points={`${toX(Math.PI / 2)},60 ${toX(Math.PI / 2) + 7},56 ${toX(Math.PI / 2) + 7},64`} fill={ROSE} />
      <polygon points={`${toX((5 * Math.PI) / 2)},60 ${toX((5 * Math.PI) / 2) - 7},56 ${toX((5 * Math.PI) / 2) - 7},64`} fill={ROSE} />
      <rect x={toX((3 * Math.PI) / 2) - 34} y={48} width={68} height={22} rx={6} fill={ROSE_BG} stroke={ROSE} strokeWidth={1} />
      <text x={toX((3 * Math.PI) / 2)} y={63} textAnchor="middle" fontSize={11} fontWeight={700} fill={ROSE}>
        T = 2π
      </text>

      <circle cx={toX(Math.PI / 2)} cy={toY(1)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.4} />
      <circle cx={toX((5 * Math.PI) / 2)} cy={toY(1)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.4} />

      <text x={270} y={228} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={DARK_PURPLE}>
        A kiemelt [0; 2π] szakasz végtelen sokszor ismétlődik: 4π, 6π is periódus, de a legkisebb pozitív T = 2π.
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Korlátosság: alulról korlátos vs korlátos (vízszintes korlát-egyenesek)
// ─────────────────────────────────────────────────────────────

export function BoundednessFigure() {
  // Bal panel: f(x) = 0.5x^2 - 1 (alulról korlátos, felülről nem)
  const lcx = 135;
  const lcy = 154;
  const lsx = 28;
  const lsy = 24;
  const lToX = (x: number) => lcx + x * lsx;
  const lToY = (y: number) => lcy - y * lsy;
  const leftCurve = buildCurvePath((x) => 0.45 * x * x - 1, -2.85, 2.85, 60, lToX, lToY);

  // Jobb panel: g(x) = 2 / (1 + x^2) (korlátos: 0 < g(x) <= 2)
  const rcx = 405;
  const rcy = 166;
  const rsx = 30;
  const rsy = 40;
  const rToX = (x: number) => rcx + x * rsx;
  const rToY = (y: number) => rcy - y * rsy;
  const rightCurve = buildCurvePath((x) => 2 / (1 + x * x), -3.2, 3.2, 80, rToX, rToY);

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Korlátosság: bal oldalon alulról korlátos parabola alsó korlát egyenessel, jobb oldalon két oldalról korlátos függvény alsó és felső korlát sávval"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Korlátosság: vízszintes korlát-egyenesek (k ≤ f(x) ≤ K)
      </text>

      {/* Bal panel */}
      <rect x={14} y={32} width={246} height={206} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <rect x={14} y={32} width={246} height={24} rx={10} fill={AMBER_BG} />
      <text x={137} y={48} textAnchor="middle" fontSize={10.8} fontWeight={700} fill={AMBER}>
        Alulról korlátos (felülről nem)
      </text>

      {/* Bal tengelyek */}
      <line x1={32} y1={lcy} x2={240} y2={lcy} stroke={SLATE} strokeWidth={1.3} />
      <line x1={lcx} y1={212} x2={lcx} y2={62} stroke={SLATE} strokeWidth={1.3} />
      <text x={244} y={lcy + 4} fontSize={9.5} fill={MUTED}>
        x
      </text>
      <text x={lcx - 10} y={66} fontSize={9.5} fill={MUTED}>
        y
      </text>

      {/* Alsó korlátok */}
      <line x1={32} y1={lToY(-1)} x2={240} y2={lToY(-1)} stroke={TEAL} strokeWidth={1.8} strokeDasharray="5,3" />
      <text x={236} y={lToY(-1) - 4} textAnchor="end" fontSize={9.5} fontWeight={700} fill={TEAL}>
        y = −1 (legnagyobb alsó korlát)
      </text>
      <line x1={32} y1={lToY(-2)} x2={240} y2={lToY(-2)} stroke={MUTED} strokeWidth={1.3} strokeDasharray="3,3" />
      <text x={236} y={lToY(-2) + 12} textAnchor="end" fontSize={9.3} fill={MUTED}>
        y = −2 is alsó korlát!
      </text>

      <path d={leftCurve} fill="none" stroke={INDIGO} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={lcx} cy={lToY(-1)} r={4} fill={TEAL} stroke="#ffffff" strokeWidth={1.3} />

      <text x={137} y={230} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={SLATE}>
        f(x) ≥ −1 minden x-re, de nincs felső korlát
      </text>

      {/* Jobb panel */}
      <rect x={280} y={32} width={246} height={206} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <rect x={280} y={32} width={246} height={24} rx={10} fill={TEAL_BG} />
      <text x={403} y={48} textAnchor="middle" fontSize={10.8} fontWeight={700} fill={TEAL}>
        Korlátos (alulról ÉS felülről is)
      </text>

      {/* Korlát sáv */}
      <rect x={296} y={rToY(2)} width={214} height={rToY(0) - rToY(2)} fill={TEAL_BG} opacity={0.45} />

      {/* Jobb tengelyek */}
      <line x1={296} y1={rcy} x2={510} y2={rcy} stroke={SLATE} strokeWidth={1.3} />
      <line x1={rcx} y1={212} x2={rcx} y2={62} stroke={SLATE} strokeWidth={1.3} />
      <text x={514} y={rcy + 4} fontSize={9.5} fill={MUTED}>
        x
      </text>
      <text x={rcx - 10} y={66} fontSize={9.5} fill={MUTED}>
        y
      </text>

      {/* Felső és alsó korlát */}
      <line x1={296} y1={rToY(2)} x2={510} y2={rToY(2)} stroke={ROSE} strokeWidth={1.8} strokeDasharray="5,3" />
      <text x={506} y={rToY(2) - 5} textAnchor="end" fontSize={9.5} fontWeight={700} fill={ROSE}>
        felső korlát: K = 2
      </text>
      <line x1={296} y1={rToY(0)} x2={510} y2={rToY(0)} stroke={TEAL} strokeWidth={1.8} strokeDasharray="5,3" />
      <text x={506} y={rToY(0) + 13} textAnchor="end" fontSize={9.5} fontWeight={700} fill={TEAL}>
        alsó korlát: k = 0 (nincs min.!)
      </text>

      <path d={rightCurve} fill="none" stroke={PURPLE} strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={rcx} cy={rToY(2)} r={4} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />

      <text x={403} y={230} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={SLATE}>
        0 &lt; g(x) ≤ 2 · korlátos minimum nélkül is!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Konvexitás (alulról konvex „mosolyog” vs konkáv „szomorú”, húr)
// ─────────────────────────────────────────────────────────────

export function ConvexityChordFigure() {
  // Bal: alulról konvex f(x) = 0.5x^2
  const lcx = 137;
  const lcy = 186;
  const sx = 34;
  const sy = 28;
  const lToX = (x: number) => lcx + x * sx;
  const lToY = (y: number) => lcy - y * sy;
  const convexCurve = buildCurvePath((x) => 0.45 * x * x, -2.55, 2.55, 60, lToX, lToY);

  // Jobb: alulról konkáv g(x) = -0.45x^2 + 3.2
  const rcx = 403;
  const rcy = 186;
  const rToX = (x: number) => rcx + x * sx;
  const rToY = (y: number) => rcy - y * sy;
  const concaveCurve = buildCurvePath((x) => -0.45 * x * x + 3.2, -2.55, 2.55, 60, rToX, rToY);

  // Húr pontjai x1 = -1.8, x2 = 1.4
  const x1 = -1.8;
  const x2 = 1.4;
  const ly1 = 0.45 * x1 * x1;
  const ly2 = 0.45 * x2 * x2;
  const ry1 = -0.45 * x1 * x1 + 3.2;
  const ry2 = -0.45 * x2 * x2 + 3.2;

  return (
    <svg
      viewBox="0 0 540 248"
      className="w-full max-w-xl mx-auto block"
      role="img"
      aria-label="Konvexitás és konkávitás: alulról konvex függvénynél a húr a görbe fölött, konkáv függvénynél a húr a görbe alatt halad"
    >
      <text x={270} y={20} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={SLATE}>
        Konvexitás: merre van a két pontot összekötő húr?
      </text>

      {/* Bal panel: Alulról konvex */}
      <rect x={14} y={32} width={246} height={206} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <rect x={14} y={32} width={246} height={24} rx={10} fill={TEAL_BG} />
      <text x={137} y={48} textAnchor="middle" fontSize={10.8} fontWeight={700} fill={TEAL}>
        Alulról konvex (∪ „mosolyog”)
      </text>

      <line x1={32} y1={lcy} x2={242} y2={lcy} stroke={SLATE} strokeWidth={1.3} />
      <line x1={lcx} y1={202} x2={lcx} y2={64} stroke={SLATE} strokeWidth={1.3} />

      <path d={convexCurve} fill="none" stroke={TEAL} strokeWidth={2.8} strokeLinecap="round" />
      {/* Húr a görbe fölött */}
      <line x1={lToX(x1)} y1={lToY(ly1)} x2={lToX(x2)} y2={lToY(ly2)} stroke={ROSE} strokeWidth={2.2} strokeDasharray="5,3" />
      <circle cx={lToX(x1)} cy={lToY(ly1)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <circle cx={lToX(x2)} cy={lToY(ly2)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={lToX(-0.2)} y={lToY(1.55)} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
        húr a görbe FÖLÖTT
      </text>

      <text x={137} y={224} textAnchor="middle" fontSize={9.6} fontWeight={600} fill={SLATE}>
        Meredeksége növekszik · pl. x², 2ˣ, |x|
      </text>

      {/* Jobb panel: Alulról konkáv */}
      <rect x={280} y={32} width={246} height={206} rx={10} fill="#ffffff" stroke={GRID} strokeWidth={1.4} />
      <rect x={280} y={32} width={246} height={24} rx={10} fill={LILAC} />
      <text x={403} y={48} textAnchor="middle" fontSize={10.8} fontWeight={700} fill={DARK_PURPLE}>
        Alulról konkáv (∩ „szomorú”)
      </text>

      <line x1={298} y1={rcy} x2={508} y2={rcy} stroke={SLATE} strokeWidth={1.3} />
      <line x1={rcx} y1={202} x2={rcx} y2={64} stroke={SLATE} strokeWidth={1.3} />

      <path d={concaveCurve} fill="none" stroke={PURPLE} strokeWidth={2.8} strokeLinecap="round" />
      {/* Húr a görbe alatt */}
      <line x1={rToX(x1)} y1={rToY(ry1)} x2={rToX(x2)} y2={rToY(ry2)} stroke={ROSE} strokeWidth={2.2} strokeDasharray="5,3" />
      <circle cx={rToX(x1)} cy={rToY(ry1)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <circle cx={rToX(x2)} cy={rToY(ry2)} r={4.5} fill={ROSE} stroke="#ffffff" strokeWidth={1.3} />
      <text x={rToX(-0.2)} y={rToY(1.45)} textAnchor="middle" fontSize={10} fontWeight={700} fill={ROSE}>
        húr a görbe ALATT
      </text>

      <text x={403} y={224} textAnchor="middle" fontSize={9.6} fontWeight={600} fill={SLATE}>
        Meredeksége csökken · pl. −x², √x, log₂ x
      </text>
    </svg>
  );
}
