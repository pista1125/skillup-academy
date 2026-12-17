import type { ReactNode } from 'react';
import { ChessGridFigure, GridPathFigure } from '../../topics/06-fuggvenyek-koordinata-rendszer/01-negyzetalo/figures';
import { RightAngleMark } from '../../topics/10-meres-terulet-terfogat/04-kerulet-terulet/figures';
import type { AdmissionFixItItem } from '../types';

// ── Kis ábrakészlet (minden ábra csak a feladat adatait mutatja) ─────────────
const INK = '#334155';
const GRID = '#e2e8f0';
const BLUE = '#4f46e5';
const RED = '#e11d48';
const GREEN = '#059669';
const FILL = 'rgba(79,70,229,0.12)';
type P = [number, number];
const pts = (a: P[]) => a.map((p) => p.join(',')).join(' ');
const minus = (n: number) => String(n).replace('-', '−');

function Svg({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} style={{ maxWidth: w }} className="mx-auto block">
      {children}
    </svg>
  );
}

function T({ x, y, children, a = 'middle', c = INK, s = 14 }: { x: number; y: number; children: ReactNode; a?: 'start' | 'middle' | 'end'; c?: string; s?: number }) {
  return (
    <text x={x} y={y} textAnchor={a} fontSize={s} fontWeight={700} fill={c} stroke="#fff" strokeWidth={3} paintOrder="stroke">
      {children}
    </text>
  );
}

/** Koordináta-rendszer pontokkal, sokszöggel, szakaszokkal és egyenesekkel. */
function Plane({
  x: [x0, x1],
  y: [y0, y1],
  label,
  points = [],
  polygon,
  box,
  segments = [],
  lines = [],
}: {
  x: P;
  y: P;
  label: string;
  points?: { n: string; at: P; d?: P }[];
  polygon?: P[];
  /** szaggatott befoglaló téglalap: bal alsó, jobb felső sarok */
  box?: [P, P];
  segments?: [P, P][];
  lines?: { a: number; b: number; from: number; to: number; n: string; at: P; c: string }[];
}) {
  const u = 28;
  const W = (x1 - x0) * u + 44;
  const H = (y1 - y0) * u + 44;
  const X = (x: number) => 20 + (x - x0) * u;
  const Y = (y: number) => 24 + (y1 - y) * u;
  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  return (
    <Svg w={W} h={H} label={label}>
      {range(x0, x1).map((x) => <line key={`x${x}`} x1={X(x)} y1={Y(y0)} x2={X(x)} y2={Y(y1)} stroke={GRID} />)}
      {range(y0, y1).map((y) => <line key={`y${y}`} x1={X(x0)} y1={Y(y)} x2={X(x1)} y2={Y(y)} stroke={GRID} />)}
      <line x1={X(x0) - 8} y1={Y(0)} x2={X(x1) + 12} y2={Y(0)} stroke={INK} strokeWidth={1.6} />
      <line x1={X(0)} y1={Y(y0) + 8} x2={X(0)} y2={Y(y1) - 12} stroke={INK} strokeWidth={1.6} />
      <path d={`M ${X(x1) + 18} ${Y(0)} l -9 -4.5 v 9 z M ${X(0)} ${Y(y1) - 18} l -4.5 9 h 9 z`} fill={INK} />
      {range(x0, x1).map((x) => x !== 0 && <T key={`tx${x}`} x={X(x)} y={Y(0) + 15} s={13} c="#64748b">{minus(x)}</T>)}
      {range(y0, y1).map((y) => y !== 0 && <T key={`ty${y}`} x={X(0) - 6} y={Y(y) + 4.5} a="end" s={13} c="#64748b">{minus(y)}</T>)}
      <T x={X(x1) + 14} y={Y(0) - 9} s={14}>x</T>
      <T x={X(0) + 14} y={Y(y1) - 9} s={14}>y</T>
      {box && <rect x={X(box[0][0])} y={Y(box[1][1])} width={(box[1][0] - box[0][0]) * u} height={(box[1][1] - box[0][1]) * u} fill="none" stroke={GREEN} strokeWidth={2} strokeDasharray="6 4" />}
      {polygon && <polygon points={pts(polygon.map(([x, y]) => [X(x), Y(y)] as P))} fill={FILL} stroke={BLUE} strokeWidth={2.2} strokeLinejoin="round" />}
      {segments.map(([a, b], i) => <line key={i} x1={X(a[0])} y1={Y(a[1])} x2={X(b[0])} y2={Y(b[1])} stroke={BLUE} strokeWidth={2.2} />)}
      {lines.map((l) => (
        <g key={l.n}>
          <line x1={X(l.from)} y1={Y(l.a * l.from + l.b)} x2={X(l.to)} y2={Y(l.a * l.to + l.b)} stroke={l.c} strokeWidth={2.4} />
          <T x={X(l.at[0])} y={Y(l.at[1])} c={l.c}>{l.n}</T>
        </g>
      ))}
      {points.map(({ n, at, d = [10, -9] }) => (
        <g key={n}>
          <circle cx={X(at[0])} cy={Y(at[1])} r={4.5} fill={RED} />
          <T x={X(at[0]) + d[0]} y={Y(at[1]) + d[1]} c={RED} s={15}>{n}</T>
        </g>
      ))}
    </Svg>
  );
}

/** Idő–út grafikon töröttvonallal. */
function TimeGraph({ data, tMax, sMax, sStep, label }: { data: P[]; tMax: number; sMax: number; sStep: number; label: string }) {
  const X = (t: number) => 52 + (t * 270) / tMax;
  const Y = (s: number) => 205 - (s * 165) / sMax;
  const ss = Array.from({ length: sMax / sStep + 1 }, (_, i) => i * sStep);
  const ts = Array.from({ length: tMax + 1 }, (_, i) => i);
  return (
    <Svg w={360} h={256} label={label}>
      {ss.map((s) => <line key={`s${s}`} x1={X(0)} y1={Y(s)} x2={X(tMax)} y2={Y(s)} stroke={GRID} />)}
      {ts.map((t) => <line key={`t${t}`} x1={X(t)} y1={Y(0)} x2={X(t)} y2={Y(sMax)} stroke={GRID} />)}
      <path d={`M ${X(0)} ${Y(sMax) - 10} V ${Y(0)} H ${X(tMax) + 14}`} fill="none" stroke={INK} strokeWidth={1.6} />
      <path d={`M ${X(tMax) + 20} ${Y(0)} l -9 -4.5 v 9 z M ${X(0)} ${Y(sMax) - 16} l -4.5 9 h 9 z`} fill={INK} />
      {ss.map((s) => <T key={`ls${s}`} x={X(0) - 8} y={Y(s) + 5} a="end" s={13}>{s}</T>)}
      {ts.map((t) => <T key={`lt${t}`} x={X(t)} y={Y(0) + 18} s={13}>{t}</T>)}
      <T x={X(0) + 12} y={18} a="start" s={13}>megtett út (km)</T>
      <T x={X(tMax) + 14} y={Y(0) + 40} a="end" s={13}>idő (óra)</T>
      <polyline points={pts(data.map(([t, s]) => [X(t), Y(s)] as P))} fill="none" stroke={BLUE} strokeWidth={3} strokeLinejoin="round" />
      {data.map(([t, s]) => <circle key={t} cx={X(t)} cy={Y(s)} r={4} fill={BLUE} />)}
    </Svg>
  );
}

/** Egyenes hasáb: a `base` az alaplap (ferdén látott) csúcsai az óramutató járása szerint a képernyőn; a takart élek szaggatottak. */
function Prism({ base, h, w, H, label, children }: { base: P[]; h: number; w: number; H: number; label: string; children?: ReactNode }) {
  const n = base.length;
  const up = ([x, y]: P): P => [x, y - h];
  // óramutató járása szerint (képernyőn) haladva az élhez tartozó lap akkor néz felénk, ha jobbról balra fut
  const front = base.map((p, i) => base[(i + 1) % n][0] < p[0]);
  const edge = (a: P, b: P, seen: boolean, k: string) => (
    <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={seen ? BLUE : '#94a3b8'} strokeWidth={seen ? 2.2 : 1.6} strokeDasharray={seen ? undefined : '5 4'} strokeLinecap="round" />
  );
  const order = [false, true];
  return (
    <Svg w={w} h={H} label={label}>
      {base.map((p, i) => front[i] && <polygon key={`f${i}`} points={pts([p, base[(i + 1) % n], up(base[(i + 1) % n]), up(p)])} fill={FILL} />)}
      <polygon points={pts(base.map(up))} fill="rgba(79,70,229,0.2)" stroke={BLUE} strokeWidth={2.2} strokeLinejoin="round" />
      {order.map((seen) =>
        base.map((p, i) => {
          const sideSeen = front[i] || front[(i + n - 1) % n];
          return (
            <g key={`${seen}${i}`}>
              {front[i] === seen && edge(p, base[(i + 1) % n], seen, 'b')}
              {sideSeen === seen && edge(p, up(p), seen, 'v')}
            </g>
          );
        }),
      )}
      {children}
    </Svg>
  );
}

/** Kiskocka-építmény: heights[sor][oszlop], a 0. sor hátul van. */
function Cubes({ heights, s, label }: { heights: number[][]; s: number; label: string }) {
  const dx = s * 0.866;
  const pr = (c: number, r: number, z: number): P => [(c - r) * dx, (c + r) * s * 0.5 - z * s];
  const cubes = heights.flatMap((row, r) => row.flatMap((k, c) => Array.from({ length: k }, (_, z) => ({ r, c, z }))));
  cubes.sort((a, b) => a.r + a.c - (b.r + b.c) || a.z - b.z);
  const all = cubes.flatMap(({ r, c, z }) => [pr(c, r, z + 1), pr(c + 1, r, z), pr(c, r + 1, z), pr(c + 1, r + 1, z)]);
  const minX = Math.min(...all.map((p) => p[0])) - 8;
  const minY = Math.min(...all.map((p) => p[1])) - 8;
  const W = Math.max(...all.map((p) => p[0])) + 8 - minX;
  const H = Math.max(...all.map((p) => p[1])) + 8 - minY;
  const q = (a: P[]) => pts(a.map(([x, y]) => [Number((x - minX).toFixed(1)), Number((y - minY).toFixed(1))] as P));
  return (
    <Svg w={Math.round(W)} h={Math.round(H)} label={label}>
      {cubes.map(({ r, c, z }) => (
        <g key={`${r}${c}${z}`} stroke={BLUE} strokeWidth={1.6} strokeLinejoin="round">
          <polygon points={q([pr(c, r, z + 1), pr(c + 1, r, z + 1), pr(c + 1, r + 1, z + 1), pr(c, r + 1, z + 1)])} fill="#eef2ff" />
          <polygon points={q([pr(c, r + 1, z + 1), pr(c + 1, r + 1, z + 1), pr(c + 1, r + 1, z), pr(c, r + 1, z)])} fill="#c7d2fe" />
          <polygon points={q([pr(c + 1, r + 1, z + 1), pr(c + 1, r, z + 1), pr(c + 1, r, z), pr(c + 1, r + 1, z)])} fill="#a5b4fc" />
        </g>
      ))}
    </Svg>
  );
}

