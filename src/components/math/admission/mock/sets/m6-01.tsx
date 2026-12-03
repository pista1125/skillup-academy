import type { MockExam } from '../types';
import { CuboidSolid, SKETCH_NOTE } from '../figures';

/** 6. osztályosok – 1. próbafelvételi. Szerkezet: BLUEPRINT.md, M6 (1–10). */

const BLP = ['Biztos', 'Lehetséges', 'Lehetetlen'];

function CardboardFigure() {
  // 12 cm × 8 cm-es lap; jobb felső sarkából 5 × 3-as, az alsó oldal közepéből 2 cm széles, 4 cm mély kivágás.
  const u = 25;
  const ox = 50;
  const oy = 30;
  const P = (x: number, y: number) => `${ox + x * u},${oy + y * u}`;
  const shape = [
    [0, 0],
    [7, 0],
    [7, 3],
    [12, 3],
    [12, 8],
    [7, 8],
    [7, 4],
    [5, 4],
    [5, 8],
    [0, 8],
  ];
  const X = (x: number) => ox + x * u;
  const Y = (y: number) => oy + y * u;
  return (
    <svg viewBox="0 0 400 280" className="w-full h-auto" role="img" aria-label="kivágásokkal megmaradt kartonlap">
      {/* a kivágott részek helye szaggatottan */}
      <polyline points={`${P(7, 0)} ${P(12, 0)} ${P(12, 3)}`} fill="none" stroke="#94a3b8" strokeDasharray="5 4" />
      <line x1={X(5)} y1={Y(8)} x2={X(7)} y2={Y(8)} stroke="#94a3b8" strokeDasharray="5 4" />
      <polygon points={shape.map(([x, y]) => P(x, y)).join(' ')} fill="rgba(167,139,250,0.25)" stroke="#334155" strokeWidth="2" />
      <g fontSize="13" fill="#334155" fontWeight="bold" textAnchor="middle">
        <text x={X(9.5)} y={Y(0) - 8}>5 cm</text>
        <text x={X(12) + 26} y={Y(1.5) + 4}>3 cm</text>
        <text x={X(6)} y={Y(4) - 8}>2 cm</text>
        <text x={X(7) + 24} y={Y(6) + 4}>4 cm</text>
        <text x={X(0) - 26} y={Y(4) + 4}>8 cm</text>
        <text x={X(6)} y={Y(8) + 28}>12 cm</text>
      </g>
      <line x1={X(0)} y1={Y(8) + 12} x2={X(12)} y2={Y(8) + 12} stroke="#334155" />
      <line x1={X(0)} y1={Y(8) + 6} x2={X(0)} y2={Y(8) + 18} stroke="#334155" />
      <line x1={X(12)} y1={Y(8) + 6} x2={X(12)} y2={Y(8) + 18} stroke="#334155" />
    </svg>
  );
}

function TriangleStrip() {
  // 4 háromszögből álló szalag 9 gyufaszálból.
  const s = 80;
  const h = 69;
  const ox = 40;
  const by = 110;
  const ty = by - h;
  const b = (i: number) => [ox + i * s, by];
  const t = (i: number) => [ox + s / 2 + i * s, ty];
  const sticks = [
    [b(0), b(1)],
    [b(1), b(2)],
    [t(0), t(1)],
    [t(1), t(2)],
    [b(0), t(0)],
    [t(0), b(1)],
    [b(1), t(1)],
    [t(1), b(2)],
    [b(2), t(2)],
  ];
  return (
    <svg viewBox="0 0 320 140" className="w-full h-auto" role="img" aria-label="négy háromszögből álló szalag gyufaszálakból">
      {sticks.map(([p, q], i) => {
        const dx = q[0] - p[0];
        const dy = q[1] - p[1];
        const k = 6 / Math.hypot(dx, dy);
        return (
          <g key={i}>
            <line x1={p[0] + dx * k} y1={p[1] + dy * k} x2={q[0] - dx * k} y2={q[1] - dy * k} stroke="#d97706" strokeWidth="5" strokeLinecap="round" />
            <circle cx={q[0] - dx * k} cy={q[1] - dy * k} r="4" fill="#b91c1c" />
          </g>
        );
      })}
    </svg>
  );
}

