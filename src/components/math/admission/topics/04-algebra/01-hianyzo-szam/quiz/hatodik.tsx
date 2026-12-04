import type { PracticeQuizSet } from '../../../../types';
import {
  CrossGridPuzzle,
  InverseMachineChain,
  NumberPyramid,
  ShapePuzzleCard,
} from '../figures';

/**
 * 4.1 Hiányzó szám, nyitott mondatok, alakzatok értéke – gyakorló kvíz a 6. osztályosoknak ('6-osztaly').
 */
export const hianyzoSzamQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'hsz6-e-1',
      question: `Melyik számot rejti a $\\square$, ha $3 \\cdot \\square - 5 = 22$?`,
      options: ['$9$', '$7$', '$11$', '$6$'],
      correctAnswer: 0,
      explanation: `Először a $-5$-öt fordítjuk meg: $3 \\cdot \\square = 22 + 5 = 27$, majd osztunk $3$-mal: $\\square = 27 : 3 = 9$. Ellenőrzés: $3 \\cdot 9 - 5 = 22$.`,
      questionTypeBadge: 'Nyitott mondat',
    },
    {
      id: 'hsz6-e-2',
      question: `Melyik szám kerül a $\\square$ helyére: $60 - \\square = 83$?`,
      options: ['$23$', '$-23$', '$143$', '$-143$'],
      correctAnswer: 1,
      explanation: `A kivonandót keressük: $\\square = 60 - 83 = -23$. Ellenőrzés: $60 - (-23) = 60 + 23 = 83$.`,
      questionTypeBadge: 'Előjeles nyitott mondat',
    },
    {
      id: 'hsz6-e-3',
      question: `Ha $\\triangle + \\triangle + \\square = 25$ és $\\triangle + \\square = 17$, mennyi a $\\triangle$ értéke?`,
      options: ['$9$', '$17$', '$8$', '$6$'],
      correctAnswer: 2,
      explanation: `Az első egyenlet bal oldalán eggyel több $\\triangle$ van, mint a másodikban: $\\triangle = 25 - 17 = 8$.`,
      questionTypeBadge: 'Különbségmódszer',
    },
    {
      id: 'hsz6-e-4',
      question: `Melyik számot rejti a $\\square$, ha $96 : \\square = 12$?`,
      options: ['$6$', '$12$', '$108$', '$8$'],
      correctAnswer: 3,
      explanation: `Az osztót keressük: $\\square = 96 : 12 = 8$. Ellenőrzés: $96 : 8 = 12$.`,
      questionTypeBadge: 'Osztás csapdája',
    },
    {
      id: 'hsz6-e-5',
      question: `Az ábrán látható képes egyenletekből határozd meg a **lila háromszög** értékét!`,
      options: ['$9$', '$8$', '$17$', '$13$'],
      correctAnswer: 0,
      explanation: `A két sor különbsége pontosan egy lila háromszög: $\\triangle = 26 - 17 = 9$. (Innen a négyzet $17 - 9 = 8$.)`,
      questionTypeBadge: 'Alakzatrendszer',
      figure: (
        <ShapePuzzleCard
          rows={[
            { left: [{ kind: 'triangle', coeff: 2, opAfter: '+' }, { kind: 'square' }], right: '26' },
            { left: [{ kind: 'triangle', opAfter: '+' }, { kind: 'square' }], right: '17' },
            { left: [{ kind: 'triangle' }], right: '?' },
          ]}
          title=""
          maxWidth={380}
        />
      ),
    },
    {
      id: 'hsz6-e-6',
      question: `Melyik számot rejti a $\\square$, ha $(\\square + 7) \\cdot 4 = 52$?`,
      options: ['$7$', '$6$', '$13$', '$8$'],
      correctAnswer: 1,
      explanation: `A szorzás a külső művelet: $\\square + 7 = 52 : 4 = 13$, innen $\\square = 13 - 7 = 6$. Ellenőrzés: $(6 + 7) \\cdot 4 = 52$.`,
      questionTypeBadge: 'Zárójeles nyitott mondat',
    },
    {
      id: 'hsz6-e-7',
      question: `A számpiramisban minden tégla az alatta lévő két szám összege. Melyik szám kerül a **?** helyére?`,
      options: ['$-2$', '$2$', '$-8$', '$8$'],
      correctAnswer: 2,
      explanation: `$3 + ? = -5 \\implies ? = -5 - 3 = -8$. Ellenőrzés: $3 + (-8) = -5$.`,
      questionTypeBadge: 'Számpiramis',
      figure: (
        <NumberPyramid
          rows={[
            ['−5'],
            ['3', '?'],
          ]}
          maxWidth={300}
        />
      ),
    },
    {
      id: 'hsz6-e-8',
      question: `Ha a $\\triangle$ helyére az $x$ betűt, a $\\square$ helyére az $y$ betűt írjuk, melyik betűs egyenlet felel meg a $2\\triangle + \\square = 19$ sornak?`,
      options: ['$2 + x + y = 19$', '$x^2 + y = 19$', '$x + 2y = 19$', '$2x + y = 19$'],
      correctAnswer: 3,
      explanation: `Két darab $\\triangle$ az $2x$, ehhez adjuk a $\\square$-et ($y$), így $2x + y = 19$.`,
      questionTypeBadge: 'Átmenet betűkbe',
    },
    {
      id: 'hsz6-e-9',
      question: `Melyik számot rejti a $\\square$, ha $54 - 2 \\cdot \\square = 30$?`,
      options: ['$12$', '$42$', '$15$', '$24$'],
      correctAnswer: 0,
      explanation: `A $2 \\cdot \\square$ a kivonandó: $2 \\cdot \\square = 54 - 30 = 24$, tehát $\\square = 12$. Ellenőrzés: $54 - 2 \\cdot 12 = 30$.`,
      questionTypeBadge: 'Kivonás csapdája',
    },
    {
      id: 'hsz6-e-10',
      question: `Gondoltam egy számra, elosztottam $5$-tel, majd hozzáadtam $4{,}5$-et, és $10$-et kaptam. Melyik számra gondoltam?`,
      options: ['$22{,}5$', '$27{,}5$', '$14{,}5$', '$72{,}5$'],
      correctAnswer: 1,
      explanation: `Visszafelé: $10 - 4{,}5 = 5{,}5$, majd $5{,}5 \\cdot 5 = 27{,}5$. Ellenőrzés: $27{,}5 : 5 + 4{,}5 = 5{,}5 + 4{,}5 = 10$.`,
      questionTypeBadge: 'Visszafelé számolás',
    },
  ],
  medium: [
    {
      id: 'hsz6-m-1',
      question: `Melyik számot rejti a $\\square$, ha $84 : (\\square - 6) = 7$?`,
      options: ['$6$', '$18$', '$12$', '$14$'],
      correctAnswer: 1,
      explanation: `A $(\\square - 6)$ az osztó: $\\square - 6 = 84 : 7 = 12$, innen $\\square = 12 + 6 = 18$. Ellenőrzés: $84 : (18 - 6) = 84 : 12 = 7$.`,
      questionTypeBadge: 'Osztás csapdája',
    },
    {
      id: 'hsz6-m-2',
      question: `Kövesd visszafelé az ábrán látható műveleti láncot! Melyik számból indultunk ki?`,
      options: ['$8$', '$10$', '$6$', '$12$'],
      correctAnswer: 0,
      explanation: `Hátulról visszafelé: $14 \\cdot 2 = 28$, majd $28 + 12 = 40$, végül $40 : 5 = 8$. Ellenőrzés: $(8 \\cdot 5 - 12) : 2 = 28 : 2 = 14$.`,
      questionTypeBadge: 'Műveleti lánc',
      figure: (
        <InverseMachineChain
          startLabel="☐"
          forwardOps={['· 5', '− 12', ': 2']}
          reverseOps={[': 5', '+ 12', '· 2']}
          endValue="14"
          hideUnknown={true}
          maxWidth={440}
        />
      ),
    },
    {
      id: 'hsz6-m-3',
      question: `Ha $2\\triangle + \\square = 37$ és $\\triangle + \\square = 23$, mennyi a **$\\square$** értéke?`,
      options: ['$14$', '$11$', '$9$', '$7$'],
      correctAnswer: 2,
      explanation: `Különbségmódszerrel: $\\triangle = 37 - 23 = 14$. Ezután a második egyenletből $\\square = 23 - 14 = 9$. Ellenőrzés: $2 \\cdot 14 + 9 = 37$.`,
      questionTypeBadge: 'Különbségmódszer',
    },
    {
      id: 'hsz6-m-4',
      question: `Melyik számot rejti a $\\square$, ha $75 - 4 \\cdot (\\square + 2) = 39$?`,
      options: ['$9$', '$11$', '$5$', '$7$'],
      correctAnswer: 3,
      explanation: `A $4 \\cdot (\\square + 2)$ a kivonandó: $4 \\cdot (\\square + 2) = 75 - 39 = 36 \\implies \\square + 2 = 9 \\implies \\square = 7$.`,
      questionTypeBadge: 'Többlépéses nyitott mondat',
    },
    {
      id: 'hsz6-m-5',
      question: `Az ábrán látható alakzatrendszerből határozd meg a **kék kör + zöld négyzet** összegét!`,
      options: ['$13$', '$18$', '$11$', '$15$'],
      correctAnswer: 0,
      explanation: `Az első két sor különbségéből $\\triangle = 34 - 21 = 13$. Az 1. sorból $\\bigcirc = 21 - 13 = 8$. A 3. sorból $13 \\cdot \\square = 65 \\implies \\square = 5$. Összegük: $8 + 5 = 13$.`,
      questionTypeBadge: 'Alakzatrendszer',
      figure: (
        <ShapePuzzleCard
          rows={[
            { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle' }], right: '21' },
            { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle', opAfter: '+' }, { kind: 'triangle' }], right: '34' },
            { left: [{ kind: 'triangle', opAfter: '·' }, { kind: 'square' }], right: '65' },
          ]}
          title=""
          maxWidth={380}
        />
      ),
    },
    {
      id: 'hsz6-m-6',
      question: `A számpiramisban minden tégla az alatta lévő két szám összege. Melyik szám kerül a **jobb alsó** kérdőjel helyére?`,
      options: ['$1$', '$13$', '$7$', '$-1$'],
      correctAnswer: 1,
      explanation: `A második sor jobb téglája: $3 - (-4) = 7$. Innen a jobb alsó tégla: $7 - (-6) = 7 + 6 = 13$. Ellenőrzés: $2 + (-6) = -4$, $-6 + 13 = 7$, $-4 + 7 = 3$.`,
      questionTypeBadge: 'Számpiramis',
      figure: (
        <NumberPyramid
          rows={[
            ['3'],
            ['−4', '?'],
            ['2', '−6', '?'],
          ]}
          maxWidth={320}
        />
      ),
    },
    {
      id: 'hsz6-m-7',
      question: `Melyik számot rejti a $\\square$, ha $2{,}5 \\cdot \\square - 3{,}5 = 9$?`,
      options: ['$4$', '$6$', '$5$', '$3{,}5$'],
      correctAnswer: 2,
      explanation: `$2{,}5 \\cdot \\square = 9 + 3{,}5 = 12{,}5$, innen $\\square = 12{,}5 : 2{,}5 = 5$. Ellenőrzés: $2{,}5 \\cdot 5 - 3{,}5 = 12{,}5 - 3{,}5 = 9$.`,
      questionTypeBadge: 'Tizedes törtes nyitott mondat',
    },
    {
      id: 'hsz6-m-8',
      question: `Ha $x + y = 18$ és $x + 3y = 32$, mennyi az $y$ értéke?`,
      options: ['$14$', '$11$', '$6$', '$7$'],
      correctAnswer: 3,
      explanation: `A második egyenletben két $y$-nal több van, mint az elsőben: $2y = 32 - 18 = 14 \\implies y = 7$.`,
      questionTypeBadge: 'Különbségmódszer',
    },
    {
      id: 'hsz6-m-9',
      question: `A keresztrejtvény-táblában vízszintesen és függőlegesen is igazak a műveletek. Melyik szám kerül a **jobb alsó** kérdőjel helyére?`,
      options: ['$14$', '$7$', '$15$', '$4$'],
      correctAnswer: 0,
      explanation: `Az 1. sorból $-6 + 15 = 9$, a 2. sorból $-3 + 8 = 5$ (és $(-6) \\cdot (-3) = 18$). A jobb szélső oszlopban $9 + 5 = 14$.`,
      questionTypeBadge: 'Keresztrejtvény-tábla',
      figure: (
        <CrossGridPuzzle
          grid={[
            ['−6', '+', '?', '=', '9'],
            ['·', '', '−', '', '+'],
            ['?', '+', '8', '=', '5'],
            ['=', '', '=', '', '='],
            ['18', '', '?', '', '?'],
          ]}
          maxWidth={320}
        />
      ),
    },
    {
      id: 'hsz6-m-10',
      question: `Melyik nyitott mondat megoldása a $\\square = -4$?`,
      options: [
        '$3 \\cdot \\square + 10 = 2$',
        '$20 - 2 \\cdot \\square = 28$',
        '$(\\square + 6) \\cdot 3 = -6$',
        '$\\square : 2 + 5 = 7$',
      ],
      correctAnswer: 1,
      explanation: `Helyettesítsük be a $-4$-et: $20 - 2 \\cdot (-4) = 20 - (-8) = 20 + 8 = 28$, tehát ez az egyenlőség teljesül.`,
      questionTypeBadge: 'Visszahelyettesítés',
    },
  ],
  hard: [
    {
      id: 'hsz6-h-1',
      question: `Tudjuk, hogy $2\\bigcirc + \\triangle = 31$ és $\\bigcirc + 2\\triangle = 26$. Mennyi a $\\bigcirc + \\triangle$ összege?`,
      options: ['$18$', '$19$', '$17$', '$21$'],
      correctAnswer: 1,
      explanation: `Adjuk össze a két egyenletet: $3\\bigcirc + 3\\triangle = 31 + 26 = 57$. Osztunk $3$-mal: $\\bigcirc + \\triangle = 57 : 3 = 19$.`,
      questionTypeBadge: 'Alakzatrendszer',
    },
    {
      id: 'hsz6-h-2',
      question: `Az ábrán látható számpiramisban minden tégla az alatta lévő két szám összege. Melyik szám kerül az **alsó sor közepére**?`,
      options: ['$6$', '$4$', '$12$', '$5$'],
      correctAnswer: 0,
      explanation: `A két szélső szám összege $-4 + 8 = 4$. A középső alsó szám kétszer számít be a csúcsba, ezért $16 - 4 = 12$ a kétszerese, vagyis a középső szám $12 : 2 = 6$. Ellenőrzés: $2 + 14 = 16$.`,
      questionTypeBadge: 'Számpiramis',
      figure: (
        <NumberPyramid
          rows={[
            ['16'],
            ['?', '?'],
            ['−4', '?', '8'],
          ]}
          maxWidth={320}
        />
      ),
    },
    {
      id: 'hsz6-h-3',
      question: `Melyik számot rejti a $\\square$, ha $120 : (2 \\cdot \\square - 6) + 8 = 23$?`,
      options: ['$8$', '$6$', '$7$', '$5$'],
      correctAnswer: 2,
      explanation: `Először $-8$: $120 : (2 \\cdot \\square - 6) = 15$. Majd az osztó: $2 \\cdot \\square - 6 = 120 : 15 = 8$. Innen $2 \\cdot \\square = 14 \\implies \\square = 7$.`,
      questionTypeBadge: 'Többlépéses nyitott mondat',
    },
    {
      id: 'hsz6-h-4',
      question: `Az ábrán látható alakzatrendszerből számítsd ki a **zöld négyzet** értékét!`,
      options: ['$7$', '$15$', '$12$', '$10$'],
      correctAnswer: 3,
      explanation: `Mindhárom egyenletet összeadva $2 \\cdot (\\bigcirc + \\triangle + \\square) = 22 + 17 + 25 = 64$, tehát $\\bigcirc + \\triangle + \\square = 32$. Kivonva az 1. sort: $\\square = 32 - 22 = 10$.`,
      questionTypeBadge: 'Alakzatrendszer',
      figure: (
        <ShapePuzzleCard
          rows={[
            { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'triangle' }], right: '22' },
            { left: [{ kind: 'circle', opAfter: '+' }, { kind: 'square' }], right: '17' },
            { left: [{ kind: 'triangle', opAfter: '+' }, { kind: 'square' }], right: '25' },
          ]}
          title=""
          maxWidth={380}
        />
      ),
    },
    {
      id: 'hsz6-h-5',
      question: `Gondoltam egy számra. Elosztottam $3$-mal, a kapott számhoz hozzáadtam $7$-et, az összeget megszoroztam $4$-gyel, majd kivontam $16$-ot, és pontosan $0$-t kaptam. Melyik számra gondoltam?`,
      options: ['$-9$', '$9$', '$-3$', '$-12$'],
      correctAnswer: 0,
      explanation: `Visszafelé: $0 + 16 = 16$, $16 : 4 = 4$, $4 - 7 = -3$, végül $(-3) \\cdot 3 = -9$. Ellenőrzés: $(-9 : 3 + 7) \\cdot 4 - 16 = 4 \\cdot 4 - 16 = 0$.`,
      questionTypeBadge: 'Visszafelé számolás',
    },
    {
      id: 'hsz6-h-6',
      question: `Ha $3\\triangle + 2\\square = 44$ és $\\triangle + \\square = 17$, mennyi a $\\triangle$ értéke?`,
      options: ['$7$', '$10$', '$11$', '$9$'],
      correctAnswer: 1,
      explanation: `Ha a második egyenletet megduplázzuk, $2\\triangle + 2\\square = 34$. Ezt kivonva az elsőből: $\\triangle = 44 - 34 = 10$. (Ellenőrzés: $\\square = 7$, $3 \\cdot 10 + 2 \\cdot 7 = 44$.)`,
      questionTypeBadge: 'Különbségmódszer',
    },
    {
      id: 'hsz6-h-7',
      question: `A $\\bigcirc$, $\\triangle$ és $\\square$ egy-egy számjegyet jelöl. Tudjuk, hogy $\\bigcirc + \\bigcirc + \\bigcirc = 18$, $\\bigcirc \\cdot \\triangle = 24$ és $\\triangle + \\square = 11$. Mi a $\\bigcirc\\triangle\\square$ háromjegyű szám?`,
      options: ['$638$', '$646$', '$647$', '$467$'],
      correctAnswer: 2,
      explanation: `$\\bigcirc = 18 : 3 = 6$, innen $\\triangle = 24 : 6 = 4$, végül $\\square = 11 - 4 = 7$. A háromjegyű szám tehát a $647$.`,
      questionTypeBadge: 'Számjegyes rejtvény',
    },
    {
      id: 'hsz6-h-8',
      question: `Melyik számot rejti a $\\square$, ha $\\frac{3 \\cdot \\square - 5}{4} = 7$?`,
      options: ['$9$', '$8$', '$13$', '$11$'],
      correctAnswer: 3,
      explanation: `A törtvonal osztást jelent: $3 \\cdot \\square - 5 = 7 \\cdot 4 = 28$. Innen $3 \\cdot \\square = 33$, vagyis $\\square = 11$.`,
      questionTypeBadge: 'Törtes nyitott mondat',
    },
    {
      id: 'hsz6-h-9',
      question: `Ha $x$ és $y$ olyan számok, amelyekre $x - y = 6$ és $x + y = 20$, mennyi az $x \\cdot y$ szorzat értéke?`,
      options: ['$91$', '$84$', '$96$', '$78$'],
      correctAnswer: 0,
      explanation: `Összeadva a két feltételt: $2x = 26 \\implies x = 13$, így $y = 20 - 13 = 7$. Szorzatuk: $13 \\cdot 7 = 91$.`,
      questionTypeBadge: 'Kétismeretlenes rendszer',
    },
    {
      id: 'hsz6-h-10',
      question: `Melyik számot rejti a $\\square$, ha $100 - 2 \\cdot (30 - 3 \\cdot \\square) = 64$?`,
      options: ['$6$', '$4$', '$8$', '$3$'],
      correctAnswer: 1,
      explanation: `Először $2 \\cdot (30 - 3 \\cdot \\square) = 100 - 64 = 36$, majd $30 - 3 \\cdot \\square = 18$. Innen $3 \\cdot \\square = 30 - 18 = 12 \\implies \\square = 4$.`,
      questionTypeBadge: 'Többlépéses nyitott mondat',
    },
  ],
  cheatSheets: [
    {
      title: 'Nyitott mondatok visszafejtése',
      items: [
        'Mindig a műveleti sorrendben legkésőbbi (legkülső) művelettel kezdjük a visszafejtést!',
        'Kivonandó és osztó csapda: ha a − vagy a : jel UTÁN áll az ismeretlen blokk (pl. 54 − 2 · ☐ = 30), akkor kivonással / osztással kapjuk meg (2 · ☐ = 54 − 30).',
        'A törtvonal láthatatlan zárójel: (3 · ☐ − 5) / 4 = 7 → 3 · ☐ − 5 = 28.',
      ],
    },
    {
      title: 'Különbségmódszer és behelyettesítés',
      items: [
        'Ha nincs egyféle alakzatot tartalmazó sor, hasonlíts össze két sort: (2▲ + ■) − (▲ + ■) = ▲.',
        'Ha három páros összeg adott (● + ▲, ● + ■, ▲ + ■), add össze mindhármat és felezd meg: így megkapod ● + ▲ + ■ értékét!',
        'Alakzatok helyére betűket írva (▲ = x, ■ = y) valódi egyenletrendszert kapsz.',
      ],
    },
    {
      title: 'Ellenőrzés és piramisok',
      items: [
        'A kapott megoldást MINDIG helyettesítsd vissza az eredeti nyitott mondatba vagy minden egyenletsorba!',
        'Háromsoros piramisban az alsó középső elem kétszer számít bele a csúcsba.',
        'Negatív számoknál figyelj az előjelekre: 60 − (−23) = 83.',
      ],
    },
  ],
};