/** Két mutatós óra egymás mellett (kezdet és vég). */
function TwoClocks({ a, b, label }: { a: P; b: P; label: string }) {
  const clock = (cx: number, [h, m]: P, text: string) => {
    const at = (deg: number, r: number): P => [cx + r * Math.sin((deg * Math.PI) / 180), 78 - r * Math.cos((deg * Math.PI) / 180)];
    const hand = (deg: number, r: number, c: string, w: number) => <line x1={cx} y1={78} x2={at(deg, r)[0]} y2={at(deg, r)[1]} stroke={c} strokeWidth={w} strokeLinecap="round" />;
    return (
      <g>
        <circle cx={cx} cy={78} r={70} fill="#fff" stroke={INK} strokeWidth={2.5} />
        {Array.from({ length: 60 }, (_, i) => {
          const p = at(i * 6, i % 5 ? 66 : 62);
          const q = at(i * 6, 69);
          return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={INK} strokeWidth={i % 5 ? 0.8 : 2} />;
        })}
        {Array.from({ length: 12 }, (_, i) => <T key={i} x={at((i + 1) * 30, 51)[0]} y={at((i + 1) * 30, 51)[1] + 5} s={14}>{i + 1}</T>)}
        {hand((h % 12) * 30 + m / 2, 32, BLUE, 5)}
        {hand(m * 6, 56, RED, 3)}
        <circle cx={cx} cy={78} r={4.5} fill={INK} />
        <T x={cx} y={170} s={15}>{text}</T>
      </g>
    );
  };
  return (
    <Svg w={350} h={180} label={label}>
      {clock(88, a, 'indulás')}
      {clock(262, b, 'érkezés')}
    </Svg>
  );
}

// ── 5. Arányosság és százalékszámítás ────────────────────────────────────────
const aranyossag: AdmissionFixItItem[] = [
  {
    id: 'afx-szaz-aranyossag-1',
    subtopic: 'a-szaz-aranyossag',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Mennyi tej kell a palacsintához?',
    errorType: 'Hozzáadás szorzás helyett',
    problem: 'Négy adag palacsintához $8$ dl tej kell. Hány dl tej kell $10$ adaghoz?',
    steps: [
      '$4$ adaghoz $8$ dl tej kell.',
      '$10$ adag $6$ adaggal több, mint $4$ adag.',
      'Ha $6$ adaggal többet sütünk, akkor $6$ dl-rel több tej kell.',
      'Összesen $8 + 6 = 14$ dl tej kell.',
    ],
    wrongStep: 2,
    options: [
      'Egy adaghoz $8 : 4 = 2$ dl tej kell, ezért $6$ adaggal többhöz $6 \\cdot 2 = 12$ dl-rel több.',
      'Egy adaghoz $8$ dl tej kell, ezért $6$ adaggal többhöz $6 \\cdot 8 = 48$ dl-rel több.',
      'Egy adaghoz $8 : 4 = 2$ dl tej kell, ezért $6$ adaggal többhöz $6 : 2 = 3$ dl-rel több.',
    ],
    correctOption: 0,
    explanation: 'Egy adaghoz nem $1$ dl, hanem $8 : 4 = 2$ dl tej kell. A $6$ további adaghoz ezért $12$ dl kell, összesen $8 + 12 = 20$ dl. Ellenőrzés: $10 \\cdot 2 = 20$.',
  },
  {
    id: 'afx-szaz-aranyossag-2',
    subtopic: 'a-szaz-aranyossag',
    levels: ['9-osztaly'],
    title: 'Medence ürítése szivattyúkkal',
    errorType: 'Egyenes a fordított helyett',
    problem: 'Öt egyforma szivattyú $12$ óra alatt ürítene ki egy medencét. Négy óra közös munka után az egyik szivattyú elromlik, a többi folytatja. Összesen hány óra alatt ürül ki a medence?',
    steps: [
      'Négy óra után az öt szivattyúnak még $12 - 4 = 8$ órányi munkája lenne hátra.',
      'A hiba után $5 - 1 = 4$ szivattyú dolgozik tovább.',
      'Négy szivattyú a maradékot $8 : 5 \\cdot 4 = 6{,}4$ óra alatt szivattyúzza ki.',
      'A medence összesen $4 + 6{,}4 = 10{,}4$ óra alatt ürül ki.',
    ],
    wrongStep: 2,
    options: [
      'Négy szivattyú a maradékot $8 : 4 = 2$ óra alatt szivattyúzza ki.',
      'Négy szivattyú a maradékot $8 + 1 = 9$ óra alatt szivattyúzza ki.',
      'Négy szivattyú a maradékot $8 \\cdot 5 : 4 = 10$ óra alatt szivattyúzza ki.',
    ],
    correctOption: 2,
    explanation: 'Kevesebb szivattyúnak több idő kell: ez fordított arányosság. Egy szivattyú $8 \\cdot 5 = 40$ óra alatt, négy szivattyú $40 : 4 = 10$ óra alatt végez a maradékkal. Összesen $4 + 10 = 14$ óra telik el.',
  },
];

const arany: AdmissionFixItItem[] = [
  {
    id: 'afx-szaz-arany-1',
    subtopic: 'a-szaz-arany',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Hány matricát kapott Luca?',
    errorType: 'Különbség és összeg cseréje',
    problem: 'Bence és Luca $3 : 5$ arányban osztozott a matricákon. Luca $24$-gyel több matricát kapott, mint Bence. Hány matricát kapott Luca?',
    steps: [
      'Bence $3$, Luca $5$ egyenlő részt kapott.',
      'Egy rész: $24 : (3 + 5) = 3$ matrica.',
      'Luca $5$ része: $5 \\cdot 3 = 15$ matrica.',
    ],
    wrongStep: 1,
    options: [
      'Egy rész: $24 : 5 = 4{,}8$ matrica.',
      'Egy rész: $24 : (5 - 3) = 12$ matrica.',
      'Egy rész: $24 : 3 = 8$ matrica.',
    ],
    correctOption: 1,
    explanation: 'A $24$ nem az összes matrica, hanem a kettejük közti különbség, ami $5 - 3 = 2$ rész. Egy rész $24 : 2 = 12$ matrica, Luca tehát $5 \\cdot 12 = 60$ matricát kapott (Bence $36$-ot).',
  },
  {
    id: 'afx-szaz-arany-2',
    subtopic: 'a-szaz-arany',
    levels: ['9-osztaly'],
    title: 'Ital három összetevőből',
    errorType: 'Arányok hibás összekapcsolása',
    problem: 'Egy italban a málnalé és az almalé aránya $2 : 3$, az almalé és a víz aránya $4 : 5$. Összesen $70$ dl italt készítünk, csak ebből a háromból. Hány dl víz kell hozzá?',
    steps: [
      'A két arányt az almalé kapcsolja össze, mert az mindkettőben szerepel.',
      'A málnalé, az almalé és a víz aránya: $2 : (3 + 4) : 5 = 2 : 7 : 5$.',
      'Ez összesen $2 + 7 + 5 = 14$ rész.',
      'Egy rész: $70 : 14 = 5$ dl.',
      'A víz mennyisége: $5 \\cdot 5 = 25$ dl.',
    ],
    wrongStep: 1,
    options: [
      'A málnalé, az almalé és a víz aránya: $2 : 3 : 5$.',
      'A málnalé, az almalé és a víz aránya: $2 : (3 \\cdot 4) : 5 = 2 : 12 : 5$.',
      'A málnalé, az almalé és a víz aránya: $8 : 12 : 15$.',
    ],
    correctOption: 2,
    explanation: 'Az almalének a két arányban ugyanannyi részt kell jelentenie: $2 : 3 = 8 : 12$ és $4 : 5 = 12 : 15$. Így az arány $8 : 12 : 15$, ez $35$ rész, egy rész $70 : 35 = 2$ dl. A víz $15 \\cdot 2 = 30$ dl.',
  },
];

const meretarany: AdmissionFixItItem[] = [
  {
    id: 'afx-szaz-meretarany-1',
    subtopic: 'a-szaz-meretarany',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Mennyi ideig tart a túra?',
    errorType: 'Hibás cm–km átváltás',
    problem: 'Egy $1 : 40\\,000$ méretarányú térképen a túraútvonal $15$ cm hosszú. Hány óra alatt járjuk végig, ha óránként $4$ km-t teszünk meg?',
    steps: [
      'A térképen $1$ cm a valóságban $40\\,000$ cm.',
      'Az útvonal valódi hossza $15 \\cdot 40\\,000 = 600\\,000$ cm.',
      'Átváltva: $600\\,000$ cm $= 60$ km.',
      'A túra ideje: $60 : 4 = 15$ óra.',
    ],
    wrongStep: 2,
    options: ['Átváltva: $600\\,000$ cm $= 600$ km.', 'Átváltva: $600\\,000$ cm $= 6$ km.', 'Átváltva: $600\\,000$ cm $= 0{,}6$ km.'],
    correctOption: 1,
    explanation: 'Mivel $1$ km $= 1000$ m $= 100\\,000$ cm, a $600\\,000$ cm csak $6$ km. A túra $6 : 4 = 1{,}5$ óráig tart.',
  },
  {
    id: 'afx-szaz-meretarany-2',
    subtopic: 'a-szaz-meretarany',
    levels: ['9-osztaly'],
    title: 'Az étterem alapterülete',
    errorType: 'Terület hosszúságként nagyítva',
    problem: 'Az ábrán egy téglalap alakú étterem $1 : 200$ méretarányú alaprajza látható. Hány m² az étterem valódi alapterülete?',
    figure: (
      <Svg w={300} h={190} label="6 cm széles és 4 cm magas alaprajz">
        <rect x={30} y={14} width={204} height={136} fill={FILL} stroke={BLUE} strokeWidth={3} />
        <RightAngleMark vx={30} vy={150} ux={1} uy={0} wx={0} wy={-1} r={18} />
        <T x={132} y={87}>étterem</T>
        <T x={132} y={174}>6 cm</T>
        <T x={244} y={87} a="start">4 cm</T>
      </Svg>
    ),
    steps: [
      'Az alaprajz területe $6 \\cdot 4 = 24\\text{ cm}^2$.',
      'A valódi terület: $24 \\cdot 200 = 4800\\text{ cm}^2$.',
      'Mivel $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$, ez $4800 : 10\\,000 = 0{,}48\\text{ m}^2$.',
    ],
    wrongStep: 1,
    options: [
      'A valódi terület: $24 \\cdot 200^2 = 960\\,000\\text{ cm}^2$.',
      'A valódi terület: $24 \\cdot 2 \\cdot 200 = 9600\\text{ cm}^2$.',
      'A valódi terület: $24 \\cdot 200 \\cdot 100 = 480\\,000\\text{ cm}^2$.',
    ],
    correctOption: 0,
    explanation: 'Az $1 : 200$ a hosszúságokra igaz. Mindkét oldal $200$-szorosára nő, ezért a terület $200^2 = 40\\,000$-szeres: $960\\,000\\text{ cm}^2 = 96\\text{ m}^2$. Ellenőrzés: a valóságban $12\\text{ m} \\cdot 8\\text{ m} = 96\\text{ m}^2$.',
  },
];

