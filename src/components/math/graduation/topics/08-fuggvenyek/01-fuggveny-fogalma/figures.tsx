/** 8.1 A függvény fogalma, értelmezési tartomány, értékkészlet – egyedi SVG ábrák. */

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

/** Nyílhegy (x1, y1) -> (x2, y2) szakaszhoz, a hegy a (x2, y2) pontnál áll. */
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

// ─────────────────────────────────────────────────────────────
// 1. Nyíldiagram: mi függvény és mi NEM függvény
// ─────────────────────────────────────────────────────────────

export function ArrowDiagramFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 540 215" role="img" aria-label="Nyíldiagram: függvény és nem függvény összehasonlítása" style={{ maxWidth }}>
      {/* Bal panel: Függvény */}
      <rect x={8} y={8} width={254} height={199} rx={12} fill="#f8fafc" stroke={EMERALD} strokeWidth={1.6} />
      <rect x={20} y={18} width={230} height={26} rx={6} fill={EMERALD_BG} />
      <text x={135} y={35} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        ✓ Függvény (1 bemenet → 1 kimenet)
      </text>

      {/* Halmaz ellipszisek bal oldalon */}
      <ellipse cx={74} cy={118} rx={38} ry={58} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <ellipse cx={196} cy={118} rx={38} ry={58} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={74} y={194} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        A (bemenet)
      </text>
      <text x={196} y={194} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        B (kimenet)
      </text>

      {/* Elemek bal oldalon */}
      {[
        { y: 84, label: '−2' },
        { y: 118, label: '2' },
        { y: 152, label: '3' },
      ].map((it) => (
        <g key={`la-${it.label}`}>
          <circle cx={74} cy={it.y} r={3.5} fill={DARK_PURPLE} />
          <text x={62} y={it.y + 4} textAnchor="end" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
            {it.label}
          </text>
        </g>
      ))}
      {[
        { y: 92, label: '4' },
        { y: 126, label: '9' },
        { y: 156, label: '1' },
      ].map((it) => (
        <g key={`lb-${it.label}`}>
          <circle cx={196} cy={it.y} r={3.5} fill={DARK_INDIGO} />
          <text x={207} y={it.y + 4} textAnchor="start" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
            {it.label}
          </text>
        </g>
      ))}

      {/* Nyilak: -2 -> 4, 2 -> 4, 3 -> 9 */}
      {arrowLine(80, 84, 189, 91, EMERALD)}
      {arrowLine(80, 118, 189, 95, EMERALD)}
      {arrowLine(80, 152, 189, 128, EMERALD)}

      {/* Jobb panel: NEM függvény */}
      <rect x={278} y={8} width={254} height={199} rx={12} fill="#f8fafc" stroke={ROSE} strokeWidth={1.6} />
      <rect x={290} y={18} width={230} height={26} rx={6} fill={ROSE_BG} />
      <text x={405} y={35} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_ROSE}>
        ✗ Nem függvény (kettős nyíl!)
      </text>

      <ellipse cx={344} cy={118} rx={38} ry={58} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <ellipse cx={466} cy={118} rx={38} ry={58} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={344} y={194} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        A (bemenet)
      </text>
      <text x={466} y={194} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        B (kimenet)
      </text>

      {[
        { y: 86, label: '4', bad: true },
        { y: 120, label: '9', bad: false },
        { y: 154, label: '1', bad: false },
      ].map((it) => (
        <g key={`ra-${it.label}`}>
          <circle cx={344} cy={it.y} r={it.bad ? 4.5 : 3.5} fill={it.bad ? ROSE : DARK_PURPLE} />
          <text x={332} y={it.y + 4} textAnchor="end" fontSize={12.5} fontWeight={700} fill={it.bad ? ROSE : DARK_PURPLE}>
            {it.label}
          </text>
        </g>
      ))}
      {[
        { y: 82, label: '2' },
        { y: 112, label: '−2' },
        { y: 146, label: '3' },
      ].map((it) => (
        <g key={`rb-${it.label}`}>
          <circle cx={466} cy={it.y} r={3.5} fill={DARK_INDIGO} />
          <text x={477} y={it.y + 4} textAnchor="start" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
            {it.label}
          </text>
        </g>
      ))}

      {/* 4-ből két nyíl indul */}
      {arrowLine(350, 85, 459, 82, ROSE, 2)}
      {arrowLine(350, 88, 459, 111, ROSE, 2)}
      {arrowLine(350, 120, 459, 144, MUTED, 1.5)}
      <text x={344} y={168} textAnchor="middle" fontSize={9.5} fill={ROSE} fontWeight={700}>
        nincs párja!
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Függvény-gép: x ↦ f(x)
// ─────────────────────────────────────────────────────────────

