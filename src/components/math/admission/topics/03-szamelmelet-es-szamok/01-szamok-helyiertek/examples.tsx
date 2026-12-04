import type { ExamType, LessonBlock } from '../../../types';
import { DecimalShift, DigitCards, DigitSlots, DigitValueBreakdown, NeighborLine, PlaceValueTable } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const helyiertekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályosok felvételijén a helyi érték és a számok szerkezete szinte minden évben megjelenik: hol egy **számjegyes feltétel** formájában („melyik a legnagyobb / hány olyan háromjegyű szám van, amelynek számjegyei összege/szorzata…”), hol a **tizedesvessző eltolásával**, hol pedig **felcserélt számjegyekkel** ($\\overline{ab} = 10a + b$). A biztos pontszerzés titka a pontos feltétel-olvasás és a szisztematikus felsorolás.`,
    typicalTasks: [
      'Hány olyan háromjegyű páros szám van, amelynek számjegyei különbözőek és az 1, 2, 3, 4, 5 jegyekből állnak?',
      'Egy kétjegyű szám számjegyeit felcserélve 36-tal nagyobb számot kapunk. A két jegy összege 10. Melyik ez a szám?',
      'Melyik a legkisebb háromjegyű szám, amelynek számjegyei szorzata 36?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén a **számjegyes feltételek** a legtipikusabb feladattípusok közé tartoznak: számképzés kártyákból (0-val, páros/páratlan kikötéssel), nagy számok helyiértéke és felbontása, számszomszédok, valamint a **tizedes törtek helyi értékei** és összehasonlítása.`,
    typicalTasks: [
      'Írd fel számjegyekkel: hatmillió-negyvenezer-nyolcszázöt!',
      'A 0, 3, 6, 9 kártyákból rakd ki a legkisebb és a legnagyobb páros négyjegyű számot!',
      'Mennyi a 14,308-ban a 8-as valódi értéke? Mi történik, ha 100-zal megszorozzuk a számot?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén az 1–2. feladatban rendszeresen kérdezik a **számok írását, olvasását**, a **helyi értékekből összerakott számokat** (pl. „14 százas + 32 tízes”), a **számszomszédokat** és a **számkártyás számképzést** (legnagyobb, legkisebb, páros, páratlan).`,
    typicalTasks: [
      'Melyik szám az: 3 ezres + 15 százas + 4 tízes + 12 egyes?',
      'Add meg a 4800 egyes, tízes és százas számszomszédait!',
      'Rakd ki a 4, 0, 7, 1 kártyákból a legkisebb és a legnagyobb páratlan négyjegyű számot!',
    ],
  },

  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Számok írása, olvasása és felbontása',
    difficulty: 1,
    basedOn: 'A tízes számrendszer és a helyiérték-táblázat',
    levels: NEGYEDIK,
    problem: `a) Írd le számjegyekkel: **negyvenezer-hatszáznyolc**!
b) Melyik szám az, amelyikben **5 tízezres, 14 százas, 6 tízes és 13 egyes** van?
c) Melyik szám a 80 704-nél 1000-rel kisebb?`,
    steps: [
      {
        text: `**a)** Helyiérték-táblázattal biztosan nem marad ki egyetlen 0 sem: 4 tízezres, 0 ezres, 6 százas, 0 tízes, 8 egyes → **40 608**.`,
        figure: (
          <PlaceValueTable
            headers={['tE', 'E', 'sz', 't', 'e']}
            digits={['4', '0', '6', '0', '8']}
            values={['40 000', '0', '600', '0', '8']}
          />
        ),
      },
      {
        text: `**b)** Írjuk fel az egyes részek valódi értékét, és adjuk össze őket:
- 5 tízezres = 50 000
- 14 százas = $14 \\cdot 100 = 1400$
- 6 tízes = 60
- 13 egyes = 13

Összesen: $50\\,000 + 1400 + 60 + 13 = 51\\,473$.`,
      },
      {
        text: `**c)** 1000-rel kisebb: az ezresek helyén 0 áll, ezért a 80 ezresből 79 ezres lesz: $80\\,704 - 1000 = 79\\,704$.`,
      },
    ],
    answer: `a) 40 608; b) 51 473; c) 79 704.`,
  },
  {
    type: 'example',
    title: 'Alaki, helyi és valódi érték',
    difficulty: 1,
    basedOn: 'Alaki érték, helyi érték, valódi érték',
    problem: `Vizsgáld meg a **68 459** számot!
a) Mennyi a **8-as** számjegy alaki, helyi és valódi értéke?
b) Mennyivel változik a szám értéke, ha a **4-est és a 6-ost** felcseréljük?`,
    steps: [
      {
        text: `**a)** A 8-as az **ezresek** helyén áll:
- alaki értéke: **8**,
- helyi értéke: **1000** (ezres),
- valódi értéke: $8 \\cdot 1000 = \\mathbf{8000}$.`,
        figure: (
          <DigitValueBreakdown
            numberLabel="68 459"
            digit="8"
            placeName="ezresek helye"
            placeValue="1 000"
            trueValue="8 000"
          />
        ),
      },
      {
        text: `**b)** A 6-os a tízezresek, a 4-es a százasok helyén áll. Csere után a szám **48 659** lesz. A különbség:
$$
68\\,459 - 48\\,659 = 19\\,800
$$
Tehát a szám **19 800-zal csökken**.`,
      },
    ],
    answer: `a) alaki: 8, helyi: 1000, valódi: 8000; b) 19 800-zal csökken.`,
  },
  {
    type: 'example',
    title: 'Nagy számok olvasása és összehasonlítása',
    difficulty: 1,
    basedOn: 'A tízes számrendszer és a helyiérték-táblázat',
    levels: FELSO,
    problem: `a) Írd le számjegyekkel: **tizenkétmillió-ötvenezer-kilenc**!
b) Tedd növekvő sorrendbe: **3 045 000**, **3 405 000**, **30 450 000**, **3 054 000**!`,
    steps: [
      {
        text: `**a)** Bontsuk hármas csoportokra:
- milliók csoportja: **12**
- ezresek csoportja: **050** (az ötvenezer elé kell a százas helyére a 0!)
- egyesek csoportja: **009** (a kilenc elé két 0 kell!)

Így a szám: **12 050 009**.`,
      },
      {
        text: `**b)** Először a számjegyek számát nézzük: a **30 450 000** nyolcjegyű, a többi hétjegyű, tehát az a legnagyobb. A hétjegyűek mind 3-mal kezdődnek, a következő eltérő jegyeket hasonlítjuk:
- $3\\,045\\,000$ (százezres: 0, tízezres: 4)
- $3\\,054\\,000$ (százezres: 0, tízezres: 5)
- $3\\,405\\,000$ (százezres: 4)

Növekvő sorrendben: $3\\,045\\,000 < 3\\,054\\,000 < 3\\,405\\,000 < 30\\,450\\,000$.`,
      },
    ],
    answer: `a) 12 050 009; b) 3 045 000 < 3 054 000 < 3 405 000 < 30 450 000.`,
  },
  {
    type: 'example',
    title: 'Számszomszédok — vigyázz a kerek számmal!',
    difficulty: 1,
    basedOn: 'Számok összehasonlítása és számszomszédok',
    problem: `Add meg az **5600** szám
a) egyes számszomszédait;
b) tízes számszomszédait;
c) százas számszomszédait;
d) ezres számszomszédait!`,
    steps: [
      { text: `**a)** Egyes számszomszédok: 1-gyel kisebb és 1-gyel nagyobb → **5599** és **5601**.` },
      { text: `**b)** Az 5600 maga is kerek tízes, ezért a tízes szomszédai 10-zel kisebbek és nagyobbak: **5590** és **5610**.` },
      {
        text: `**c)** Az 5600 maga is kerek százas, ezért a százas szomszédai 100-zal térnek el: **5500** és **5700**.`,
        figure: <NeighborLine left="5500" center="5600" right="5700" leftStep="−100" rightStep="+100" subtitle="5600 százas számszomszédai" />,
      },
      { text: `**d)** Az 5600 nem kerek ezres: az **5000** és a **6000** közé esik, tehát ezres szomszédai az **5000** és a **6000**.` },
    ],
    answer: `a) 5599 és 5601; b) 5590 és 5610; c) 5500 és 5700; d) 5000 és 6000.`,
  },

  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Számkártyák 0-val és páros feltétellel',
    difficulty: 2,
    basedOn: 'Számképzés számkártyákból és számjegyes feltételek',
    problem: `Négy számkártyád van: **4, 0, 7, 3**. Minden kártyát pontosan egyszer felhasználva négyjegyű számokat alkotsz.
a) Melyik a **legnagyobb** kirakható szám?
b) Melyik a **legkisebb** kirakható szám?
c) Melyik a **legnagyobb páros** kirakható szám?
d) Melyik a **legkisebb páratlan** kirakható szám?`,
    figure: <DigitCards digits={['4', '0', '7', '3']} highlightIndices={[1]} />,
    steps: [
      { text: `**a)** A kártyák csökkenő sorrendben: **7430**.` },
      { text: `**b)** 0-val nem kezdődhet! Az első helyre a legkisebb nem nulla jegy (**3**) kerül, a 0 rögtön a második helyre, majd a többi növekvő sorrendben: **3047**.` },
      { text: `**c)** Páros szám végén 0 vagy 4 állhat. Hogy a szám a lehető legnagyobb legyen, a **kisebbik páros jegyet (0)** tesszük a végére, a maradék 7, 4, 3 csökkenő sorrendben kerül előre: **7430** (ez eleve páros volt!).` },
      { text: `**d)** Páratlan szám végén 3 vagy 7 állhat. Hogy a szám a lehető legkisebb legyen, a **nagyobbik páratlan jegyet (7)** tesszük a végére, így elöl maradhat a kisebb 3-as: **3047** (ellenőrzés: 3-mal a végén 4073 lenne, az nagyobb).` },
    ],
    answer: `a) 7430; b) 3047; c) 7430; d) 3047.`,
  },
  {
    type: 'example',
    title: 'Tizedes törtek helyi értéke és összehasonlítása',
    difficulty: 2,
    basedOn: 'Helyi érték a tizedes törteknél',
    levels: FELSO,
    problem: `a) Írd fel tizedes tört alakban azt a számot, amelyben **3 tízes, 4 tized és 15 ezred** van!
b) Tedd növekvő sorrendbe: **0,6**, **0,58**, **0,605**, **0,589**!
c) Egy számot 100-zal elosztva **0,407**-et kapunk. Melyik volt az eredeti szám?`,
    steps: [
      {
        text: `**a)** Adjuk össze a valódi értékeket:
- 3 tízes = $30$
- 4 tized = $0{,}4$
- 15 ezred = $0{,}015$ (1 század + 5 ezred!)

Összesen: $30 + 0{,}4 + 0{,}015 = \\mathbf{30{,}415}$.`,
        figure: (
          <PlaceValueTable
            headers={['t', 'e', '', 'tized', 'század', 'ezred']}
            digits={['3', '0', ',', '4', '1', '5']}
            values={['30', '0', '', '0,4', '0,01', '0,005']}
          />
        ),
      },
      {
        text: `**b)** Írjuk mindegyiket 3 tizedesjegyre (ezredekre):
$0{,}600$, $0{,}580$, $0{,}605$, $0{,}589$.
Így azonnal látszik a sorrend:
$$
0{,}58 < 0{,}589 < 0{,}6 < 0{,}605
$$`,
      },
      {
        text: `**c)** Ha 100-zal osztva kaptuk a 0,407-et, akkor az eredeti szám ennek **100-szorosa**: a tizedesvessző 2 hellyel jobbra tolódik: $0{,}407 \\cdot 100 = \\mathbf{40{,}7}$.`,
        figure: <DecimalShift before="0,407" op="· 100" after="40,7" note="Az osztás visszafordítása: 100-zal szorzunk" />,
      },
    ],
    answer: `a) 30,415; b) 0,58 < 0,589 < 0,6 < 0,605; c) 40,7.`,
  },
  {
    type: 'example',
    title: 'Számjegyek összege és szorzata',
    difficulty: 2,
    basedOn: 'Számképzés számkártyákból és számjegyes feltételek',
    levels: FELSO,
    problem: `a) Melyik a **legkisebb** háromjegyű szám, amelynek számjegyei összege **21**?
b) Melyik a **legkisebb** háromjegyű szám, amelynek számjegyei **különbözőek** és összegük **21**?
c) Melyik a **legnagyobb** háromjegyű szám, amelynek számjegyei **szorzata 24**?`,
    steps: [
      { text: `**a)** A legkisebbhez hátulról töltjük fel 9-esekkel: $9 + 9 = 18$, a százasok helyére $21 - 18 = 3$ marad → **399**.` },
      { text: `**b)** Különböző jegyekkel a két utolsó helyre a két legnagyobb jegy (8 és 9) kerül: $8 + 9 = 17$, az első helyre $21 - 17 = 4$ marad → **489**.` },
      { text: `**c)** A legnagyobbhoz az első jegy legyen a lehető legnagyobb 24-nek osztója (egy számjegy!): a **8** jó ($24 = 8 \\cdot 3$). A maradék két jegy szorzata 3 → a nagyobb elöl: **3** és **1**. Tehát a szám **831**. (Ellenőrzés: $8 \\cdot 3 \\cdot 1 = 24$, és 9 nem osztja a 24-et. ✓)` },
    ],
    answer: `a) 399; b) 489; c) 831.`,
  },

  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Felcserélt számjegyek',
    difficulty: 3,
    basedOn: 'Két- és háromjegyű számok szerkezete',
    levels: NYOLCADIK,
    problem: `Egy kétjegyű szám számjegyeinek összege **11**. Ha a számjegyeit felcseréljük, az eredeti számnál **27-tel nagyobb** számot kapunk. Melyik az eredeti kétjegyű szám?`,
    steps: [
      { text: `Legyen az eredeti szám $\\overline{ab} = 10a + b$, a felcserélt szám $\\overline{ba} = 10b + a$.` },
      {
        text: `A két feltételt felírjuk egyenlettel:
1. $a + b = 11$
2. $(10b + a) - (10a + b) = 27 \\implies 9(b - a) = 27 \\implies b - a = 3$.`,
      },
      { text: `A két egyenletet összeadjuk: $(a + b) + (b - a) = 11 + 3 \\implies 2b = 14 \\implies b = 7$, és $a = 11 - 7 = 4$.` },
      { text: `**Ellenőrzés:** az eredeti szám **47**, a fordítottja **74**. $4 + 7 = 11$ ✓, és $74 - 47 = 27$ ✓.` },
    ],
    answer: `47.`,
  },
  {
    type: 'example',
    title: 'Hány ilyen háromjegyű szám van?',
    difficulty: 3,
    basedOn: 'Két- és háromjegyű számok szerkezete',
    levels: NYOLCADIK,
    problem: `Az **0, 1, 2, 3, 4** számjegyekből háromjegyű **páros** számokat alkotunk úgy, hogy egy számjegy **legfeljebb egyszer** szerepelhet egy számban. Hány ilyen szám alkotható?`,
    steps: [
      {
        text: `A 0 speciális szerepet játszik: **egyesek** helyén lehet (mert páros), de **százasok** helyén **nem** lehet! Ezért **két esetre** bontjuk a feladatot az utolsó jegy szerint.`,
        figure: (
          <DigitSlots
            slots={[
              { header: 'százasok', value: '≠ 0', note: '1. eset: 4 db / 2. eset: 3 db', accent: 'rose' },
              { header: 'tízesek', value: 'maradék', note: 'mindkét esetben 3 db', accent: 'indigo' },
              { header: 'egyesek', value: '0 vagy 2, 4', note: 'két esetre bontjuk!', accent: 'purple' },
            ]}
            footer="Összesen: 12 + 18 = 30 darab szám"
          />
        ),
      },
      {
        text: `**1. eset: az utolsó jegy 0** (1 lehetőség).
- A százasok helyére a maradék 4 jegy bármelyike (1, 2, 3, 4) kerülhet: **4** lehetőség.
- A tízesek helyére a maradék **3** jegy bármelyike kerülhet.
- Összesen: $4 \\cdot 3 \\cdot 1 = \\mathbf{12}$ szám.`,
      },
      {
        text: `**2. eset: az utolsó jegy 2 vagy 4** (**2** lehetőség).
- A százasok helyére sem az utolsó jegy, sem a **0** nem kerülhet, tehát $5 - 2 = \\mathbf{3}$ lehetőség marad.
- A tízesek helyére a 0 már visszajöhet, csak a felhasznált 2 jegy esik ki: $5 - 2 = \\mathbf{3}$ lehetőség.
- Összesen: $3 \\cdot 3 \\cdot 2 = \\mathbf{18}$ szám.`,
      },
      { text: `A két eset nem fedi át egymást, tehát összesen $12 + 18 = \\mathbf{30}$ ilyen háromjegyű páros szám van.` },
    ],
    answer: `30 darab.`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizd a 3 leggyakoribb buktatót!',
    body: `Számjegyes feladatnál a válasz leírása előtt fuss végig ezen a 3 kérdésen:
1. **Nem 0-val kezdődik** a többjegyű szám?
2. **Szerepelhet-e többször** ugyanaz a számjegy, vagy különböző jegyeket kért a feladat?
3. Teljesül-e az összes mellékfeltétel (**páros/páratlan**, **helyi érték vs. valódi érték**, **legnagyobb/legkisebb**)?`,
  },

  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Számjegyes feltételek és felcserélés',
    points: 5,
    levels: NYOLCADIK,
    problem: `a) Melyik a legnagyobb és melyik a legkisebb háromjegyű szám, amelynek számjegyei **különbözőek**, és szorzatuk **36**?
b) Egy kétjegyű szám tízesjegye 4-gyel nagyobb az egyesjegyénél. Ha a két jegyet felcseréljük, mennyivel lesz kisebb az új szám az eredetinél?
c) Hány olyan kétjegyű szám van, amelynek számjegyei összege **13**? Sorold fel őket!`,
    steps: [
      { text: `**a)** Keressük a 36 felbontásait három különböző számjegyre: $36 = 9 \\cdot 4 \\cdot 1 = 6 \\cdot 3 \\cdot 2$ (a $9 \\cdot 2 \\cdot 2$ és a $6 \\cdot 6 \\cdot 1$ nem jó, mert ismétlődik jegy). A legnagyobb a **941**, a legkisebb a **149** (ellenőrzés: $149 < 236$).` },
      { text: `**b)** $\\overline{ab} - \\overline{ba} = 9(a - b)$. Mivel $a - b = 4$, a különbség $9 \\cdot 4 = \\mathbf{36}$ (bármelyik ilyen számra igaz, pl. $62 - 26 = 36$).` },
      { text: `**c)** Soroljuk fel növekvő sorrendben az első jegy szerint (a második jegy legfeljebb 9 lehet, ezért $a \\ge 13 - 9 = 4$): **49, 58, 67, 76, 85, 94** — összesen **6 darab**.` },
    ],
    answer: `a) legnagyobb: 941, legkisebb: 149; b) 36-tal kisebb; c) 6 darab (49, 58, 67, 76, 85, 94).`,
    scoring: [
      `a) 2 pont: 1-1 pont a 941 és a 149 helyes megadásáért.`,
      `b) 1 pont: 36 (indoklással vagy példával ellenőrizve).`,
      `c) 2 pont: 1 pont a helyes darabszámért (6), 1 pont a teljes, hibátlan felsorolásért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Nagy számok, tizedesek, számkártyák',
    points: 4,
    levels: HATODIK,
    problem: `a) Írd fel számjegyekkel: **nyolcmillió-háromszázezer-negyvenkettő**!