const szazalek: AdmissionFixItItem[] = [
  {
    id: 'afx-szaz-alapok-1',
    subtopic: 'a-szaz-alapok',
    levels: ['6-osztaly'],
    title: 'Hány jegyet adtak el?',
    errorType: 'Százalékból rossz tört',
    problem: 'Egy színházteremben $360$ ülőhely van. Az esti előadásra a jegyek $5\\%$-a nem kelt el. Hány jegyet adtak el?',
    steps: [
      'Az $5\\%$ a jegyek $\\frac{1}{5}$ része.',
      'Nem kelt el $360 : 5 = 72$ jegy.',
      'Eladtak $360 - 72 = 288$ jegyet.',
    ],
    wrongStep: 0,
    options: ['Az $5\\%$ a jegyek $\\frac{1}{2}$ része.', 'Az $5\\%$ a jegyek $\\frac{1}{50}$ része.', 'Az $5\\%$ a jegyek $\\frac{1}{20}$ része.'],
    correctOption: 2,
    explanation: 'A százalék századrészt jelent: $5\\% = \\frac{5}{100} = \\frac{1}{20}$. (Az $\\frac{1}{5}$ rész $20\\%$ lenne.) Nem kelt el $360 : 20 = 18$ jegy, tehát $360 - 18 = 342$ jegyet adtak el.',
  },
  {
    id: 'afx-szaz-alapok-2',
    subtopic: 'a-szaz-alapok',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Hány literes a tartály?',
    errorType: 'Rossz százalékalap',
    problem: 'Egy tartályban $126$ liter víz van, így a tartály $35\\%$-ig van tele. Hány liter víz hiányzik belőle, és hány literes a tartály?',
    figure: (
      <Svg w={340} h={78} label="A tartály 35 százaléka 126 liter">
        <rect x={10} y={26} width={320} height={26} fill="#fff" stroke={INK} strokeWidth={2} />
        <rect x={10} y={26} width={112} height={26} fill="#bae6fd" stroke={INK} strokeWidth={2} />
        <T x={66} y={18}>35%</T>
        <T x={66} y={70}>126 liter</T>
        <T x={226} y={70}>? liter</T>
      </Svg>
    ),
    steps: [
      'A tele tartály a $100\\%$, a $126$ liter ennek a $35\\%$-a.',
      'A hiányzó víz a tele tartály $100\\% - 35\\% = 65\\%$-a.',
      'A hiányzó víz mennyisége: $126 \\cdot 0{,}65 = 81{,}9$ liter.',
      'A tartály $126 + 81{,}9 = 207{,}9$ literes.',
    ],
    wrongStep: 2,
    options: [
      'A hiányzó víz mennyisége: $126 : 35 \\cdot 65 = 234$ liter.',
      'A hiányzó víz mennyisége: $126 - 35 = 91$ liter.',
      'A hiányzó víz mennyisége: $126 : 0{,}35 = 360$ liter.',
    ],
    correctOption: 0,
    explanation: 'A $65\\%$-ot nem a $126$ literből, hanem a tele tartályból kell venni. Az $1\\%$ $126 : 35 = 3{,}6$ liter, a hiányzó $65\\%$ $65 \\cdot 3{,}6 = 234$ liter, a tartály $126 + 234 = 360$ literes.',
  },
];

const valtozas: AdmissionFixItItem[] = [
  {
    id: 'afx-szaz-valtozas-1',
    subtopic: 'a-szaz-valtozas',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Mennyi volt a kabát eredeti ára?',
    errorType: 'Visszaszámolás az új árból',
    problem: 'Egy kabát árát $20\\%$-kal csökkentették, most $14\\,400$ Ft-ba kerül. Mennyi volt az eredeti ára?',
    steps: [
      'Az eredeti ár a mostani ár és a kedvezmény összege.',
      'A kedvezmény a $14\\,400$ Ft $20\\%$-a, vagyis $14\\,400 \\cdot 0{,}2 = 2880$ Ft.',
      'Az eredeti ár $14\\,400 + 2880 = 17\\,280$ Ft.',
    ],
    wrongStep: 1,
    options: [
      'A $14\\,400$ Ft az eredeti ár $120\\%$-a, a kedvezmény $14\\,400 : 120 \\cdot 20 = 2400$ Ft.',
      'A $14\\,400$ Ft az eredeti ár $80\\%$-a, a kedvezmény $14\\,400 : 80 \\cdot 20 = 3600$ Ft.',
      'A $14\\,400$ Ft-ot elosztjuk $20$-szal, a kedvezmény $14\\,400 : 20 = 720$ Ft.',
    ],
    correctOption: 1,
    explanation: 'A $20\\%$ az eredeti árra vonatkozik, nem a csökkentettre. A $14\\,400$ Ft az eredeti ár $80\\%$-a, a $20\\%$ tehát $3600$ Ft. Az eredeti ár $14\\,400 + 3600 = 18\\,000$ Ft volt.',
  },
  {
    id: 'afx-szaz-valtozas-2',
    subtopic: 'a-szaz-valtozas',
    levels: ['9-osztaly'],
    title: 'Hányan olvassák majd az iskolaújságot?',
    errorType: 'Százalék és százalékpont',
    problem: 'Egy $600$ fős iskolában tavaly a tanulók $40\\%$-a, idén $50\\%$-a olvasta az iskolaújságot (a létszám nem változott). Hány olvasó lesz jövőre, ha az olvasók száma ugyanannyi százalékkal nő, mint idén?',
    steps: [
      'Tavaly $600 \\cdot 0{,}4 = 240$ olvasó volt.',
      'Idén $600 \\cdot 0{,}5 = 300$ olvasó van.',
      'Az olvasók száma idén $50 - 40 = 10\\%$-kal nőtt.',
      'Jövőre $300 \\cdot 1{,}1 = 330$ olvasó lesz.',
    ],
    wrongStep: 2,
    options: [
      'Az olvasók száma idén $\\frac{60}{300} = 20\\%$-kal nőtt.',
      'Az olvasók száma idén $300 - 240 = 60\\%$-kal nőtt.',
      'Az olvasók száma idén $\\frac{60}{240} = 25\\%$-kal nőtt.',
    ],
    correctOption: 2,
    explanation: 'A $40\\%$ és az $50\\%$ közti különbség $10$ százalékpont. Az olvasók száma $240$-ről $60$-nal nőtt, ez a tavalyi olvasók $\\frac{60}{240} = 25\\%$-a. Jövőre $300 \\cdot 1{,}25 = 375$ olvasó lesz.',
  },
];

const tobblepeses: AdmissionFixItItem[] = [
  {
    id: 'afx-szaz-tobblepeses-1',
    subtopic: 'a-szaz-tobblepeses',
    levels: ['9-osztaly'],
    title: 'Kétszer leértékelt kerékpár',
    errorType: 'Százalékok összeadása',
    problem: 'Egy $80\\,000$ Ft-os kerékpár árát előbb $20\\%$-kal, majd az új árat további $15\\%$-kal csökkentették. Mennyibe kerül most?',
    steps: [
      'A két árcsökkentés együtt $20\\% + 15\\% = 35\\%$.',
      'A mostani ár az eredeti ár $100\\% - 35\\% = 65\\%$-a.',
      'A kerékpár ára $80\\,000 \\cdot 0{,}65 = 52\\,000$ Ft.',
    ],
    wrongStep: 0,
    options: [
      'Mivel $0{,}2 \\cdot 0{,}15 = 0{,}03$, a két árcsökkentés együtt $3\\%$.',
      'Mivel $0{,}8 \\cdot 0{,}85 = 0{,}68$, a két árcsökkentés együtt $32\\%$.',
      'Mivel $20 - 15 = 5$, a két árcsökkentés együtt $5\\%$.',
    ],
    correctOption: 1,
    explanation: 'A $15\\%$-ot már a csökkentett árból kell venni, ezért a két százalék nem adható össze. Az ár az eredeti $0{,}8 \\cdot 0{,}85 = 0{,}68$-szorosa lesz: $80\\,000 \\cdot 0{,}68 = 54\\,400$ Ft.',
  },
  {
    id: 'afx-szaz-tobblepeses-2',
    subtopic: 'a-szaz-tobblepeses',
    levels: ['9-osztaly'],
    title: 'Mennyi aszalt gomba lesz?',
    errorType: 'Víz és szárazanyag cseréje',
    problem: 'A friss gomba tömegének $90\\%$-a víz, az aszalt gombáénak már csak $20\\%$-a. Hány kg aszalt gomba lesz $18$ kg friss gombából?',
    steps: [
      'A friss gomba $10\\%$-a szárazanyag, ez $18 \\cdot 0{,}1 = 1{,}8$ kg.',
      'Aszaláskor csak víz távozik, a szárazanyag $1{,}8$ kg marad.',
      'Ez az $1{,}8$ kg az aszalt gomba tömegének $20\\%$-a.',
      'Az aszalt gomba tömege $1{,}8 : 0{,}2 = 9$ kg.',
    ],
    wrongStep: 2,
    options: [
      'Ez az $1{,}8$ kg az aszalt gomba tömegének $80\\%$-a.',
      'Ez az $1{,}8$ kg az aszalt gomba tömegének $70\\%$-a.',
      'Ez az $1{,}8$ kg az aszalt gomba tömegének $10\\%$-a.',
    ],
    correctOption: 0,
    explanation: 'Az aszalt gombának a $20\\%$-a víz, a szárazanyag tehát a $80\\%$-a. Így az aszalt gomba tömege $1{,}8 : 0{,}8 = 2{,}25$ kg.',
  },
];

