import type { AdmissionFixItItem } from '../types';
import { RightAngleMark } from '../../topics/07-geometriai-alakzatok/01-alapfogalmak/figures';
import { ClockAngleFigure } from '../../topics/07-geometriai-alakzatok/02-szogek/figures';

const SLATE = '#334155';
const PURPLE = '#7c3aed';
const ROSE = '#e11d48';
const EMERALD = '#059669';
const AMBER = '#b45309';
const LILAC = 'rgba(124,58,237,0.10)';
const MINT = 'rgba(5,150,105,0.12)';

type P = [number, number];
/** [pont, felirat, dx, dy, szín] – az eltolás képpontban, lefelé pozitív */
type Pt = [P, string, number, number, string?];

/** Az o ponttól r távolságra, deg fokos irányban lévő pont. */
const pol = (r: number, deg: number, o: P = [0, 0]): P => [
  o[0] + r * Math.cos((deg * Math.PI) / 180),
  o[1] + r * Math.sin((deg * Math.PI) / 180),
];

/**
 * Méretarányos vázlat matematikai koordinátákkal (y felfelé nő).
 * box: [xMin, yMin, xMax, yMax]; u: egy egység képpontban.
 */
function Geo({
  aria,
  box: [x0, y0, x1, y1],
  u,
  pad = 24,
  grid = false,
  axes = false,
  polys = [],
  circles = [],
  segs = [],
  rights = [],
  arcs = [],
  pts = [],
  texts = [],
}: {
  aria: string;
  box: [number, number, number, number];
  u: number;
  pad?: number;
  grid?: boolean;
  axes?: boolean;
  polys?: { p: P[]; c?: string; fill?: string }[];
  circles?: { o: P; r: number; c?: string }[];
  segs?: { a: P; b: P; c?: string; dash?: boolean; w?: number; arrow?: boolean }[];
  /** derékszög: csúcs és egy-egy pont a két száron */
  rights?: [P, P, P][];
  /** szögív: v csúcs, a és b a szárakon; r az ív sugara, tr a felirat távolsága képpontban */
  arcs?: { v: P; a: P; b: P; r?: number; t?: string; tr?: number; c?: string }[];
  pts?: Pt[];
  texts?: { at: P; t: string; dx?: number; dy?: number; c?: string }[];
}) {
  const W = (x1 - x0) * u + 2 * pad;
  const H = (y1 - y0) * u + 2 * pad;
  const X = (x: number) => pad + (x - x0) * u;
  const Y = (y: number) => H - pad - (y - y0) * u;
  const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const halo = { stroke: '#ffffff', strokeWidth: 3, paintOrder: 'stroke', fontWeight: 700 } as const;
  return (
    <svg viewBox={`0 0 ${W.toFixed(1)} ${H.toFixed(1)}`} role="img" aria-label={aria} style={{ width: '100%', maxWidth: W }}>
      <rect width={W} height={H} rx={10} fill="#ffffff" />
      {grid && (
        <g stroke="#cbd5e1" strokeWidth={1}>
          {range(x0, x1).map((x) => (
            <line key={`x${x}`} x1={X(x)} x2={X(x)} y1={Y(y0)} y2={Y(y1)} />
          ))}
          {range(y0, y1).map((y) => (
            <line key={`y${y}`} y1={Y(y)} y2={Y(y)} x1={X(x0)} x2={X(x1)} />
          ))}
        </g>
      )}
      {axes && (
        <g fontSize={13} textAnchor="middle">
          <g stroke={SLATE} strokeWidth={1.8} fill="none">
            <line x1={X(x0) - 8} x2={X(x1) + 12} y1={Y(0)} y2={Y(0)} />
            <line x1={X(0)} x2={X(0)} y1={Y(y0) + 8} y2={Y(y1) - 12} />
            <path d={`M ${X(x1) + 6} ${Y(0) - 4} l 6 4 l -6 4 M ${X(0) - 4} ${Y(y1) - 6} l 4 -6 l 4 6`} />
          </g>
          <g fill={SLATE} {...halo}>
            <text x={X(x1) + 12} y={Y(0) - 9}>x</text>
            <text x={X(0) + 13} y={Y(y1) - 8}>y</text>
            <text x={X(1)} y={Y(0) + 16}>1</text>
            <text x={X(0) - 9} y={Y(1) + 5}>1</text>
          </g>
        </g>
      )}
      {polys.map((q, i) => (
        <polygon
          key={i}
          points={q.p.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')}
          fill={q.fill ?? LILAC}
          stroke={q.c ?? SLATE}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
      ))}
      {circles.map((k, i) => (
        <circle key={i} cx={X(k.o[0])} cy={Y(k.o[1])} r={k.r * u} fill="none" stroke={k.c ?? PURPLE} strokeWidth={2.2} />
      ))}
      {segs.map((s, i) => {
        const [ax, ay, bx, by] = [X(s.a[0]), Y(s.a[1]), X(s.b[0]), Y(s.b[1])];
        const deg = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
        return (
          <g key={i} stroke={s.c ?? SLATE} strokeWidth={s.w ?? 2.2} strokeLinecap="round" fill="none">
            <line x1={ax} y1={ay} x2={bx} y2={by} strokeDasharray={s.dash ? '6 5' : undefined} />
            {s.arrow && <path d="M -10 -5 L 0 0 L -10 5" transform={`translate(${bx} ${by}) rotate(${deg})`} />}
          </g>
        );
      })}
      {arcs.map((g, i) => {
        const dir = (q: P) => Math.atan2(q[1] - g.v[1], q[0] - g.v[0]);
        const s = dir(g.a);
        const raw = dir(g.b) - s;
        const d = Math.atan2(Math.sin(raw), Math.cos(raw));
        const r = g.r ?? 26;
        const at = (t: number, l: number) => [X(g.v[0]) + l * Math.cos(t), Y(g.v[1]) - l * Math.sin(t)];
        const [ax, ay] = at(s, r);
        const [bx, by] = at(s + d, r);
        const [tx, ty] = at(s + d / 2, g.tr ?? r + 16);
        return (
          <g key={i}>
            <path
              d={`M ${ax.toFixed(1)} ${ay.toFixed(1)} A ${r} ${r} 0 0 ${d > 0 ? 0 : 1} ${bx.toFixed(1)} ${by.toFixed(1)}`}
              fill="none"
              stroke={g.c ?? ROSE}
              strokeWidth={2}
            />
            {g.t && (
              <text x={tx} y={ty + 5} textAnchor="middle" fontSize={14} fill={g.c ?? ROSE} {...halo}>
                {g.t}
              </text>
            )}
          </g>
        );
      })}
      {rights.map(([v, a, b], i) => (
        <RightAngleMark
          key={i}
          vx={X(v[0])}
          vy={Y(v[1])}
          ux={a[0] - v[0]}
          uy={v[1] - a[1]}
          wx={b[0] - v[0]}
          wy={v[1] - b[1]}
          color={ROSE}
        />
      ))}
      {pts.map(([p, l, dx, dy, c], i) => (
        <g key={i} fill={c ?? SLATE}>
          <circle cx={X(p[0])} cy={Y(p[1])} r={3.4} />
          <text x={X(p[0]) + dx} y={Y(p[1]) + dy + 5} textAnchor="middle" fontSize={15} {...halo}>
            {l}
          </text>
        </g>
      ))}
      {texts.map((t, i) => (
        <text
          key={i}
          x={X(t.at[0]) + (t.dx ?? 0)}
          y={Y(t.at[1]) + (t.dy ?? 0) + 5}
          textAnchor="middle"
          fontSize={14}
          fill={t.c ?? SLATE}
          {...halo}
        >
          {t.t}
        </text>
      ))}
    </svg>
  );
}

const L4 = '8-osztaly' as const;
const L6 = '6-osztaly' as const;
const L8 = '9-osztaly' as const;

// ── 7. Geometriai alakzatok ────────────────────────────────────────────────
const tanA = pol(2, 55);
const tanP: P = [2 / Math.cos((55 * Math.PI) / 180), 0];
const chainB = pol(1, 24);
const chainC: P = [2 * chainB[0], 0];
const chainD = pol(1, 72, chainC);
// ABC háromszög: A = 50°, B = 70°, AC = 10; az A-ból induló szögfelező D-ben metszi BC-t (BD : DC = AB : AC)
const bisC = pol(10, 50);
const bisB: P = [bisC[0] + bisC[1] / Math.tan((70 * Math.PI) / 180), 0];
const bisK = bisB[0] / (bisB[0] + 10);
const bisD: P = [bisB[0] + (bisC[0] - bisB[0]) * bisK, bisC[1] * bisK];

const topic7: AdmissionFixItItem[] = [
  {
    id: 'afx-geo-alapfogalmak-1',
    subtopic: 'a-geo-alapfogalmak',
    levels: [L4, L6],
    title: 'Melyik egyenes merőleges az a-ra?',
    errorType: 'Metsző és merőleges keverése',
    problem: 'Négy egyenest rajzoltunk a négyzethálóra: $a$, $b$, $c$ és $d$. Melyik egyenesek merőlegesek az $a$ egyenesre?',
    figure: (
      <Geo
        aria="Négyzethálón két vízszintes egyenes (a és b), egy függőleges (c) és egy ferde (d)"
        box={[0, 0, 11, 6]}
        u={27}
        grid
        segs={[
          { a: [0, 5], b: [11, 5], c: PURPLE, w: 2.8 },
          { a: [0, 2], b: [11, 2], c: EMERALD, w: 2.8 },
          { a: [3, 0], b: [3, 6], c: ROSE, w: 2.8 },
          { a: [5, 0], b: [9, 6], c: AMBER, w: 2.8 },
        ]}
        texts={[
          { at: [0.5, 5], t: 'a', dy: -13, c: PURPLE },
          { at: [0.5, 2], t: 'b', dy: -13, c: EMERALD },
          { at: [3, 0.5], t: 'c', dx: 13, c: ROSE },
          { at: [5.33, 0.5], t: 'd', dx: 16, dy: 3, c: AMBER },
        ]}
      />
    ),
    steps: [
      'Az $a$ és a $b$ is vízszintes rácsvonalon fut, ezért $a$ és $b$ párhuzamos.',
      'A $c$ függőleges rácsvonalon fut, ezért merőleges az $a$-ra.',
      'A $d$ metszi az $a$ egyenest, ezért a $d$ is merőleges az $a$-ra.',
      'Az $a$ egyenesre tehát a $c$ és a $d$ merőleges.',
    ],
    wrongStep: 2,
    options: [
      'A $d$ metszi az $a$ egyenest, ezért párhuzamos vele.',
      'A $d$ metszi az $a$-t, de nem derékszögben, ezért nem merőleges rá.',
      'A $d$ és az $a$ soha nem találkozik, ezért párhuzamosak.',
    ],
    correctOption: 1,
    explanation:
      'Nem minden metsző egyenes merőleges: a merőleges egyenesek derékszögben metszik egymást. A $d$ ferdén fut, ezért csak a $c$ egyenes merőleges az $a$-ra.',
  },
  {
    id: 'afx-geo-alapfogalmak-2',
    subtopic: 'a-geo-alapfogalmak',
    levels: [L6, L8],
    title: 'Két párhuzamos egyenes távolsága',
    errorType: 'Ferde szakasz mint távolság',
    problem:
      'Az $e$ és az $f$ egyenes párhuzamos, a $P$ pont közöttük van, az $f$-től 5 cm-re. A $P$-ből három szakaszt húztunk az $e$ egyeneshez: $PA = 13$ cm, $PB = 12$ cm, $PC = 15$ cm. Mekkora az $e$ és az $f$ távolsága?',
    figure: (
      <Geo
        aria="Két párhuzamos egyenes között a P pont, belőle három szakasz az e egyeneshez, a PB merőleges"
        box={[-10, -12, 13, 5]}
        u={13}
        segs={[
          { a: [-10, 5], b: [13, 5], c: EMERALD },
          { a: [-10, -12], b: [13, -12], c: PURPLE },
          { a: [0, 0], b: [-5, -12] },
          { a: [0, 0], b: [0, -12] },
          { a: [0, 0], b: [9, -12] },
        ]}
        rights={[[[0, -12], [1, -12], [0, 0]]]}
        pts={[
          [[0, 0], 'P', 0, -14],
          [[-5, -12], 'A', 0, 14],
          [[0, -12], 'B', 0, 14],
          [[9, -12], 'C', 0, 14],
        ]}
        texts={[
          { at: [12, 5], t: 'f', dy: -13, c: EMERALD },
          { at: [12, -12], t: 'e', dy: -13, c: PURPLE },
          { at: [-2.5, -6], t: '13 cm', dx: -28 },
          { at: [0, -7.5], t: '12 cm', dx: 23 },
          { at: [4.5, -6], t: '15 cm', dx: 30 },
        ]}
      />
    ),
    steps: [
      'A $P$ a két párhuzamos között van, ezért $P$-nek az $e$-től és az $f$-től mért távolságát össze kell adni.',
      'A $P$ távolsága az $e$ egyenestől a $PA$ szakasz hossza: 13 cm.',
      'A $P$ távolsága az $f$ egyenestől 5 cm.',
      'Az $e$ és az $f$ távolsága: $13 + 5 = 18$ cm.',
    ],
    wrongStep: 1,
    options: [
      'A $P$ távolsága az $e$ egyenestől a leghosszabb szakasz, a $PC$ hossza: 15 cm.',
      'A $P$ távolsága az $e$ egyenestől a $PA$ és a $PB$ összege: 25 cm.',
      'A $P$ távolsága az $e$ egyenestől a merőleges $PB$ szakasz hossza: 12 cm.',
    ],
    correctOption: 2,
    explanation:
      'Pont és egyenes távolsága mindig a merőleges szakasz hossza, ez a legrövidebb út. A $P$ és az $e$ távolsága $PB = 12$ cm, a két párhuzamosé $12 + 5 = 17$ cm.',
  },
  {
    id: 'afx-geo-szogek-1',
    subtopic: 'a-geo-szogek',
    levels: [L4, L6],
    title: 'Öt óra van',
    errorType: 'Hegyes- és tompaszög cseréje',
    problem: 'Pontosan 5 óra van. Milyen szöget zár be az óra két mutatója: hegyesszöget, derékszöget vagy tompaszöget?',
    figure: <ClockAngleFigure hour={5} showArc={false} ariaText="Óralap, amely pontosan 5 órát mutat" maxWidth={220} />,
    steps: [
      'Az óralapot a számok 12 egyforma részre osztják.',
      'A derékszög a teljes kör negyede, ez 3 rész.',
      '5 órakor a két mutató között 5 rész van.',
      'Az 5 rész több, mint 3 rész, de kevesebb, mint 6, ezért ez hegyesszög.',
    ],
    wrongStep: 3,
    options: [
      'Az 5 rész több, mint 3 rész, de kevesebb, mint 6, ezért ez tompaszög.',
      'Az 5 rész több, mint 3 rész, de kevesebb, mint 6, ezért ez derékszög.',
      'Az 5 rész több, mint 3 rész, de kevesebb, mint 6, ezért ez egyenesszög.',
    ],
    correctOption: 0,
    explanation:
      'A hegyesszög kisebb a derékszögnél, a tompaszög nagyobb nála, de kisebb az egyenesszögnél. Az 5 rész nagyobb a derékszögnél (3 rész), ezért a mutatók tompaszöget zárnak be.',
  },
  {
    id: 'afx-geo-szogek-2',
    subtopic: 'a-geo-szogek',
    levels: [L8],
    title: 'Két szög párhuzamosok között',
    errorType: 'Társszögek egyenlőnek véve',
    problem:
      'Az $e$ és az $f$ egyenes párhuzamos, a $g$ egyenes mindkettőt metszi. Az ábrán $\\alpha = 2x + 20^\\circ$ és $\\beta = x + 40^\\circ$. Mekkora az $\\alpha$ szög?',
    figure: (
      <Geo
        aria="Két párhuzamos egyenes és egy metsző egyenes; az alfa és a béta szög a két párhuzamos között, a metsző jobb oldalán van"
        box={[-4, -1, 6, 5]}
        u={30}
        segs={[
          { a: [-4, 4], b: [6, 4], c: PURPLE },
          { a: [-4, 0], b: [6, 0], c: PURPLE },
          { a: pol(-1.02, 80), b: pol(5.08, 80) },
        ]}
        arcs={[
          { v: [0, 0], a: [1, 0], b: pol(1, 80), t: 'β', r: 30, c: EMERALD },
          { v: pol(4 / Math.sin((80 * Math.PI) / 180), 80), a: [6, 4], b: [0, 0], t: 'α', r: 26 },
        ]}
        texts={[
          { at: [5.6, 4], t: 'e', dy: -13, c: PURPLE },
          { at: [5.6, 0], t: 'f', dy: -13, c: PURPLE },
          { at: [0.85, 4.9], t: 'g', dx: 14 },
        ]}
      />
    ),
    steps: [
      'Az $\\alpha$ és a $\\beta$ is a két párhuzamos között, a $g$ egyenes ugyanazon oldalán van.',
      'Párhuzamosoknál az ilyen szögek egyenlők: $2x + 20^\\circ = x + 40^\\circ$.',
      'Az egyenlet megoldása: $x = 20^\\circ$.',
      'Tehát $\\alpha = 2 \\cdot 20^\\circ + 20^\\circ = 60^\\circ$.',
    ],
    wrongStep: 1,
    options: [
      'Párhuzamosoknál az ilyen szögek összege $90^\\circ$: $3x + 60^\\circ = 90^\\circ$.',
      'Párhuzamosoknál az ilyen szögek összege $180^\\circ$: $3x + 60^\\circ = 180^\\circ$.',
      'Párhuzamosoknál az ilyen szögek összege $360^\\circ$: $3x + 60^\\circ = 360^\\circ$.',
    ],
    correctOption: 1,
    explanation:
      'Ezek társszögek (kiegészítő szögek), nem váltószögek: az összegük $180^\\circ$. Így $3x + 60^\\circ = 180^\\circ$, $x = 40^\\circ$, tehát $\\alpha = 100^\\circ$ (és $\\beta = 80^\\circ$).',
  },
  {
    id: 'afx-geo-haromszogek-1',
    subtopic: 'a-geo-haromszogek',
    levels: [L4, L6],
    title: 'Hány háromszög van az ábrán?',
    errorType: 'Hibás összeszámolás',
    problem: 'A nagy háromszöget két vonallal három kicsi háromszögre osztottuk. Hány háromszög látható összesen az ábrán?',
    figure: (
      <Geo
        aria="Háromszög, amelynek felső csúcsából két szakasz indul az alaphoz; a három kis rész jele 1, 2 és 3"
        box={[0, 0, 12, 7]}
        u={24}
        pad={14}
        polys={[{ p: [[0, 0], [12, 0], [5, 7]] }]}
        segs={[
          { a: [5, 7], b: [4, 0] },
          { a: [5, 7], b: [8, 0] },
        ]}
        texts={[
          { at: [2.9, 1.6], t: '1', c: PURPLE },
          { at: [5.7, 1.6], t: '2', c: PURPLE },
          { at: [8.8, 1.6], t: '3', c: PURPLE },
        ]}
      />
    ),
    steps: [
      'Kicsi háromszög 3 van: az 1-es, a 2-es és a 3-as.',
      'Két kicsiből álló háromszög is 3 van: 1 és 2, 2 és 3, 1 és 3.',
      'Mindhárom kicsiből áll a nagy háromszög, ez 1 darab.',
      'Összesen $3 + 3 + 1 = 7$ háromszög látható.',
    ],
    wrongStep: 1,
    options: [
      'Két kicsiből álló háromszög csak 1 van: 1 és 2.',
      'Két kicsiből álló háromszög 6 van, mert mindhárom kicsihez 2 másik tartozik.',
      'Két kicsiből álló háromszög 2 van: 1 és 2, 2 és 3.',
    ],
    correctOption: 2,
    explanation:
      'Az 1-es és a 3-as rész nem szomszédos, ezért együtt nem alkotnak háromszöget. Összesen $3 + 2 + 1 = 6$ háromszög látható az ábrán.',
  },
  {
    id: 'afx-geo-haromszogek-2',
    subtopic: 'a-geo-haromszogek',
    levels: [L8],
    title: 'Mekkora lehet a kerület?',
    errorType: 'Elmaradt háromszög-egyenlőtlenség',
    problem: 'Egy egyenlő szárú háromszög két oldala 5 cm és 11 cm. Mekkora lehet a háromszög kerülete?',
    steps: [
      'Nem tudjuk, melyik oldal a szár, ezért két esetet kell megvizsgálni.',
      'Ha a szárak 11 cm-esek, akkor az oldalak 11, 11 és 5 cm, a kerület 27 cm.',
      'Ha a szárak 5 cm-esek, akkor az oldalak 5, 5 és 11 cm, a kerület 21 cm.',
      'A kerület tehát 27 cm vagy 21 cm lehet.',
    ],
    wrongStep: 2,
    options: [
      'A szárak nem lehetnek 5 cm-esek, mert $5 + 5 < 11$, ilyen háromszög nincs.',
      'Ha a szárak 5 cm-esek, akkor az oldalak 5, 5 és 6 cm, a kerület 16 cm.',
      'Ha a szárak 5 cm-esek, akkor az oldalak 5, 11 és 11 cm, a kerület 21 cm.',
    ],
    correctOption: 0,
    explanation:
      'A háromszög bármely két oldalának összege nagyobb a harmadiknál. Az 5, 5 és 11 cm-es szakaszokból nem lesz háromszög, mert $5 + 5 = 10 < 11$, ezért a kerület csak 27 cm lehet.',
  },
  {
    id: 'afx-geo-sikidomok-1',
    subtopic: 'a-geo-sikidomok',
    levels: [L4, L6],
    title: 'Számoljuk meg a téglalapokat!',
    errorType: 'Négyzet kihagyása',
    problem: 'Hány téglalap van a négyzethálóra rajzolt négy alakzat között?',
    figure: (
      <Geo
        aria="Négy alakzat négyzethálón: téglalap, négyzet, ferde oldalú négyszög és egy trapéz két derékszöggel"
        box={[0, 0, 14, 9]}
        u={22}
        pad={14}
        grid
        polys={[
          { p: [[1, 6], [6, 6], [6, 8], [1, 8]], c: PURPLE },
          { p: [[9, 5], [12, 5], [12, 8], [9, 8]], c: PURPLE },
          { p: [[1, 1], [5, 1], [7, 4], [3, 4]], c: PURPLE },
          { p: [[8, 1], [13, 1], [11, 4], [8, 4]], c: PURPLE },
        ]}
        texts={[
          { at: [3.5, 7], t: '1.' },
          { at: [10.5, 6.5], t: '2.' },
          { at: [4, 2.5], t: '3.' },
          { at: [9.5, 2.5], t: '4.' },
        ]}
      />
    ),
    steps: [
      'A téglalap olyan négyszög, amelynek minden szöge derékszög.',
      'Az 1. alakzat minden szöge derékszög, ezért téglalap.',
      'A 2. alakzat négyzet, ezért nem téglalap.',
      'A 3. és a 4. alakzatnak nem minden szöge derékszög, ezért nem téglalapok.',
      'Az ábrán tehát 1 téglalap van.',
    ],
    wrongStep: 2,
    options: [
      'A 2. alakzatnak csak két derékszöge van, ezért nem téglalap.',
      'A 2. alakzat négyzet, minden szöge derékszög, ezért téglalap is.',
      'A 2. alakzatnak nincs derékszöge, ezért nem négyzet és nem téglalap.',
    ],
    correctOption: 1,
    explanation:
      'A négyzet különleges téglalap: minden szöge derékszög, és az oldalai is egyenlők. Az ábrán 2 téglalap van, az 1. és a 2. alakzat.',
  },
  {
    id: 'afx-geo-sikidomok-2',
    subtopic: 'a-geo-sikidomok',
    levels: [L8],
    title: 'A szabályos nyolcszög szöge',
    errorType: 'Rossz háromszögszám',
    problem: 'Mekkora a szabályos nyolcszög egy belső szöge?',
    figure: (
      <Geo
        aria="Szabályos nyolcszög, egyik belső szöge megjelölve"
        box={[-3, -3, 3, 3]}
        u={30}
        pad={10}
        polys={[{ p: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => pol(3, 22.5 + 45 * i)), c: PURPLE }]}
        arcs={[{ v: pol(3, -67.5), a: pol(3, -22.5), b: pol(3, -112.5), t: '?', r: 22 }]}
      />
    ),
    steps: [
      'Egy csúcsból $8 - 3 = 5$ átló húzható.',
      'Ez az 5 átló 5 háromszögre bontja a nyolcszöget.',
      'A belső szögek összege: $5 \\cdot 180^\\circ = 900^\\circ$.',
      'Egy belső szög: $900^\\circ : 8 = 112{,}5^\\circ$.',
    ],
    wrongStep: 1,
    options: [
      'Ez az 5 átló 4 háromszögre bontja a nyolcszöget.',
      'Ez az 5 átló 8 háromszögre bontja a nyolcszöget.',
      'Ez az 5 átló 6 háromszögre bontja a nyolcszöget.',
    ],
    correctOption: 2,
    explanation:
      'Az egy csúcsból húzott átlók eggyel több háromszöget adnak, mint ahány átló van: $5 + 1 = 6$. A szögösszeg $6 \\cdot 180^\\circ = 1080^\\circ$, egy belső szög $1080^\\circ : 8 = 135^\\circ$.',
  },
  {
    id: 'afx-geo-kor-1',
    subtopic: 'a-geo-kor',
    levels: [L6],
    title: 'Van-e 10 cm-es húr?',
    errorType: 'Sugár és átmérő cseréje',
    problem: 'Egy kör átmérője 14 cm. Van-e ennek a körnek 10 cm hosszú húrja?',
    figure: (
      <Geo
        aria="Kör a középpontjával és a 14 cm-es átmérőjével"
        box={[-7, -7, 7, 7]}
        u={12.5}
        pad={10}
        circles={[{ o: [0, 0], r: 7 }]}
        segs={[{ a: [-7, 0], b: [7, 0] }]}
        pts={[[[0, 0], 'O', 0, 15]]}
        texts={[{ at: [0, 0], t: '14 cm', dy: -14 }]}
      />
    ),
    steps: [
      'A húr olyan szakasz, amely a körvonal két pontját köti össze.',
      'A kör sugara $14 : 2 = 7$ cm.',
      'A kör leghosszabb húrja a sugár, ezért a húrok legfeljebb 7 cm-esek.',
      'A 10 cm több, mint 7 cm, ezért nincs 10 cm-es húr.',
    ],
    wrongStep: 2,
    options: [
      'A kör leghosszabb húrja az átmérő, ezért a húrok legfeljebb 14 cm-esek.',
      'A kör leghosszabb húrja az átmérő kétszerese, ezért a húrok legfeljebb 28 cm-esek.',
      'A kör minden húrja ugyanolyan hosszú, mint az átmérő, ezért a húrok 14 cm-esek.',
    ],
    correctOption: 0,
    explanation:
      'A sugár nem húr, mert az egyik végpontja a kör középpontja. A leghosszabb húr az átmérő, 14 cm. A 10 cm ennél rövidebb, tehát van 10 cm-es húr.',
  },
  {
    id: 'afx-geo-kor-2',
    subtopic: 'a-geo-kor',
    levels: [L8],
    title: 'Érintő és húr szöge',
    errorType: 'Szárszög és alapszög cseréje',
    problem:
      'A $PA$ egyenes az $A$ pontban érinti az $O$ középpontú kört. A $PO$ szakasz a $B$ pontban metszi a kört, és $OPA\\sphericalangle = 35^\\circ$. Mekkora a $PAB$ szög?',
    figure: (
      <Geo
        aria="O középpontú kör, a P pontból húzott érintő az A pontban, a PO szakaszon a B pont, a P-nél 35 fokos szög"
        box={[-2, -2, 3.6, 2.2]}
        u={56}
        pad={18}
        circles={[{ o: [0, 0], r: 2 }]}
        segs={[
          { a: [0, 0], b: tanP },
          { a: tanP, b: pol(0.6, 145, tanA), c: EMERALD },
          { a: [0, 0], b: tanA },
          { a: tanA, b: [2, 0] },
        ]}
        arcs={[{ v: tanP, a: [0, 0], b: tanA, t: '35°', r: 26, tr: 44 }]}
        pts={[
          [[0, 0], 'O', -13, 4],
          [tanA, 'A', 10, -13],
          [[2, 0], 'B', 11, 14],
          [tanP, 'P', 4, 15],
        ]}
      />
    ),
    steps: [
      'Az érintő merőleges az érintési pontba húzott sugárra: $OAP\\sphericalangle = 90^\\circ$.',
      'Az $OAP$ háromszögben $AOP\\sphericalangle = 180^\\circ - 90^\\circ - 35^\\circ = 55^\\circ$.',
      '$OA$ és $OB$ is sugár, ezért az $OAB$ háromszög egyenlő szárú.',
      'Az egyenlő szárak miatt $OAB\\sphericalangle = AOB\\sphericalangle = 55^\\circ$.',
      'Így $PAB\\sphericalangle = 90^\\circ - 55^\\circ = 35^\\circ$.',
    ],
    wrongStep: 3,
    options: [
      'Az egyenlő szárak miatt $OAB\\sphericalangle = 180^\\circ - 55^\\circ = 125^\\circ$.',
      'Az egyenlő szárak miatt $OAB\\sphericalangle = 55^\\circ : 2 = 27{,}5^\\circ$.',
      'Az egyenlő szárak miatt $OAB\\sphericalangle = (180^\\circ - 55^\\circ) : 2 = 62{,}5^\\circ$.',
    ],
    correctOption: 2,
    explanation:
      'Az $OAB$ háromszögben az $55^\\circ$ a szárszög; az $A$-nál és a $B$-nél lévő alapszögek egyenlők egymással. Ezért $OAB\\sphericalangle = 62{,}5^\\circ$, és $PAB\\sphericalangle = 90^\\circ - 62{,}5^\\circ = 27{,}5^\\circ$.',
  },
  {
    id: 'afx-geo-szogszamitas-1',
    subtopic: 'a-geo-szogszamitas',
    levels: [L8],
    title: 'Szögfelező a háromszögben',
    errorType: 'Külső szög tévesen',
    problem:
      'Az $ABC$ háromszögben az $A$-nál $50^\\circ$-os, a $B$-nél $70^\\circ$-os szög van. Az $A$-ból induló szögfelező a $BC$ oldalt a $D$ pontban metszi. Mekkora az $ADC$ és az $ADB$ szög?',
    figure: (
      <Geo
        aria="ABC háromszög az A-ból induló AD szögfelezővel, az A-nál 50 fokos, a B-nél 70 fokos szög"
        box={[0, 0, 9.3, 7.7]}
        u={26}
        polys={[{ p: [[0, 0], bisB, bisC] }]}
        segs={[{ a: [0, 0], b: bisD, c: PURPLE }]}
        arcs={[
          { v: [0, 0], a: bisB, b: bisC, r: 30 },
          { v: bisB, a: [0, 0], b: bisC, t: '70°', r: 24, tr: 42 },
        ]}
        pts={[
          [[0, 0], 'A', -10, 12],
          [bisB, 'B', 12, 10],
          [bisC, 'C', 0, -15],
          [bisD, 'D', 14, -4],
        ]}
        texts={[{ at: pol(2.1, 38), t: '50°', c: ROSE }]}
      />
    ),
    steps: [
      'Az $AD$ szögfelező, ezért $BAD\\sphericalangle = 50^\\circ : 2 = 25^\\circ$.',
      'Az $ADC$ szög az $ABD$ háromszög külső szöge a $D$ csúcsnál.',
      'Ezért $ADC\\sphericalangle = 180^\\circ - (25^\\circ + 70^\\circ) = 85^\\circ$.',
      'Az $ADB$ ennek mellékszöge: $ADB\\sphericalangle = 180^\\circ - 85^\\circ = 95^\\circ$.',
    ],
    wrongStep: 2,
    options: [
      'Ezért $ADC\\sphericalangle = 70^\\circ - 25^\\circ = 45^\\circ$.',
      'Ezért $ADC\\sphericalangle = 25^\\circ + 70^\\circ = 95^\\circ$.',
      'Ezért $ADC\\sphericalangle = 360^\\circ - (25^\\circ + 70^\\circ) = 265^\\circ$.',
    ],
    correctOption: 1,
    explanation:
      'A külső szög egyenlő a két nem mellette fekvő belső szög összegével; a kivonás a belső szöget adja meg. Helyesen $ADC\\sphericalangle = 95^\\circ$ és $ADB\\sphericalangle = 85^\\circ$.',
  },
  {
    id: 'afx-geo-szogszamitas-2',
    subtopic: 'a-geo-szogszamitas',
    levels: [L8],
    title: 'Egyenlő szakaszok lánca',
    errorType: 'Rossz háromszög külső szöge',
    problem:
      'Az ábrán $AB = BC = CD$, az $A$, $C$, $E$ pontok és az $A$, $B$, $D$ pontok is egy egyenesen vannak. Az $A$-nál lévő szög $24^\\circ$. Mekkora az $ACD$ szög?',
    figure: (
      <Geo
        aria="24 fokos szög az A csúcsnál, szárain a C és E, illetve a B és D pontok; AB, BC és CD egyenlő"
        box={[0, 0, 2.9, 1.1]}
        u={110}
        segs={[
          { a: [0, 0], b: [2.9, 0] },
          { a: [0, 0], b: pol(2.6, 24) },
          { a: chainB, b: chainC, c: PURPLE },
          { a: chainC, b: chainD, c: PURPLE },
          { a: [0, 0], b: chainB, c: PURPLE },
        ]}
        arcs={[{ v: [0, 0], a: [1, 0], b: chainB, t: '24°', r: 38, tr: 58 }]}
        pts={[
          [[0, 0], 'A', -10, 10],
          [chainB, 'B', -4, -15],
          [chainC, 'C', 0, 15],
          [chainD, 'D', -4, -15],
          [[2.7, 0], 'E', 0, 15],
        ]}
      />
    ),
    steps: [
      '$AB = BC$, ezért az $ABC$ háromszögben $BCA\\sphericalangle = 24^\\circ$.',
      'A $CBD$ szög az $ABC$ háromszög külső szöge: $24^\\circ + 24^\\circ = 48^\\circ$.',
      '$BC = CD$, ezért $CDB\\sphericalangle = CBD\\sphericalangle = 48^\\circ$.',
      'A $DCE$ szög a $BCD$ háromszög külső szöge: $48^\\circ + 48^\\circ = 96^\\circ$.',
      'Az $ACD$ szög a $DCE$ mellékszöge: $180^\\circ - 96^\\circ = 84^\\circ$.',
    ],
    wrongStep: 3,
    options: [
      'A $DCE$ szög az $ACD$ háromszög külső szöge: $24^\\circ + 48^\\circ = 72^\\circ$.',
      'A $DCE$ szög a $CDB$ szög csúcsszöge, ezért $48^\\circ$.',
      'A $DCE$ szög az $ABC$ háromszög külső szöge: $24^\\circ + 24^\\circ = 48^\\circ$.',
    ],
    correctOption: 0,
    explanation:
      'Az $E$ az $AC$ oldal meghosszabbításán van, ezért a $DCE$ az $ACD$ háromszög külső szöge, nem a $BCD$ háromszögé. Így $DCE\\sphericalangle = 72^\\circ$, és $ACD\\sphericalangle = 180^\\circ - 72^\\circ = 108^\\circ$.',
  },
  {
    id: 'afx-geo-pitagorasz-1',
    subtopic: 'a-geo-pitagorasz',
    levels: [L8],
    title: 'Egyenlő szárú háromszög területe',
    errorType: 'Tagonkénti gyökvonás',
    problem: 'Egy egyenlő szárú háromszög alapja 10 cm, szárai 13 cm hosszúak. Mekkora a területe?',
    figure: (
      <Geo
        aria="Egyenlő szárú háromszög 10 cm-es alappal, 13 cm-es szárakkal, berajzolt m magassággal"
        box={[-5, 0, 5, 12]}
        u={16}
        pad={34}
        polys={[{ p: [[-5, 0], [5, 0], [0, 12]] }]}
        segs={[{ a: [0, 0], b: [0, 12], c: PURPLE, dash: true }]}
        rights={[[[0, 0], [5, 0], [0, 12]]]}
        texts={[
          { at: [0, 0], t: '10 cm', dy: 14 },
          { at: [-2.5, 6], t: '13 cm', dx: -28 },
          { at: [2.5, 6], t: '13 cm', dx: 28 },
          { at: [0, 4.5], t: 'm', dx: 12, c: PURPLE },
        ]}
      />
    ),
    steps: [
      'Az alaphoz tartozó magasság felezi az alapot, a fele 5 cm.',
      'A Pitagorasz-tétel szerint $m^2 + 5^2 = 13^2$.',
      'Ebből $m + 5 = 13$, tehát $m = 8$ cm.',
      'A terület: $T = \\frac{10 \\cdot 8}{2} = 40\\text{ cm}^2$.',
    ],
    wrongStep: 2,
    options: [
      'Ebből $m^2 = 169 + 25 = 194$, tehát $m \\approx 13{,}9$ cm.',
      'Ebből $m^2 = 13 - 5 = 8$, tehát $m \\approx 2{,}8$ cm.',
      'Ebből $m^2 = 169 - 25 = 144$, tehát $m = 12$ cm.',
    ],
    correctOption: 2,
    explanation:
      'Összegből nem lehet tagonként gyököt vonni. Előbb a négyzetekkel kell számolni: $m^2 = 169 - 25 = 144$, $m = 12$ cm. A terület $\\frac{10 \\cdot 12}{2} = 60\\text{ cm}^2$.',
  },
  {
    id: 'afx-geo-pitagorasz-2',
    subtopic: 'a-geo-pitagorasz',
    levels: [L8],
    title: 'Téglalap az átlójából',
    errorType: 'Átfogó befogónak véve',
    problem: 'Egy téglalap egyik oldala 8 cm, az átlója 17 cm. Mekkora a kerülete?',
    figure: (
      <Geo
        aria="Téglalap 8 cm-es függőleges oldallal, 17 cm-es átlóval, b hosszúságú vízszintes oldallal"
        box={[0, 0, 15, 8]}
        u={17}
        pad={40}
        polys={[{ p: [[0, 0], [15, 0], [15, 8], [0, 8]] }]}
        segs={[{ a: [0, 8], b: [15, 0], c: PURPLE }]}
        rights={[[[0, 0], [15, 0], [0, 8]]]}
        texts={[
          { at: [0, 4], t: '8 cm', dx: -20 },
          { at: [7.5, 4], t: '17 cm', dx: 18, dy: -14, c: PURPLE },
          { at: [7.5, 0], t: 'b', dy: 14 },
        ]}
      />
    ),
    steps: [
      'Az átló két egybevágó derékszögű háromszögre bontja a téglalapot.',
      'A Pitagorasz-tétel szerint $b^2 = 8^2 + 17^2 = 353$.',
      'A másik oldal: $b = \\sqrt{353} \\approx 18{,}8$ cm.',
      'A kerület: $K \\approx 2 \\cdot (8 + 18{,}8) = 53{,}6$ cm.',
    ],
    wrongStep: 1,
    options: [
      'A Pitagorasz-tétel szerint $b^2 = 17^2 - 8^2 = 225$.',
      'A Pitagorasz-tétel szerint $b^2 = (17 - 8)^2 = 81$.',
      'A Pitagorasz-tétel szerint $b^2 = (17 + 8)^2 = 625$.',
    ],
    correctOption: 0,
    explanation:
      'Az átló a derékszöggel szemben van, tehát átfogó: $8^2 + b^2 = 17^2$. Így $b^2 = 225$, $b = 15$ cm, a kerület $2 \\cdot (8 + 15) = 46$ cm.',
  },
];

