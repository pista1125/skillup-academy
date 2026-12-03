import type { MockExam } from '../types';
import { CoordPlane, CuboidSolid, SKETCH_NOTE } from '../figures';

/** 8. osztályosok – 2. próbafelvételi. Szerkezet: BLUEPRINT.md, M8 (1–10). */

const INK = '#334155';
const ACCENT = '#7c3aed';

/** Kördiagram: a kedvenc sportágak (a „tenisz” szöge nincs ráírva, a kosárlabdáé derékszög). */
function SportPie() {
  const cx = 170;
  const cy = 150;
  const r = 120;
  const pt = (deg: number, rr: number) => [cx + rr * Math.sin((deg * Math.PI) / 180), cy - rr * Math.cos((deg * Math.PI) / 180)];
  const sectors = [
    { name: 'foci', deg: 108, label: '108°', fill: '#ddd6fe' },
    { name: 'kosárlabda', deg: 90, label: '', fill: '#c4b5fd' },
    { name: 'úszás', deg: 72, label: '72°', fill: '#ede9fe' },
    { name: 'tenisz', deg: 54, label: '', fill: '#a78bfa' },
    { name: 'egyéb', deg: 36, label: '36°', fill: '#f5f3ff' },
  ];
  let start = 0;
  return (
    <svg viewBox="0 0 340 300" className="w-full h-auto" role="img" aria-label="kördiagram a kedvenc sportágakról">
      {sectors.map((s) => {
        const a = start;
        const b = start + s.deg;
        start = b;
        const [x1, y1] = pt(a, r);
        const [x2, y2] = pt(b, r);
        const mid = (a + b) / 2;
        const [tx, ty] = pt(mid, s.deg < 50 ? 84 : 70);
        return (
          <g key={s.name}>
            <path d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`} fill={s.fill} stroke={INK} strokeWidth="1.5" />
            <text x={tx} y={ty} fontSize="12" textAnchor="middle" fill={INK} fontWeight="bold">
              {s.name}
            </text>
            {s.label && (
              <text x={tx} y={ty + 15} fontSize="12" textAnchor="middle" fill={ACCENT}>
                {s.label}
              </text>
            )}
          </g>
        );
      })}
      {/* derékszög a kosárlabda körcikkénél: negyedkörív + pont */}
      {(() => {
        const [x1, y1] = pt(108, 20);
        const [x2, y2] = pt(198, 20);
        const [dx, dy] = pt(153, 9);
        return (
          <g>
            <path d={`M ${x1} ${y1} A 20 20 0 0 1 ${x2} ${y2}`} fill="none" stroke={ACCENT} strokeWidth="1.6" />
            <circle cx={dx} cy={dy} r="2.2" fill={ACCENT} />
          </g>
        );
      })()}
    </svg>
  );
}

/** Szögfelező és magasság: AB alap, BAC∠ = 64°, ABC∠ = 72°; CD szögfelező, CT magasság. (Arányos vázlat.) */
function BisectorFigure() {
  return (
    <svg viewBox="0 0 330 350" className="w-full h-auto" role="img" aria-label="ABC háromszög a CD szögfelezővel és a CT magassággal">
      <polygon points="50,320 280,320 188,37" fill="rgba(167,139,250,0.15)" stroke={INK} strokeWidth="2" />
      <line x1="188" y1="37" x2="168" y2="320" stroke={ACCENT} strokeWidth="2" />
      <line x1="188" y1="37" x2="188" y2="320" stroke={INK} strokeWidth="1.6" strokeDasharray="6 4" />
      {/* a szögfelező két egyenlő szöge */}
      <path d="M 173.1 67.6 A 34 34 0 0 0 185.6 70.9" fill="none" stroke={ACCENT} strokeWidth="1.6" />
      <path d="M 185.6 70.9 A 34 34 0 0 0 198.5 69.3" fill="none" stroke={ACCENT} strokeWidth="1.6" />
      {/* egyenlőségjelölés: egy-egy kis vonás a két félszög ívén */}
      <line x1="180.5" y1="65" x2="177.9" y2="74.7" stroke={ACCENT} strokeWidth="1.6" />
      <line x1="191.5" y1="65.8" x2="192.7" y2="75.7" stroke={ACCENT} strokeWidth="1.6" />
      {/* derékszög T-nél: negyedkörív + pont */}
      <path d="M 202 320 A 14 14 0 0 0 188 306" fill="none" stroke={INK} strokeWidth="1.4" />
      <circle cx="193" cy="315" r="2" fill={INK} />
      <path d="M 86 320 A 36 36 0 0 0 65.8 287.6" fill="none" stroke={ACCENT} strokeWidth="1.6" />
      <text x="100" y="304" fontSize="13" fill={ACCENT} fontWeight="bold">
        64°
      </text>
      <path d="M 244 320 A 36 36 0 0 1 268.9 285.8" fill="none" stroke={ACCENT} strokeWidth="1.6" />
      <text x="226" y="304" fontSize="13" textAnchor="middle" fill={ACCENT} fontWeight="bold">
        72°
      </text>
      <text x="36" y="336" fontSize="15" fontWeight="bold" fill={INK}>A</text>
      <text x="286" y="336" fontSize="15" fontWeight="bold" fill={INK}>B</text>
      <text x="188" y="28" fontSize="15" textAnchor="middle" fontWeight="bold" fill={INK}>C</text>
      <text x="160" y="340" fontSize="15" fontWeight="bold" fill={INK}>D</text>
      <text x="190" y="340" fontSize="15" fontWeight="bold" fill={INK}>T</text>
    </svg>
  );
}

const BLB = ['Biztos', 'Lehetséges, de nem biztos', 'Lehetetlen'];

export const m8_02: MockExam = {
  id: 'm8-02',
  examType: '9-osztaly',
  index: 2,
  tasks: [
    {
      badge: 'Számolás',
      topic: 3,
      intro: 'Határozd meg az $A$, $B$, $C$, $D$ és $E$ értékét! Közönséges törtet és tizedestörtet is használhatsz.',
      items: [
        { id: 'a', prompt: '$A = \\dfrac{5}{8} - \\dfrac{1}{6}$', prefix: 'A =', points: 1, answer: { kind: 'number', value: 11 / 24 }, explain: '$\\frac{15}{24}-\\frac{4}{24}=\\frac{11}{24}$' },
        { id: 'b', prompt: '$B$ = a 84 és a 126 legnagyobb közös osztója', prefix: 'B =', points: 1, answer: { kind: 'number', value: 42 }, explain: '$84=2^2\\cdot3\\cdot7$, $126=2\\cdot3^2\\cdot7$, így $B=2\\cdot3\\cdot7=42$.' },
        { id: 'c', prompt: '$C$ = az 5; 9; 12; 6; 8 számok átlaga', prefix: 'C =', points: 1, answer: { kind: 'number', value: 8 }, explain: '$\\frac{5+9+12+6+8}{5}=\\frac{40}{5}=8$' },
        { id: 'd', prompt: '$D = (-3)^2 - 2^4$', prefix: 'D =', points: 1, answer: { kind: 'number', value: -7 }, explain: '$9-16=-7$' },
        { id: 'e', prompt: '$E = 1{,}5 \\cdot 0{,}4 + 0{,}8$', prefix: 'E =', points: 1, answer: { kind: 'number', value: 1.4 }, explain: 'Előbb a szorzás: $0{,}6+0{,}8=1{,}4$.' },
      ],
    },
    {
      badge: 'Mértékegységek',
      topic: 10,
      intro: 'Tedd igazzá az alábbi egyenlőségeket a hiányzó mérőszámok beírásával!',
      items: [
        { id: 'a', prompt: '$3{,}6\\ \\text{l} + 450\\ \\text{ml} = \\ldots\\ \\text{cl}$', points: 1, suffix: 'cl', answer: { kind: 'number', value: 405 }, explain: '$3600+450=4050\\ \\text{ml}=405\\ \\text{cl}$' },
        { id: 'b', prompt: '2 nap $-$ 15 óra $= \\ldots$ óra', points: 1, suffix: 'óra', answer: { kind: 'number', value: 33 }, explain: '$48-15=33$' },
        { id: 'c', prompt: '$0{,}75\\ \\text{m}^2 + 1500\\ \\text{cm}^2 = \\ldots\\ \\text{dm}^2$', points: 1, suffix: 'dm²', answer: { kind: 'number', value: 90 }, explain: '$75\\ \\text{dm}^2+15\\ \\text{dm}^2=90\\ \\text{dm}^2$' },
        { id: 'd', prompt: '$2{,}4\\ \\text{t} - 650\\ \\text{kg} = \\ldots\\ \\text{kg}$', points: 1, suffix: 'kg', answer: { kind: 'number', value: 1750 }, explain: '$2400-650=1750$' },
      ],
    },
    {
      badge: 'Ülésrend',
      topic: 1,
      intro:
        'Anna (A), Bálint (B), Csilla (C) és Dénes (D) moziba mennek. Jegyük egy sorban **négy egymás melletti székre** szól. Egy ülésrendet a kezdőbetűkkel írunk le balról jobbra, például: **DABC**.',
      items: [
        { id: 'a', prompt: 'Hányféle sorrendben ülhetnek le, ha nincs semmilyen feltétel?', points: 1, suffix: 'féle', answer: { kind: 'number', value: 24 }, explain: '$4\\cdot3\\cdot2\\cdot1=24$' },
        {
          id: 'b',
          prompt:
            'Anna és Bálint **egymás mellett** szeretne ülni, Csilla pedig **nem ülhet a sor egyik szélén sem**. Sorold fel az összes ilyen ülésrendet (kezdőbetűkkel, vesszővel elválasztva)! (Hibás ülésrendért pontlevonás jár.)',
          points: 4,
          answer: { kind: 'set', values: ['ABCD', 'BACD', 'DCAB', 'DCBA'] },
          explain:
            'Csilla a 2. vagy a 3. széken ül. Ha a 2.-on, Anna és Bálint csak a 3–4. széken lehet: DCAB, DCBA. Ha a 3.-on, akkor az 1–2. széken: ABCD, BACD.',
        },
      ],
    },
    {
      badge: 'Kördiagram',
      topic: 11,
      intro:
        'Egy iskola 8. évfolyamának **40 tanulóját** megkérdezték, melyik a kedvenc sportága. Mindenki egy sportágat választott. A válaszokat a kördiagram mutatja; a körcikkek középponti szögeinek egy részét ráírtuk.',
      figure: <SportPie />,
      items: [
        { id: 'a', prompt: 'Hány tanuló választotta a kosárlabdát?', points: 1, suffix: 'tanuló', answer: { kind: 'number', value: 10 }, explain: 'Derékszög: a kör negyede, $40:4=10$.' },
        { id: 'b', prompt: 'Hány tanuló választotta a focit?', points: 1, suffix: 'tanuló', answer: { kind: 'number', value: 12 }, explain: 'Egy tanuló $360°:40=9°$; $108°:9°=12$.' },
        { id: 'c', prompt: 'Hány fokos a „tenisz” körcikk középponti szöge?', points: 1, suffix: '°', answer: { kind: 'number', value: 54 }, explain: '$360°-108°-90°-72°-36°=54°$' },
        { id: 'd', prompt: 'A megkérdezett tanulók hány százaléka választotta az úszást?', points: 1, suffix: '%', answer: { kind: 'number', value: 20 }, explain: '$\\frac{72°}{360°}=0{,}2=20\\%$' },
        {
          id: 'e',
          prompt: 'Később még **5 tanulót** megkérdeztek, és mind az 5-en a focit választották. Hány fokos lenne az új kördiagramon a „foci” körcikk középponti szöge?',
          points: 1,
          suffix: '°',
          answer: { kind: 'number', value: 136 },
          explain: '45 tanulóból 17 választotta a focit: $\\frac{17}{45}\\cdot360°=17\\cdot8°=136°$.',
        },
      ],
    },
    {
      badge: 'Koordináta-rendszer',
      topic: 6,
      intro: 'Az ábrán látható koordináta-rendszerben megadtuk az $A(-2;\\ 1)$, a $B(1;\\ -3)$ és a $C(4;\\ 1)$ pontot. A pontokat a válaszokban így add meg: (x; y).',
      figure: (
        <CoordPlane
          xMin={-4}
          xMax={6}
          yMin={-4}
          yMax={6}
          points={[
            { name: 'A', x: -2, y: 1, dx: -16, dy: -6 },
            { name: 'B', x: 1, y: -3, dx: 6, dy: 14 },
            { name: 'C', x: 4, y: 1, dx: 6, dy: -6 },
          ]}
        />
      ),
      items: [
        { id: 'a', prompt: 'Add meg a $D$ pont koordinátáit úgy, hogy az $ABCD$ négyszög **rombusz** legyen!', points: 1, answer: { kind: 'point', x: 1, y: 5 }, explain: 'A rombusz paralelogramma: $D = A + C - B = (-2+4-1;\\ 1+1+3) = (1;\\ 5)$.' },
        { id: 'b', prompt: 'Hány területegység az $ABCD$ rombusz területe? (Egy rácsnégyzet területe 1 területegység.)', points: 1, suffix: 'területegység', answer: { kind: 'number', value: 24 }, explain: 'Az átlók $AC=6$ és $BD=8$ egység: $\\frac{6\\cdot8}{2}=24$.' },
        { id: 'c', prompt: 'Hány egység a rombusz kerülete? (Egy rácsnégyzet oldala 1 egység.)', points: 1, suffix: 'egység', answer: { kind: 'number', value: 20 }, explain: 'Az $AB$ oldal egy $3\\times4$-es derékszögű háromszög átfogója: $\\sqrt{9+16}=5$; a kerület $4\\cdot5=20$.' },
        { id: 'd', prompt: 'Add meg a $C$ pont $B$ pontra vonatkozó tükörképének koordinátáit!', points: 1, answer: { kind: 'point', x: -2, y: -7 }, explain: '$B$ a $CC\'$ szakasz felezőpontja: $C\' = 2B - C = (2-4;\\ -6-1) = (-2;\\ -7)$.' },
        {
          id: 'e',
          prompt: 'A rombuszt eltoljuk úgy, hogy a $B$ csúcs képe az origó legyen. Add meg a $D$ csúcs képének koordinátáit!',
          points: 1,
          answer: { kind: 'point', x: 0, y: 8 },
          explain: 'Az eltolás vektora $(-1;\\ 3)$, így $D(1;\\ 5)$ képe $(0;\\ 8)$.',
        },
      ],
    },
    {
      badge: 'Ár-összehasonlítás',
      topic: 5,
      intro:
        'Lili 12 füzetet szeretne venni. A **Pötty** papírboltban egy füzet 320 Ft, és akció van: *„4-et vihetsz, 3-at fizetsz”* (minden negyedik füzet ingyenes). A **Csiga** papírboltban egy füzet 300 Ft, és ha valaki legalább 10 füzetet vesz, a teljes összegből **10% kedvezményt** kap.',
      items: [
        { id: 'a', prompt: 'Mennyit fizetne Lili a 12 füzetért a Pöttyben?', points: 1, suffix: 'Ft', answer: { kind: 'number', value: 2880 }, explain: '12 füzetből 9-et kell kifizetni: $9\\cdot320=2880$.' },
        { id: 'b', prompt: 'Mennyit fizetne Lili a 12 füzetért a Csigában?', points: 1, suffix: 'Ft', answer: { kind: 'number', value: 3240 }, explain: '$12\\cdot300=3600$, ennek 90%-a $3240$.' },
        {
          id: 'c',
          prompt: 'Hány százalékkal drágább a 12 füzet a Csigában, mint a Pöttyben? **Írd le a számolás menetét!**',
          points: 3,
          answer: {
            kind: 'self',
            solution:
              'A különbség $3240-2880=360$ Ft.\n\nEzt a **Pötty** árához kell viszonyítani: $\\frac{360}{2880}=0{,}125$.\n\nA Csigában **12,5%-kal** drágább. (Másképp: $\\frac{3240}{2880}=1{,}125$, vagyis az ár 112,5%-a.)',
            rubric: [
              { text: 'A különbség kiszámítása: 360 Ft (vagy a $3240:2880$ hányados felírása)', points: 1 },
              { text: 'A különbséget a **Pötty** árához (2880 Ft) viszonyítja', points: 1 },
              { text: 'Helyes válasz: 12,5%', points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Szögszámítás',
      topic: 9,
      intro: `Az ábrán vázolt $ABC$ háromszögben a $BAC$ szög $64°$-os, az $ABC$ szög $72°$-os. A $C$ csúcsnál lévő szög szögfelezője az $AB$ oldalt a $D$ pontban metszi, a $C$ csúcsból induló magasság talppontja $T$. ${SKETCH_NOTE}`,
      figure: <BisectorFigure />,
      items: [
        { id: 'a', prompt: 'Hány fokos az $ACB$ szög?', points: 1, suffix: '°', answer: { kind: 'number', value: 44 }, explain: '$180°-64°-72°=44°$' },
        { id: 'b', prompt: 'Hány fokos az $ACD$ szög?', points: 1, suffix: '°', answer: { kind: 'number', value: 22 }, explain: 'A szögfelező felezi: $44°:2=22°$.' },
        { id: 'c', prompt: 'Hány fokos az $ADC$ szög?', points: 1, suffix: '°', answer: { kind: 'number', value: 94 }, explain: 'Az $ADC$ háromszögben: $180°-64°-22°=94°$.' },
        { id: 'd', prompt: 'Hány fokos a $DCT$ szög?', points: 1, suffix: '°', answer: { kind: 'number', value: 4 }, explain: 'Az $ATC$ derékszögű háromszögben $ACT\\angle=90°-64°=26°$, így $DCT\\angle=26°-22°=4°$.' },
      ],
    },
    {
      badge: 'Biztos – lehetséges – lehetetlen',
      topic: 11,
      intro:
        'Egy dobozban **3 piros, 4 kék és 5 zöld** golyó van. Bekötött szemmel kihúzunk **6 golyót**. Döntsd el az alábbi állításokról, hogy biztosan teljesülnek, lehetségesek (de nem biztosak), vagy lehetetlenek!',
      items: [
        { id: 'a', prompt: 'A kihúzott golyók között van zöld.', points: 1, answer: { kind: 'choice', options: BLB, correct: 1 }, explain: 'Lehet zöld köztük, de a 3 piros és a 4 kék közül is kihúzhatunk 6-ot, ekkor nincs zöld.' },
        { id: 'b', prompt: 'A kihúzott golyók között van két azonos színű.', points: 1, answer: { kind: 'choice', options: BLB, correct: 0 }, explain: '6 golyó és csak 3 szín: legalább két golyó biztosan egyszínű.' },
        { id: 'c', prompt: 'A kihúzott golyók között nincs se piros, se kék.', points: 1, answer: { kind: 'choice', options: BLB, correct: 2 }, explain: 'Akkor mind a 6 zöld lenne, de csak 5 zöld golyó van.' },
        { id: 'd', prompt: 'A kihúzott golyók közül legalább 3 nem piros.', points: 1, answer: { kind: 'choice', options: BLB, correct: 0 }, explain: 'Legfeljebb 3 piros lehet a 6 között, így legalább 3 nem piros.' },
      ],
    },
    {
      badge: 'Térgeometria',
      topic: 10,
      intro: `Hat egybevágó, **2 cm élű** kockából lépcsőt ragasztottunk össze az ábra szerint: alul 3, középen 2, felül 1 kocka van, egy sorban. (A ragasztási felületek teljes lapok.) ${SKETCH_NOTE}`,
      figure: (
        <CuboidSolid
          unit={44}
          width={360}
          boxes={[
            { x: 0, y: 0, z: 0, dx: 1, dy: 1, dz: 1 },
            { x: 1, y: 0, z: 0, dx: 1, dy: 1, dz: 1 },
            { x: 2, y: 0, z: 0, dx: 1, dy: 1, dz: 1 },
            { x: 0, y: 0, z: 1, dx: 1, dy: 1, dz: 1 },
            { x: 1, y: 0, z: 1, dx: 1, dy: 1, dz: 1 },
            { x: 0, y: 0, z: 2, dx: 1, dy: 1, dz: 1 },
          ]}
          labels={[{ from: [2, 0, 0], to: [3, 0, 0], text: '2 cm', off: [0, 16] }]}
        />
      ),
      items: [
        { id: 'a', prompt: 'Hány $\\text{cm}^3$ egy kocka térfogata?', points: 1, suffix: 'cm³', answer: { kind: 'number', value: 8 }, explain: '$2\\cdot2\\cdot2=8$' },
        { id: 'b', prompt: 'Hány $\\text{cm}^3$ a lépcső térfogata?', points: 1, suffix: 'cm³', answer: { kind: 'number', value: 48 }, explain: '$6\\cdot8=48$' },
        {
          id: 'c',
          prompt: 'Hány $\\text{cm}^2$ a lépcső felszíne?',
          points: 2,
          suffix: 'cm²',
          answer: { kind: 'number', value: 96 },
          explain: 'Elölről és hátulról 6–6, felülről és alulról 3–3, balról és jobbról 3–3 négyzet látszik: 24 kockalap, egyenként $4\\ \\text{cm}^2$: $24\\cdot4=96$.',
        },
        { id: 'd', prompt: 'Legalább hány ugyanilyen kockát kell még hozzáragasztani, hogy egy téglatestet kapjunk?', points: 1, suffix: 'darabot', answer: { kind: 'number', value: 3 }, explain: 'A lépcső kiegészíthető egy $3\\times3\\times1$-es (kockákban mért) téglatestté: $9-6=3$.' },
        {
          id: 'e',
          prompt: 'A kész lépcső teljes felületét befestjük, majd szétszedjük a kockákat. Hány kockának lesz **pontosan 4** befestett lapja?',
          points: 1,
          suffix: 'kockának',
          answer: { kind: 'number', value: 2 },
          explain: 'Az elülső és a hátsó lap mindegyik kockán festett. A bal alsó kockának még a bal és az alsó, a középső sor jobb oldali kockájának a felső és a jobb lapja festett; a többieknek 3 vagy 5 lapja festett. Tehát 2 kocka.',
        },
      ],
    },
    {
      badge: 'Szöveges feladat egyenlettel',
      topic: 4,
      intro:
        'Zsófi a nyári szünetben elolvasott egy könyvet. Az első héten a könyv **negyedét** olvasta el. A második héten a megmaradt rész **$\\dfrac{2}{5}$ részét és még 12 oldalt** olvasott el. A harmadik héten befejezte a könyvet: ekkor **60 oldalt** olvasott.',
      items: [
        {
          id: 'a',
          prompt: 'Hány oldalas a könyv? **Írd le a számolás menetét!**',
          points: 4,
          answer: {
            kind: 'self',
            solution:
              'Legyen a könyv $x$ oldalas. Az első hét után $\\frac{3}{4}x$ oldal maradt.\n\nA második héten $\\frac{2}{5}\\cdot\\frac{3}{4}x+12=\\frac{3}{10}x+12$ oldalt olvasott.\n\n$\\frac{3}{4}x-\\left(\\frac{3}{10}x+12\\right)=60$\n\n$\\frac{9}{20}x=72 \\Rightarrow x=160$\n\nA könyv **160 oldalas**. Ellenőrzés: 1. hét 40 oldal, maradt 120; 2. hét $48+12=60$ oldal, maradt 60. ✓\n\n(Visszafelé számolással is megoldható: a második hét után 60 oldal maradt, ehhez 12-t hozzáadva 72 a maradék $\\frac35$ része, így a maradék 120, a könyv 160 oldal.)',
            rubric: [
              { text: 'Az első hét utáni maradék felírása ($\\frac{3}{4}x$, vagy visszafelé számolva 120)', points: 1 },
              { text: 'A második heti rész helyes felírása ($\\frac{3}{10}x+12$) és az egyenlet felírása', points: 1 },
              { text: 'Az egyenlet helyes megoldása: $x=160$', points: 1 },
              { text: 'Ellenőrzés a szöveg alapján és válasz', points: 1 },
            ],
            finalHint: '160',
          },
        },
        { id: 'b', prompt: 'Hány oldalt olvasott el Zsófi a második héten?', points: 1, suffix: 'oldalt', answer: { kind: 'number', value: 60 }, explain: '$\\frac{2}{5}\\cdot120+12=48+12=60$' },
        { id: 'c', prompt: 'A könyv hány százalékát olvasta el az első két héten?', points: 1, suffix: '%', answer: { kind: 'number', value: 62.5 }, explain: '$\\frac{40+60}{160}=0{,}625=62{,}5\\%$' },
        {
          id: 'd',
          prompt: 'A harmadik hét első 4 napján Zsófi naponta 9 oldalt olvasott, a hét többi 3 napján pedig naponta ugyanannyit. Hány oldalt olvasott ezeken a napokon naponta?',
          points: 1,
          suffix: 'oldalt',
          answer: { kind: 'number', value: 8 },
          explain: '$(60-4\\cdot9):3=24:3=8$',
        },
      ],
    },
  ],
};