// ── 6. Függvények és koordináta-rendszer ─────────────────────────────────────
const negyzethalo: AdmissionFixItItem[] = [
  {
    id: 'afx-fug-negyzetalo-1',
    subtopic: 'a-fug-negyzetalo',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Hová ér a csiga?',
    errorType: 'A kezdőmező is számolva',
    problem: 'A csiga a B2 mezőn ül (ezt jelöli az S betű). Először $3$ mezőt mászik jobbra, utána $2$ mezőt felfelé, végül $1$ mezőt balra. Melyik mezőre ér?',
    figure: <ChessGridFigure colLabels={['A', 'B', 'C', 'D', 'E', 'F']} rowLabels={['1', '2', '3', '4', '5']} cells={[{ col: 1, row: 1, label: 'S' }]} ariaLabel="Négyzetháló A–F oszlopokkal és 1–5 sorokkal, a csiga a B2 mezőn" maxWidth={330} />,
    steps: [
      'B2-ről $3$ mezőt jobbra lépve a D2 mezőre ér.',
      'Onnan $2$ mezőt felfelé lépve a D4 mezőre ér.',
      'Végül $1$ mezőt balra lépve a C4 mezőre ér.',
    ],
    wrongStep: 0,
    options: ['B2-ről $3$ mezőt jobbra lépve a B5 mezőre ér.', 'B2-ről $3$ mezőt jobbra lépve az F2 mezőre ér.', 'B2-ről $3$ mezőt jobbra lépve az E2 mezőre ér.'],
    correctOption: 2,
    explanation: 'Azt a mezőt, ahol a csiga ül, nem számoljuk lépésnek. Három lépés jobbra: C2, D2, E2. Utána felfelé E4, végül balra D4: a csiga a D4 mezőre ér.',
  },
  {
    id: 'afx-fug-negyzetalo-2',
    subtopic: 'a-fug-negyzetalo',
    levels: ['9-osztaly'],
    title: 'Útvonalak a P pont kikerülésével',
    errorType: 'Összeadás szorzás helyett',
    problem: 'A rácsvonalakon csak jobbra és felfelé haladva $35$-féle úton juthatunk $A$-ból $B$-be. Hány olyan út van ezek között, amelyik nem megy át a $P$ ponton?',
    figure: <GridPathFigure cols={4} rows={3} start={{ c: 0, r: 0, label: 'A' }} end={{ c: 4, r: 3, label: 'B' }} markers={[{ c: 2, r: 1, label: 'P', tone: 'rose' }]} ariaLabel="4-szer 3-as rács: A a bal alsó, B a jobb felső sarok, P az A-tól 2-vel jobbra és 1-gyel feljebb" maxWidth={320} />,
    steps: [
      '$A$-ból $P$-be $2$ lépés jobbra és $1$ lépés felfelé visz, ennek $3$-féle sorrendje van.',
      '$P$-ből $B$-be $2$ lépés jobbra és $2$ lépés felfelé visz, ennek $6$-féle sorrendje van.',
      'A $P$ ponton átmenő utak száma $3 + 6 = 9$.',
      'A $P$ pontot $35 - 9 = 26$ út kerüli el.',
    ],
    wrongStep: 2,
    options: [
      'A $P$ ponton átmenő utak száma $3 \\cdot 6 \\cdot 2 = 36$.',
      'A $P$ ponton átmenő utak száma $3 \\cdot 6 = 18$.',
      'A $P$ ponton átmenő utak száma $6 - 3 = 3$.',
    ],
    correctOption: 1,
    explanation: 'Az $A$-ból $P$-be vezető $3$ út mindegyike $6$-féleképpen folytatható $B$-ig, ezért szorozni kell: $3 \\cdot 6 = 18$ út megy át $P$-n. A $P$ pontot $35 - 18 = 17$ út kerüli el.',
  },
];

const koordinatak: AdmissionFixItItem[] = [
  {
    id: 'afx-fug-koordinata-1',
    subtopic: 'a-fug-derékszogust',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Melyik síknegyedbe jutunk?',
    errorType: 'Síknegyedek rossz számozása',
    problem: 'Az $A(-4; 2)$ pontból $6$ egységet lépünk jobbra, majd $5$ egységet lefelé. Így a $B$ pontba jutunk. Mik a $B$ pont koordinátái, és melyik síknegyedben van?',
    figure: <Plane x={[-5, 5]} y={[-4, 3]} points={[{ n: 'A', at: [-4, 2] }]} label="Koordináta-rendszer az A(−4; 2) ponttal" />,
    steps: [
      'Jobbra lépve az első koordináta nő: $-4 + 6 = 2$.',
      'Lefelé lépve a második koordináta csökken: $2 - 5 = -3$.',
      'A keresett pont $B(2; -3)$.',
      'Ez a pont a jobb alsó részben van, vagyis a II. síknegyedben.',
    ],
    wrongStep: 3,
    options: [
      'Ez a pont a jobb alsó részben van, vagyis a IV. síknegyedben.',
      'Ez a pont a jobb alsó részben van, vagyis a III. síknegyedben.',
      'Ez a pont a jobb alsó részben van, vagyis az I. síknegyedben.',
    ],
    correctOption: 0,
    explanation: 'A síknegyedeket a jobb felsőtől kezdve az óramutató járásával ellentétes irányban számozzuk: jobb felső I., bal felső II., bal alsó III., jobb alsó IV. A $B(2; -3)$ pont tehát a IV. síknegyedben van.',
  },
  {
    id: 'afx-fug-koordinata-2',
    subtopic: 'a-fug-derékszogust',
    levels: ['9-osztaly'],
    title: 'Felezőpont és tükörkép',
    errorType: 'Különbség fele összeg helyett',
    problem: 'Az $A(-4; -1)$ és $B(6; 5)$ pontokat összekötő szakasz felezőpontja $F$. Mik az $F$ pont $y$-tengelyre vonatkozó tükörképének koordinátái?',
    figure: <Plane x={[-5, 7]} y={[-2, 6]} points={[{ n: 'A', at: [-4, -1], d: [-10, 18] }, { n: 'B', at: [6, 5], d: [10, -8] }]} segments={[[[-4, -1], [6, 5]]]} label="Az A(−4; −1) és a B(6; 5) pontot összekötő szakasz" />,
    steps: [
      'Az $F$ második koordinátája $\\frac{-1 + 5}{2} = 2$.',
      'Az $F$ első koordinátája $\\frac{6 - (-4)}{2} = 5$.',
      'A felezőpont tehát $F(5; 2)$.',
      'Az $y$-tengelyre tükrözve az első koordináta előjelet vált: $F\'(-5; 2)$.',
    ],
    wrongStep: 1,
    options: [
      'Az $F$ első koordinátája $-4 + 6 = 2$.',
      'Az $F$ első koordinátája $\\frac{-4}{2} + 6 = 4$.',
      'Az $F$ első koordinátája $\\frac{-4 + 6}{2} = 1$.',
    ],
    correctOption: 2,
    explanation: 'A felezőpont koordinátája a két végpont koordinátájának átlaga, vagyis az összegük fele: $\\frac{-4 + 6}{2} = 1$. (A különbség fele a fél szakasz vízszintes hossza.) Így $F(1; 2)$, a tükörképe $F\'(-1; 2)$.',
  },
];

const alakzatok: AdmissionFixItItem[] = [
  {
    id: 'afx-fug-alakzatok-1',
    subtopic: 'a-fug-alakzatok',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'A téglalap negyedik csúcsa és területe',
    errorType: 'Koordináta hosszúság helyett',
    problem: 'Az $ABCD$ téglalap három csúcsa $A(-2; -1)$, $B(4; -1)$ és $C(4; 3)$. Hol van a $D$ csúcs, és hány területegység a téglalap területe?',
    figure: <Plane x={[-3, 6]} y={[-2, 4]} points={[{ n: 'A', at: [-2, -1], d: [-10, 18] }, { n: 'B', at: [4, -1], d: [12, 18] }, { n: 'C', at: [4, 3], d: [12, -7] }]} label="Koordináta-rendszer az A(−2; −1), B(4; −1) és C(4; 3) ponttal" />,
    steps: [
      'A $D$ csúcs $A$ fölött és $C$-vel egy magasságban van: $D(-2; 3)$.',
      'Az $AB$ oldal hossza $4 - (-2) = 6$ egység.',
      'A $BC$ oldal hossza $3$ egység, mert a $C$ pont második koordinátája $3$.',
      'A téglalap területe $6 \\cdot 3 = 18$ területegység.',
    ],
    wrongStep: 2,
    options: [
      'A $BC$ oldal hossza $3 - (-1) = 4$ egység.',
      'A $BC$ oldal hossza $3 - 1 = 2$ egység.',
      'A $BC$ oldal hossza $5$ egység, mert $5$ rácsponton megy át.',
    ],
    correctOption: 0,
    explanation: 'A $C$ pont második koordinátája csak azt mutatja, milyen messze van $C$ az $x$-tengelytől. A $BC$ oldal $-1$-től $3$-ig tart, ez $4$ egység. A terület $6 \\cdot 4 = 24$ területegység, és $D(-2; 3)$.',
  },
  {
    id: 'afx-fug-alakzatok-2',
    subtopic: 'a-fug-alakzatok',
    levels: ['9-osztaly'],
    title: 'Rácsháromszög területe kiegészítéssel',
    errorType: 'Elmaradt felezés',
    problem: 'Mekkora a $P(-3; -1)$, $Q(3; 1)$, $R(-1; 4)$ csúcsú háromszög területe? (Az ábrán a befoglaló téglalapot szaggatott vonal jelöli.)',
    figure: <Plane x={[-4, 5]} y={[-2, 5]} polygon={[[-3, -1], [3, 1], [-1, 4]]} box={[[-3, -1], [3, 4]]} points={[{ n: 'P', at: [-3, -1], d: [-10, 18] }, { n: 'Q', at: [3, 1], d: [14, -4] }, { n: 'R', at: [-1, 4], d: [-4, -10] }]} label="A PQR háromszög a befoglaló téglalapjában" />,
    steps: [
      'A befoglaló téglalap területe $6 \\cdot 5 = 30$ területegység.',
      'A $PQ$ oldal alatti derékszögű háromszög területe $\\frac{6 \\cdot 2}{2} = 6$.',
      'A $PR$ oldal melletti derékszögű háromszög területe $\\frac{2 \\cdot 5}{2} = 5$.',
      'A $QR$ oldal melletti derékszögű háromszög területe $4 \\cdot 3 = 12$.',
      'A $PQR$ háromszög területe $30 - (6 + 5 + 12) = 7$ területegység.',
    ],
    wrongStep: 3,
    options: [
      'A $QR$ oldal melletti derékszögű háromszög területe $\\frac{3 \\cdot 3}{2} = 4{,}5$.',
      'A $QR$ oldal melletti derékszögű háromszög területe $\\frac{4 \\cdot 3}{2} = 6$.',
      'A $QR$ oldal melletti derékszögű háromszög területe $\\frac{4 + 3}{2} = 3{,}5$.',
    ],
    correctOption: 1,
    explanation: 'A derékszögű háromszög a két befogójából készített téglalapnak csak a fele, ezért a $4 \\cdot 3$-at is felezni kell. A $PQR$ háromszög területe $30 - (6 + 5 + 6) = 13$ területegység.',
  },
];