// ── 8. Geometriai transzformációk ──────────────────────────────────────────
const lShape: P[] = [[1, 1], [4, 1], [4, 2], [2, 2], [2, 3], [1, 3]];
const regular = (n: number, r: number, o: P, start = 90): P[] =>
  Array.from({ length: n }, (_, i) => pol(r, start + (360 / n) * i, o));

const topic8: AdmissionFixItItem[] = [
  {
    id: 'afx-trans-tengelyes-1',
    subtopic: 'a-trans-tengelyes',
    levels: [L4, L6],
    title: 'A téglalap tükörtengelyei',
    errorType: 'Átló tengelynek véve',
    problem: 'Rita papírból kivágta az ábrán látható téglalapot. Hány szimmetriatengelye (tükörtengelye) van ennek a téglalapnak?',
    figure: (
      <Geo aria="Téglalap, amelynek a vízszintes oldala hosszabb a függőlegesnél" box={[0, 0, 8, 5]} u={25} pad={16} polys={[{ p: [[0, 0], [8, 0], [8, 5], [0, 5]] }]} />
    ),
    steps: [
      'A szimmetriatengely mentén félbehajtva a két rész pontosan fedi egymást.',
      'A téglalap a függőleges középvonala mentén félbehajtható, ez 1 tengely.',
      'A vízszintes középvonala mentén is félbehajtható, ez még 1 tengely.',
      'A két átlója mentén is pontosan fedik egymást a részek, ez még 2 tengely.',
      'Összesen $1 + 1 + 2 = 4$ szimmetriatengelye van.',
    ],
    wrongStep: 3,
    options: [
      'Az egyik átlója mentén fedik egymást a részek, a másik mentén nem, ez még 1 tengely.',
      'Az átlói mentén hajtva a részek nem fedik egymást, ezért az átlók nem tengelyek.',
      'Az átlói mentén fedik egymást a részek, de az átlók egy tengelynek számítanak, ez még 1 tengely.',
    ],
    correctOption: 1,
    explanation:
      'Az átló két egyforma részre vágja a téglalapot, de félbehajtáskor ezek nem fedik egymást. Ennek a téglalapnak 2 szimmetriatengelye van; 4 csak a négyzetnek lenne.',
  },
  {
    id: 'afx-trans-tengelyes-2',
    subtopic: 'a-trans-tengelyes',
    levels: [L8],
    title: 'Egy egyenes és a tükörképe',
    errorType: 'Elmaradt szögkétszerezés',
    problem:
      'Az $e$ egyenes $35^\\circ$-os szöget zár be a $t$ tengellyel. Az $e$ tükörképe a $t$ tengelyre az $e\'$ egyenes. Mekkora az $e$ és az $e\'$ által bezárt hegyesszög, és mekkora a mellékszöge?',
    figure: (
      <Geo
        aria="Függőleges t tengely és az azt 35 fokos szögben metsző e egyenes"
        box={[-2, -1.4, 2, 2.8]}
        u={52}
        pad={16}
        segs={[
          { a: [0, -1.4], b: [0, 2.8], c: ROSE, dash: true },
          { a: pol(-1.7, 55), b: pol(3.2, 55), c: PURPLE },
        ]}
        arcs={[{ v: [0, 0], a: [0, 1], b: pol(1, 55), t: '35°', r: 46, tr: 64, c: SLATE }]}
        texts={[
          { at: [0, 2.6], t: 't', dx: -12, c: ROSE },
          { at: pol(3, 55), t: 'e', dx: 16, c: PURPLE },
        ]}
      />
    ),
    steps: [
      'A tükrözés szögtartó, ezért az $e\'$ is $35^\\circ$-os szöget zár be a $t$-vel.',
      'Az $e$ és az $e\'$ közötti szöget a $t$ tengely felezi.',
      'Az $e$ és az $e\'$ által bezárt hegyesszög ezért $35^\\circ$.',
      'A mellékszöge: $180^\\circ - 35^\\circ = 145^\\circ$.',
    ],
    wrongStep: 2,
    options: [
      'Az $e$ és az $e\'$ által bezárt hegyesszög ezért $35^\\circ : 2 = 17{,}5^\\circ$.',
      'Az $e$ és az $e\'$ által bezárt hegyesszög ezért $90^\\circ - 35^\\circ = 55^\\circ$.',
      'Az $e$ és az $e\'$ által bezárt hegyesszög ezért $2 \\cdot 35^\\circ = 70^\\circ$.',
    ],
    correctOption: 2,
    explanation:
      'A $t$ tengely két oldalán egy-egy $35^\\circ$-os szög van, ezeket össze kell adni. Az $e$ és az $e\'$ szöge $70^\\circ$, a mellékszöge $110^\\circ$.',
  },
  {
    id: 'afx-trans-eltolas-1',
    subtopic: 'a-trans-eltolas',
    levels: [L4, L6],
    title: 'Hová csúszott az alakzat?',
    errorType: 'Hézag számolása eltolásnak',
    problem: 'A lila alakzatot eltoltuk, így kaptuk a zöldet. Az $A$ pont képe az $A\'$ pont. Hány négyzettel toltuk el jobbra és hány négyzettel fel?',
    figure: (
      <Geo
        aria="Négyzethálón egy lila L alakzat az A csúccsal és tőle jobbra, kicsit feljebb ugyanolyan zöld alakzat az A vessző csúccsal"
        box={[0, 0, 10, 5]}
        u={30}
        pad={16}
        grid
        polys={[
          { p: lShape, c: PURPLE },
          { p: lShape.map(([x, y]): P => [x + 5, y + 1]), c: EMERALD, fill: MINT },
        ]}
        pts={[
          [[1, 1], 'A', -11, 12, PURPLE],
          [[6, 2], 'A′', -10, 13, EMERALD],
        ]}
      />
    ),
    steps: [
      'A két alakzat között 2 négyzetnyi hely van, ezért 2 négyzettel toltuk jobbra.',
      'A zöld alakzat alja 1 négyzettel van feljebb, mint a liláé, ezért 1 négyzettel toltuk fel.',
      'Az eltolás tehát: 2 négyzet jobbra és 1 négyzet fel.',
    ],
    wrongStep: 0,
    options: [
      'Az $A$ ponttól az $A\'$ pontig 5 négyzetet lépünk jobbra, ezért 5 négyzettel toltuk jobbra.',
      'Az alakzat 3 négyzet széles, ezért 3 négyzettel toltuk jobbra.',
      'A lila alakzat bal szélétől a zöld jobb széléig 8 négyzet van, ezért 8 négyzettel toltuk jobbra.',
    ],
    correctOption: 0,
    explanation:
      'Az eltolást mindig egy pont és a képe között kell leolvasni, nem az alakzatok közötti üres helyen. Az eltolás 5 négyzet jobbra és 1 négyzet fel.',
  },
  {
    id: 'afx-trans-eltolas-2',
    subtopic: 'a-trans-eltolas',
    levels: [L6, L8],
    title: 'Vissza a kiindulóponthoz',
    errorType: 'Ellentétes irány elhagyása',
    problem:
      'Az $A$ pontot eltoltuk 4 egységgel jobbra és 3 egységgel le, így kaptuk a $B$ pontot. A $B$-t eltoltuk 6 egységgel balra és 7 egységgel fel, így kaptuk a $C$ pontot. Milyen eltolás viszi vissza a $C$ pontot az $A$-ba?',
    figure: (
      <Geo
        aria="Négyzethálón az A, B és C pont, nyíl A-ból B-be és B-ből C-be"
        box={[0, 0, 10, 8]}
        u={27}
        pad={14}
        grid
        segs={[
          { a: [4, 3], b: [8, 0], c: PURPLE, arrow: true },
          { a: [8, 0], b: [2, 7], c: EMERALD, arrow: true },
        ]}
        pts={[
          [[4, 3], 'A', -13, 4],
          [[8, 0], 'B', 14, -8],
          [[2, 7], 'C', -13, -4],
        ]}
      />
    ),
    steps: [
      'Vízszintesen: 4 jobbra, majd 6 balra, ez együtt 2 egység balra.',
      'Függőlegesen: 3 le, majd 7 fel, ez együtt 4 egység fel.',
      'Az $A$-ból tehát 2 egység balra és 4 egység fel visz a $C$-be.',
      'Visszafelé ugyanez kell: a $C$-ből is 2 egység balra és 4 egység fel visz az $A$-ba.',
    ],
    wrongStep: 3,
    options: [
      'Visszafelé csak az egyik irány fordul meg: a $C$-ből 2 egység jobbra és 4 egység fel visz az $A$-ba.',
      'Visszafelé a két szám helyet cserél: a $C$-ből 4 egység balra és 2 egység fel visz az $A$-ba.',
      'Visszafelé mindkét irány megfordul: a $C$-ből 2 egység jobbra és 4 egység le visz az $A$-ba.',
    ],
    correctOption: 2,
    explanation:
      'A visszavivő eltolás ugyanakkora, de ellentétes irányú. A balra helyett jobbra, a fel helyett le kell lépni: 2 egység jobbra és 4 egység le.',
  },
  {
    id: 'afx-trans-kozeppontos-1',
    subtopic: 'a-trans-kozeppontos',
    levels: [L8],
    title: 'Háromszög tükrözése egy pontra',
    errorType: 'Tengelyes tükrözés pontra helyett',
    problem: 'Tükrözd az $ABC$ háromszöget középpontosan az $O$ pontra! Hol lesznek a csúcsok képei az $O$-hoz képest?',
    figure: (
      <Geo
        aria="Négyzethálón az O pont és tőle balra, feljebb az ABC háromszög"
        box={[-5, -4, 5, 4]}
        u={27}
        pad={14}
        grid
        polys={[{ p: [[-4, 1], [-1, 3], [-1, 1]], c: PURPLE }]}
        pts={[
          [[0, 0], 'O', 13, 8, ROSE],
          [[-4, 1], 'A', -11, 8],
          [[-1, 3], 'B', 11, -8],
          [[-1, 1], 'C', 13, -8],
        ]}
      />
    ),
    steps: [
      'Az $A$ az $O$-tól 4-gyel balra és 1-gyel fel van, ezért $A\'$ 4-gyel jobbra és 1-gyel le lesz.',
      'A $B$ az $O$-tól 1-gyel balra és 3-mal fel van, ezért $B\'$ 1-gyel jobbra és 3-mal fel lesz.',
      'A $C$ az $O$-tól 1-gyel balra és 1-gyel fel van, ezért $C\'$ 1-gyel jobbra és 1-gyel le lesz.',
      'Az $A\'$, a $B\'$ és a $C\'$ pontot összekötve kapjuk a képháromszöget.',
    ],
    wrongStep: 1,
    options: [
      'A $B$ az $O$-tól 1-gyel balra és 3-mal fel van, ezért $B\'$ 1-gyel balra és 3-mal le lesz.',
      'A $B$ az $O$-tól 1-gyel balra és 3-mal fel van, ezért $B\'$ 1-gyel jobbra és 3-mal le lesz.',
      'A $B$ az $O$-tól 1-gyel balra és 3-mal fel van, ezért $B\'$ 3-mal jobbra és 1-gyel le lesz.',
    ],
    correctOption: 1,
    explanation:
      'Középpontos tükrözésnél mindkét irány megfordul, mert az $O$ a $BB\'$ szakasz felezőpontja. A $B\'$ az $O$-tól 1-gyel jobbra és 3-mal le van; a hibás lépés függőleges tengelyre tükrözött.',
  },
  {
    id: 'afx-trans-kozeppontos-2',
    subtopic: 'a-trans-kozeppontos',
    levels: [L8],
    title: 'Középpontosan szimmetrikus alakzatok',
    errorType: 'Kétféle szimmetria keverése',
    problem: 'Az ábrán négyzet, paralelogramma, szabályos hatszög és szabályos háromszög látható. Hány középpontosan szimmetrikus közülük?',
    figure: (
      <Geo
        aria="Négyzet, paralelogramma, szabályos hatszög és szabályos háromszög egymás mellett"
        box={[0, 0, 15.2, 3.2]}
        u={23}
        pad={12}
        polys={[
          { p: [[0, 0.2], [2.8, 0.2], [2.8, 3], [0, 3]], c: PURPLE },
          { p: [[3.7, 0.4], [6.7, 0.4], [7.8, 2.8], [4.8, 2.8]], c: PURPLE },
          { p: regular(6, 1.65, [9.9, 1.6], 0), c: PURPLE },
          { p: regular(3, 1.9, [13.5, 1.1]), c: PURPLE },
        ]}
      />
    ),
    steps: [
      'Egy alakzat akkor középpontosan szimmetrikus, ha egy pont körüli $180^\\circ$-os forgatás önmagába viszi.',
      'A négyzet és a paralelogramma ilyen, a középpontjuk az átlók metszéspontja.',
      'A szabályos hatszög is ilyen, mert minden csúcsával szemben is csúcs van.',
      'A szabályos háromszögnek 3 szimmetriatengelye van, ezért középpontosan is szimmetrikus.',
      'Tehát mind a 4 alakzat középpontosan szimmetrikus.',
    ],
    wrongStep: 3,
    options: [
      'A szabályos háromszöget a $180^\\circ$-os forgatás nem viszi önmagába, ezért nem középpontosan szimmetrikus.',
      'A szabályos háromszögnek 1 szimmetriatengelye van, ezért középpontosan szimmetrikus.',
      'A szabályos háromszöget a $120^\\circ$-os forgatás önmagába viszi, ezért középpontosan szimmetrikus.',
    ],
    correctOption: 0,
    explanation:
      'A szimmetriatengelyek száma nem dönti el a középpontos szimmetriát: $180^\\circ$-os forgatás után a háromszög „fejjel lefelé” állna. A helyes válasz 3 alakzat: a négyzet, a paralelogramma és a szabályos hatszög.',
  },
  {
    id: 'afx-trans-forgatas-1',
    subtopic: 'a-trans-forgatas',
    levels: [L8],
    title: 'Elforgatott szabályos háromszög',
    errorType: 'Összeadás kivonás helyett',
    problem:
      'Az $ABC$ szabályos háromszöget az $A$ csúcsa körül $40^\\circ$-kal elforgattuk az óramutató járásával ellentétes irányban. A $B$ képe $B\'$, a $C$ képe $C\'$. Mekkora az $ACB\'$ szög?',
    figure: (
      <Geo
        aria="ABC szabályos háromszög és az A csúcs körül 40 fokkal elforgatott képe, a B vessző a B és a C között van"
        box={[-0.9, 0, 5, 4.95]}
        u={46}
        polys={[
          { p: [[0, 0], [5, 0], pol(5, 60)], c: PURPLE },
          { p: [[0, 0], pol(5, 40), pol(5, 100)], c: EMERALD, fill: MINT },
        ]}
        arcs={[{ v: [0, 0], a: [5, 0], b: pol(5, 40), t: '40°', r: 40, tr: 60 }]}
        pts={[
          [[0, 0], 'A', -10, 10],
          [[5, 0], 'B', 8, 14, PURPLE],
          [pol(5, 60), 'C', 13, -10, PURPLE],
          [pol(5, 40), 'B′', 14, -8, EMERALD],
          [pol(5, 100), 'C′', -2, -14, EMERALD],
        ]}
      />
    ),
    steps: [
      'Az $ABC$ háromszög szabályos, ezért $BAC\\sphericalangle = 60^\\circ$.',
      'A forgatás szöge $40^\\circ$, ezért $BAB\'\\sphericalangle = 40^\\circ$.',
      'Így $CAB\'\\sphericalangle = 60^\\circ + 40^\\circ = 100^\\circ$.',
      '$AC = AB\'$, ezért az $ACB\'$ háromszög egyenlő szárú: $ACB\'\\sphericalangle = (180^\\circ - 100^\\circ) : 2 = 40^\\circ$.',
    ],
    wrongStep: 2,
    options: [
      'Így $CAB\'\\sphericalangle = 60^\\circ : 2 = 30^\\circ$.',
      'Így $CAB\'\\sphericalangle = 60^\\circ - 40^\\circ = 20^\\circ$.',
      'Így $CAB\'\\sphericalangle = 40^\\circ$, mert ennyi a forgatás szöge.',
    ],
    correctOption: 1,
    explanation:
      'Az $AB\'$ szár a $60^\\circ$-os $BAC$ szög belsejében van, ezért ki kell vonni: $CAB\'\\sphericalangle = 20^\\circ$. Így $ACB\'\\sphericalangle = (180^\\circ - 20^\\circ) : 2 = 80^\\circ$.',
  },
  {
    id: 'afx-trans-forgatas-2',
    subtopic: 'a-trans-forgatas',
    levels: [L8],
    title: 'Önmagába fordul-e a kilencszög?',
    errorType: 'Teljes szög tévesen',
    problem: 'Egy szabályos kilencszöget a középpontja körül $100^\\circ$-kal elforgatunk. Önmagába megy-e át?',
    figure: (
      <Geo
        aria="Szabályos kilencszög az O középpontjával"
        box={[-3, -3, 3, 3]}
        u={30}
        pad={10}
        polys={[{ p: regular(9, 3, [0, 0]), c: PURPLE }]}
        pts={[[[0, 0], 'O', 0, 15]]}
      />
    ),
    steps: [
      'A 9 csúcs egyenletesen helyezkedik el a középpont körül.',
      'A legkisebb szög, amely önmagába viszi a kilencszöget: $180^\\circ : 9 = 20^\\circ$.',
      'Ezenkívül ennek a többszörösei is önmagába viszik.',
      'Mivel $100^\\circ = 5 \\cdot 20^\\circ$, a kilencszög önmagába megy át.',
    ],
    wrongStep: 1,
    options: [
      'A legkisebb szög, amely önmagába viszi a kilencszöget: $90^\\circ : 9 = 10^\\circ$.',
      'A legkisebb szög, amely önmagába viszi a kilencszöget: $180^\\circ - 20^\\circ = 160^\\circ$.',
      'A legkisebb szög, amely önmagába viszi a kilencszöget: $360^\\circ : 9 = 40^\\circ$.',
    ],
    correctOption: 2,
    explanation:
      'A középpont körül a teljes szög $360^\\circ$, ezt kell 9 egyenlő részre osztani: $40^\\circ$. A $100^\\circ$ nem többszöröse a $40^\\circ$-nak, ezért a kilencszög nem megy át önmagába.',
  },
  {
    id: 'afx-trans-egybevagosag-1',
    subtopic: 'a-trans-egybevagóság',
    levels: [L6],
    title: 'A kinagyított fénykép',
    errorType: 'Hozzáadás szorzás helyett',
    problem: 'Egy 4 cm széles és 6 cm magas fényképet kinagyítottak, a szélessége 8 cm lett. Mekkora a nagyított kép kerülete?',
    figure: (
      <Geo
        aria="Egy 4 cm széles, 6 cm magas téglalap és mellette a nagyított, 8 cm széles téglalap"
        box={[0, 0, 15, 12]}
        u={15}
        pad={36}
        polys={[
          { p: [[0, 0], [4, 0], [4, 6], [0, 6]], c: PURPLE },
          { p: [[7, 0], [15, 0], [15, 12], [7, 12]], c: EMERALD, fill: MINT },
        ]}
        texts={[
          { at: [2, 0], t: '4 cm', dy: 14 },
          { at: [4, 3], t: '6 cm', dx: 22 },
          { at: [11, 0], t: '8 cm', dy: 14 },
          { at: [15, 6], t: '?', dx: 13 },
        ]}
      />
    ),
    steps: [
      'A nagyított kép ugyanolyan alakú téglalap, mint az eredeti.',
      'A szélesség 4 cm-rel nőtt, ezért a magasság is 4 cm-rel nő: $6 + 4 = 10$ cm.',
      'A nagyított kép oldalai 8 cm és 10 cm.',
      'A kerülete: $2 \\cdot (8 + 10) = 36$ cm.',
    ],
    wrongStep: 1,
    options: [
      'A szélesség 2-szeresére nőtt, ezért a magasság is 2-szeresére nő: $6 \\cdot 2 = 12$ cm.',
      'A szélesség 2-szeresére nőtt, de a magasság nem változik: 6 cm.',
      'A szélesség 4 cm-rel nőtt, ezért a magasság 4-szeresére nő: $6 \\cdot 4 = 24$ cm.',
    ],
    correctOption: 0,
    explanation:
      'Nagyításkor minden hossz ugyanannyiszorosára nő, nem ugyanannyival. Itt mindkét oldal 2-szeres: 8 cm és 12 cm, a kerület $2 \\cdot (8 + 12) = 40$ cm.',
  },
  {
    id: 'afx-trans-egybevagosag-2',
    subtopic: 'a-trans-egybevagóság',
    levels: [L8],
    title: 'Nagyított háromszög területe',
    errorType: 'Terület hosszként nagyítva',
    problem: 'Egy háromszög területe $12\\text{ cm}^2$. A háromszöget 2,5-szeresére nagyítjuk. Mennyivel nagyobb a nagyított háromszög területe az eredetinél?',
    figure: (
      <Geo
        aria="Kis háromszög 12 négyzetcentiméter területtel, mellette a 2,5-szeresére nagyított háromszög"
        box={[0, 0, 23, 10]}
        u={14}
        pad={16}
        polys={[
          { p: [[0, 0], [6, 0], [4, 4]], c: PURPLE },
          { p: [[8, 0], [23, 0], [18, 10]], c: EMERALD, fill: MINT },
        ]}
        texts={[
          { at: [2.6, 5], t: 'T = 12 cm²', dy: -4, dx: 8, c: PURPLE },
          { at: [16.5, 3.3], t: 'T′ = ?', c: EMERALD },
        ]}
      />
    ),
    steps: [
      'A nagyítás aránya $\\lambda = 2{,}5$.',
      'Minden oldal és minden magasság 2,5-szeresére nő.',
      'A terület is 2,5-szeresére nő: $12 \\cdot 2{,}5 = 30\\text{ cm}^2$.',
      'A növekedés: $30 - 12 = 18\\text{ cm}^2$.',
    ],
    wrongStep: 2,
    options: [
      'A terület $2 \\cdot 2{,}5 = 5$-szörösére nő: $12 \\cdot 5 = 60\\text{ cm}^2$.',
      'A terület $2{,}5^2 = 6{,}25$-szorosára nő: $12 \\cdot 6{,}25 = 75\\text{ cm}^2$.',
      'A terület $2{,}5^3 = 15{,}625$-szörösére nő: $12 \\cdot 15{,}625 = 187{,}5\\text{ cm}^2$.',
    ],
    correctOption: 1,
    explanation:
      'Az alap is és a magasság is 2,5-szeres lesz, ezért a terület $\\lambda^2 = 6{,}25$-szoros: $75\\text{ cm}^2$. A növekedés $75 - 12 = 63\\text{ cm}^2$.',
  },
  {
    id: 'afx-trans-koordinata-1',
    subtopic: 'a-trans-koordinata',
    levels: [L8],
    title: 'Tükrözés az x tengelyre',
    errorType: 'Rossz koordináta előjele',
    problem: 'Az $ABC$ háromszög csúcsai $A(1; 2)$, $B(4; 1)$ és $C(3; 4)$. Tükrözzük a háromszöget az $x$ tengelyre! Mik a képpontok koordinátái?',
    figure: (
      <Geo
        aria="Koordináta-rendszer az A(1; 2), B(4; 1), C(3; 4) csúcsú háromszöggel"
        box={[-5, -5, 5, 5]}
        u={24}
        grid
        axes
        polys={[{ p: [[1, 2], [4, 1], [3, 4]], c: PURPLE }]}
        pts={[
          [[1, 2], 'A', -11, -8],
          [[4, 1], 'B', 13, -4],
          [[3, 4], 'C', 12, -8],
        ]}
      />
    ),
    steps: [
      'Az $x$ tengelyre tükrözéskor az első koordináta előjelet vált, a második nem változik.',
      'Az $A(1; 2)$ képe: $A\'(-1; 2)$.',
      'A $B(4; 1)$ képe: $B\'(-4; 1)$.',
      'A $C(3; 4)$ képe: $C\'(-3; 4)$.',
    ],
    wrongStep: 0,
    options: [
      'Az $x$ tengelyre tükrözéskor mindkét koordináta előjelet vált.',
      'Az $x$ tengelyre tükrözéskor a két koordináta helyet cserél.',
      'Az $x$ tengelyre tükrözéskor a második koordináta előjelet vált, az első nem változik.',
    ],
    correctOption: 2,
    explanation:
      'Az $x$ tengely vízszintes, ezért a pontok fel–le irányban kerülnek át rajta, csak az $y$ koordináta vált előjelet. A képek: $A\'(1; -2)$, $B\'(4; -1)$, $C\'(3; -4)$.',
  },
  {
    id: 'afx-trans-koordinata-2',
    subtopic: 'a-trans-koordinata',
    levels: [L8],
    title: 'Melyik síknegyedbe kerül a B pont?',
    errorType: 'Fordítva vett vektor',
    problem: 'Egy eltolás az $A(3; -2)$ pontot az $A\'(-1; 4)$ pontba viszi. Ugyanez az eltolás hova viszi a $B(5; 1)$ pontot? Melyik síknegyedben lesz a $B\'$?',
    figure: (
      <Geo
        aria="Koordináta-rendszer az A(3; -2), az A vessző(-1; 4) és a B(5; 1) ponttal"
        box={[-4, -4, 7, 6]}
        u={24}
        grid
        axes
        pts={[
          [[3, -2], 'A', 12, 10, PURPLE],
          [[-1, 4], 'A′', -13, -8, PURPLE],
          [[5, 1], 'B', 12, -8, EMERALD],
        ]}
      />
    ),
    steps: [
      'A $B$ pontot ugyanazzal a vektorral kell eltolni, amely az $A$-ból az $A\'$-be mutat.',
      'Ez a vektor: $\\vec{v}(3 - (-1);\\ -2 - 4) = \\vec{v}(4; -6)$.',
      'A $B\'$ koordinátái: $(5 + 4;\\ 1 + (-6)) = (9; -5)$.',
      'A $B\'$ első koordinátája pozitív, a második negatív, ezért a IV. síknegyedben van.',
    ],
    wrongStep: 1,
    options: [
      'Ez a vektor: $\\vec{v}(-1 - 3;\\ 4 - (-2)) = \\vec{v}(-4; 6)$.',
      'Ez a vektor: $\\vec{v}(-1 + 3;\\ 4 + (-2)) = \\vec{v}(2; 2)$.',
      'Ez a vektor: $\\vec{v}(-1 - 3;\\ 4 - 2) = \\vec{v}(-4; 2)$.',
    ],
    correctOption: 0,
    explanation:
      'A vektor koordinátáihoz a végpontból kell kivonni a kezdőpontot: $\\vec{v}(-4; 6)$. Így $B\'(5 - 4;\\ 1 + 6) = B\'(1; 7)$, ez az I. síknegyedben van.',
  },
];

