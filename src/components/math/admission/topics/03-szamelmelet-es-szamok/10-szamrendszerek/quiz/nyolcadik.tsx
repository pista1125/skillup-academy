import type { PracticeQuizSet } from '../../../../types';
import { BaseConversionLadder, BasePlaceTable, BinaryDotCards } from '../figures';

/**
 * 3.10 Számrendszerek – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Helyiértékes írásmód b alapban, átváltások oda-vissza (2, 3, 5, 8, 16), érvényes jegyek,
 * legkisebb/legnagyobb k-jegyű számok, párosság, műveletek, ismeretlen alap keresése.
 */
export const szamrendszerekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'szrend8-e-1',
      question: `Hány különböző számjegyet használunk a **hatos** számrendszerben, és melyik a **legnagyobb** ezek közül?`,
      options: [
        '6 darabot, a 6-ost',
        '5 darabot, az 5-öst',
        '6 darabot, az 5-öst',
        '7 darabot, a 6-ost',
      ],
      correctAnswer: 2,
      explanation: `A $b = 6$ alapú számrendszerben a $0, 1, 2, 3, 4, 5$ számjegyeket használjuk: ez **6 darab** jegy, és a legnagyobb az **5-ös**.`,
      questionTypeBadge: 'Számjegykészlet',
    },
    {
      id: 'szrend8-e-2',
      question: `Az alábbiak közül melyik számírás **hibás** a megadott számrendszerben?`,
      options: ['$1010_2$', '$341_5$', '$213_3$', '$567_8$'],
      correctAnswer: 2,
      explanation: `A hármas számrendszerben csak a $0, 1, 2$ számjegyek fordulhatnak elő, a **3-as** jegy már nem engedélyezett, így a $213_3$ hibás!`,
      questionTypeBadge: 'Érvényes számjegyek',
    },
    {
      id: 'szrend8-e-3',
      question: `Mennyi az ábrán látható **$10110_2$** szám értéke a **tízes** számrendszerben?`,
      options: ['18', '22', '26', '13'],
      correctAnswer: 1,
      explanation: `Összeadjuk azokat a helyi értékeket, ahol 1-es áll: $16 + 4 + 2 = \\mathbf{22}$.`,
      questionTypeBadge: 'Kettes → tízes',
      figure: <BinaryDotCards values={[16, 8, 4, 2, 1]} bits={[1, 0, 1, 1, 0]} hideResult maxWidth={360} />,
    },
    {
      id: 'szrend8-e-4',
      question: `Hogyan írjuk fel a **$19_{10}$** számot **kettes** számrendszerben?`,
      options: ['$10011_2$', '$11001_2$', '$10101_2$', '$10110_2$'],
      correctAnswer: 0,
      explanation: `$19 = 16 + 2 + 1 = 1 \\cdot 16 + 0 \\cdot 8 + 0 \\cdot 4 + 1 \\cdot 2 + 1 \\cdot 1 = \\mathbf{10011_2}$. (A $11001_2 = 25$ lenne, ha fordítva olvasnánk!)`,
      questionTypeBadge: 'Tízes → kettes',
    },
    {
      id: 'szrend8-e-5',
      question: `Mennyi az ábrán szereplő **$124_5$** szám értéke a **tízes** számrendszerben?`,
      options: ['35', '44', '29', '39'],
      correctAnswer: 3,
      explanation: `$1 \\cdot 25 + 2 \\cdot 5 + 4 \\cdot 1 = 25 + 10 + 4 = \\mathbf{39}$.`,
      questionTypeBadge: 'Ötös → tízes',
      figure: (
        <BasePlaceTable
          baseLabel="Ötös számrendszer (b = 5)"
          headers={['25', '5', '1']}
          digits={['1', '2', '4']}
          values={['?', '?', '?']}
          maxWidth={290}
        />
      ),
    },
    {
      id: 'szrend8-e-6',
      question: `Melyik a **legnagyobb háromjegyű** szám a **kettes** számrendszerben, és mennyi az értéke tízesben?`,
      options: ['$111_2 = 7$', '$111_2 = 8$', '$100_2 = 4$', '$222_2 = 14$'],
      correctAnswer: 0,
      explanation: `Kettes számrendszerben a legnagyobb jegy az 1, ezért a legnagyobb háromjegyű szám a $111_2 = 4 + 2 + 1 = \\mathbf{7}$ (vagy $2^3 - 1 = 7$).`,
      questionTypeBadge: 'Legnagyobb szám',
    },
    {
      id: 'szrend8-e-7',
      question: `Mennyi a **hármas** számrendszerbeli **legkisebb négyjegyű** szám ($1000_3$) értéke a tízes számrendszerben?`,
      options: ['9', '27', '81', '26'],
      correctAnswer: 1,
      explanation: `A negyedik helyi érték jobbról a $3^3$, így $1000_3 = 1 \\cdot 3^3 = \\mathbf{27}$.`,
      questionTypeBadge: 'Legkisebb szám',
    },
    {
      id: 'szrend8-e-8',
      question: `Mennyi az **$1\\text{B}_{16}$** szám értéke a tízes számrendszerben?`,
      options: ['111', '26', '27', '28'],
      correctAnswer: 2,
      explanation: `Tizenhatos számrendszerben $A = 10$, $B = 11$, tehát $1\\text{B}_{16} = 1 \\cdot 16 + 11 \\cdot 1 = \\mathbf{27}$.`,
      questionTypeBadge: 'Tizenhatos → tízes',
    },
    {
      id: 'szrend8-e-9',
      question: `A **$38_{10}$** számot átírjuk **ötös** számrendszerbe az osztólétra segítségével. Mi lesz az eredmény?`,
      options: ['$321_5$', '$132_5$', '$124_5$', '$123_5$'],
      correctAnswer: 3,
      explanation: `$38 : 5 = 7$ (maradék 3), $7 : 5 = 1$ (maradék 2), $1 : 5 = 0$ (maradék 1). Lentről felfelé olvasva: **$123_5$** ($25 + 10 + 3 = 38$).`,
      questionTypeBadge: 'Tízes → ötös',
      figure: (
        <BaseConversionLadder
          base={5}
          rows={[
            { dividend: '38', remainder: '3' },
            { dividend: '7', remainder: '?' },
            { dividend: '1', remainder: '?' },
            { dividend: '0', remainder: '' },
          ]}
          hideResult
          maxWidth={320}
        />
      ),
    },
    {
      id: 'szrend8-e-10',
      question: `Az alábbi, kettes számrendszerben felírt számok közül melyik **páros**?`,
      options: ['$10110_2$', '$10111_2$', '$11001_2$', '$10001_2$'],
      correctAnswer: 0,
      explanation: `Kettes számrendszerben egy szám pontosan akkor páros, ha az utolsó számjegye **0** ($10110_2 = 22$). A másik három 1-re végződik, így páratlan.`,
      questionTypeBadge: 'Párosság kettesben',
    },
  ],

  medium: [
    {
      id: 'szrend8-m-1',
      question: `Írd át a **$75_{10}$** számot **kettes** számrendszerbe!`,
      options: ['$1101001_2$', '$1001011_2$', '$1010011_2$', '$1001101_2$'],
      correctAnswer: 1,
      explanation: `A legnagyobb 2-hatványok levonásával: $75 = 64 + 8 + 2 + 1 = \\mathbf{1001011_2}$. (Az osztólétra maradékai lentről felfelé szintén $1,0,0,1,0,1,1$.)`,
      questionTypeBadge: 'Tízes → kettes',
      figure: (
        <BaseConversionLadder
          base={2}
          rows={[
            { dividend: '75', remainder: '1' },
            { dividend: '37', remainder: '1' },
            { dividend: '18', remainder: '?' },
            { dividend: '9', remainder: '?' },
            { dividend: '4', remainder: '?' },
            { dividend: '2', remainder: '?' },
            { dividend: '1', remainder: '?' },
            { dividend: '0', remainder: '' },
          ]}
          hideResult
          maxWidth={320}
        />
      ),
    },
    {
      id: 'szrend8-m-2',
      question: `Mennyi a **$2122_3$** szám értéke a **tízes** számrendszerben?`,
      options: ['69', '73', '71', '65'],
      correctAnswer: 2,
      explanation: `Hármasban a helyi értékek $27, 9, 3, 1$: $2 \\cdot 27 + 1 \\cdot 9 + 2 \\cdot 3 + 2 \\cdot 1 = 54 + 9 + 6 + 2 = \\mathbf{71}$.`,
      questionTypeBadge: 'Hármas → tízes',
    },
    {
      id: 'szrend8-m-3',
      question: `Hogyan írjuk fel a **$202_{10}$** számot **tizenhatos** számrendszerben?`,
      options: ['$\\text{AC}_{16}$', '$\\text{C8}_{16}$', '$\\text{BA}_{16}$', '$\\text{CA}_{16}$'],
      correctAnswer: 3,
      explanation: `$202 : 16 = 12$, maradék $202 - 192 = 10$. Tizenhatosban a $12 = \\text{C}$ és a $10 = \\text{A}$, tehát **$202_{10} = \\text{CA}_{16}$**.`,
      questionTypeBadge: 'Tízes → tizenhatos',
    },
    {
      id: 'szrend8-m-4',
      question: `Számítsd ki az **$1011_2 + 1110_2$** összeget kettes számrendszerben!`,
      options: ['$11001_2$', '$10101_2$', '$11011_2$', '$11101_2$'],
      correctAnswer: 0,
      explanation: `Jobbról balra: $1+0=1$; $1+1=10_2$ (0, marad 1); $0+1+1=10_2$ (0, marad 1); $1+1+1=11_2$ → **$11001_2$** (tízesben: $11 + 14 = 25$).`,
      questionTypeBadge: 'Összeadás kettesben',
    },
    {
      id: 'szrend8-m-5',
      question: `Számítsd ki a **$42_5 - 14_5$** különbséget ötös számrendszerben!`,
      options: ['$28_5$', '$23_5$', '$33_5$', '$24_5$'],
      correctAnswer: 1,
      explanation: `Kölcsönzéssel ötösben: az egyeseknél $(2 + 5) - 4 = 3$, az ötösöknél $(4 - 1) - 1 = 2$, tehát **$23_5$** (tízesben: $22 - 9 = 13 = 2 \\cdot 5 + 3$).`,
      questionTypeBadge: 'Kivonás ötösben',
    },
    {
      id: 'szrend8-m-6',
      question: `Melyik a **legnagyobb** az alábbi négy szám közül?`,
      options: ['$11100_2$', '$1002_3$', '$111_5$', '$36_8$'],
      correctAnswer: 2,
      explanation: `Tízesbe váltva: $11100_2 = 28$, $1002_3 = 27 + 2 = 29$, $111_5 = 25 + 5 + 1 = \\mathbf{31}$, $36_8 = 24 + 6 = 30$. A legnagyobb a **$111_5$**.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'szrend8-m-7',
      question: `Hány darab **háromjegyű** szám létezik a **négyes** számrendszerben ($100_4$-től $333_4$-ig)?`,
      options: ['64', '36', '47', '48'],
      correctAnswer: 3,
      explanation: `Az első jegy 3-féle lehet ($1, 2, 3$), a második és a harmadik egyaránt 4-féle ($0, 1, 2, 3$): $3 \\cdot 4 \\cdot 4 = \\mathbf{48}$ darab. (Vagy $4^3 - 4^2 = 64 - 16 = 48$.)`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'szrend8-m-8',
      question: `A kettes számrendszerben leírt **$11010_2$** szám végére írunk egy **0-t** ($110100_2$). Hogyan változik a szám értéke?`,
      options: [
        '2-szeresére nő',
        '10-szeresére nő',
        '2-vel nő',
        '4-szeresére nő',
      ],
      correctAnswer: 0,
      explanation: `A végére írt 0 minden számjegyet egy helyi értékkel balra tol, ami kettes számrendszerben **2-vel való szorzást** jelent ($26 \\to 52$).`,
      questionTypeBadge: 'Helyiérték-eltolás',
    },
    {
      id: 'szrend8-m-9',
      question: `Az alábbi számok közül melyik **páratlan**?`,
      options: ['$22_3$', '$12_3$', '$20_5$', '$14_6$'],
      correctAnswer: 1,
      explanation: `Vigyázz a páratlan alapokkal! $22_3 = 8$ (páros), **$12_3 = 1 \\cdot 3 + 2 = 5$ (páratlan!)**, $20_5 = 10$ (páros), $14_6 = 10$ (páros).`,
      questionTypeBadge: 'Párosság más alapban',
    },
    {
      id: 'szrend8-m-10',
      question: `Hogyan írjuk fel a nyolcas számrendszerbeli **$153_8$** számot **kettes** számrendszerben?`,
      options: ['$1101101_2$', '$1110011_2$', '$1101011_2$', '$1011011_2$'],
      correctAnswer: 2,
      explanation: `Tízesben: $153_8 = 64 + 40 + 3 = 107_{10}$. Kettesben: $107 = 64 + 32 + 8 + 2 + 1 = \\mathbf{1101011_2}$.`,
      questionTypeBadge: 'Nyolcas → kettes',
      figure: (
        <BasePlaceTable
          baseLabel="Nyolcas számrendszer (b = 8)"
          headers={['64', '8', '1']}
          digits={['1', '5', '3']}
          values={['?', '?', '?']}
          maxWidth={290}
        />
      ),
    },
  ],

  hard: [
    {
      id: 'szrend8-h-1',
      question: `Melyik $b$ alapú számrendszerben igaz az alábbi egyenlőség: $14_b + 25_b = 43_b$?`,
      options: ['$b = 5$', '$b = 7$', '$b = 8$', '$b = 6$'],
      correctAnswer: 3,
      explanation: `Írjuk fel tízesben: $(b + 4) + (2b + 5) = 4b + 3 \\implies 3b + 9 = 4b + 3 \\implies b = \\mathbf{6}$. Minden számjegy ($1, 2, 3, 4, 5$) kisebb 6-nál, tehát érvényes ($10 + 17 = 27$). ✓`,
      questionTypeBadge: 'Ismeretlen alap',
    },
    {
      id: 'szrend8-h-2',
      question: `Hány olyan **$b \\ge 2$** számrendszer létezik, amelyben a **$30_{10}$** szám pontosan **kétjegyű** számként írható fel?`,
      options: ['25', '24', '26', '5'],
      correctAnswer: 0,
      explanation: `Akkor kétjegyű $b$ alapban, ha $b \\le 30 < b^2$. Ebből $b \\le 30$ és $b \\ge 6$ (mert $5^2 = 25 \\le 30$, de $6^2 = 36 > 30$). Így $b \\in \\{6, 7, \\dots, 30\\}$, ami $30 - 6 + 1 = \\mathbf{25}$ darab alap.`,
      questionTypeBadge: 'Jegyek száma',
    },
    {
      id: 'szrend8-h-3',
      question: `Számítsd ki a **$\\text{3A}_{16} - 101101_2$** különbséget, és add meg az eredményt **ötös** számrendszerben!`,
      options: ['$32_5$', '$23_5$', '$24_5$', '$13_5$'],
      correctAnswer: 1,
      explanation: `$\\text{3A}_{16} = 3 \\cdot 16 + 10 = 58$; $101101_2 = 32 + 8 + 4 + 1 = 45$. Különbségük $58 - 45 = 13_{10} = 2 \\cdot 5 + 3 = \\mathbf{23_5}$.`,
      questionTypeBadge: 'Vegyes átváltás',
    },
    {
      id: 'szrend8-h-4',
      question: `Melyik $b \\ge 3$ alapú számrendszerben igaz, hogy $\\overline{121}_b = 64_{10}$?`,
      options: ['$b = 6$', '$b = 8$', '$b = 7$', '$b = 9$'],
      correctAnswer: 2,
      explanation: `$b^2 + 2b + 1 = 64 \\implies (b + 1)^2 = 64 \\implies b + 1 = 8 \\implies b = \\mathbf{7}$. Ellenőrzés: $49 + 14 + 1 = 64$. ✓`,
      questionTypeBadge: 'Másodfokú összefüggés',
    },
    {
      id: 'szrend8-h-5',
      question: `Egy kétkarú mérleg egyik serpenyőjébe **1 g, 2 g, 4 g, 8 g, 16 g** tömegű súlyokból válogatunk (mindegyikből legfeljebb 1 db áll rendelkezésre), hogy pontosan **23 g**-ot mérjünk ki. Melyik súlyra **NINCS** szükség?`,
      options: ['16 g', '4 g', '2 g', '8 g'],
      correctAnswer: 3,
      explanation: `Írjuk fel a 23-at kettes számrendszerben: $23 = 16 + 4 + 2 + 1 = 10111_2$. Csak a **8 g**-os súly helyén áll 0, tehát arra nincs szükség.`,
      questionTypeBadge: 'Mérlegelős feladat',
      figure: (
        <BinaryDotCards
          values={[16, 8, 4, 2, 1]}
          bits={['?', '?', '?', '?', '?']}
          hideResult
          footer="Cél: 23 g (melyik súly marad ki?)"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'szrend8-h-6',
      question: `Egy szám a **hetes** számrendszerben $\\overline{ab}_7$, az **ötös** számrendszerben pedig pontosan a jegyei fordított sorrendjével $\\overline{ba}_5$ (ahol $a, b \\ge 1$). Mennyi a szám értéke a **tízes** számrendszerben?`,
      options: ['17', '23', '32', '13'],
      correctAnswer: 0,
      explanation: `$7a + b = 5b + a \\implies 6a = 4b \\implies 3a = 2b$. Mivel mindkét jegy szerepel az ötösben, $1 \\le a, b \\le 4$, amiből az egyetlen megoldás $a = 2, b = 3$. A szám: $23_7 = 32_5 = \\mathbf{17_{10}}$.`,
      questionTypeBadge: 'Számjegycserés egyenlet',
    },
    {
      id: 'szrend8-h-7',
      question: `Hány darab **1-es** számjegy szerepel a $2^7 - 2^2$ szám **kettes** számrendszerbeli alakjában?`,
      options: ['7', '5', '6', '4'],
      correctAnswer: 1,
      explanation: `$2^7 - 2^2 = 128 - 4 = 124 = 64 + 32 + 16 + 8 + 4 = 1111100_2$, amelyben pontosan **5 darab** 1-es áll (általánosan: $2^n - 2^k$ alakjában $n - k$ darab 1-es van).`,
      questionTypeBadge: 'Kettes hatványok',
    },
    {
      id: 'szrend8-h-8',
      question: `Hány olyan **négyjegyű** szám van az **ötös** számrendszerben, amely **szimmetrikus** (palindrom, azaz elölről és hátulról olvasva is ugyanaz)?`,
      options: ['25', '16', '20', '24'],
      correctAnswer: 2,
      explanation: `A szám alakja $\\overline{abba}_5$. Négyjegyűként $a \\in \\{1, 2, 3, 4\\}$ (**4** lehetőség), $b \\in \\{0, 1, 2, 3, 4\\}$ (**5** lehetőség), így $4 \\cdot 5 = \\mathbf{20}$ darab.`,
      questionTypeBadge: 'Szimmetrikus számok',
    },
    {
      id: 'szrend8-h-9',
      question: `Hány darab **0-ra végződik** a **$120_{10}$** szám **kettes** számrendszerbeli alakja?`,
      options: ['1', '2', '4', '3'],
      correctAnswer: 3,
      explanation: `$120 = 8 \\cdot 15 = 2^3 \\cdot 15 = 64 + 32 + 16 + 8 = 1111000_2$, tehát pontosan **3 darab** 0-ra végződik (mivel a 2 legnagyobb hatványa, amely osztja a 120-at, a $2^3$).`,
      questionTypeBadge: 'Végződő nullák',
    },
    {
      id: 'szrend8-h-10',
      question: `Egy kétjegyű szám a **nyolcas** számrendszerben $\\overline{ab}_8$, jegyeit felcserélve $\\overline{ba}_8$. Ha $a - b = 3$, mennyivel nagyobb $\\overline{ab}_8$ a $\\overline{ba}_8$-nál (tízes számrendszerben kifejezve)?`,
      options: ['21', '27', '24', '14'],
      correctAnswer: 0,
      explanation: `$\\overline{ab}_8 - \\overline{ba}_8 = (8a + b) - (8b + a) = 7(a - b) = 7 \\cdot 3 = \\mathbf{21}$. (Például $52_8 - 25_8 = 42 - 21 = 21$.)`,
      questionTypeBadge: 'Jegyek felcserélése',
    },
  ],

  cheatSheets: [
    {
      title: 'Alapszabályok b alapban',
      items: [
        'Használható jegyek: 0, 1, …, b − 1 (a b már nem szerepelhet!).',
        'Helyi értékek jobbról balra: 1, b, b², b³, …',
        'Legkisebb k-jegyű szám: b^(k−1); legnagyobb k-jegyű szám: b^k − 1.',
      ],
    },
    {
      title: 'Átváltás oda-vissza',
      items: [
        'b-es → 10-es: minden jegyet szorozz meg a helyi értékével, majd add össze!',
        '10-es → b-es: oszd folyamatosan b-vel 0-ig, a maradékokat LENTRŐL FELFELÉ olvasd!',
        'Kettesbe gyorsan: vond le mindig a legnagyobb beleillő 2-hatványt (1, 2, 4, 8, 16, 32, 64…)!',
      ],
    },
    {
      title: 'Tizenhatos és párosság',
      items: [
        'Tizenhatos jegyek: A=10, B=11, C=12, D=13, E=14, F=15.',
        'Kettesben páros ↔ 0-ra végződik, páratlan ↔ 1-re végződik.',
        'Páratlan alapnál (b=3, 5, …) a számjegyek összegének paritása dönt!',
      ],
    },
    {
      title: 'Műveletek és ismeretlen alap',
      items: [
        'Összeadásnál b-nél van átvitel; kivonásnál kölcsönzéskor b-t adunk hozzá.',
        'Ismeretlen b alapnál írd fel a számokat tízesben (pl. ab_b = a·b + b), és ellenőrizd, hogy minden jegy < b!',
      ],
    },
  ],
};
