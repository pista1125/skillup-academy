import type { PracticeQuizSet } from '../../../../types';
import { CrossGridPuzzle, InverseMachineChain, NumberPyramid, ShapePuzzleCard } from '../figures';

/**
 * 4.1 Hiányzó szám, nyitott mondatok, alakzatok értéke – gyakorló kvíz 8. osztályosoknak ('9-osztaly').
 * Többlépcsős, előjeles és törtrészes nyitott mondatok, 2–3 ismeretlenes alakzatrendszerek
 * (különbségmódszer, összeadás, behelyettesítés), előjeles számpiramisok és keresztrejtvények.
 */
export const hianyzoSzamQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'hsz8-e-1',
      question: `Melyik számot rejti a $\\square$, ha $68 - \\square = 95$?`,
      options: ['$-27$', '$27$', '$163$', '$-163$'],
      correctAnswer: 0,
      explanation: `A kivonandót keressük: $\\square = 68 - 95 = -27$. Ellenőrzés: $68 - (-27) = 68 + 27 = 95$. ✓`,
      questionTypeBadge: 'Előjeles nyitott mondat',
    },
    {
      id: 'hsz8-e-2',
      question: `Melyik számot rejti a $\\square$, ha $-72 : \\square = 9$?`,
      options: ['$8$', '$-8$', '$-648$', '$9$'],
      correctAnswer: 1,
      explanation: `Az osztót keressük: $\\square = (-72) : 9 = -8$. Ellenőrzés: $(-72) : (-8) = 9$. ✓`,
      questionTypeBadge: 'Osztó keresése',
    },
    {
      id: 'hsz8-e-3',
      question: `Melyik számot rejti a $\\square$, ha $5 \\cdot \\square + 14 = -11$?`,
      options: ['$5$', '$3$', '$-5$', '$-1$'],
      correctAnswer: 2,
      explanation: `Visszafelé: $5 \\cdot \\square = -11 - 14 = -25 \\implies \\square = (-25) : 5 = -5$.`,
      questionTypeBadge: 'Kétlépéses visszafejtés',
      figure: (
        <InverseMachineChain
          startLabel="☐"
          forwardOps={['· 5', '+ 14']}
          reverseOps={[': 5', '− 14']}
          endValue="−11"
          resultValue="?"
        />
      ),
    },
    {
      id: 'hsz8-e-4',
      question: `Melyik számot rejti a $\\square$, ha $45 - 3 \\cdot \\square = 18$?`,
      options: ['$21$', '$11$', '$7$', '$9$'],
      correctAnswer: 3,
      explanation: `A $3 \\cdot \\square$ a kivonandó: $3 \\cdot \\square = 45 - 18 = 27 \\implies \\square = 9$.`,
      questionTypeBadge: 'Kivonandó blokk',
    },
    {
      id: 'hsz8-e-5',
      question: `Ha $2\\triangle + \\square = 35$ és $\\triangle + \\square = 22$, akkor mennyi a $\\triangle$ értéke?`,
      options: ['$13$', '$9$', '$11$', '$15$'],
      correctAnswer: 0,
      explanation: `Különbségmódszerrel: $(2\\triangle + \\square) - (\\triangle + \\square) = 35 - 22 \\implies \\triangle = 13$.`,
      questionTypeBadge: 'Különbségmódszer',
    },
    {
      id: 'hsz8-e-6',
      question: `Melyik számot rejti a $\\square$, ha $(\\square - 8) : 4 = -3$?`,
      options: ['$4$', '$-4$', '$-20$', '$20$'],
      correctAnswer: 1,
      explanation: `Visszafelé: $\\square - 8 = (-3) \\cdot 4 = -12 \\implies \\square = -12 + 8 = -4$.`,
      questionTypeBadge: 'Zárójeles visszafejtés',
    },
    {
      id: 'hsz8-e-7',
      question: `Az alábbi képes egyenletekből mennyi a zöld négyzet ($\\square$) értéke?`,
      options: ['$6$', '$8$', '$5$', '$4$'],
      correctAnswer: 2,
      explanation: `1. sor: $3 \\cdot \\bigcirc = -18 \\implies \\bigcirc = -6$. 2. sor: $-6 + \\triangle = 9 \\implies \\triangle = 15$. 3. sor: $15 \\cdot \\square = 75 \\implies \\square = 5$.`,
      questionTypeBadge: 'Alakzatok értéke',
      figure: (
        <ShapePuzzleCard
          rows={[
            { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'circle', opAfter: '+' }, { kind: 'circle' }], right: '−18' },
            { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle' }], right: '9' },
            { left: [{ kind: 'triangle', opAfter: '·' }, { kind: 'square' }], right: '75' },
            { left: [{ kind: 'square' }], right: '?' },
          ]}
        />
      ),
    },
    {
      id: 'hsz8-e-8',
      question: `Melyik számot rejti a $\\square$, ha $\\frac{2}{3} \\cdot \\square = 14$?`,
      options: ['$28$', '$18$', '$12$', '$21$'],
      correctAnswer: 3,
      explanation: `$\\square = 14 : \\frac{2}{3} = 14 \\cdot \\frac{3}{2} = 21$. Ellenőrzés: $\\frac{2}{3} \\cdot 21 = 14$. ✓`,
      questionTypeBadge: 'Törtrészes nyitott mondat',
    },
    {
      id: 'hsz8-e-9',
      question: `Egy 3 soros összeadós számpiramis alsó sora $-4$, $7$, $-2$. Mi kerül a csúcsba?`,
      options: ['$8$', '$1$', '$15$', '$6$'],
      correctAnswer: 0,
      explanation: `Középső sor: $-4 + 7 = 3$ és $7 + (-2) = 5$. Csúcs: $3 + 5 = 8$.`,
      questionTypeBadge: 'Számpiramis',
    },
    {
      id: 'hsz8-e-10',
      question: `Melyik számot rejti a $\\square$, ha $12{,}5 - \\square = 16{,}2$?`,
      options: ['$3{,}7$', '$-3{,}7$', '$28{,}7$', '$-4{,}3$'],
      correctAnswer: 1,
      explanation: `$\\square = 12{,}5 - 16{,}2 = -3{,}7$. Ellenőrzés: $12{,}5 - (-3{,}7) = 16{,}2$. ✓`,
      questionTypeBadge: 'Tizedes nyitott mondat',
    },
  ],
  medium: [
    {
      id: 'hsz8-m-1',
      question: `Melyik számot rejti a $\\square$, ha $74 - 5 \\cdot (\\square - 4) = 29$?`,
      options: ['$13$', '$5$', '$9$', '$11$'],
      correctAnswer: 0,
      explanation: `$5 \\cdot (\\square - 4) = 74 - 29 = 45 \\implies \\square - 4 = 9 \\implies \\square = 13$.`,
      questionTypeBadge: 'Többlépcsős visszafejtés',
    },
    {
      id: 'hsz8-m-2',
      question: `Ha $3\\triangle + \\square = 44$ és $\\triangle + \\square = 20$, mennyi a $\\square$ értéke?`,
      options: ['$12$', '$8$', '$10$', '$6$'],
      correctAnswer: 1,
      explanation: `Különbség: $2\\triangle = 44 - 20 = 24 \\implies \\triangle = 12$. Behelyettesítve: $\\square = 20 - 12 = 8$.`,
      questionTypeBadge: 'Különbségmódszer',
    },
    {
      id: 'hsz8-m-3',
      question: `Az alábbi összeadós számpiramisban melyik szám kerül az alsó sor közepére?`,
      options: ['$4$', '$5$', '$3$', '$6$'],
      correctAnswer: 2,
      explanation: `A csúcs $12$, a két alsó szélső összege $-2 + 8 = 6$. A középső elem kétszer számít bele: $2 \\cdot ? = 12 - 6 = 6 \\implies ? = 3$.`,
      questionTypeBadge: 'Rejtett középső tégla',
      figure: (
        <NumberPyramid
          rows={[
            ['12'],
            ['?', '?'],
            ['−2', '?', '8'],
          ]}
          ruleLabel="Minden tégla az alatta lévő két szám összege"
        />
      ),
    },
    {
      id: 'hsz8-m-4',
      question: `Melyik számot rejti a $\\square$, ha $\\frac{3 \\cdot \\square - 7}{4} = 5$?`,
      options: ['$4$', '$7$', '$11$', '$9$'],
      correctAnswer: 3,
      explanation: `Szorzunk $4$-gyel: $3 \\cdot \\square - 7 = 20 \\implies 3 \\cdot \\square = 27 \\implies \\square = 9$.`,
      questionTypeBadge: 'Törtvonalas visszafejtés',
    },
    {
      id: 'hsz8-m-5',
      question: `Ha $\\bigcirc + \\triangle = 19$, $\\bigcirc + \\square = 15$ és $\\triangle + \\square = 22$, mennyi a $\\bigcirc + \\triangle + \\square$ összeg?`,
      options: ['$28$', '$56$', '$26$', '$30$'],
      correctAnswer: 0,
      explanation: `Mindhárom egyenletet összeadva: $2(\\bigcirc + \\triangle + \\square) = 19 + 15 + 22 = 56 \\implies \\bigcirc + \\triangle + \\square = 28$.`,
      questionTypeBadge: 'Három ismeretlen',
    },
    {
      id: 'hsz8-m-6',
      question: `Melyik számot rejti a $\\square$, ha $120 : (2 \\cdot \\square + 6) = 8$?`,
      options: ['$5{,}5$', '$4{,}5$', '$6$', '$3{,}5$'],
      correctAnswer: 1,
      explanation: `Az osztó: $2 \\cdot \\square + 6 = 120 : 8 = 15 \\implies 2 \\cdot \\square = 9 \\implies \\square = 4{,}5$.`,
      questionTypeBadge: 'Osztóban álló blokk',
    },
    {
      id: 'hsz8-m-7',
      question: `A számkeresztrejtvényben sorokban és oszlopokban is igaz egyenlőségek állnak. Mi kerül a jobb alsó sarokba?`,
      options: ['$28$', '$30$', '$36$', '$42$'],
      correctAnswer: 2,
      explanation: `1. sor: $15 - ? = 9 \\implies 6$. 1. oszlop: $15 + ? = 27 \\implies 12$. Ellenőrzés a 2. sorban és 2. oszlopban: $12 : 3 = 4$ és $6 + 3 = 9$. A 3. sorból és 3. oszlopból egyaránt: $27 + 9 = 36$ és $9 \\cdot 4 = 36$.`,
      questionTypeBadge: 'Keresztrejtvény',
      figure: (
        <CrossGridPuzzle
          grid={[
            ['15', '−', '?', '=', '9'],
            ['+', '', '+', '', '·'],
            ['?', ':', '3', '=', '4'],
            ['=', '', '=', '', '='],
            ['27', '+', '9', '=', '?'],
          ]}
          caption="Sorokban és oszlopokban is igaz egyenlőségek"
        />
      ),
    },
    {
      id: 'hsz8-m-8',
      question: `Ha $2\\bigcirc + \\triangle = 23$ és $\\bigcirc + 2\\triangle = 19$, mennyi a $\\bigcirc + \\triangle$ összeg?`,
      options: ['$12$', '$16$', '$15$', '$14$'],
      correctAnswer: 3,
      explanation: `Összeadjuk a két egyenletet: $3\\bigcirc + 3\\triangle = 42 \\implies \\bigcirc + \\triangle = 42 : 3 = 14$.`,
      questionTypeBadge: 'Összeadásos módszer',
    },
    {
      id: 'hsz8-m-9',
      question: `Melyik számot rejti a $\\square$, ha $-3 \\cdot (\\square + 5) = 21$?`,
      options: ['$-12$', '$-2$', '$2$', '$12$'],
      correctAnswer: 0,
      explanation: `Osztunk $-3$-mal: $\\square + 5 = 21 : (-3) = -7 \\implies \\square = -7 - 5 = -12$.`,
      questionTypeBadge: 'Előjeles visszafejtés',
    },
    {
      id: 'hsz8-m-10',
      question: `Gondoltam egy számra, hozzáadtam a felét, és $27$-et kaptam. Melyik számra gondoltam?`,
      options: ['$15$', '$18$', '$16$', '$20$'],
      correctAnswer: 1,
      explanation: `A szám és a fele összesen $1{,}5 \\cdot \\square = \\frac{3}{2} \\cdot \\square = 27 \\implies \\square = 27 : \\frac{3}{2} = 18$. Ellenőrzés: $18 + 9 = 27$. ✓`,
      questionTypeBadge: 'Szöveges nyitott mondat',
    },
  ],
  hard: [
    {
      id: 'hsz8-h-1',
      question: `Ha $\\bigcirc + \\triangle = 14$, $\\bigcirc + \\square = 9$ és $\\triangle + \\square = 17$, mennyi a $\\triangle \\cdot \\square$ szorzat?`,
      options: ['$66$', '$72$', '$60$', '$54$'],
      correctAnswer: 0,
      explanation: `Összeadva: $2(\\bigcirc + \\triangle + \\square) = 40 \\implies \\bigcirc + \\triangle + \\square = 20$. Innen $\\square = 20 - 14 = 6$, $\\triangle = 20 - 9 = 11$, $\\bigcirc = 20 - 17 = 3$. A kért szorzat: $\\triangle \\cdot \\square = 11 \\cdot 6 = 66$.`,
      questionTypeBadge: 'Három ismeretlen',
    },
    {
      id: 'hsz8-h-2',
      question: `Melyik számot rejti a $\\square$, ha $100 - \\frac{72}{\\square - 2} = 88$?`,
      options: ['$6$', '$8$', '$4$', '$10$'],
      correctAnswer: 1,
      explanation: `A tört a kivonandó: $\\frac{72}{\\square - 2} = 100 - 88 = 12$. Innen $\\square - 2 = 72 : 12 = 6 \\implies \\square = 8$.`,
      questionTypeBadge: 'Többlépcsős osztó',
    },
    {
      id: 'hsz8-h-3',
      question: `Ha $2\\bigcirc + \\triangle = 31$ és $\\bigcirc + 2\\triangle = 23$, mennyi a $\\bigcirc - \\triangle$ különbség?`,
      options: ['$6$', '$7$', '$8$', '$9$'],
      correctAnswer: 2,
      explanation: `Kivonjuk a második sort az elsőből: $(2\\bigcirc + \\triangle) - (\\bigcirc + 2\\triangle) = \\bigcirc - \\triangle = 31 - 23 = 8$.`,
      questionTypeBadge: 'Különbségmódszer',
    },
    {
      id: 'hsz8-h-4',
      question: `Egy 4 soros összeadós számpiramis alsó sorának négy száma: $2$, $?$, $3$, $1$, a legfelső csúcsa pedig $21$. Melyik szám áll a kérdőjel helyén?`,
      options: ['$2$', '$4$', '$5$', '$3$'],
      correctAnswer: 3,
      explanation: `Legyen a kérdőjel $x$. A 2. sor: $2+x$, $x+3$, $4$. A 3. sor: $2x+5$, $x+7$. A csúcs: $3x + 12 = 21 \\implies 3x = 9 \\implies x = 3$.`,
      questionTypeBadge: '4 soros piramis',
    },
    {
      id: 'hsz8-h-5',
      question: `Ha $\\bigcirc \\cdot \\triangle = 24$, $\\triangle \\cdot \\square = 42$ és $\\bigcirc \\cdot \\square = 28$ (minden alakzat pozitív), mennyi a $\\bigcirc + \\triangle + \\square$ összeg?`,
      options: ['$17$', '$16$', '$18$', '$19$'],
      correctAnswer: 0,
      explanation: `Összeszorozzuk a három egyenletet: $(\\bigcirc \\cdot \\triangle \\cdot \\square)^2 = 24 \\cdot 42 \\cdot 28 = 28\\,224 = 168^2$, tehát $\\bigcirc \\cdot \\triangle \\cdot \\square = 168$. Innen $\\square = 168 : 24 = 7$, $\\bigcirc = 168 : 42 = 4$, $\\triangle = 168 : 28 = 6$. Összegük: $4 + 6 + 7 = 17$.`,
      questionTypeBadge: 'Szorzatrendszer',
    },
    {
      id: 'hsz8-h-6',
      question: `Melyik számot rejti a $\\square$, ha $3 \\cdot (2 \\cdot \\square - 5) + 4 = 25$?`,
      options: ['$5$', '$6$', '$7$', '$4$'],
      correctAnswer: 1,
      explanation: `Először $-4$: $3(2\\square - 5) = 21$. Osztunk $3$-mal: $2\\square - 5 = 7 \\implies 2\\square = 12 \\implies \\square = 6$.`,
      questionTypeBadge: 'Hámozás',
    },
    {
      id: 'hsz8-h-7',
      question: `Az alábbi rendszerből mennyi a $\\square$ értéke?`,
      options: ['$7$', '$8$', '$6$', '$9$'],
      correctAnswer: 2,
      explanation: `Az első két sor különbsége: $\\triangle = 28 - 19 = 9$. A második sorból $\\bigcirc = 19 - 9 = 10$, a harmadik sorból pedig $\\square = 16 - 10 = 6$.`,
      questionTypeBadge: 'Alakzatrendszer',
      figure: (
        <ShapePuzzleCard
          rows={[
            { left: [{ kind: 'triangle', coeff: 2, opAfter: '+' }, { kind: 'circle' }], right: '28' },
            { left: [{ kind: 'triangle', opAfter: '+' }, { kind: 'circle' }], right: '19' },
            { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'square' }], right: '16' },
            { left: [{ kind: 'square' }], right: '?' },
          ]}
        />
      ),
    },
    {
      id: 'hsz8-h-8',
      question: `Melyik számot rejti a $\\square$, ha $\\frac{3}{4} \\cdot \\square - \\frac{1}{2} = 2{,}5$?`,
      options: ['$3$', '$5$', '$2$', '$4$'],
      correctAnswer: 3,
      explanation: `Hozzáadunk $0{,}5$-öt: $\\frac{3}{4} \\cdot \\square = 3 \\implies \\square = 3 : \\frac{3}{4} = 4$. Ellenőrzés: $3 - 0{,}5 = 2{,}5$. ✓`,
      questionTypeBadge: 'Törtrészes nyitott mondat',
    },
    {
      id: 'hsz8-h-9',
      question: `Egy szorzós számpiramisban minden tégla az alatta lévő két szám **szorzata**. Az alsó sor: $2$, $?$, $3$, a csúcs pedig $216$. Melyik pozitív szám áll a kérdőjel helyén?`,
      options: ['$6$', '$4$', '$9$', '$3$'],
      correctAnswer: 0,
      explanation: `Ha a középső elem $x$, a középső sor $2x$ és $3x$, a csúcs $(2x)(3x) = 6x^2 = 216 \\implies x^2 = 36 \\implies x = 6$. Ellenőrzés: $12 \\cdot 18 = 216$. ✓`,
      questionTypeBadge: 'Szorzós piramis',
    },
    {
      id: 'hsz8-h-10',
      question: `Ha $2\\triangle + 3\\square = 31$ és $\\triangle + 2\\square = 19$, mennyi a $\\triangle + \\square$ összeg?`,
      options: ['$11$', '$12$', '$13$', '$14$'],
      correctAnswer: 1,
      explanation: `Vonjuk ki a második egyenletet az elsőből: $(2\\triangle + 3\\square) - (\\triangle + 2\\square) = \\triangle + \\square = 31 - 19 = 12$! (Külön-külön ki sem kell számolni őket, de $\\square = 7, \\triangle = 5$.)`,
      questionTypeBadge: 'Ügyes kivonás',
    },
  ],
  cheatSheets: [
    {
      title: 'Nyitott mondatok és előjeles visszafejtés',
      items: [
        'Mindig a műveleti sorrendben legkésőbbi (legkülső) műveletet bontsd le először!',
        'Kivonandó és osztó csapda: ha a − vagy a : jel után áll az ismeretlen blokk (pl. 68 − ☐ = 95 vagy 120 : (2☐ + 6) = 8), marad a kivonás / osztás.',
        'Törtrészes és negatív értékeknél is ugyanaz a szabály: a törtvonal zárójelet és osztást jelent.',
      ],
    },
    {
      title: '2–3 ismeretlenes alakzatrendszerek',
      items: [
        'Különbségmódszer: vond ki a két egyenletet egymásból, ha közös alakzatcsoportjuk van.',
        'Összeadásos módszer: ha (a + b), (a + c), (b + c) adott, a három sor összege 2 · (a + b + c).',
        'Szorzatrendszernél (ab, bc, ac) a három sor szorzata (abc)².',
      ],
    },
    {
      title: 'Számpiramisok és keresztrejtvények',
      items: [
        '3 soros összeadós piramisnál a középső alsó tégla kétszer számít bele a csúcsba.',
        'Szorzós piramisnál az alsó középső elem a négyzetével (x²) jelenik meg a csúcsban.',
        'Mindig ellenőrizz visszahelyettesítéssel minden sorban és oszlopban!',
      ],
    },
  ],
};
