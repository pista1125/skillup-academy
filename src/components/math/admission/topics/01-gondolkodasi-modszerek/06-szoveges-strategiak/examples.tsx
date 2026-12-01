import type { ExamType, LessonBlock } from '../../../types';
import { BackwardChain, LogicGrid, TapeDiagram, TrialTable, grid } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const HAZAK = { rowLabels: ['Anna', 'Bálint', 'Csilla'], colLabels: ['piros', 'kék', 'zöld'] };
const SPORTOK = { rowLabels: ['Ádám', 'Bea', 'Csongor', 'Dalma'], colLabels: ['úszás', 'foci', 'tenisz', 'judo'] };

export const szovegesExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályosok felvételijén a szöveges feladatok jellemzően **több részkérdésből** állnak, és a gondolkodást pontozzák: a jó terv (ábra, egyenlet, táblázat) akkor is ér pontot, ha a végén elszámolod. Gyakoriak a **törtrészes**, „maradékos” történetek, a **visszafelé** megoldandó feladatok és a több feltételt egyszerre teljesítő **fejtörők**.`,
    typicalTasks: [
      'Mennyi volt az elején, ha ennyi maradt? (törtrészek, „felét és még…”)',
      'Mennyi jut az egyes szereplőkre, ha ismerjük az arányokat és az összeget?',
      'Melyik szám teljesíti egyszerre az összes feltételt?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén a szöveges feladatok gyakran hétköznapi helyzetekről szólnak: pénz, utazás, állatok, osztálykirándulás. Sokszor előkerül a **törtrész** („a harmadát elköltötte…”), a **visszafelé következtetés** és a **rendszeres próbálgatás**. Érdemes a megoldás mellé ábrát vagy táblázatot rajzolni: ebből látszik a gondolatmeneted.`,
    typicalTasks: [
      'Mennyi pénze volt eredetileg, ha ennyi maradt?',
      'Hány tyúk és hány nyúl van, ha ismerjük a fejek és a lábak számát?',
      'Ki melyik sportot űzi? (logikai táblázat)',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén a szöveges feladatok rövid történetek: „gondoltam egy számra”, kinek mennyi matricája van, ki melyik házban lakik. A legfontosabb, hogy **rendben** dolgozz: rajzolj, írd le a számolást, és a végén **ellenőrizd** a szöveg alapján.`,
    typicalTasks: [
      'Gondoltam egy számra… Melyik számra gondoltam?',
      'Kinek mennyi van, ha együtt ennyi, és az egyiknek ennyivel több van?',
      'Ki melyik házban lakik? Kinek milyen állata van?',
    ],
  },

  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Gondoltam egy számra',
    difficulty: 1,
    basedOn: 'Visszafelé következtetés',
    problem: `Gondoltam egy számra. Hozzáadtam 12-t, az eredményt elosztottam 4-gyel, majd elvettem belőle 3-at. Így 5-öt kaptam. Melyik számra gondoltam?`,
    figure: <BackwardChain boxes={['?', '', '', '5']} ops={['+ 12', ': 4', '− 3']} />,
    steps: [
      { text: `Az ismert szám az 5, a **végeredmény**. Innen indulunk visszafelé, a fordított műveletekkel.` },
      {
        text: `Az utolsó lépés „$-3$” volt, ezért $5 + 3 = 8$. Előtte „$:4$”, ezért $8 \\cdot 4 = 32$. Legelöl „$+12$”, ezért $32 - 12 = 20$.`,
        figure: <BackwardChain boxes={['20', '32', '8', '5']} ops={['+ 12', ': 4', '− 3']} inverse={['− 12', '· 4', '+ 3']} />,
      },
      { text: `*Ellenőrzés előre:* $20 + 12 = 32$, $32 : 4 = 8$, $8 - 3 = 5$. ✓` },
    ],
    answer: `A **20**-ra gondoltam.`,
  },
  {
    type: 'example',
    title: 'Matricák',
    difficulty: 1,
    basedOn: 'Szakaszos ábra (szalagmodell)',
    problem: `Lilinek és Borinak együtt 46 matricája van. Lilinek 8-cal több matricája van, mint Borinak. Hány matricája van egyenként a két lánynak?`,
    figure: (
      <TapeDiagram
        unit={110}
        rows={[
          { label: 'Bori', segs: [{ w: 1, text: '?' }] },
          { label: 'Lili', segs: [{ w: 1, text: '?' }, { w: 0.4, text: '8', tone: 'extra' }] },
        ]}
        total="46"
      />
    ),
    steps: [
      { text: `Bori a kisebb, ő kapja az alapszalagot. Lili szalagja ugyanilyen, plusz egy 8-as toldalék. A két szalag együtt 46.` },
      { text: `Ha a 8-as toldalékot levágjuk, két egyforma szalag marad: $46 - 8 = 38$.` },
      { text: `Egy szalag: $38 : 2 = 19$. Ennyi Borié. Lilié: $19 + 8 = 27$.` },
      { text: `*Ellenőrzés:* $19 + 27 = 46$ ✓, és $27 - 19 = 8$ ✓.` },
    ],
    answer: `Borinak **19**, Lilinek **27** matricája van.`,
  },
  {
    type: 'example',
    title: 'Ki melyik házban lakik?',
    difficulty: 1,
    basedOn: 'Logikai táblázat',
    problem: `Anna, Bálint és Csilla egy utcában lakik, egy piros, egy kék és egy zöld házban (mindenki másikban).
- Bálint a kék házban lakik.
- Anna nem a piros házban lakik.

Ki melyik házban lakik?`,
    figure: <LogicGrid {...HAZAK} cells={grid('...', '...', '...')} />,
    steps: [
      {
        text: `Bálint a kékben lakik: ✓. Bálint sorának és a kék oszlopnak a többi mezőjébe ✗ kerül.`,
        figure: (
          <LogicGrid
            {...HAZAK}
            cells={grid('.x.', 'xvx', '.x.')}
            fresh={[
              [false, true, false],
              [true, true, true],
              [false, true, false],
            ]}
          />
        ),
      },
      {
        text: `Anna nem a pirosban lakik: ✗. Anna sorában csak a zöld maradt, tehát ✓. A zöld oszlopban Csillához ✗, így Csillának csak a piros marad: ✓.`,
        figure: (
          <LogicGrid
            {...HAZAK}
            cells={grid('xxv', 'xvx', 'vxx')}
            fresh={[
              [true, false, true],
              [false, false, false],
              [true, false, true],
            ]}
          />
        ),
      },
      { text: `*Ellenőrzés:* Bálint a kékben ✓; Anna a zöldben, tehát nem a pirosban ✓; mindenki más házban lakik ✓.` },
    ],
    answer: `Anna a **zöld**, Bálint a **kék**, Csilla a **piros** házban lakik.`,
  },
  {
    type: 'example',
    title: 'Apa és Marci',
    difficulty: 2,
    basedOn: 'Szakaszos ábra (szalagmodell)',
    levels: NEGYEDIK,
    problem: `Marci apja háromszor annyi idős, mint Marci, és 26 évvel idősebb nála. Hány éves Marci, és hány éves az apja?`,
    steps: [
      {
        text: `Marci kapja az alapszalagot (1 egység), apa háromszor annyit (3 egység). A különbség az a két egység, amennyivel apa szalagja hosszabb, és ez 26 év.`,
        figure: (
          <TapeDiagram
            rows={[
              { label: 'Marci', segs: [{ w: 1, text: '?' }] },
              { label: 'apa', segs: [{ w: 1 }, { w: 1, tone: 'rest' }, { w: 1, tone: 'rest' }] },
            ]}
            braces={[{ row: 1, from: 1, to: 3, text: '26 év' }]}
          />
        ),
      },
      { text: `Két egység 26 év, tehát egy egység $26 : 2 = 13$ év. Ennyi idős Marci.` },
      { text: `Apa: $3 \\cdot 13 = 39$ éves. *Ellenőrzés:* $39$ tényleg háromszor 13 ✓, és $39 - 13 = 26$ ✓.` },
    ],
    answer: `Marci **13**, az apja **39** éves.`,
  },

  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Kerékpárok és triciklik',
    difficulty: 2,
    basedOn: 'Rendszeres próbálgatás táblázattal',
    levels: NEGYEDIK,
    problem: `Egy kölcsönzőben 9 jármű van: kétkerekű kerékpárok és háromkerekű triciklik. A járműveknek összesen 22 kereke van. Hány kerékpár és hány tricikli van a kölcsönzőben?`,
    steps: [
      { text: `Próbálgassunk rendben! Kezdjük azzal, hogy mind a 9 jármű kerékpár: ekkor $9 \\cdot 2 = 18$ kerék van. Ez kevés.` },
      {
        text: `Cseréljünk egyesével egy kerékpárt triciklire. A járművek száma marad 9, a kerekek száma mindig **1-gyel** nő (2 helyett 3 kerék).`,
        figure: (
          <TrialTable
            headers={['kerékpár', 'tricikli', 'járművek', 'kerekek']}
            rows={[
              ['9', '0', '9', '18'],
              ['8', '1', '9', '19'],
              ['7', '2', '9', '20'],
              ['6', '3', '9', '21'],
              ['5', '4', '9', '22 ✓'],
            ]}
            highlightRow={4}
          />
        ),
      },
      { text: `*Ellenőrzés:* $5 \\cdot 2 + 4 \\cdot 3 = 10 + 12 = 22$ kerék ✓, és $5 + 4 = 9$ jármű ✓.` },
    ],
    answer: `**5** kerékpár és **4** tricikli van.`,
  },
  {
    type: 'example',
    title: 'Tyúkok és nyulak',
    difficulty: 2,
    basedOn: 'Rendszeres próbálgatás táblázattal',
    levels: FELSO,
    problem: `Egy udvaron tyúkok és nyulak vannak. Összesen 15 fejet és 44 lábat számoltunk. Hány tyúk és hány nyúl van az udvaron?`,
    steps: [
      { text: `Induljunk abból, hogy mind a 15 állat tyúk: ekkor $15 \\cdot 2 = 30$ láb van. A 44-hez képest hiányzik $44 - 30 = 14$ láb.` },
      { text: `Egy tyúkot nyúlra cserélve a fejek száma nem változik, a lábak száma **2-vel** nő. A hiányzó 14 lábhoz $14 : 2 = 7$ csere kell.` },
      {
        text: `Táblázatban is látszik a szabályosság, a 7. cserénél jutunk el a 44-hez:`,
        figure: (
          <TrialTable
            headers={['tyúk', 'nyúl', 'fejek', 'lábak']}
            rows={[
              ['15', '0', '15', '30'],
              ['14', '1', '15', '32'],
              ['13', '2', '15', '34'],
              ['…', '…', '…', '…'],
              ['8', '7', '15', '44 ✓'],
            ]}
            highlightRow={4}
          />
        ),
      },
      { text: `*Ellenőrzés:* $8 + 7 = 15$ fej ✓; $8 \\cdot 2 + 7 \\cdot 4 = 16 + 28 = 44$ láb ✓.` },
    ],
    answer: `**8** tyúk és **7** nyúl van.`,
  },
  {
    type: 'example',
    title: 'Zsebpénz',
    difficulty: 2,
    basedOn: 'Szakaszos ábra törtrészekkel',
    levels: FELSO,
    problem: `Dóra a zsebpénze harmadát egy könyvre költötte, a maradék felét moziba vitte, és így 1200 Ft-ja maradt. Mennyi volt Dóra zsebpénze?`,
    steps: [
      { text: `Az első tört harmad, ezért a zsebpénzt **3 egyenlő részre** vágjuk. Egy rész a könyv, a maradék 2 rész.` },
      {
        text: `A „fele” **a maradékra** vonatkozik: a 2 rész fele 1 rész, ez a mozi. Ami megmaradt, az is 1 rész, és ez 1200 Ft.`,
        figure: (
          <TapeDiagram
            unit={100}
            labelWidth={76}
            rows={[
              {
                label: 'zsebpénz',
                segs: [
                  { w: 1, text: 'könyv', tone: 'used' },
                  { w: 1, text: 'mozi', tone: 'extra' },
                  { w: 1, text: '1200 Ft', tone: 'rest' },
                ],
              },
            ]}
            braces={[
              { row: 0, from: 1, to: 3, text: 'maradék a könyv után', side: 'top' },
              { row: 0, from: 0, to: 3, text: '?' },
            ]}
          />
        ),
      },
      { text: `Egy rész 1200 Ft, a zsebpénz 3 rész: $3 \\cdot 1200 = 3600$ Ft.` },
      { text: `*Ellenőrzés:* $3600 : 3 = 1200$ Ft a könyv, maradt $2400$ Ft; ennek fele $1200$ Ft a mozi, maradt $1200$ Ft ✓.` },
    ],
    answer: `Dóra zsebpénze **3600 Ft** volt.`,
  },
  {
    type: 'example',
    title: 'Háromnapos túra',
    difficulty: 2,
    basedOn: 'Visszafelé következtetés',
    levels: FELSO,
    problem: `Egy osztály háromnapos túrán vett részt. Az első napon a teljes útvonal $\\frac{2}{5}$ részét tették meg, a második napon a **maradék** $\\frac{3}{4}$ részét, a harmadik napon pedig a hátralévő 9 km-t. Milyen hosszú volt a teljes útvonal?`,
    steps: [
      {
        text: `Visszafelé haladunk, a végéről. A második nap a maradék $\\frac{3}{4}$ részét tették meg, tehát a harmadik napra ennek a maradéknak $\\frac{1}{4}$ része jutott: ez a 9 km.`,
        figure: (
          <TapeDiagram
            unit={66}
            labelWidth={96}
            rows={[
              {
                label: '1. nap után',
                segs: [
                  { w: 1, tone: 'extra' },
                  { w: 1, tone: 'extra' },
                  { w: 1, tone: 'extra' },
                  { w: 1, text: '9 km', tone: 'rest' },
                ],
              },
            ]}
            braces={[
              { row: 0, from: 0, to: 3, text: '2. nap', side: 'top' },
              { row: 0, from: 3, to: 4, text: '3. nap', side: 'top' },
            ]}
          />
        ),
      },
      { text: `Az első nap utáni maradék tehát $4 \\cdot 9 = 36$ km.` },
      { text: `Az első napon $\\frac{2}{5}$ részt tettek meg, így a 36 km a teljes út $\\frac{3}{5}$ része. Egy ötöd: $36 : 3 = 12$ km, a teljes út: $5 \\cdot 12 = 60$ km.` },
      {
        text: `*Ellenőrzés:* 1. nap: $60$ km $\\frac{2}{5}$ része $24$ km, marad $36$ km. 2. nap: $36$ km $\\frac{3}{4}$ része $27$ km, marad $9$ km ✓.`,
      },
    ],
    answer: `A teljes útvonal **60 km** hosszú volt.`,
  },
  {
    type: 'example',
    title: 'Ki milyen sportot űz?',
    difficulty: 2,
    basedOn: 'Logikai táblázat',
    levels: FELSO,
    problem: `Ádám, Bea, Csongor és Dalma négy különböző sportot űz: úszás, foci, tenisz, judo (mindenki pontosan egyet).
1. Ádám nem úszik és nem focizik.
2. Bea nem teniszezik és nem judózik.
3. Csongor nem teniszezik és nem focizik.
4. Dalma nem úszik és nem judózik.
5. Az úszó nem Bea.

Ki melyik sportot űzi?`,
    steps: [
      {
        text: `Az 1–4. feltételből közvetlenül ✗-eket írunk be. Még egyik sorban sincs egyetlen üres mező, ezért kell az 5. feltétel.`,
        figure: <LogicGrid {...SPORTOK} cells={grid('xx..', '..xx', '.xx.', 'x..x')} />,
      },
      {
        text: `5. feltétel: Bea nem úszik → ✗. Bea sorában csak a foci maradt: ✓. A foci oszlopban Dalmához ✗, így Dalmának csak a tenisz marad: ✓. A tenisz oszlopban Ádámhoz is ✗.`,
        figure: (
          <LogicGrid
            {...SPORTOK}
            cells={grid('xxx.', 'xvxx', '.xx.', 'xxvx')}
            fresh={[
              [false, false, true, false],
              [true, true, false, false],
              [false, false, false, false],
              [false, true, true, false],
            ]}
          />
        ),
      },
      {
        text: `Ádám sorában csak a judo maradt: ✓. A judo oszlopban Csongorhoz ✗, így Csongornak az úszás marad: ✓.`,
        figure: (
          <LogicGrid
            {...SPORTOK}
            cells={grid('xxxv', 'xvxx', 'vxxx', 'xxvx')}
            fresh={[
              [false, false, false, true],
              [false, false, false, false],
              [true, false, false, true],
              [false, false, false, false],
            ]}
          />
        ),
      },
      { text: `*Ellenőrzés:* mind az öt feltételt végigolvasva mindegyik teljesül, és minden sorban, oszlopban pontosan egy ✓ van.` },
    ],
    answer: `Ádám **judózik**, Bea **focizik**, Csongor **úszik**, Dalma **teniszezik**.`,
  },

  { type: 'section', title: 'Felvételi szintű feladatok', levels: NYOLCADIK },
  {
    type: 'example',
    title: 'Három testvér gyűjtése',
    difficulty: 3,
    basedOn: 'A szakaszos ábrától az egyenletig',
    levels: NYOLCADIK,
    problem: `Három testvér, Anna, Bence és Csaba együtt 23 000 Ft-ot gyűjtött egy közös ajándékra. Bence kétszer annyit gyűjtött, mint Csaba, Anna pedig 3000 Ft-tal többet, mint Bence. Mennyit gyűjtött egyenként a három testvér?`,
    steps: [
      {
        text: `Mindenkit Csabához hasonlítanak, ő kapja az egységet: legyen Csaba gyűjtése $x$. Bence $2x$, Anna $2x + 3000$.`,
        figure: (
          <TapeDiagram
            unit={80}
            rows={[
              { label: 'Csaba', segs: [{ w: 1, text: 'x' }] },
              { label: 'Bence', segs: [{ w: 1, text: 'x' }, { w: 1, text: 'x' }] },
              { label: 'Anna', segs: [{ w: 1, text: 'x' }, { w: 1, text: 'x' }, { w: 0.85, text: '3000', tone: 'extra' }] },
            ]}
            total="23 000"
          />
        ),
      },
      {
        text: `Az ábráról az egyenlet: 5 egység és még 3000 együtt 23 000.

$$
x + 2x + (2x + 3000) = 23\\,000
$$

$$
5x + 3000 = 23\\,000 \\quad\\Rightarrow\\quad 5x = 20\\,000 \\quad\\Rightarrow\\quad x = 4000
$$`,
      },
      { text: `Csaba $4000$ Ft, Bence $2 \\cdot 4000 = 8000$ Ft, Anna $8000 + 3000 = 11\\,000$ Ft.` },
      {
        text: `*Ellenőrzés a szöveg alapján:* $4000 + 8000 + 11\\,000 = 23\\,000$ ✓; Bence kétszer annyit gyűjtött, mint Csaba ✓; Anna 3000-rel többet, mint Bence ✓. *Becslés:* az átlag kb. 7700 Ft, és valóban Csaba ennél kevesebbet, Anna többet gyűjtött.`,
      },
    ],
    answer: `Anna **11 000 Ft**-ot, Bence **8000 Ft**-ot, Csaba **4000 Ft**-ot gyűjtött.`,
  },
  {
    type: 'example',
    title: 'Elfogyó almák',
    difficulty: 3,
    basedOn: 'Visszafelé következtetés',
    levels: NYOLCADIK,
    problem: `Egy kosárban almák voltak. Az első vevő elvitte az almák felét és még 2 almát. A második vevő a megmaradt almák felét és még 2 almát vitte el. A harmadik vevő is a megmaradt almák felét és még 2 almát vitte el, és ezzel a kosár kiürült. Hány alma volt eredetileg a kosárban?`,
    steps: [
      {
        text: `Minden vevő ugyanazt csinálja: előre $:2$, majd $-2$. Visszafelé a sorrend és a műveletek is megfordulnak: **előbb $+2$, utána $\\cdot 2$**.`,
        figure: <BackwardChain boxes={['?', '', '0']} ops={[': 2', '− 2']} inverse={['· 2', '+ 2']} />,
      },
      {
        text: `A végén 0 alma maradt. Haladjunk vevőnként visszafelé:

| vevő | utána maradt | előtte volt |
|---|---|---|
| 3. | 0 | $(0 + 2) \\cdot 2 = 4$ |
| 2. | 4 | $(4 + 2) \\cdot 2 = 12$ |
| 1. | 12 | $(12 + 2) \\cdot 2 = 28$ |`,
      },
      {
        text: `*Ellenőrzés előre:* 28-ból az első vevő $14 + 2 = 16$-ot visz, marad 12. A második $6 + 2 = 8$-at visz, marad 4. A harmadik $2 + 2 = 4$-et visz, marad 0 ✓.`,
      },
    ],
    answer: `Eredetileg **28** alma volt a kosárban.`,
  },
  {
    type: 'example',
    title: 'A titokzatos kétjegyű szám',
    difficulty: 3,
    basedOn: 'Ellenőrzés és becslés',
    levels: NYOLCADIK,
    problem: `Egy kétjegyű szám jegyeinek összege 11. Ha a szám két jegyét felcseréljük, az eredeti számnál 27-tel nagyobb számot kapunk. Melyik ez a szám?`,
    steps: [
      { text: `A legszigorúbb feltétellel kezdünk: jegyösszeg 11. Ilyen kétjegyű szám csak kevés van: 29, 38, 47, 56, 65, 74, 83, 92.` },
      { text: `A felcserélt szám **nagyobb**, tehát az egyesek helyén nagyobb jegy áll, mint a tízesek helyén. Marad: 29, 38, 47, 56.` },
      {
        text: `Ezeket egyenként ellenőrizzük a második feltétellel:

| szám | felcserélve | különbség |
|---|---|---|
| 29 | 92 | 63 |
| 38 | 83 | 45 |
| 47 | 74 | **27** ✓ |
| 56 | 65 | 9 |`,
      },
      { text: `*Ellenőrzés:* $4 + 7 = 11$ ✓, $74 - 47 = 27$ ✓. Mivel minden jelöltet végignéztünk, más megoldás nincs.` },
    ],
    answer: `A szám a **47**.`,
  },

  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Visszafelé, de ugyanazzal a művelettel',
    wrong: `„Gondoltam egy számra, megszoroztam 4-gyel, hozzáadtam 5-öt, és 33-at kaptam. Visszafelé: $33 \\cdot 4 + 5 = 137$.”`,
    why: `Visszafelé a **fordított** műveleteket kell végezni, **fordított** sorrendben. Itt a műveletek is, a sorrend is maradt.`,
    right: `Előbb az utolsó lépést csináljuk vissza: $33 - 5 = 28$, aztán $28 : 4 = 7$. *Ellenőrzés:* $7 \\cdot 4 + 5 = 33$ ✓.`,
  },
  {
    type: 'mistake',
    title: 'Melyik rész maradt?',
    levels: FELSO,
    wrong: `„Elköltötte a pénze harmadát, és 40 Ft-ja maradt. Tehát a pénze $3 \\cdot 40 = 120$ Ft volt.”`,
    why: `A 40 Ft nem az egész harmada, hanem a **maradék**, vagyis a $\\frac{2}{3}$ rész. (Ellenőrzés: 120 harmada 40, így 80 maradna, nem 40.)`,
    right: `$\\frac{2}{3}$ rész 40 Ft, tehát $\\frac{1}{3}$ rész $40 : 2 = 20$ Ft, az egész $3 \\cdot 20 = 60$ Ft. *Ellenőrzés:* 60 harmada 20, marad 40 ✓.`,
  },
  {
    type: 'mistake',
    title: 'Csak az egyik kérdésre felel',
    wrong: `„Lilinek és Borinak együtt 46 matricája van, Lilinek 8-cal több. $46 - 8 = 38$, $38 : 2 = 19$. Válasz: 19 matricájuk van.”`,
    why: `A 19 csak **Bori** matricáinak száma, és a kérdés mindkét lányra vonatkozott. A válaszból ráadásul az sem derül ki, kié a 19.`,
    right: `Borinak 19, Lilinek $19 + 8 = 27$ matricája van. Mindig olvasd el újra a kérdést, mielőtt válaszolsz!`,
  },
  {
    type: 'tip',
    title: 'Előbb rajz, aztán számolás',
    body: `Ha két-három szereplő mennyiségét hasonlítják össze, rajzold fel a szalagokat **még a számolás előtt**. A rajzon látszik, mit kell levágni, hány egyforma egység van, és hova kerül a „?”. A felvételin a rajzot a javító is látja: a jó ábra a gondolatmenet része.`,
  },
  {
    type: 'tip',
    title: 'Visszafelé feladat: ellenőrizz előre!',
    body: `A visszafelé kapott eredményt „futtasd le” előre, pontosan a szöveg szerint. Ha a végén kijön a megadott szám, biztosan jó a megoldás; ha nem, rögtön látod, melyik lépésnél csúszott el a számolás.`,
  },

  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Gyümölcsárus',
    points: 6,
    levels: NYOLCADIK,
    problem: `Egy árus reggel almát, körtét és szilvát hozott a piacra, összesen 110 kg-ot. Kétszer annyi körtét hozott, mint almát, szilvából pedig 10 kg-mal többet, mint körtéből.
a) Hány kg almát, körtét, illetve szilvát hozott az árus?
b) Másnap csak körtét árult. Az első vevő a körték felét vitte el, a második vevő a megmaradt körték harmadát és még 2 kg-ot. Ekkor 10 kg körte maradt. Hány kg körtét hozott másnap?
c) Az a) részben kiszámolt szilvát az árus 3 kg-os és 5 kg-os rekeszekben hozta, összesen 12 rekeszben, és minden rekesz tele volt. Hány 3 kg-os és hány 5 kg-os rekesz volt?`,
    steps: [
      {
        text: `**a)** Az alma legyen $x$ kg, a körte $2x$, a szilva $2x + 10$.

