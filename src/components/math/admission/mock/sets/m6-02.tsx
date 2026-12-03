import type { MockExam } from '../types';
import { BarChart, CuboidSolid, SKETCH_NOTE } from '../figures';

/** 6. osztályosok – 2. próbafelvételi. Szerkezet: BLUEPRINT.md, M6 (1–10). */

const BLP = ['Biztos', 'Lehetséges', 'Lehetetlen'];
const SPORTS = ['(A) úszás', '(B) foci', '(C) tenisz', '(D) kosárlabda', '(E) dzsúdó'];

function FrameFigure() {
  // Négy egybevágó téglalap (3 × 7 arányú) „szélkerék” elrendezésben; közepén négyzet alakú lyuk.
  const u = 26;
  const o = 30;
  const R = (x: number, y: number, w: number, h: number, k: number) => (
    <rect key={k} x={o + x * u} y={o + y * u} width={w * u} height={h * u} fill="rgba(167,139,250,0.3)" stroke="#334155" strokeWidth="2" />
  );
  return (
    <svg viewBox="0 0 320 320" className="w-full h-auto max-w-[320px] mx-auto" role="img" aria-label="négy téglalapból összerakott négyzet, közepén lyukkal">
      {R(0, 0, 7, 3, 1)}
      {R(7, 0, 3, 7, 2)}
      {R(3, 7, 7, 3, 3)}
      {R(0, 3, 3, 7, 4)}
      <rect x={o + 3 * u} y={o + 3 * u} width={4 * u} height={4 * u} fill="#ffffff" stroke="#334155" strokeWidth="2" strokeDasharray="6 4" />
      <text x={o + 5 * u} y={o + 5 * u + 5} fontSize="14" textAnchor="middle" fill="#64748b" fontStyle="italic">
        lyuk
      </text>
    </svg>
  );
}

const STAIR_HEIGHTS = [3, 2, 1];
const stairCubes = STAIR_HEIGHTS.flatMap((h, x) =>
  [0, 1].flatMap((y) => Array.from({ length: h }, (_, z) => ({ x, y, z, dx: 1, dy: 1, dz: 1 }))),
);