const grafikonok: AdmissionFixItItem[] = [
  {
    id: 'afx-fug-grafikonok-1',
    subtopic: 'a-fug-grafikonok',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Dóri kerékpártúrája',
    errorType: 'Vízszintes szakasz félreértése',
    problem: 'A grafikon Dóri kerékpártúráját mutatja: hány óra alatt hány kilométert tett meg. Hány órát töltött Dóri kerékpározással?',
    figure: <TimeGraph data={[[0, 0], [1, 12], [2, 12], [3, 20]]} tMax={3} sMax={20} sStep={4} label="Idő–út grafikon: 1 óra alatt 12 km, a 2. órában végig 12 km, a 3. óra végére 20 km" />,
    steps: [
      'Az első órában Dóri $12$ km-t tett meg.',
      'Az $1.$ és a $2.$ óra között a vonal vízszintes, tehát Dóri sík úton, egyenletesen kerékpározott.',
      'A $2.$ és a $3.$ óra között $20 - 12 = 8$ km-t tett meg.',
      'Dóri összesen $1 + 1 + 1 = 3$ órát kerékpározott.',
    ],
    wrongStep: 1,
    options: [
      'Az $1.$ és a $2.$ óra között a vonal vízszintes, tehát Dóri visszafordult.',
      'Az $1.$ és a $2.$ óra között a vonal vízszintes, tehát Dóri egyre gyorsabban haladt.',
      'Az $1.$ és a $2.$ óra között a vonal vízszintes, tehát Dóri állt, pihent.',
    ],
    correctOption: 2,
    explanation: 'A vízszintes szakaszon telik az idő, de a megtett út nem nő: Dóri állt. A vonal nem a terepet mutatja! Így $1 + 1 = 2$ órát kerékpározott.',
  },
  {
    id: 'afx-fug-grafikonok-2',
    subtopic: 'a-fug-grafikonok',
    levels: ['9-osztaly'],
    title: 'A hajó átlagsebessége',
    errorType: 'Sebességek átlagolása',
    problem: 'A grafikon egy hajó útját mutatja. Hány óra alatt tenne meg a hajó $150$ km-t, ha végig a $4$ órás út átlagsebességével haladna?',
    figure: <TimeGraph data={[[0, 0], [1, 40], [4, 100]]} tMax={4} sMax={100} sStep={20} label="Idő–út grafikon: 1 óra alatt 40 km, a 4. óra végére 100 km" />,
    steps: [
      'Az első órában a hajó sebessége $40\\ \\frac{\\text{km}}{\\text{h}}$ volt.',
      'A következő $3$ órában $100 - 40 = 60$ km-t tett meg, a sebessége $60 : 3 = 20\\ \\frac{\\text{km}}{\\text{h}}$ volt.',
      'A teljes út átlagsebessége $\\frac{40 + 20}{2} = 30\\ \\frac{\\text{km}}{\\text{h}}$.',
      'Ezzel a sebességgel $150$ km-hez $150 : 30 = 5$ óra kell.',
    ],
    wrongStep: 2,
    options: [
      'A teljes út átlagsebessége $\\frac{100}{4} = 25\\ \\frac{\\text{km}}{\\text{h}}$.',
      'A teljes út átlagsebessége $40 + 20 = 60\\ \\frac{\\text{km}}{\\text{h}}$.',
      'A teljes út átlagsebessége $\\frac{60}{4} = 15\\ \\frac{\\text{km}}{\\text{h}}$.',
    ],
    correctOption: 0,
    explanation: 'Az átlagsebesség az összes út és az összes idő hányadosa: $100 : 4 = 25\\ \\frac{\\text{km}}{\\text{h}}$. A két sebesség átlaga azért rossz, mert a hajó nem egyenlő ideig haladt velük. A $150$ km-hez $150 : 25 = 6$ óra kell.',
  },
];

const linearis: AdmissionFixItItem[] = [
  {
    id: 'afx-fug-linearis-1',
    subtopic: 'a-fug-linearis',
    levels: ['9-osztaly'],
    title: 'Függvény két pontból',
    errorType: 'Meredekség fordítva',
    problem: 'Az $f(x) = ax + b$ lineáris függvény grafikonja átmegy az $A(0; 3)$ és a $B(4; 1)$ ponton. Mennyi $f(10)$?',
    figure: <Plane x={[-2, 8]} y={[-2, 5]} lines={[{ a: -0.5, b: 3, from: -2, to: 8, n: 'f', at: [7, 0.5], c: BLUE }]} points={[{ n: 'A', at: [0, 3], d: [14, -8] }, { n: 'B', at: [4, 1], d: [10, -9] }]} label="Az A(0; 3) és a B(4; 1) ponton átmenő egyenes" />,
    steps: [
      'Az egyenes az $y$-tengelyt az $A(0; 3)$ pontban metszi, ezért $b = 3$.',
      '$A$-ból $B$-be $4$ egységet lépünk jobbra és $2$ egységet lefelé.',
      'A meredekség $a = \\frac{4}{-2} = -2$.',
      'A függvény hozzárendelési szabálya $f(x) = -2x + 3$.',
      'A keresett érték $f(10) = -2 \\cdot 10 + 3 = -17$.',
    ],
    wrongStep: 2,
    options: ['A meredekség $a = \\frac{2}{4} = \\frac{1}{2}$.', 'A meredekség $a = \\frac{-2}{4} = -\\frac{1}{2}$.', 'A meredekség $a = \\frac{1}{4}$.'],
    correctOption: 1,
    explanation: 'A meredekség azt adja meg, hogy $1$ egységnyi jobbra lépéskor mennyit változik az $y$: a függőleges változást osztjuk a vízszintessel, $\\frac{-2}{4} = -\\frac{1}{2}$. Így $f(x) = -\\frac{1}{2}x + 3$ és $f(10) = -5 + 3 = -2$.',
  },
  {
    id: 'afx-fug-linearis-2',
    subtopic: 'a-fug-linearis',
    levels: ['9-osztaly'],
    title: 'Háromszög két egyenes és az y-tengely között',
    errorType: 'Rossz koordináta magasságnak',
    problem: 'Az $f(x) = -\\frac{1}{2}x + 4$ és a $g(x) = x + 1$ függvény grafikonja az $y$-tengellyel háromszöget zár be. Mekkora ennek a háromszögnek a területe?',
    figure: <Plane x={[-3, 7]} y={[-2, 6]} lines={[{ a: -0.5, b: 4, from: -3, to: 7, n: 'f', at: [6, 1.5], c: BLUE }, { a: 1, b: 1, from: -3, to: 5, n: 'g', at: [4.2, 4.2], c: GREEN }]} label="Az f és a g lineáris függvény grafikonja" />,
    steps: [
      'Az $y$-tengelyt az $f$ a $(0; 4)$, a $g$ a $(0; 1)$ pontban metszi.',
      'A háromszög $y$-tengelyen lévő oldala $4 - 1 = 3$ egység.',
      'A két egyenes metszéspontja: $-\\frac{1}{2}x + 4 = x + 1$, ebből $x = 2$, tehát $M(2; 3)$.',
      'Az $y$-tengelyen lévő oldalhoz tartozó magasság az $M$ pont második koordinátája, vagyis $3$ egység.',
      'A háromszög területe $\\frac{3 \\cdot 3}{2} = 4{,}5$ területegység.',
    ],
    wrongStep: 3,
    options: [
      'Az $y$-tengelyen lévő oldalhoz tartozó magasság az $f$ zérushelye, vagyis $8$ egység.',
      'Az $y$-tengelyen lévő oldalhoz tartozó magasság az $M$ koordinátáinak összege, vagyis $5$ egység.',
      'Az $y$-tengelyen lévő oldalhoz tartozó magasság az $M$ pont első koordinátája, vagyis $2$ egység.',
    ],
    correctOption: 2,
    explanation: 'A magasság az $M$ pont távolsága az $y$-tengelytől. Ezt az első koordináta adja meg: $2$ egység. A háromszög területe $\\frac{3 \\cdot 2}{2} = 3$ területegység.',
  },
];

// ── 10. Mérés, terület és térfogat ───────────────────────────────────────────
const mertekegysegek: AdmissionFixItItem[] = [
  {
    id: 'afx-mer-mertekegyseg-1',
    subtopic: 'a-mer-mertkegységek',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Felvágott léc',
    errorType: 'Vegyes alak hibás átváltása',
    problem: 'Egy $3$ m $5$ cm hosszú lécet $5$ egyforma darabra vágtak. Hány cm hosszú egy darab?',
    steps: ['$3$ m $= 300$ cm.', 'A léc hossza $3$ m $5$ cm $= 350$ cm.', 'Egy darab hossza $350 : 5 = 70$ cm.'],
    wrongStep: 1,
    options: ['A léc hossza $3$ m $5$ cm $= 305$ cm.', 'A léc hossza $3$ m $5$ cm $= 35$ cm.', 'A léc hossza $3$ m $5$ cm $= 3005$ cm.'],
    correctOption: 0,
    explanation: 'A $300$ cm-hez $5$ cm-t kell hozzáadni: $300 + 5 = 305$ cm. (A $350$ cm $3$ m $5$ dm lenne.) Egy darab $305 : 5 = 61$ cm hosszú.',
  },
  {
    id: 'afx-mer-mertekegyseg-2',
    subtopic: 'a-mer-mertkegységek',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Hány pohár telik meg?',
    errorType: 'Átváltás rossz irányba',
    problem: 'Egy fesztiválon $1{,}5$ hl limonádét mérnek ki $2{,}5$ dl-es poharakba. Hány pohár telik meg?',
    steps: [
      'Mivel $1$ hl $= 100$ l, a limonádé $1{,}5 \\cdot 100 = 150$ liter.',
      'A limonádé deciliterben: $150 : 10 = 15$ dl.',
      'A megtelt poharak száma $15 : 2{,}5 = 6$.',
    ],
    wrongStep: 1,
    options: [
      'A limonádé deciliterben: $150 \\cdot 100 = 15\\,000$ dl.',
      'A limonádé deciliterben: $150 : 100 = 1{,}5$ dl.',
      'A limonádé deciliterben: $150 \\cdot 10 = 1500$ dl.',
    ],
    correctOption: 2,
    explanation: 'A deciliter kisebb egység a liternél, ezért a mérőszám nő: $1$ l $= 10$ dl, így $150$ l $= 1500$ dl. A megtelt poharak száma $1500 : 2{,}5 = 600$.',
  },
];

