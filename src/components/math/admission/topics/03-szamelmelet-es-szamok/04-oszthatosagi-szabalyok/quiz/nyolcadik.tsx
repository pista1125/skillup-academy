import type { PracticeQuizSet } from '../../../../types';
import { CompositeSplitCard, DigitSumDiagram, LastDigitsHighlight, MissingDigitPattern } from '../figures';

/**
 * 3.4 Oszthatósági szabályok – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Teljes szabályrendszer (2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 25, 36, 45, 100, 1000),
 * relatív prím felbontás, két hiányzó számjegy, megszámlálás oszthatósággal és 11-gyel oszthatóság.
 */
export const oszthatosagQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'oszth8-e-1',
      question: `Melyik szám osztható **8-cal**?`,
      options: ['4316', '5216', '6124', '7314'],
      correctAnswer: 1,
      explanation: `A 8-cal oszthatóságnál az utolsó három jegy számít: az $5\\mathbf{216}$-ban a $216 : 8 = 27$ ✓. (A $316$, $124$, $314$ nem osztható 8-cal.)`,
      questionTypeBadge: 'Oszthatóság 8-cal',
      figure: <LastDigitsHighlight digits={['5', '2', '1', '6']} highlightCount={3} divisorLabel="Oszthatóság 8-cal" result="?" maxWidth={330} />,
    },
    {
      id: 'oszth8-e-2',
      question: `Melyik szám osztható **12-vel**?`,
      options: ['4132', '5236', '6348', '7122'],
      correctAnswer: 2,
      explanation: `A $12 = 3 \\cdot 4$ (relatív prímek!). A **6348** utolsó két jegye 48 (osztható 4-gyel ✓), és jegyösszege $6 + 3 + 4 + 8 = 21$ (osztható 3-mal ✓).`,
      questionTypeBadge: 'Oszthatóság 12-vel',
    },
    {
      id: 'oszth8-e-3',
      question: `Melyik szám osztható **15-tel**?`,
      options: ['3425', '6135', '4210', '5320'],
      correctAnswer: 1,
      explanation: `A $15 = 3 \\cdot 5$: az utolsó jegy 0 vagy 5, és a jegyösszeg osztható 3-mal. A **6135** végződése 5, és $6 + 1 + 3 + 5 = 15$ ✓. (A 3425 összege 14, a 4210 összege 7, az 5320 összege 10.)`,
      questionTypeBadge: 'Oszthatóság 15-tel',
    },
    {
      id: 'oszth8-e-4',
      question: `Melyik két feltétel együttes ellenőrzésével dönthető el biztosan, hogy egy szám osztható-e **36-tal**?`,
      options: ['2-vel és 18-cal', '6-tal és 6-tal', '3-mal és 12-vel', '4-gyel és 9-cel'],
      correctAnswer: 3,
      explanation: `Csak **relatív prím** tényezőkre szabad bontani! A $4$ és a $9$ relatív prímek ($\\text{LNKO}(4, 9) = 1$), míg a $(2, 18)$, $(6, 6)$ és $(3, 12)$ pároknak van 1-nél nagyobb közös osztójuk.`,
      questionTypeBadge: 'Relatív prím felbontás',
    },
    {
      id: 'oszth8-e-5',
      question: `Melyik szám osztható **18-cal**?`,
      options: ['4356', '5124', '6328', '7245'],
      correctAnswer: 0,
      explanation: `A $18 = 2 \\cdot 9$: páros és a jegyösszeg osztható 9-cel. A **4356** páros, jegyösszege $4 + 3 + 5 + 6 = 18$ ✓. (Az 5124 összege 12, a 6328 összege 19, a 7245 páratlan.)`,
      questionTypeBadge: 'Oszthatóság 18-cal',
    },
    {
      id: 'oszth8-e-6',
      question: `Melyik szám osztható **45-tel**?`,
      options: ['3460', '7155', '8230', '4180'],
      correctAnswer: 1,
      explanation: `A $45 = 5 \\cdot 9$: utolsó jegy 0 vagy 5, és jegyösszeg osztható 9-cel. A **7155** összege $7 + 1 + 5 + 5 = 18$ ✓. (A 3460, 8230, 4180 jegyösszege 13.)`,
      questionTypeBadge: 'Oszthatóság 45-tel',
    },
    {
      id: 'oszth8-e-7',
      question: `Melyik szám osztható **1000-rel**?`,
      options: ['45 100', '30 050', '72 000', '80 005'],
      correctAnswer: 2,
      explanation: `Az 1000-rel osztható számok utolsó három jegye **000**: ilyen a **72 000**.`,
      questionTypeBadge: 'Oszthatóság 1000-rel',
    },
    {
      id: 'oszth8-e-8',
      question: `Melyik szám osztható **11-gyel**?`,
      options: ['2451', '5132', '4215', '3641'],
      correctAnswer: 3,
      explanation: `A **3641**-nél a váltakozó összegek különbsége: $(3 + 4) - (6 + 1) = 7 - 7 = 0$, ami osztható 11-gyel ($3641 = 11 \\cdot 331$).`,
      questionTypeBadge: 'Oszthatóság 11-gyel',
      figure: <DigitSumDiagram digits={['3', '6', '4', '1']} sum="?" hideSum note="Páratlan és páros helyű jegyek összege!" maxWidth={330} />,
    },
    {
      id: 'oszth8-e-9',
      question: `Melyik szám **ellenpélda** arra a hibás állításra, hogy „minden 2-vel és 6-tal osztható szám osztható 12-vel”?`,
      options: ['24', '36', '18', '12'],
      correctAnswer: 2,
      explanation: `A **18** osztható 2-vel ($18 : 2 = 9$) és 6-tal is ($18 : 6 = 3$), mégsem osztható 12-vel!`,
      questionTypeBadge: 'Ellenpélda',
    },
    {
      id: 'oszth8-e-10',
      question: `Ha $n$ páratlan egész szám, akkor az alábbiak közül melyik **biztosan páros**?`,
      options: ['$3n + 2$', '$n^2$', '$n + 3$', '$2n + 1$'],
      correctAnswer: 2,
      explanation: `Ha $n$ páratlan, akkor $n + 3 = \\text{páratlan} + \\text{páratlan} = \\mathbf{páros}$! A $3n + 2$, az $n^2$ és a $2n + 1$ mind páratlan.`,
      questionTypeBadge: 'Paritási érvelés',
    },
  ],
  medium: [
    {
      id: 'oszth8-m-1',
      question: `Milyen számjegy állhat a $b$ helyén, hogy a $\\overline{3a7b}$ szám osztható legyen **36-tal**? (Először csak a $b$ lehetséges értékeit keresd!)`,
      options: ['0, 2, 4, 6, 8', '2 vagy 6', '0, 4 vagy 8', 'csak 6'],
      correctAnswer: 1,
      explanation: `A $36 = 4 \\cdot 9$: először a 4-gyel oszthatóságot vizsgáljuk! A $\\overline{7b}$ kétjegyű szám csak akkor osztható 4-gyel, ha $b = 2$ ($72$) vagy $b = 6$ ($76$).`,
      questionTypeBadge: 'Két hiányzó jegy',
      figure: (
        <MissingDigitPattern
          slots={[
            { value: '3', label: 'fix', accent: 'fixed' },
            { value: 'a', label: '2. lépés: 9-es', accent: 'indigo' },
            { value: '7', label: 'fix', accent: 'fixed' },
            { value: 'b', label: '1. lépés: 4-es!', accent: 'purple' },
          ]}
          maxWidth={330}
        />
      ),
    },
    {
      id: 'oszth8-m-2',
      question: `Hány olyan négyjegyű $\\overline{4a3b}$ szám van, amely osztható **45-tel**?`,
      options: ['1', '2', '3', '4'],
      correctAnswer: 1,
      explanation: `A $45 = 5 \\cdot 9$, tehát $b \\in \\{0, 5\\}$.\n\n- Ha $b = 0$: $4 + a + 3 + 0 = 7 + a$ osztható 9-cel $\\implies a = 2$ (**4230**).\n\n- Ha $b = 5$: $4 + a + 3 + 5 = 12 + a$ osztható 9-cel $\\implies a = 6$ (**4635**).\n\nÖsszesen **2** ilyen szám van.`,
      questionTypeBadge: 'Két hiányzó jegy',
    },
    {
      id: 'oszth8-m-3',
      question: `Melyik a **legnagyobb** négyjegyű szám, amely osztható **12-vel**, és az ezreseinek jegye **7**, a tízesek jegye pedig **5** (vagyis $\\overline{7a5b}$ alakú)?`,
      options: ['7956', '7852', '7656', '7752'],
      correctAnswer: 0,
      explanation: `A $12 = 3 \\cdot 4$. A $\\overline{5b}$ akkor osztható 4-gyel, ha $b = 2$ ($52$) vagy $b = 6$ ($56$).\n\n- Ha $b = 6$: $7 + a + 5 + 6 = 18 + a$ osztható 3-mal $\\implies a \\in \\{0, 3, 6, 9\\}$, legnagyobb: **7956**.\n\n- Ha $b = 2$: a legnagyobb legfeljebb 7752 lenne ($7956 > 7752$).`,
      questionTypeBadge: 'Legnagyobb szám',
    },
    {
      id: 'oszth8-m-4',
      question: `Milyen számjegy állhat a $c$ helyén, hogy az $\\overline{54c2}$ szám osztható legyen **8-cal**?`,
      options: ['1 vagy 5', '3 vagy 7', '2 vagy 6', '0, 4 vagy 8'],
      correctAnswer: 1,
      explanation: `Az utolsó három jegy ($\\overline{4c2}$) legyen osztható 8-cal. Mivel a százasok jegye (4) **páros** (400 osztható 8-cal), elég, ha a $\\overline{c2}$ kétjegyű szám osztható 8-cal: ez csak **32** ($c = 3$) és **72** ($c = 7$).`,
      questionTypeBadge: 'Oszthatóság 8-cal',
    },
    {
      id: 'oszth8-m-5',
      question: `Hány olyan **háromjegyű** szám van, amely osztható **15-tel** és **páros** is?`,
      options: ['29', '31', '30', '33'],
      correctAnswer: 2,
      explanation: `Ha egy szám osztható 15-tel és 2-vel is (relatív prímek!), akkor pontosan a **30 többszöröseiről** van szó. A háromjegyűek: $120 = 30 \\cdot 4$-től $990 = 30 \\cdot 33$-ig. Darabszámuk: $33 - 4 + 1 = \\mathbf{30}$.`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'oszth8-m-6',
      question: `Egy szám osztható **6-tal és 15-tel is**. Melyik számmal osztható **biztosan**?`,
      options: ['90-nel', '30-cal', '45-tel', '18-cal'],
      correctAnswer: 1,
      explanation: `A $6 = 2 \\cdot 3$ és $15 = 3 \\cdot 5$ közös többszörösei a $\\text{LKKT}(6, 15) = \\mathbf{30}$ többszörösei. Maga a 30 osztható 6-tal és 15-tel is, de 90-nel, 45-tel és 18-cal nem!`,
      questionTypeBadge: 'Közös feltétel',
      figure: <CompositeSplitCard pairs={[{ target: '12', factors: '3 és 4', ok: true }, { target: '15', factors: '3 és 5', ok: true }, { target: '12', factors: '2 és 6', ok: false }]} maxWidth={320} />,
    },
    {
      id: 'oszth8-m-7',
      question: `Milyen számjegy írható az $a$ helyére, hogy az $\\overline{6a28}$ négyjegyű szám osztható legyen **11-gyel**?`,
      options: ['0', '2', '4', '9'],
      correctAnswer: 0,
      explanation: `Váltakozó összeg: $(6 + 2) - (a + 8) = 8 - 8 - a = -a$. Ez pontosan akkor osztható 11-gyel, ha $a = \\mathbf{0}$ (ellenőrzés: $6028 : 11 = 548$ ✓).`,
      questionTypeBadge: 'Oszthatóság 11-gyel',
    },
    {
      id: 'oszth8-m-8',
      question: `Egy ötjegyű szám számjegyeinek összege **27**, és az utolsó két jegye **25**. Melyik számmal **nem** biztosan osztható?`,
      options: ['3-mal', '9-cel', '25-tel', '4-gyel'],
      correctAnswer: 3,
      explanation: `Mivel jegyösszege 27, biztosan osztható 9-cel és 3-mal. Utolsó két jegye 25, így biztosan osztható 25-tel — és mivel 25 páratlan, **biztosan nem** osztható 4-gyel!`,
      questionTypeBadge: 'Következtetés',
    },
    {
      id: 'oszth8-m-9',
      question: `Melyik a **legkisebb** olyan négyjegyű szám, amelynek **minden számjegye különböző**, és osztható **18-cal**?`,
      options: ['1044', '1080', '1026', '1206'],
      correctAnswer: 2,
      explanation: `A legkisebb négyjegyű 18-cal osztható számok különböző jegyekkel: az eleje $10...$ (1 és 0 a két legkisebb!). Az utolsó két jegy összege egészítse ki az $1 + 0 = 1$-et $9$-re vagy $18$-ra, és a vége legyen páros!\n\n- Ha a jegyösszeg $9$: a két utolsó jegy összege $8$. A legkisebb ilyen páros végű pár különböző jegyekkel (0 és 1 már foglalt): **2 és 6** → **1026** ($1026 : 18 = 57$ ✓). (Az 1044-ben és 1080-ban ismétlődik számjegy.)`,
      questionTypeBadge: 'Legkisebb szám',
    },
    {
      id: 'oszth8-m-10',
      question: `Mennyi a **maradék**, ha az $A = 123\\,456\\,789$ számot **9-cel** elosztjuk?`,
      options: ['0', '3', '4', '6'],
      correctAnswer: 0,
      explanation: `A jegyek összege $1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = 45$, ami osztható 9-cel ($45 = 5 \\cdot 9$), tehát a maradék **0**!`,
      questionTypeBadge: 'Maradék 9-cel',
    },
  ],
  hard: [
    {
      id: 'oszth8-h-1',
      question: `Hány olyan négyjegyű $\\overline{a35b}$ szám van ($a \\neq 0$), amely osztható **36-tal**?`,
      options: ['1', '2', '3', '4'],
      correctAnswer: 1,
      explanation: `A $36 = 4 \\cdot 9$. A $\\overline{5b}$ végződés akkor osztható 4-gyel, ha $b = 2$ ($52$) vagy $b = 6$ ($56$).\n\n- Ha $b = 2$: $a + 3 + 5 + 2 = 10 + a$ osztható 9-cel $\\implies a = 8$ (**8352**).\n\n- Ha $b = 6$: $a + 3 + 5 + 6 = 14 + a$ osztható 9-cel $\\implies a = 4$ (**4356**).\n\nÖsszesen **2** ilyen szám van.`,
      questionTypeBadge: 'Két hiányzó jegy',
      figure: (
        <MissingDigitPattern
          slots={[
            { value: 'a', label: 'a ≠ 0 (9-es)', accent: 'rose' },
            { value: '3', label: 'fix', accent: 'fixed' },
            { value: '5', label: 'fix', accent: 'fixed' },
            { value: 'b', label: '4-es szabály', accent: 'purple' },
          ]}
          maxWidth={330}
        />
      ),
    },
    {
      id: 'oszth8-h-2',
      question: `Az **1, 2, 3, 4, 5** számjegyekből **háromjegyű** számokat alkotunk úgy, hogy minden számjegy **különböző** legyen. Hány ilyen szám osztható **15-tel**?`,
      options: ['3', '4', '6', '8'],
      correctAnswer: 1,
      explanation: `A $15 = 3 \\cdot 5$: mivel nincs 0, az utolsó jegy csak az **5** lehet ($\\overline{ab5}$). A maradék $\\{1, 2, 3, 4\\}$ jegyekből válasszunk két **különböző** jegyet úgy, hogy $a + b + 5$ osztható legyen 3-mal, azaz $a + b \\in \\{4, 7\\}$:\n\n- $a + b = 4$: $(1, 3), (3, 1)$ → 2 db\n\n- $a + b = 7$: $(3, 4), (4, 3)$ → 2 db\n\nÖsszesen $2 + 2 = \\mathbf{4}$ szám (135, 315, 345, 435).`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'oszth8-h-3',
      question: `Hány olyan **négyjegyű** szám van, amelynek csak **1-es és 2-es** számjegyei vannak, és osztható **4-gyel**?`,
      options: ['2', '6', '8', '4'],
      correctAnswer: 3,
      explanation: `Az utolsó két jegy csak **11, 12, 21 vagy 22** lehet. Ezek közül egyedül a **12** osztható 4-gyel! Így a szám $\\overline{ab12}$ alakú, ahol $a \\in \\{1, 2\\}$ és $b \\in \\{1, 2\\}$: ez $2 \\cdot 2 = \\mathbf{4}$ szám (1112, 1212, 2112, 2212).`,
      questionTypeBadge: 'Megszámolás',
    },
    {
      id: 'oszth8-h-4',
      question: `Egy $\\overline{aba}$ háromjegyű **palindrom** szám (elölről és hátulról olvasva is ugyanaz) osztható **18-cal**. Hány ilyen háromjegyű szám létezik?`,
      options: ['3', '4', '5', '6'],
      correctAnswer: 1,
      explanation: `A $18 = 2 \\cdot 9$: mivel páros és $a \\neq 0$, ezért $a \\in \\{2, 4, 6, 8\\}$. A jegyösszeg $2a + b$ legyen osztható 9-cel:\n\n- $a = 2$: $4 + b = 9 \\implies b = 5$ (**252**)\n\n- $a = 4$: $8 + b = 9 \\implies b = 1$ (**414**)\n\n- $a = 6$: $12 + b = 18 \\implies b = 6$ (**666**)\n\n- $a = 8$: $16 + b = 18 \\implies b = 2$ (**828**)\n\nMinden páros $a$-hoz pontosan egy $b$ tartozik, tehát **4** ilyen szám van.`,
      questionTypeBadge: 'Palindrom szám',
    },
    {
      id: 'oszth8-h-5',
      question: `Melyik a **legnagyobb** háromjegyű szám, amely **8-cal és 9-cel is** osztható?`,
      options: ['936', '972', '984', '992'],
      correctAnswer: 0,
      explanation: `Mivel 8 és 9 relatív prímek, a szám pontosan a $8 \\cdot 9 = \\mathbf{72}$ többszöröse! A legnagyobb háromjegyű többszöröse: $999 : 72 = 13$, maradék $63$, így $13 \\cdot 72 = \\mathbf{936}$. (A 972 és 984 nem osztható 8-cal, a 992 nem osztható 9-cel.)`,
      questionTypeBadge: 'Oszthatóság 72-vel',
    },
    {
      id: 'oszth8-h-6',
      question: `Hány olyan négyjegyű $\\overline{a7a6}$ szám van ($a \\neq 0$), amely osztható **12-vel**?`,
      options: ['1', '3', '4', '2'],
      correctAnswer: 3,
      explanation: `A $12 = 3 \\cdot 4$. Mivel a végződés $\\overline{a6}$ osztható 4-gyel, ezért $a \\in \\{1, 3, 5, 7, 9\\}$ ($16, 36, 56, 76, 96$).\n\nA jegyösszeg $2a + 7 + 6 = 2a + 13$ legyen osztható 3-mal: csak $a = 1$ ($15$ ✓) és $a = 7$ ($27$ ✓) jó! Tehát **2** ilyen szám van (1716 és 7776).`,
      questionTypeBadge: 'Paraméteres feladat',
    },
    {
      id: 'oszth8-h-7',
      question: `Mennyi a maradék, ha a $10^{2026} + 8$ számot **9-cel** elosztjuk?`,
      options: ['0', '1', '8', '2'],
      correctAnswer: 0,
      explanation: `A $10^{2026}$ szám egy 1-esből és 2026 darab 0-ból áll, így a $10^{2026} + 8$ jegyeinek összege $1 + 0 + \\dots + 0 + 8 = \\mathbf{9}$, ami osztható 9-cel — tehát a maradék **0**!`,
      questionTypeBadge: 'Nagy számok',
    },
    {
      id: 'oszth8-h-8',
      question: `Egy hatjegyű szám három azonos kétjegyű blokkból áll: $\\overline{ababab}$ (pl. $272\\,727$). Melyik az a **legnagyobb** kétjegyű szám, amellyel **minden** ilyen alakú szám biztosan osztható?`,
      options: ['37', '91', '21', '99'],
      correctAnswer: 1,
      explanation: `$\\overline{ababab} = \\overline{ab} \\cdot 10\\,101$. Bontsuk fel a $10\\,101$-et: $10\\,101 = 3 \\cdot 7 \\cdot 13 \\cdot 37$. A $10\\,101$ kétjegyű osztói: $13, 21, 37, 39, 91$. Ezek közül a legnagyobb a **91** ($7 \\cdot 13$).`,
      questionTypeBadge: 'Számok szerkezete',
    },
    {
      id: 'oszth8-h-9',
      question: `Egy négyjegyű szám az **1, 2, 3, 4** jegyek mindegyikét egyszer tartalmazza. Hány ilyen szám osztható **11-gyel**?`,
      options: ['4', '6', '8', '12'],
      correctAnswer: 2,
      explanation: `A 11-gyel oszthatósághoz $(a + c) - (b + d)$ osztható 11-gyel. Mivel $1 + 2 + 3 + 4 = 10$, a két pár összege csak úgy adhat 11-gyel osztható különbséget, ha $a + c = b + d = 5$! Ez a $(1, 4)$ és $(2, 3)$ párok esetén teljesül:\n\n- Ha $\\{a, c\\} = \\{1, 4\\}$ és $\\{b, d\\} = \\{2, 3\\}$: $2 \\cdot 2 = 4$ szám.\n\n- Ha $\\{a, c\\} = \\{2, 3\\}$ és $\\{b, d\\} = \\{1, 4\\}$: $2 \\cdot 2 = 4$ szám.\n\nÖsszesen $4 + 4 = \\mathbf{8}$ szám.`,
      questionTypeBadge: 'Oszthatóság 11-gyel',
    },
    {
      id: 'oszth8-h-10',
      question: `Mennyi a $p$ és $q$ prímszámok összege, ha tudjuk, hogy $p \\cdot q + 1 = 2027$? (Tipp: gondolkodj **paritással**!)`,
      options: ['1013', '1015', '2026', 'nem dönthető el'],
      correctAnswer: 1,
      explanation: `Ha $p \\cdot q + 1 = 2027$, akkor $p \\cdot q = 2026$ (páros!). Mivel egy szorzat csak akkor páros, ha legalább az egyik tényezője páros, az egyik prím biztosan a **2**! Ekkor a másik $2026 : 2 = 1013$ (az 1013 nem osztható a 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31 prímek egyikével sem → igen, prím!). Így $p + q = 2 + 1013 = \\mathbf{1015}$.`,
      questionTypeBadge: 'Paritási érvelés',
    },
  ],
  cheatSheets: [
    {
      title: 'Alapszabályok (2, 3, 4, 5, 8, 9, 10, 25)',
      items: [
        'Utolsó 1 jegy: 2 (páros), 5 (0 vagy 5), 10 (0).',
        'Utolsó 2 jegy: 4 (osztható 4-gyel), 25 (00, 25, 50, 75), 100 (00).',
        'Utolsó 3 jegy: 8 (osztható 8-cal), 1000 (000).',
        'Számjegyek összege: 3 (osztható 3-mal), 9 (osztható 9-cel).',
      ],
    },
    {
      title: 'Összetett osztók (relatív prím párok)',
      items: [
        '6 → 2 és 3 | 12 → 3 és 4 (NEM 2 és 6!)',
        '15 → 3 és 5 | 18 → 2 és 9',
        '36 → 4 és 9 | 45 → 5 és 9',
        'Mindig ellenőrizd: LNKO(tényezők) = 1!',
      ],
    },
    {
      title: 'Két hiányzó számjegy és 11-es szabály',
      items: [
        'Először a végződéses feltétellel (2, 4, 5, 8, 25) szűkítsd az utolsó jegyet!',
        'Utána vizsgáld esetenként a jegyösszeget (3 vagy 9).',
        'Ha az első jegy hiányzik, ügyelj rá, hogy a ≠ 0!',
        '11-gyel oszthatóság: a váltakozó előjelű jegyösszeg osztható 11-gyel.',
      ],
    },
    {
      title: 'Paritási trükkök felvételire',
      items: [
        'Azonos paritásúak összege/különbsége páros, különbözőké páratlan.',
        'Páros szorzathoz elég egyetlen páros tényező.',
        'Ha két egész szám szorzata páros, legalább az egyik páros (prímeknél ez a 2!).',
      ],
    },
  ],
};