export const m6_02: MockExam = {
  id: 'm6-02',
  examType: '6-osztaly',
  index: 2,
  tasks: [
    {
      badge: 'Műveletek',
      topic: 2,
      intro: 'Végezd el a kijelölt műveleteket! Közönséges törtet és tizedestörtet is használhatsz.',
      items: [
        { id: 'a', prompt: '$50 - 6 \\cdot 7 + 4 =$', points: 1, answer: { kind: 'number', value: 12 }, explain: 'Először a szorzás: $50-42+4=12$.' },
        { id: 'b', prompt: '$(-15) - (-6) + 4 =$', points: 1, answer: { kind: 'number', value: -5 }, explain: '$-15+6+4=-5$' },
        { id: 'c', prompt: '$\\dfrac{7}{8} - \\dfrac{1}{4} =$', points: 1, answer: { kind: 'number', value: 0.625 }, explain: '$\\frac{7}{8}-\\frac{2}{8}=\\frac{5}{8}$' },
        { id: 'd', prompt: '$0{,}6 \\cdot 0{,}5 + 1{,}7 =$', points: 1, answer: { kind: 'number', value: 2 }, explain: '$0{,}3+1{,}7=2$' },
        { id: 'e', prompt: '$1\\dfrac{1}{2} : 3 + \\dfrac{2}{5} =$', points: 1, answer: { kind: 'number', value: 0.9 }, explain: '$\\frac{3}{2}:3=\\frac{1}{2}$, és $\\frac{1}{2}+\\frac{2}{5}=\\frac{5}{10}+\\frac{4}{10}=\\frac{9}{10}$.' },
      ],
    },
    {
      badge: 'Diagram',
      topic: 11,
      intro: 'A Tölcsér fagyizó egy nyári héten minden nap feljegyezte, hány gombóc fagylaltot adott el. Az adatokat az oszlopdiagram mutatja.',
      figure: (
        <BarChart
          yMax={300}
          yStep={30}
          yTitle="Gombóc"
          xTitle="A hét napjai"
          bars={[
            { label: 'H', value: 120 },
            { label: 'K', value: 150 },
            { label: 'Sze', value: 90 },
            { label: 'Cs', value: 180 },
            { label: 'P', value: 210 },
            { label: 'Szo', value: 270 },
            { label: 'V', value: 240 },
          ]}
        />
      ),
      items: [
        { id: 'a', prompt: 'Hány gombóccal adtak el többet pénteken, mint szerdán?', points: 1, suffix: 'gombóccal', answer: { kind: 'number', value: 120 }, explain: '$210-90=120$' },
        { id: 'b', prompt: 'Hány gombóc fagylaltot adtak el összesen a héten?', points: 1, suffix: 'gombócot', answer: { kind: 'number', value: 1260 }, explain: '$120+150+90+180+210+270+240=1260$' },
        { id: 'c', prompt: 'Átlagosan hány gombócot adtak el naponta?', points: 1, suffix: 'gombócot', answer: { kind: 'number', value: 180 }, explain: '$1260:7=180$' },
        {
          id: 'd',
          prompt: 'Két egymást követő nap között mennyi volt a legnagyobb **növekedés** az eladott gombócok számában?',
          points: 1,
          suffix: 'gombóc',
          answer: { kind: 'number', value: 90 },
          explain: 'A változások: $+30$, $-60$, $+90$, $+30$, $+60$, $-30$; a legnagyobb növekedés szerdáról csütörtökre: 90.',
        },
        {
          id: 'e',
          prompt: 'Hány napon adtak el az átlagnál **több** gombócot?',
          points: 1,
          suffix: 'napon',
          answer: { kind: 'number', value: 3 },
          explain: 'Péntek (210), szombat (270), vasárnap (240). A csütörtöki 180 éppen az átlag, nem több nála.',
        },
      ],
    },
    {
      badge: 'Mértékegységek',
      topic: 10,
      intro: 'Pótold a hiányzó mérőszámokat!',
      items: [
        { id: 'a', prompt: '$1{,}2\\ \\text{t} - 450\\ \\text{kg} = \\ldots\\ \\text{kg}$', points: 1, suffix: 'kg', answer: { kind: 'number', value: 750 }, explain: '$1200-450=750$' },
        { id: 'b', prompt: '$4\\ \\text{km}\\ 30\\ \\text{m} = \\ldots\\ \\text{dm}$', points: 1, suffix: 'dm', answer: { kind: 'number', value: 40300 }, explain: '$4030\\ \\text{m}=40\\,300\\ \\text{dm}$' },
        { id: 'c', prompt: '$\\dfrac{2}{5}$ óra $= \\ldots$ perc', points: 1, suffix: 'perc', answer: { kind: 'number', value: 24 }, explain: '$60:5\\cdot2=24$' },
        { id: 'd', prompt: '$1\\ \\text{l} - 35\\ \\text{cl} = \\ldots\\ \\text{ml}$', points: 1, suffix: 'ml', answer: { kind: 'number', value: 650 }, explain: '$1000\\ \\text{ml}-350\\ \\text{ml}=650\\ \\text{ml}$' },
        { id: 'e', prompt: '$1{,}5\\ \\text{m}^2 + 20\\ \\text{dm}^2 = \\ldots\\ \\text{dm}^2$', points: 1, suffix: 'dm²', answer: { kind: 'number', value: 170 }, explain: '$1{,}5\\ \\text{m}^2=150\\ \\text{dm}^2$, $150+20=170$.' },
      ],
    },
    {
      badge: 'Biztos – lehetséges – lehetetlen',
      topic: 1,
      intro:
        'Egy zsákban **4 piros**, **3 kék** és **2 zöld** golyó van; a golyók csak a színükben különböznek. Bekötött szemmel kihúzunk **4 golyót**. Döntsd el minden állításról, hogy **biztos**, **lehetséges, de nem biztos**, vagy **lehetetlen**!',
      items: [
        { id: 'a', prompt: 'A kihúzott golyók között van piros.', points: 1, answer: { kind: 'choice', options: BLP, correct: 1 }, explain: 'Lehet piros, de 3 kék és 1 zöld is kijöhet: lehetséges.' },
        { id: 'b', prompt: 'Mind a négy kihúzott golyó kék.', points: 1, answer: { kind: 'choice', options: BLP, correct: 2 }, explain: 'Csak 3 kék golyó van: lehetetlen.' },
        { id: 'c', prompt: 'A kihúzott golyók között van két azonos színű.', points: 1, answer: { kind: 'choice', options: BLP, correct: 0 }, explain: '4 golyó, de csak 3 szín: valamelyik szín legalább kétszer előfordul, biztos.' },
        { id: 'd', prompt: 'A kihúzott golyók között mindhárom szín előfordul.', points: 1, answer: { kind: 'choice', options: BLP, correct: 1 }, explain: 'Pl. 2 piros, 1 kék, 1 zöld – lehetséges, de 4 piros is lehet.' },
        { id: 'e', prompt: 'A kihúzott golyók közül legalább kettő nem zöld.', points: 1, answer: { kind: 'choice', options: BLP, correct: 0 }, explain: 'Legfeljebb 2 zöldet húzhatunk, így a másik legalább 2 nem zöld: biztos.' },
      ],
    },
    {
      badge: 'Számjegyes feltételek',
      topic: 3,
      intro:
        'Az **1356** olyan négyjegyű szám, amelynek számjegyei balról jobbra haladva **egyre nagyobbak** (mindegyik nagyobb az előzőnél), és a számjegyeinek összege **15**.',
      items: [
        {
          id: 'a',
          prompt: 'Melyik a **legnagyobb** ilyen tulajdonságú négyjegyű szám?',
          points: 1,
          answer: { kind: 'number', value: 2346 },
          explain: 'Az első jegy nem lehet 3: $3+4+5+6=18>15$. 2-vel kezdve a többi legalább 3, 4, 5 lenne, összegük 13 kell: csak 3, 4, 6. Így 2346.',
        },
        {
          id: 'b',
          prompt: 'Hány ilyen tulajdonságú négyjegyű szám van összesen?',
          points: 1,
          suffix: 'darab',
          answer: { kind: 'number', value: 6 },
          explain: '1239, 1248, 1257, 1347, 1356, 2346 – összesen 6.',
        },
        {
          id: 'c',
          prompt: 'Sorold fel az összes ilyen tulajdonságú **páratlan** számot! (Hibás számért pontlevonás jár.)',
          points: 3,
          answer: { kind: 'set', values: [1239, 1257, 1347] },
          explain: 'A hat szám közül páratlan végű: 1239, 1257, 1347.',
        },
      ],
    },
    {
      badge: 'Összerakott téglalapok',
      topic: 10,
      intro: `Négy egybevágó téglalapot az ábrán látható módon összeillesztettünk. Így egy nagy négyzetet kaptunk, amelynek a közepén egy négyzet alakú lyuk maradt. A nagy négyzet kerülete **40 cm**, a lyuk területe $16\\ \\text{cm}^2$. ${SKETCH_NOTE}`,
      figure: <FrameFigure />,
      items: [
        { id: 'a', prompt: 'Hány cm a nagy négyzet oldala?', points: 1, suffix: 'cm', answer: { kind: 'number', value: 10 }, explain: '$40:4=10$' },
        { id: 'b', prompt: 'Hány cm a lyuk oldala?', points: 1, suffix: 'cm', answer: { kind: 'number', value: 4 }, explain: '$4\\cdot4=16$' },
        {
          id: 'c',
          prompt: 'Hány cm egy kis téglalap **hosszabb** oldala?',
          points: 1,
          suffix: 'cm',
          answer: { kind: 'number', value: 7 },
          explain: 'A nagy négyzet oldala = hosszabb + rövidebb oldal = 10, a lyuk oldala = hosszabb − rövidebb = 4. Így a hosszabb $(10+4):2=7$.',
        },
        { id: 'd', prompt: 'Hány cm egy kis téglalap **rövidebb** oldala?', points: 1, suffix: 'cm', answer: { kind: 'number', value: 3 }, explain: '$10-7=3$' },
        {
          id: 'e',
          prompt: 'Hány $\\text{cm}^2$ a négy téglalap területének összege?',
          points: 1,
          suffix: 'cm²',
          answer: { kind: 'number', value: 84 },
          explain: '$4\\cdot(3\\cdot7)=84$, vagy $10\\cdot10-16=84$.',
        },
      ],
    },
    {
      badge: 'Pénzváltás',
      topic: 4,
      intro: 'Meseországban háromféle pénz van: tallér, peták és garas. **3 tallér ugyanannyit ér, mint 5 peták**, és **2 peták ugyanannyit ér, mint 7 garas**.',
      items: [
        { id: 'a', prompt: 'Hány petákot ér 12 tallér?', points: 1, suffix: 'peták', answer: { kind: 'number', value: 20 }, explain: '12 tallér = $4\\cdot3$ tallér, ez $4\\cdot5=20$ peták.' },
        { id: 'b', prompt: 'Hány garast ér 12 tallér?', points: 1, suffix: 'garas', answer: { kind: 'number', value: 70 }, explain: '20 peták = $10\\cdot2$ peták, ez $10\\cdot7=70$ garas.' },
        {
          id: 'c',
          prompt:
            'Pannának 9 tallérja és 3 petákja van. Egy kalács ára 14 garas. Legfeljebb hány kalácsot vehet Panna az összes pénzéből, és hány garasa marad? (A pénzt a fenti arányban bármikor átválthatja.) **Írd le a számolás menetét!**',
          points: 3,
          answer: {
            kind: 'self',
            solution:
              '9 tallér = $3\\cdot3$ tallér, ez $3\\cdot5=15$ peták. Panna pénze összesen $15+3=18$ peták.\n\n18 peták = $9\\cdot2$ peták, ez $9\\cdot7=63$ garas.\n\n$63:14=4$, maradék 7 (mert $4\\cdot14=56$). Panna **legfeljebb 4 kalácsot** vehet, és **7 garasa marad**.',
            rubric: [
              { text: 'A tallér átváltása: 9 tallér = 15 peták, összesen 18 peták', points: 1 },
              { text: 'Átváltás garasra: 18 peták = 63 garas', points: 1 },
              { text: 'Helyes válasz: 4 kalács, 7 garas marad', points: 1 },
            ],
          },
        },
      ],
    },
    {
      badge: 'Kiskockákból épített test',
      topic: 10,
      intro:
        'Egy háromfokú lépcsőt 1 cm élű, egybevágó kiskockákból ragasztottunk össze az ábra szerint. A lépcső 2 kiskocka mély, a legmagasabb része 3 kiskocka magas, és minden lépcsőfok 1 kiskocka magas és 1 kiskocka széles. (A hátul vagy alul takart helyeken sincs üreg.)',
      figure: (
        <CuboidSolid
          unit={36}
          boxes={stairCubes}
          labels={[
            { from: [0, 0, 0], to: [3, 0, 0], text: '3 cm', off: [0, 18] },
            { from: [0, 0, 0], to: [0, 0, 3], text: '3 cm', off: [-24, 4] },
          ]}
        />
      ),
      items: [
        { id: 'a', prompt: 'Hány kiskockából áll a lépcső?', points: 1, suffix: 'kiskockából', answer: { kind: 'number', value: 12 }, explain: 'Elölről nézve $3+2+1=6$ kocka látszik, és 2 sor mély: $6\\cdot2=12$.' },
        {
          id: 'b',
          prompt: 'Hány $\\text{cm}^2$ a lépcső felszíne?',
          points: 2,
          suffix: 'cm²',
          answer: { kind: 'number', value: 36 },
          explain: 'Elöl és hátul $6+6=12$ lap. A többi lap (alja, hátfala, a fokok teteje és homlokfala) „körbejárja” a lépcsőt: ez annyi, mint egy $3\\times3$-as négyzet kerülete, $12$, kétszer (2 mély): $24$. Összesen $12+24=36\\ \\text{cm}^2$.',
        },
        { id: 'c', prompt: 'Legalább hány kiskockát kell még hozzáragasztani, hogy $3\\ \\text{cm} \\times 2\\ \\text{cm} \\times 3\\ \\text{cm}$-es téglatestet kapjunk?', points: 1, suffix: 'kiskockát', answer: { kind: 'number', value: 6 }, explain: '$3\\cdot2\\cdot3-12=18-12=6$' },
        { id: 'd', prompt: 'Legalább hány kiskockát kell még hozzáragasztani, hogy **kockát** kapjunk?', points: 1, suffix: 'kiskockát', answer: { kind: 'number', value: 15 }, explain: 'A legkisebb kocka, amelybe belefér, $3\\times3\\times3$-as: $27-12=15$.' },
      ],
    },
    {
      badge: 'Ki-kicsoda',
      topic: 1,
      intro:
        'Öt barát – **Gergő**, **Hanna**, **Iván**, **Jázmin** és **Kata** – mind más-más sportot űz: úszás, foci, tenisz, kosárlabda, dzsúdó. (A foci, a tenisz és a kosárlabda labdajáték. Gergő és Iván fiú, a többiek lányok.)\n\n1. Gergő nem labdajátékot űz.\n2. Hanna sem labdajátékot űz.\n3. A dzsúdózó gyerek lány.\n4. Jázmin nem úszik, és nem is teniszezik.\n5. Iván nem teniszezik, és nem is kosarazik.\n\nMelyik sportot űzi az egyes gyerek?',
      items: [
        { id: 'a', prompt: 'Gergő', points: 1, answer: { kind: 'choice', options: SPORTS, correct: 0 }, explain: 'Gergő és Hanna úszik vagy dzsúdózik; a dzsúdós lány, így Gergő úszik.' },
        { id: 'b', prompt: 'Hanna', points: 1, answer: { kind: 'choice', options: SPORTS, correct: 4 }, explain: 'Hanna nem labdázik, és az úszás Gergőé: dzsúdó.' },
        { id: 'c', prompt: 'Iván', points: 1, answer: { kind: 'choice', options: SPORTS, correct: 1 }, explain: 'Iván számára csak a foci maradt (úszás, dzsúdó foglalt; tenisz, kosár kizárva).' },
        { id: 'd', prompt: 'Jázmin', points: 1, answer: { kind: 'choice', options: SPORTS, correct: 3 }, explain: 'Jázmin nem úszik, nem teniszezik; a dzsúdó és a foci foglalt: kosárlabda.' },
        { id: 'e', prompt: 'Kata', points: 1, answer: { kind: 'choice', options: SPORTS, correct: 2 }, explain: 'A megmaradt sport a tenisz.' },
      ],
    },
    {
      badge: 'Számsorozat',
      topic: 1,
      intro:
        'Egy számsorozat első tagja **2**, második tagja **5**. Minden további tagot úgy kapunk, hogy az előtte álló tagból kivonjuk az azt megelőzőt. Például a harmadik tag: $5-2=3$.',
      items: [
        { id: 'a', prompt: 'Mennyi a sorozat 5. tagja?', points: 1, answer: { kind: 'number', value: -5 }, explain: 'A tagok: 2; 5; 3; $-2$; $-5$; …' },
        { id: 'b', prompt: 'Mennyi a sorozat 8. tagja?', points: 1, answer: { kind: 'number', value: 5 }, explain: '2; 5; 3; $-2$; $-5$; $-3$; 2; 5 – a 7. tagtól a sorozat ismétlődik.' },
        { id: 'c', prompt: 'Mennyi a sorozat 100. tagja?', points: 1, answer: { kind: 'number', value: -2 }, explain: 'Hat tagonként ismétlődik; $100=16\\cdot6+4$, így a 100. tag a 4. taggal egyezik: $-2$.' },
        {
          id: 'd',
          prompt: 'Mennyi a sorozat első 100 tagjának összege?',
          points: 1,
          answer: { kind: 'number', value: 8 },
          explain: 'Hat egymást követő tag összege $2+5+3-2-5-3=0$, így marad az első 4 tag összege: $2+5+3-2=8$.',
        },
        {
          id: 'e',
          prompt: 'A sorozat első 50 tagja közül hány pozitív?',
          points: 1,
          suffix: 'darab',
          answer: { kind: 'number', value: 26 },
          explain: 'Hatos csoportonként 3 pozitív; $50=8\\cdot6+2$, és a maradék 2 tag (2; 5) is pozitív: $8\\cdot3+2=26$.',
        },
      ],
    },
  ],
};