const ido: AdmissionFixItItem[] = [
  {
    id: 'afx-mer-ido-1',
    subtopic: 'a-mer-ido',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Mennyi ideig tartott a kirándulás?',
    errorType: 'Óra 100 perccel számolva',
    problem: 'A két óra egy délutáni kirándulás kezdetét és végét mutatja. Mennyi ideig tartott a kirándulás?',
    figure: <TwoClocks a={[14, 40]} b={[17, 10]} label="Két mutatós óra: az indulás délután 2 óra 40 perckor, az érkezés 5 óra 10 perckor volt" />,
    steps: [
      'A kirándulás 14:40-kor kezdődött és 17:10-kor ért véget.',
      '14:40-től 15:00-ig $60$ perc telt el.',
      '15:00-tól 17:00-ig $2$ óra, 17:00-tól 17:10-ig $10$ perc telt el.',
      'Összesen $2$ óra $70$ perc, azaz $3$ óra $10$ perc telt el.',
    ],
    wrongStep: 1,
    options: ['14:40-től 15:00-ig $40$ perc telt el.', '14:40-től 15:00-ig $20$ perc telt el.', '14:40-től 15:00-ig $30$ perc telt el.'],
    correctOption: 1,
    explanation: 'Egy óra $60$ perc, nem $100$. A következő egész óráig $60 - 40 = 20$ perc telt el. A kirándulás $20$ perc, $2$ óra és $10$ perc, vagyis $2$ óra $30$ perc hosszú volt.',
  },
  {
    id: 'afx-mer-ido-2',
    subtopic: 'a-mer-ido',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Mikor érkezik az éjszakai vonat?',
    errorType: 'Tizedes óra percként olvasva',
    problem: 'Egy vonat este 22:50-kor indul, és az útja $2{,}4$ óráig tart. Hány órakor érkezik meg?',
    steps: [
      'Este 22:50 után $2$ órával 0:50 van.',
      'A hátralévő $0{,}4$ óra $40$ perc.',
      '0:50 után $40$ perccel 1:30 van, ekkor érkezik a vonat.',
    ],
    wrongStep: 1,
    options: [
      'A hátralévő $0{,}4$ óra $0{,}4 \\cdot 60 = 24$ perc.',
      'A hátralévő $0{,}4$ óra $4$ perc.',
      'A hátralévő $0{,}4$ óra negyed óra, vagyis $15$ perc.',
    ],
    correctOption: 0,
    explanation: 'A $0{,}4$ óra az óra négy tizede. Mivel $1$ óra $= 60$ perc, ez $0{,}4 \\cdot 60 = 24$ perc. A vonat 1:14-kor érkezik.',
  },
];

const teruletegysegek: AdmissionFixItItem[] = [
  {
    id: 'afx-mer-teruletegyseg-1',
    subtopic: 'a-mer-terulet-terfogat-egysegek',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Hány csempe kell a falra?',
    errorType: 'Terület 10-es váltószámmal',
    problem: 'Egy $6\\text{ m}^2$ területű falrészt $2$ dm oldalú négyzet alakú csempékkel burkolnak. Hány csempe kell hozzá, ha a fugákkal nem számolunk?',
    steps: [
      'Egy csempe területe $2 \\cdot 2 = 4\\text{ dm}^2$.',
      'A falrész területe $6\\text{ m}^2 = 60\\text{ dm}^2$.',
      'A szükséges csempék száma $60 : 4 = 15$.',
    ],
    wrongStep: 1,
    options: [
      'A falrész területe $6\\text{ m}^2 = 6000\\text{ dm}^2$.',
      'A falrész területe $6\\text{ m}^2 = 0{,}6\\text{ dm}^2$.',
      'A falrész területe $6\\text{ m}^2 = 600\\text{ dm}^2$.',
    ],
    correctOption: 2,
    explanation: 'Egy $1$ m oldalú négyzetbe $10$ sorban $10$, összesen $100$ darab $1\\text{ dm}^2$-es négyzet fér, ezért $1\\text{ m}^2 = 100\\text{ dm}^2$. A falhoz $600 : 4 = 150$ csempe kell.',
  },
  {
    id: 'afx-mer-teruletegyseg-2',
    subtopic: 'a-mer-terulet-terfogat-egysegek',
    levels: ['9-osztaly'],
    title: 'Öntözés tartálykocsival',
    errorType: 'Köbméter–liter váltószám',
    problem: 'Egy $2$ hektáros földet úgy öntöznek meg, hogy mindenhová $5$ mm magas vízréteg jusson. Hány $5000$ literes tartálykocsinyi víz kell hozzá?',
    steps: [
      'A föld területe $2\\text{ ha} = 20\\,000\\text{ m}^2$.',
      'A vízréteg magassága $5\\text{ mm} = 0{,}005\\text{ m}$.',
      'A víz térfogata $20\\,000 \\cdot 0{,}005 = 100\\text{ m}^3$.',
      'Literben: $100\\text{ m}^3 = 10\\,000$ liter.',
      'A szükséges fuvarok száma $10\\,000 : 5000 = 2$.',
    ],
    wrongStep: 3,
    options: [
      'Literben: $100\\text{ m}^3 = 1000$ liter.',
      'Literben: $100\\text{ m}^3 = 100\\,000$ liter.',
      'Literben: $100\\text{ m}^3 = 1\\,000\\,000$ liter.',
    ],
    correctOption: 1,
    explanation: 'Mivel $1\\text{ m}^3 = 1000\\text{ dm}^3$ és $1\\text{ dm}^3 = 1$ liter, a $100\\text{ m}^3$ víz $100\\,000$ liter. Ehhez $100\\,000 : 5000 = 20$ tartálykocsinyi víz kell.',
  },
];

const keruletTerulet: AdmissionFixItItem[] = [
  {
    id: 'afx-mer-kerulet-terulet-1',
    subtopic: 'a-mer-kerulet-terulet',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Kerítés a kert körül',
    errorType: 'Kerület és terület cseréje',
    problem: 'Egy téglalap alakú kert $9$ m hosszú és $6$ m széles. Körbekerítik, csak egy $2$ m széles kaput hagynak ki. Hány méter kerítés kell?',
    figure: (
      <Svg w={320} h={206} label="9 méter hosszú, 6 méter széles téglalap alakú kert, az alsó oldalán 2 méteres kapu">
        <rect x={20} y={14} width={234} height={156} fill="#dcfce7" />
        <path d="M 111 170 H 20 V 14 H 254 V 170 H 163" fill="none" stroke={GREEN} strokeWidth={4} />
        <RightAngleMark vx={20} vy={14} ux={1} uy={0} wx={0} wy={1} r={18} />
        <T x={137} y={40}>9 m</T>
        <T x={264} y={97} a="start">6 m</T>
        <T x={137} y={194}>kapu: 2 m</T>
      </Svg>
    ),
    steps: [
      'A kerítés a kert szélén fut körbe.',
      'A kert széle körben $9 \\cdot 6 = 54$ m hosszú.',
      'A kapu helyére nem kell kerítés: $54 - 2 = 52$ m.',
    ],
    wrongStep: 1,
    options: [
      'A kert széle körben $9 + 6 = 15$ m hosszú.',
      'A kert széle körben $9 + 6 + 9 + 6 = 30$ m hosszú.',
      'A kert széle körben $9 + 9 + 9 + 9 = 36$ m hosszú.',
    ],
    correctOption: 1,
    explanation: 'A $9 \\cdot 6$ a kert területét adja meg. A kerítéshez a kerület kell, vagyis a négy oldal összege: $30$ m. A kapu nélkül $30 - 2 = 28$ m kerítés szükséges.',
  },
  {
    id: 'afx-mer-kerulet-terulet-2',
    subtopic: 'a-mer-kerulet-terulet',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Szegély az L alakú teraszhoz',
    errorType: 'Kivágás kerületének levonása',
    problem: 'Egy $12$ m hosszú és $8$ m széles, téglalap alakú terasz egyik sarkából kimaradt egy $5$ m hosszú és $3$ m széles téglalap, így a terasz L alakú lett. Körben szegélyt kap, amelynek métere $500$ Ft. Mennyibe kerül a szegély?',
    figure: (
      <Svg w={350} h={222} label="L alakú terasz: 12 m széles, 8 m magas téglalap, a jobb felső sarkából 5 m-szer 3 m-es rész hiányzik">
        <rect x={193} y={14} width={115} height={69} fill="none" stroke="#94a3b8" strokeWidth={1.8} strokeDasharray="6 4" />
        <polygon points="32,14 193,14 193,83 308,83 308,198 32,198" fill={FILL} stroke={BLUE} strokeWidth={3} strokeLinejoin="round" />
        <RightAngleMark vx={32} vy={198} ux={1} uy={0} wx={0} wy={-1} r={18} />
        <T x={170} y={190}>12 m</T>
        <T x={42} y={110} a="start">8 m</T>
        <T x={250} y={102}>5 m</T>
        <T x={184} y={54} a="end">3 m</T>
      </Svg>
    ),
    steps: [
      'A teljes téglalap kerülete $2 \\cdot (12 + 8) = 40$ m.',
      'A kimaradt kis téglalap kerülete $2 \\cdot (5 + 3) = 16$ m.',
      'Az L alakú terasz kerülete $40 - 16 = 24$ m.',
      'A szegély ára $24 \\cdot 500 = 12\\,000$ Ft.',
    ],
    wrongStep: 2,
    options: [
      'Az L alakú terasz kerülete ugyanannyi, mint a teljes téglalapé: $40$ m.',
      'Az L alakú terasz kerülete $40 - 5 - 3 = 32$ m.',
      'Az L alakú terasz kerülete $40 + 16 = 56$ m.',
    ],
    correctOption: 0,
    explanation: 'A saroknál eltűnik egy $5$ m-es és egy $3$ m-es szakasz, de helyettük ugyanilyen hosszú új szélek keletkeznek. A kerület ezért $40$ m marad (csak a terület csökken), a szegély ára $40 \\cdot 500 = 20\\,000$ Ft.',
  },
];