const cubes = Array.from({ length: 4 }, (_, x) =>
  Array.from({ length: 3 }, (_, y) => Array.from({ length: 2 }, (_, z) => ({ x, y, z, dx: 1, dy: 1, dz: 1 }))),
).flat(2);

export const m6_01: MockExam = {
  id: 'm6-01',
  examType: '6-osztaly',
  index: 1,
  tasks: [
    {
      badge: 'Műveletek',
      topic: 2,
      intro: 'Végezd el a kijelölt műveleteket! Közönséges törtet és tizedestörtet is használhatsz.',
      items: [
        { id: 'a', prompt: '$36 - 4 \\cdot (9 - 2) =$', points: 1, answer: { kind: 'number', value: 8 }, explain: 'Előbb a zárójel, aztán a szorzás: $36-4\\cdot7=36-28=8$.' },
        { id: 'b', prompt: '$(-7) + 12 - (-5) =$', points: 1, answer: { kind: 'number', value: 10 }, explain: '$-7+12=5$, és negatív szám kivonása hozzáadás: $5+5=10$.' },
        { id: 'c', prompt: '$\\dfrac{2}{3} + \\dfrac{5}{6} =$', points: 1, answer: { kind: 'number', value: 1.5 }, explain: '$\\frac{4}{6}+\\frac{5}{6}=\\frac{9}{6}=\\frac{3}{2}=1\\frac{1}{2}$' },
        { id: 'd', prompt: '$4{,}2 - 1{,}35 =$', points: 1, answer: { kind: 'number', value: 2.85 }, explain: '$4{,}20-1{,}35=2{,}85$' },
        { id: 'e', prompt: '$\\dfrac{3}{4} \\cdot 8 - 1{,}5 =$', points: 1, answer: { kind: 'number', value: 4.5 }, explain: '$\\frac{3}{4}\\cdot8=6$, és $6-1{,}5=4{,}5$.' },
      ],
    },
    {
      badge: 'Táblázat',
      topic: 11,
      intro:
        'Réka egy januári héten minden reggel 7 órakor leolvasta a kerti hőmérőt. A mért értékeket a táblázat mutatja.\n\n| Nap | hétfő | kedd | szerda | csütörtök | péntek | szombat | vasárnap |\n|---|---|---|---|---|---|---|---|\n| Hőmérséklet (°C) | $-2$ | $1$ | $3$ | $6$ | $2$ | $-1$ | $-2$ |',
      items: [
        { id: 'a', prompt: 'Hány fokkal volt melegebb a hét legmelegebb reggelén, mint a leghidegebben?', points: 1, suffix: '°C', answer: { kind: 'number', value: 8 }, explain: '$6-(-2)=8$' },
        { id: 'b', prompt: 'Hány reggelen volt fagypont alatt a hőmérséklet?', points: 1, suffix: 'reggelen', answer: { kind: 'number', value: 3 }, explain: 'Hétfőn ($-2$), szombaton ($-1$) és vasárnap ($-2$).' },
        {
          id: 'c',
          prompt: 'Két egymást követő reggel között hány fokos volt a legnagyobb hőmérséklet-változás (akár emelkedés, akár csökkenés)?',
          points: 1,
          suffix: '°C',
          answer: { kind: 'number', value: [4, -4] },
          explain: 'A változások: $+3$, $+2$, $+3$, $-4$, $-3$, $-1$; a legnagyobb a csütörtök–péntek közötti 4 fokos csökkenés.',
        },
        { id: 'd', prompt: 'Mennyi volt a hét reggeli hőmérsékleteinek átlaga?', points: 1, suffix: '°C', answer: { kind: 'number', value: 1 }, explain: '$\\frac{-2+1+3+6+2-1-2}{7}=\\frac{7}{7}=1$' },
        {
          id: 'e',
          prompt: 'Réka a következő hétfőn is leolvasta a hőmérőt. A **nyolc** reggel átlaga így $0{,}5$ °C lett. Hány fokot mért Réka a következő hétfőn?',
          points: 1,
          suffix: '°C',
          answer: { kind: 'number', value: -3 },
          explain: 'A nyolc érték összege $8\\cdot0{,}5=4$, az első hété 7, így a nyolcadik $4-7=-3$.',
        },
      ],
    },
    {
      badge: 'Mértékegységek',
      topic: 10,
      intro: 'Pótold a hiányzó mérőszámokat!',
      items: [
        { id: 'a', prompt: '$3\\ \\text{kg}\\ 40\\ \\text{dkg} = \\ldots\\ \\text{dkg}$', points: 1, suffix: 'dkg', answer: { kind: 'number', value: 340 }, explain: '$3\\ \\text{kg}=300\\ \\text{dkg}$, $300+40=340$.' },
        { id: 'b', prompt: '$2{,}5\\ \\text{m} + 35\\ \\text{cm} = \\ldots\\ \\text{cm}$', points: 1, suffix: 'cm', answer: { kind: 'number', value: 285 }, explain: '$250+35=285$' },
        { id: 'c', prompt: '$\\dfrac{3}{4}$ óra $+\\ 25$ perc $= \\ldots$ perc', points: 1, suffix: 'perc', answer: { kind: 'number', value: 70 }, explain: 'Háromnegyed óra 45 perc, $45+25=70$.' },
        { id: 'd', prompt: '$2\\ \\text{l} - 6\\ \\text{dl} = \\ldots\\ \\text{cl}$', points: 1, suffix: 'cl', answer: { kind: 'number', value: 140 }, explain: '$20\\ \\text{dl}-6\\ \\text{dl}=14\\ \\text{dl}=140\\ \\text{cl}$' },
        { id: 'e', prompt: '$2\\ \\text{m}^2 - 75\\ \\text{dm}^2 = \\ldots\\ \\text{dm}^2$', points: 1, suffix: 'dm²', answer: { kind: 'number', value: 125 }, explain: '$2\\ \\text{m}^2=200\\ \\text{dm}^2$, $200-75=125$.' },
      ],
    },
    {
      badge: 'Biztos – lehetséges – lehetetlen',
      topic: 1,
      intro:
        'Egy piros és egy kék szabályos dobókockával egyszerre dobunk. (A dobókocka lapjain 1-től 6-ig állnak a számok.) Döntsd el minden állításról, hogy **biztos**, **lehetséges, de nem biztos**, vagy **lehetetlen**!',
      items: [
        { id: 'a', prompt: 'A két dobott szám összege 12.', points: 1, answer: { kind: 'choice', options: BLP, correct: 1 }, explain: 'Két hatossal lehetséges, de nem biztos.' },
        { id: 'b', prompt: 'A két dobott szám összege legalább 2.', points: 1, answer: { kind: 'choice', options: BLP, correct: 0 }, explain: 'A legkisebb összeg $1+1=2$, ezért biztos.' },
        { id: 'c', prompt: 'A két dobott szám szorzata 7.', points: 1, answer: { kind: 'choice', options: BLP, correct: 2 }, explain: 'A 7 csak $1\\cdot7$ alakban áll elő, de 7-es nincs a kockán: lehetetlen.' },
        { id: 'd', prompt: 'Ha a két szám összege 11, akkor a szorzatuk 30.', points: 1, answer: { kind: 'choice', options: BLP, correct: 0 }, explain: 'A 11-es összeg csak $5+6$ lehet, és $5\\cdot6=30$: biztos.' },
        { id: 'e', prompt: 'Ha a két szám szorzata 12, akkor az összegük 7.', points: 1, answer: { kind: 'choice', options: BLP, correct: 1 }, explain: 'A 12-es szorzat lehet $3\\cdot4$ (összeg 7) vagy $2\\cdot6$ (összeg 8): lehetséges, de nem biztos.' },
      ],
    },
    {
      badge: 'Számjegyes feltételek',
      topic: 3,
      intro:
        'Az **5310** olyan négyjegyű szám, amelynek a számjegyösszege **9**, és az első (ezresek helyén álló) számjegye **nagyobb** bármelyik másik számjegyénél.',
      items: [
        {
          id: 'a',
          prompt: 'Melyik a **legkisebb** ilyen tulajdonságú négyjegyű szám?',
          points: 1,
          answer: { kind: 'number', value: 3222 },
          explain: 'Ha az első jegy 2 lenne, a többi legfeljebb 1-es lehetne, összegük legfeljebb 3 – kevés. Első jegynek 3-mal a többi legfeljebb 2, összegük 6: csak 2, 2, 2. Így 3222.',
        },
        {
          id: 'b',
          prompt: 'Sorold fel az összes ilyen tulajdonságú számot, amely **4-essel kezdődik**, és a **tízesek helyén 2-es** áll! (Hibás számért pontlevonás jár.)',
          points: 4,
          answer: { kind: 'set', values: [4023, 4122, 4221, 4320] },
          explain: 'A százas és az egyes jegy összege $9-4-2=3$, és egyik sem lehet 4-nél nagyobb: 4023, 4122, 4221, 4320.',
        },
      ],
    },
    {
      badge: 'Terület, kerület',
      topic: 10,
      intro: `Egy $12\\ \\text{cm} \\times 8\\ \\text{cm}$-es téglalap alakú kartonlap jobb felső sarkából kivágtunk egy $5\\ \\text{cm} \\times 3\\ \\text{cm}$-es téglalapot. ${SKETCH_NOTE}`,
      figure: <CardboardFigure />,
      items: [
        { id: 'a', prompt: 'Hány $\\text{cm}^2$ a lap területe a sarok kivágása után?', points: 1, suffix: 'cm²', answer: { kind: 'number', value: 81 }, explain: '$12\\cdot8-5\\cdot3=96-15=81$' },
        { id: 'b', prompt: 'Hány cm a lap kerülete a sarok kivágása után?', points: 1, suffix: 'cm', answer: { kind: 'number', value: 40 }, explain: 'A sarokkivágás „lépcsője” ugyanolyan hosszú, mint a levágott két oldaldarab, így a kerület marad $2\\cdot(12+8)=40$.' },
        {
          id: 'c',
          prompt: 'Ezután a lap alsó oldalának közepéből kivágtunk egy 2 cm széles és 4 cm mély téglalapot (lásd az ábrát). Hány $\\text{cm}^2$ lett a lap területe?',
          points: 1,
          suffix: 'cm²',
          answer: { kind: 'number', value: 73 },
          explain: '$81-2\\cdot4=73$',
        },
        { id: 'd', prompt: 'Hány cm lett a lap kerülete a második kivágás után?', points: 1, suffix: 'cm', answer: { kind: 'number', value: 48 }, explain: 'A 2 cm-es alsó darab helyett $4+2+4$ cm-es út van: $40-2+10=48$.' },
        {
          id: 'e',
          prompt: 'Hány cm mélyre kellett volna vágni a második kivágást (ugyanilyen szélességgel), hogy a lap kerülete 46 cm legyen?',
          points: 1,
          suffix: 'cm',
          answer: { kind: 'number', value: 3 },
          explain: 'A kivágás mélysége kétszer számít bele a kerületbe (a kivágás két oldala), minden 1 cm-rel kisebb mélység 2 cm-rel kisebb kerületet ad: $(48-46):2=1$, tehát $4-1=3$ cm mélyre.',
        },
      ],
    },
    {
      badge: 'Törtrészes szöveges feladat',
      topic: 4,
      intro:
        'Lili egy regényt három nap alatt olvasott el. Az első napon a könyv oldalainak $\\dfrac{1}{3}$ részét és még 8 oldalt olvasott el. A második napon a megmaradt oldalak felét olvasta el. A harmadik napon a hátralévő **46 oldallal** végzett.',
      items: [
        {
          id: 'a',
          prompt: 'Hány oldalas a regény? **Írd le a számolás menetét!**',
          points: 3,
          answer: {
            kind: 'self',
            solution:
              'Visszafelé számolunk. A harmadik napon 46 oldal maradt, ez az első nap utáni maradék fele, tehát az első nap után $2\\cdot46=92$ oldal maradt.\n\nAz első napon a könyv $\\frac{1}{3}$ részét és még 8 oldalt olvasta el, így a 92 oldal a könyv $\\frac{2}{3}$ része, csökkentve 8-cal: a könyv $\\frac{2}{3}$ része $92+8=100$ oldal.\n\nA könyv $\\frac{1}{3}$ része 50 oldal, az egész **150 oldal**.\n\nEllenőrzés: 1. nap $50+8=58$, maradt 92; 2. nap 46, maradt 46. ✓',
            rubric: [
              { text: 'Az első nap utáni maradék: $2\\cdot46=92$ oldal', points: 1 },
              { text: 'A könyv $\\frac{2}{3}$ része $92+8=100$ oldal', points: 1 },
              { text: 'Helyes válasz (150 oldal) és ellenőrzés', points: 1 },
            ],
          },
        },
        { id: 'b', prompt: 'Hány oldalt olvasott el Lili az első napon?', points: 1, suffix: 'oldalt', answer: { kind: 'number', value: 58 }, explain: '$150:3+8=58$' },
        {
          id: 'c',
          prompt: 'Ha Lili mindhárom napon ugyanannyi oldalt olvasott volna, hány oldalt olvasott volna naponta?',
          points: 1,
          suffix: 'oldalt',
          answer: { kind: 'number', value: 50 },
          explain: '$150:3=50$',
        },
      ],
    },
    {
      badge: 'Kiskockákból épített test',
      topic: 10,
      intro:
        'Egy $4\\ \\text{cm} \\times 3\\ \\text{cm} \\times 2\\ \\text{cm}$-es téglatestet 1 cm élű, egybevágó kiskockákból raktunk össze. Ezután a téglatest teljes külső felületét (az alját is) kékre festettük.',
      figure: (
        <CuboidSolid
          unit={34}
          boxes={cubes}
          labels={[
            { from: [0, 0, 0], to: [4, 0, 0], text: '4 cm', off: [0, 18] },
            { from: [4, 0, 0], to: [4, 3, 0], text: '3 cm', off: [26, 10] },
            { from: [0, 0, 0], to: [0, 0, 2], text: '2 cm', off: [-24, 4] },
          ]}
        />
      ),
      items: [
        { id: 'a', prompt: 'Hány kiskockából áll a téglatest?', points: 1, suffix: 'kiskockából', answer: { kind: 'number', value: 24 }, explain: '$4\\cdot3\\cdot2=24$' },
        { id: 'b', prompt: 'Hány $\\text{cm}^2$ a téglatest felszíne?', points: 1, suffix: 'cm²', answer: { kind: 'number', value: 52 }, explain: '$2\\cdot(4\\cdot3+4\\cdot2+3\\cdot2)=2\\cdot26=52$' },
        { id: 'c', prompt: 'Hány kiskockának lett pontosan **3** lapja kék?', points: 1, suffix: 'kiskockának', answer: { kind: 'number', value: 8 }, explain: 'Ezek a téglatest csúcsainál lévő kockák: 8 darab.' },
        {
          id: 'd',
          prompt: 'Hány kiskockának lett pontosan **2** lapja kék?',
          points: 1,
          suffix: 'kiskockának',
          answer: { kind: 'number', value: 12 },
          explain: 'Mindkét rétegben minden kocka látszik alulról vagy felülről; két kék lapja a peremen lévő, nem sarokkockáknak van: rétegenként 6, összesen 12. (Ellenőrzés: 1 kék lapja 4 kockának van, $8+12+4=24$.)',
        },
        {
          id: 'e',
          prompt: 'Legalább hány ugyanilyen kiskockát kell még hozzáépíteni, hogy kockát kapjunk?',
          points: 1,
          suffix: 'kiskockát',
          answer: { kind: 'number', value: 40 },
          explain: 'A legkisebb kocka, amelybe belefér, $4\\times4\\times4$-es: $64-24=40$.',
        },
      ],
    },
    {
      badge: 'Logikai sorrend',
      topic: 1,
      intro:
        'Öt barát – Ádám, Bea, Csongor, Dóra és Emese – futóversenyen vett részt. Nem volt holtverseny. Ezt tudjuk az eredményről:\n\n1. Bea megelőzte Csongort.\n2. Dóra közvetlenül Ádám után ért célba.\n3. Emese megelőzte Csongort, Dórát viszont nem.\n4. Bea nem állhatott fel a dobogóra (nem lett az első három között).\n\nHányadik helyen végzett az egyes versenyző?',
      items: [
        { id: 'a', prompt: 'Ádám', points: 1, suffix: '. hely', answer: { kind: 'number', value: 1 }, explain: 'Bea legalább 4., Csongor mögötte (5.), Emese Dóra mögött – az első csak Ádám lehet.' },
        { id: 'b', prompt: 'Bea', points: 1, suffix: '. hely', answer: { kind: 'number', value: 4 }, explain: 'Bea nem dobogós, de megelőzte Csongort, így 4.' },
        { id: 'c', prompt: 'Csongor', points: 1, suffix: '. hely', answer: { kind: 'number', value: 5 }, explain: 'Bea és Emese is megelőzte, és Bea 4.: Csongor 5.' },
        { id: 'd', prompt: 'Dóra', points: 1, suffix: '. hely', answer: { kind: 'number', value: 2 }, explain: 'Közvetlenül Ádám (1.) után: 2.' },
        { id: 'e', prompt: 'Emese', points: 1, suffix: '. hely', answer: { kind: 'number', value: 3 }, explain: 'Dóra mögött, Csongor előtt, és a 4. hely Beáé: 3.' },
      ],
    },
    {
      badge: 'Sorozat, szabály',
      topic: 1,
      intro: 'Gyufaszálakból egymáshoz illesztett háromszögekből álló szalagot rakunk ki. Az ábrán egy **4 háromszögből** álló szalag látható.',
      figure: <TriangleStrip />,
      items: [
        { id: 'a', prompt: 'Hány gyufaszál kell egy 5 háromszögből álló szalaghoz?', points: 1, suffix: 'szál', answer: { kind: 'number', value: 11 }, explain: 'Az első háromszöghöz 3 szál kell, minden további 2-vel több: $3+4\\cdot2=11$.' },
        { id: 'b', prompt: 'Hány gyufaszál kell egy 20 háromszögből álló szalaghoz?', points: 1, suffix: 'szál', answer: { kind: 'number', value: 41 }, explain: '$2\\cdot20+1=41$' },
        { id: 'c', prompt: 'Legfeljebb hány háromszögből álló szalagot rakhatunk ki 100 gyufaszálból?', points: 1, suffix: 'háromszögből', answer: { kind: 'number', value: 49 }, explain: '$2\\cdot49+1=99\\le100$, de $2\\cdot50+1=101>100$.' },
        { id: 'd', prompt: 'Ha 100 szálból a lehető leghosszabb szalagot rakjuk ki, hány szál marad meg?', points: 1, suffix: 'szál', answer: { kind: 'number', value: 1 }, explain: '$100-99=1$' },
        {
          id: 'e',
          prompt: 'Peti **két külön** szalagot rakott ki, a két szalagban összesen 60 háromszög van. Hány gyufaszálat használt összesen?',
          points: 1,
          suffix: 'szálat',
          answer: { kind: 'number', value: 122 },
          explain: 'Szalagonként „2 szál háromszögenként + 1”: $2\\cdot60+1+1=122$, bárhogy oszlik meg a 60 háromszög.',
        },
      ],
    },
  ],
};
