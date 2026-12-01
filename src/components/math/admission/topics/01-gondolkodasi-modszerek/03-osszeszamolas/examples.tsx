import type { ExamType, LessonBlock } from '../../../types';
import { TreeDiagram, uniformTree } from '../../../figures/TreeDiagram';
import { SlotDiagram } from '../../../figures/SlotDiagram';
import { DiceSumGrid, NumberCards } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const osszeszamolasExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A központi írásbelin az összeszámolási feladat ritkán „magányos”: általában **több részkérdésből** áll, és a részkérdések egyre nehezebbek. Az első kérdés még kijön felsorolással, a későbbiekhez már **rendszer** kell: szorzási szabály, feltételek kezelése, esetek szétválasztása, és néha a „fordított” számolás (komplementer).`,
    typicalTasks: [
      'Hány szám / kód / jelszó készíthető adott számjegyekből vagy betűkből?',
      'Hány ilyen szám **páros**, **osztható 5-tel**, **nagyobb** egy adott számnál?',
      'Hány esetben szerepel **legalább egyszer** valami?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén az összeszámolás többnyire **hétköznapi helyzetben** jelenik meg: menü, öltözet, számkártyák, kódok. A pontot a **rendszeres munkáért** adják: ha a felsorolásod áttekinthető, a javító látja, hogy nem hagytál ki semmit. A nagyobb esetszámnál a **szorzási szabály** a gyors út.`,
    typicalTasks: [
      'Hányféle menü / öltözet / útvonal választható?',
      'Hány kétjegyű vagy háromjegyű szám rakható ki a kártyákból?',
      'Hány ilyen szám páros, vagy nagyobb egy adott számnál?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén gyakran kérik, hogy **írd fel az összes lehetőséget**, vagy számold meg őket. Ilyenkor a legfontosabb, hogy **rendben** dolgozz: egy jó felsorolásban semmi sem marad ki, és semmi sem szerepel kétszer.`,
    typicalTasks: [
      'Milyen számokat lehet kirakni a számkártyákból?',
      'Hányféleképpen lehet kiválasztani egy pólót és egy nadrágot?',
      'Írd fel az összes lehetőséget!',
    ],
  },

  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Számkártyák',
    difficulty: 1,
    basedOn: "Rendszeres felsorolás",
    problem: `Három számkártyánk van: **2**, **5** és **7**. Hány háromjegyű számot rakhatunk ki belőlük, ha mindhárom kártyát felhasználjuk?`,
    figure: <NumberCards digits={[2, 5, 7]} />,
    steps: [
      { text: `Kezdjünk a **2**-essel az első helyen. Maradt az 5 és a 7, ezek kétféle sorrendben jöhetnek: **257**, **275**.` },
      { text: `Most az **5** áll elöl: **527**, **572**.` },
      { text: `Végül a **7** áll elöl: **725**, **752**.` },
      { text: `Minden első jegyhez 2 szám tartozik, és 3-féle első jegy van: $3 \\cdot 2 = 6$.` },
    ],
    answer: `**6** szám: 257, 275, 527, 572, 725, 752.`,
  },
  {
    type: 'example',
    title: 'Reggeli',
    difficulty: 1,
    basedOn: "Ágrajz",
    problem: `Bence reggelire egy italt és egy pékárut választ. Ital: **kakaó** vagy **tea**. Pékáru: **kifli**, **zsemle** vagy **pogácsa**. Hányféle reggelit választhat?`,
    steps: [
      {
        text: `Az első döntés az ital (2 ág), majd minden italhoz jön a pékáru (3 ág).`,
        figure: (
          <TreeDiagram
            branches={uniformTree([
              ['kakaó', 'tea'],
              ['kifli', 'zsemle', 'pogácsa'],
            ])}
            columnTitles={['ital', 'pékáru']}
            numberLeaves
          />
        ),
      },
      { text: `Megszámoljuk az ágak végeit: **6**.` },
      { text: `Figyeld meg: mindkét italhoz ugyanannyi (3) pékáru tartozik, ezért szorozhatunk is: $2 \\cdot 3 = 6$.` },
    ],
    answer: `**6**-féle reggelit.`,
  },
  {
    type: 'example',
    title: 'Feltétellel',
    difficulty: 2,
    basedOn: "Rendszeres felsorolás",
    levels: NEGYEDIK,
    problem: `Peti a **3**, **4** és **5** számkártyákból kétjegyű számokat rak ki (egy számban egy kártyát csak egyszer használ). Hány ilyen szám **nagyobb 40-nél**?`,
    figure: <NumberCards digits={[3, 4, 5]} />,
    steps: [
      { text: `Először írjuk fel **az összes** kétjegyű számot rendben: 34, 35, 43, 45, 53, 54.` },
      { text: `Most húzzuk ki, ami nem nagyobb 40-nél: ~~34~~, ~~35~~. Ezek 3-mal kezdődnek, tehát 40-nél kisebbek.` },
      { text: `Ami marad: 43, 45, 53, 54.` },
    ],
    answer: `**4** ilyen szám van.`,
  },
  {
    type: 'example',
    title: '„És” vagy „vagy”?',
    difficulty: 1,
    basedOn: "„És” vagy „vagy”: szorzás vagy összeadás?",
    levels: FELSO,
    problem: `Dömötörék a faluból a városba vagy busszal, vagy vonattal mennek. Délelőtt **3** busz és **2** vonat indul.
a) Hányféleképpen juthatnak be délelőtt a városba?
b) Délután visszafelé is 3 busz és 2 vonat közül választhatnak. Hányféleképpen tehetik meg az oda-vissza utat?`,
    steps: [
      { text: `**a)** Egy járművel utaznak: busszal **vagy** vonattal. A két csoport kizárja egymást, ezért összeadunk: $3 + 2 = 5$.` },
      { text: `**b)** Oda **és** vissza is választanak, ez két egymás utáni döntés: az odaútra 5, a visszaútra is 5 lehetőség, így szorzunk: $5 \\cdot 5 = 25$.` },
    ],
    answer: `a) 5; b) 25.`,
  },

  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Két dobókocka',
    difficulty: 2,
    basedOn: "Táblázat",
    problem: `Egy piros és egy kék dobókockával dobunk. Hányféleképpen lehet a dobott számok **összege 8**?`,
    steps: [
      {
        text: `Készítsünk 6×6-os táblázatot: a sor a piros, az oszlop a kék kocka száma, a mezőben az összeg áll.`,
        figure: <DiceSumGrid target={8} />,
      },
      { text: `A 8-as összegű mezők egy átlóban vannak: (2; 6), (3; 5), (4; 4), (5; 3), (6; 2).` },
      { text: `A (3; 5) és az (5; 3) **különböző** eset, mert a kockák színe más: egyszer a piros mutat 3-at, egyszer a kék.` },
    ],
    answer: `**5**-féleképpen.`,
  },
  {
    type: 'example',
    title: 'Háromjegyű számok – ismétléssel és anélkül',
    difficulty: 2,
    basedOn: "A szorzási szabály",
    levels: FELSO,
    problem: `A **0, 1, 2, 3, 4** számjegyekből háromjegyű számokat készítünk.
a) Hány ilyen szám van, ha egy számjegy **többször is** szerepelhet?
b) Hány ilyen szám van, ha a számjegyek **különbözők**?`,
    steps: [
      {
        text: `**a)** Az első helyen **nem állhat 0**, ezért ott csak 4 lehetőség van (1, 2, 3, 4). A második és a harmadik helyre mind az 5 jegy kerülhet.`,
        figure: (
          <SlotDiagram
            slots={[
              { value: '4', label: 'százas', restricted: true, note: '0 nem' },
              { value: '5', label: 'tízes' },
              { value: '5', label: 'egyes' },
            ]}
            result="100"
          />
        ),
      },
      {
        text: `**b)** Első hely: 4 lehetőség (nem 0). Második hely: az 5 jegyből egy már elfogyott, **de a 0 most már beállhat**, tehát 4 lehetőség. Harmadik hely: 3 lehetőség.`,
        figure: (
          <SlotDiagram
            slots={[
              { value: '4', label: 'százas', restricted: true, note: '0 nem' },
              { value: '4', label: 'tízes' },
              { value: '3', label: 'egyes' },
            ]}
            result="48"
          />
        ),
      },
    ],
    answer: `a) $4 \\cdot 5 \\cdot 5 = 100$; b) $4 \\cdot 4 \\cdot 3 = 48$.`,
  },
  {
    type: 'example',
    title: 'Páros számok',
    difficulty: 2,
    basedOn: "Feltételek és esetek",
    levels: FELSO,
    problem: `Hány **páros** háromjegyű szám készíthető az **1, 2, 3, 4, 5** jegyekből, ha a jegyek különbözők?`,
    steps: [
      {
        text: `A „kényes” hely az **utolsó**: páros számnál ott 2 vagy 4 állhat, tehát **2** lehetőség.`,
      },
      {
        text: `Az első helyre a maradék 4 jegy bármelyike jöhet (0 nincs a jegyek között), a középsőre a maradék 3.`,
        figure: (
          <SlotDiagram
            slots={[
              { value: '4', label: 'százas' },
              { value: '3', label: 'tízes' },
              { value: '2', label: 'egyes', restricted: true, note: '2 vagy 4' },
            ]}
            result="24"
          />
        ),
      },
    ],
    answer: `$2 \\cdot 4 \\cdot 3 = 24$ páros szám.`,
  },

  { type: 'section', title: 'Felvételi szintű feladatok', levels: NYOLCADIK },
  {
    type: 'example',
    title: 'Páros számok a 0-val',
    difficulty: 3,
    basedOn: "Feltételek és esetek",
    levels: NYOLCADIK,
    problem: `Hány **páros** háromjegyű szám készíthető a **0, 1, 2, 3, 4** jegyekből, ha a jegyek különbözők?`,
    steps: [
      {
        text: `**1. eset: a szám 0-ra végződik.** Ekkor a 0 „elfogyott”, az első helyre 4 jegy jöhet, a középsőre 3: $4 \\cdot 3 = 12$.`,
        figure: (
          <SlotDiagram
            slots={[
              { value: '4', label: 'százas' },
              { value: '3', label: 'tízes' },
              { value: '1', label: 'egyes', restricted: true, note: '0' },
            ]}
            result="12"
          />
        ),
      },
      {
        text: `**2. eset: a szám 2-re vagy 4-re végződik** (2 lehetőség). Az első helyre nem jöhet a 0 és nem jöhet a már felhasznált jegy: 3 lehetőség. A középsőre a maradék 3 (a 0 is!).`,
        figure: (
          <SlotDiagram
            slots={[
              { value: '3', label: 'százas', restricted: true, note: '0 nem' },
              { value: '3', label: 'tízes' },
              { value: '2', label: 'egyes', restricted: true, note: '2 vagy 4' },
            ]}
            result="18"
          />
        ),
      },
      { text: `A két eset kizárja egymást, ezért összeadunk: $12 + 18 = 30$.` },
      {
        text: `*Ellenőrzés:* az összes különböző jegyű háromjegyű szám $4 \\cdot 4 \\cdot 3 = 48$; a páratlanok (1-re vagy 3-ra végződők) $2 \\cdot 3 \\cdot 3 = 18$; és $48 - 18 = 30$. ✓`,
      },
    ],
    answer: `**30** páros szám.`,
  },
  {
    type: 'example',
    title: 'Legalább egy 7-es',
    difficulty: 3,
    basedOn: "„Legalább egy”: számolj fordítva!",
    levels: NYOLCADIK,
    problem: `Egy négyjegyű PIN-kód minden helyén 0 és 9 közötti számjegy állhat (ismétlődhetnek, a kód kezdődhet 0-val is). Hány olyan kód van, amelyben **legalább egyszer** szerepel a 7-es?`,
    steps: [
      { text: `Összes kód: minden helyen 10 lehetőség, $10 \\cdot 10 \\cdot 10 \\cdot 10 = 10\\,000$.` },
      { text: `Rossz kódok (egyáltalán nincs bennük 7-es): minden helyen 9 lehetőség, $9^4 = 6561$.` },
      { text: `Jó kódok: $10\\,000 - 6561 = 3439$.` },
      {
        text: `Miért nem számoltuk közvetlenül? Mert a „legalább egy” jelentheti azt is, hogy 1, 2, 3 vagy 4 hetes van a kódban, és mindegyik esetben azt is figyelni kellene, hol áll a 7-es. Ez sok hibalehetőség.`,
      },
    ],
    answer: `**3439** kód.`,
  },

  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'A nulla az első helyen',
    levels: FELSO,
    wrong: `„A 0, 1, 2, 3 jegyekből különböző jegyű háromjegyű szám: $4 \\cdot 3 \\cdot 2 = 24$.”`,
    why: `Ebben a 24-ben benne vannak a 0-val kezdődő „számok” is (pl. 012), pedig azok nem háromjegyűek.`,
    right: `Az első helyre csak 3 jegy kerülhet (1, 2, 3), a másodikra a maradék 3 (most már a 0 is), a harmadikra 2: $3 \\cdot 3 \\cdot 2 = 18$.`,
  },
  {
    type: 'mistake',
    title: 'Ismétlődhet vagy nem?',
    wrong: `„Hány kétjegyű szám készíthető az 1, 2, 3 jegyekből? $3 \\cdot 2 = 6$.”`,
    why: `A feladat nem tiltotta, hogy egy jegy kétszer szerepeljen, így a 11, 22, 33 is jó.`,
    right: `Ha a jegyek ismétlődhetnek: $3 \\cdot 3 = 9$ (11, 12, 13, 21, 22, 23, 31, 32, 33). Mindig olvasd el, **szabad-e ismételni**!`,
  },
  {
    type: 'tip',
    title: 'Mikor éri meg ágrajzot rajzolni?',
    body: `Ha legfeljebb kb. **10–12** lehetőség van, vagy ha az ágak **nem egyformák** (például valamelyik lehetőség kizár egy másikat). Nagyobb esetszámnál az ágrajz csak az elejét mutassa meg, a többit a szorzási szabály adja.`,
  },
  {
    type: 'tip',
    title: 'Ellenőrizz kis esettel!',
    levels: FELSO,
    body: `Ha nem vagy biztos a szorzatodban, csökkentsd le a feladatot (pl. 5 jegy helyett 3 jeggyel), sorold fel az eseteket, és nézd meg, ugyanazt adja-e a módszered. Ha a kis esetben stimmel, valószínűleg jó a gondolatmenet.`,
  },

  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Kódzár',
    points: 4,
    levels: NYOLCADIK,
    problem: `Egy kerékpárlakat négyjegyű kódját az **1, 2, 3, 4, 5, 6** számjegyekből lehet beállítani (egy számjegy többször is szerepelhet).
a) Hány különböző kód állítható be?
b) Hány olyan kód van, amelyben minden számjegy különböző?
c) Hány olyan kód van, amely páratlan számjeggyel kezdődik és páros számjegyre végződik?`,
    steps: [
      { text: `**a)** Mind a 4 helyen 6 lehetőség: $6^4 = 1296$.` },
      { text: `**b)** A helyek sorban 6, 5, 4, 3 lehetőséget adnak: $6 \\cdot 5 \\cdot 4 \\cdot 3 = 360$.` },
      {
        text: `**c)** Kezdjük a kényes helyekkel: első helyen 3 páratlan (1, 3, 5), utolsón 3 páros (2, 4, 6). A két középső hely szabad: 6–6 lehetőség.`,
        figure: (
          <SlotDiagram
            slots={[
              { value: '3', label: '1. jegy', restricted: true, note: 'páratlan' },
              { value: '6', label: '2. jegy' },
              { value: '6', label: '3. jegy' },
              { value: '3', label: '4. jegy', restricted: true, note: 'páros' },
            ]}
            result="324"
          />
        ),
      },
    ],
    answer: `a) 1296; b) 360; c) $3 \\cdot 6 \\cdot 6 \\cdot 3 = 324$.`,
    scoring: [
      `a) 1 pont: helyes szorzat és eredmény.`,
      `b) 1 pont: a csökkenő tényezők ($6 \\cdot 5 \\cdot 4 \\cdot 3$) és az eredmény.`,
      `c) 2 pont: 1 pont a megkötött helyek helyes számáért (3 és 3), 1 pont a helyes végeredményért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Menza',
    points: 4,
    levels: HATODIK,
    problem: `Az iskolai menzán ma 3-féle leves, 4-féle főétel és 2-féle desszert közül lehet választani.
a) Hányféle háromfogásos (leves + főétel + desszert) ebédet állíthatunk össze?
b) Zsófi nem eszik halat (a 4 főétel közül az egyik hal), és a 2 desszert közül csak a gyümölcssalátát kéri. Hányféle háromfogásos ebéd közül választhat?
c) Gergő csak két fogást eszik: vagy levest és főételt, vagy főételt és desszertet. Hányféle ebédet választhat?`,
    steps: [
      { text: `**a)** $3 \\cdot 4 \\cdot 2 = 24$.` },
      { text: `**b)** Leves: 3, főétel: 3 (a hal kiesik), desszert: 1. Tehát $3 \\cdot 3 \\cdot 1 = 9$.` },
      {
        text: `**c)** Két eset van, és ezek kizárják egymást. Leves + főétel: $3 \\cdot 4 = 12$. Főétel + desszert: $4 \\cdot 2 = 8$. Összesen $12 + 8 = 20$.`,
      },
    ],
    answer: `a) 24; b) 9; c) 20.`,
    scoring: [
      `a) 1 pont.`,
      `b) 1 pont: a csökkentett lehetőségszámok (3, 3, 1) és az eredmény.`,
      `c) 2 pont: 1 pont a két eset külön kiszámolásáért, 1 pont az összeadásért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Számkártyák',
    points: 3,
    levels: NEGYEDIK,
    problem: `Négy számkártyánk van: **1**, **3**, **5**, **8**. Két kártyából kétjegyű számot rakunk ki.
a) Hány különböző kétjegyű számot rakhatunk ki?
b) Ezek közül hány páros?
c) Ezek közül hány nagyobb 50-nél?`,
    figure: <NumberCards digits={[1, 3, 5, 8]} />,
    steps: [
      {
        text: `**a)** Rendben felsorolva:
- 1-gyel kezdődők: 13, 15, 18
- 3-mal kezdődők: 31, 35, 38
- 5-tel kezdődők: 51, 53, 58
- 8-cal kezdődők: 81, 83, 85

Minden első jegyhez 3 szám tartozik: $4 \\cdot 3 = 12$.`,
      },
      { text: `**b)** Páros az a szám, amelynek az utolsó jegye páros; itt csak a 8 páros. Ilyen szám: 18, 38, 58.` },
      { text: `**c)** 50-nél nagyobbak az 5-tel és 8-cal kezdődők: 51, 53, 58, 81, 83, 85.` },
    ],
    answer: `a) 12; b) 3; c) 6.`,
    scoring: [`a) 1 pont: helyes, teljes felsorolás vagy indoklás.`, `b) 1 pont.`, `c) 1 pont.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.',
  },
];