const sikidomok: AdmissionFixItItem[] = [
  {
    id: 'afx-mer-sikidomok-1',
    subtopic: 'a-mer-sikidomok',
    levels: ['9-osztaly'],
    title: 'Trapéz alakú kartonlapok',
    errorType: 'Szár magasság helyett',
    problem: 'Egy húrtrapéz alakú kartonlap alapjai $14$ cm és $8$ cm, a szárai $5$ cm hosszúak, a magassága $4$ cm. Hány cm² két ilyen kartonlap területe összesen?',
    figure: (
      <Svg w={350} h={152} label="Húrtrapéz 14 cm-es és 8 cm-es alappal, 5 cm-es szárakkal és 4 cm-es magassággal">
        <polygon points="21,116 329,116 263,28 87,28" fill={FILL} stroke={BLUE} strokeWidth={2.4} strokeLinejoin="round" />
        <line x1={87} y1={28} x2={87} y2={116} stroke={RED} strokeWidth={2} strokeDasharray="5 4" />
        <RightAngleMark vx={87} vy={116} ux={1} uy={0} wx={0} wy={-1} r={17} />
        <T x={175} y={138}>14 cm</T>
        <T x={175} y={19}>8 cm</T>
        <T x={96} y={74} a="start" c={RED}>4 cm</T>
        <T x={306} y={66} a="start">5 cm</T>
        <T x={44} y={66} a="end">5 cm</T>
      </Svg>
    ),
    steps: [
      'A két alap összegének fele $\\frac{14 + 8}{2} = 11$ cm.',
      'Egy kartonlap területe $11 \\cdot 5 = 55\\text{ cm}^2$.',
      'Két kartonlap területe $2 \\cdot 55 = 110\\text{ cm}^2$.',
    ],
    wrongStep: 1,
    options: [
      'Egy kartonlap területe $\\frac{11 \\cdot 5}{2} = 27{,}5\\text{ cm}^2$.',
      'Egy kartonlap területe $(14 + 8) \\cdot 4 = 88\\text{ cm}^2$.',
      'Egy kartonlap területe $11 \\cdot 4 = 44\\text{ cm}^2$.',
    ],
    correctOption: 2,
    explanation: 'A trapéz területéhez a két alap távolsága, vagyis a magasság kell, nem a ferde szár. Egy lap területe $11 \\cdot 4 = 44\\text{ cm}^2$, a két lapé $88\\text{ cm}^2$.',
  },
  {
    id: 'afx-mer-sikidomok-2',
    subtopic: 'a-mer-sikidomok',
    levels: ['9-osztaly'],
    title: 'A rombusz magassága',
    errorType: 'Teljes átló fél helyett',
    problem: 'Egy rombusz átlói $16$ cm és $12$ cm hosszúak. Hány cm a rombusz magassága?',
    figure: (
      <Svg w={320} h={216} label="Rombusz 16 cm-es vízszintes és 12 cm-es függőleges átlóval">
        <polygon points="24,108 160,6 296,108 160,210" fill={FILL} stroke={BLUE} strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M 24 108 H 296 M 160 6 V 210" stroke={RED} strokeWidth={2} strokeDasharray="5 4" fill="none" />
        <RightAngleMark vx={160} vy={108} ux={1} uy={0} wx={0} wy={-1} r={18} />
        <T x={88} y={126} c={RED}>16 cm</T>
        <T x={168} y={160} a="start" c={RED}>12 cm</T>
      </Svg>
    ),
    steps: [
      'A rombusz területe $\\frac{16 \\cdot 12}{2} = 96\\text{ cm}^2$.',
      'Az átlók merőlegesek egymásra, és felezik egymást.',
      'A rombusz oldala a Pitagorasz-tétellel $\\sqrt{16^2 + 12^2} = \\sqrt{400} = 20$ cm.',
      'Mivel a terület az oldal és a magasság szorzata, a magasság $96 : 20 = 4{,}8$ cm.',
    ],
    wrongStep: 2,
    options: [
      'A rombusz oldala a Pitagorasz-tétellel $\\sqrt{8^2 + 6^2} = \\sqrt{100} = 10$ cm.',
      'A rombusz oldala a két fél átló összege: $8 + 6 = 14$ cm.',
      'A rombusz oldala a Pitagorasz-tétellel $\\sqrt{16^2 - 12^2} = \\sqrt{112} \\approx 10{,}6$ cm.',
    ],
    correctOption: 0,
    explanation: 'A két átló négy derékszögű háromszögre bontja a rombuszt, ezek befogói a fél átlók: $8$ cm és $6$ cm. Az oldal tehát $10$ cm, a magasság $96 : 10 = 9{,}6$ cm.',
  },
];

const kor: AdmissionFixItItem[] = [
  {
    id: 'afx-mer-kor-1',
    subtopic: 'a-mer-kor',
    levels: ['9-osztaly'],
    title: 'Sétaút a medence körül',
    errorType: 'Különbség négyzete',
    problem: 'Egy kör alakú medence átmérője $8$ m. Körülötte mindenhol $2$ m széles sétaút van. Hány m² a sétaút területe? ($\\pi \\approx 3{,}14$)',
    figure: (
      <Svg w={300} h={250} label="8 méter átmérőjű kör alakú medence, körülötte 2 méter széles gyűrű alakú sétaút">
        <circle cx={150} cy={125} r={114} fill="#fef3c7" stroke={INK} strokeWidth={2} />
        <circle cx={150} cy={125} r={76} fill="#bae6fd" stroke={INK} strokeWidth={2} />
        <line x1={74} y1={125} x2={226} y2={125} stroke={RED} strokeWidth={2.2} />
        <line x1={226} y1={125} x2={264} y2={125} stroke={BLUE} strokeWidth={2.6} />
        <circle cx={150} cy={125} r={3.5} fill={INK} />
        <T x={150} y={114} c={RED}>8 m</T>
        <T x={245} y={114} c={BLUE}>2 m</T>
        <T x={150} y={160} s={13}>medence</T>
        <T x={150} y={225} s={13}>sétaút</T>
      </Svg>
    ),
    steps: [
      'A medence sugara $8 : 2 = 4$ m.',
      'A külső kör sugara $4 + 2 = 6$ m.',
      'A sétaút területe $(6 - 4)^2 \\cdot \\pi = 4\\pi\\text{ m}^2$.',
      'Ez közelítőleg $4 \\cdot 3{,}14 = 12{,}56\\text{ m}^2$.',
    ],
    wrongStep: 2,
    options: [
      'A sétaút területe $(6^2 + 4^2) \\cdot \\pi = 52\\pi\\text{ m}^2$.',
      'A sétaút területe $(6^2 - 4^2) \\cdot \\pi = 20\\pi\\text{ m}^2$.',
      'A sétaút területe $2 \\cdot 6 \\cdot \\pi - 2 \\cdot 4 \\cdot \\pi = 4\\pi\\text{ m}^2$.',
    ],
    correctOption: 1,
    explanation: 'A nagy kör területéből a kis kör területét kell kivonni: előbb négyzetre emelünk, aztán kivonunk. $36\\pi - 16\\pi = 20\\pi \\approx 20 \\cdot 3{,}14 = 62{,}8\\text{ m}^2$.',
  },
  {
    id: 'afx-mer-kor-2',
    subtopic: 'a-mer-kor',
    levels: ['9-osztaly'],
    title: 'Félkör alakú virágágyás',
    errorType: 'Kimaradt átmérő',
    problem: 'Egy félkör alakú virágágyás sugara $5$ m. Az ágyást körben, minden oldalról szegéllyel veszik körül, $1$ m szegély $1000$ Ft. Mennyibe kerül a szegély? ($\\pi \\approx 3{,}14$)',
    figure: (
      <Svg w={320} h={186} label="5 méter sugarú félkör">
        <path d="M 30 150 A 130 130 0 0 1 290 150 Z" fill="#dcfce7" stroke={GREEN} strokeWidth={3} strokeLinejoin="round" />
        <circle cx={160} cy={150} r={4} fill={INK} />
        <line x1={160} y1={150} x2={251.9} y2={58.1} stroke={RED} strokeWidth={2.2} strokeDasharray="5 4" />
        <T x={192} y={98} a="end" c={RED}>5 m</T>
      </Svg>
    ),
    steps: [
      'A teljes kör kerülete $2 \\cdot 5 \\cdot 3{,}14 = 31{,}4$ m.',
      'A félkörív hossza $31{,}4 : 2 = 15{,}7$ m.',
      'A szegély teljes hossza ugyanennyi, vagyis $15{,}7$ m.',
      'A szegély ára $15{,}7 \\cdot 1000 = 15\\,700$ Ft.',
    ],
    wrongStep: 2,
    options: [
      'A szegély teljes hossza $15{,}7 + 5 = 20{,}7$ m.',
      'A szegély teljes hossza $31{,}4 + 10 = 41{,}4$ m.',
      'A szegély teljes hossza $15{,}7 + 10 = 25{,}7$ m.',
    ],
    correctOption: 2,
    explanation: 'A félkör alakú ágyást a félkörív mellett az egyenes oldal, vagyis a $10$ m-es átmérő is határolja. A szegély $15{,}7 + 10 = 25{,}7$ m hosszú, az ára $25\\,700$ Ft.',
  },
];

