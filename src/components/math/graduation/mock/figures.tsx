import { useId } from 'react';

/**
 * A próbaérettségik ábrái (SVG, legfeljebb 480 px szélesek).
 * A feladathoz tartozó ábra nem árulhatja el a választ; a megoldásábrák csak a javításkor látszanak.
 */
const INK = '#334155';
const GRID = '#e2e8f0';
const ACCENT = '#7c3aed';
const FILL = 'rgba(167,139,250,0.25)';

/** Koordináta-rendszer függvénygörbékkel, satírozott tartománnyal, körökkel, szakaszokkal és pontokkal. */
export function Plot({
  x: [x0, x1],
  y: [y0, y1],
  unit = 34,
  unitY = unit,
  curves = [],
  shade,
  circles = [],
  segments = [],
  points = [],
  unitDx = 0,
  label = 'koordináta-rendszer',
}: {
  x: [number, number];
  y: [number, number];
  unit?: number;
  /** az y tengely egysége, ha eltér az x tengelyétől (körrel együtt ne használd) */
  unitY?: number;
  curves?: { f: (x: number) => number; from?: number; to?: number; color?: string; dashed?: boolean }[];
  /** a görbe és az x tengely (vagy a `g` görbe) közötti satírozott terület */
  shade?: { f: (x: number) => number; g?: (x: number) => number; from: number; to: number };
  circles?: { x: number; y: number; r: number }[];
  segments?: { a: [number, number]; b: [number, number]; dashed?: boolean; color?: string }[];
  points?: { x: number; y: number; name?: string; dx?: number; dy?: number }[];
  /** az x tengely „1” feliratának eltolása, ha görbe menne át rajta */
  unitDx?: number;
  label?: string;
}) {
  const id = useId().replace(/:/g, '');
  const pad = 16;
  const W = (x1 - x0) * unit + 2 * pad;
  const H = (y1 - y0) * unitY + 2 * pad;
  const X = (v: number) => pad + (v - x0) * unit;
  const Y = (v: number) => pad + (y1 - v) * unitY;
  const sample = (f: (x: number) => number, a: number, b: number) =>
    Array.from({ length: 241 }, (_, i) => a + ((b - a) * i) / 240).map((t) => `${X(t).toFixed(2)},${Y(f(t)).toFixed(2)}`);
  const ints = (a: number, b: number) => Array.from({ length: Math.floor(b) - Math.ceil(a) + 1 }, (_, i) => Math.ceil(a) + i);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label={label}>
      <defs>
        <clipPath id={`c${id}`}>
          <rect x={pad} y={pad} width={W - 2 * pad} height={H - 2 * pad} />
        </clipPath>
      </defs>
      {ints(x0, x1).map((v) => (
        <line key={`v${v}`} x1={X(v)} x2={X(v)} y1={pad} y2={H - pad} stroke={GRID} />
      ))}
      {ints(y0, y1).map((v) => (
        <line key={`h${v}`} x1={pad} x2={W - pad} y1={Y(v)} y2={Y(v)} stroke={GRID} />
      ))}
      {shade && (
        <polygon points={[...sample(shade.f, shade.from, shade.to), ...sample(shade.g ?? (() => 0), shade.from, shade.to).reverse()].join(' ')} fill={FILL} />
      )}
      <line x1={pad - 6} x2={W - 8} y1={Y(0)} y2={Y(0)} stroke={INK} strokeWidth="1.5" />
      <polygon points={`${W - 2},${Y(0)} ${W - 10},${Y(0) - 4} ${W - 10},${Y(0) + 4}`} fill={INK} />
      <line x1={X(0)} x2={X(0)} y1={H - pad + 6} y2={8} stroke={INK} strokeWidth="1.5" />
      <polygon points={`${X(0)},2 ${X(0) - 4},10 ${X(0) + 4},10`} fill={INK} />
      <text x={W - 10} y={Y(0) - 8} fontSize="13" fontStyle="italic" fill={INK} textAnchor="middle">
        x
      </text>
      <text x={X(0) + 12} y={13} fontSize="13" fontStyle="italic" fill={INK} textAnchor="middle">
        y
      </text>
      <text x={X(1) + unitDx} y={Y(0) + 15} fontSize="12" fill={INK} textAnchor="middle">
        1
      </text>
      <text x={X(0) - 8} y={Y(1) + 4} fontSize="12" fill={INK} textAnchor="middle">
        1
      </text>
      <g clipPath={`url(#c${id})`} fill="none" strokeWidth="2.4">
        {curves.map((c, i) => (
          <polyline key={i} points={sample(c.f, c.from ?? x0, c.to ?? x1).join(' ')} stroke={c.color ?? ACCENT} strokeDasharray={c.dashed ? '6 4' : undefined} />
        ))}
        {circles.map((c, i) => (
          <circle key={i} cx={X(c.x)} cy={Y(c.y)} r={c.r * unit} stroke="#0284c7" strokeWidth="2" />
        ))}
        {segments.map((s, i) => (
          <line
            key={i}
            x1={X(s.a[0])}
            y1={Y(s.a[1])}
            x2={X(s.b[0])}
            y2={Y(s.b[1])}
            stroke={s.color ?? ACCENT}
            strokeWidth="2"
            strokeDasharray={s.dashed ? '6 4' : undefined}
          />
        ))}
      </g>
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={X(p.x)} cy={Y(p.y)} r="3.6" fill={INK} />
          {p.name && (
            <text x={X(p.x) + (p.dx ?? 8)} y={Y(p.y) + (p.dy ?? -8)} fontSize="14" fontWeight="bold" fill={INK} textAnchor="middle">
              {p.name}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

export interface VennCounts {
  a: number;
  b: number;
  c: number;
  ab: number;
  ac: number;
  bc: number;
  abc: number;
  none: number;
}

/** Háromhalmazos Venn-diagram feliratokkal; a `values` (ha van) a nyolc tartomány elemszáma. */
export function VennThree({ names, values }: { names: [string, string, string]; values?: VennCounts }) {
  const spots: [keyof VennCounts, number, number][] = [
    ['a', 104, 118],
    ['b', 276, 118],
    ['c', 190, 258],
    ['ab', 190, 98],
    ['ac', 137, 190],
    ['bc', 243, 190],
    ['abc', 190, 162],
    ['none', 344, 296],
  ];
  return (
    <svg viewBox="0 0 380 320" className="w-full h-auto" role="img" aria-label="háromhalmazos Venn-diagram">
      <rect x="4" y="4" width="372" height="312" rx="10" fill="none" stroke={INK} strokeWidth="1.5" />
      <g fillOpacity="0.16" strokeWidth="2">
        <circle cx="142" cy="126" r="78" fill="#7c3aed" stroke="#7c3aed" />
        <circle cx="238" cy="126" r="78" fill="#0284c7" stroke="#0284c7" />
        <circle cx="190" cy="212" r="78" fill="#059669" stroke="#059669" />
      </g>
      <g fontSize="14" fontWeight="bold" textAnchor="middle">
        <text x="80" y="36" fill="#6d28d9">
          {names[0]}
        </text>
        <text x="300" y="36" fill="#0369a1">
          {names[1]}
        </text>
        <text x="190" y="308" fill="#047857">
          {names[2]}
        </text>
      </g>
      {values &&
        spots.map(([k, x, y]) => (
          <text key={k} x={x} y={y} fontSize="18" fontWeight="bold" textAnchor="middle" fill={INK}>
            {values[k]}
          </text>
        ))}
    </svg>
  );
}

/** Dobozdiagram egész beosztású számegyenes fölött. */
export function BoxPlot({ min, q1, med, q3, max, to }: { min: number; q1: number; med: number; q3: number; max: number; to: number }) {
  const X = (v: number) => 30 + (v * 340) / to;
  return (
    <svg viewBox="0 0 400 130" className="w-full h-auto" role="img" aria-label="dobozdiagram">
      <g stroke={INK} strokeWidth="2">
        <line x1={X(min)} x2={X(q1)} y1="45" y2="45" />
        <line x1={X(q3)} x2={X(max)} y1="45" y2="45" />
        <line x1={X(min)} x2={X(min)} y1="32" y2="58" />
        <line x1={X(max)} x2={X(max)} y1="32" y2="58" />
        <rect x={X(q1)} y="22" width={X(q3) - X(q1)} height="46" fill={FILL} />
        <line x1={X(med)} x2={X(med)} y1="22" y2="68" stroke={ACCENT} strokeWidth="3" />
        <line x1="18" x2="386" y1="92" y2="92" strokeWidth="1.5" />
      </g>
      {Array.from({ length: to + 1 }, (_, i) => (
        <g key={i}>
          <line x1={X(i)} x2={X(i)} y1="87" y2="97" stroke={INK} strokeWidth="1.5" />
          <text x={X(i)} y="114" fontSize="13" textAnchor="middle" fill={INK}>
            {i}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Csonka kúp alakú pohár a belső méreteivel. */
export function CupFigure() {
  return (
    <svg viewBox="0 0 310 290" className="w-full h-auto" role="img" aria-label="csonka kúp alakú pohár">
      <path d="M 50 60 L 72 250 A 66 15 0 0 0 204 250 L 226 60" fill="rgba(167,139,250,0.18)" stroke={INK} strokeWidth="2" />
      <path d="M 72 250 A 66 15 0 0 1 204 250" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="5 4" />
      <ellipse cx="138" cy="60" rx="88" ry="20" fill="#ede9fe" stroke={INK} strokeWidth="2" />
      <line x1="50" x2="226" y1="60" y2="60" stroke={ACCENT} strokeWidth="1.8" />
      <text x="138" y="55" fontSize="15" fontWeight="bold" textAnchor="middle" fill={INK}>
        8 cm
      </text>
      <line x1="72" x2="204" y1="250" y2="250" stroke={ACCENT} strokeWidth="1.8" />
      <text x="138" y="229" fontSize="15" fontWeight="bold" textAnchor="middle" fill={INK}>
        6 cm
      </text>
      <g stroke="#94a3b8" strokeWidth="1.2">
        <line x1="230" x2="256" y1="60" y2="60" />
        <line x1="208" x2="256" y1="250" y2="250" />
        <line x1="248" x2="248" y1="66" y2="244" />
      </g>
      <polygon points="248,60 244,69 252,69" fill="#94a3b8" />
      <polygon points="248,250 244,241 252,241" fill="#94a3b8" />
      <text x="256" y="160" fontSize="15" fontWeight="bold" fill={INK}>
        10 cm
      </text>
    </svg>
  );
}

/** ABCD húrnégyszög a körülírt körrel (vázlat; AB = 7, BC = 8, CD = 15, a kör sugara 13/√3). */
export function CyclicQuadFigure() {
  type P = [number, number];
  const R = 125;
  const c = 155;
  const arc = (chord: number) => 2 * Math.asin(Math.min(1, chord / ((2 * 13) / Math.sqrt(3))));
  // A-ból az óramutató járásával megegyezően: B, C, a másik irányban D
  const tA = Math.PI * 0.98;
  const dirs = { A: tA, B: tA - arc(7), C: tA - arc(7) - arc(8), D: tA + arc(7) };
  const at = (t: number, rr = R): P => [c + rr * Math.cos(t), c - rr * Math.sin(t)];
  const [A, B, C, D] = [at(dirs.A), at(dirs.B), at(dirs.C), at(dirs.D)];
  const unit = (p: P, q: P): P => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    return [(q[0] - p[0]) / l, (q[1] - p[1]) / l];
  };
  const u = unit(B, A);
  const v = unit(B, C);
  const bl = Math.hypot(u[0] + v[0], u[1] + v[1]);
  const sides: [P, P, string][] = [
    [A, B, '7'],
    [B, C, '8'],
    [C, D, '15'],
  ];
  return (
    <svg viewBox="0 0 310 310" className="w-full h-auto" role="img" aria-label="ABCD húrnégyszög">
      <circle cx={c} cy={c} r={R} fill="none" stroke="#94a3b8" strokeWidth="1.5" />
      <polygon points={[A, B, C, D].map((p) => p.join(',')).join(' ')} fill="rgba(167,139,250,0.18)" stroke={INK} strokeWidth="2" />
      <path
        d={`M ${B[0] + u[0] * 26} ${B[1] + u[1] * 26} A 26 26 0 0 0 ${B[0] + v[0] * 26} ${B[1] + v[1] * 26}`}
        fill="none"
        stroke={ACCENT}
        strokeWidth="1.8"
      />
      <text x={B[0] + ((u[0] + v[0]) / bl) * 44} y={B[1] + ((u[1] + v[1]) / bl) * 44 + 5} fontSize="14" fontWeight="bold" textAnchor="middle" fill={ACCENT}>
        120°
      </text>
      {sides.map(([p, q, s]) => {
        // a felirat az oldal belső (a négyszög felőli) oldalára kerül
        const m: P = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
        const w = unit([c, c], m);
        return (
          <text key={s} x={m[0] - w[0] * 14} y={m[1] - w[1] * 14 + 5} fontSize="16" fontWeight="bold" textAnchor="middle" fill={INK}>
            {s}
          </text>
        );
      })}
      {(['A', 'B', 'C', 'D'] as const).map((k) => {
        const [x, y] = at(dirs[k], R + 15);
        return (
          <text key={k} x={x} y={y + 5} fontSize="16" fontWeight="bold" textAnchor="middle" fill={INK}>
            {k}
          </text>
        );
      })}
    </svg>
  );
}

/** Egymásba írt szabályos háromszögek (mindig az oldalfelező pontok adják a következőt). */
export function NestedTriangles() {
  type P = [number, number];
  const m = (p: P, q: P): P => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const list: P[][] = [
    [
      [20, 262],
      [300, 262],
      [160, 262 - 140 * Math.sqrt(3)],
    ],
  ];
  for (let i = 0; i < 4; i++) {
    const [a, b, d] = list[i];
    list.push([m(a, b), m(b, d), m(d, a)]);
  }
  return (
    <svg viewBox="0 0 320 290" className="w-full h-auto" role="img" aria-label="egymásba írt szabályos háromszögek">
      {list.map((t, i) => (
        <polygon key={i} points={t.map((p) => p.join(',')).join(' ')} fill={i % 2 ? '#ffffff' : '#c4b5fd'} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      ))}
      <text x="160" y="282" fontSize="15" fontWeight="bold" textAnchor="middle" fill={INK}>
        8 cm
      </text>
    </svg>
  );
}

/** Egyenes körkúp tengelymetszete a beleírt hengerrel; r és m jelöli a henger ismeretlen adatait. */
export function ConeCylinderFigure() {
  // 1 cm = 20 px; a vázlaton a henger sugara 3 cm, magassága 6 cm (nem a szélsőérték)
  return (
    <svg viewBox="0 0 330 290" className="w-full h-auto" role="img" aria-label="a kúp és a beleírt henger tengelymetszete">
      <polygon points="20,256 260,256 140,16" fill="rgba(167,139,250,0.15)" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <rect x="80" y="136" width="120" height="120" fill="rgba(2,132,199,0.18)" stroke="#0284c7" strokeWidth="2" />
      <line x1="140" x2="140" y1="16" y2="256" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="6 4" />
      <text x="168" y="152" fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle" fill="#0369a1">
        r
      </text>
      <text x="188" y="204" fontSize="16" fontStyle="italic" fontWeight="bold" textAnchor="middle" fill="#0369a1">
        m
      </text>
      <text x="80" y="277" fontSize="15" fontWeight="bold" textAnchor="middle" fill={INK}>
        6 cm
      </text>
      <g stroke="#94a3b8" strokeWidth="1.2">
        <line x1="20" x2="20" y1="258" y2="284" />
        <line x1="140" x2="140" y1="258" y2="284" />
        <line x1="26" x2="56" y1="272" y2="272" />
        <line x1="104" x2="134" y1="272" y2="272" />
        <line x1="146" x2="284" y1="16" y2="16" />
        <line x1="264" x2="284" y1="256" y2="256" />
        <line x1="276" x2="276" y1="22" y2="250" />
      </g>
      <g fill="#94a3b8">
        <polygon points="20,272 29,268 29,276" />
        <polygon points="140,272 131,268 131,276" />
        <polygon points="276,16 272,25 280,25" />
        <polygon points="276,256 272,247 280,247" />
      </g>
      <text x="284" y="142" fontSize="15" fontWeight="bold" fill={INK}>
        12 cm
      </text>
    </svg>
  );
}

/** Oszlopdiagram: hány tag hány könyvet olvasott. */
export function BookChart({ counts }: { counts: number[] }) {
  const yMax = Math.max(...counts) + 1;
  const Y = (v: number) => 220 - (v * 180) / yMax;
  return (
    <svg viewBox="0 0 400 270" className="w-full h-auto" role="img" aria-label="oszlopdiagram: a tagok száma az elolvasott könyvek száma szerint">
      {Array.from({ length: yMax + 1 }, (_, i) => (
        <g key={i}>
          <line x1="46" x2="390" y1={Y(i)} y2={Y(i)} stroke={GRID} />
          <text x="38" y={Y(i) + 4} fontSize="13" textAnchor="end" fill={INK}>
            {i}
          </text>
        </g>
      ))}
      {counts.map((c, i) => (
        <g key={i}>
          <rect x={60 + i * 55} y={Y(c)} width="34" height={Y(0) - Y(c)} fill="#a78bfa" stroke={ACCENT} />
          <text x={77 + i * 55} y="238" fontSize="13" textAnchor="middle" fill={INK}>
            {i}
          </text>
        </g>
      ))}
      <line x1="46" x2="46" y1="30" y2="220" stroke={INK} strokeWidth="1.5" />
      <line x1="46" x2="390" y1="220" y2="220" stroke={INK} strokeWidth="1.5" />
      <text x="14" y="18" fontSize="13" fontWeight="bold" fill={INK}>
        tagok száma
      </text>
      <text x="218" y="262" fontSize="13" fontWeight="bold" textAnchor="middle" fill={INK}>
        elolvasott könyvek száma
      </text>
    </svg>
  );
}

type Pt = [number, number];
const poly = (...ps: Pt[]) => ps.map((p) => p.join(',')).join(' ');
const Label = ({ x, y, children, color = INK }: { x: number; y: number; children: string; color?: string }) => (
  <text x={x} y={y} fontSize="15" fontWeight="bold" textAnchor="middle" fill={color}>
    {children}
  </text>
);

/** Falnak támasztott létra (hossza 6,5 m, az alja 2,5 m-re van a faltól). */
export function LadderFigure() {
  return (
    <svg viewBox="0 0 250 270" className="w-full h-auto" role="img" aria-label="falnak támasztott létra">
      <rect x="180" y="10" width="16" height="230" fill="#cbd5e1" />
      <line x1="20" x2="230" y1="240" y2="240" stroke={INK} strokeWidth="2" />
      <line x1="180" x2="180" y1="10" y2="240" stroke={INK} strokeWidth="2" />
      <line x1="95" x2="180" y1="240" y2="36" stroke={ACCENT} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M 180 222 A 18 18 0 0 0 162 240" fill="none" stroke={INK} strokeWidth="1.5" />
      <circle cx="173" cy="233" r="1.8" fill={INK} />
      <Label x={108} y={134}>6,5 m</Label>
      <Label x={138} y={260}>2,5 m</Label>
    </svg>
  );
}

/** Szimmetrikus trapéz: AB = 50 m, CD = 26 m, a szárak 20 m-esek (arányos rajz). */
export function TrapezoidFigure() {
  return (
    <svg viewBox="0 0 360 160" className="w-full h-auto" role="img" aria-label="ABCD szimmetrikus trapéz">
      <polygon points={poly([30, 126], [330, 126], [258, 30], [102, 30])} fill={FILL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <Label x={180} y={146}>50 m</Label>
      <Label x={180} y={22}>26 m</Label>
      <Label x={40} y={76}>20 m</Label>
      <Label x={320} y={76}>20 m</Label>
      <Label x={18} y={134}>A</Label>
      <Label x={343} y={134}>B</Label>
      <Label x={268} y={24}>C</Label>
      <Label x={92} y={24}>D</Label>
    </svg>
  );
}

/** Kördiagram: a cikkek középponti szöge fokban, felirattal. */
export function PieChart({ parts }: { parts: { label: string; deg: number; color: string }[] }) {
  const at = (deg: number, rr: number): Pt => [190 + rr * Math.sin((deg * Math.PI) / 180), 130 - rr * Math.cos((deg * Math.PI) / 180)];
  let start = 0;
  return (
    <svg viewBox="0 0 380 275" className="w-full h-auto" role="img" aria-label="kördiagram">
      {parts.map((p) => {
        const [a, b] = [start, start + p.deg];
        start = b;
        const [m, t] = [at((a + b) / 2, 62), at((a + b) / 2, 128)];
        return (
          <g key={p.label}>
            <path d={`M 190 130 L ${at(a, 100).join(' ')} A 100 100 0 ${p.deg > 180 ? 1 : 0} 1 ${at(b, 100).join(' ')} Z`} fill={p.color} stroke="#ffffff" strokeWidth="2" />
            <Label x={m[0]} y={m[1] + 5}>{`${p.deg}°`}</Label>
            <text x={t[0]} y={t[1] + 5} fontSize="14" fontWeight="bold" textAnchor={t[0] > 200 ? 'start' : t[0] < 180 ? 'end' : 'middle'} fill={INK} dx={t[0] > 200 ? -16 : t[0] < 180 ? 16 : 0}>
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Négyzet alapú szabályos gúla (tető): alapél 8 m, magasság 3 m. */
export function PyramidFigure() {
  const [A, B, C, D, S]: Pt[] = [[30, 210], [230, 210], [320, 150], [120, 150], [175, 50]];
  return (
    <svg viewBox="0 0 350 240" className="w-full h-auto" role="img" aria-label="négyzet alapú szabályos gúla">
      <polygon points={poly(A, B, C, S)} fill={FILL} />
      <g stroke={INK} strokeWidth="1.5" strokeDasharray="6 4" fill="none">
        <polyline points={poly(A, D, C)} />
        <polyline points={poly(D, S)} />
      </g>
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round" fill="none">
        <polyline points={poly(A, B, C, S, A)} />
        <polyline points={poly(B, S)} />
      </g>
      <line x1="175" x2="175" y1="50" y2="180" stroke={ACCENT} strokeWidth="2" strokeDasharray="6 4" />
      <circle cx="175" cy="180" r="3" fill={ACCENT} />
      <Label x={152} y={172} color={ACCENT}>3 m</Label>
      <Label x={130} y={230}>8 m</Label>
      <Label x={292} y={192}>8 m</Label>
    </svg>
  );
}

/** Az ABC háromszög a tornyos feladathoz: AB = 400 m, a szögek 70° és 50° (arányos rajz). */
export function SurveyFigure() {
  const A: Pt = [40, 290];
  const B: Pt = [340, 290];
  const len = (300 * Math.sin((50 * Math.PI) / 180)) / Math.sin((60 * Math.PI) / 180);
  const C: Pt = [A[0] + len * Math.cos((70 * Math.PI) / 180), A[1] - len * Math.sin((70 * Math.PI) / 180)];
  const dir = (p: Pt, deg: number, l: number): Pt => [p[0] + l * Math.cos((deg * Math.PI) / 180), p[1] - l * Math.sin((deg * Math.PI) / 180)];
  return (
    <svg viewBox="0 0 380 325" className="w-full h-auto" role="img" aria-label="az A és a B megfigyelőpont és a C torony">
      <polygon points={poly(A, B, C)} fill={FILL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <g fill="none" stroke={ACCENT} strokeWidth="1.8">
        <path d={`M ${A[0] + 34} ${A[1]} A 34 34 0 0 0 ${dir(A, 70, 34).join(' ')}`} />
        <path d={`M ${B[0] - 40} ${B[1]} A 40 40 0 0 1 ${dir(B, 130, 40).join(' ')}`} />
      </g>
      <Label x={A[0] + 47} y={A[1] - 26} color={ACCENT}>70°</Label>
      <Label x={B[0] - 56} y={B[1] - 18} color={ACCENT}>50°</Label>
      <Label x={190} y={312}>400 m</Label>
      <Label x={25} y={296}>A</Label>
      <Label x={355} y={296}>B</Label>
      <Label x={C[0]} y={C[1] - 10}>C</Label>
    </svg>
  );
}

/** Utcahálózat 5 × 4 háztömbbel; P az A-tól 2 tömbre keletre és 2-re északra van. */
export function StreetGrid() {
  const X = (i: number) => 40 + 52 * i;
  const Y = (j: number) => 250 - 52 * j;
  return (
    <svg viewBox="0 0 345 285" className="w-full h-auto" role="img" aria-label="utcahálózat az A, B és P kereszteződéssel">
      {Array.from({ length: 20 }, (_, k) => (
        <rect key={k} x={X(k % 5) + 5} y={Y(Math.floor(k / 5) + 1) + 5} width="42" height="42" rx="3" fill={FILL} />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={`v${i}`} x1={X(i)} x2={X(i)} y1={Y(0)} y2={Y(4)} stroke={INK} strokeWidth="2" strokeLinecap="round" />
      ))}
      {[0, 1, 2, 3, 4].map((j) => (
        <line key={`h${j}`} x1={X(0)} x2={X(5)} y1={Y(j)} y2={Y(j)} stroke={INK} strokeWidth="2" strokeLinecap="round" />
      ))}
      {([[0, 0, 'A', -16, 18], [5, 4, 'B', 16, -8], [2, 2, 'P', 13, -10]] as [number, number, string, number, number][]).map(([i, j, n, dx, dy]) => (
        <g key={n}>
          <circle cx={X(i)} cy={Y(j)} r="6" fill={ACCENT} />
          {n === 'P' && <rect x={X(i) + dx - 9} y={Y(j) + dy - 14} width="18" height="18" rx="4" fill="#ffffff" />}
          <Label x={X(i) + dx} y={Y(j) + dy}>{n}</Label>
        </g>
      ))}
    </svg>
  );
}

/** Négyzet alapú szabályos csonkagúla: alapélek 12 dm és 4 dm, magasság 3 dm. */
export function FrustumFigure() {
  const base: Pt[] = [[20, 210], [260, 210], [350, 130], [110, 130]];
  const O: Pt = [185, 170];
  const top = base.map(([x, y]): Pt => [O[0] + (x - O[0]) / 3, O[1] - 100 + (y - O[1]) / 3]);
  const [A, B, C, D] = base;
  const [E, F, G, H] = top;
  return (
    <svg viewBox="0 0 370 240" className="w-full h-auto" role="img" aria-label="négyzet alapú szabályos csonkagúla">
      <polygon points={poly(A, B, C, G, H, E)} fill={FILL} />
      <g stroke={INK} strokeWidth="1.5" strokeDasharray="6 4" fill="none">
        <polyline points={poly(A, D, C)} />
        <polyline points={poly(D, H)} />
      </g>
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round" fill="none">
        <polyline points={poly(E, A, B, C, G)} />
        <polyline points={poly(B, F)} />
        <polygon points={poly(E, F, G, H)} />
      </g>
      <line x1={O[0]} x2={O[0]} y1={O[1] - 100} y2={O[1]} stroke={ACCENT} strokeWidth="2" strokeDasharray="6 4" />
      <circle cx={O[0]} cy={O[1]} r="3" fill={ACCENT} />
      <Label x={O[0] - 24} y={156} color={ACCENT}>3 dm</Label>
      <Label x={140} y={230}>12 dm</Label>
      <Label x={200} y={46}>4 dm</Label>
    </svg>
  );
}

/** Háromszög alakú telek: AB = 60 m, a szögek 48° és 75° (arányos rajz). */
export function TriangleLotFigure() {
  const rad = Math.PI / 180;
  const A: Pt = [36, 262];
  const B: Pt = [306, 262];
  const len = (270 * Math.sin(75 * rad)) / Math.sin(57 * rad);
  const at = (p: Pt, deg: number, l: number): Pt => [p[0] + l * Math.cos(deg * rad), p[1] - l * Math.sin(deg * rad)];
  const C = at(A, 48, len);
  return (
    <svg viewBox="0 0 345 295" className="w-full h-auto" role="img" aria-label="az ABC háromszög alakú telek">
      <polygon points={poly(A, B, C)} fill={FILL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <g fill="none" stroke={ACCENT} strokeWidth="1.8">
        <path d={`M ${A[0] + 38} ${A[1]} A 38 38 0 0 0 ${at(A, 48, 38).join(' ')}`} />
        <path d={`M ${B[0] - 34} ${B[1]} A 34 34 0 0 1 ${at(B, 105, 34).join(' ')}`} />
      </g>
      <Label x={A[0] + 62} y={A[1] - 19} color={ACCENT}>48°</Label>
      <Label x={B[0] - 40} y={B[1] - 34} color={ACCENT}>75°</Label>
      <Label x={171} y={284}>60 m</Label>
      <Label x={22} y={268}>A</Label>
      <Label x={322} y={268}>B</Label>
      <Label x={C[0]} y={C[1] - 9}>C</Label>
    </svg>
  );
}

/** Két járat késései pontdiagramon, közös percskálán; a szaggatott vonal az átlag. */
export function DelayDots({ a, b, mean }: { a: number[]; b: number[]; mean: number }) {
  const X = (v: number) => 82 + 29 * v;
  const row = (xs: number[], y: number, color: string) =>
    xs.map((v, i) => <circle key={i} cx={X(v)} cy={y - 15 * xs.slice(0, i).filter((w) => w === v).length} r="6" fill={color} />);
  return (
    <svg viewBox="0 0 400 215" className="w-full h-auto" role="img" aria-label="a két járat késései pontdiagramon">
      <line x1={X(mean)} x2={X(mean)} y1="22" y2="172" stroke={INK} strokeWidth="1.5" strokeDasharray="6 4" />
      <text x={X(mean)} y="15" fontSize="13" textAnchor="middle" fill={INK}>
        átlag
      </text>
      <Label x={32} y={91}>A járat</Label>
      <Label x={32} y={161}>B járat</Label>
      {row(a, 86, ACCENT)}
      {row(b, 156, '#0284c7')}
      <line x1={X(0) - 8} x2={X(10) + 12} y1="172" y2="172" stroke={INK} strokeWidth="1.5" />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i}>
          <line x1={X(i)} x2={X(i)} y1="168" y2="176" stroke={INK} strokeWidth="1.5" />
          <text x={X(i)} y="191" fontSize="13" textAnchor="middle" fill={INK}>
            {i}
          </text>
        </g>
      ))}
      <text x={X(5)} y="210" fontSize="13" fontWeight="bold" textAnchor="middle" fill={INK}>
        késés (perc)
      </text>
    </svg>
  );
}

/** Kéthalmazos Venn-diagram; értékek: csak az első, mindkettő, csak a második, egyik sem. */
export function VennTwo({ names, values }: { names: [string, string]; values: [number, number, number, number] }) {
  return (
    <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="kéthalmazos Venn-diagram">
      <rect x="4" y="4" width="372" height="222" rx="10" fill="none" stroke={INK} strokeWidth="1.5" />
      <g fillOpacity="0.16" strokeWidth="2">
        <circle cx="145" cy="122" r="76" fill="#7c3aed" stroke="#7c3aed" />
        <circle cx="235" cy="122" r="76" fill="#0284c7" stroke="#0284c7" />
      </g>
      <Label x={112} y={34} color="#6d28d9">{names[0]}</Label>
      <Label x={268} y={34} color="#0369a1">{names[1]}</Label>
      {([[110, 128], [190, 128], [270, 128], [346, 212]] as Pt[]).map(([x, y], i) => (
        <text key={i} x={x} y={y} fontSize="18" fontWeight="bold" textAnchor="middle" fill={INK}>
          {values[i]}
        </text>
      ))}
    </svg>
  );
}

/** Balra egy konzervdoboz (r = 4 cm, m = 11 cm), jobbra a 3 × 4-es elrendezés felülnézetben. */
export function CanPackingFigure() {
  return (
    <svg viewBox="0 0 440 215" className="w-full h-auto" role="img" aria-label="egy konzervdoboz és tizenkét doboz elrendezése felülnézetben">
      <path d="M 30 42 V 152 A 40 12 0 0 0 110 152 V 42" fill={FILL} stroke={INK} strokeWidth="2" />
      <path d="M 30 152 A 40 12 0 0 1 110 152" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="6 4" />
      <ellipse cx="70" cy="42" rx="40" ry="12" fill="#ffffff" stroke={INK} strokeWidth="2" />
      <line x1="70" x2="110" y1="42" y2="42" stroke={ACCENT} strokeWidth="2" />
      <circle cx="70" cy="42" r="2.5" fill={ACCENT} />
      <Label x={90} y={22} color={ACCENT}>4 cm</Label>
      <Label x={140} y={102}>11 cm</Label>
      <Label x={70} y={200}>konzervdoboz</Label>
      <rect x="200" y="18" width="208" height="156" fill="none" stroke={INK} strokeWidth="2.5" />
      {Array.from({ length: 12 }, (_, k) => (
        <circle key={k} cx={226 + 52 * (k % 4)} cy={44 + 52 * Math.floor(k / 4)} r="26" fill={FILL} stroke={INK} strokeWidth="1.5" />
      ))}
      <Label x={304} y={200}>felülnézet</Label>
    </svg>
  );
}

/** Gabonasiló: henger (r = 3 m, m = 8 m), rajta félgömb, alatta 4 m magas kúp (arányos rajz, 1 m = 18 px). */
export function SiloFigure() {
  return (
    <svg viewBox="0 0 260 316" className="w-full h-auto" role="img" aria-label="siló: henger, félgömb kupolával és kúp alakú tölcsérrel">
      <path d="M 76 76 A 54 54 0 0 1 184 76 V 220 L 130 292 L 76 220 Z" fill={FILL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <g fill="none" stroke={INK} strokeWidth="1.5">
        <path d="M 76 76 A 54 13 0 0 0 184 76" />
        <path d="M 76 220 A 54 13 0 0 0 184 220" />
        <path d="M 76 76 A 54 13 0 0 1 184 76" strokeDasharray="6 4" />
        <path d="M 76 220 A 54 13 0 0 1 184 220" strokeDasharray="6 4" />
      </g>
      <line x1="130" x2="184" y1="76" y2="76" stroke={ACCENT} strokeWidth="2" />
      <circle cx="130" cy="76" r="2.5" fill={ACCENT} />
      <Label x={140} y={55} color={ACCENT}>3 m</Label>
      <g stroke={INK} strokeWidth="1.2">
        <line x1="206" x2="206" y1="76" y2="292" />
        <line x1="190" x2="212" y1="76" y2="76" />
        <line x1="190" x2="212" y1="220" y2="220" />
        <line x1="136" x2="212" y1="292" y2="292" />
      </g>
      <Label x={230} y={153}>8 m</Label>
      <Label x={230} y={261}>4 m</Label>
    </svg>
  );
}

/** Hisztogram egyenlő szélességű osztályokkal (az első alsó határa 0). */
export function Histogram({ counts, width, xLabel, yLabel }: { counts: number[]; width: number; xLabel: string; yLabel: string }) {
  const yMax = Math.ceil((Math.max(...counts) + 1) / 2) * 2;
  const Y = (v: number) => 220 - (v * 180) / yMax;
  const X = (i: number) => 60 + i * 62;
  return (
    <svg viewBox="0 0 400 270" className="w-full h-auto" role="img" aria-label={`hisztogram: ${yLabel}, ${xLabel}`}>
      {Array.from({ length: yMax / 2 + 1 }, (_, i) => 2 * i).map((v) => (
        <g key={v}>
          <line x1="46" x2="390" y1={Y(v)} y2={Y(v)} stroke={GRID} />
          <text x="38" y={Y(v) + 4} fontSize="13" textAnchor="end" fill={INK}>
            {v}
          </text>
        </g>
      ))}
      {counts.map((c, i) => (
        <rect key={i} x={X(i)} y={Y(c)} width="62" height={Y(0) - Y(c)} fill="#c4b5fd" stroke={ACCENT} strokeWidth="1.5" />
      ))}
      {[...counts, 0].map((_, i) => (
        <text key={i} x={X(i)} y="238" fontSize="13" textAnchor="middle" fill={INK}>
          {i * width}
        </text>
      ))}
      <line x1="46" x2="46" y1="30" y2="220" stroke={INK} strokeWidth="1.5" />
      <line x1="46" x2="390" y1="220" y2="220" stroke={INK} strokeWidth="1.5" />
      <text x="14" y="18" fontSize="13" fontWeight="bold" fill={INK}>
        {yLabel}
      </text>
      <text x="215" y="262" fontSize="13" fontWeight="bold" textAnchor="middle" fill={INK}>
        {xLabel}
      </text>
    </svg>
  );
}

/** A könyvcserék gráfja (megoldásábra): az élek a cserék. */
export function FriendGraph() {
  const names = ['Anna', 'Bori', 'Csaba', 'Dani', 'Emma', 'Feri'];
  const at = (i: number, rr: number): Pt => [170 + rr * Math.sin((i * Math.PI) / 3), 132 - rr * Math.cos((i * Math.PI) / 3)];
  const edges: Pt[] = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 5], [2, 5]];
  return (
    <svg viewBox="0 0 340 265" className="w-full h-auto" role="img" aria-label="a könyvcserék gráfja">
      {edges.map(([a, b]) => {
        const [p, q] = [at(a, 90), at(b, 90)];
        return <line key={`${a}${b}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={a === 5 || b === 5 ? ACCENT : INK} strokeWidth={a === 5 || b === 5 ? 3 : 1.8} />;
      })}
      {names.map((n, i) => {
        const [p, t] = [at(i, 90), at(i, 118)];
        return (
          <g key={n}>
            <circle cx={p[0]} cy={p[1]} r="6" fill={i === 5 ? ACCENT : INK} />
            <Label x={t[0] + [0, 8, 8, 0, -8, -8][i]} y={t[1] + 5} color={i === 5 ? ACCENT : INK}>{n}</Label>
          </g>
        );
      })}
    </svg>
  );
}

/** Szabályos nyolcszög a köré írt körrel (r = 5 m) és egy középponti háromszöggel. */
export function OctagonFigure() {
  const at = (i: number): Pt => [140 + 115 * Math.cos(((45 * i - 22.5) * Math.PI) / 180), 132 - 115 * Math.sin(((45 * i - 22.5) * Math.PI) / 180)];
  const vs = Array.from({ length: 8 }, (_, i) => at(i));
  return (
    <svg viewBox="0 0 280 264" className="w-full h-auto" role="img" aria-label="szabályos nyolcszög a köré írt körrel">
      <circle cx="140" cy="132" r="115" fill="none" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="6 4" />
      <polygon points={poly(...vs)} fill={FILL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <g stroke={ACCENT} strokeWidth="2">
        <line x1="140" y1="132" x2={vs[0][0]} y2={vs[0][1]} />
        <line x1="140" y1="132" x2={vs[1][0]} y2={vs[1][1]} />
      </g>
      <circle cx="140" cy="132" r="3" fill={INK} />
      <Label x={187} y={98} color={ACCENT}>5 m</Label>
      <Label x={126} y={138}>K</Label>
    </svg>
  );
}

/** Lejtős aljú medence (nem méretarányos): hossza 25 m, szélessége 12 m, mélysége 1,2 m és 2 m. */
export function PoolFigure() {
  const [A, B, C, D]: Pt[] = [[56, 72], [246, 72], [246, 158], [56, 124]];
  const back = ([x, y]: Pt): Pt => [x + 58, y - 42];
  return (
    <svg viewBox="0 0 350 170" className="w-full h-auto" role="img" aria-label="lejtős aljú medence térbeli rajza">
      <polygon points={poly(A, B, back(B), back(A))} fill="rgba(56,189,248,0.25)" />
      <polygon points={poly(A, B, C, D)} fill={FILL} />
      <polygon points={poly(B, back(B), back(C), C)} fill={FILL} />
      <g fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="6 4">
        <polyline points={poly(D, back(D), back(C))} />
        <polyline points={poly(back(D), back(A))} />
      </g>
      <g fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <polygon points={poly(A, B, C, D)} />
        <polyline points={poly(A, back(A), back(B), B)} />
        <polyline points={poly(back(B), back(C), C)} />
      </g>
      <Label x={209} y={21}>25 m</Label>
      <Label x={62} y={45}>12 m</Label>
      <Label x={28} y={103}>1,2 m</Label>
      <Label x={328} y={79}>2 m</Label>
    </svg>
  );
}

export interface Box {
  name: string;
  min: number;
  q1: number;
  med: number;
  q3: number;
  max: number;
}

/** Egy vagy több dobozdiagram közös, 0-tól induló skálán (beosztás egyesével, felirat ötösével). */
export function BoxPlots({ boxes, to, label }: { boxes: Box[]; to: number; label: string }) {
  const X = (v: number) => 40 + (v * 390) / to;
  const base = 26 + 58 * boxes.length;
  return (
    <svg viewBox={`0 0 450 ${base + 54}`} className="w-full h-auto" role="img" aria-label={`dobozdiagram: ${boxes.map((b) => b.name).join(', ')}`}>
      {Array.from({ length: to / 5 + 1 }, (_, i) => 5 * i).map((v) => (
        <g key={v}>
          <line x1={X(v)} x2={X(v)} y1="8" y2={base} stroke="#cbd5e1" />
          <text x={X(v)} y={base + 24} fontSize="16" textAnchor="middle" fill={INK}>
            {v}
          </text>
        </g>
      ))}
      <line x1={X(0)} x2={X(to) + 8} y1={base} y2={base} stroke={INK} strokeWidth="1.5" />
      {Array.from({ length: to + 1 }, (_, v) => (
        <line key={v} x1={X(v)} x2={X(v)} y1={base} y2={base + (v % 5 ? 4 : 8)} stroke={INK} strokeWidth="1" />
      ))}
      {boxes.map((b, i) => {
        const y = 40 + 58 * i;
        return (
          <g key={b.name} stroke={ACCENT} strokeWidth="2">
            <line x1={X(b.min)} x2={X(b.q1)} y1={y} y2={y} />
            <line x1={X(b.q3)} x2={X(b.max)} y1={y} y2={y} />
            {[b.min, b.max].map((v) => (
              <line key={v} x1={X(v)} x2={X(v)} y1={y - 10} y2={y + 10} />
            ))}
            <rect x={X(b.q1)} y={y - 18} width={X(b.q3) - X(b.q1)} height="36" fill="#ddd6fe" />
            <line x1={X(b.med)} x2={X(b.med)} y1={y - 18} y2={y + 18} strokeWidth="3" />
            <text x="18" y={y + 5} fontSize="17" fontWeight="bold" textAnchor="middle" fill={INK} stroke="none">
              {b.name}
            </text>
            {[b.min, b.q1, b.med, b.q3, b.max].map((v) => (
              <line key={`d${v}`} x1={X(v)} x2={X(v)} y1={y + 18} y2={base} stroke={ACCENT} strokeWidth="1" strokeDasharray="3 4" opacity={boxes.length > 1 ? 0 : 0.7} />
            ))}
          </g>
        );
      })}
      <text x={X(to / 2)} y={base + 46} fontSize="16" fontWeight="bold" textAnchor="middle" fill={INK}>
        {label}
      </text>
    </svg>
  );
}

/** Az ABCD telek: AB = 50 m, AD = 80 m, a szögek 60°, 45° és 75° (arányos rajz). */
export function QuadLotFigure() {
  const rad = Math.PI / 180;
  const k = 3.4;
  const at = (p: Pt, deg: number, l: number): Pt => [p[0] + l * k * Math.cos(deg * rad), p[1] - l * k * Math.sin(deg * rad)];
  const A: Pt = [32, 272];
  const D = at(A, 0, 80);
  const B = at(A, 60, 50);
  // a BD egyenes iránya D-ből nézve; a C pont a D-nél 75°-kal jobbra elforgatott félegyenesen van
  const db = 180 - Math.acos((80 ** 2 + 70 ** 2 - 50 ** 2) / (2 * 80 * 70)) / rad;
  const C = at(D, db - 75, (70 * Math.sin(45 * rad)) / Math.sin(60 * rad));
  const arc = (p: Pt, from: number, to: number, rr: number) => `M ${at(p, from, rr / k).join(' ')} A ${rr} ${rr} 0 0 0 ${at(p, to, rr / k).join(' ')}`;
  const mark = (p: Pt, deg: number, d: number, t: string) => {
    const [x, y] = at(p, deg, d / k);
    return <Label x={x} y={y + 5} color={ACCENT}>{t}</Label>;
  };
  return (
    <svg viewBox="0 74 415 226" className="w-full h-auto" role="img" aria-label="az ABCD négyszög a BD átlóval">
      <polygon points={poly(A, D, C, B)} fill={FILL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <line x1={B[0]} y1={B[1]} x2={D[0]} y2={D[1]} stroke={ACCENT} strokeWidth="2" strokeDasharray="6 4" />
      <g fill="none" stroke={ACCENT} strokeWidth="1.8">
        <path d={arc(A, 0, 60, 30)} />
        <path d={arc(D, db - 75, db, 30)} />
        <path d={arc(B, db - 180, db - 135, 34)} />
      </g>
      {mark(A, 30, 48, '60°')}
      {mark(D, db - 37, 48, '75°')}
      {mark(B, db - 157.5, 54, '45°')}
      <Label x={168} y={292}>80 m</Label>
      <Label x={52} y={190}>50 m</Label>
      <Label x={18} y={278}>A</Label>
      <Label x={B[0] - 8} y={B[1] - 8}>B</Label>
      <Label x={C[0] + 12} y={C[1] - 4}>C</Label>
      <Label x={D[0] + 14} y={D[1] + 6}>D</Label>
    </svg>
  );
}

/** Felül nyitott, négyzet alapú hasáb és zárt henger vázlata. */
export function OpenBoxFigure() {
  const [A, B, C, D]: Pt[] = [[20, 158], [130, 158], [172, 122], [62, 122]];
  const up = ([x, y]: Pt): Pt => [x, y - 62];
  return (
    <svg viewBox="0 0 340 200" className="w-full h-auto" role="img" aria-label="felül nyitott négyzetes hasáb és zárt henger">
      <polygon points={poly(A, B, C, up(C), up(B), up(A))} fill={FILL} />
      <g fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="6 4">
        <polyline points={poly(A, D, C)} />
        <polyline points={poly(D, up(D))} />
      </g>
      <g fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <polygon points={poly(up(A), up(B), up(C), up(D))} fill="#ffffff" />
        <polyline points={poly(up(A), A, B, C, up(C))} />
        <polyline points={poly(B, up(B))} />
      </g>
      <Label x={75} y={176} color={ACCENT}>x</Label>
      <Label x={160} y={156} color={ACCENT}>x</Label>
      <Label x={184} y={98} color={ACCENT}>m</Label>
      <path d="M 222 50 V 146 A 45 13 0 0 0 312 146 V 50" fill={FILL} stroke={INK} strokeWidth="2" />
      <path d="M 222 146 A 45 13 0 0 1 312 146" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="6 4" />
      <ellipse cx="267" cy="50" rx="45" ry="13" fill="#ede9fe" stroke={INK} strokeWidth="2" />
      <line x1="267" x2="312" y1="50" y2="50" stroke={ACCENT} strokeWidth="2" />
      <circle cx="267" cy="50" r="2.5" fill={ACCENT} />
      <Label x={290} y={30} color={ACCENT}>r</Label>
      <Label x={326} y={104} color={ACCENT}>m</Label>
      <Label x={95} y={196}>nyitott</Label>
      <Label x={267} y={186}>zárt</Label>
    </svg>
  );
}

/** Az ötpontú kör és a komplementere (megoldásábra). */
export function ComplementGraph() {
  const at = (cx: number, i: number): Pt => [cx + 70 * Math.sin((i * 2 * Math.PI) / 5), 88 - 70 * Math.cos((i * 2 * Math.PI) / 5)];
  return (
    <svg viewBox="0 0 400 190" className="w-full h-auto" role="img" aria-label="ötpontú kör és a komplementere">
      {([[100, 1, INK, 'a gráf'], [300, 2, ACCENT, 'a komplementere']] as [number, number, string, string][]).map(([cx, step, color, name]) => (
        <g key={name}>
          {[0, 1, 2, 3, 4].map((i) => {
            const [p, q] = [at(cx, i), at(cx, (i + step) % 5)];
            return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={color} strokeWidth="2.2" />;
          })}
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={at(cx, i)[0]} cy={at(cx, i)[1]} r="6" fill={INK} />
          ))}
          <Label x={cx} y={182}>{name}</Label>
        </g>
      ))}
    </svg>
  );
}

/** Négyzet alapú egyenes hasáb (ABCDEFGH) a BDE metsző síkkal. */
export function PrismPlaneFigure() {
  const [A, B, C, D]: Pt[] = [[60, 270], [200, 270], [262, 216], [122, 216]];
  const up = ([x, y]: Pt): Pt => [x, y - 180];
  const [E, F, G, H] = [A, B, C, D].map(up);
  return (
    <svg viewBox="0 0 320 300" className="w-full h-auto" role="img" aria-label="ABCDEFGH hasáb a BDE síkkal">
      <polygon points={poly(B, D, E)} fill={FILL} stroke={ACCENT} strokeWidth="2" strokeLinejoin="round" />
      <g fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="6 4">
        <polyline points={poly(A, D, C)} />
        <polyline points={poly(D, H)} />
      </g>
      <g fill="none" stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <polygon points={poly(E, F, G, H)} />
        <polyline points={poly(E, A, B, C, G)} />
        <polyline points={poly(B, F)} />
      </g>
      <Label x={130} y={290}>6 cm</Label>
      <Label x={290} y={130}>8 cm</Label>
      <Label x={46} y={280}>A</Label>
      <Label x={208} y={288}>B</Label>
      <Label x={276} y={222}>C</Label>
      <Label x={136} y={208}>D</Label>
      <Label x={46} y={90}>E</Label>
      <Label x={214} y={104}>F</Label>
      <Label x={274} y={34}>G</Label>
      <Label x={112} y={28}>H</Label>
    </svg>
  );
}

/** Körbe írt szabályos hatszög felülnézetben, középen furattal. */
export function HexBarFigure() {
  const [cx, cy, R] = [130, 125, 105];
  const hex = Array.from({ length: 6 }, (_, i): Pt => [cx + R * Math.cos((i * Math.PI) / 3), cy - R * Math.sin((i * Math.PI) / 3)]);
  return (
    <svg viewBox="0 0 260 250" className="w-full h-auto" role="img" aria-label="körbe írt szabályos hatszög, középen furattal">
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={INK} strokeWidth="1.8" />
      <polygon points={poly(...hex)} fill={FILL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={R / 3} fill="#ffffff" stroke={ACCENT} strokeWidth="2" strokeDasharray="6 4" />
      <line x1={cx} y1={cy} x2={hex[2][0]} y2={hex[2][1]} stroke={INK} strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r="3" fill={INK} />
      <Label x={76} y={86}>6 cm</Label>
      <Label x={cx + 4} y={cy + 56} color={ACCENT}>furat</Label>
    </svg>
  );
}

/** Háromszög két merőleges súlyvonallal. */
export function PerpMediansFigure() {
  const k = 78;
  const [u, v] = [1.2, 1];
  const c = 2 * Math.hypot(u, v);
  const at = (x: number, y: number): Pt => [28 + x * k, 392 - y * k];
  const s: Pt = [(4 * u * u) / c, (4 * u * v) / c];
  const t: Pt = [3 * s[0] - c, 3 * s[1]];
  const [A, B, C, S] = [at(0, 0), at(c, 0), at(t[0], t[1]), at(s[0], s[1])];
  const F = at((c + t[0]) / 2, t[1] / 2);
  const G = at(t[0] / 2, t[1] / 2);
  const toA = Math.atan2(A[1] - S[1], A[0] - S[0]);
  const arc = (a: number, d: number): Pt => [S[0] + d * Math.cos(a), S[1] + d * Math.sin(a)];
  const mid = arc(toA - Math.PI / 4, 13);
  return (
    <svg viewBox="0 0 300 424" className="w-full h-auto max-w-[260px] mx-auto" role="img" aria-label="ABC háromszög az egymásra merőleges AF és BG súlyvonallal">
      <polygon points={poly(A, B, C)} fill={FILL} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <g stroke={ACCENT} strokeWidth="2">
        <line x1={A[0]} y1={A[1]} x2={F[0]} y2={F[1]} />
        <line x1={B[0]} y1={B[1]} x2={G[0]} y2={G[1]} />
      </g>
      <path d={`M ${arc(toA, 24).join(' ')} A 24 24 0 0 0 ${arc(toA - Math.PI / 2, 24).join(' ')}`} fill="none" stroke={ACCENT} strokeWidth="1.8" />
      <circle cx={mid[0]} cy={mid[1]} r="2.2" fill={ACCENT} />
      {[F, G, S].map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill={INK} />
      ))}
      <Label x={16} y={408}>A</Label>
      <Label x={B[0] + 10} y={408}>B</Label>
      <Label x={C[0]} y={C[1] - 10}>C</Label>
      <Label x={F[0] + 15} y={F[1]}>F</Label>
      <Label x={G[0] - 14} y={G[1]}>G</Label>
      <Label x={S[0] + 2} y={S[1] - 14}>S</Label>
      <Label x={(A[0] + B[0]) / 2} y={412}>c</Label>
    </svg>
  );
}

/** Találkozási feladat: a kedvező sáv a 60 × 60-as négyzetben (megoldásábra). */
export function MeetingSquare() {
  const X = (m: number) => 50 + 4 * m;
  const Y = (m: number) => 262 - 4 * m;
  const p = (a: number, b: number): Pt => [X(a), Y(b)];
  return (
    <svg viewBox="0 0 340 310" className="w-full h-auto" role="img" aria-label="a négyzetben a találkozásnak megfelelő sáv">
      <polygon points={poly(p(0, 0), p(15, 0), p(60, 45), p(60, 60), p(45, 60), p(0, 15))} fill={FILL} />
      <rect x={X(0)} y={Y(60)} width="240" height="240" fill="none" stroke={INK} strokeWidth="2" />
      <g stroke={ACCENT} strokeWidth="2">
        <line x1={X(15)} y1={Y(0)} x2={X(60)} y2={Y(45)} />
        <line x1={X(0)} y1={Y(15)} x2={X(45)} y2={Y(60)} />
      </g>
      <Label x={X(0)} y={282}>0</Label>
      <Label x={X(15)} y={282}>15</Label>
      <Label x={X(60)} y={282}>60</Label>
      <Label x={32} y={Y(15) + 5}>15</Label>
      <Label x={32} y={Y(60) + 5}>60</Label>
      <Label x={312} y={Y(45) + 5}>45</Label>
      <Label x={170} y={302}>x (perc)</Label>
      <Label x={22} y={Y(38)}>y</Label>
      <Label x={X(30)} y={Y(30) + 5}>találkoznak</Label>
    </svg>
  );
}
