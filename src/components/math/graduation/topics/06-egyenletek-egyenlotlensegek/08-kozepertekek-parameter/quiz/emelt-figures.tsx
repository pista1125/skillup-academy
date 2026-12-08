/** 6.8 Közepek közötti egyenlőtlenségek, paraméteres feladatok – emelt kvíz segédábrái (megoldást nem árulják el, magyar derékszög). */

const INDIGO = '#4f46e5';
const INDIGO_BG = '#e0e7ff';
const SLATE = '#334155';
const MUTED = '#64748b';
const TEAL = '#0d9488';
const TEAL_BG = '#ccfbf1';
const PURPLE = '#7c3aed';
const LILAC = '#ede9fe';
const ROSE = '#e11d48';
const AMBER = '#d97706';
const AMBER_BG = '#fef3c7';
const GRID = '#e2e8f0';

// ─────────────────────────────────────────────────────────────
// 1. Thálesz-félkörös vázlat (a és b szeletek, m = ?, r = ?)
// ─────────────────────────────────────────────────────────────

export function QuizThalesSketch({ aLabel = 'a', bLabel = 'b' }: { aLabel?: string; bLabel?: string }) {
  const W = 380;
  const H = 176;
  const Ax = 44;
  const Bx = 336;
  const Ox = 190;
  const baseY = 148;
  const R = 146;
  const Tx = 117; // a = 73, b = 219 (1:3)
  const m = Math.sqrt(73 * 219); // 126.44
  const Cx = Tx;
  const Cy = baseY - m; // 21.56

  // Magyar derékszög C-nél
  const rC = 14;
  const c1x = Cx + rC * -0.5;
  const c1y = Cy + rC * 0.866;
  const c2x = Cx + rC * 0.866;
  const c2y = Cy + rC * 0.5;
  const dotCx = Cx + rC * 0.52 * (0.366 / 1.414);
  const dotCy = Cy + rC * 0.52 * (1.366 / 1.414);

  // Magyar derékszög T-nél
  const rT = 13;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label="Thálesz-félkör vázlat a és b szeletekkel, derékszögű háromszöggel és ismeretlen magassággal"
    >
      <path
        d={`M ${Ax} ${baseY} A ${R} ${R} 0 0 1 ${Bx} ${baseY}`}
        fill={INDIGO_BG}
        fillOpacity={0.35}
        stroke={INDIGO}
        strokeWidth={1.8}
      />
      <line x1={Ax} y1={baseY} x2={Tx} y2={baseY} stroke={TEAL} strokeWidth={3.2} />
      <line x1={Tx} y1={baseY} x2={Bx} y2={baseY} stroke={PURPLE} strokeWidth={3.2} />
      <line x1={Ax} y1={baseY} x2={Cx} y2={Cy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={Bx} y1={baseY} x2={Cx} y2={Cy} stroke={SLATE} strokeWidth={1.4} />
      <line x1={Ox} y1={baseY} x2={Cx} y2={Cy} stroke={INDIGO} strokeWidth={1.8} strokeDasharray="4 3" />
      <line x1={Tx} y1={baseY} x2={Cx} y2={Cy} stroke={ROSE} strokeWidth={2.2} />

      {/* Magyar derékszög C-nél */}
      <path
        d={`M ${c1x.toFixed(1)} ${c1y.toFixed(1)} A ${rC} ${rC} 0 0 0 ${c2x.toFixed(1)} ${c2y.toFixed(1)}`}
        fill="none"
        stroke={SLATE}
        strokeWidth={1.3}
      />
      <circle cx={dotCx} cy={dotCy} r={2.2} fill={SLATE} />

      {/* Magyar derékszög T-nél */}
      <path d={`M ${Tx} ${baseY - rT} A ${rT} ${rT} 0 0 1 ${Tx + rT} ${baseY}`} fill="none" stroke={ROSE} strokeWidth={1.3} />
      <circle cx={Tx + 5.3} cy={baseY - 5.3} r={2.2} fill={ROSE} />

      <circle cx={Ox} cy={baseY} r={3} fill={SLATE} />
      <circle cx={Tx} cy={baseY} r={3} fill={SLATE} />
      <circle cx={Cx} cy={Cy} r={3} fill={SLATE} />

      <text x={(Ax + Tx) / 2} y={baseY + 17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TEAL}>
        {aLabel}
      </text>
      <text x={(Tx + Bx) / 2 + 12} y={baseY + 17} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PURPLE}>
        {bLabel}
      </text>
      <text x={Tx - 18} y={(baseY + Cy) / 2 + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={ROSE}>
        m = ?
      </text>
      <text x={(Ox + Cx) / 2 + 24} y={(baseY + Cy) / 2} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={INDIGO}>
        r = ?
      </text>
      <text x={Ox} y={baseY + 16} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={SLATE}>
        O
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Fal melletti téglalap alakú kert vázlata (magyar derékszöggel)
// ─────────────────────────────────────────────────────────────

export function QuizRectFenceSketch({ fenceLabel = 'Kerítés: a + 2b = L' }: { fenceLabel?: string }) {
  const W = 380;
  const H = 166;
  const rx = 86;
  const ry = 44;
  const rw = 208;
  const rh = 86;
  const rc = 14;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label="Fal melletti téglalap alakú kert vázlata, három kerített oldallal és ismeretlen maximális területtel"
    >
      {/* Fal felül */}
      <rect x={54} y={24} width={272} height={20} fill="#e2e8f0" stroke={SLATE} strokeWidth={1.4} />
      {[70, 96, 122, 148, 174, 200, 226, 252, 278, 304].map((x) => (
        <line key={x} x1={x} y1={24} x2={x - 10} y2={44} stroke={MUTED} strokeWidth={1} />
      ))}
      <text x={W / 2} y={17} textAnchor="middle" fontSize={11} fontWeight={700} fill={SLATE}>
        Meglévő fal (ide nem kell kerítés)
      </text>

      {/* Téglalap kert */}
      <rect x={rx} y={ry} width={rw} height={rh} fill={TEAL_BG} fillOpacity={0.55} stroke="none" />
      {/* 3 kerített oldal */}
      <polyline
        points={`${rx},${ry} ${rx},${ry + rh} ${rx + rw},${ry + rh} ${rx + rw},${ry}`}
        fill="none"
        stroke={TEAL}
        strokeWidth={2.6}
      />

      {/* Magyar derékszög a bal alsó sarokban */}
      <path d={`M ${rx} ${ry + rh - rc} A ${rc} ${rc} 0 0 1 ${rx + rc} ${ry + rh}`} fill="none" stroke={TEAL} strokeWidth={1.4} />
      <circle cx={rx + 5.6} cy={ry + rh - 5.6} r={2.2} fill={TEAL} />

      <text x={rx - 14} y={ry + rh / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>
        b
      </text>
      <text x={rx + rw + 14} y={ry + rh / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>
        b
      </text>
      <text x={W / 2} y={ry + rh + 17} textAnchor="middle" fontSize={12} fontWeight={700} fill={TEAL}>
        a
      </text>
      <text x={W / 2} y={ry + rh / 2 - 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="#115e59">
        T = a · b = ? (max)
      </text>
      <text x={W / 2} y={ry + rh / 2 + 14} textAnchor="middle" fontSize={10.5} fill={SLATE}>
        {fenceLabel}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Felül nyitott négyzet alapú tartály / doboz vázlata
// ─────────────────────────────────────────────────────────────

export function QuizOpenBoxSketch({ volumeLabel = 'V = x² · h adott' }: { volumeLabel?: string }) {
  const W = 380;
  const H = 166;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label="Négyzet alapú téglatest vázlata x alapéllel és h magassággal, ismeretlen minimális felszínnel"
    >
      {/* Hátsó élek */}
      <line x1={136} y1={54} x2={136} y2={114} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={104} y1={132} x2={136} y2={114} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={136} y1={114} x2={244} y2={114} stroke={MUTED} strokeWidth={1.2} strokeDasharray="4 3" />

      {/* Elülső és jobb oldallap */}
      <polygon points="104,72 212,72 212,132 104,132" fill={INDIGO_BG} fillOpacity={0.55} stroke={INDIGO} strokeWidth={2} />
      <polygon points="212,72 244,54 244,114 212,132" fill={LILAC} fillOpacity={0.75} stroke={INDIGO} strokeWidth={2} />
      {/* Nyitott felső perem */}
      <polyline points="104,72 136,54 244,54" fill="none" stroke={INDIGO} strokeWidth={1.8} />

      {/* Feliratok */}
      <text x={158} y={148} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        x
      </text>
      <text x={236} y={136} textAnchor="middle" fontSize={12} fontWeight={700} fill={INDIGO}>
        x
      </text>
      <text x={256} y={88} textAnchor="middle" fontSize={12} fontWeight={700} fill={PURPLE}>
        h
      </text>
      <text x={W / 2} y={24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={SLATE}>
        {volumeLabel}   |   A = ? (min)
      </text>
      <text x={158} y={106} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={SLATE}>
        négyzet alap
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. Paraméteres egyenlet / egyenlőtlenség kiemelő kártya
// ─────────────────────────────────────────────────────────────

export function QuizParametricEqCard({ expr, goal }: { expr: string; goal: string }) {
  const W = 400;
  const H = 104;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label={`Paraméteres feladat: ${expr}, feltétel: ${goal}`}
    >
      <rect x={10} y={10} width={380} height={84} rx={12} fill={AMBER_BG} fillOpacity={0.55} stroke={AMBER} strokeWidth={1.6} />
      <text x={W / 2} y={44} textAnchor="middle" fontSize={14} fontWeight={700} fill={SLATE}>
        {expr}
      </text>
      <rect x={44} y={56} width={312} height={26} rx={7} fill="#ffffff" stroke={GRID} strokeWidth={1.2} />
      <text x={W / 2} y={73} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={AMBER}>
        Feltétel: {goal}
      </text>
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. Grafikus paramétervizsgálat vázlat: W-görbe és y = p egyenes
// ─────────────────────────────────────────────────────────────

export function QuizGraphSweepSketch({ peakLabel = 'h', funcLabel = 'y = f(x)' }: { peakLabel?: string; funcLabel?: string }) {
  const W = 380;
  const H = 176;
  const ox = 190;
  const oy = 144;
  const sx = 34;
  const sy = 20;
  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = -2.85 + (5.7 * i) / 80;
    const y = Math.abs(x * x - 4);
    if (y <= 5.2) {
      pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
    }
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full max-w-md mx-auto block"
      role="img"
      aria-label="Függvénygrafikon és vízszintes y = p egyenes vázlata a metszéspontok számának meghatározásához"
    >
      {/* Tengelyek */}
      <line x1={48} y1={oy} x2={336} y2={oy} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`340,${oy} 331,${oy - 3.5} 331,${oy + 3.5}`} fill={SLATE} />
      <text x={348} y={oy + 4} fontSize={10.5} fontWeight={700} fill={SLATE}>
        x
      </text>

      <line x1={ox} y1={164} x2={ox} y2={22} stroke={SLATE} strokeWidth={1.5} />
      <polygon points={`${ox},18 ${ox - 3.5},27 ${ox + 3.5},27`} fill={SLATE} />
      <text x={ox - 12} y={24} fontSize={10.5} fontWeight={700} fill={SLATE}>
        y
      </text>

      {/* Görbe */}
      <polyline points={pts.join(' ')} fill="none" stroke={INDIGO} strokeWidth={2.4} />

      {/* Vízszintes y = p szaggatott egyenes */}
      <line x1={62} y1={toY(2.2)} x2={322} y2={toY(2.2)} stroke={ROSE} strokeWidth={1.5} strokeDasharray="5 3" />
      <text x={326} y={toY(2.2) + 4} fontSize={10.5} fontWeight={700} fill={ROSE}>
        y = p
      </text>

      {/* Csúcspont jelölés */}
      <circle cx={ox} cy={toY(4)} r={3.5} fill={PURPLE} />
      <text x={ox + 12} y={toY(4) - 4} fontSize={10.5} fontWeight={700} fill={PURPLE}>
        {peakLabel}
      </text>

      <text x={82} y={36} fontSize={11} fontWeight={700} fill={INDIGO}>
        {funcLabel}
      </text>
      <text x={W / 2} y={168} textAnchor="middle" fontSize={10} fill={MUTED}>
        Metszéspontok száma = megoldások száma (?)
      </text>
    </svg>
  );
}