export function FunctionMachineFigure({ maxWidth = 500 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 500 175" role="img" aria-label="Függvény-gép: bemenet x, szabály f(x) = 2x + 1, kimenet f(x)" style={{ maxWidth }}>
      {/* Bemenet doboz */}
      <rect x={16} y={48} width={112} height={62} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.6} />
      <text x={72} y={71} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        Bemenet (x)
      </text>
      <text x={72} y={95} textAnchor="middle" fontSize={16} fontWeight={700} fill={PURPLE}>
        x = 3
      </text>

      {/* Függvény-gép középen */}
      <rect x={168} y={32} width={164} height={94} rx={14} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={2} />
      <text x={250} y={56} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_INDIGO}>
        HOZZÁRENDELÉSI SZABÁLY
      </text>
      <rect x={184} y={66} width={132} height={42} rx={8} fill="#ffffff" stroke={INDIGO} strokeWidth={1.3} />
      <text x={250} y={93} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_INDIGO}>
        f(x) = 2x + 1
      </text>

      {/* Kimenet doboz */}
      <rect x={372} y={48} width={112} height={62} rx={10} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.6} />
      <text x={428} y={71} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        Kimenet f(x)
      </text>
      <text x={428} y={95} textAnchor="middle" fontSize={16} fontWeight={700} fill={EMERALD}>
        f(3) = 7
      </text>

      {/* Nyilak */}
      {arrowLine(128, 79, 166, 79, PURPLE, 2.2)}
      {arrowLine(332, 79, 370, 79, EMERALD, 2.2)}

      {/* Alsó címkék: Df és Rf */}
      <text x={72} y={134} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        x ∈ D
        <tspan dy={3} fontSize={9.5}>
          f
        </tspan>
      </text>
      <text x={72} y={152} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        értelmezési tartomány
      </text>

      <text x={250} y={148} textAnchor="middle" fontSize={12} fontWeight={700} fill={SLATE}>
        x ↦ f(x)
      </text>

      <text x={428} y={134} textAnchor="middle" fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        f(x) ∈ R
        <tspan dy={3} fontSize={9.5}>
          f
        </tspan>
      </text>
      <text x={428} y={152} textAnchor="middle" fontSize={10.5} fill={MUTED}>
        értékkészlet
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Függőleges egyenes próba grafikonon (parabola vs kör)
// ─────────────────────────────────────────────────────────────

