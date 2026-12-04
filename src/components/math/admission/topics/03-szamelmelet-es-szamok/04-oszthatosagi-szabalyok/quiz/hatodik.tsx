import type { PracticeQuizSet } from '../../../../types';
import { CompositeSplitCard, DigitSumDiagram, LastDigitsHighlight, MissingDigitPattern } from '../figures';

/**
 * 3.4 Oszthatósági szabályok – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Oszthatóság 2-vel, 3-mal, 4-gyel, 5-tel, 6-tal, 9-cel, 10-zel, 25-tel, 100-zal;
 * egy hiányzó számjegy pótlása, számkártyás és szöveges feladatok.
 */
export const oszthatosagQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'oszth6-e-1',
      question: `Melyik szám osztható **3-mal**?`,
      options: ['413', '523', '612', '704'],
      correctAnswer: 2,
      explanation: `A számjegyek összege dönt: $6 + 1 + 2 = 9$, ami osztható 3-mal → **612**. (A 413 jegyösszege 8, az 523-é 10, a 704-é 11.)`,
      questionTypeBadge: 'Oszthatóság 3-mal',
      figure: <DigitSumDiagram digits={['6', '1', '2']} sum="?" hideSum note="Add össze a számjegyeket!" maxWidth={320} />,
    },
    {
      id: 'oszth6-e-2',
      question: `Melyik szám osztható **4-gyel**?`,
      options: ['5316', '4214', '6134', '7522'],
      correctAnswer: 0,
      explanation: `A 4-gyel oszthatóságnál az utolsó két jegy számít: a **16** osztható 4-gyel ($16 : 4 = 4$), tehát az **5316** osztható 4-gyel.`,
      questionTypeBadge: 'Oszthatóság 4-gyel',
      figure: <LastDigitsHighlight digits={['5', '3', '1', '6']} highlightCount={2} divisorLabel="Oszthatóság 4-gyel" result="?" maxWidth={320} />,
    },
    {
      id: 'oszth6-e-3',
      question: `Melyik szám osztható **9-cel**?`,
      options: ['3421', '5346', '2719', '8105'],
      correctAnswer: 1,
      explanation: `Számjegyek összege: $5 + 3 + 4 + 6 = 18$, ami osztható 9-cel → **5346**. (A 3421 összege 10, a 2719-é 19, a 8105-é 14.)`,
      questionTypeBadge: 'Oszthatóság 9-cel',
    },
    {
      id: 'oszth6-e-4',
      question: `Melyik szám osztható **25-tel**?`,
      options: ['3455', '6120', '4805', '7375'],
      correctAnswer: 3,
      explanation: `A 25-tel osztható számok utolsó két jegye **00, 25, 50 vagy 75**. Ezek közül csak a **7375** végződik így.`,
      questionTypeBadge: 'Oszthatóság 25-tel',
    },
    {
      id: 'oszth6-e-5',
      question: `Melyik állítás **igaz** minden **9-cel osztható** számra?`,
      options: ['Biztosan páros', 'Biztosan osztható 3-mal is', 'Biztosan osztható 6-tal is', 'Mindig 9-re végződik'],
      correctAnswer: 1,
      explanation: `Minden 9-cel osztható szám számjegyeinek összege osztható 9-cel, így 3-mal is — ezért biztosan osztható **3-mal** is.`,
      questionTypeBadge: 'Szabályok kapcsolata',
    },
    {
      id: 'oszth6-e-6',
      question: `Melyik szám osztható **6-tal**?`,
      options: ['4215', '3112', '2514', '5031'],
      correctAnswer: 2,
      explanation: `A 6-tal osztható szám **páros** és **3-mal is osztható**. A **2514** páros, és jegyösszege $2 + 5 + 1 + 4 = 12$ (osztható 3-mal).`,
      questionTypeBadge: 'Oszthatóság 6-tal',
    },
    {
      id: 'oszth6-e-7',
      question: `Melyik szám osztható **100-zal**?`,
      options: ['4510', '7005', '8200', '9050'],
      correctAnswer: 2,
      explanation: `A 100-zal osztható számok utolsó két jegye **00**: ilyen a **8200**.`,
      questionTypeBadge: 'Oszthatóság 100-zal',
    },
    {
      id: 'oszth6-e-8',
      question: `A **4, 1, 5, 2** számjegyek mindegyikét pontosan egyszer felhasználva egy négyjegyű számot alkotunk. Biztosan osztható lesz-e a kapott szám **3-mal**?`,
      options: ['Csak ha páros a vége', 'Nem, a sorrendtől függ', 'Igen, mindig', 'Csak ha 1-gyel kezdődik'],
      correctAnswer: 2,
      explanation: `A számjegyek összege minden sorrendben $4 + 1 + 5 + 2 = 12$, ami osztható 3-mal — tehát **igen, mindig**!`,
      questionTypeBadge: 'Jegyösszeg',
    },
    {
      id: 'oszth6-e-9',
      question: `Melyik a **legkisebb** számjegy, amelyet az $a$ helyére írva a $\\overline{4a1}$ szám osztható lesz **3-mal**?`,
      options: ['0', '1', '2', '4'],
      correctAnswer: 1,
      explanation: `Az ismert jegyek összege: $4 + 1 = 5$. A legközelebbi 3-mal osztható szám a 6, tehát $5 + a = 6 \\implies a = \\mathbf{1}$ (411).`,
      questionTypeBadge: 'Hiányzó számjegy',
    },
    {
      id: 'oszth6-e-10',
      question: `Melyik szám osztható **4-gyel és 5-tel is**?`,
      options: ['3450', '6140', '2525', '7316'],
      correctAnswer: 1,
      explanation: `Az 5-tel oszthatóság miatt 0 vagy 5 a vége; a 4-gyel oszthatóság miatt páros, tehát 0-ra végződik, és az utolsó két jegy osztható 4-gyel: **40** a **6140**-ben ($40 : 4 = 10$).`,
      questionTypeBadge: 'Közös feltétel',
    },
  ],
  medium: [
    {
      id: 'oszth6-m-1',
      question: `Milyen számjegyek állhatnak az $a$ helyén, hogy a $\\overline{7a32}$ négyjegyű szám osztható legyen **3-mal**?`,
      options: ['0, 3, 6, 9', '1, 4, 7', '2, 5, 8', 'csak 0 és 9'],
      correctAnswer: 0,
      explanation: `Az ismert jegyek összege: $7 + 3 + 2 = 12$. Mivel 12 osztható 3-mal, $a$ lehet **0, 3, 6 vagy 9**.`,
      questionTypeBadge: 'Hiányzó számjegy',
      figure: (
        <MissingDigitPattern
          slots={[
            { value: '7', label: 'fix', accent: 'fixed' },
            { value: 'a', label: '3-mal osztható', accent: 'purple' },
            { value: '3', label: 'fix', accent: 'fixed' },
            { value: '2', label: 'fix', accent: 'fixed' },
          ]}
          maxWidth={320}
        />
      ),
    },
    {
      id: 'oszth6-m-2',
      question: `Milyen számjegy állhat a $b$ helyén, hogy az $\\overline{542b}$ négyjegyű szám osztható legyen **9-cel**?`,
      options: ['2', '5', '7', '9'],
      correctAnswer: 2,
      explanation: `Az ismert jegyek összege: $5 + 4 + 2 = 11$. A 11 utáni 9-cel osztható szám a 18, így $b = 18 - 11 = \\mathbf{7}$ (5427).`,
      questionTypeBadge: 'Hiányzó számjegy',
    },
    {
      id: 'oszth6-m-3',
      question: `Hány olyan számjegy írható a $c$ helyére, amellyel az $\\overline{81c4}$ szám osztható **4-gyel**?`,
      options: ['2', '4', '5', '10'],
      correctAnswer: 2,
      explanation: `Az utolsó két jegy ($\\overline{c4}$) legyen osztható 4-gyel: 04, 24, 44, 64, 84. Ez **5** lehetőség ($c \\in \\{0, 2, 4, 6, 8\\}$).`,
      questionTypeBadge: 'Hiányzó számjegy',
    },
    {
      id: 'oszth6-m-4',
      question: `Melyik a **legnagyobb** háromjegyű szám, amely osztható **25-tel és 3-mal is**?`,
      options: ['975', '950', '925', '900'],
      correctAnswer: 0,
      explanation: `A 25-tel osztható legnagyobb háromjegyű szám a **975**. Ellenőrizzük a 3-mal oszthatóságot: $9 + 7 + 5 = 21$, ami osztható 3-mal! Tehát **975**.`,
      questionTypeBadge: 'Két feltétel',
    },
    {
      id: 'oszth6-m-5',
      question: `A **0, 3, 6, 8** kártyák mindegyikét egyszer felhasználva melyik a **legkisebb** **4-gyel osztható** négyjegyű szám?`,
      options: ['3608', '3086', '3068', '3860'],
      correctAnswer: 2,
      explanation: `A végződésnek oszthatónak kell lennie 4-gyel! A 3068 vége **68** ($68 : 4 = 17$ ✓), és ennél kisebb kezdés (30...) nem lehetséges, mert a 3086 vége (86) nem osztható 4-gyel.`,
      questionTypeBadge: 'Számkártyák',
    },
    {
      id: 'oszth6-m-6',
      question: `Melyik állítás **hamis** a **6348** számról?`,
      options: ['Osztható 4-gyel', 'Osztható 3-mal', 'Osztható 6-tal', 'Osztható 9-cel'],
      correctAnswer: 3,
      explanation: `A 6348 páros, utolsó két jegye 48 (4-gyel osztható ✓), jegyösszege $6 + 3 + 4 + 8 = 21$ (3-mal ✓, 6-tal ✓, de **9-cel nem**!).`,
      questionTypeBadge: 'Igaz vagy hamis',
      figure: <DigitSumDiagram digits={['6', '3', '4', '8']} sum="?" hideSum note="Vizsgáld meg 3-mal, 4-gyel, 6-tal és 9-cel!" maxWidth={340} />,
    },
    {
      id: 'oszth6-m-7',
      question: `Mennyi a maradék, ha a **47 518** számot **9-cel** elosztjuk?`,
      options: ['2', '5', '7', '1'],
      correctAnswer: 2,
      explanation: `A szám ugyanannyi maradékot ad 9-cel osztva, mint a számjegyeinek összege: $4 + 7 + 5 + 1 + 8 = 25$. Mivel $25 = 2 \\cdot 9 + 7$, a maradék **7**.`,
      questionTypeBadge: 'Maradék',
    },
    {
      id: 'oszth6-m-8',
      question: `Melyik számjegy írható az $x$ helyére, hogy a $\\overline{42x6}$ szám osztható legyen **6-tal**?`,
      options: ['0, 3, 6, 9', '1, 4, 7', '2, 5, 8', 'csak 0 és 6'],
      correctAnswer: 0,
      explanation: `A szám 6-ra végződik, így biztosan páros (2-vel osztható). A 3-mal oszthatósághoz a jegyösszeg ($4 + 2 + x + 6 = 12 + x$) legyen osztható 3-mal → $x \\in \\{\\mathbf{0, 3, 6, 9}\\}$.`,
      questionTypeBadge: 'Oszthatóság 6-tal',
    },
    {
      id: 'oszth6-m-9',
      question: `Egy szám osztható **4-gyel és 25-tel is**. Melyik számmal osztható **biztosan**?`,
      options: ['8-cal', '50-nel és 3-mal', '200-zal', '100-zal'],
      correctAnswer: 3,
      explanation: `A 4 és a 25 relatív prímek, szorzatuk $4 \\cdot 25 = \\mathbf{100}$. (Például maga a 100 osztható 4-gyel és 25-tel is, de 8-cal, 3-mal és 200-zal nem!)`,
      questionTypeBadge: 'Közös feltétel',
    },
    {
      id: 'oszth6-m-10',
      question: `**144** diákot szeretnének teljesen egyenlő létszámú csoportokba osztani. Az alábbiak közül **melyik** csoportlétszám **nem** lehetséges maradék nélkül?`,
      options: ['4 fős', '6 fős', '9 fős', '5 fős'],
      correctAnswer: 3,
      explanation: `A 144 osztható 4-gyel ($44$), jegyösszege $1 + 4 + 4 = 9$ (3-mal és 9-cel is osztható), és páros (6-tal is osztható). Utolsó jegye 4, így **5-tel nem** osztható.`,
      questionTypeBadge: 'Szöveges feladat',
    },
  ],
  hard: [
    {
      id: 'oszth6-h-1',
      question: `Milyen számjegy állhat az $a$ helyén a $\\overline{3a54}$ számban, ha a szám osztható **3-mal**, de **nem** osztható **9-cel**?`,
      options: ['0, 3, 6, 9', '0, 3, 9', '1, 4, 7', '3, 6, 9'],
      correctAnswer: 1,
      explanation: `Az ismert jegyek összege $3 + 5 + 4 = 12$. A 3-mal oszthatósághoz $a \\in \\{0, 3, 6, 9\\}$. Ezekkel a jegyösszeg: $12, 15, 18, 21$. A 18 ($a = 6$) osztható 9-cel, így kiesik! Marad: **0, 3, 9**.`,
      questionTypeBadge: 'Két feltétel',
    },
    {
      id: 'oszth6-h-2',
      question: `Melyik a **legkisebb** négyjegyű szám, amely osztható **9-cel és 25-tel is**?`,
      options: ['1025', '1125', '1350', '1080'],
      correctAnswer: 1,
      explanation: `A 25-tel osztható legkisebb négyjegyűek: 1000 (jegyösszeg 1), 1025 (8), 1050 (6), 1075 (13), 1100 (2), **1125** ($1 + 1 + 2 + 5 = 9$ ✓).`,
      questionTypeBadge: 'Legkisebb szám',
    },
    {
      id: 'oszth6-h-3',
      question: `Milyen számjegyek állhatnak az $a$ helyén, hogy a $\\overline{5a4}$ háromjegyű szám osztható legyen **4-gyel és 3-mal is**?`,
      options: ['0, 3, 6, 9', '0, 2, 4, 6, 8', '0, 6', '3, 6'],
      correctAnswer: 2,
      explanation: `A végződés $\\overline{a4}$ legyen osztható 4-gyel → $a \\in \\{0, 2, 4, 6, 8\\}$. A 3-mal oszthatósághoz $5 + a + 4 = 9 + a$ legyen osztható 3-mal → $a \\in \\{0, 3, 6, 9\\}$. A két feltétel közös része: **0 és 6** ($504$ és $564$).`,
      questionTypeBadge: 'Két feltétel',
    },
    {
      id: 'oszth6-h-4',
      question: `A $\\overline{2a7b}$ négyjegyű szám osztható **10-zel** és **9-cel** is. Mennyi $a + b$?`,
      options: ['0', '9', '18', '0 vagy 9'],
      correctAnswer: 3,
      explanation: `10-zel oszthatóság miatt $b = 0$. Így a jegyösszeg $2 + a + 7 + 0 = 9 + a$, ami akkor osztható 9-cel, ha $a = 0$ vagy $a = 9$. Tehát $a + b$ lehet **0 vagy 9**.`,
      questionTypeBadge: 'Két hiányzó jegy',
      figure: (
        <MissingDigitPattern
          slots={[
            { value: '2', label: 'fix', accent: 'fixed' },
            { value: 'a', label: '9-es szabály', accent: 'indigo' },
            { value: '7', label: 'fix', accent: 'fixed' },
            { value: 'b', label: '10-es szabály!', accent: 'purple' },
          ]}
          maxWidth={340}
        />
      ),
    },
    {
      id: 'oszth6-h-5',
      question: `Hány olyan **háromjegyű** szám van, amely osztható **100-zal** és **3-mal is**?`,
      options: ['2', '3', '4', '9'],
      correctAnswer: 1,
      explanation: `A 100-zal osztható háromjegyűek: 100, 200, …, 900. Ezek közül a 3-mal oszthatók jegyösszege osztható 3-mal: **300, 600, 900** — összesen **3 darab**.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'oszth6-h-6',
      question: `A **1, 2, 4, 5** kártyák mindegyikét egyszer felhasználva melyik a **legnagyobb** **6-tal osztható** négyjegyű szám?`,
      options: ['5421', '5214', '4512', '5412'],
      correctAnswer: 3,
      explanation: `A jegyösszeg mindenképp $1 + 2 + 4 + 5 = 12$ (osztható 3-mal ✓). Így elég, ha a szám **páros** (végén 2 vagy 4). Legnagyobbhoz a kisebb páros (**2**) kerül a végére, elöl az 5, 4, 1 csökkenőben → **5412**.`,
      questionTypeBadge: 'Számkártyák',
    },
    {
      id: 'oszth6-h-7',
      question: `Egy négyjegyű számról tudjuk, hogy osztható **4-gyel** és **6-tal** is. Melyik számmal osztható **biztosan**?`,
      options: ['24-gyel', '12-vel', '9-cel', '8-cal'],
      correctAnswer: 1,
      explanation: `Ellenpéldával: a **12** (vagy négyjegyűként az **1020**) osztható 4-gyel és 6-tal is, mégsem osztható 24-gyel, 9-cel vagy 8-cal! Mivel $4 = 2^2$ és $6 = 2 \\cdot 3$, a legkisebb közös többszörösük **12**, így 12-vel biztosan osztható.`,
      questionTypeBadge: 'Szabályok kapcsolata',
      figure: <CompositeSplitCard pairs={[{ target: '12', factors: '3 és 4', ok: true }, { target: '12', factors: '2 és 6', ok: false }]} maxWidth={300} />,
    },
    {
      id: 'oszth6-h-8',
      question: `Hány olyan **kétjegyű** szám van, amely osztható **25-tel**, de **nem** osztható **50-nel**?`,
      options: ['1', '2', '3', '4'],
      correctAnswer: 1,
      explanation: `A kétjegyű 25-tel osztható számok: 25, 50, 75. Közülük az 50 osztható 50-nel, marad a **25** és a **75** → **2 darab**.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'oszth6-h-9',
      question: `Egy szám **9-cel osztva 5-öt**, **2-vel osztva 1-et** ad maradékul. Melyik lehet ez a szám az alábbiak közül?`,
      options: ['134', '158', '149', '165'],
      correctAnswer: 2,
      explanation: `2-vel osztva 1 a maradék → **páratlan** (így 134 és 158 kiesik). A 165 jegyösszege $1 + 6 + 5 = 12$ (maradék 3). A **149** jegyösszege $1 + 4 + 9 = 14$, és $14 : 9 = 1$, maradék **5** ✓!`,
      questionTypeBadge: 'Maradékok',
    },
    {
      id: 'oszth6-h-10',
      question: `Melyik a **legnagyobb** négyjegyű szám, amelynek **minden számjegye különböző**, és osztható **4-gyel**?`,
      options: ['9872', '9876', '9864', '9856'],
      correctAnswer: 1,
      explanation: `A négy legnagyobb különböző jegy: 9, 8, 7, 6. Az ezekből alkotott legnagyobb szám a **9876**. Nézzük az utolsó két jegyet: $76 : 4 = 19$ ✓ — tehát már maga a **9876** osztható 4-gyel!`,
      questionTypeBadge: 'Számjegyes feltétel',
    },
  ],
  cheatSheets: [
    {
      title: 'Utolsó számjegyes szabályok',
      items: [
        '2-vel: utolsó jegy 0, 2, 4, 6, 8 | 5-tel: 0, 5 | 10-zel: 0.',
        '4-gyel: az utolsó 2 jegyből álló szám osztható 4-gyel (pl. 5316 → 16).',
        '25-tel: az utolsó 2 jegy 00, 25, 50 vagy 75.',
        '100-zal: az utolsó 2 jegy 00.',
      ],
    },
    {
      title: 'Számjegyek összege és 6-os szabály',
      items: [
        '3-mal: a számjegyek összege osztható 3-mal.',
        '9-cel: a számjegyek összege osztható 9-cel (ez 3-mal is osztható!).',
        '6-tal: páros (2-vel osztható) ÉS a jegyek összege osztható 3-mal.',
      ],
    },
    {
      title: 'Hiányzó számjegy keresése',
      items: [
        '3-as vagy 9-es szabálynál add össze az ismert jegyeket, majd keresd a hiányzó maradékot.',
        '3-as szabálynál a jó jegyek 3-asával ismétlődnek (pl. 1, 4, 7 vagy 0, 3, 6, 9).',
        'Ha több feltétel van (pl. 10 és 9), mindig az utolsó jegyet kötő szabállyal kezdj!',
      ],
    },
  ],
};
