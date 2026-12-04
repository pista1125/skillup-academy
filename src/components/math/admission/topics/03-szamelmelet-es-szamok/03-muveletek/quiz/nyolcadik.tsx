import type { PracticeQuizSet } from '../../../../types';
import {
  IntegerNumberLine,
  NumberPyramid,
  OperationTableGrid,
  OrderStepsLadder,
  SignRulesBox,
} from '../figures';

/**
 * 3.3 Műveletek, műveleti sorrend, egész számok – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * Egész számok szorzása és osztása, előjelszabályok, összetett műveleti sorrend (hatvány, abszolút érték,
 * törtvonal, egymásba ágyazott zárójelek), kiemelés/disztributivitás, felvételi feladatok.
 */
export const muveletekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'muv8-e-1',
      question: `Mennyi a $(-6) \\cdot (-7)$ szorzat értéke?`,
      options: ['$-42$', '$42$', '$-13$', '$13$'],
      correctAnswer: 1,
      explanation: `Két negatív szám szorzata pozitív: $(-6) \\cdot (-7) = +42$.`,
      questionTypeBadge: 'Előjeles szorzás',
      figure: <SignRulesBox mode="mul" maxWidth={350} />,
    },
    {
      id: 'muv8-e-2',
      question: `Mennyi a $(-48) : 6$ hányados?`,
      options: ['$-8$', '$8$', '$-42$', '$-6$'],
      correctAnswer: 0,
      explanation: `Különböző előjelű számok hányadosa negatív: $-(48 : 6) = -8$.`,
      questionTypeBadge: 'Előjeles osztás',
    },
    {
      id: 'muv8-e-3',
      question: `Számítsd ki: $(-2) \\cdot (-3) \\cdot (-5)$!`,
      options: ['$30$', '$-10$', '$-30$', '$10$'],
      correctAnswer: 2,
      explanation: `Három (páratlan sok) negatív tényező szorzata negatív: $-(2 \\cdot 3 \\cdot 5) = -30$.`,
      questionTypeBadge: 'Előjeles szorzás',
    },
    {
      id: 'muv8-e-4',
      question: `Mennyi a $-2^4 + (-3)^2$ kifejezés értéke?`,
      options: ['$25$', '$7$', '$-25$', '$-7$'],
      correctAnswer: 3,
      explanation: `$-2^4 = -(2^4) = -16$ (nincs zárójel!), míg $(-3)^2 = +9$. Összegük: $-16 + 9 = -7$.`,
      questionTypeBadge: 'Hatvány és előjel',
    },
    {
      id: 'muv8-e-5',
      question: `Számítsd ki: $24 : (-4) \\cdot (-2)$!`,
      options: ['$3$', '$-3$', '$12$', '$-12$'],
      correctAnswer: 2,
      explanation: `Az osztás és a szorzás azonos rangú, ezért balról jobbra haladunk: $24 : (-4) = -6$, majd $(-6) \\cdot (-2) = +12$.`,
      questionTypeBadge: 'Műveleti sorrend',
      figure: <OrderStepsLadder level="68" maxWidth={350} />,
    },
    {
      id: 'muv8-e-6',
      question: `Mennyi a $15 - (-9) : 3$ kifejezés értéke?`,
      options: ['$8$', '$12$', '$-8$', '$18$'],
      correctAnswer: 3,
      explanation: `Először az osztás: $(-9) : 3 = -3$. Utána a kivonás: $15 - (-3) = 15 + 3 = 18$.`,
      questionTypeBadge: 'Műveleti sorrend',
    },
    {
      id: 'muv8-e-7',
      question: `Mennyi a $\\lvert -12 \\rvert : (-4)$ művelet eredménye?`,
      options: ['$-3$', '$3$', '$-8$', '$8$'],
      correctAnswer: 0,
      explanation: `$\\lvert -12 \\rvert = 12$, így $12 : (-4) = -3$.`,
      questionTypeBadge: 'Abszolút érték',
    },
    {
      id: 'muv8-e-8',
      question: `Számold ki ügyesen: $27 \\cdot 63 + 27 \\cdot 37$!`,
      options: ['$270$', '$2700$', '$5400$', '$27\\,000$'],
      correctAnswer: 1,
      explanation: `Kiemeljük a $27$-et: $27 \\cdot (63 + 37) = 27 \\cdot 100 = 2700$.`,
      questionTypeBadge: 'Kiemelés',
    },
    {
      id: 'muv8-e-9',
      question: `Számítsd ki: $(-36) : (-9) + (-5)$!`,
      options: ['$-9$', '$-1$', '$1$', '$9$'],
      correctAnswer: 1,
      explanation: `$(-36) : (-9) = +4$, majd $4 + (-5) = -1$.`,
      questionTypeBadge: 'Műveleti sorrend',
    },
    {
      id: 'muv8-e-10',
      question: `Melyik kifejezés értéke **pozitív**?`,
      options: [
        '$(-2)^3 \\cdot (-5)$',
        '$(-2)^4 \\cdot (-5)$',
        '$(-2) \\cdot (-3) \\cdot (-4)$',
        '$-2^4 \\cdot 3$',
      ],
      correctAnswer: 0,
      explanation: `$(-2)^3 = -8$, és $(-8) \\cdot (-5) = +40 > 0$. A többi értéke negatív ($-80$, $-24$, illetve $-48$).`,
      questionTypeBadge: 'Előjelvizsgálat',
    },
  ],
  medium: [
    {
      id: 'muv8-m-1',
      question: `Számítsd ki: $[(-15) : 3 + (-2)^3] \\cdot (-4)$!`,
      options: ['$-52$', '$52$', '$12$', '$-12$'],
      correctAnswer: 1,
      explanation: `$(-15) : 3 = -5$ és $(-2)^3 = -8$. A szögletes zárójel: $-5 + (-8) = -13$. Végül $(-13) \\cdot (-4) = +52$.`,
      questionTypeBadge: 'Összetett kifejezés',
      figure: <OrderStepsLadder level="68" maxWidth={350} />,
    },
    {
      id: 'muv8-m-2',
      question: `Mennyi a $(-18) - 3 \\cdot (-7) + \\lvert -10 \\rvert$ kifejezés értéke?`,
      options: ['$-29$', '$-7$', '$13$', '$3$'],
      correctAnswer: 2,
      explanation: `$3 \\cdot (-7) = -21$ és $\\lvert -10 \\rvert = 10$. Így $(-18) - (-21) + 10 = -18 + 21 + 10 = 13$.`,
      questionTypeBadge: 'Műveleti sorrend',
    },
    {
      id: 'muv8-m-3',
      question: `Számold ki ügyesen: $35 \\cdot (-18) + 35 \\cdot 28$!`,
      options: ['$350$', '$-350$', '$1610$', '$35$'],
      correctAnswer: 0,
      explanation: `Kiemeljük a $35$-öt: $35 \\cdot (-18 + 28) = 35 \\cdot 10 = 350$.`,
      questionTypeBadge: 'Kiemelés',
    },
    {
      id: 'muv8-m-4',
      question: `Mennyi a $(-1)^{2025} + (-1)^{2026} - (-2)^3$ kifejezés értéke?`,
      options: ['$-8$', '$10$', '$-6$', '$8$'],
      correctAnswer: 3,
      explanation: `$(-1)^{2025} = -1$ (páratlan kitevő), $(-1)^{2026} = +1$ (páros kitevő), és $(-2)^3 = -8$. Így $-1 + 1 - (-8) = 0 + 8 = 8$.`,
      questionTypeBadge: 'Hatvány és előjel',
    },
    {
      id: 'muv8-m-5',
      question: `Melyik számot rejti a $\\square$, ha $(-14) - 5 \\cdot \\square = 21$?`,
      options: ['$7$', '$-7$', '$-5$', '$5$'],
      correctAnswer: 1,
      explanation: `$-5 \\cdot \\square = 21 - (-14) = 35 \\implies \\square = 35 : (-5) = -7$. Ellenőrzés: $(-14) - 5 \\cdot (-7) = -14 + 35 = 21$.`,
      questionTypeBadge: 'Hiányzó szám',
    },
    {
      id: 'muv8-m-6',
      question: `Számítsd ki a tört értékét: $\\dfrac{(-12) \\cdot 3 + 6}{(-5) \\cdot 2}$!`,
      options: ['$-3$', '$-4$', '$3$', '$4$'],
      correctAnswer: 2,
      explanation: `A számláló: $-36 + 6 = -30$. A nevező: $-10$. A hányados: $(-30) : (-10) = 3$.`,
      questionTypeBadge: 'Törtvonalas kifejezés',
    },
    {
      id: 'muv8-m-7',
      question: `A szorzótáblázatban a belső mezők a sor és az oszlop fejlécének szorzatai. Melyik szám kerül a **jobb alsó** kérdőjel helyére?`,
      options: ['$-15$', '$15$', '$-10$', '$10$'],
      correctAnswer: 0,
      explanation: `Az első sorból $4 \\cdot ? = 24 \\implies$ a középső oszlop $6$. A második sorból $? \\cdot 6 = -18 \\implies$ a második sor fejléce $-3$. Így a jobb alsó mező $(-3) \\cdot 5 = -15$.`,
      questionTypeBadge: 'Műveleti táblázat',
      figure: (
        <OperationTableGrid
          opSymbol="·"
          headersTop={['−3', '?', '5']}
          headersLeft={['4', '?']}
          cells={[
            ['−12', '24', '20'],
            ['?', '−18', '?'],
          ]}
          maxWidth={300}
        />
      ),
    },
    {
      id: 'muv8-m-8',
      question: `Számold ki ügyesen: $49 \\cdot 98 + 49 \\cdot 2 - 900$!`,
      options: ['$4900$', '$4000$', '$3900$', '$4100$'],
      correctAnswer: 1,
      explanation: `Kiemeléssel: $49 \\cdot (98 + 2) - 900 = 49 \\cdot 100 - 900 = 4900 - 900 = 4000$.`,
      questionTypeBadge: 'Kiemelés',
    },
    {
      id: 'muv8-m-9',
      question: `Az ábrán a $6$-ról indulva $15$-öt ugrunk balra. Melyik számmal kell **megszorozni** a célpontot, hogy $+36$-ot kapjunk?`,
      options: ['$4$', '$-6$', '$6$', '$-4$'],
      correctAnswer: 3,
      explanation: `A célpont $6 - 15 = -9$. Mivel $(-9) \\cdot (-4) = +36$, a keresett szorzó $-4$.`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <IntegerNumberLine
          from={-12}
          to={8}
          step={2}
          start={6}
          jump={-15}
          hideResult={true}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'muv8-m-10',
      question: `Mennyi a $28 - 4 \\cdot \\lvert 3 - 8 \\rvert + (-6) : 2$ kifejezés értéke?`,
      options: ['$5$', '$45$', '$-5$', '$11$'],
      correctAnswer: 0,
      explanation: `$\\lvert 3 - 8 \\rvert = \\lvert -5 \\rvert = 5$, így $4 \\cdot 5 = 20$, és $(-6) : 2 = -3$. Végül $28 - 20 - 3 = 5$.`,
      questionTypeBadge: 'Műveleti sorrend',
    },
  ],
  hard: [
    {
      id: 'muv8-h-1',
      question: `Számítsd ki: $[(-24) : (-6) - (-3)^2] \\cdot \\lvert -4 \\rvert - (-15)$!`,
      options: ['$-35$', '$-5$', '$5$', '$35$'],
      correctAnswer: 1,
      explanation: `$(-24) : (-6) = 4$ és $(-3)^2 = 9$, így a szögletes zárójel $4 - 9 = -5$. Utána $(-5) \\cdot 4 = -20$, végül $-20 - (-15) = -20 + 15 = -5$.`,
      questionTypeBadge: 'Összetett kifejezés',
    },
    {
      id: 'muv8-h-2',
      question: `Mennyi az $1 - 2 + 3 - 4 + 5 - 6 + \\dots + 99 - 100$ összeg értéke?`,
      options: ['$-100$', '$50$', '$-50$', '$0$'],
      correctAnswer: 2,
      explanation: `Párosítsuk kettesével: $(1 - 2) + (3 - 4) + \\dots + (99 - 100)$. Minden pár értéke $-1$, és $100 : 2 = 50$ pár van, tehát $50 \\cdot (-1) = -50$.`,
      questionTypeBadge: 'Ügyes csoportosítás',
    },
    {
      id: 'muv8-h-3',
      question: `Ebben a számpiramisban minden tégla az alatta lévő két szám **szorzata**. Melyik szám kerül a **jobb alsó** kérdőjel helyére?`,
      options: ['$3$', '$-6$', '$6$', '$-3$'],
      correctAnswer: 3,
      explanation: `A második sor jobb téglája: $(-24) : (-4) = 6$. A harmadik sor középső téglája: $(-4) : 2 = -2$. Így a jobb alsó tégla: $6 : (-2) = -3$.`,
      questionTypeBadge: 'Számpiramis',
      figure: (
        <NumberPyramid
          rows={[
            ['−24'],
            ['−4', '?'],
            ['2', '?', '?'],
          ]}
          ruleLabel="Minden tégla az alatta lévő két szám szorzata"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'muv8-h-4',
      question: `Számold ki ügyesen: $19 \\cdot (-27) + 19 \\cdot 47 - 29 \\cdot 20$!`,
      options: ['$-200$', '$200$', '$-100$', '$960$'],
      correctAnswer: 0,
      explanation: `Az első két tagból kiemeljük a $19$-et: $19 \\cdot (-27 + 47) - 29 \\cdot 20 = 19 \\cdot 20 - 29 \\cdot 20 = (19 - 29) \\cdot 20 = (-10) \\cdot 20 = -200$.`,
      questionTypeBadge: 'Kiemelés',
    },
    {
      id: 'muv8-h-5',
      question: `Két nem nulla egész szám **szorzata** $-36$, a **hányadosuk** pedig $-4$. Mennyi a két szám **összegének abszolút értéke**?`,
      options: ['$15$', '$9$', '$12$', '$6$'],
      correctAnswer: 1,
      explanation: `A feltételeknek a $12$ és a $-3$ (vagy a $-12$ és a $3$) felel meg, hiszen $12 \\cdot (-3) = -36$ és $12 : (-3) = -4$. Összegük $9$ vagy $-9$, amelynek abszolút értéke mindkét esetben $9$.`,
      questionTypeBadge: 'Logikai feladat',
    },
    {
      id: 'muv8-h-6',
      question: `Számítsd ki a tört értékét: $\\dfrac{(-3)^3 - (-5)^2}{(-2)^2 + 9}$!`,
      options: ['$4$', '$-2$', '$-4$', '$2$'],
      correctAnswer: 2,
      explanation: `$(-3)^3 = -27$ és $(-5)^2 = +25$, így a számláló $-27 - 25 = -52$. A nevező $4 + 9 = 13$. Végül $(-52) : 13 = -4$.`,
      questionTypeBadge: 'Törtvonalas kifejezés',
    },
    {
      id: 'muv8-h-7',
      question: `Mely műveleti jeleket kell sorrendben a $\\bigcirc$ helyére írni, hogy a $(-6) \\bigcirc (-2) \\bigcirc 4 = 16$ egyenlőség igaz legyen?`,
      options: ['$:$ és $+$', '$-$ és $\\cdot$', '$+$ és $\\cdot$', '$\\cdot$ és $+$'],
      correctAnswer: 3,
      explanation: `$(-6) \\cdot (-2) + 4 = 12 + 4 = 16$. A többi jelpárral sorrendben $7$, $2$ és $-14$ adódna.`,
      questionTypeBadge: 'Műveleti jelek',
    },
    {
      id: 'muv8-h-8',
      question: `Egy $20$ kérdéses versenyen minden helyes válasz $+5$ pontot, minden hibás válasz $-2$ pontot ér, a kihagyott kérdés $0$ pont. Dani $13$ kérdésre jól, $5$-re rosszul válaszolt, $2$-t kihagyott. Hány pontot szerzett?`,
      options: ['$55$', '$75$', '$65$', '$51$'],
      correctAnswer: 0,
      explanation: `$13 \\cdot 5 + 5 \\cdot (-2) + 2 \\cdot 0 = 65 - 10 + 0 = 55$ pont.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'muv8-h-9',
      question: `Ha $a = -3$ és $b = -4$, mennyi az $a^2 - b^2 + 2 \\cdot a \\cdot b$ kifejezés értéke?`,
      options: ['$49$', '$17$', '$-31$', '$-1$'],
      correctAnswer: 1,
      explanation: `$(-3)^2 - (-4)^2 + 2 \\cdot (-3) \\cdot (-4) = 9 - 16 + 24 = -7 + 24 = 17$.`,
      questionTypeBadge: 'Behelyettesítés',
    },
    {
      id: 'muv8-h-10',
      question: `A szorzótáblázatban a belső mezők a sor és az oszlop fejlécének szorzatai. Melyik szám kerül a **második sor középső** kérdőjele helyére?`,
      options: ['$20$', '$-15$', '$-20$', '$15$'],
      correctAnswer: 2,
      explanation: `Az első oszlopból $? \\cdot (-6) = 18 \\implies$ az első sor fejléce $-3$. Innen a középső oszlop fejléce: $(-12) : (-3) = 4$. Tehát a második sor középső mezője $(-5) \\cdot 4 = -20$.`,
      questionTypeBadge: 'Műveleti táblázat',
      figure: (
        <OperationTableGrid
          opSymbol="·"
          headersTop={['−6', '?', '5']}
          headersLeft={['?', '−5']}
          cells={[
            ['18', '−12', '?'],
            ['30', '?', '−25'],
          ]}
          maxWidth={300}
        />
      ),
    },
  ],
  cheatSheets: [
    {
      title: 'Műveleti sorrend',
      items: [
        '1. Zárójelek belülről kifelé: ( ), majd [ ]. A törtvonal láthatatlan zárójel!',
        '2. Hatványozás: (−3)² = +9, de −3² = −9.',
        '3. Szorzás és osztás balról jobbra.',
        '4. Összeadás és kivonás balról jobbra.',
      ],
    },
    {
      title: 'Előjelszabályok',
      items: [
        'Szorzás / osztás: azonos előjelek → +, különböző előjelek → −.',
        'Több tényezőnél: páros sok negatív → +, páratlan sok negatív → −.',
        'Zárójel előtti mínusz minden belső előjelet megfordít: −(−a + b) = +a − b.',
      ],
    },
    {
      title: 'Abszolút érték és ellentett',
      items: [
        '|a| a 0-tól mért távolság (sosem negatív): |−7| = 7, |0| = 0.',
        'Két szám távolsága: a nagyobb és a kisebb különbsége, |a − b|.',
      ],
    },
    {
      title: 'Ügyes számolás és kiemelés',
      items: [
        'Disztributivitás: a · b + a · c = a · (b + c).',
        'Figyelj az 1-esre: 45 · 99 + 45 = 45 · (99 + 1) = 4500.',
        'Párosítás: (1 − 2) + (3 − 4) + … minden pár értéke −1.',
      ],
    },
  ],
};
