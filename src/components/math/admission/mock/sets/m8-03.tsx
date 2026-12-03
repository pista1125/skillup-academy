import type { MockExam } from '../types';
import { CuboidSolid, SKETCH_NOTE } from '../figures';

/** 8. osztályosok – 3. próbafelvételi. Szerkezet: BLUEPRINT.md, M8 (1–10). */

const INK = '#334155';
const GRID = '#e2e8f0';
const ACCENT = '#7c3aed';

/** Egyirányú utak térképe A-tól G-ig, km-ben megadott hosszakkal. */
function RouteMap() {
  const N: Record<string, [number, number]> = {
    A: [40, 150],
    B: [160, 60],
    C: [160, 150],
    D: [160, 240],
    E: [290, 90],
    F: [290, 210],
    G: [410, 150],
  };
  const roads: [string, string, number][] = [
    ['A', 'B', 4],
    ['A', 'C', 3],
    ['A', 'D', 5],
    ['B', 'E', 3],
    ['C', 'E', 5],
    ['C', 'F', 6],
    ['D', 'F', 2],
    ['E', 'F', 2],
    ['E', 'G', 4],
    ['F', 'G', 3],
  ];
  return (
    <svg viewBox="0 0 450 290" className="w-full h-auto" role="img" aria-label="egyirányú utak térképe A-tól G-ig">
      {roads.map(([p, q, km]) => {
        const [x1, y1] = N[p];
        const [x2, y2] = N[q];
        const len = Math.hypot(x2 - x1, y2 - y1);
        const ux = (x2 - x1) / len;
        const uy = (y2 - y1) / len;
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        // a km-felirat az út bal oldalára kerül (merőleges eltolás), a normális irányába igazítva, hogy ne takarja az utat
        const off = 9;
        const nx = uy;
        const ny = -ux;
        const anchor = nx > 0.3 ? 'start' : nx < -0.3 ? 'end' : 'middle';
        // nyílhegy (sokszögként, hogy minden böngészőben látsszon)
        const tx = x2 - ux * 16;
        const ty = y2 - uy * 16;
        const bx = tx - ux * 11;
        const by = ty - uy * 11;
        return (
          <g key={p + q}>
            <line x1={x1 + ux * 16} y1={y1 + uy * 16} x2={bx + ux * 2} y2={by + uy * 2} stroke={ACCENT} strokeWidth="2" />
            <polygon points={`${tx},${ty} ${bx + nx * 5},${by + ny * 5} ${bx - nx * 5},${by - ny * 5}`} fill={ACCENT} />
            <text x={mx + nx * off} y={my + ny * off + 4} fontSize="12" textAnchor={anchor} fill={INK}>
              {km} km
            </text>
          </g>
        );
      })}
      {Object.entries(N).map(([n, [x, y]]) => (
        <g key={n}>
          <circle cx={x} cy={y} r="14" fill="#ede9fe" stroke={INK} strokeWidth="1.6" />
          <text x={x} y={y + 5} fontSize="14" textAnchor="middle" fontWeight="bold" fill={INK}>
            {n}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Idő–távolság grafikon: Petra távolsága otthonától 8:00 és 14:00 között. */
function TripGraph() {
  const X = (t: number) => 50 + (t - 8) * 65;
  const Y = (d: number) => 250 - d * (220 / 48);
  const halfHours = Array.from({ length: 13 }, (_, i) => 8 + i / 2);
  const kms = Array.from({ length: 9 }, (_, i) => i * 6);
  const path: [number, number][] = [
    [8, 0],
    [9, 18],
    [9.5, 18],
    [11.5, 42],
    [12, 42],
    [14, 0],
  ];
  return (
    <svg viewBox="0 0 470 292" className="w-full h-auto" role="img" aria-label="idő–távolság grafikon">
      {halfHours.map((t) => (
        <line key={`v${t}`} x1={X(t)} x2={X(t)} y1={Y(48)} y2={Y(0)} stroke={GRID} />
      ))}
      {kms.map((d) => (
        <g key={`h${d}`}>
          <line x1={X(8)} x2={X(14)} y1={Y(d)} y2={Y(d)} stroke={GRID} />
          <text x={X(8) - 6} y={Y(d) + 4} fontSize="11" textAnchor="end" fill={INK}>
            {d}
          </text>
        </g>
      ))}
      {[8, 9, 10, 11, 12, 13, 14].map((t) => (
        <text key={`t${t}`} x={X(t)} y={Y(0) + 16} fontSize="11" textAnchor="middle" fill={INK}>
          {t}:00
        </text>
      ))}
      <line x1={X(8)} x2={X(8)} y1={Y(48) - 6} y2={Y(0)} stroke={INK} />
      <line x1={X(8)} x2={X(14) + 6} y1={Y(0)} y2={Y(0)} stroke={INK} />
      <polyline points={path.map(([t, d]) => `${X(t)},${Y(d)}`).join(' ')} fill="none" stroke={ACCENT} strokeWidth="2.5" strokeLinejoin="round" />
      <text x={X(8) - 40} y={Y(48) - 12} fontSize="11" fill={INK} fontWeight="bold">
        Távolság otthontól (km)
      </text>
      <text x={X(11)} y={288} fontSize="11" textAnchor="middle" fill={INK} fontWeight="bold">
        Idő (óra)
      </text>
    </svg>
  );
}

/** Forgatás: ABC háromszög (BAC∠ = 30°, ABC∠ = 100°) és a képe az A körüli 50°-os forgatás után. (Arányos vázlat.) */
function RotationFigure() {
  return (
    <svg viewBox="0 0 400 360" className="w-full h-auto" role="img" aria-label="az ABC háromszög és elforgatott képe">
      <path d="M 300 330 A 230 230 0 0 0 226.8 162.9" fill="none" stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="5 4" />
      {/* nyílhegy a forgatás irányában (sokszögként) */}
      <polygon points="220,157 229.4,159.9 224.2,165.9" fill="#94a3b8" />
      <text x="264" y="173" fontSize="12" textAnchor="middle" fill="#64748b" fontWeight="bold">
        50°
      </text>
      <polygon points="70,330 300,330 326,182" fill="rgba(167,139,250,0.18)" stroke={INK} strokeWidth="2" />
      <polygon points="70,330 218,154 121,39" fill="rgba(148,163,184,0.12)" stroke={INK} strokeWidth="1.8" strokeDasharray="7 4" />
      <path d="M 120 330 A 50 50 0 0 0 113.3 305" fill="none" stroke={ACCENT} strokeWidth="1.6" />
      <text x="128" y="322" fontSize="12" fill={ACCENT} fontWeight="bold">
        30°
      </text>
      <path d="M 274 330 A 26 26 0 0 1 304.5 304.4" fill="none" stroke={ACCENT} strokeWidth="1.6" />
      <text x="266" y="300" fontSize="12" textAnchor="middle" fill={ACCENT} fontWeight="bold">
        100°
      </text>
      <text x="54" y="346" fontSize="15" fontWeight="bold" fill={INK}>A</text>
      <text x="304" y="348" fontSize="15" fontWeight="bold" fill={INK}>B</text>
      <text x="332" y="180" fontSize="15" fontWeight="bold" fill={INK}>C</text>
      <text x="224" y="146" fontSize="15" fontWeight="bold" fill={INK}>B′</text>
      <text x="104" y="34" fontSize="15" fontWeight="bold" fill={INK}>C′</text>
    </svg>
  );
}

export const m8_03: MockExam = {
  id: 'm8-03',
  examType: '9-osztaly',
  index: 3,
  tasks: [
    {
      badge: 'Számolás',
      topic: 3,
      intro: 'Határozd meg az $A$, $B$, $C$, $D$ és $E$ értékét! Közönséges törtet és tizedestörtet is használhatsz.',
      items: [
        { id: 'a', prompt: '$A = 1\\dfrac{2}{5} - \\dfrac{3}{4}$', prefix: 'A =', points: 1, answer: { kind: 'number', value: 13 / 20 }, explain: '$\\frac{28}{20}-\\frac{15}{20}=\\frac{13}{20}=0{,}65$' },
        { id: 'b', prompt: '$B$ = a 36 pozitív osztóinak száma', prefix: 'B =', points: 1, answer: { kind: 'number', value: 9 }, explain: '1, 2, 3, 4, 6, 9, 12, 18, 36 – összesen 9.' },
        { id: 'c', prompt: '$C$ = a 3,846 két tizedesjegyre kerekítve', prefix: 'C =', points: 1, answer: { kind: 'number', value: 3.85 }, explain: 'A harmadik tizedesjegy 6, ezért felfelé kerekítünk: 3,85.' },
        { id: 'd', prompt: '$D = 10^3 : 2^3 - (-5)^2$', prefix: 'D =', points: 1, answer: { kind: 'number', value: 100 }, explain: '$1000:8-25=125-25=100$' },
        { id: 'e', prompt: '$E$ = az 5; 8; 3; 8; 6; 2 számok mediánja', prefix: 'E =', points: 1, answer: { kind: 'number', value: 5.5 }, explain: 'Sorba rendezve: 2; 3; **5; 6**; 8; 8 – a két középső átlaga $(5+6):2=5{,}5$.' },
      ],
    },
    {
      badge: 'Mértékegységek',
      topic: 10,
      intro: 'Tedd igazzá az alábbi egyenlőségeket a hiányzó mérőszámok beírásával!',
      items: [
        { id: 'a', prompt: '$6\\ \\text{dl} + 0{,}35\\ \\text{l} = \\ldots\\ \\text{ml}$', points: 1, suffix: 'ml', answer: { kind: 'number', value: 950 }, explain: '$600+350=950$' },
        { id: 'b', prompt: '1 óra 45 perc $+ \\ldots$ perc $= 2{,}6$ óra', points: 1, suffix: 'perc', answer: { kind: 'number', value: 51 }, explain: '$2{,}6$ óra $=156$ perc; $156-105=51$.' },
        { id: 'c', prompt: '$4{,}5\\ \\text{dm}^2 - 1800\\ \\text{mm}^2 = \\ldots\\ \\text{cm}^2$', points: 1, suffix: 'cm²', answer: { kind: 'number', value: 432 }, explain: '$450\\ \\text{cm}^2-18\\ \\text{cm}^2=432\\ \\text{cm}^2$' },
        { id: 'd', prompt: '$7200\\ \\text{g} + 3{,}8\\ \\text{kg} = \\ldots\\ \\text{kg}$', points: 1, suffix: 'kg', answer: { kind: 'number', value: 11 }, explain: '$7{,}2+3{,}8=11$' },
      ],
    },
    {
      badge: 'Utak a térképen',
      topic: 1,
      intro:
        'A térképen egyirányú utak kötik össze a településeket; mindegyik úton csak a nyíl irányában lehet haladni. Az utak hosszát km-ben ráírtuk. Egy útvonalat az érintett települések betűivel írunk le, kötőjel és szóköz nélkül, például: **ABEG**.',
      figure: <RouteMap />,
      items: [
        { id: 'a', prompt: 'Hány különböző útvonalon lehet eljutni $A$-ból $G$-be?', points: 1, suffix: 'útvonalon', answer: { kind: 'number', value: 6 }, explain: 'ABEG, ABEFG, ACEG, ACEFG, ACFG, ADFG – összesen 6.' },
        { id: 'b', prompt: 'Hány km a legrövidebb útvonal $A$-ból $G$-be?', points: 1, suffix: 'km', answer: { kind: 'number', value: 10 }, explain: 'ADFG: $5+2+3=10$ km; a többi 11, 12 vagy 13 km.' },
        {
          id: 'c',
          prompt: 'Sorold fel az összes olyan útvonalat $A$-ból $G$-be, amelynek hossza **pontosan 12 km**! (Vesszővel válaszd el őket; hibás útvonalért pontlevonás jár.)',
          points: 3,
          answer: { kind: 'set', values: ['ABEFG', 'ACEG', 'ACFG'] },
          explain: 'ABEFG: $4+3+2+3=12$; ACEG: $3+5+4=12$; ACFG: $3+6+3=12$. (ABEG 11, ACEFG 13, ADFG 10 km.)',
        },
      ],
    },
    {
      badge: 'Grafikon',
      topic: 11,
      intro:
        'Petra egy szombati kerékpártúrán vett részt. Reggel 8:00-kor indult otthonról, és 14:00-kor ért haza. A grafikon azt mutatja, hogy az egyes időpontokban milyen messze volt az otthonától. (Útközben mindvégig ugyanazon az úton haladt.)',
      figure: <TripGraph />,
      items: [
        { id: 'a', prompt: 'Hány km-t tett meg Petra összesen a túra során?', points: 1, suffix: 'km', answer: { kind: 'number', value: 84 }, explain: 'A legtávolabbi pont 42 km-re volt, oda és vissza: $2\\cdot42=84$ km.' },
        { id: 'b', prompt: 'Összesen hány percet pihent Petra a túra során?', points: 1, suffix: 'perc', answer: { kind: 'number', value: 60 }, explain: 'A vízszintes szakaszok: 9:00–9:30 és 11:30–12:00, összesen 60 perc.' },
        { id: 'c', prompt: 'Milyen messze volt Petra az otthonától 10:30-kor?', points: 1, suffix: 'km', answer: { kind: 'number', value: 30 }, explain: '9:30 és 11:30 között 2 óra alatt 24 km-t tett meg (12 km/h), így 10:30-kor $18+12=30$ km-re volt.' },
        { id: 'd', prompt: 'Mekkora volt Petra átlagsebessége hazafelé (12:00 és 14:00 között)?', points: 1, suffix: 'km/h', answer: { kind: 'number', value: 21 }, explain: '$42\\ \\text{km} : 2\\ \\text{h} = 21\\ \\text{km/h}$' },
        { id: 'e', prompt: 'Mekkora volt Petra átlagsebessége a teljes túrán, a pihenőket is beleszámítva (8:00 és 14:00 között)?', points: 1, suffix: 'km/h', answer: { kind: 'number', value: 14 }, explain: '$84\\ \\text{km} : 6\\ \\text{h} = 14\\ \\text{km/h}$' },
      ],
    },
    {
      badge: 'Lineáris függvény',
      topic: 6,
      intro:
        'Az $f$ függvény hozzárendelési szabálya: $f(x) = -\\dfrac{1}{2}x + 3$. A pontokat a válaszokban így add meg: (x; y). (Ha segít, vázold fel a grafikont egy füzetlapon!)',
      items: [
        { id: 'a', prompt: 'Mennyi $f(-2)$ értéke?', points: 1, prefix: 'f(−2) =', answer: { kind: 'number', value: 4 }, explain: '$-\\frac12\\cdot(-2)+3=1+3=4$' },
        { id: 'b', prompt: 'Add meg azt a pontot, ahol az $f$ grafikonja metszi az $x$ tengelyt!', points: 1, answer: { kind: 'point', x: 6, y: 0 }, explain: '$-\\frac12x+3=0 \\Rightarrow x=6$, a pont $(6;\\ 0)$.' },
        {
          id: 'c',
          prompt: 'Rajta van-e a $P(-4;\\ 5)$ pont az $f$ grafikonján?',
          points: 1,
          answer: { kind: 'choice', options: ['Igen', 'Nem'], correct: 0 },
          explain: '$f(-4)=2+3=5$, tehát igen.',
        },
        { id: 'd', prompt: 'Hány területegység az $f$ grafikonja és a két koordinátatengely által közrezárt háromszög területe?', points: 1, suffix: 'területegység', answer: { kind: 'number', value: 9 }, explain: 'A grafikon az $x$ tengelyt a $(6;\\ 0)$, az $y$ tengelyt a $(0;\\ 3)$ pontban metszi: $\\frac{6\\cdot3}{2}=9$.' },
        {
          id: 'e',
          prompt: 'A $g$ függvény szabálya: $g(x) = x - 3$. Add meg az $f$ és a $g$ grafikonjának metszéspontját!',
          points: 1,
          answer: { kind: 'point', x: 4, y: 1 },
          explain: '$-\\frac12x+3=x-3 \\Rightarrow 6=\\frac32x \\Rightarrow x=4$, és $g(4)=1$: $(4;\\ 1)$.',
        },
      ],
    },
    {
      badge: 'Keverék, százalék',
      topic: 5,
      intro: 'Egy kancsóban **2,4 liter** málnaszörp-keverék van, amelynek **15%-a szörp**, a többi víz.',
      items: [
        { id: 'a', prompt: 'Hány dl szörp van a kancsóban?', points: 1, suffix: 'dl', answer: { kind: 'number', value: 3.6 }, explain: '$24\\ \\text{dl}\\cdot0{,}15=3{,}6\\ \\text{dl}$' },
        { id: 'b', prompt: 'Hány dl víz van a kancsóban?', points: 1, suffix: 'dl', answer: { kind: 'number', value: 20.4 }, explain: '$24-3{,}6=20{,}4$' },
        {
          id: 'c',
          prompt: 'Hány dl szörpöt kell még a kancsóba önteni, hogy a keverék **20%-a** legyen szörp? **Írd le a számolás menetét!**',
          points: 3,
          answer: {
            kind: 'self',
            solution:
              'A víz mennyisége nem változik: 20,4 dl. Az új keverékben ez a **80%**.\n\nAz új keverék: $20{,}4 : 0{,}8 = 25{,}5$ dl.\n\nHozzá kell önteni: $25{,}5-24=$ **1,5 dl** szörpöt.\n\n(Egyenlettel: $3{,}6+x=0{,}2\\cdot(24+x) \\Rightarrow 0{,}8x=1{,}2 \\Rightarrow x=1{,}5$.) Ellenőrzés: $5{,}1:25{,}5=0{,}2$. ✓',
            rubric: [
              { text: 'Felismeri, hogy a víz mennyisége (20,4 dl) állandó, és az új keverék 80%-a (vagy felírja az egyenletet: $3{,}6+x=0{,}2(24+x)$)', points: 1 },
              { text: 'Az új keverék mennyisége 25,5 dl (vagy az egyenlet helyes megoldása)', points: 1 },
              { text: 'Helyes válasz: 1,5 dl szörp', points: 1 },
            ],
            finalHint: '1,5',
          },
        },
      ],
    },
    {
      badge: 'Szögszámítás',
      topic: 8,
      intro: `Az $ABC$ háromszögben a $BAC$ szög $30°$-os, az $ABC$ szög $100°$-os. A háromszöget az $A$ pont körül **$50°$-kal** elforgatjuk (a $B$ pont a $C$ felé mozdul el). A $B$ pont képe $B'$, a $C$ pont képe $C'$. ${SKETCH_NOTE}`,
      figure: <RotationFigure />,
      items: [
        { id: 'a', prompt: 'Hány fokos a $BAC\'$ szög?', points: 1, suffix: '°', answer: { kind: 'number', value: 80 }, explain: 'A $CAC\'$ szög is $50°$ (a forgatás szöge): $30°+50°=80°$.' },
        { id: 'b', prompt: 'Hány fokos az $ABB\'$ szög?', points: 1, suffix: '°', answer: { kind: 'number', value: 65 }, explain: '$AB=AB\'$, így $ABB\'$ egyenlő szárú: $(180°-50°):2=65°$.' },
        { id: 'c', prompt: 'Hány fokos a $CBB\'$ szög?', points: 1, suffix: '°', answer: { kind: 'number', value: 35 }, explain: '$ABC\\angle - ABB\'\\angle = 100°-65°=35°$' },
        {
          id: 'd',
          prompt: 'Hány fokos a $BCC\'$ szög?',
          points: 1,
          suffix: '°',
          answer: { kind: 'number', value: 115 },
          explain: '$ACB\\angle=180°-30°-100°=50°$. Az $ACC\'$ háromszög egyenlő szárú ($AC=AC\'$), így $ACC\'\\angle=(180°-50°):2=65°$. Összesen $50°+65°=115°$.',
        },
      ],
    },
    {
      badge: 'Feleletválasztás',
      topic: 3,
      intro: 'Minden kérdésnél válaszd ki az egyetlen helyes választ!',
      items: [
        {
          id: 'a',
          prompt: 'Melyik szám a legnagyobb?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) $0{,}35$', '(B) $\\dfrac{1}{3}$', '(C) $\\dfrac{2}{7}$', '(D) $0{,}3^2$'], correct: 0 },
          explain: '$\\frac13\\approx0{,}333$; $\\frac27\\approx0{,}286$; $0{,}3^2=0{,}09$ – a legnagyobb a $0{,}35$.',
        },
        {
          id: 'b',
          prompt: 'Egy kör sugara 5 cm. Körülbelül hány cm a kerülete?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) 15,7', '(B) 31,4', '(C) 78,5', '(D) 25'], correct: 1 },
          explain: '$K=2r\\pi\\approx2\\cdot5\\cdot3{,}14=31{,}4$',
        },
        {
          id: 'c',
          prompt: 'Hány prímszám van 30 és 50 között?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) 6', '(B) 4', '(C) 7', '(D) 5'], correct: 3 },
          explain: '31, 37, 41, 43, 47 – összesen 5.',
        },
        {
          id: 'd',
          prompt: 'Egy szabályos sokszög minden belső szöge $140°$-os. Hány oldalú a sokszög?',
          points: 1,
          answer: { kind: 'choice', options: ['(A) 7', '(B) 8', '(C) 9', '(D) 10'], correct: 2 },
          explain: 'Egy külső szög $180°-140°=40°$, a külső szögek összege $360°$: $360:40=9$.',
        },
      ],
    },
    {
      badge: 'Térgeometria',
      topic: 10,
      intro: `Az ábrán látható test két téglatestből áll. Az alsó téglatest $8\\ \\text{cm}$ hosszú, $5\\ \\text{cm}$ mély és $2\\ \\text{cm}$ magas. A tetejére, a bal széléhez igazítva, egy $5\\ \\text{cm}$ hosszú, $5\\ \\text{cm}$ mély és $2\\ \\text{cm}$ magas téglatestet ragasztottunk. ${SKETCH_NOTE}`,
      figure: (
        <CuboidSolid
          unit={30}
          boxes={[
            { x: 0, y: 0, z: 0, dx: 8, dy: 5, dz: 2 },
            { x: 0, y: 0, z: 2, dx: 5, dy: 5, dz: 2 },
          ]}
          labels={[
            { from: [0, 0, 0], to: [8, 0, 0], text: '8 cm', off: [0, 16] },
            { from: [8, 0, 0], to: [8, 5, 0], text: '5 cm', off: [24, 10] },
            { from: [0, 0, 0], to: [0, 0, 4], text: '4 cm', off: [-22, 4] },
            { from: [0, 0, 4], to: [5, 0, 4], text: '5 cm', off: [0, 18] },
            { from: [8, 0, 0], to: [8, 0, 2], text: '2 cm', off: [-20, 4] },
          ]}
        />
      ),
      items: [
        { id: 'a', prompt: 'Hány $\\text{cm}^3$ a test térfogata?', points: 1, suffix: 'cm³', answer: { kind: 'number', value: 130 }, explain: '$8\\cdot5\\cdot2+5\\cdot5\\cdot2=80+50=130$' },
        {
          id: 'b',
          prompt: 'Hány $\\text{cm}^2$ a test felszíne?',
          points: 2,
          suffix: 'cm²',
          answer: { kind: 'number', value: 172 },
          explain: 'Az elülső és a hátsó lap egy-egy L alak: $2\\cdot(16+10)=52$. A többi lap 5 cm mély téglalap, a hosszuk összesen az L alak kerülete: $8+2+3+2+5+4=24$, így $24\\cdot5=120$. Összesen $52+120=172$.',
        },
        { id: 'c', prompt: 'Hány cm a test összes élének hossza együttvéve? (Ahol a két téglatest lapjai egy síkba esnek, ott a ragasztás vonala nem él.)', points: 1, suffix: 'cm', answer: { kind: 'number', value: 78 }, explain: 'A két L alakú lap kerülete $2\\cdot24=48$ cm, és 6 darab 5 cm-es mélységi él van: $48+30=78$.' },
        {
          id: 'd',
          prompt: 'A testet egy $10\\ \\text{cm}\\times10\\ \\text{cm}$-es alapú, téglatest alakú, részben vízzel teli edénybe tesszük, és a víz teljesen ellepi. Hány cm-rel emelkedik a víz szintje?',
          points: 1,
          suffix: 'cm',
          answer: { kind: 'number', value: 1.3 },
          explain: 'A kiszorított víz $130\\ \\text{cm}^3$: $130:100=1{,}3$ cm.',
        },
        {
          id: 'e',
          prompt: 'A testet a lépcsőfok vonalában függőlegesen kettévágjuk (egy téglatestre és egy másik téglatestre). Hány $\\text{cm}^2$-rel nagyobb a két darab felszínének összege, mint az eredeti test felszíne?',
          points: 1,
          suffix: 'cm²',
          answer: { kind: 'number', value: 20 },
          explain: 'A vágási felület egy $5\\times2$-es téglalap, ez mindkét darabon megjelenik: $2\\cdot10=20$.',
        },
      ],
    },
    {
      badge: 'Szöveges feladat egyenlettel',
      topic: 4,
      intro:
        'Peti reggel 9:00-kor kerékpárral elindult az $A$ városból a 45 km-re lévő $B$ város felé, állandó **18 km/h** sebességgel. Az édesapja 9:40-kor ugyanonnan, ugyanazon az úton autóval indult utána, állandó **54 km/h** sebességgel.',
      items: [
        {
          id: 'a',
          prompt: 'Hány órakor éri utol az édesapa Petit? **Írd le a számolás menetét!**',
          points: 4,
          answer: {
            kind: 'self',
            solution:
              'Legyen $t$ az az idő (órában), amennyit Peti az utolérésig kerékpározik. Az apa 40 perccel, azaz $\\frac23$ órával kevesebbet utazik.\n\nAz utolérésig ugyanakkora utat tesznek meg: $18t = 54\\left(t-\\frac23\\right)$\n\n$18t = 54t - 36 \\Rightarrow 36t = 36 \\Rightarrow t = 1$\n\nAz apa **10:00-kor** éri utol Petit. Ellenőrzés: Peti 1 óra alatt 18 km-t, az apa 20 perc alatt $54:3=18$ km-t tesz meg. ✓\n\n(Másképp: 9:40-ig Peti 12 km-t tett meg, az apa óránként 36 km-rel gyorsabb, így $12:36=\\frac13$ óra = 20 perc alatt éri utol.)',
            rubric: [
              { text: 'Az ismeretlen jelölése, és a két megtett út felírása ($18t$ és $54(t-\\frac23)$), vagy Peti 12 km-es előnyének kiszámítása', points: 1 },
              { text: 'Az egyenlet felírása ($18t=54(t-\\frac23)$), vagy a sebességkülönbség (36 km/h) használata', points: 1 },
              { text: 'Helyes megoldás: $t=1$ óra (vagy 20 perc az apa indulásától)', points: 1 },
              { text: 'Ellenőrzés és válasz: 10:00-kor', points: 1 },
            ],
            finalHint: '10:00',
          },
        },
        { id: 'b', prompt: 'Hány km-re az $A$ várostól éri utol az édesapa Petit?', points: 1, suffix: 'km', answer: { kind: 'number', value: 18 }, explain: 'Peti 1 óra alatt $18$ km-t tesz meg.' },
        {
          id: 'c',
          prompt: 'Utolérés után mindketten változatlan sebességgel haladnak tovább $B$-be. Hány perccel előbb ér az édesapa $B$-be, mint Peti?',
          points: 1,
          suffix: 'perccel',
          answer: { kind: 'number', value: 60 },
          explain: 'Még 27 km van hátra. Az apának $27:54=0{,}5$ óra = 30 perc, Petinek $27:18=1{,}5$ óra = 90 perc: a különbség 60 perc.',
        },
        {
          id: 'd',
          prompt: 'Mekkora állandó sebességgel kellett volna Petinek 9:00-tól kerékpároznia, hogy 11:00-ra $B$-be érjen?',
          points: 1,
          suffix: 'km/h',
          answer: { kind: 'number', value: 22.5 },
          explain: '$45\\ \\text{km} : 2\\ \\text{h} = 22{,}5\\ \\text{km/h}$',
        },
      ],
    },
  ],
};
