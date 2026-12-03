import type { PracticeQuizSet } from '../../../../types';
import { DecimalPlaceTable, FractionBars, FractionNumberLine, FractionPies, bar } from '../../figures';

/**
 * 2.4 Törtek és tizedes törtek – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Bővítés, egyszerűsítés, összehasonlítás, vegyes szám, a négy alapművelet, reciprok, törtrész és visszafelé,
 * a maradék törtrésze, tizedes törtek és műveleteik, egyszerű átváltás.
 * Negatív törtek és szakaszos tizedes tört jelölése nélkül (az csak a 8. osztályos Tananyagban van).
 */

export const tortekQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'tor6-e-1',
      question: `Egyszerűsítsd a $\\frac{21}{28}$ törtet a legegyszerűbb alakra!`,
      options: ['$\\frac{4}{3}$', '$\\frac{3}{4}$', '$\\frac{7}{9}$', '$\\frac{2}{3}$'],
      correctAnswer: 1,
      explanation: `A 21 és a 28 legnagyobb közös osztója 7: $\\frac{21 : 7}{28 : 7} = \\frac{3}{4}$. A $\\frac{4}{3}$ a fordítottja, az már 1-nél nagyobb.`,
      questionTypeBadge: 'Egyszerűsítés',
    },
    {
      id: 'tor6-e-2',
      question: `Melyik tört **egyenlő** a $\\frac{2}{5}$-del?`,
      options: ['$\\frac{4}{7}$', '$\\frac{6}{10}$', '$\\frac{6}{15}$', '$\\frac{5}{2}$'],
      correctAnswer: 2,
      explanation: `Bővítés 3-mal: $\\frac{2 \\cdot 3}{5 \\cdot 3} = \\frac{6}{15}$. A $\\frac{4}{7}$-et úgy kapnád, ha 2-t **hozzáadnál**, de bővíteni csak szorzással lehet; a $\\frac{6}{10} = \\frac{3}{5}$.`,
      questionTypeBadge: 'Bővítés',
    },
    {
      id: 'tor6-e-3',
      question: `Írd fel vegyes számként: $\\frac{17}{4}$`,
      options: ['$13\\frac{1}{4}$', '$4\\frac{3}{4}$', '$4\\frac{1}{17}$', '$4\\frac{1}{4}$'],
      correctAnswer: 3,
      explanation: `$17 : 4 = 4$, maradék 1, tehát $\\frac{17}{4} = 4\\frac{1}{4}$. Ellenőrzés: $4 \\cdot 4 + 1 = 17$.`,
      questionTypeBadge: 'Vegyes szám',
    },
    {
      id: 'tor6-e-4',
      question: `Írd fel áltörtként: $2\\frac{5}{6}$`,
      options: ['$\\frac{17}{6}$', '$\\frac{10}{6}$', '$\\frac{25}{6}$', '$\\frac{7}{6}$'],
      correctAnswer: 0,
      explanation: `Két egészben $2 \\cdot 6 = 12$ hatod van, és még 5 hatod: $\\frac{12 + 5}{6} = \\frac{17}{6}$. A $\\frac{10}{6}$ hibás, ott a 2-t az 5-tel szoroztuk.`,
      questionTypeBadge: 'Áltört',
    },
    {
      id: 'tor6-e-5',
      question: `Melyik a **legnagyobb**?`,
      options: ['$\\frac{3}{5}$', '$\\frac{3}{7}$', '$\\frac{3}{10}$', '$\\frac{3}{8}$'],
      correctAnswer: 0,
      explanation: `A számlálók egyenlők (3), ezért az a nagyobb, amelyiknél **nagyobbak a részek**, vagyis kisebb a nevező: $\\frac{3}{5}$. Aki a nagyobb nevezőt választja, a $\\frac{3}{10}$-et jelöli, pedig az a legkisebb.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'tor6-e-6',
      question: `Mennyi $\\frac{4}{9} + \\frac{2}{9}$? (Egyszerűsítsd, ha lehet!)`,
      options: ['$\\frac{6}{18}$', '$\\frac{8}{9}$', '$\\frac{2}{9}$', '$\\frac{2}{3}$'],
      correctAnswer: 3,
      explanation: `Azonos nevezőnél a számlálókat adjuk össze, a nevező marad: $\\frac{6}{9} = \\frac{2}{3}$. A $\\frac{6}{18}$ a tipikus hiba (a nevezőket is összeadtuk).`,
      questionTypeBadge: 'Összeadás',
    },
    {
      id: 'tor6-e-7',
      question: `Mennyi a **35 négyötöde**?`,
      options: ['7', '140', '28', '43,75'],
      correctAnswer: 2,
      explanation: `Egy ötöd: $35 : 5 = 7$, négy ötöd: $7 \\cdot 4 = 28$. A 7 csak egy ötöd, a 140 pedig $35 \\cdot 4$ (elmaradt az osztás).`,
      questionTypeBadge: 'Törtrész',
      figure: (
        <FractionBars
          rows={[bar(5, 4)]}
          braces={[
            { row: 0, from: 0, to: 5, text: '35', side: 'top' },
            { row: 0, from: 0, to: 4, text: '?', side: 'bottom' },
          ]}
        />
      ),
    },
    {
      id: 'tor6-e-8',
      question: `Mennyi $2{,}4 \\cdot 0{,}35$?`,
      options: ['$8{,}4$', '$0{,}84$', '$0{,}084$', '$2{,}75$'],
      correctAnswer: 1,
      explanation: `$24 \\cdot 35 = 840$, a tényezőkben összesen 3 tizedesjegy van: $0{,}840 = 0{,}84$. Becslés: kb. $2{,}4$-nek a harmada, tehát 1-nél kicsit kevesebb. A $2{,}75$ az összeg, nem a szorzat.`,
      questionTypeBadge: 'Tizedes szorzás',
    },
    {
      id: 'tor6-e-9',
      question: `Melyik a **legnagyobb**: $0{,}45$; $0{,}405$; $0{,}054$; $0{,}5$?`,
      options: ['$0{,}45$', '$0{,}405$', '$0{,}054$', '$0{,}5$'],
      correctAnswer: 3,
      explanation: `Helyiértékenként hasonlítunk: a tizedeknél az $0{,}5$-ben 5 áll, a többiben legfeljebb 4, tehát $0{,}5$ a legnagyobb. A „több jegy = nagyobb szám” itt félrevisz.`,
      questionTypeBadge: 'Tizedes tört',
      figure: <DecimalPlaceTable numbers={['0,45', '0,405', '0,054', '0,5']} intCols={1} decCols={3} />,
    },
    {
      id: 'tor6-e-10',
      question: `Mennyi $3{,}07 \\cdot 100$?`,
      options: ['307', '30,7', '3070', '0,0307'],
      correctAnswer: 0,
      explanation: `100-zal szorzáskor a tizedesvessző **két** hellyel jobbra lép: $3{,}07 \\cdot 100 = 307$. A 30,7 csak 10-zel szorzás lenne, a 0,0307 pedig 100-zal osztás.`,
      questionTypeBadge: '10, 100, 1000',
    },
  ],
  medium: [
    {
      id: 'tor6-m-1',
      question: `Mennyi $\\frac{2}{3} + \\frac{3}{4}$?`,
      options: ['$\\frac{5}{7}$', '$\\frac{1}{2}$', '$1\\frac{5}{12}$', '$\\frac{5}{12}$'],
      correctAnswer: 2,
      explanation: `Közös nevező 12: $\\frac{8}{12} + \\frac{9}{12} = \\frac{17}{12} = 1\\frac{5}{12}$. Az $\\frac{5}{7}$ a tipikus hiba (számlálót a számlálóhoz, nevezőt a nevezőhöz adtuk); az eredménynek 1-nél nagyobbnak kell lennie.`,
      questionTypeBadge: 'Közös nevező',
      figure: (
        <FractionBars
          rows={[bar(3, 2, { label: { n: 2, d: 3 }, sub: 4 }), bar(4, 3, { label: { n: 3, d: 4 }, sub: 3 })]}
        />
      ),
    },
    {
      id: 'tor6-m-2',
      question: `Mennyi $\\frac{5}{6} - \\frac{3}{8}$?`,
      options: ['$\\frac{2}{24}$', '$\\frac{15}{48}$', '$\\frac{11}{24}$', '$\\frac{29}{24}$'],
      correctAnswer: 2,
      explanation: `A 6 és a 8 legkisebb közös többszöröse 24: $\\frac{20}{24} - \\frac{9}{24} = \\frac{11}{24}$. A $\\frac{2}{24}$ akkor jön ki, ha a számlálókat bővítés nélkül vonod ki.`,
      questionTypeBadge: 'Kivonás',
      figure: (
        <FractionBars
          rows={[bar(6, 5, { label: { n: 5, d: 6 }, sub: 4 }), bar(8, 3, { label: { n: 3, d: 8 }, sub: 3 })]}
        />
      ),
    },
    {
      id: 'tor6-m-3',
      question: `Mennyi $3\\frac{1}{4} - 1\\frac{2}{3}$?`,
      options: ['$1\\frac{7}{12}$', '$2\\frac{5}{12}$', '$1\\frac{5}{12}$', '$1\\frac{11}{12}$'],
      correctAnswer: 0,
      explanation: `Áltörtekkel: $\\frac{13}{4} - \\frac{5}{3} = \\frac{39}{12} - \\frac{20}{12} = \\frac{19}{12} = 1\\frac{7}{12}$. A $2\\frac{5}{12}$ akkor jön ki, ha az egészeket kivonod ($3 - 1$), a törteknél pedig a nagyobbikból a kisebbet ($\\frac{2}{3} - \\frac{1}{4}$).`,
      questionTypeBadge: 'Vegyes számok',
    },
    {
      id: 'tor6-m-4',
      question: `Mennyi $\\frac{4}{9} \\cdot \\frac{15}{16}$? (Egyszerűsíts szorzás előtt!)`,
      options: ['$\\frac{64}{135}$', '$\\frac{5}{12}$', '$\\frac{19}{25}$', '$\\frac{1}{3}$'],
      correctAnswer: 1,
      explanation: `Keresztben egyszerűsítünk: a 4 és a 16 osztható 4-gyel, a 15 és a 9 osztható 3-mal: $\\frac{1}{3} \\cdot \\frac{5}{4} = \\frac{5}{12}$. A $\\frac{64}{135}$ az osztás eredménye lenne (a második tört reciprokával szoroztunk).`,
      questionTypeBadge: 'Szorzás',
    },
    {
      id: 'tor6-m-5',
      question: `Mennyi $2\\frac{1}{4} : \\frac{3}{8}$?`,
      options: ['$\\frac{27}{32}$', '$\\frac{1}{6}$', '$2\\frac{2}{3}$', '$6$'],
      correctAnswer: 3,
      explanation: `$2\\frac{1}{4} = \\frac{9}{4}$, és osztás helyett szorzunk a reciprokkal: $\\frac{9}{4} \\cdot \\frac{8}{3} = \\frac{72}{12} = 6$. A $2\\frac{2}{3}$ akkor jön ki, ha csak a törtrészt osztod el, az egészet pedig változatlanul hagyod.`,
      questionTypeBadge: 'Osztás törttel',
    },
    {
      id: 'tor6-m-6',
      question: `Egy esővízgyűjtő hordóban 96 liter víz van, ez a hordó $\\frac{3}{7}$ része. Hány literes a hordó?`,
      options: ['224', '288', '672', '128'],
      correctAnswer: 0,
      explanation: `Egy heted: $96 : 3 = 32$ liter, az egész hét heted: $32 \\cdot 7 = 224$ liter. A 288 ($96 \\cdot 3$) hibás: a részből visszafelé a **számlálóval osztunk**, a nevezővel szorzunk.`,
      questionTypeBadge: 'Visszafelé',
      figure: (
        <FractionBars
          rows={[bar(7, 3)]}
          braces={[
            { row: 0, from: 0, to: 3, text: '96 liter', side: 'top' },
            { row: 0, from: 0, to: 7, text: 'a hordó: ?', side: 'bottom' },
          ]}
        />
      ),
    },
    {
      id: 'tor6-m-7',
      question: `Réka a zsebpénzének $\\frac{1}{4}$ részét moziba költötte, a **maradék** $\\frac{2}{3}$ részén könyvet vett. A zsebpénzének hányad része maradt meg?`,
      options: ['$\\frac{1}{12}$', '$\\frac{3}{4}$', '$\\frac{1}{2}$', '$\\frac{1}{4}$'],
      correctAnswer: 3,
      explanation: `A mozi után $\\frac{3}{4}$ maradt; a könyv ennek $\\frac{2}{3}$ része: $\\frac{3}{4} \\cdot \\frac{2}{3} = \\frac{1}{2}$. Maradt: $\\frac{3}{4} - \\frac{1}{2} = \\frac{1}{4}$. Az $\\frac{1}{12}$ akkor jön ki, ha a $\\frac{2}{3}$-ot az egészből számolod.`,
      questionTypeBadge: 'Maradék része',
      figure: (
        <FractionBars
          labelWidth={70}
          rows={[
            { label: 'zsebpénz', parts: 4, tones: ['used', 'off', 'off', 'off'], texts: ['mozi', '', '', ''] },
            { label: 'maradék', parts: 3, start: 1 / 4, span: 3 / 4, tones: ['on', 'on', 'off'], texts: ['könyv', 'könyv', '?'] },
          ]}
        />
      ),
    },
    {
      id: 'tor6-m-8',
      question: `Mi a $2\\frac{1}{2}$ **reciproka**?`,
      options: ['$\\frac{5}{2}$', '$\\frac{2}{5}$', '$\\frac{1}{2}$', '$\\frac{1}{5}$'],
      correctAnswer: 1,
      explanation: `Előbb áltörtté írjuk: $2\\frac{1}{2} = \\frac{5}{2}$, ennek reciproka $\\frac{2}{5}$. Ellenőrzés: $\\frac{5}{2} \\cdot \\frac{2}{5} = 1$. A $\\frac{5}{2}$ maga a szám, nem a reciproka.`,
      questionTypeBadge: 'Reciprok',
      figure: <FractionPies r={36} pies={[{ parts: 2, filled: 2 }, { parts: 2, filled: 2 }, { parts: 2, filled: 1 }]} />,
    },
    {
      id: 'tor6-m-9',
      question: `Mennyi $6{,}3 : 0{,}09$?`,
      options: ['7', '700', '0,7', '70'],
      correctAnswer: 3,
      explanation: `Mindkét számot 100-zal szorozzuk, hogy az osztó egész legyen: $630 : 9 = 70$. Aki csak az osztót szorozza meg, $6{,}3 : 9 = 0{,}7$-et kap.`,
      questionTypeBadge: 'Tizedes osztás',
    },
    {
      id: 'tor6-m-10',
      question: `Mennyi $0{,}45 + \\frac{3}{8}$ tizedes tört alakban?`,
      options: ['$0{,}825$', '$0{,}83$', '$0{,}75$', '$0{,}575$'],
      correctAnswer: 0,
      explanation: `$\\frac{3}{8} = 3 : 8 = 0{,}375$, és $0{,}450 + 0{,}375 = 0{,}825$. A $0{,}83$ akkor jön ki, ha a $\\frac{3}{8}$-ot tévesen $0{,}38$-nak írod.`,
      questionTypeBadge: 'Átváltás',
    },
  ],
  hard: [
    {
      id: 'tor6-h-1',
      question: `Egy osztályban a fiúk az osztály $\\frac{5}{8}$ részét adják, lány pedig 12 van. Hányan járnak az osztályba?`,
      options: ['20', '96', '32', '24'],
      correctAnswer: 2,
      explanation: `A lányok az osztály $1 - \\frac{5}{8} = \\frac{3}{8}$ része, ez 12 fő. Egy nyolcad $12 : 3 = 4$ fő, az egész osztály $4 \\cdot 8 = 32$ fő. A 20 a fiúk száma, nem az egész osztályé.`,
      questionTypeBadge: 'Visszafelé',
      figure: (
        <FractionBars
          rows={[{ parts: 8, tones: ['on', 'on', 'on', 'on', 'on', 'rest', 'rest', 'rest'], texts: ['fiú', 'fiú', 'fiú', 'fiú', 'fiú', 'lány', 'lány', 'lány'] }]}
          braces={[
            { row: 0, from: 5, to: 8, text: '12', side: 'top' },
            { row: 0, from: 0, to: 8, text: 'az osztály: ?', side: 'bottom' },
          ]}
        />
      ),
    },
    {
      id: 'tor6-h-2',
      question: `Egy háromnapos kerékpártúra útjának első nap a $\\frac{2}{5}$ részét tették meg, második nap a **maradék** $\\frac{3}{4}$ részét, harmadik nap az utolsó 18 km-t. Milyen hosszú volt az egész út?`,
      options: ['72 km', '120 km', '90 km', '360 km'],
      correctAnswer: 1,
      explanation: `Első nap után $\\frac{3}{5}$ maradt; ennek $\\frac{1}{4}$ része maradt a harmadik napra: $\\frac{3}{5} \\cdot \\frac{1}{4} = \\frac{3}{20}$, ez 18 km. Egy huszad $18 : 3 = 6$ km, az út $6 \\cdot 20 = 120$ km. (Ellenőrzés: 48 km, majd 72-ből 54 km, marad 18 km.) A 72 km csak az első nap utáni maradék.`,
      questionTypeBadge: 'Maradék része',
      figure: (
        <FractionBars
          labelWidth={70}
          rows={[
            { label: 'az út', parts: 5, tones: ['used', 'used', 'off', 'off', 'off'], texts: ['1. nap', '', '', '', ''] },
            { label: 'maradék', parts: 4, start: 2 / 5, span: 3 / 5, tones: ['on', 'on', 'on', 'rest'], texts: ['', '2. nap', '', '18'] },
          ]}
          braces={[{ row: 0, from: 0, to: 5, text: 'az út: ?', side: 'top' }]}
        />
      ),
    },
    {
      id: 'tor6-h-3',
      question: `Számítsd ki: $\\left(\\frac{2}{3} + \\frac{1}{6}\\right) : \\frac{5}{4} - \\frac{1}{2}$`,
      options: ['$\\frac{1}{6}$', '$\\frac{13}{24}$', '$1\\frac{1}{9}$', '$\\frac{2}{3}$'],
      correctAnswer: 0,
      explanation: `Zárójel: $\\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$. Osztás: $\\frac{5}{6} \\cdot \\frac{4}{5} = \\frac{4}{6} = \\frac{2}{3}$. Végül $\\frac{2}{3} - \\frac{1}{2} = \\frac{4}{6} - \\frac{3}{6} = \\frac{1}{6}$. A $\\frac{13}{24}$ akkor jön ki, ha osztás helyett $\\frac{5}{4}$-del szorzol.`,
      questionTypeBadge: 'Műveleti sorrend',
    },
    {
      id: 'tor6-h-4',
      question: `Számítsd ki: $1{,}2 \\cdot (3{,}5 - 0{,}75) : 0{,}4$`,
      options: ['$0{,}825$', '$1{,}32$', '$82{,}5$', '$8{,}25$'],
      correctAnswer: 3,
      explanation: `Zárójel: $3{,}50 - 0{,}75 = 2{,}75$. Balról jobbra: $1{,}2 \\cdot 2{,}75 = 3{,}3$, majd $3{,}3 : 0{,}4 = 33 : 4 = 8{,}25$. Az $1{,}32$ akkor jön ki, ha a végén osztás helyett $0{,}4$-del szorzol.`,
      questionTypeBadge: 'Tizedes kifejezés',
    },
    {
      id: 'tor6-h-5',
      question: `Melyik szám van a **legközelebb az 1-hez**?`,
      options: ['$\\frac{5}{6}$', '$\\frac{8}{9}$', '$1{,}15$', '$\\frac{11}{10}$'],
      correctAnswer: 3,
      explanation: `Nézzük az eltérést az 1-től: $\\frac{1}{6}$, $\\frac{1}{9}$, $0{,}15$ és $\\frac{1}{10} = 0{,}1$. A legkisebb eltérés $\\frac{1}{10}$, tehát $\\frac{11}{10}$ van a legközelebb. A $\\frac{8}{9}$ csalóka: neki $\\frac{1}{9}$ hiányzik, ami több, mint $\\frac{1}{10}$.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'tor6-h-6',
      question: `Egy szám $0{,}6$ részének a negyede 9. Melyik ez a szám?`,
      options: ['36', '60', '21,6', '15'],
      correctAnswer: 1,
      explanation: `A negyede 9, tehát a szám $0{,}6$ része $4 \\cdot 9 = 36$. Mivel $0{,}6 = \\frac{3}{5}$: egy ötöd $36 : 3 = 12$, a szám $12 \\cdot 5 = 60$. A 36 csak a szám $0{,}6$ része, ott megállni félmegoldás.`,
      questionTypeBadge: 'Visszafelé',
      figure: (
        <FractionBars
          labelWidth={70}
          rows={[
            { label: 'a szám', parts: 5, tones: ['on', 'on', 'on', 'off', 'off'] },
            { label: '0,6 része', parts: 4, start: 0, span: 3 / 5, tones: ['rest', 'off', 'off', 'off'], texts: ['9', '', '', ''] },
          ]}
          braces={[{ row: 0, from: 0, to: 5, text: 'a szám: ?', side: 'top' }]}
        />
      ),
    },
    {
      id: 'tor6-h-7',
      question: `Egy dobozban 48 szem bonbon volt. Peti megette az $\\frac{1}{6}$ részét, Zsófi a **maradék** $\\frac{2}{5}$ részét, Dani pedig a még megmaradt bonbonok $\\frac{1}{3}$ részét. Hány bonbon maradt a dobozban?`,
      options: ['16', '8', '24', '12'],
      correctAnswer: 0,
      explanation: `Peti: $48 : 6 = 8$, marad 40. Zsófi: $40 : 5 \\cdot 2 = 16$, marad 24. Dani: $24 : 3 = 8$, marad 16. A 24 akkor jön ki, ha Danit kihagyod; mindig a **legutóbbi maradékból** számolj.`,
      questionTypeBadge: 'Maradék része',
    },
    {
      id: 'tor6-h-8',
      question: `Egy $2\\frac{1}{2}$ literes kancsóból $\\frac{3}{8}$ literes poharakat töltünk. Hány pohár telik meg **teljesen**?`,
      options: ['7', '5', '6', '$6\\frac{2}{3}$'],
      correctAnswer: 2,
      explanation: `$\\frac{5}{2} : \\frac{3}{8} = \\frac{5}{2} \\cdot \\frac{8}{3} = \\frac{20}{3} = 6\\frac{2}{3}$. Tehát 6 pohár telik meg, a hetedikbe csak a pohár $\\frac{2}{3}$ része jut ($\\frac{1}{4}$ liter). A $6\\frac{2}{3}$ nem lehet a válasz, mert teli poharakat számolunk.`,
      questionTypeBadge: 'Osztás törttel',
    },
    {
      id: 'tor6-h-9',
      question: `Hány olyan **12 nevezőjű**, tovább nem egyszerűsíthető tört van, amely **nagyobb** $\\frac{1}{3}$-nál és **kisebb** $\\frac{3}{4}$-nél?`,
      options: ['2', '4', '6', '3'],
      correctAnswer: 0,
      explanation: `$\\frac{1}{3} = \\frac{4}{12}$ és $\\frac{3}{4} = \\frac{9}{12}$, köztük $\\frac{5}{12}, \\frac{6}{12}, \\frac{7}{12}, \\frac{8}{12}$. Ebből a $\\frac{6}{12}$ és a $\\frac{8}{12}$ egyszerűsíthető, tehát 2 ilyen tört van: $\\frac{5}{12}$ és $\\frac{7}{12}$. A 4 akkor jön ki, ha az egyszerűsíthetőséget nem nézed.`,
      questionTypeBadge: 'Bővítés',
      figure: (
        <FractionNumberLine
          from={0}
          to={1}
          ticks={12}
          marks={[
            { value: 1 / 3, label: { n: 1, d: 3 } },
            { value: 3 / 4, label: { n: 3, d: 4 } },
          ]}
        />
      ),
    },
    {
      id: 'tor6-h-10',
      question: `Ha a $0{,}7$; $0{,}68$; $\\frac{5}{8}$; $\\frac{2}{3}$ számokat növekvő sorrendbe állítjuk, melyik lesz a **második**?`,
      options: ['$0{,}7$', '$0{,}68$', '$\\frac{5}{8}$', '$\\frac{2}{3}$'],
      correctAnswer: 3,
      explanation: `Tizedes alakban: $\\frac{5}{8} = 0{,}625$ és $\\frac{2}{3} = 0{,}666\\ldots$ A sorrend: $0{,}625 < 0{,}666\\ldots < 0{,}68 < 0{,}7$, tehát a második a $\\frac{2}{3}$. Aki a $0{,}68$-at a $0{,}7$ fölé teszi („több jegy”), rossz sorrendet kap.`,
      questionTypeBadge: 'Sorba rendezés',
    },
  ],
  cheatSheets: [
    {
      title: 'Egyenlő törtek, vegyes szám',
      items: [
        'Bővítés: számláló és nevező szorzása ugyanazzal a számmal (2/5 = 6/15).',
        'Egyszerűsítés: osztás a közös osztóval (21/28 = 3/4). Hozzáadással nem szabad!',
        'Áltört → vegyes szám: 17/4: 17 : 4 = 4, maradék 1 → 4 1/4.',
        'Vegyes szám → áltört: 2 5/6 = (2 · 6 + 5)/6 = 17/6.',
      ],
    },
    {
      title: 'Összehasonlítás',
      items: [
        'Egyenlő nevező: a nagyobb számlálójú a nagyobb.',
        'Egyenlő számláló: a kisebb nevezőjű a nagyobb (nagyobbak a részek).',
        'Különben: közös nevező, vagy átírás tizedes törtre (5/8 = 0,625).',
        'Tizedes törtek: vessző a vessző alá, helyiértékenként balról (0,7 > 0,65).',
      ],
    },
    {
      title: 'Műveletek',
      items: [
        'Összeadás, kivonás: közös nevező, a számlálókkal számolunk, a nevező marad.',
        'Szorzás: számláló · számláló, nevező · nevező; előtte egyszerűsíts keresztben.',
        'Osztás: szorzás az osztó reciprokával (3/8 reciproka 8/3).',
        'Tizedes szorzás: annyi tizedesjegy, ahány a tényezőkben összesen.',
        'Tizedes osztás: osztandót és osztót is szorozd 10-zel, 100-zal, amíg az osztó egész.',
      ],
    },
    {
      title: 'Törtrész',
      items: [
        'A 35 négyötöde: 35 : 5 · 4 = 28 (osztás a nevezővel, szorzás a számlálóval).',
        'Visszafelé: ha a 3/7 rész 96, akkor 96 : 3 · 7 = 224.',
        'A „maradék” része mindig a megmaradt mennyiségre vonatkozik, nem az egészre.',
      ],
    },
  ],
};
