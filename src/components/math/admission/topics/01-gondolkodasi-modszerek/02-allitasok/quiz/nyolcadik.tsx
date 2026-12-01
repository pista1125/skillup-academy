import type { PracticeQuizSet } from '../../../../types';
import { IfThenArrow, NumberChips, RangeLines, SpeechBubbles, TruthTable } from '../figures';

/**
 * 1.2 Állítások, a logika nyelve – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * A teljes Tananyag: igazságérték, „és”/„vagy” (igazságtáblázat), „minden / van olyan / egyik sem” és tagadásuk,
 * „és”/„vagy” tagadása, „legalább / legfeljebb / pontosan”, „ha…, akkor…”, megfordítás, ellenpélda, logikai fejtörők.
 */
export const allitasokQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'all8-e-1',
      question: `Melyik mondat **nem állítás**?`,
      options: ['A 0 páros szám.', 'Minden prímszám páratlan.', 'Írd fel a 12 osztóit!', 'A 2,5 egész szám.'],
      correctAnswer: 2,
      explanation: `A felszólításnak nincs igazságértéke, ezért nem állítás. A többi állítás: „A 0 páros” igaz, a másik kettő hamis (a 2 páros prím; a 2,5 nem egész) – a hamis mondat is állítás.`,
      questionTypeBadge: 'Állítás-e?',
    },
    {
      id: 'all8-e-2',
      question: `Legyen **A**: „A 91 prímszám.” és **B**: „A 91 páratlan.” Melyik **igaz**?`,
      options: ['A és B', 'A vagy B', 'nem B', 'A és (nem B)'],
      correctAnswer: 1,
      explanation: `$91 = 7 \\cdot 13$, ezért A hamis; B igaz. A „vagy”-hoz elég egy igaz rész: **A vagy B** igaz. Az „A és B” hamis, mert A hamis; a „nem B” hamis, mert B igaz.`,
      questionTypeBadge: 'És / vagy',
    },
    {
      id: 'all8-e-3',
      question: `Mi a **tagadása**: „**Legalább 3** tanuló hiányzik.”?`,
      options: ['Legfeljebb 3 tanuló hiányzik.', 'Pontosan 2 tanuló hiányzik.', 'Legalább 2 tanuló hiányzik.', 'Legfeljebb 2 tanuló hiányzik.'],
      correctAnswer: 3,
      explanation: `Ami nem „3 vagy több”, az „0, 1 vagy 2”, vagyis **legfeljebb 2**. A „legfeljebb 3” hibás: 3 hiányzónál az állítás és ez is igaz lenne.`,
      questionTypeBadge: 'Legalább / legfeljebb',
    },
    {
      id: 'all8-e-4',
      question: `Mikor **hamis** ez az állítás: „**Ha** holnap esik, **akkor** otthon maradok.”?`,
      options: ['Esik, és otthon maradok.', 'Nem esik, és elmegyek.', 'Esik, és elmegyek.', 'Nem esik, és otthon maradok.'],
      correctAnswer: 2,
      explanation: `A „ha A, akkor B” csak akkor hamis, ha a feltétel teljesül, a következmény nem: **esik, mégis elmegyek**. Ha nem esik, az állítás nem mond semmit, nem sérül.`,
      questionTypeBadge: 'Ha…, akkor…',
      figure: <IfThenArrow premise="holnap esik" conclusion="otthon maradok" />,
    },
    {
      id: 'all8-e-5',
      question: `Melyik szám **ellenpélda** erre: „**Minden** 3-mal osztható szám osztható 9-cel.”?`,
      options: ['12', '18', '27', '45'],
      correctAnswer: 0,
      explanation: `A 12 osztható 3-mal, de 9-cel nem ($12 = 9 + 3$). A 18, a 27 és a 45 osztható 9-cel is, ezek nem cáfolják az állítást.`,
      questionTypeBadge: 'Ellenpélda',
    },
    {
      id: 'all8-e-6',
      question: `Mi a **tagadása**: „**Minden** kétjegyű prímszám páratlan.”?`,
      options: [
        'Egyik kétjegyű prímszám sem páratlan.',
        'Van olyan kétjegyű prímszám, amely páratlan.',
        'Minden kétjegyű prímszám páros.',
        'Van olyan kétjegyű prímszám, amely páros.',
      ],
      correctAnswer: 3,
      explanation: `„Minden … ilyen” tagadása: „**van olyan**, amelyik **nem** ilyen”. (Az eredeti állítás egyébként igaz, ezért a tagadása hamis.)`,
      questionTypeBadge: '„Minden” tagadása',
    },
    {
      id: 'all8-e-7',
      question: `Az igazságtáblázat négy sorában hányszor **igaz** az „A vagy B”?`,
      options: ['2', '3', '4', '1'],
      correctAnswer: 1,
      explanation: `A „vagy” csak akkor hamis, ha **mindkét** rész hamis: ez csak az utolsó sor. A többi **3** sorban igaz (az elsőben is, ahol mindkettő igaz – a „vagy” megengedő).`,
      questionTypeBadge: 'Igazságtáblázat',
      figure: (
        <TruthTable
          columns={[
            { head: 'A', values: ['I', 'I', 'H', 'H'] },
            { head: 'B', values: ['I', 'H', 'I', 'H'] },
            { head: 'A vagy B', values: ['?', '?', '?', '?'] },
          ]}
        />
      ),
    },
    {
      id: 'all8-e-8',
      question: `Mi a **megfordítása**: „Ha egy szám osztható 10-zel, akkor 0-ra végződik.”?`,
      options: [
        'Ha egy szám 0-ra végződik, akkor osztható 10-zel.',
        'Ha egy szám nem osztható 10-zel, akkor nem 0-ra végződik.',
        'Egy szám osztható 10-zel, de nem 0-ra végződik.',
        'Ha egy szám nem 0-ra végződik, akkor nem osztható 10-zel.',
      ],
      correctAnswer: 0,
      explanation: `A „ha A, akkor B” megfordítása: „ha B, akkor A” – a feltétel és a következmény **helyet cserél**. A harmadik opció azt az esetet írja le, amikor az eredeti állítás sérülne.`,
      questionTypeBadge: 'Megfordítás',
    },
    {
      id: 'all8-e-9',
      question: `Mi a **tagadása**: „**Van olyan** háromszög, amelynek két derékszöge van.”?`,
      options: [
        'Van olyan háromszög, amelynek nincs két derékszöge.',
        'Minden háromszögnek két derékszöge van.',
        'Egyik háromszögnek sincs két derékszöge.',
        'Van olyan háromszög, amelynek egy derékszöge van.',
      ],
      correctAnswer: 2,
      explanation: `„Van olyan” tagadása: „**egyik sem**”. (A tagadás itt igaz: a háromszög szögeinek összege 180°, két derékszög már 180°.)`,
      questionTypeBadge: '„Van olyan” tagadása',
    },
    {
      id: 'all8-e-10',
      question: `Mi a **tagadása**: „A dobozban **pontosan 5** piros golyó van.”?`,
      options: [
        'Legfeljebb 4 vagy legalább 6 piros golyó van.',
        'Legfeljebb 4 piros golyó van.',
        'Legalább 6 piros golyó van.',
        'Legfeljebb 5 vagy legalább 6 piros golyó van.',
      ],
      correctAnswer: 0,
      explanation: `Ha nem pontosan 5, akkor kevesebb **vagy** több: legfeljebb 4 vagy legalább 6. Az utolsó opció mindig igaz lenne (az 5-öt is tartalmazza).`,
      questionTypeBadge: 'Pontosan',
    },
  ],
  medium: [
    {
      id: 'all8-m-1',
      question: `Mi a **tagadása**: „A szám páros **és** osztható 3-mal.”?`,
      options: [
        'A szám páratlan, és nem osztható 3-mal.',
        'A szám páratlan, vagy nem osztható 3-mal.',
        'A szám páros, de nem osztható 3-mal.',
        'A szám páratlan, vagy osztható 3-mal.',
      ],
      correctAnswer: 1,
      explanation: `„A és B” tagadása: „**nem A vagy nem B**” – elég, ha az egyik rész nem teljesül. Az „és”-es változat túl erős: a 4-re az eredeti hamis, de „páratlan és nem osztható 3-mal” is hamis.`,
      questionTypeBadge: '„És” tagadása',
    },
    {
      id: 'all8-m-2',
      question: `Mi a **tagadása**: „Hétvégén moziba **vagy** színházba megyünk.”?`,
      options: [
        'Hétvégén nem megyünk moziba, vagy nem megyünk színházba.',
        'Hétvégén moziba és színházba is megyünk.',
        'Hétvégén csak az egyikbe megyünk el.',
        'Hétvégén sem moziba, sem színházba nem megyünk.',
      ],
      correctAnswer: 3,
      explanation: `„A vagy B” tagadása: „**nem A és nem B**”, vagyis **egyik sem**. A „nem … vagy nem …” változat igaz lenne akkor is, ha moziba elmegyünk.`,
      questionTypeBadge: '„Vagy” tagadása',
    },
    {
      id: 'all8-m-3',
      question: `Állítás: „Ha egy egész szám osztható 12-vel, akkor osztható 4-gyel **és** 3-mal is.” Mi igaz az állításra és a **megfordítására**?`,
      options: ['Mindkettő igaz.', 'Az állítás igaz, a megfordítás hamis.', 'Az állítás hamis, a megfordítás igaz.', 'Mindkettő hamis.'],
      correctAnswer: 0,
      explanation: `$12 = 4 \\cdot 3$, ezért az állítás igaz. A megfordítás is igaz: ha egy szám osztható 4-gyel és 3-mal, akkor – mivel a 4 és a 3 relatív prímek – osztható $4 \\cdot 3 = 12$-vel. Ne gondold, hogy a megfordítás mindig hamis: külön kell megvizsgálni!`,
      questionTypeBadge: 'Megfordítás',
      figure: <IfThenArrow premise="12-vel osztható" conclusion="4-gyel és 3-mal is" converse="?" />,
    },
    {
      id: 'all8-m-4',
      question: `Melyik állítás **hamis**?`,
      options: [
        'Ha egy szám osztható 9-cel, akkor osztható 3-mal.',
        'Ha egy négyszög téglalap, akkor az átlói egyenlők.',
        'Ha egy szám páros, akkor osztható 4-gyel.',
        'Ha egy szám osztható 6-tal, akkor páros.',
      ],
      correctAnswer: 2,
      explanation: `Ellenpélda: a 6 páros, de nem osztható 4-gyel (a feltétel teljesül, a következmény nem). A másik három igaz: $9 = 3 \\cdot 3$, a téglalap átlói egyenlők, $6 = 2 \\cdot 3$.`,
      questionTypeBadge: 'Ha…, akkor…',
    },
    {
      id: 'all8-m-5',
      question: `Legyen **A**: „A 2 prímszám.” és **B**: „A 9 prímszám.” Mi az igazságértéke a „**ha A, akkor B**” és a „**ha B, akkor A**” állításnak (ebben a sorrendben)?`,
      options: ['hamis, igaz', 'igaz, igaz', 'igaz, hamis', 'hamis, hamis'],
      correctAnswer: 0,
      explanation: `A igaz, B hamis ($9 = 3 \\cdot 3$). „Ha A, akkor B”: igaz feltétel, hamis következmény → **hamis**. „Ha B, akkor A”: a feltétel hamis, így az állítás nem sérül → **igaz**.`,
      questionTypeBadge: 'Igazságérték',
    },
    {
      id: 'all8-m-6',
      question: `Egy dobozban 10 golyó van. Igaz, hogy „**legalább 4** piros” és „**legfeljebb 6** piros”, de **hamis**, hogy „**pontosan 5** piros”. Hányféle lehet a piros golyók száma?`,
      options: ['3', '2', '1', '4'],
      correctAnswer: 1,
      explanation: `Az első két állítás szerint 4, 5 vagy 6 piros van. A harmadik hamis, tehát nem 5. Marad a 4 és a 6: **2**-féle. A 3 akkor jön ki, ha elfelejted kizárni az 5-öt.`,
      questionTypeBadge: 'Legalább / legfeljebb',
      figure: (
        <RangeLines
          max={10}
          rows={[
            { label: 'legalább 4', values: [4, 5, 6, 7, 8, 9, 10] },
            { label: 'legfeljebb 6', values: [0, 1, 2, 3, 4, 5, 6] },
            { label: 'pontosan 5', values: [5], color: 'red' },
          ]}
        />
      ),
    },
    {
      id: 'all8-m-7',
      question: `Gondoltam egy **egyjegyű** pozitív egészre. A négy állítás közül **pontosan egy hamis**: „A szám páros.” „A szám prím.” „A szám nagyobb 5-nél.” „A szám osztható 3-mal.” Melyik számra gondoltam?`,
      options: ['2', '3', '9', '6'],
      correctAnswer: 3,
      explanation: `Számoljuk meg 1-től 9-ig, hány állítás igaz. Hármat csak a **6** teljesít: páros, nagyobb 5-nél, osztható 3-mal (csak a „prím” hamis). A 2, a 3 és a 9 csak két állítást teljesít.`,
      questionTypeBadge: 'Logikai fejtörő',
    },
    {
      id: 'all8-m-8',
      question: `Melyik **ellenpélda** erre: „Ha egy négyszög minden oldala egyenlő, akkor négyzet.”?`,
      options: ['egy 2 cm × 3 cm-es téglalap', 'egy 60°-os szöget tartalmazó rombusz', 'egy 3 cm oldalú négyzet', 'egy 2 cm és 3 cm oldalú deltoid'],
      correctAnswer: 1,
      explanation: `Ellenpélda: a feltétel teljesül (minden oldal egyenlő), a következmény nem (nem négyzet). Ilyen a 60°-os szögű **rombusz**. A téglalapra és a deltoidra a feltétel sem teljesül, a négyzetre pedig igaz az állítás.`,
      questionTypeBadge: 'Ellenpélda',
    },
    {
      id: 'all8-m-9',
      question: `1-től 50-ig hány számra **hamis** ez az állítás: „A szám páros **vagy** osztható 7-tel.”?`,
      options: ['21', '25', '18', '29'],
      correctAnswer: 0,
      explanation: `A „vagy” akkor hamis, ha **egyik rész sem** igaz: a szám páratlan és nem osztható 7-tel. Páratlan 25 van, ebből 7-tel osztható: 7, 21, 35, 49. Tehát $25 - 4 = 21$. (A 18 akkor jön ki, ha a páros 7-többszörösöket is levonod.)`,
      questionTypeBadge: '„Vagy” tagadása',
    },
    {
      id: 'all8-m-10',
      question: `Mi a **tagadása**: „**Minden** tanuló **legfeljebb 2** hibát vétett.”?`,
      options: [
        'Van olyan tanuló, aki legalább 2 hibát vétett.',
        'Minden tanuló legalább 3 hibát vétett.',
        'Van olyan tanuló, aki legalább 3 hibát vétett.',
        'Egyik tanuló sem vétett 2-nél kevesebb hibát.',
      ],
      correctAnswer: 2,
      explanation: `Két lépés: „minden” → „van olyan”, és „legfeljebb 2” → „legalább 3”. Tehát: van olyan tanuló, aki **legalább 3** hibát vétett. A „legalább 2” elcsúszott határ.`,
      questionTypeBadge: 'Összetett tagadás',
    },
  ],
  hard: [
    {
      id: 'all8-h-1',
      question: `Egy szigeten **lovagok** (mindig igazat mondanak) és **lókötők** (mindig hazudnak) élnek. Kende és Lőrinc ezt mondja. Mi ők?`,
      options: ['Mindketten lovagok', 'Mindketten lókötők', 'Kende lókötő, Lőrinc lovag', 'Kende lovag, Lőrinc lókötő'],
      correctAnswer: 3,
      explanation: `Ha Kende lókötő, akkor Lőrinc lovag, és igazat mond: egyfélék – de nem azok, ellentmondás. Tehát Kende **lovag**, így Lőrinc **lókötő**; Lőrinc mondata („egyfélék vagyunk”) valóban hamis. ✓`,
      questionTypeBadge: 'Lovagok és lókötők',
      figure: (
        <SpeechBubbles
          speakers={[
            { name: 'Kende', text: 'Lőrinc lókötő.' },
            { name: 'Lőrinc', text: 'Kende és én egyfélék vagyunk.' },
          ]}
        />
      ),
    },
    {
      id: 'all8-h-2',
      question: `Négy fiú közül az egyik betörte az ablakot. A négy mondat közül **pontosan egy igaz**. Ki törte be az ablakot?`,
      options: ['Csaba', 'Dénes', 'Elek', 'Feri'],
      correctAnswer: 2,
      explanation: `Feri mondata Dénes mondatának tagadása, ezért közülük pontosan egy igaz. Mivel csak egy igaz mondat van, Csaba és Elek hazudik. Elek mondata („Nem én voltam”) hamis: **Elek** volt. Ellenőrzés: Csaba H, Dénes H, Elek H, Feri I. ✓`,
      questionTypeBadge: 'Ki mond igazat?',
      figure: (
        <SpeechBubbles
          speakers={[
            { name: 'Csaba', text: 'Dénes volt.' },
            { name: 'Dénes', text: 'Feri volt.' },
            { name: 'Elek', text: 'Nem én voltam.' },
            { name: 'Feri', text: 'Dénes hazudik.' },
          ]}
        />
      ),
    },
    {
      id: 'all8-h-3',
      question: `Melyik mondat jelenti **ugyanazt**, mint: „**Nem igaz**, hogy Anna **és** Bea is eljön.”?`,
      options: ['Anna nem jön el, vagy Bea nem jön el.', 'Sem Anna, sem Bea nem jön el.', 'Pontosan az egyikük jön el.', 'Anna eljön, Bea nem.'],
      correctAnswer: 0,
      explanation: `„A és B” tagadása: „nem A **vagy** nem B”. Ez megengedi, hogy csak az egyikük, és azt is, hogy egyikük se jöjjön el. A „sem…, sem…” és a „pontosan az egyikük” csak egy-egy esetet ír le.`,
      questionTypeBadge: '„És” tagadása',
    },
    {
      id: 'all8-h-4',
      question: `Melyik állítás **igaz**, de a **megfordítása hamis**?`,
      options: [
        'Ha egy szám osztható 15-tel, akkor osztható 3-mal és 5-tel.',
        'Ha egy szám páros, akkor osztható 4-gyel.',
        'Ha egy négyszög négyzet, akkor téglalap és rombusz is.',
        'Ha egy szám osztható 8-cal, akkor osztható 4-gyel.',
      ],
      correctAnswer: 3,
      explanation: `$8 = 2 \\cdot 4$, így az állítás igaz; a megfordítás („ha 4-gyel osztható, akkor 8-cal”) hamis, ellenpélda a 4 vagy a 12. Az első és a harmadik megfordítása is igaz, a második állítás pedig maga hamis (ellenpélda: 6).`,
      questionTypeBadge: 'Megfordítás',
    },
    {
      id: 'all8-h-5',
      question: `Egy 30 fős osztályról tudjuk: „**Legalább 12**-en szemüvegesek.” **hamis**, „**Legalább 10**-en szemüvegesek.” **igaz**. Hány szemüveges lehet az osztályban?`,
      options: ['10 vagy 11', 'csak 11', '10, 11 vagy 12', '11 vagy 12'],
      correctAnswer: 0,
      explanation: `Az első állítás hamis, tehát a tagadása igaz: legfeljebb 11 szemüveges van. A második szerint legalább 10. Így **10 vagy 11**. A 12 nem lehet, mert akkor az első állítás igaz lenne.`,
      questionTypeBadge: 'Legalább / legfeljebb',
    },
    {
      id: 'all8-h-6',
      question: `Melyik szám **ellenpélda** erre: „**Ha** egy szám páros, **akkor** osztható 4-gyel **vagy** 6-tal.”?`,
      options: ['12', '10', '8', '9'],
      correctAnswer: 1,
      explanation: `Ellenpélda: a feltétel igaz, a következmény hamis. A 10 páros, de se 4-gyel, se 6-tal nem osztható. A 9-re a feltétel nem teljesül, így nem cáfol; a 8 és a 12 teljesíti a következményt.`,
      questionTypeBadge: 'Ellenpélda',
    },
    {
      id: 'all8-h-7',
      question: `Három állítás egy számról: „Osztható 4-gyel.” „Osztható 6-tal.” „Osztható 8-cal.” Hány olyan szám van **20-tól 30-ig** (a határokat is beleértve), amelyre a három közül **pontosan egy** igaz?`,
      options: ['2', '4', '3', '1'],
      correctAnswer: 2,
      explanation: `Csak a 4-gyel, 6-tal vagy 8-cal osztható számokat kell nézni: 20 (csak 4), 24 (mindhárom), 28 (csak 4), 30 (csak 6). Pontosan egy igaz: 20, 28, 30, tehát **3** szám. A 24-re mindhárom igaz.`,
      questionTypeBadge: 'Pontosan egy',
      figure: <NumberChips numbers={[20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]} perRow={11} />,
    },
    {
      id: 'all8-h-8',
      question: `Mi a **tagadása**: „**Van olyan** nap a héten, amikor Zoli úszik **és** fut is.”?`,
      options: [
        'Minden nap úszik vagy fut.',
        'Van olyan nap, amikor nem úszik és nem fut.',
        'Egyik nap sem úszik, és egyik nap sem fut.',
        'Minden nap legfeljebb az egyiket csinálja a kettő közül.',
      ],
      correctAnswer: 3,
      explanation: `„Van olyan” → „egyik sem” (= minden napra a tagadás), és „úszik és fut” tagadása „nem úszik vagy nem fut”. Tehát minden nap **legfeljebb az egyiket** csinálja. A harmadik opció túl erős: azt mondja, sosem úszik és sosem fut.`,
      questionTypeBadge: 'Összetett tagadás',
    },
    {
      id: 'all8-h-9',
      question: `Igaz ez az állítás: „Ha Gabi nyer, akkor Hanna lesz a második.” A versenyen Hanna **nem** lett második. Mit tudunk **biztosan**?`,
      options: ['Gabi nyert.', 'Gabi nem nyert.', 'Hanna nyert.', 'Gabi lett a második.'],
      correctAnswer: 1,
      explanation: `Ha Gabi nyert volna, akkor az állítás szerint Hanna lett volna a második – de nem az lett. Igaz feltétel és hamis következmény nem lehet, tehát **Gabi nem nyert**. Hogy ki nyert, azt nem tudjuk.`,
      questionTypeBadge: 'Ha…, akkor…',
      figure: <IfThenArrow premise="Gabi nyer" conclusion="Hanna a második" />,
    },
    {
      id: 'all8-h-10',
      question: `Kártyák: **2, 3, 5, 6, 9, 10, 15**. Hány kártyára **igaz** ez az állítás: „**Ha** a szám páros, **akkor** osztható 5-tel.”?`,
      options: ['1', '5', '4', '2'],
      correctAnswer: 1,
      explanation: `Hamis csak ott, ahol a szám páros, de nem osztható 5-tel: a 2 és a 6. A 10 páros és osztható 5-tel (igaz); a páratlanokra (3, 5, 9, 15) a feltétel nem teljesül, ezért rájuk is igaz. Összesen $7 - 2 = 5$.`,
      questionTypeBadge: 'Ha…, akkor…',
      figure: <NumberChips numbers={[2, 3, 5, 6, 9, 10, 15]} perRow={7} />,
    },
  ],
  cheatSheets: [
    {
      title: 'És, vagy, ha…, akkor…',
      items: [
        '„A és B”: csak akkor igaz, ha mindkettő igaz.',
        '„A vagy B”: csak akkor hamis, ha mindkettő hamis (megengedő vagy).',
        '„Ha A, akkor B”: csak akkor hamis, ha A igaz és B hamis.',
        'Megfordítás: „ha B, akkor A” – külön állítás, külön kell vizsgálni.',
      ],
    },
    {
      title: 'Tagadások',
      items: [
        '„Minden … ilyen” → „Van olyan, amelyik nem ilyen.”',
        '„Van olyan … ilyen” → „Egyik sem ilyen.”',
        '„A és B” → „nem A vagy nem B”',
        '„A vagy B” → „nem A és nem B” (egyik sem)',
        '„Ha A, akkor B” → „A teljesül, és mégsem B”',
      ],
    },
    {
      title: 'Legalább, legfeljebb, pontosan',
      items: [
        '„legalább n” tagadása: „legfeljebb n − 1”',
        '„legfeljebb n” tagadása: „legalább n + 1”',
        '„pontosan n” tagadása: „legfeljebb n − 1 vagy legalább n + 1”',
        '„legalább egy” tagadása: „egy sem”',
      ],
    },
    {
      title: 'Igazolás és cáfolat',
      items: [
        '„Minden”-es vagy „ha…, akkor…” állítás cáfolata: egy ellenpélda (a feltétel igaz, az állítás mégsem).',
        'Igazolásukhoz a példák nem elegek: meg kell mutatni, miért igaz mindig.',
        '„Van olyan” igazolása: egy példa elég.',
        'Fejtörőnél: keresd az egymást tagadó mondatpárt – közülük pontosan egy igaz.',
      ],
    },
  ],
};
