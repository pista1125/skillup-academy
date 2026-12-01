import type { ExamType, LessonBlock } from '../../../types';
import { VennDiagram } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const halmazokExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályosok felvételijén a halmazos feladat jellemzően **szöveges**: egy csoport tagjairól kapsz adatokat (ki mit tanul, mit kedvel, hova jár), és ezekből kell a hiányzó számokat kiszámolni. Gyakran előfordul a halmazműveletek **jelöléssel** megadott változata is, konkrét számhalmazokkal. A biztos út: **Venn-diagram, belülről kifelé** kitöltve.`,
    typicalTasks: [
      'Hányan nem tanulják/kedvelik **egyiket sem**? Hányan **pontosan az egyiket**?',
      'Add meg az $A \\cap B$, $A \\cup B$, $A \\setminus B$, $\\overline{A}$ halmazokat felsorolással!',
      'Három halmazos Venn-diagram kitöltése, vagy „legalább / legfeljebb hányan” típusú kérdés.',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén a halmazok többnyire **hétköznapi helyzetben** jelennek meg: szakkörök, sportok, kedvenc ételek. Gyakran kérik, hogy **töltsd ki a Venn-diagramot** a szöveg alapján, majd olvass le róla számokat. Az is előfordul, hogy elemeket (számokat, neveket) kell a megfelelő helyre írni.`,
    typicalTasks: [
      'Töltsd ki a Venn-diagramot a szöveg adatai alapján!',
      'Hányan járnak **mindkettőre**? Hányan **csak az egyikre**? Hányan **egyikre sem**?',
      'Sorold fel a két halmaz közös elemeit, illetve azokat, amelyek csak az egyikben vannak!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén gyakori, hogy **számokat vagy tárgyakat kell beírni** egy kétkörös diagramba, vagy egy kész diagramról kell **leolvasni és összeszámolni**, hányan vannak egy-egy részben. Figyelj az „**és**”, a „**nem**” és az „**egyik sem**” szavakra!`,
    typicalTasks: [
      'Írd be a számokat a diagram megfelelő részébe!',
      'Hányan vannak, akikre mindkét tulajdonság igaz? Hányan, akikre egyik sem?',
      'Keresd meg a hibát: melyik szám van rossz helyen?',
    ],
  },

  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Számok két tulajdonság szerint',
    difficulty: 1,
    basedOn: 'Két halmaz Venn-diagramja',
    problem: `Írd be a Venn-diagramba a következő számokat: **3, 6, 7, 8, 11, 12, 15, 18, 20**.
Az egyik kör a **páros** számoké, a másik a **10-nél nagyobb** számoké.`,
    figure: <VennDiagram sets={['páros', '10-nél nagyobb']} universe="" />,
    steps: [
      {
        text: `Minden számnál két kérdés: páros-e? 10-nél nagyobb-e?

| szám | 3 | 6 | 7 | 8 | 11 | 12 | 15 | 18 | 20 |
|---|---|---|---|---|---|---|---|---|---|
| páros? | nem | igen | nem | igen | nem | igen | nem | igen | igen |
| 10-nél nagyobb? | nem | nem | nem | nem | igen | igen | igen | igen | igen |`,
      },
      { text: `**Mindkettő** (igen–igen): 12, 18, 20 → a közös részbe. **Csak páros:** 6, 8. **Csak 10-nél nagyobb:** 11, 15.` },
      {
        text: `**Egyik sem** (nem–nem): 3, 7 → a körökön kívülre. Ellenőrzés: $3 + 2 + 2 + 2 = 9$ szám, mind a 9 szám egyszer szerepel.`,
        figure: <VennDiagram sets={['páros', '10-nél nagyobb']} universe="" values={{ A: [6, 8], AB: [12, 18, 20], B: [11, 15], none: [3, 7] }} />,
      },
    ],
    answer: `Közös rész: 12, 18, 20; csak páros: 6, 8; csak 10-nél nagyobb: 11, 15; kívül: 3, 7.`,
  },
  {
    type: 'example',
    title: 'Kisállatok az osztályban',
    difficulty: 1,
    basedOn: 'Megszámolás: ne számold kétszer a közös részt!',
    levels: NEGYEDIK,
    problem: `A diagram egy osztály tanulóiról mutatja, kinek van kutyája, és kinek van macskája.
a) Hány tanuló jár az osztályba?
b) Hány tanulónak van kutyája?
c) Hány tanulónak **nincs** macskája?`,
    figure: <VennDiagram sets={['kutya', 'macska']} universe="az osztály" values={{ A: 7, AB: 3, B: 5, none: 9 }} />,
    steps: [
      { text: `**a)** Mind a négy részt összeadjuk: $7 + 3 + 5 + 9 = 24$.` },
      { text: `**b)** A teljes „kutya” kör kell, a közös résszel együtt: $7 + 3 = 10$. A középső 3 gyereknek kutyája **és** macskája is van.` },
      { text: `**c)** Akinek nincs macskája, az a „macska” körön kívül van: csak kutyája van (7), vagy egyik sincs (9). $7 + 9 = 16$.` },
    ],
    answer: `a) 24; b) 10; c) 16.`,
  },
  {
    type: 'example',
    title: 'Szakkörök névsorral',
    difficulty: 1,
    basedOn: 'Halmazműveletek',
    levels: HATODIK,
    problem: `Egy hattagú baráti társaságban **kosárlabdázik** Anna, Csaba, Dani és Feri; **úszik** Bea, Csaba és Feri. Emese egyiket sem csinálja.
a) Kik kosaraznak és úsznak is?
b) Kik sportolnak legalább az egyikben?
c) Kik kosaraznak, de nem úsznak?`,
    steps: [
      {
        text: `Rajzoljuk meg a diagramot. Csaba és Feri mindkét névsorban szerepel, ők a közös részbe kerülnek.`,
        figure: (
          <VennDiagram
            sets={['kosár', 'úszás']}
            universe="a társaság"
            values={{ A: ['Anna', 'Dani'], AB: ['Csaba', 'Feri'], B: ['Bea'], none: ['Emese'] }}
            perLine={1}
          />
        ),
      },
      { text: `**a)** Ez a két halmaz **metszete** (közös rész): Csaba, Feri.` },
      { text: `**b)** Ez az **unió**, a két kör együtt: Anna, Bea, Csaba, Dani, Feri, azaz 5 fő. Csabát és Ferit csak egyszer soroljuk fel!` },
      { text: `**c)** Ez a **különbség** (kosár, de nem úszás): Anna, Dani.` },
    ],
    answer: `a) Csaba, Feri; b) Anna, Bea, Csaba, Dani, Feri; c) Anna, Dani.`,
  },
  {
    type: 'example',
    title: 'Osztók halmazai',
    difficulty: 1,
    basedOn: 'Halmazműveletek',
    levels: NYOLCADIK,
    problem: `Legyen $A$ a 12 pozitív osztóinak, $B$ a 18 pozitív osztóinak halmaza. Add meg felsorolással az $A \\cap B$, $A \\cup B$, $A \\setminus B$ és $B \\setminus A$ halmazt!`,
    steps: [
      { text: `Soroljuk fel az elemeket: $A = \\{1;\\ 2;\\ 3;\\ 4;\\ 6;\\ 12\\}$, $B = \\{1;\\ 2;\\ 3;\\ 6;\\ 9;\\ 18\\}$.` },
      {
        text: `A közös elemek: 1, 2, 3, 6. Ezek kerülnek középre, a többi a „csak” részekbe.`,
        figure: <VennDiagram sets={['A: 12 osztói', 'B: 18 osztói']} values={{ A: [4, 12], AB: [1, 2, 3, 6], B: [9, 18] }} />,
      },
      {
        text: `$A \\cap B = \\{1;\\ 2;\\ 3;\\ 6\\}$ (ezek éppen a 6 osztói, vagyis a közös osztók).
$A \\cup B = \\{1;\\ 2;\\ 3;\\ 4;\\ 6;\\ 9;\\ 12;\\ 18\\}$.
$A \\setminus B = \\{4;\\ 12\\}$, $B \\setminus A = \\{9;\\ 18\\}$.`,
      },
      { text: `*Ellenőrzés:* $|A \\cup B| = 6 + 6 - 4 = 8$, és valóban 8 elemet soroltunk fel. ✓` },
    ],
    answer: `$A \\cap B = \\{1;\\ 2;\\ 3;\\ 6\\}$; $A \\cup B = \\{1;\\ 2;\\ 3;\\ 4;\\ 6;\\ 9;\\ 12;\\ 18\\}$; $A \\setminus B = \\{4;\\ 12\\}$; $B \\setminus A = \\{9;\\ 18\\}$.`,
  },

  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Hibás diagram',
    difficulty: 2,
    basedOn: 'Két halmaz Venn-diagramja',
    levels: NEGYEDIK,
    problem: `Marci beírta a számokat a diagramba. Az egyik kör a **páratlan** számoké, a másik a **kétjegyű** számoké. Három szám rossz helyre került. Melyik ez a három, és hova kellett volna írni őket?`,
    figure: <VennDiagram sets={['páratlan', 'kétjegyű']} universe="" values={{ A: [7, 15, 3], AB: [11, 24, 37], B: [40, 52], none: [8, 9] }} />,
    steps: [
      { text: `**Csak páratlan** (egyjegyű páratlan kell): a 7 és a 3 jó. A **15** viszont kétjegyű is, tehát a közös részbe való.` },
      { text: `**Közös rész** (kétjegyű és páratlan): a 11 és a 37 jó. A **24** páros, ezért nem lehet a „páratlan” körben: a „csak kétjegyű” részbe kell írni.` },
      { text: `**Csak kétjegyű** (kétjegyű páros): a 40 és az 52 jó.` },
      { text: `**Kívül** (egyjegyű páros): a 8 jó. A **9** páratlan, ezért a „csak páratlan” részbe való.` },
    ],
    answer: `A 15 a közös részbe, a 24 a „csak kétjegyű” részbe, a 9 a „csak páratlan” részbe kerül.`,
  },
  {
    type: 'example',
    title: 'Énekkar és foci',
    difficulty: 2,
    basedOn: 'A Venn-diagram kitöltése: belülről kifelé',
    problem: `Egy 25 fős osztályban 12-en járnak énekkarra, 9-en focira, és közülük 4-en mindkettőre.
a) Hányan járnak csak énekkarra?
b) Hányan nem járnak egyikre sem?`,
    figure: <VennDiagram sets={['ének: 12', 'foci: 9']} universe="25 tanuló" question={['A', 'none']} />,
    steps: [
      { text: `**1. A közös rész:** 4 tanuló jár mindkettőre, ezt írjuk középre.` },
      { text: `**2. A „csak” részek:** csak énekkar: $12 - 4 = 8$; csak foci: $9 - 4 = 5$.` },
      {
        text: `**3. Egyik sem:** a körökben $8 + 4 + 5 = 17$ tanuló van, kívül tehát $25 - 17 = 8$.`,
        figure: <VennDiagram sets={['ének: 12', 'foci: 9']} universe="25 tanuló" values={{ A: 8, AB: 4, B: 5, none: 8 }} highlight={['A', 'none']} />,
      },
      { text: `*Ellenőrzés:* az „ének” kör $8 + 4 = 12$ ✓, a „foci” kör $4 + 5 = 9$ ✓, az összes $8 + 4 + 5 + 8 = 25$ ✓.` },
    ],
    answer: `a) 8; b) 8.`,
  },
  {
    type: 'example',
    title: 'Bicikli és roller',
    difficulty: 2,
    basedOn: 'Megszámolás: ne számold kétszer a közös részt!',
    levels: FELSO,
    problem: `Egy 26 fős osztályban 14 tanulónak van biciklije, 11-nek rollere, és 5 tanulónak egyik sincs.
a) Hány tanulónak van biciklije és rollere is?
b) Hány tanulónak van a kettő közül **pontosan az egyik**?`,
    figure: <VennDiagram sets={['bicikli: 14', 'roller: 11']} universe="26 tanuló" values={{ none: 5 }} question={['AB']} />,
    steps: [
      { text: `Most a közös részt nem ismerjük, ezért kívülről indulunk: legalább az egyik eszköze $26 - 5 = 21$ tanulónak van.` },
      {
        text: `Ha összeadjuk a két kört: $14 + 11 = 25$. Ez 4-gyel több, mint 21, mert a közös részben lévőket kétszer számoltuk. Tehát mindkettő $25 - 21 = 4$ tanulónak van.`,
      },
      {
        text: `Csak bicikli: $14 - 4 = 10$; csak roller: $11 - 4 = 7$. Pontosan az egyik: $10 + 7 = 17$.`,
        figure: <VennDiagram sets={['bicikli: 14', 'roller: 11']} universe="26 tanuló" values={{ A: 10, AB: 4, B: 7, none: 5 }} highlight={['A', 'B']} />,
      },
      { text: `*Ellenőrzés:* $10 + 4 + 7 + 5 = 26$ ✓.` },
    ],
    answer: `a) 4; b) 17.`,
  },
  {
    type: 'example',
    title: 'Prímek és páratlanok',
    difficulty: 2,
    basedOn: 'Halmazműveletek',
    levels: NYOLCADIK,
    problem: `Az alaphalmaz $U = \\{1;\\ 2;\\ 3;\\ …;\\ 20\\}$. $A$ a prímszámok, $B$ a páratlan számok halmaza $U$-ban.
a) Add meg az $A \\cap B$ és az $A \\setminus B$ halmazt!
b) Hány eleme van az $A \\cup B$ halmaznak?
c) Hány eleme van az $\\overline{A \\cup B}$ halmaznak, és melyek ezek?`,
    steps: [
      { text: `$A = \\{2;\\ 3;\\ 5;\\ 7;\\ 11;\\ 13;\\ 17;\\ 19\\}$, 8 elem. $B$ = a 10 páratlan szám 1-től 19-ig. Vigyázz: az **1 nem prím**!` },
      {
        text: `**a)** A páratlan prímek: $A \\cap B = \\{3;\\ 5;\\ 7;\\ 11;\\ 13;\\ 17;\\ 19\\}$. Az egyetlen páros prím: $A \\setminus B = \\{2\\}$.`,
        figure: <VennDiagram sets={['A: prímek', 'B: páratlanok']} universe="U" values={{ A: [2], AB: [3, 5, 7, 11, 13, 17, 19], B: [1, 9, 15] }} />,
      },
      { text: `**b)** $|A \\cup B| = |A| + |B| - |A \\cap B| = 8 + 10 - 7 = 11$.` },
      {
        text: `**c)** $|\\overline{A \\cup B}| = 20 - 11 = 9$. Ezek a nem prím páros számok: 4, 6, 8, 10, 12, 14, 16, 18, 20. (Valóban 9 darab ✓.)`,
      },
    ],
    answer: `a) $A \\cap B = \\{3;\\ 5;\\ 7;\\ 11;\\ 13;\\ 17;\\ 19\\}$, $A \\setminus B = \\{2\\}$; b) 11; c) 9 elem: 4, 6, 8, …, 20.`,
  },

  { type: 'section', title: 'Felvételi szintű feladatok', levels: NYOLCADIK },
  {
    type: 'example',
    title: 'Három nyelv',
    difficulty: 3,
    basedOn: 'Három halmaz Venn-diagramja',
    levels: NYOLCADIK,
    problem: `Egy 30 fős csoportban 19-en tanulnak angolt, 12-en németet, 8-an franciát. Angolt és németet is 6-an, angolt és franciát is 5-en, németet és franciát is 3-an tanulnak; mindhárom nyelvet 2-en.
a) Hányan nem tanulnak egyik nyelvet sem?
b) Hányan tanulnak pontosan egy nyelvet?`,
    figure: <VennDiagram sets={['angol: 19', 'német: 12', 'francia: 8']} universe="30 fő" question={['none']} />,
    steps: [
      { text: `**1. Közép:** mindhárom nyelvet 2-en tanulják.` },
      {
        text: `**2. Pontosan két nyelv:** a páronkénti adatokból levonjuk a középső 2-t. Angol–német: $6 - 2 = 4$; angol–francia: $5 - 2 = 3$; német–francia: $3 - 2 = 1$.`,
      },
      {
        text: `**3. Csak egy nyelv:** a kör teljes számából levonjuk a körön belül már beírt számokat. Csak angol: $19 - (4 + 2 + 3) = 10$; csak német: $12 - (4 + 2 + 1) = 5$; csak francia: $8 - (3 + 2 + 1) = 2$.`,
        figure: (
          <VennDiagram
            sets={['angol: 19', 'német: 12', 'francia: 8']}
            universe="30 fő"
            values={{ ABC: 2, AB: 4, AC: 3, BC: 1, A: 10, B: 5, C: 2 }}
            question={['none']}
          />
        ),
      },
      {
        text: `**4. Egyik sem:** a körökben $2 + 4 + 3 + 1 + 10 + 5 + 2 = 27$ tanuló van, kívül $30 - 27 = 3$.
Pontosan egy nyelvet: $10 + 5 + 2 = 17$-en tanulnak.`,
      },
    ],
    answer: `a) 3; b) 17.`,
  },
  {
    type: 'example',
    title: 'Legalább hányan? Legfeljebb hányan?',
    difficulty: 3,
    basedOn: 'Megszámolás: ne számold kétszer a közös részt!',
    levels: NYOLCADIK,
    problem: `Egy 28 fős osztályban 17-en kedvelik a matematikát, 15-en a történelmet.
a) Legalább hányan kedvelik mindkét tantárgyat?
b) Legfeljebb hányan kedvelik mindkettőt?
c) Ha pontosan 6-an kedvelik mindkettőt, hányan nem kedvelik egyiket sem?`,
    steps: [
      {
        text: `**a)** Az unió legfeljebb az egész osztály lehet: $|M \\cup T| \\le 28$. Mivel $|M \\cap T| = |M| + |T| - |M \\cup T|$, a metszet akkor a legkisebb, ha az unió a legnagyobb: $17 + 15 - 28 = 4$.`,
      },
      {
        text: `**b)** A metszet nem lehet nagyobb a kisebbik halmaznál: $|M \\cap T| \\le 15$. Ez meg is valósulhat, ha mind a 15 történelemkedvelő a matekot is kedveli (ekkor $T \\subset M$).`,
      },
      {
        text: `**c)** $|M \\cup T| = 17 + 15 - 6 = 26$, tehát egyiket sem kedveli $28 - 26 = 2$ tanuló.`,
        figure: <VennDiagram sets={['matek: 17', 'töri: 15']} universe="28 tanuló" values={{ A: 11, AB: 6, B: 9, none: 2 }} highlight={['none']} />,
      },
    ],
    answer: `a) legalább 4; b) legfeljebb 15; c) 2.`,
  },

  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'A kör teljes száma a „csak” részbe kerül',
    wrong: `„12-en járnak énekkarra, 4-en mindkettőre. A diagramba: csak ének 12, közös rész 4.”`,
    why: `A 12 énekkaros között ott van a 4 is, aki focira is jár. Így a 4 tanulót kétszer írtuk be.`,
    right: `Csak énekkar: $12 - 4 = 8$. A kör **egészében** (8 + 4) van 12 tanuló.`,
  },
  {
    type: 'mistake',
    title: 'Összeadás kivonás nélkül',
    wrong: `„12-en járnak énekkarra, 9-en focira, tehát $12 + 9 = 21$-en járnak valamelyikre.”`,
    why: `Aki mindkettőre jár (4 fő), az a 12-ben is, a 9-ben is benne van, tehát kétszer számoltuk.`,
    right: `Valamelyikre $12 + 9 - 4 = 17$-en járnak.`,
  },
  {
    type: 'mistake',
    title: 'Az „egyik sem” kimarad',
    levels: FELSO,
    wrong: `„18-an kedvelik a kosarat, 14-en a focit, 5-en mindkettőt. Az osztály létszáma $18 + 14 - 5 = 27$.”`,
    why: `A $18 + 14 - 5$ csak azokat adja meg, akik **legalább az egyiket** kedvelik. Lehetnek olyanok is, akik egyiket sem.`,
    right: `A 27 az unió elemszáma. Az osztálylétszámhoz még hozzá kell adni az „egyik sem” részt, ha a feladat megadja; ha nem adja meg, a létszám nem határozható meg.`,
  },
  {
    type: 'tip',
    title: 'Ellenőrizz minden kört!',
    body: `Kitöltés után add össze az egyes körök részeit: ki kell jönnie a szövegben megadott számnak. A négy (három halmaznál nyolc) tartomány összege pedig az összes létszám.`,
  },
  {
    type: 'tip',
    title: 'Írd a kör mellé a teljes számot!',
    levels: FELSO,
    body: `A halmaz neve mellé írd oda a kör teljes elemszámát (pl. „ének: 12”), a tartományokba pedig a „csak” értékeket. Így nem keveredik össze a kettő.`,
  },

  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Halmazok az 1–20 számok között',
    points: 5,
    levels: NYOLCADIK,
    problem: `Az alaphalmaz $U = \\{1;\\ 2;\\ 3;\\ …;\\ 20\\}$. $A$ a 2-vel osztható, $B$ a 3-mal osztható számok halmaza $U$-ban.
a) Sorold fel az $A \\cap B$ halmaz elemeit!
b) Hány eleme van az $A \\cup B$ halmaznak?
c) Sorold fel az $\\overline{A \\cup B}$ halmaz elemeit!
d) Sorold fel a $B \\setminus A$ halmaz elemeit!`,
    figure: <VennDiagram sets={['A: 2-vel osztható', 'B: 3-mal osztható']} universe="U" />,
    steps: [
      { text: `$A$: 2, 4, 6, …, 20, összesen 10 elem. $B$: 3, 6, 9, 12, 15, 18, összesen 6 elem.` },
      { text: `**a)** A 2-vel és 3-mal is osztható számok a 6 többszörösei: $A \\cap B = \\{6;\\ 12;\\ 18\\}$.` },
      {
        text: `**b)** $|A \\cup B| = 10 + 6 - 3 = 13$.`,
        figure: <VennDiagram sets={['A: 2-vel osztható', 'B: 3-mal osztható']} universe="U" values={{ A: 7, AB: 3, B: 3, none: 7 }} />,
      },
      { text: `**c)** Ami se 2-vel, se 3-mal nem osztható: $\\overline{A \\cup B} = \\{1;\\ 5;\\ 7;\\ 11;\\ 13;\\ 17;\\ 19\\}$. Ellenőrzés: $20 - 13 = 7$ elem ✓.` },
      { text: `**d)** A 3-mal osztható páratlan számok: $B \\setminus A = \\{3;\\ 9;\\ 15\\}$.` },
    ],
    answer: `a) $\\{6;\\ 12;\\ 18\\}$; b) 13; c) $\\{1;\\ 5;\\ 7;\\ 11;\\ 13;\\ 17;\\ 19\\}$; d) $\\{3;\\ 9;\\ 15\\}$.`,
    scoring: [
      `a) 1 pont.`,
      `b) 2 pont: 1 pont $|A| = 10$ és $|B| = 6$ helyes megállapításáért, 1 pont a helyes eredményért (felsorolással is elfogadható).`,
      `c) 1 pont: csak hibátlan felsorolásért.`,
      `d) 1 pont.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Alma és banán',
    points: 4,
    levels: HATODIK,
    problem: `Egy 32 fős osztályban 20-an kedvelik az almát. 9-en az almát és a banánt is kedvelik, 6-an pedig egyiket sem.
a) Hányan kedvelik az almát, de a banánt nem?
b) Hányan kedvelik a banánt?
c) Hányan kedvelik a két gyümölcs közül pontosan az egyiket?`,
    figure: <VennDiagram sets={['alma: 20', 'banán']} universe="32 tanuló" values={{ AB: 9, none: 6 }} question={['A', 'B']} />,
    steps: [
      { text: `**a)** Csak alma: $20 - 9 = 11$.` },
      {
        text: `**b)** Legalább az egyiket $32 - 6 = 26$-an kedvelik. Ebből 20 az „alma” körben van, így csak banánt $26 - 20 = 6$-an kedvelnek. A banánt összesen $6 + 9 = 15$-en kedvelik.`,
        figure: <VennDiagram sets={['alma: 20', 'banán: 15']} universe="32 tanuló" values={{ A: 11, AB: 9, B: 6, none: 6 }} />,
      },
      { text: `**c)** Pontosan az egyiket: csak alma + csak banán $= 11 + 6 = 17$. Ellenőrzés: $11 + 9 + 6 + 6 = 32$ ✓.` },
    ],
    answer: `a) 11; b) 15; c) 17.`,
    scoring: [
      `a) 1 pont.`,
      `b) 2 pont: 1 pont a „csak banán” rész (6) kiszámításáért, 1 pont a 15-ért.`,
      `c) 1 pont.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Számok a diagramban',
    points: 3,
    levels: NEGYEDIK,
    problem: `Adottak a következő számok: **4, 5, 10, 13, 16, 20, 25, 27**. Az egyik kör a **páros** számoké, a másik a **0-ra vagy 5-re végződő** számoké.
a) Írd be a számokat a diagram megfelelő részébe!
b) Mely számok kerültek a két kör közös részébe?
c) Mely számok kerültek mindkét körön kívülre? Mi igaz ezekre a számokra?`,
    figure: <VennDiagram sets={['páros', '0-ra vagy 5-re végződik']} universe="" />,
    steps: [
      {
        text: `**a)** Minden számnál két kérdés. Páros: 4, 10, 16, 20. 0-ra vagy 5-re végződik: 5, 10, 20, 25. Ami mindkét listában szerepel, a közös részbe kerül.`,
        figure: <VennDiagram sets={['páros', '0-ra vagy 5-re végződik']} universe="" values={{ A: [4, 16], AB: [10, 20], B: [5, 25], none: [13, 27] }} />,
      },
      { text: `**b)** A közös részben: 10 és 20. Ezek párosak **és** 0-ra végződnek.` },
      { text: `**c)** Kívül: 13 és 27. Ezek **nem** párosak, és **nem** 0-ra vagy 5-re végződnek.` },
    ],
    answer: `a) csak páros: 4, 16; közös rész: 10, 20; csak 0-ra vagy 5-re végződő: 5, 25; kívül: 13, 27. b) 10, 20. c) 13, 27: se nem párosak, se nem 0-ra vagy 5-re végződnek.`,
    scoring: [`a) 1 pont: mind a 8 szám jó helyen.`, `b) 1 pont.`, `c) 1 pont: a két szám és a helyes indoklás.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.',
  },
];