$$
x + 2x + (2x + 10) = 110 \\quad\\Rightarrow\\quad 5x = 100 \\quad\\Rightarrow\\quad x = 20
$$

Alma 20 kg, körte 40 kg, szilva 50 kg. *Ellenőrzés:* $20 + 40 + 50 = 110$ ✓.`,
        figure: (
          <TapeDiagram
            unit={70}
            rows={[
              { label: 'alma', segs: [{ w: 1, text: 'x' }] },
              { label: 'körte', segs: [{ w: 1, text: 'x' }, { w: 1, text: 'x' }] },
              { label: 'szilva', segs: [{ w: 1, text: 'x' }, { w: 1, text: 'x' }, { w: 0.6, text: '10', tone: 'extra' }] },
            ]}
            total="110 kg"
          />
        ),
      },
      {
        text: `**b)** Visszafelé. A második vevő után 10 kg maradt. A második vevő a maradék harmadát és még 2 kg-ot vitte: a 2 kg-ot visszaadva $10 + 2 = 12$ kg, és ez a maradék $\\frac{2}{3}$ része. Így $\\frac{1}{3}$ rész 6 kg, az első vevő utáni maradék $18$ kg. Ez a teljes mennyiség fele, tehát $2 \\cdot 18 = 36$ kg.