const testek: AdmissionFixItItem[] = [
  {
    id: 'afx-mer-testek-1',
    subtopic: 'a-mer-testek',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Hány kiskockából áll?',
    errorType: 'Takart kockák kimaradtak',
    problem: 'Hány kiskockából áll az építmény? Minden kiskocka alatt a földig kiskockák vannak, és az építmény mögött nincs elrejtett kocka.',
    figure: <Cubes heights={[[3, 2, 1], [2, 1, 0]]} s={40} label="Háromemeletes kiskocka-építmény: hátul három oszlop 3, 2 és 1 kocka magas, elöl két oszlop 2 és 1 kocka magas" />,
    steps: ['A felső szinten $1$ kocka van.', 'A középső szinten $3$ kocka van.', 'Az alsó szinten $3$ kocka van.', 'Összesen $1 + 3 + 3 = 7$ kockából áll.'],
    wrongStep: 2,
    options: ['Az alsó szinten $5$ kocka van.', 'Az alsó szinten $4$ kocka van.', 'Az alsó szinten $6$ kocka van.'],
    correctOption: 0,
    explanation: 'Az alsó szinten csak $3$ kocka látszik, de a magasabb oszlopok alatt még $2$ takart kocka van. Ez $5$ oszlop, tehát lent $5$ kocka. Az építmény $1 + 3 + 5 = 9$ kockából áll.',
  },
  {
    id: 'afx-mer-testek-2',
    subtopic: 'a-mer-testek',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Ötszög alapú hasáb drótból',
    errorType: 'Élek kétszer számolva',
    problem: 'Drótból elkészítjük egy egyenes hasáb élvázát. Az alaplapja olyan ötszög, amelynek minden oldala $4$ cm, a hasáb magassága $10$ cm. Hány cm drót kell hozzá?',
    figure: (
      <Prism base={[[114, 190], [160, 170], [206, 190], [188, 222], [132, 222]]} h={140} w={300} H={240} label="Ötszög alapú egyenes hasáb, alapéle 4 cm, magassága 10 cm">
        <T x={160} y={237}>4 cm</T>
        <T x={215} y={120} a="start">10 cm</T>
      </Prism>
    ),
    steps: [
      'Az alaplapnak és a fedőlapnak $5$-$5$ éle van, ez $10$ darab $4$ cm-es él.',
      'Ezek együttes hossza $10 \\cdot 4 = 40$ cm.',
      'Az oldalélek hossza együtt $10 \\cdot 10 = 100$ cm, mert a hasábnak $10$ csúcsa van.',
      'Összesen $40 + 100 = 140$ cm drót kell.',
    ],
    wrongStep: 2,
    options: [
      'Az oldalélek hossza együtt $5 \\cdot 4 = 20$ cm, mert a hasábnak $5$ oldaléle van.',
      'Az oldalélek hossza együtt $5 \\cdot 10 = 50$ cm, mert a hasábnak $5$ oldaléle van.',
      'Az oldalélek hossza együtt $7 \\cdot 10 = 70$ cm, mert a hasábnak $7$ lapja van.',
    ],
    correctOption: 1,
    explanation: 'Minden oldalél két csúcsot köt össze, ezért $10$ csúcshoz csak $5$ oldalél tartozik. Az oldalélek együtt $50$ cm hosszúak, a drót $40 + 50 = 90$ cm.',
  },
];

const teglatest: AdmissionFixItItem[] = [
  {
    id: 'afx-mer-teglatest-1',
    subtopic: 'a-mer-teglatest',
    levels: ['8-osztaly', '6-osztaly'],
    title: 'Hány kiskocka fér még a dobozba?',
    errorType: 'Rétegek hozzáadása szorzás helyett',
    problem: 'Egy doboz belül $6$ cm hosszú, $4$ cm széles és $3$ cm magas. Olyan kiskockákkal töltjük meg, amelyeknek minden éle $1$ cm. Már $8$ kiskocka van benne. Hány kiskocka fér még bele?',
    figure: (
      <Prism base={[[30, 180], [90, 130], [300, 130], [240, 180]]} h={105} w={350} H={212} label="6 cm hosszú, 4 cm széles, 3 cm magas doboz">
        <T x={135} y={202}>6 cm</T>
        <T x={278} y={172} a="start">4 cm</T>
        <T x={308} y={82} a="start">3 cm</T>
      </Prism>
    ),
    steps: [
      'Az alsó rétegbe $4$ sorban soronként $6$ kiskocka fér, ez $4 \\cdot 6 = 24$ kiskocka.',
      'A doboz $3$ cm magas, ezért $3$ réteg fér bele.',
      'A teli dobozban $24 + 3 = 27$ kiskocka van.',
      'Még $27 - 8 = 19$ kiskocka fér bele.',
    ],
    wrongStep: 2,
    options: [
      'A teli dobozban $24 + 24 = 48$ kiskocka van.',
      'A teli dobozban $24 + 24 + 24 + 24 = 96$ kiskocka van.',
      'A teli dobozban $24 + 24 + 24 = 72$ kiskocka van.',
    ],
    correctOption: 2,
    explanation: 'Mindhárom rétegben $24$ kiskocka van, ezért $3 \\cdot 24 = 72$ kiskocka tölti meg a dobozt. Még $72 - 8 = 64$ kiskocka fér bele.',
  },
  {
    id: 'afx-mer-teglatest-2',
    subtopic: 'a-mer-teglatest',
    levels: ['6-osztaly', '9-osztaly'],
    title: 'Három összeragasztott kocka',
    errorType: 'Ragasztásnál eltűnő lapok',
    problem: 'Három $4$ cm élű kockát egy sorba ragasztunk, teljes lapjukkal egymáshoz. Hány cm² a keletkező test felszíne?',
    figure: <Cubes heights={[[1, 1, 1]]} s={58} label="Három egyforma kocka egy sorban összeragasztva" />,
    steps: [
      'Egy kockalap területe $4 \\cdot 4 = 16\\text{ cm}^2$.',
      'A három kockának ragasztás előtt összesen $3 \\cdot 6 = 18$ lapja van.',
      'Két helyen ragasztunk, így $2$ lap tűnik el, marad $18 - 2 = 16$ lap.',
      'A test felszíne $16 \\cdot 16 = 256\\text{ cm}^2$.',
    ],
    wrongStep: 2,
    options: [
      'Két helyen ragasztunk, így $2 \\cdot 2 = 4$ lap tűnik el, marad $18 - 4 = 14$ lap.',
      'Három kockát ragasztunk, így $3$ lap tűnik el, marad $18 - 3 = 15$ lap.',
      'Három kockát ragasztunk, így $3 \\cdot 2 = 6$ lap tűnik el, marad $18 - 6 = 12$ lap.',
    ],
    correctOption: 0,
    explanation: 'Minden ragasztásnál két lap tűnik el: mindkét kockáé. Így $18 - 4 = 14$ lap marad kívül, a felszín $14 \\cdot 16 = 224\\text{ cm}^2$.',
  },
];

const hasabHenger: AdmissionFixItItem[] = [
  {
    id: 'afx-mer-hasab-henger-1',
    subtopic: 'a-mer-hasab-henger',
    levels: ['9-osztaly'],
    title: 'Háromszög alapú hasáb felszíne',
    errorType: 'Kimaradt fedőlap',
    problem: 'Egy egyenes hasáb alaplapja olyan derékszögű háromszög, amelynek oldalai $9$ cm, $12$ cm és $15$ cm. A hasáb magassága $20$ cm. Hány cm² a hasáb felszíne?',
    figure: (
      <Prism base={[[80, 224], [123, 194], [200, 224]]} h={160} w={320} H={256} label="Derékszögű háromszög alapú egyenes hasáb, az alapélek 9, 12 és 15 cm, a magasság 20 cm">
        <T x={140} y={245}>15 cm</T>
        <T x={94} y={42} a="end">9 cm</T>
        <T x={168} y={42} a="start">12 cm</T>
        <T x={209} y={146} a="start">20 cm</T>
      </Prism>
    ),
    steps: [
      'Az alaplap területe $\\frac{9 \\cdot 12}{2} = 54\\text{ cm}^2$.',
      'Az alaplap kerülete $9 + 12 + 15 = 36$ cm.',
      'A palást területe $36 \\cdot 20 = 720\\text{ cm}^2$.',
      'A hasáb felszíne $54 + 720 = 774\\text{ cm}^2$.',
    ],
    wrongStep: 3,
    options: [
      'A hasáb felszíne $2 \\cdot (54 + 720) = 1548\\text{ cm}^2$.',
      'A hasáb felszíne $2 \\cdot 54 + 720 = 828\\text{ cm}^2$.',
      'A hasáb felszíne $3 \\cdot 54 + 720 = 882\\text{ cm}^2$.',
    ],
    correctOption: 1,
    explanation: 'A hasábot a paláston kívül két egybevágó lap határolja: az alaplap és a fedőlap. A felszín $A = 2 \\cdot 54 + 720 = 828\\text{ cm}^2$.',
  },
  {
    id: 'afx-mer-hasab-henger-2',
    subtopic: 'a-mer-hasab-henger',
    levels: ['9-osztaly'],
    title: 'Milyen magasan áll a víz?',
    errorType: 'Átmérő sugár helyett',
    problem: 'Egy henger alakú edény belső átmérője $20$ cm. Beleöntünk $3{,}14$ liter vizet, és nem folyik ki. Milyen magasan áll benne a víz? ($\\pi \\approx 3{,}14$)',
    figure: (
      <Svg w={260} h={240} label="Henger alakú edény, belső átmérője 20 cm">
        <path d="M 60 50 V 195 A 70 18 0 0 0 200 195 V 50" fill={FILL} stroke={BLUE} strokeWidth={2.4} />
        <path d="M 60 195 A 70 18 0 0 1 200 195" fill="none" stroke="#94a3b8" strokeWidth={1.6} strokeDasharray="5 4" />
        <ellipse cx={130} cy={50} rx={70} ry={18} fill="#fff" stroke={BLUE} strokeWidth={2.4} />
        <line x1={60} y1={50} x2={200} y2={50} stroke={RED} strokeWidth={2} />
        <T x={130} y={22} c={RED}>20 cm</T>
      </Svg>
    ),
    steps: [
      'A víz térfogata $3{,}14$ liter $= 3140\\text{ cm}^3$.',
      'Az edény alaplapjának területe $20^2 \\cdot 3{,}14 = 1256\\text{ cm}^2$.',
      'A víz magassága a térfogat és az alapterület hányadosa: $3140 : 1256 = 2{,}5$ cm.',
    ],
    wrongStep: 1,
    options: [
      'Az edény alaplapjának területe $20 \\cdot 3{,}14 = 62{,}8\\text{ cm}^2$.',
      'Az edény alaplapjának területe $\\frac{20^2 \\cdot 3{,}14}{2} = 628\\text{ cm}^2$.',
      'Az edény alaplapjának területe $10^2 \\cdot 3{,}14 = 314\\text{ cm}^2$.',
    ],
    correctOption: 2,
    explanation: 'A kör területéhez a sugár kell, az pedig az átmérő fele: $10$ cm. Az alapterület $314\\text{ cm}^2$, a víz $3140 : 314 = 10$ cm magasan áll.',
  },
];

export const fixIt050610: AdmissionFixItItem[] = [
  ...aranyossag,
  ...arany,
  ...meretarany,
  ...szazalek,
  ...valtozas,
  ...tobblepeses,
  ...negyzethalo,
  ...koordinatak,
  ...alakzatok,
  ...grafikonok,
  ...linearis,
  ...mertekegysegek,
  ...ido,
  ...teruletegysegek,
  ...keruletTerulet,
  ...sikidomok,
  ...kor,
  ...testek,
  ...teglatest,
  ...hasabHenger,
];
