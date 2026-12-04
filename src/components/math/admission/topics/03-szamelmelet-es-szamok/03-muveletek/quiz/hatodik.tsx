import type { PracticeQuizSet } from '../../../../types';
import {
  IntegerNumberLine,
  NumberPyramid,
  OperationTableGrid,
  OrderStepsLadder,
  SignRulesBox,
} from '../figures';

/**
 * 3.3 Műveletek, műveleti sorrend, egész számok – gyakorló kvíz a 6. osztályosoknak ('6-osztaly').
 * Kerek és szögletes zárójelek, negatív számok értelmezése és számegyenese, ellentett,
 * abszolút érték, egész számok összeadása és kivonása, ügyes számolás, számpiramis.
 */
export const muveletekQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'muv6-e-1',
      question: `Mennyi a $(-7) + (-5)$ művelet eredménye?`,
      options: ['$-12$', '$-2$', '$2$', '$12$'],
      correctAnswer: 0,
      explanation: `Két negatív szám összege negatív, az abszolút értékeket összeadjuk: $-(7 + 5) = -12$.`,
      questionTypeBadge: 'Egész számok összeadása',
    },
    {
      id: 'muv6-e-2',
      question: `Mennyi a $(-9) + 4$ kifejezés értéke?`,
      options: ['$-13$', '$-5$', '$5$', '$13$'],
      correctAnswer: 1,
      explanation: `A $-9$-ről indulva $4$-et lépünk jobbra a számegyenesen, így $-5$-re érkezünk.`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <IntegerNumberLine
          from={-10}
          to={4}
          step={2}
          start={-9}
          jump={4}
          hideResult={true}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'muv6-e-3',
      question: `Számítsd ki: $8 - (-6)$!`,
      options: ['$2$', '$-14$', '$14$', '$-2$'],
      correctAnswer: 2,
      explanation: `Két mínusz egymás mellett összeadássá válik: $8 - (-6) = 8 + 6 = 14$.`,
      questionTypeBadge: 'Egész számok kivonása',
    },
    {
      id: 'muv6-e-4',
      question: `Mennyi a $-11$ **ellentettje**?`,
      options: ['$-11$', '$0$', '$1$', '$11$'],
      correctAnswer: 3,
      explanation: `Az ellentett a számegyenes túloldalán, a $0$-tól ugyanakkora távolságra álló szám: a $-11$ ellentettje $+11$ (vagyis $11$).`,
      questionTypeBadge: 'Ellentett',
    },
    {
      id: 'muv6-e-5',
      question: `Mennyi a $\\lvert -15 \\rvert$ abszolút érték?`,
      options: ['$15$', '$-15$', '$0$', '$14$'],
      correctAnswer: 0,
      explanation: `Az abszolút érték a $0$-tól mért távolság, ezért sosem negatív: $\\lvert -15 \\rvert = 15$.`,
      questionTypeBadge: 'Abszolút érték',
    },
    {
      id: 'muv6-e-6',
      question: `Melyik a **legkisebb** az alábbi számok közül: $-3$; $-9$; $0$; $-1$?`,
      options: ['$-3$', '$-9$', '$0$', '$-1$'],
      correctAnswer: 1,
      explanation: `A számegyenesen a $-9$ áll legbalrább, ezért $-9 < -3 < -1 < 0$.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'muv6-e-7',
      question: `Számítsd ki: $36 - [18 - (10 - 4)]$!`,
      options: ['$12$', '$28$', '$24$', '$4$'],
      correctAnswer: 2,
      explanation: `Belülről kifelé haladunk: $10 - 4 = 6$, majd $[18 - 6] = 12$, végül $36 - 12 = 24$.`,
      questionTypeBadge: 'Zárójelek',
      figure: <OrderStepsLadder level="68" maxWidth={350} />,
    },
    {
      id: 'muv6-e-8',
      question: `Mennyi a $48 : 4 \\cdot 3$ kifejezés értéke?`,
      options: ['$4$', '$16$', '$12$', '$36$'],
      correctAnswer: 3,
      explanation: `Az osztás és a szorzás azonos rangú, ezért balról jobbra számolunk: $48 : 4 = 12$, majd $12 \\cdot 3 = 36$.`,
      questionTypeBadge: 'Műveleti sorrend',
    },
    {
      id: 'muv6-e-9',
      question: `Reggel $-4\\ ^\\circ\\text{C}$ volt, délutánra $9\\ ^\\circ\\text{C}$-ot emelkedett a hőmérséklet. Hány fok volt délután?`,
      options: ['$+5\\ ^\\circ\\text{C}$', '$+13\\ ^\\circ\\text{C}$', '$-13\\ ^\\circ\\text{C}$', '$-5\\ ^\\circ\\text{C}$'],
      correctAnswer: 0,
      explanation: `$-4 + 9 = +5\\ ^\\circ\\text{C}$. (Előbb $4$-et melegszik $0$-ig, majd még $5$-öt $+5$-ig.)`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'muv6-e-10',
      question: `Mennyi a $25 \\cdot 19 \\cdot 4$ szorzat értéke?`,
      options: ['$190$', '$1900$', '$760$', '$1925$'],
      correctAnswer: 1,
      explanation: `Ügyes csoportosítással: $(25 \\cdot 4) \\cdot 19 = 100 \\cdot 19 = 1900$.`,
      questionTypeBadge: 'Ügyes számolás',
    },
  ],
  medium: [
    {
      id: 'muv6-m-1',
      question: `Számítsd ki: $(-14) - (-9) + (-5)$!`,
      options: ['$-10$', '$-28$', '$0$', '$-18$'],
      correctAnswer: 0,
      explanation: `A zárójelek felbontása után: $-14 + 9 - 5 = -5 - 5 = -10$.`,
      questionTypeBadge: 'Előjelek',
      figure: <SignRulesBox mode="paren" maxWidth={360} />,
    },
    {
      id: 'muv6-m-2',
      question: `Mennyi az $50 - [22 - (15 - 8)] \\cdot 2$ kifejezés értéke?`,
      options: ['$70$', '$20$', '$30$', '$10$'],
      correctAnswer: 1,
      explanation: `$15 - 8 = 7$, $[22 - 7] = 15$. Ezután a szorzás: $15 \\cdot 2 = 30$, végül $50 - 30 = 20$.`,
      questionTypeBadge: 'Műveleti sorrend',
      figure: <OrderStepsLadder level="68" maxWidth={350} />,
    },
    {
      id: 'muv6-m-3',
      question: `Mennyi a $\\lvert -8 \\rvert - \\lvert 3 - 10 \\rvert$ kifejezés értéke?`,
      options: ['$-1$', '$15$', '$1$', '$-15$'],
      correctAnswer: 2,
      explanation: `$\\lvert -8 \\rvert = 8$, és $3 - 10 = -7$, tehát $\\lvert -7 \\rvert = 7$. Végül $8 - 7 = 1$.`,
      questionTypeBadge: 'Abszolút érték',
    },
    {
      id: 'muv6-m-4',
      question: `Mekkora a $-7$ és a $+5$ számok **távolsága** a számegyenesen?`,
      options: ['$2$', '$-12$', '$-2$', '$12$'],
      correctAnswer: 3,
      explanation: `A távolság a nagyobb és a kisebb különbsége: $5 - (-7) = 5 + 7 = 12$ egység.`,
      questionTypeBadge: 'Távolság',
    },
    {
      id: 'muv6-m-5',
      question: `A számpiramisban minden tégla az alatta lévő két szám összege. Melyik szám kerül a **jobb alsó** kérdőjel helyére?`,
      options: ['$12$', '$2$', '$7$', '$-2$'],
      correctAnswer: 0,
      explanation: `A második sor jobb téglája: $4 - (-3) = 7$. Így a jobb alsó tégla: $7 - (-5) = 7 + 5 = 12$.`,
      questionTypeBadge: 'Számpiramis',
      figure: (
        <NumberPyramid
          rows={[
            ['4'],
            ['−3', '?'],
            ['2', '−5', '?'],
          ]}
          maxWidth={300}
        />
      ),
    },
    {
      id: 'muv6-m-6',
      question: `Számítsd ki: $18 - (11 - 15) + (-6)$!`,
      options: ['$8$', '$16$', '$-4$', '$14$'],
      correctAnswer: 1,
      explanation: `A zárójelen belül $11 - 15 = -4$. Behelyettesítve: $18 - (-4) - 6 = 18 + 4 - 6 = 16$.`,
      questionTypeBadge: 'Zárójelek',
    },
    {
      id: 'muv6-m-7',
      question: `Melyik számot rejti a $\\square$, ha $(-8) + \\square = 5$?`,
      options: ['$-3$', '$3$', '$13$', '$-13$'],
      correctAnswer: 2,
      explanation: `$\\square = 5 - (-8) = 5 + 8 = 13$. Ellenőrzés: $(-8) + 13 = 5$.`,
      questionTypeBadge: 'Hiányzó szám',
    },
    {
      id: 'muv6-m-8',
      question: `Számold ki ügyesen: $43 \\cdot 72 + 43 \\cdot 28$!`,
      options: ['$430$', '$43\\,000$', '$8600$', '$4300$'],
      correctAnswer: 3,
      explanation: `Kiemeljük a közös $43$-as szorzótényezőt: $43 \\cdot (72 + 28) = 43 \\cdot 100 = 4300$.`,
      questionTypeBadge: 'Kiemelés',
    },
    {
      id: 'muv6-m-9',
      question: `A számegyenesen a $-8$-ról indulunk, és $+13$-at ugrunk jobbra (lásd az ábrát). Melyik számra érkezünk?`,
      options: ['$5$', '$-5$', '$21$', '$-21$'],
      correctAnswer: 0,
      explanation: `$-8 + 13 = 5$. (Előbb $8$-at lépünk a $0$-ig, majd még $5$-öt jobbra.)`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <IntegerNumberLine
          from={-10}
          to={8}
          step={2}
          start={-8}
          jump={13}
          hideResult={true}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'muv6-m-10',
      question: `Egy tengeralattjáró $-120\\ \\text{m}$ mélységben volt. Felemelkedett $45$ métert, majd lesüllyedt $30$ métert. Milyen mélységben van most?`,
      options: ['$-135\\ \\text{m}$', '$-105\\ \\text{m}$', '$-45\\ \\text{m}$', '$-195\\ \\text{m}$'],
      correctAnswer: 1,
      explanation: `$-120 + 45 - 30 = -75 - 30 = -105\\ \\text{m}$.`,
      questionTypeBadge: 'Szöveges feladat',
    },
  ],
  hard: [
    {
      id: 'muv6-h-1',
      question: `Számítsd ki: $32 - [19 - (6 - 14)] + \\lvert -9 + 4 \\rvert$!`,
      options: ['$16$', '$0$', '$10$', '$20$'],
      correctAnswer: 2,
      explanation: `$6 - 14 = -8$, ezért $[19 - (-8)] = 19 + 8 = 27$. Az abszolút érték $\\lvert -5 \\rvert = 5$. Így $32 - 27 + 5 = 10$.`,
      questionTypeBadge: 'Összetett kifejezés',
    },
    {
      id: 'muv6-h-2',
      question: `A számpiramisban minden tégla az alatta lévő két szám összege. Melyik szám kerül a **jobb alsó** kérdőjel helyére?`,
      options: ['$5$', '$1$', '$-1$', '$9$'],
      correctAnswer: 0,
      explanation: `A második sor bal téglája: $-5 - 3 = -8$. A harmadik sor középső téglája: $-8 - (-6) = -2$. Így a jobb alsó tégla: $3 - (-2) = 5$.`,
      questionTypeBadge: 'Számpiramis',
      figure: (
        <NumberPyramid
          rows={[
            ['−5'],
            ['?', '3'],
            ['−6', '?', '?'],
          ]}
          maxWidth={300}
        />
      ),
    },
    {
      id: 'muv6-h-3',
      question: `Melyik számot rejti a $\\square$, ha $12 - (\\square - 7) = 25$?`,
      options: ['$20$', '$-6$', '$6$', '$-20$'],
      correctAnswer: 1,
      explanation: `A zárójel értéke $\\square - 7 = 12 - 25 = -13$. Innen $\\square = -13 + 7 = -6$. Ellenőrzés: $12 - (-6 - 7) = 12 - (-13) = 25$.`,
      questionTypeBadge: 'Hiányzó szám',
    },
    {
      id: 'muv6-h-4',
      question: `Az összeadótáblázatban a belső mezők a sor és az oszlop fejlécének összegei. Melyik szám kerül a **jobb alsó** kérdőjel helyére?`,
      options: ['$-4$', '$4$', '$12$', '$-12$'],
      correctAnswer: 3,
      explanation: `Az első sorból $5 + ? = -3 \\implies$ a jobb oldali oszlopfejléc $-8$. A második sorból $? + 7 = 3 \\implies$ a második sor fejléce $-4$. Így a jobb alsó mező: $-4 + (-8) = -12$.`,
      questionTypeBadge: 'Műveleti táblázat',
      figure: (
        <OperationTableGrid
          opSymbol="+"
          headersTop={['−4', '7', '?']}
          headersLeft={['5', '?']}
          cells={[
            ['1', '12', '−3'],
            ['?', '3', '?'],
          ]}
          maxWidth={300}
        />
      ),
    },
    {
      id: 'muv6-h-5',
      question: `Két egész szám összege $-6$, az egyik szám pedig $+9$. Mennyi a nagyobbik és a kisebbik szám **különbsége**?`,
      options: ['$24$', '$6$', '$-24$', '$15$'],
      correctAnswer: 0,
      explanation: `A másik szám: $-6 - 9 = -15$. A nagyobbik ($+9$) és a kisebbik ($-15$) különbsége: $9 - (-15) = 9 + 15 = 24$.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'muv6-h-6',
      question: `Számold ki ügyesen: $38 \\cdot 67 + 38 \\cdot 33 - 800$!`,
      options: ['$3800$', '$3000$', '$300$', '$3100$'],
      correctAnswer: 1,
      explanation: `Kiemeléssel: $38 \\cdot (67 + 33) - 800 = 38 \\cdot 100 - 800 = 3800 - 800 = 3000$.`,
      questionTypeBadge: 'Kiemelés',
    },
    {
      id: 'muv6-h-7',
      question: `Egy számsorozat minden tagja $4$-gyel kisebb az előzőnél. Az első tag $10$. Mennyi a sorozat **6. tagja**?`,
      options: ['$-6$', '$-14$', '$-10$', '$-2$'],
      correctAnswer: 2,
      explanation: `A sorozat tagjai: $10$; $6$; $2$; $-2$; $-6$; $-10$. Tehát a 6. tag $-10$.`,
      questionTypeBadge: 'Sorozat',
    },
    {
      id: 'muv6-h-8',
      question: `Hány olyan **egész szám** van, amelynek az abszolút értéke **kisebb $5$-nél**?`,
      options: ['$4$', '$8$', '$10$', '$9$'],
      correctAnswer: 3,
      explanation: `A $-4, -3, -2, -1, 0, 1, 2, 3, 4$ számok felelnek meg, vagyis összesen $9$ egész szám (a $0$-t ne felejtsd ki!).`,
      questionTypeBadge: 'Abszolút érték',
    },
    {
      id: 'muv6-h-9',
      question: `Mennyi az $1 - 3 + 5 - 7 + 9 - 11 + 13 - 15 + 17 - 19$ kifejezés értéke?`,
      options: ['$-10$', '$10$', '$-8$', '$-12$'],
      correctAnswer: 0,
      explanation: `Párosítsuk kettesével: $(1 - 3) + (5 - 7) + (9 - 11) + (13 - 15) + (17 - 19)$. Minden pár értéke $-2$, és $5$ pár van: $-2 - 2 - 2 - 2 - 2 = -10$.`,
      questionTypeBadge: 'Ügyes csoportosítás',
    },
    {
      id: 'muv6-h-10',
      question: `Két szám távolsága a számegyenesen $14$. A nagyobbik szám $+5$. Melyik a kisebbik szám?`,
      options: ['$-19$', '$-9$', '$9$', '$-11$'],
      correctAnswer: 1,
      explanation: `A $+5$-től $14$-et lépünk balra: $5 - 14 = -9$. Ellenőrzés: $5 - (-9) = 14$.`,
      questionTypeBadge: 'Számegyenes',
      figure: (
        <IntegerNumberLine
          from={-12}
          to={6}
          step={2}
          start={5}
          jump={-14}
          hideResult={true}
          maxWidth={380}
        />
      ),
    },
  ],
  cheatSheets: [
    {
      title: 'Műveleti sorrend',
      items: [
        '1. Zárójelek belülről kifelé: előbb ( ), aztán [ ].',
        '2. Hatványozás, majd szorzás és osztás balról jobbra.',
        '3. Összeadás és kivonás balról jobbra.',
      ],
    },
    {
      title: 'Ellentett és abszolút érték',
      items: [
        'Az ellentett a 0 túloldalán áll: 5 ellentettje −5, −(−5) = 5.',
        'Abszolút érték = 0-tól mért távolság (sosem negatív): |−7| = 7, |0| = 0.',
        'Negatív számok közül az nagyobb, amelyik közelebb van a 0-hoz (−3 > −8).',
      ],
    },
    {
      title: 'Egész számok összeadása és kivonása',
      items: [
        'Azonos előjelek egymás mellett → +: a − (−b) = a + b.',
        'Különböző előjelek egymás mellett → −: a + (−b) = a − b.',
        'Zárójel előtti mínusznál minden belső tag előjele megfordul: 12 − (7 − 3) = 12 − 7 + 3.',
      ],
    },
    {
      title: 'Ügyes számolás',
      items: [
        'Csoportosítás: 4 · 25 = 100, 8 · 125 = 1000.',
        'Kiemelés: a · b + a · c = a · (b + c), pl. 43 · 72 + 43 · 28 = 43 · 100.',
      ],
    },
  ],
};