*Ellenőrzés:* 36 fele 18, marad 18; ennek harmada 6, és még 2, azaz 8 kg-ot visz a második vevő; marad 10 kg ✓.`,
      },
      {
        text: `**c)** Próbálgatás ugrással. Ha mind a 12 rekesz 3 kg-os, az 36 kg; hiányzik $50 - 36 = 14$ kg. Egy 3 kg-os rekesz cseréje 5 kg-osra 2 kg-mal növeli a tömeget, tehát $14 : 2 = 7$ csere kell: 7 db 5 kg-os és 5 db 3 kg-os rekesz.

*Ellenőrzés:* $7 \\cdot 5 + 5 \\cdot 3 = 35 + 15 = 50$ kg ✓, $7 + 5 = 12$ rekesz ✓.`,
      },
    ],
    answer: `a) alma 20 kg, körte 40 kg, szilva 50 kg; b) 36 kg; c) 5 db 3 kg-os és 7 db 5 kg-os rekesz.`,
    scoring: [
      `a) 2 pont: 1 pont a helyes egyenletért (vagy szakaszos ábráért), 1 pont a három helyes mennyiségért.`,
      `b) 2 pont: 1 pont a helyes visszafelé gondolatmenetért (a 2 kg visszaadása a harmadolás előtt), 1 pont a helyes eredményért.`,
      `c) 2 pont: 1 pont a módszerért (próbálgatás vagy egyenlet), 1 pont a helyes, ellenőrzött eredményért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Osztálypénz',
    points: 5,
    levels: HATODIK,
    problem: `Egy osztály az osztálypénz $\\frac{2}{5}$ részéből színházjegyeket vett, a maradék harmadából kifizette a buszt, és így 24 000 Ft maradt.
a) Mennyi volt az osztálypénz?
b) Mennyibe került a busz?
c) A színházjegyekből kétfélét vettek: 800 Ft-os és 1200 Ft-os jegyeket, összesen 25 darabot. Hány jegyet vettek az egyes fajtákból?`,
    steps: [
      {
        text: `**a)** Szalag 5 egyenlő részre. A színház 2 rész, a maradék 3 rész. Ennek harmada 1 rész a busz, és megmaradt 2 rész, ez 24 000 Ft. Egy rész 12 000 Ft, az egész $5 \\cdot 12\\,000 = 60\\,000$ Ft.`,
        figure: (
          <TapeDiagram
            unit={62}
            labelWidth={52}
            rows={[
              {
                label: 'pénz',
                segs: [
                  { w: 1, tone: 'used' },
                  { w: 1, tone: 'used' },
                  { w: 1, text: 'busz', tone: 'extra' },
                  { w: 1, tone: 'rest' },
                  { w: 1, tone: 'rest' },
                ],
              },
            ]}
            braces={[
              { row: 0, from: 0, to: 2, text: 'színház', side: 'top' },
              { row: 0, from: 2, to: 5, text: 'maradék', side: 'top' },
              { row: 0, from: 3, to: 5, text: '24 000 Ft' },
            ]}
          />
        ),
      },
      { text: `**b)** A busz 1 rész: $12\\,000$ Ft. *Ellenőrzés:* színház $24\\,000$, marad $36\\,000$; ennek harmada $12\\,000$, marad $24\\,000$ ✓.` },
      {
        text: `**c)** A színházjegyek $24\\,000$ Ft-ba kerültek. Ha mind a 25 jegy 800 Ft-os lenne: $25 \\cdot 800 = 20\\,000$ Ft, hiányzik $4000$ Ft. Egy jegy cseréje 1200 Ft-osra 400 Ft-tal drágább, tehát $4000 : 400 = 10$ csere kell.

*Ellenőrzés:* $15 \\cdot 800 + 10 \\cdot 1200 = 12\\,000 + 12\\,000 = 24\\,000$ ✓, $15 + 10 = 25$ ✓.`,
      },
    ],
    answer: `a) 60 000 Ft; b) 12 000 Ft; c) 15 darab 800 Ft-os és 10 darab 1200 Ft-os jegy.`,
    scoring: [
      `a) 2 pont: 1 pont annak felismeréséért, hogy a harmad a maradékra vonatkozik (ábra vagy számolás), 1 pont a helyes eredményért.`,
      `b) 1 pont.`,
      `c) 2 pont: 1 pont a színházjegyek árának (24 000 Ft) és a módszernek, 1 pont a helyes, ellenőrzött eredményért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Fejtörők',
    points: 4,
    levels: NEGYEDIK,
    problem: `a) Gondoltam egy számra. Elvettem belőle 9-et, a különbséget megszoroztam 4-gyel, és 28-at kaptam. Melyik számra gondoltam?