b) A **5, 0, 2, 9** kártyák mindegyikét egyszer felhasználva írd fel a **legnagyobb páratlan** és a **legkisebb páros** négyjegyű számot!
c) A **17,406** számban mennyi a 6-os **valódi értéke**, és mennyi lesz a szám, ha **100-zal megszorozzuk**?`,
    steps: [
      { text: `**a)** Milliók: 8, ezresek: 300, egyesek: 042 → **8 300 042**.` },
      { text: `**b)** Legnagyobb páratlan: a kisebbik páratlan jegyet (**5**) tesszük a végére, hogy a 9 elöl maradhasson → **9205**. Legkisebb páros: az első helyre a legkisebb nem nulla jegy (**2**) kerül, a 0 rögtön mellé; a végére a másik páros jegy már nem maradt, csak a 0 vagy a 2! Ha a 2 megy a végére, az első jegy 5 lenne (5092), ha a **0** megy a végére, az első jegy 2 lehet: **2590** ($2590 < 5092$!).` },
      { text: `**c)** A 6-os az ezredek helyén áll, valódi értéke **0,006**. 100-zal szorozva a vessző 2 hellyel jobbra tolódik: $17{,}406 \\cdot 100 = \\mathbf{1740{,}6}$.` },
    ],
    answer: `a) 8 300 042; b) 9205 és 2590; c) 0,006 és 1740,6.`,
    scoring: [
      `a) 1 pont: 8 300 042.`,
      `b) 2 pont: 1 pont a 9205-ért, 1 pont a 2590-ért.`,
      `c) 1 pont: mindkét válasz (0,006 és 1740,6) helyes.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Számépítés és számszomszédok',
    points: 4,
    levels: NEGYEDIK,
    problem: `a) Melyik szám az, amelyikben **2 tízezres, 13 százas, 5 tízes és 14 egyes** van?
b) Add meg a **7000** tízes és százas számszomszédait!
c) A **6, 0, 1, 8** kártyákból (mindet egyszer használva) rakd ki a **legkisebb** négyjegyű számot és a **legnagyobb páratlan** négyjegyű számot!`,
    steps: [
      { text: `**a)** $20\\,000 + 1300 + 50 + 14 = \\mathbf{21\\,364}$.` },
      { text: `**b)** A 7000 kerek tízes és kerek százas is: tízes szomszédai **6990 és 7010**, százas szomszédai **6900 és 7100**.` },
      { text: `**c)** Legkisebb négyjegyű: **1068** (0-val nem kezdődhet). Legnagyobb páratlan: csak az **1**-es páratlan, így annak kell a végére kerülnie, elöl csökkenő sorrendben: **8601**.` },
    ],
    answer: `a) 21 364; b) tízes: 6990 és 7010; százas: 6900 és 7100; c) 1068 és 8601.`,
    scoring: [
      `a) 1 pont: 21 364.`,
      `b) 1 pont: mindkét szomszédpár helyes.`,
      `c) 2 pont: 1-1 pont az 1068 és a 8601 megadásáért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.',
  },
];