export function VerticalLineTestFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Bal panel: parabola y = 0.5 x^2 - 1, origó (135, 138), skála 26 px/egység
  const pOx = 135;
  const pOy = 138;
  const sc = 24;
  const paraPts = Array.from({ length: 41 }, (_, i) => {
    const xv = -2.5 + (i / 40) * 5;
    const yv = 0.5 * xv * xv - 1;
    return `${(pOx + xv * sc).toFixed(1)},${(pOy - yv * sc).toFixed(1)}`;
  }).join(' ');

  // Jobb panel: kör x^2 + y^2 = 4, origó (405, 118), sugár 2*24 = 48
  const cOx = 405;
  const cOy = 118;
  const cR = 48;
  const vx = 1; // x = 1 egyenes -> y = ±sqrt(3)
  const vy = Math.sqrt(3);

  return (
    <svg viewBox="0 0 540 220" role="img" aria-label="Függőleges egyenes próba: parabola függvény, kör nem függvény" style={{ maxWidth }}>
      {/* Bal panel */}
      <rect x={8} y={8} width={254} height={204} rx={12} fill="#f8fafc" stroke={EMERALD} strokeWidth={1.6} />
      <rect x={20} y={16} width={230} height={24} rx={6} fill={EMERALD_BG} />
      <text x={135} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        ✓ Függvény (legfeljebb 1 metszéspont)
      </text>

      {/* Tengelyek bal */}
      <line x1={38} y1={pOy} x2={236} y2={pOy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={pOx} y1={194} x2={pOx} y2={50} stroke={SLATE} strokeWidth={1.4} />
      <text x={238} y={pOy + 4} fontSize={11.5} fontStyle="italic" fill={SLATE}>
        x
      </text>
      <text x={pOx + 6} y={56} fontSize={11.5} fontStyle="italic" fill={SLATE}>
        y
      </text>

      {/* Parabola */}
      <polyline points={paraPts} fill="none" stroke={INDIGO} strokeWidth={2.4} />

      {/* Függőleges teszt egyenes x = 1.5 */}
      <line x1={pOx + 1.5 * sc} y1={52} x2={pOx + 1.5 * sc} y2={192} stroke={EMERALD} strokeWidth={1.7} strokeDasharray="5,4" />
      <circle cx={pOx + 1.5 * sc} cy={pOy - (0.5 * 2.25 - 1) * sc} r={5} fill={EMERALD} stroke="#ffffff" strokeWidth={1.5} />
      <text x={pOx + 1.5 * sc + 8} y={70} fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        1 metszéspont
      </text>

      {/* Jobb panel */}
      <rect x={278} y={8} width={254} height={204} rx={12} fill="#f8fafc" stroke={ROSE} strokeWidth={1.6} />
      <rect x={290} y={16} width={230} height={24} rx={6} fill={ROSE_BG} />
      <text x={405} y={32} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_ROSE}>
        ✗ Nem függvény (2 metszéspont!)
      </text>

      {/* Tengelyek jobb */}
      <line x1={308} y1={cOy} x2={506} y2={cOy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={cOx} y1={194} x2={cOx} y2={50} stroke={SLATE} strokeWidth={1.4} />
      <text x={508} y={cOy + 4} fontSize={11.5} fontStyle="italic" fill={SLATE}>
        x
      </text>
      <text x={cOx + 6} y={56} fontSize={11.5} fontStyle="italic" fill={SLATE}>
        y
      </text>

      {/* Kör */}
      <circle cx={cOx} cy={cOy} r={cR} fill="none" stroke={PURPLE} strokeWidth={2.4} />

      {/* Függőleges teszt egyenes x = 1 */}
      <line x1={cOx + vx * sc} y1={52} x2={cOx + vx * sc} y2={192} stroke={ROSE} strokeWidth={1.7} strokeDasharray="5,4" />
      <circle cx={cOx + vx * sc} cy={cOy - vy * sc} r={5} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
      <circle cx={cOx + vx * sc} cy={cOy + vy * sc} r={5} fill={ROSE} stroke="#ffffff" strokeWidth={1.5} />
      <text x={cOx + vx * sc + 8} y={74} fontSize={11} fontWeight={700} fill={DARK_ROSE}>
        2 metszéspont!
      </text>
      <text x={405} y={196} textAnchor="middle" fontSize={11} fill={MUTED}>
        x² + y² = 4
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Df és Rf leolvasása grafikonról (vetítés x- és y-tengelyre)
// ─────────────────────────────────────────────────────────────

export function DomainRangeGraphFigure({ maxWidth = 480 }: { maxWidth?: number }) {
  // Koordináta-rendszer: x ∈ [-4, 5], y ∈ [-3, 4]
  const left = 52;
  const top = 26;
  const sc = 36;
  const ox = left + 4 * sc; // x = 0 -> 196
  const oy = top + 4 * sc; // y = 0 -> 170
  const px = (xv: number) => ox + xv * sc;
  const py = (yv: number) => oy - yv * sc;

  // Törött/sima görbe: (-3, 1) teli -> (0, -2) minimum -> (2, 3) maximum -> (4, 1) üres
  const pathD = `M ${px(-3)} ${py(1)} Q ${px(-1.5)} ${py(-2)} ${px(0)} ${py(-2)} C ${px(1)} ${py(-2)} ${px(1.2)} ${py(3)} ${px(2)} ${py(3)} Q ${px(3)} ${py(3)} ${px(4)} ${py(1)}`;

  return (
    <svg viewBox="0 0 460 310" role="img" aria-label="Értelmezési tartomány és értékkészlet leolvasása grafikonról vetítéssel" style={{ maxWidth }}>
      {/* Rács */}
      {[-4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((xv) => (
        <line key={`vx${xv}`} x1={px(xv)} y1={py(4)} x2={px(xv)} y2={py(-3)} stroke={GRID} strokeWidth={1} />
      ))}
      {[-3, -2, -1, 0, 1, 2, 3, 4].map((yv) => (
        <line key={`hy${yv}`} x1={px(-4)} y1={py(yv)} x2={px(5)} y2={py(yv)} stroke={GRID} strokeWidth={1} />
      ))}

      {/* Tengelyek */}
      <line x1={px(-4) - 8} y1={oy} x2={px(5) + 14} y2={oy} stroke={SLATE} strokeWidth={1.6} />
      <line x1={ox} y1={py(-3) + 8} x2={ox} y2={py(4) - 14} stroke={SLATE} strokeWidth={1.6} />
      <text x={px(5) + 18} y={oy + 4} fontSize={13} fontStyle="italic" fontWeight={700} fill={SLATE}>
        x
      </text>
      <text x={ox + 8} y={py(4) - 6} fontSize={13} fontStyle="italic" fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Tengelyfeliratok */}
      {[-3, -2, -1, 1, 2, 3, 4].map((xv) => (
        <text key={`tx${xv}`} x={px(xv)} y={oy + 16} textAnchor="middle" fontSize={10.5} fill={MUTED}>
          {String(xv).replace('-', '−')}
        </text>
      ))}
      {[-2, -1, 1, 2, 3].map((yv) => (
        <text key={`ty${yv}`} x={ox - 10} y={py(yv) + 4} textAnchor="end" fontSize={10.5} fill={MUTED}>
          {String(yv).replace('-', '−')}
        </text>
      ))}

      {/* Vetítés az x-tengelyre: Df = [-3; 4) */}
      <line x1={px(-3)} y1={py(1)} x2={px(-3)} y2={oy} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4,3" />
      <line x1={px(4)} y1={py(1)} x2={px(4)} y2={oy} stroke={PURPLE} strokeWidth={1.4} strokeDasharray="4,3" />
      <line x1={px(-3)} y1={oy} x2={px(4)} y2={oy} stroke={PURPLE} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
      <circle cx={px(-3)} cy={oy} r={4.5} fill={PURPLE} />
      <circle cx={px(4)} cy={oy} r={4.5} fill="#ffffff" stroke={PURPLE} strokeWidth={2.2} />

      {/* Vetítés az y-tengelyre: Rf = [-2; 3] */}
      <line x1={px(2)} y1={py(3)} x2={ox} y2={py(3)} stroke={EMERALD} strokeWidth={1.4} strokeDasharray="4,3" />
      <line x1={ox} y1={py(-2)} x2={ox} y2={py(3)} stroke={EMERALD} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
      <circle cx={ox} cy={py(-2)} r={4.5} fill={EMERALD} />
      <circle cx={ox} cy={py(3)} r={4.5} fill={EMERALD} />

      {/* A függvény grafikonja */}
      <path d={pathD} fill="none" stroke={INDIGO} strokeWidth={2.8} />
      {/* Végpontok és szélsőértékek */}
      <circle cx={px(-3)} cy={py(1)} r={5} fill={INDIGO} />
      <circle cx={px(4)} cy={py(1)} r={5} fill="#ffffff" stroke={INDIGO} strokeWidth={2.4} />
      <circle cx={px(0)} cy={py(-2)} r={4} fill={INDIGO} />
      <circle cx={px(2)} cy={py(3)} r={4} fill={INDIGO} />

      {/* Jelmagyarázat alul */}
      <rect x={24} y={266} width={200} height={34} rx={8} fill={LILAC} stroke={PURPLE} strokeWidth={1.3} />
      <text x={124} y={287} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_PURPLE}>
        D
        <tspan dy={3} fontSize={9.5}>
          f
        </tspan>
        <tspan dy={-3}> = [−3; 4)  (x-tengely)</tspan>
      </text>

      <rect x={238} y={266} width={200} height={34} rx={8} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.3} />
      <text x={338} y={287} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_EMERALD}>
        R
        <tspan dy={3} fontSize={9.5}>
          f
        </tspan>
        <tspan dy={-3}> = [−2; 3]  (y-tengely)</tspan>
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. A függvény 4 megadási módja
// ─────────────────────────────────────────────────────────────

export function RepresentationsFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  return (
    <svg viewBox="0 0 540 248" role="img" aria-label="A függvény négy megadási módja: képlet, táblázat, grafikon, szöveges leírás" style={{ maxWidth }}>
      {/* 1. Képlet */}
      <rect x={10} y={10} width={252} height={108} rx={10} fill={LILAC} stroke={PURPLE} strokeWidth={1.5} />
      <text x={24} y={32} fontSize={12} fontWeight={700} fill={DARK_PURPLE}>
        1. Képlettel (hozzárendelési szabály)
      </text>
      <rect x={44} y={46} width={184} height={42} rx={8} fill="#ffffff" stroke={PURPLE} strokeWidth={1.2} />
      <text x={136} y={73} textAnchor="middle" fontSize={16} fontWeight={700} fill={DARK_PURPLE}>
        f(x) = 2x − 1
      </text>
      <text x={136} y={106} textAnchor="middle" fontSize={11} fill={MUTED}>
        x ∈ ℝ  (minden valós számra)
      </text>

      {/* 2. Táblázat */}
      <rect x={278} y={10} width={252} height={108} rx={10} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.5} />
      <text x={292} y={32} fontSize={12} fontWeight={700} fill={DARK_INDIGO}>
        2. Értéktáblázattal
      </text>
      <rect x={294} y={44} width={220} height={58} rx={6} fill="#ffffff" stroke={INDIGO} strokeWidth={1.2} />
      <line x1={294} y1={73} x2={514} y2={73} stroke={INDIGO} strokeWidth={1.2} />
      {[338, 382, 426, 470].map((vx) => (
        <line key={vx} x1={vx} y1={44} x2={vx} y2={102} stroke={GRID} strokeWidth={1.2} />
      ))}
      <text x={316} y={63} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        x
      </text>
      <text x={316} y={92} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={DARK_INDIGO}>
        f(x)
      </text>
      {[
        { x: 360, xv: '−1', yv: '−3' },
        { x: 404, xv: '0', yv: '−1' },
        { x: 448, xv: '1', yv: '1' },
        { x: 492, xv: '2', yv: '3' },
      ].map((c) => (
        <g key={c.xv}>
          <text x={c.x} y={63} textAnchor="middle" fontSize={12.5} fill={SLATE}>
            {c.xv}
          </text>
          <text x={c.x} y={92} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={INDIGO}>
            {c.yv}
          </text>
        </g>
      ))}

      {/* 3. Grafikon */}
      <rect x={10} y={130} width={252} height={108} rx={10} fill={EMERALD_BG} stroke={EMERALD} strokeWidth={1.5} />
      <text x={24} y={152} fontSize={12} fontWeight={700} fill={DARK_EMERALD}>
        3. Grafikonnal (pontok halmaza)
      </text>
      <rect x={44} y={160} width={184} height={68} rx={6} fill="#ffffff" stroke={EMERALD} strokeWidth={1} />
      <line x1={58} y1={198} x2={214} y2={198} stroke={SLATE} strokeWidth={1.2} />
      <line x1={126} y1={224} x2={126} y2={164} stroke={SLATE} strokeWidth={1.2} />
      <line x1={96} y1={222} x2={174} y2={166} stroke={EMERALD} strokeWidth={2.2} />
      {[
        { cx: 126, cy: 204 },
        { cx: 144, cy: 191 },
        { cx: 162, cy: 178 },
      ].map((pt, i) => (
        <circle key={i} cx={pt.cx} cy={pt.cy} r={3.5} fill={DARK_EMERALD} />
      ))}

      {/* 4. Szöveges leírás */}
      <rect x={278} y={130} width={252} height={108} rx={10} fill={AMBER_BG} stroke={AMBER} strokeWidth={1.5} />
      <text x={292} y={152} fontSize={12} fontWeight={700} fill="#92400e">
        4. Szöveges szabállyal
      </text>
      <rect x={292} y={164} width={224} height={60} rx={8} fill="#ffffff" stroke={AMBER} strokeWidth={1.1} />
      <text x={404} y={187} textAnchor="middle" fontSize={12} fill={SLATE}>
        „Minden valós számhoz rendeljük
      </text>
      <text x={404} y={206} textAnchor="middle" fontSize={12} fontWeight={700} fill="#92400e">
        a kétszeresénél 1-gyel kisebbet!”
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. A legbővebb értelmezési tartomány 4 fő kikötése
// ─────────────────────────────────────────────────────────────

export function DomainRestrictionsFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  const cards = [
    {
      x: 10,
      y: 10,
      bg: ROSE_BG,
      border: ROSE,
      titleColor: DARK_ROSE,
      title: '1. Tört nevezője',
      rule: 'A(x) ≠ 0',
      example: 'Pl. 1 / (x − 3)  ⇒  x ≠ 3',
    },
    {
      x: 278,
      y: 10,
      bg: LILAC,
      border: PURPLE,
      titleColor: DARK_PURPLE,
      title: '2. Páros indexű gyök',
      rule: 'A(x) ≥ 0',
      example: 'Pl. √(x + 2)  ⇒  x ≥ −2',
    },
    {
      x: 10,
      y: 118,
      bg: EMERALD_BG,
      border: EMERALD,
      titleColor: DARK_EMERALD,
      title: '3. Logaritmus argumentuma',
      rule: 'A(x) > 0',
      example: 'Pl. lg(5 − x)  ⇒  x < 5',
    },
    {
      x: 278,
      y: 118,
      bg: AMBER_BG,
      border: AMBER,
      titleColor: '#92400e',
      title: '4. Tangens függvény',
      rule: 'cos(A(x)) ≠ 0',
      example: 'Pl. tg x  ⇒  x ≠ π/2 + k·π',
    },
  ];
  return (
    <svg viewBox="0 0 540 220" role="img" aria-label="A legbővebb értelmezési tartomány négy fő kikötése" style={{ maxWidth }}>
      {cards.map((c) => (
        <g key={c.title}>
          <rect x={c.x} y={c.y} width={252} height={94} rx={10} fill={c.bg} stroke={c.border} strokeWidth={1.6} />
          <text x={c.x + 14} y={c.y + 24} fontSize={12.5} fontWeight={700} fill={c.titleColor}>
            {c.title}
          </text>
          <rect x={c.x + 14} y={c.y + 33} width={224} height={28} rx={6} fill="#ffffff" stroke={c.border} strokeWidth={1.1} />
          <text x={c.x + 126} y={c.y + 52} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={c.titleColor}>
            {c.rule}
          </text>
          <text x={c.x + 126} y={c.y + 80} textAnchor="middle" fontSize={11.5} fill={SLATE}>
            {c.example}
          </text>
        </g>
      ))}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Összetett képlet kikötéseinek metszete számegyenesen
//    f(x) = √(x + 2) / ln(5 − x)
// ─────────────────────────────────────────────────────────────

export function CompoundDomainNumberLineFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Számegyenes x ∈ [-4, 7], px = 62 + (x + 4) * 40
  const px = (xv: number) => 62 + (xv + 4) * 40;
  const xMin = px(-4);
  const xMax = px(7);
  const ticks = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6];

  return (
    <svg
      viewBox="0 0 540 245"
      role="img"
      aria-label="Kikötések metszete számegyenesen a gyök(x+2) per ln(5-x) függvényhez"
      style={{ maxWidth }}
    >
      <text x={270} y={22} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={DARK_INDIGO}>
        f(x) = √(x + 2) / ln(5 − x)  kikötéseinek metszete
      </text>

      {/* 1. sáv: x >= -2 */}
      <text x={14} y={58} fontSize={11.5} fontWeight={700} fill={DARK_PURPLE}>
        1. x ≥ −2
      </text>
      <line x1={px(-2)} y1={54} x2={xMax} y2={54} stroke={PURPLE} strokeWidth={3.5} />
      <circle cx={px(-2)} cy={54} r={4.5} fill={PURPLE} />

      {/* 2. sáv: x < 5 */}
      <text x={14} y={92} fontSize={11.5} fontWeight={700} fill={DARK_EMERALD}>
        2. x &lt; 5
      </text>
      <line x1={xMin} y1={88} x2={px(5)} y2={88} stroke={EMERALD} strokeWidth={3.5} />
      <circle cx={px(5)} cy={88} r={4.5} fill="#ffffff" stroke={EMERALD} strokeWidth={2.2} />

      {/* 3. sáv: x ≠ 4 (ln(5-x) ≠ 0) */}
      <text x={14} y={126} fontSize={11.5} fontWeight={700} fill={DARK_ROSE}>
        3. x ≠ 4
      </text>
      <line x1={xMin} y1={122} x2={px(4) - 5} y2={122} stroke={ROSE} strokeWidth={2.5} strokeDasharray="6,4" />
      <line x1={px(4) + 5} y1={122} x2={xMax} y2={122} stroke={ROSE} strokeWidth={2.5} strokeDasharray="6,4" />
      <circle cx={px(4)} cy={122} r={4.5} fill="#ffffff" stroke={ROSE} strokeWidth={2.2} />

      {/* Függőleges segédvonalak a kritikus pontoknál */}
      {[-2, 4, 5].map((xv) => (
        <line key={`g${xv}`} x1={px(xv)} y1={42} x2={px(xv)} y2={176} stroke={MUTED} strokeWidth={1} strokeDasharray="3,3" />
      ))}

      {/* Közös számegyenes + metszet */}
      <line x1={xMin - 8} y1={168} x2={xMax + 12} y2={168} stroke={SLATE} strokeWidth={1.8} />
      <polygon points={`${xMax + 16},168 ${xMax + 8},164 ${xMax + 8},172`} fill={SLATE} />
      {ticks.map((t) => (
        <g key={`t${t}`}>
          <line x1={px(t)} y1={163} x2={px(t)} y2={173} stroke={SLATE} strokeWidth={1.3} />
          <text x={px(t)} y={190} textAnchor="middle" fontSize={11} fill={SLATE}>
            {String(t).replace('-', '−')}
          </text>
        </g>
      ))}

      {/* Metszet kiemelése a tengelyen: [-2; 4) ∪ (4; 5) */}
      <line x1={px(-2)} y1={168} x2={px(4) - 5} y2={168} stroke={INDIGO} strokeWidth={6} />
      <line x1={px(4) + 5} y1={168} x2={px(5) - 5} y2={168} stroke={INDIGO} strokeWidth={6} />
      <circle cx={px(-2)} cy={168} r={5} fill={INDIGO} />
      <circle cx={px(4)} cy={168} r={5} fill="#ffffff" stroke={INDIGO} strokeWidth={2.4} />
      <circle cx={px(5)} cy={168} r={5} fill="#ffffff" stroke={INDIGO} strokeWidth={2.4} />

      {/* Eredmény doboz */}
      <rect x={120} y={205} width={300} height={30} rx={8} fill={INDIGO_BG} stroke={INDIGO} strokeWidth={1.4} />
      <text x={270} y={225} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_INDIGO}>
        D
        <tspan dy={3} fontSize={9.5}>
          f
        </tspan>
        <tspan dy={-3}> = [−2; 4) ∪ (4; 5) = [−2; 5) \ {'{'}4{'}'}</tspan>
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. Két függvény egyenlősége: (x² − 1)/(x − 1) vs x + 1
// ─────────────────────────────────────────────────────────────

export function FunctionEqualityFigure({ maxWidth = 540 }: { maxWidth?: number }) {
  // Bal grafikon origó: (125, 134), skála 26
  const sc = 24;
  const lOx = 122;
  const lOy = 142;
  const rOx = 412;
  const rOy = 142;

  return (
    <svg viewBox="0 0 540 228" role="img" aria-label="Két függvény egyenlősége: a lyukas egyenes nem egyenlő a teljes egyenessel" style={{ maxWidth }}>
      {/* Bal panel: f(x) = (x² - 1)/(x - 1) */}
      <rect x={8} y={8} width={236} height={212} rx={12} fill="#f8fafc" stroke={PURPLE} strokeWidth={1.5} />
      <text x={126} y={29} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_PURPLE}>
        f(x) = (x² − 1) / (x − 1)
      </text>
      <text x={126} y={46} textAnchor="middle" fontSize={11} fill={ROSE} fontWeight={700}>
        D
        <tspan dy={2.5} fontSize={8.5}>
          f
        </tspan>
        <tspan dy={-2.5}> = ℝ \ {'{'}1{'}'} (lyukas pont!)</tspan>
      </text>

      {/* Tengelyek bal */}
      <line x1={38} y1={lOy} x2={216} y2={lOy} stroke={SLATE} strokeWidth={1.3} />
      <line x1={lOx} y1={194} x2={lOx} y2={62} stroke={SLATE} strokeWidth={1.3} />
      {/* Egyenes y = x + 1 */}
      <line x1={lOx - 2.4 * sc} y1={lOy + 1.4 * sc} x2={lOx + 2.4 * sc} y2={lOy - 3.4 * sc} stroke={PURPLE} strokeWidth={2.4} />
      {/* Üres karika (1; 2) */}
      <line x1={lOx + sc} y1={lOy - 2 * sc} x2={lOx + sc} y2={lOy} stroke={ROSE} strokeWidth={1.2} strokeDasharray="3,3" />
      <circle cx={lOx + sc} cy={lOy - 2 * sc} r={5.5} fill="#ffffff" stroke={ROSE} strokeWidth={2.4} />
      <text x={lOx + sc + 9} y={lOy - 2 * sc + 4} fontSize={11} fontWeight={700} fill={ROSE}>
        (1; 2) hiányzik
      </text>
      <text x={lOx + sc} y={lOy + 14} textAnchor="middle" fontSize={10.5} fill={ROSE} fontWeight={700}>
        1
      </text>

      {/* Középső jel: f ≠ g */}
      <circle cx={270} cy={114} r={20} fill={ROSE_BG} stroke={ROSE} strokeWidth={1.8} />
      <text x={270} y={120} textAnchor="middle" fontSize={15} fontWeight={700} fill={DARK_ROSE}>
        f ≠ g
      </text>

      {/* Jobb panel: g(x) = x + 1 */}
      <rect x={296} y={8} width={236} height={212} rx={12} fill="#f8fafc" stroke={EMERALD} strokeWidth={1.5} />
      <text x={414} y={29} textAnchor="middle" fontSize={13} fontWeight={700} fill={DARK_EMERALD}>
        g(x) = x + 1
      </text>
      <text x={414} y={46} textAnchor="middle" fontSize={11} fill={DARK_EMERALD} fontWeight={700}>
        D
        <tspan dy={2.5} fontSize={8.5}>
          g
        </tspan>
        <tspan dy={-2.5}> = ℝ (teljes egyenes)</tspan>
      </text>

      {/* Tengelyek jobb */}
      <line x1={326} y1={rOy} x2={504} y2={rOy} stroke={SLATE} strokeWidth={1.3} />
      <line x1={rOx} y1={194} x2={rOx} y2={62} stroke={SLATE} strokeWidth={1.3} />
      {/* Egyenes y = x + 1 */}
      <line x1={rOx - 2.4 * sc} y1={rOy + 1.4 * sc} x2={rOx + 2.4 * sc} y2={rOy - 3.4 * sc} stroke={EMERALD} strokeWidth={2.4} />
      {/* Teli pont (1; 2) */}
      <line x1={rOx + sc} y1={rOy - 2 * sc} x2={rOx + sc} y2={rOy} stroke={EMERALD} strokeWidth={1.2} strokeDasharray="3,3" />
      <circle cx={rOx + sc} cy={rOy - 2 * sc} r={4.5} fill={EMERALD} />
      <text x={rOx + sc + 9} y={rOy - 2 * sc + 4} fontSize={11} fontWeight={700} fill={DARK_EMERALD}>
        (1; 2) része
      </text>
      <text x={rOx + sc} y={rOy + 14} textAnchor="middle" fontSize={10.5} fill={DARK_EMERALD} fontWeight={700}>
        1
      </text>
    </svg>
  );
}