// ── 9. Háromszögek nevezetes vonalai ───────────────────────────────────────
// 14, 13, 15 oldalú háromszög (AB = 14, BC = 13, CA = 15), a beírt kör sugara 4
const inT: P[] = [[0, 0], [14, 0], [9, 12]];
// köré írt kör: AKB = 140°, BKC = 120°, CKA = 100°
const [ccA, ccB, ccC] = [pol(3, 210), pol(3, 350), pol(3, 110)];
// AF és BG súlyvonal: AB = 11, AS = 8, BS = 10
const cgS: P = [3.864, 7.005];
const cgC: P = [3 * cgS[0] - 11, 3 * cgS[1]];
const msC: P = [6.333, 7.739]; // AB = 18, BC = 14, CA = 10
const mtC: P = [6.625, 7.491]; // AB = 16, BC = 12, CA = 10
const mid = (a: P, b: P): P => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

const topic9: AdmissionFixItItem[] = [
  {
    id: 'afx-hvon-felezo-meroleges-1',
    subtopic: 'a-hvon-felezo-meroleges',
    levels: [L6],
    title: 'Négyszög a felezőmerőlegesen',
    errorType: 'Rossz egyenlő távolságok',
    problem:
      'A $P$ és a $Q$ pont is az $AB$ szakasz $t$ felezőmerőlegesén van. $PA = 7$ cm és $QB = 9$ cm. Mekkora az $AQBP$ négyszög kerülete?',
    figure: (
      <Geo
        aria="Vízszintes AB szakasz a t felezőmerőlegessel, rajta felül a P, alul a Q pont, összekötve A-val és B-vel"
        box={[-5, -8.6, 5, 6]}
        u={16}
        segs={[
          { a: [0, -8.6], b: [0, 6], c: ROSE, dash: true },
          { a: [-5, 0], b: [5, 0] },
          { a: [-5, 0], b: [0, 4.899], c: PURPLE },
          { a: [5, 0], b: [0, 4.899], c: PURPLE },
          { a: [-5, 0], b: [0, -7.483], c: PURPLE },
          { a: [5, 0], b: [0, -7.483], c: PURPLE },
        ]}
        rights={[[[0, 0], [1, 0], [0, 1]]]}
        pts={[
          [[-5, 0], 'A', -12, 0],
          [[5, 0], 'B', 12, 0],
          [[0, 4.899], 'P', 14, -6],
          [[0, -7.483], 'Q', 14, 6],
        ]}
        texts={[
          { at: [-2.5, 2.45], t: '7 cm', dx: -20, dy: -8 },
          { at: [2.5, -3.74], t: '9 cm', dx: 24, dy: 6 },
          { at: [0, 5.8], t: 't', dx: -10, c: ROSE },
        ]}
      />
    ),
    steps: [
      'A felezőmerőleges minden pontja egyenlő távol van az $A$-tól és a $B$-től.',
      'A $P$ rajta van a $t$ egyenesen, ezért $PB = PA = 7$ cm.',
      'A $Q$ is rajta van a $t$ egyenesen, ezért $QA = PA = 7$ cm.',
      'A kerület: $AQ + QB + BP + PA = 7 + 9 + 7 + 7 = 30$ cm.',
    ],
    wrongStep: 2,
    options: [
      'A $Q$ is rajta van a $t$ egyenesen, ezért $QA = 9 - 7 = 2$ cm.',
      'A $Q$ is rajta van a $t$ egyenesen, ezért $QA = 9 + 7 = 16$ cm.',
      'A $Q$ is rajta van a $t$ egyenesen, ezért $QA = QB = 9$ cm.',
    ],
    correctOption: 2,
    explanation:
      'A $t$ egy pontja az $A$-tól és a $B$-től van egyenlő távol, de a $t$ különböző pontjai nem egyforma távol vannak az $A$-tól. Így $QA = QB = 9$ cm, a kerület $9 + 9 + 7 + 7 = 32$ cm.',
  },
  {
    id: 'afx-hvon-felezo-meroleges-2',
    subtopic: 'a-hvon-felezo-meroleges',
    levels: [L8],
    title: 'A köré írt kör középpontja',
    errorType: 'Két kör középpontja keverve',
    problem:
      'Az $ABC$ háromszög köré írt körének középpontja $K$. Tudjuk, hogy $KAB\\sphericalangle = 20^\\circ$ és $KBC\\sphericalangle = 30^\\circ$. Mekkorák az $ABC$ háromszög szögei?',
    figure: (
      <Geo
        aria="ABC háromszög a köré írt körével, a K középpont összekötve a három csúccsal, a KAB szög 20 fok, a KBC szög 30 fok"
        box={[-3, -3, 3, 3]}
        u={45}
        pad={26}
        polys={[{ p: [ccA, ccB, ccC] }]}
        circles={[{ o: [0, 0], r: 3, c: '#94a3b8' }]}
        segs={[
          { a: [0, 0], b: ccA, c: PURPLE },
          { a: [0, 0], b: ccB, c: PURPLE },
          { a: [0, 0], b: ccC, c: PURPLE },
        ]}
        arcs={[
          { v: ccA, a: ccB, b: [0, 0], t: '20°', r: 44, tr: 62 },
          { v: ccB, a: [0, 0], b: ccC, t: '30°', r: 34, tr: 52 },
        ]}
        pts={[
          [ccA, 'A', -14, 4],
          [ccB, 'B', 14, 4],
          [ccC, 'C', -4, -15],
          [[0, 0], 'K', 15, -10, PURPLE],
        ]}
      />
    ),
    steps: [
      '$KA = KB$, mert mindkettő sugár, ezért $KBA\\sphericalangle = KAB\\sphericalangle = 20^\\circ$.',
      'Így $ABC\\sphericalangle = 20^\\circ + 30^\\circ = 50^\\circ$.',
      'Az $AK$ felezi az $A$-nál lévő szöget, ezért $BAC\\sphericalangle = 2 \\cdot 20^\\circ = 40^\\circ$.',
      'A harmadik szög: $ACB\\sphericalangle = 180^\\circ - 50^\\circ - 40^\\circ = 90^\\circ$.',
    ],
    wrongStep: 2,
    options: [
      '$KB = KC$ miatt $KCB\\sphericalangle = 30^\\circ$, $KA = KC$ miatt pedig $KAC\\sphericalangle = KCA\\sphericalangle = (180^\\circ - 2 \\cdot 20^\\circ - 2 \\cdot 30^\\circ) : 2 = 40^\\circ$, tehát $BAC\\sphericalangle = 60^\\circ$.',
      '$KA = KC$ miatt $KAC\\sphericalangle = KBC\\sphericalangle = 30^\\circ$, tehát $BAC\\sphericalangle = 20^\\circ + 30^\\circ = 50^\\circ$.',
      'Az $AK$ merőleges a $BC$ oldalra, ezért $BAC\\sphericalangle = 90^\\circ - 20^\\circ = 70^\\circ$.',
    ],
    correctOption: 0,
    explanation:
      'A szögfelezők a beírt kör középpontjában metszik egymást; a $K$ az oldalfelező merőlegesek metszéspontja. A $KA = KB = KC$ egyenlőségből három egyenlő szárú háromszög adódik, a szögek $60^\\circ$, $50^\\circ$ és $70^\\circ$.',
  },
  {
    id: 'afx-hvon-szogfelezo-1',
    subtopic: 'a-hvon-szogfelezo',
    levels: [L6],
    title: 'Két félegyenes a szögben',
    errorType: 'Részek egyenlőnek véve',
    problem:
      'Az $AOB$ szög $96^\\circ$-os. Az $f$ félegyenes felezi az $AOB$ szöget, a $g$ félegyenes pedig az $f$ és az $OB$ szár közötti szöget felezi. Mekkora szöget zár be az $OA$ szár és a $g$?',
    figure: (
      <Geo
        aria="96 fokos AOB szög, benne az O-ból induló f és g félegyenes"
        box={[-0.6, 0, 4, 4]}
        u={52}
        segs={[
          { a: [0, 0], b: [4, 0] },
          { a: [0, 0], b: pol(4, 96) },
          { a: [0, 0], b: pol(4, 48), c: PURPLE },
          { a: [0, 0], b: pol(4, 72), c: EMERALD },
        ]}
        arcs={[{ v: [0, 0], a: [1, 0], b: pol(1, 96), r: 46 }]}
        pts={[
          [[0, 0], 'O', -10, 11],
          [[3.7, 0], 'A', 0, 14],
          [pol(3.7, 96), 'B', -14, 0],
        ]}
        texts={[
          { at: pol(1.35, 24), t: '96°', c: ROSE },
          { at: pol(3.9, 48), t: 'f', dx: 13, dy: 6, c: PURPLE },
          { at: pol(3.9, 72), t: 'g', dx: 13, c: EMERALD },
        ]}
      />
    ),
    steps: [
      'Az $f$ és a $g$ félegyenes 3 részre osztja az $AOB$ szöget.',
      'Ez a 3 rész egyenlő, ezért egy rész $96^\\circ : 3 = 32^\\circ$.',
      'Az $OA$ és a $g$ között 2 ilyen rész van.',
      'A keresett szög tehát $2 \\cdot 32^\\circ = 64^\\circ$.',
    ],
    wrongStep: 1,
    options: [
      'A részek sorban $32^\\circ$, $16^\\circ$ és $48^\\circ$, mert az $f$ harmadolja, a $g$ felezi a szöget.',
      'A részek sorban $48^\\circ$, $24^\\circ$ és $24^\\circ$, mert az $f$ is és a $g$ is felez.',
      'Mindhárom rész $96^\\circ : 4 = 24^\\circ$, mert kétszer feleztünk.',
    ],
    correctOption: 1,
    explanation:
      'Az $f$ két $48^\\circ$-os részt ad, és a $g$ ezek közül csak az egyiket felezi. Az $OA$ és a $g$ szöge $48^\\circ + 24^\\circ = 72^\\circ$.',
  },
  {
    id: 'afx-hvon-szogfelezo-2',
    subtopic: 'a-hvon-szogfelezo',
    levels: [L8],
    title: 'Terület a beírt kör sugarából',
    errorType: 'Elmaradt felezés',
    problem:
      'Az $ABC$ háromszög oldalai $AB = 14$ cm, $BC = 13$ cm és $CA = 15$ cm. A beírt körének sugara 4 cm, középpontja $O$. Mekkora a háromszög területe?',
    figure: (
      <Geo
        aria="ABC háromszög a beírt körével, az O középpont összekötve a csúcsokkal, berajzolva egy 4 cm-es sugár"
        box={[0, 0, 14, 12]}
        u={17}
        pad={30}
        polys={[{ p: inT }]}
        circles={[{ o: [8, 4], r: 4 }]}
        segs={[
          ...inT.map((v) => ({ a: [8, 4] as P, b: v, dash: true })),
          { a: [8, 4], b: [8, 0], c: ROSE },
        ]}
        rights={[[[8, 0], [0, 0], [8, 4]]]}
        pts={[
          [[0, 0], 'A', -12, 6],
          [[14, 0], 'B', 12, 6],
          [[9, 12], 'C', 0, -15],
          [[8, 4], 'O', 15, -7],
        ]}
        texts={[
          { at: [8, 2], t: '4 cm', dx: 23, c: ROSE },
          { at: [7, 0], t: '14 cm', dy: 14 },
          { at: [11.5, 6], t: '13 cm', dx: 28, dy: -4 },
          { at: [4.5, 6], t: '15 cm', dx: -26, dy: -6 },
        ]}
      />
    ),
    steps: [
      'Az $O$ pont mindhárom oldaltól egyenlő távol, 4 cm-re van.',
      'Az $OA$, $OB$ és $OC$ szakasz három háromszögre bontja az $ABC$-t, mindegyikben 4 cm az $O$-ból induló magasság.',
      'A három háromszög területének összege: $14 \\cdot 4 + 13 \\cdot 4 + 15 \\cdot 4 = 168\\text{ cm}^2$.',
      'Az $ABC$ háromszög területe tehát $168\\text{ cm}^2$.',
    ],
    wrongStep: 2,
    options: [
      'A három háromszög területének összege: $\\frac{14 \\cdot 13 \\cdot 15}{4} = 682{,}5\\text{ cm}^2$.',
      'A három háromszög területének összege: $14 + 13 + 15 + 4 = 46\\text{ cm}^2$.',
      'A három háromszög területének összege: $\\frac{14 \\cdot 4}{2} + \\frac{13 \\cdot 4}{2} + \\frac{15 \\cdot 4}{2} = 84\\text{ cm}^2$.',
    ],
    correctOption: 2,
    explanation:
      'A háromszög területe az oldal és a hozzá tartozó magasság szorzatának a fele, ezt mindhárom résznél felezni kell. Az $ABC$ területe $28 + 26 + 30 = 84\\text{ cm}^2$.',
  },
  {
    id: 'afx-hvon-nevezetes-1',
    subtopic: 'a-hvon-nevezetes',
    levels: [L6],
    title: 'A másik magasság',
    errorType: 'Oldal és magasság rossz párja',
    problem:
      'Az $ABC$ háromszögben $AB = 21$ cm, $AC = 10$ cm. A $C$ csúcsból induló magasság 8 cm. Mekkora a $B$ csúcsból induló, az $AC$ oldalhoz tartozó magasság?',
    figure: (
      <Geo
        aria="ABC háromszög, AB 21 cm, AC 10 cm, a C csúcsból induló 8 cm-es magasság berajzolva"
        box={[0, 0, 21, 8]}
        u={15}
        pad={26}
        polys={[{ p: [[0, 0], [21, 0], [6, 8]] }]}
        segs={[{ a: [6, 8], b: [6, 0], c: PURPLE, dash: true }]}
        rights={[[[6, 0], [21, 0], [6, 8]]]}
        pts={[
          [[0, 0], 'A', -11, 8],
          [[21, 0], 'B', 11, 8],
          [[6, 8], 'C', 0, -14],
        ]}
        texts={[
          { at: [3, 4], t: '10 cm', dx: -26, dy: -6 },
          { at: [6, 3.6], t: '8 cm', dx: 21, c: PURPLE },
          { at: [11, 0], t: '21 cm', dy: 14 },
        ]}
      />
    ),
    steps: [
      'A háromszög területe: oldal szorozva a hozzá tartozó magassággal, osztva 2-vel.',
      'A terület: $T = \\frac{10 \\cdot 8}{2} = 40\\text{ cm}^2$.',
      'Az $AC$ oldallal is felírjuk a területet: $\\frac{10 \\cdot m}{2} = 40$.',
      'Ebből a keresett magasság: $m = 8$ cm.',
    ],
    wrongStep: 1,
    options: [
      'A terület: $T = \\frac{21 \\cdot 8}{2} = 84\\text{ cm}^2$.',
      'A terület: $T = \\frac{21 \\cdot 10}{2} = 105\\text{ cm}^2$.',
      'A terület: $T = 21 \\cdot 8 = 168\\text{ cm}^2$.',
    ],
    correctOption: 0,
    explanation:
      'A $C$-ből induló 8 cm-es magasság az $AB$ oldalra merőleges, ezért a 21 cm-es oldallal kell szorozni. A terület $84\\text{ cm}^2$, így $\\frac{10 \\cdot m}{2} = 84$, vagyis $m = 16{,}8$ cm.',
  },
  {
    id: 'afx-hvon-nevezetes-2',
    subtopic: 'a-hvon-nevezetes',
    levels: [L8],
    title: 'Magasság a háromszögön kívül',
    errorType: 'Meghosszabbított oldal alapnak',
    problem:
      'Az $ABC$ háromszögben a $B$-nél tompaszög van. A $C$-ből induló magasság talppontja, $T$, az $AB$ oldal meghosszabbításán van. $AB = 6$ cm, $BT = 4$ cm, $CT = 5$ cm. Mekkora az $ABC$ háromszög területe?',
    figure: (
      <Geo
        aria="Tompaszögű ABC háromszög, a C-ből induló magasság T talppontja az AB oldal meghosszabbításán"
        box={[0, 0, 10, 5]}
        u={28}
        pad={28}
        polys={[{ p: [[0, 0], [6, 0], [10, 5]] }]}
        segs={[
          { a: [6, 0], b: [10, 0], dash: true },
          { a: [10, 5], b: [10, 0], c: PURPLE, dash: true },
        ]}
        rights={[[[10, 0], [0, 0], [10, 5]]]}
        pts={[
          [[0, 0], 'A', -12, 4],
          [[6, 0], 'B', 0, 15],
          [[10, 5], 'C', 0, -15],
          [[10, 0], 'T', 12, 12],
        ]}
        texts={[
          { at: [3, 0], t: '6 cm', dy: 14 },
          { at: [8, 0], t: '4 cm', dy: 14 },
          { at: [10, 2.5], t: '5 cm', dx: -22, dy: 6, c: PURPLE },
        ]}
      />
    ),
    steps: [
      'A $CT$ merőleges az $AB$ egyenesére, ezért ez az $AB$ oldalhoz tartozó magasság: 5 cm.',
      'A magasság a háromszögön kívül van, mert a $B$-nél tompaszög van.',
      'A területhez az alap: $AT = 6 + 4 = 10$ cm.',
      'A terület: $T = \\frac{10 \\cdot 5}{2} = 25\\text{ cm}^2$.',
    ],
    wrongStep: 2,
    options: [
      'A területhez az alap: $BT = 4$ cm.',
      'A területhez az alap: $AB = 6$ cm.',
      'A területhez az alap: $AB - BT = 6 - 4 = 2$ cm.',
    ],
    correctOption: 1,
    explanation:
      'Az alap mindig a háromszög oldala, a meghosszabbítás nem számít bele, akkor sem, ha a magasság kívül van. A terület $\\frac{6 \\cdot 5}{2} = 15\\text{ cm}^2$; a hibás szám az $ATC$ háromszög területe.',
  },
  {
    id: 'afx-hvon-sulyvonal-1',
    subtopic: 'a-hvon-sulyvonal',
    levels: [L8],
    title: 'Háromszög a súlyponttal',
    errorType: 'Harmad és kétharmad cseréje',
    problem:
      'Az $ABC$ háromszög súlypontja $S$, két súlyvonala $AF$ és $BG$. $AB = 11$ cm, $BG = 15$ cm, $SF = 4$ cm. Mekkora az $ABS$ háromszög kerülete?',
    figure: (
      <Geo
        aria="ABC háromszög az AF és a BG súlyvonallal, metszéspontjuk az S súlypont"
        box={[0, 0, 11, 21]}
        u={13}
        polys={[{ p: [[0, 0], [11, 0], cgC] }]}
        segs={[
          { a: [0, 0], b: mid([11, 0], cgC), c: PURPLE },
          { a: [11, 0], b: mid([0, 0], cgC), c: PURPLE },
        ]}
        pts={[
          [[0, 0], 'A', -11, 8],
          [[11, 0], 'B', 11, 8],
          [cgC, 'C', 12, -8],
          [mid([11, 0], cgC), 'F', 12, -6],
          [mid([0, 0], cgC), 'G', -12, -4],
          [cgS, 'S', 0, 17],
        ]}
        texts={[{ at: [5.5, 0], t: '11 cm', dy: 13 }]}
      />
    ),
    steps: [
      'A $BS$ szakasz a $BG$ súlyvonal harmada: $BS = 15 : 3 = 5$ cm.',
      'Az $AS$ szakasz kétszer akkora, mint az $SF$: $AS = 2 \\cdot 4 = 8$ cm.',
      'Az $ABS$ háromszög oldalai tehát 11 cm, 5 cm és 8 cm.',
      'A kerülete: $11 + 5 + 8 = 24$ cm.',
    ],
    wrongStep: 0,
    options: [
      'A $BS$ szakasz a $BG$ súlyvonal fele: $BS = 15 : 2 = 7{,}5$ cm.',
      'A $BS$ szakasz a $BG$ súlyvonal kétharmada: $BS = 15 : 3 \\cdot 2 = 10$ cm.',
      'A $BS$ szakasz a $BG$ súlyvonal háromnegyede: $BS = 15 : 4 \\cdot 3 = 11{,}25$ cm.',
    ],
    correctOption: 1,
    explanation:
      'A súlypont a súlyvonalat $2 : 1$ arányban osztja, és a csúcs felé eső rész a hosszabb. Ezért $BS = 10$ cm, a kerület $11 + 10 + 8 = 29$ cm.',
  },
  {
    id: 'afx-hvon-sulyvonal-2',
    subtopic: 'a-hvon-sulyvonal',
    levels: [L8],
    title: 'Területek a háromszögben',
    errorType: 'Nem súlyvonal felezőnek véve',
    problem:
      'Az $ABC$ háromszög területe $48\\text{ cm}^2$, a $BC$ oldala 12 cm. A $D$ pont a $BC$ oldalon van, $BD = 4$ cm. Az $E$ pont az $AD$ szakasz felezőpontja. Mekkora az $ABE$ háromszög területe?',
    figure: (
      <Geo
        aria="ABC háromszög, a BC oldalon a D pont a B-től 4 cm-re, az AD szakasz felezőpontja E, berajzolva a BE szakasz"
        box={[0, 0, 12, 8]}
        u={22}
        polys={[
          { p: [[0, 0], [12, 0], [3, 8]] },
          { p: [[0, 0], [3.5, 4], [3, 8]], fill: 'rgba(5,150,105,0.22)' },
        ]}
        segs={[
          { a: [3, 8], b: [4, 0], c: PURPLE },
          { a: [0, 0], b: [3.5, 4], c: EMERALD },
        ]}
        pts={[
          [[0, 0], 'B', -11, 8],
          [[12, 0], 'C', 11, 8],
          [[3, 8], 'A', 0, -14],
          [[4, 0], 'D', 4, 14],
          [[3.5, 4], 'E', 13, -2],
        ]}
        texts={[{ at: [2, 0], t: '4 cm', dy: 13 }]}
      />
    ),
    steps: [
      'Az $E$ az $AD$ felezőpontja, ezért a $BE$ az $ABD$ háromszög súlyvonala.',
      'A súlyvonal felezi a területet, ezért az $ABE$ területe az $ABD$ területének a fele.',
      'Az $AD$ is felezi az $ABC$ területét, ezért az $ABD$ területe $48 : 2 = 24\\text{ cm}^2$.',
      'Az $ABE$ háromszög területe: $24 : 2 = 12\\text{ cm}^2$.',
    ],
    wrongStep: 2,
    options: [
      'A $BD$ a $BC$ harmada, a magasság közös, ezért az $ABD$ területe $48 : 3 = 16\\text{ cm}^2$.',
      'A $BD$ 4 cm hosszú, ezért az $ABD$ területe $48 : 4 = 12\\text{ cm}^2$.',
      'A $DC$ a $BC$ kétharmada, ezért az $ABD$ területe $48 : 3 \\cdot 2 = 32\\text{ cm}^2$.',
    ],
    correctOption: 0,
    explanation:
      'Az $AD$ nem súlyvonal, mert a $D$ nem felezőpont: $BD = 4$ cm, $DC = 8$ cm. Az $ABD$ területe az egész harmada, $16\\text{ cm}^2$, az $ABE$ területe ennek a fele, $8\\text{ cm}^2$.',
  },
  {
    id: 'afx-hvon-kozepvonal-1',
    subtopic: 'a-hvon-kozepvonal',
    levels: [L8],
    title: 'A levágott háromszög maradéka',
    errorType: 'Nem a párhuzamos oldal fele',
    problem:
      'Az $ABC$ háromszögben $AB = 18$ cm, $BC = 14$ cm, $CA = 10$ cm. A $CA$ oldal felezőpontja $D$, a $BC$ oldalé $E$. Mekkora az $ABED$ négyszög kerülete?',
    figure: (
      <Geo
        aria="ABC háromszög, a CA oldal D és a BC oldal E felezőpontja összekötve"
        box={[0, 0, 18, 7.8]}
        u={17}
        pad={26}
        polys={[
          { p: [[0, 0], [18, 0], msC], fill: 'none' },
          { p: [[0, 0], [18, 0], mid([18, 0], msC), mid([0, 0], msC)] },
        ]}
        pts={[
          [[0, 0], 'A', -11, 8],
          [[18, 0], 'B', 11, 8],
          [msC, 'C', 0, -14],
          [mid([0, 0], msC), 'D', -13, -5],
          [mid([18, 0], msC), 'E', 12, -8],
        ]}
        texts={[{ at: [9, 0], t: '18 cm', dy: 13 }]}
      />
    ),
    steps: [
      'A $DE$ középvonal a $BC$ oldal fele: $DE = 14 : 2 = 7$ cm.',
      'A $D$ felezőpont, ezért $AD = 10 : 2 = 5$ cm.',
      'Az $E$ felezőpont, ezért $BE = 14 : 2 = 7$ cm.',
      'A kerület: $AB + BE + ED + DA = 18 + 7 + 7 + 5 = 37$ cm.',
    ],
    wrongStep: 0,
    options: [
      'A $DE$ középvonal a $CA$ oldal fele: $DE = 10 : 2 = 5$ cm.',
      'A $DE$ középvonal ugyanakkora, mint az $AB$ oldal: $DE = 18$ cm.',
      'A $DE$ középvonal az $AB$ oldal fele: $DE = 18 : 2 = 9$ cm.',
    ],
    correctOption: 2,
    explanation:
      'A középvonal azzal az oldallal párhuzamos, és annak a fele, amelyiket nem érinti. Ez itt az $AB$, ezért $DE = 9$ cm, a kerület $18 + 7 + 9 + 5 = 39$ cm.',
  },
  {
    id: 'afx-hvon-kozepvonal-2',
    subtopic: 'a-hvon-kozepvonal',
    levels: [L8],
    title: 'Vissza a nagy háromszöghöz',
    errorType: 'Kerület terület módjára',
    problem: 'Egy háromszög középvonalai 5 cm, 6 cm és 8 cm hosszúak. Mekkora a háromszög kerülete?',
    figure: (
      <Geo
        aria="Háromszög a három középvonalával, a középvonalak 5, 6 és 8 cm hosszúak"
        box={[0, 0, 16, 7.5]}
        u={20}
        pad={14}
        polys={[
          { p: [[0, 0], [16, 0], mtC], fill: 'none' },
          { p: [[8, 0], mid([16, 0], mtC), mid([0, 0], mtC)], c: PURPLE },
        ]}
        texts={[
          { at: mid([8, 0], mid([16, 0], mtC)), t: '5 cm', dx: 24, dy: 4 },
          { at: mid([8, 0], mid([0, 0], mtC)), t: '6 cm', dx: -25, dy: 3 },
          { at: mid(mid([16, 0], mtC), mid([0, 0], mtC)), t: '8 cm', dy: -13 },
        ]}
      />
    ),
    steps: [
      'A középvonalak által határolt kis háromszög kerülete: $5 + 6 + 8 = 19$ cm.',
      'A három középvonal négy egybevágó háromszögre bontja a nagy háromszöget.',
      'Ezért a nagy háromszög kerülete a kis háromszög kerületének 4-szerese.',
      'A nagy háromszög kerülete: $4 \\cdot 19 = 76$ cm.',
    ],
    wrongStep: 2,
    options: [
      'Ezért a nagy háromszög kerülete a kis háromszög kerületének 3-szorosa.',
      'Minden oldal 2-szer akkora, mint egy középvonal, ezért a kerület is csak 2-szerese a kis háromszögének.',
      'Minden oldal fele akkora, mint egy középvonal, ezért a kerület is fele a kis háromszögének.',
    ],
    correctOption: 1,
    explanation:
      'A négy egybevágó háromszög miatt a terület 4-szeres, a kerület azonban nem, mert a belső vonalak nem tartoznak bele. Az oldalak 10, 12 és 16 cm, a kerület $2 \\cdot 19 = 38$ cm.',
  },
  {
    id: 'afx-hvon-kulonleges-1',
    subtopic: 'a-hvon-kulonleges',
    levels: [L8],
    title: 'Magasság és szögfelező az A-ból',
    errorType: 'Egybeesés rossz csúcsnál',
    problem:
      'Az $ABC$ egyenlő szárú háromszögben $AC = BC$, és a $C$-nél lévő szárszög $40^\\circ$. Mekkora szöget zár be egymással az $A$-ból induló magasság és az $A$-ból induló szögfelező?',
    figure: (
      <Geo
        aria="Egyenlő szárú ABC háromszög AB alappal, a C csúcsnál 40 fokos szög"
        box={[-3.42, 0, 3.42, 9.4]}
        u={22}
        polys={[{ p: [[-3.42, 0], [3.42, 0], [0, 9.397]] }]}
        arcs={[{ v: [0, 9.397], a: [-3.42, 0], b: [3.42, 0], t: '40°', r: 34, tr: 52 }]}
        pts={[
          [[-3.42, 0], 'A', -11, 8],
          [[3.42, 0], 'B', 11, 8],
          [[0, 9.397], 'C', 0, -14],
        ]}
      />
    ),
    steps: [
      'Az alapon fekvő szögek egyenlők: $BAC\\sphericalangle = (180^\\circ - 40^\\circ) : 2 = 70^\\circ$.',
      'Az $A$-ból induló szögfelező az $AB$ oldallal $70^\\circ : 2 = 35^\\circ$-os szöget zár be.',
      'Egyenlő szárú háromszögben a magasság egyben szögfelező, ezért az $A$-ból induló magasság is $35^\\circ$-os szöget zár be az $AB$-vel.',
      'A két vonal szöge $35^\\circ - 35^\\circ = 0^\\circ$, vagyis egybeesnek.',
    ],
    wrongStep: 2,
    options: [
      'Az $A$-ból induló magasság merőleges a $BC$-re, ezért az $AB$-vel $90^\\circ - 70^\\circ = 20^\\circ$-os szöget zár be.',
      'Az $A$-ból induló magasság merőleges a $BC$-re, ezért az $AB$-vel $90^\\circ - 40^\\circ = 50^\\circ$-os szöget zár be.',
      'Az $A$-ból induló magasság merőleges az $AB$-re, ezért az $AB$-vel $90^\\circ$-os szöget zár be.',
    ],
    correctOption: 0,
    explanation:
      'A magasság és a szögfelező csak a szárszög csúcsánál, a $C$-nél esik egybe, az alap végpontjainál nem. Az $A$-ból induló magasság $20^\\circ$-os, a szögfelező $35^\\circ$-os szöget zár be az $AB$-vel, a különbség $15^\\circ$.',
  },
  {
    id: 'afx-hvon-kulonleges-2',
    subtopic: 'a-hvon-kulonleges',
    levels: [L8],
    title: 'Súlypont a derékszögű háromszögben',
    errorType: 'Súlyvonal magasságnak véve',
    problem:
      'Az $ABC$ derékszögű háromszög befogói $AC = 9$ cm és $BC = 12$ cm. Az $AB$ átfogó felezőpontja $F$, a háromszög súlypontja $S$. Milyen hosszú a $CS$ szakasz?',
    figure: (
      <Geo
        aria="Derékszögű háromszög 9 és 12 cm-es befogókkal, a C-ből az átfogó F felezőpontjába húzott súlyvonallal és rajta az S súlyponttal"
        box={[0, 0, 12, 9]}
        u={21}
        pad={46}
        polys={[{ p: [[0, 0], [12, 0], [0, 9]] }]}
        segs={[{ a: [0, 0], b: [6, 4.5], c: PURPLE }]}
        rights={[[[0, 0], [12, 0], [0, 9]]]}
        pts={[
          [[0, 0], 'C', -10, 12],
          [[12, 0], 'B', 12, 8],
          [[0, 9], 'A', 0, -14],
          [[6, 4.5], 'F', 11, -10],
          [[4, 3], 'S', 5, 15, PURPLE],
        ]}
        texts={[
          { at: [0, 4.5], t: '9 cm', dx: -21 },
          { at: [6, 0], t: '12 cm', dy: 14 },
        ]}
      />
    ),
    steps: [
      'Az átfogó: $AB = \\sqrt{9^2 + 12^2} = \\sqrt{225} = 15$ cm.',
      'A háromszög területe: $T = \\frac{9 \\cdot 12}{2} = 54\\text{ cm}^2$.',
      'A $CF$ súlyvonal merőleges az átfogóra, ezért $CF = 2 \\cdot 54 : 15 = 7{,}2$ cm.',
      'Az $S$ a $CF$ harmadolópontja, a $C$-től távolabb: $CS = 7{,}2 : 3 \\cdot 2 = 4{,}8$ cm.',
    ],
    wrongStep: 2,
    options: [
      'A $CF$ súlyvonal a két befogó számtani közepe: $CF = (9 + 12) : 2 = 10{,}5$ cm.',
      'A $CF$ súlyvonal ugyanakkora, mint az átfogó: $CF = 15$ cm.',
      'Az $F$ a köré írt kör középpontja, ezért $CF = AF = BF = 15 : 2 = 7{,}5$ cm.',
    ],
    correctOption: 2,
    explanation:
      'A 7,2 cm az átfogóhoz tartozó magasság; a súlyvonal itt nem merőleges az átfogóra. A derékszögű csúcsból induló súlyvonal az átfogó fele, 7,5 cm, ezért $CS = 7{,}5 : 3 \\cdot 2 = 5$ cm.',
  },
];

export const fixIt070809: AdmissionFixItItem[] = [...topic7, ...topic8, ...topic9];