b) Tominak és Gergőnek együtt 34 golyója van. Gergőnek 6-tal kevesebb golyója van, mint Tominak. Hány golyója van egyenként a két fiúnak?
c) Katának, Lőrincnek és Misinek egy-egy kisállata van: kutya, macska és papagáj (mindenkinek más). Kata nem kutyás, és nem papagájos. Misinek nincs kutyája. Kinek melyik állata van?`,
    steps: [
      {
        text: `**a)** Visszafelé: $28 : 4 = 7$, majd $7 + 9 = 16$. *Ellenőrzés:* $16 - 9 = 7$, $7 \\cdot 4 = 28$ ✓.`,
        figure: <BackwardChain boxes={['16', '7', '28']} ops={['− 9', '· 4']} inverse={['+ 9', ': 4']} />,
      },
      {
        text: `**b)** Gergő a kisebb, ő kapja az alapszalagot; Tomié ugyanilyen és még 6. A 6-ot levágva: $34 - 6 = 28$, egy szalag $28 : 2 = 14$. Gergő 14, Tomi $14 + 6 = 20$. *Ellenőrzés:* $14 + 20 = 34$ ✓, $20 - 14 = 6$ ✓.`,
        figure: (
          <TapeDiagram
            unit={110}
            rows={[
              { label: 'Gergő', segs: [{ w: 1, text: '14' }] },
              { label: 'Tomi', segs: [{ w: 1, text: '14' }, { w: 0.4, text: '6', tone: 'extra' }] },
            ]}
            total="34"
          />
        ),
      },
      {
        text: `**c)** Kata sorában csak a macska maradt: ✓. Misi nem kutyás, és a macska már Katáé, így Misi a papagájos. Lőrincnek a kutya jut.`,
        figure: <LogicGrid rowLabels={['Kata', 'Lőrinc', 'Misi']} colLabels={['kutya', 'macska', 'papagáj']} cells={grid('xvx', 'vxx', 'xxv')} />,
      },
    ],
    answer: `a) 16; b) Tominak 20, Gergőnek 14 golyója van; c) Kata macskás, Lőrinc kutyás, Misi papagájos.`,
    scoring: [`a) 1 pont.`, `b) 2 pont: 1 pont a helyes gondolatmenetért (ábra vagy számolás), 1 pont a két helyes számért.`, `c) 1 pont.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó stratégiát a Tananyagban.',
  },
];
