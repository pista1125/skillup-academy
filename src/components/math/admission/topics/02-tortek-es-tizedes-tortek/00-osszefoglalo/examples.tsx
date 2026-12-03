import type { ExamType, LessonBlock } from '../../../types';
import { ChocolateBar, ClockQuarters, DecimalPlaceTable, FractionBars, FractionNumberLine, FractionPies, bar } from '../figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const tortekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályosok felvételijén a törtek kétféle formában jelennek meg. Az első feladatokban gyakran kell **összetett kifejezést** kiszámolni, amelyben közönséges törtek, tizedes törtek és negatív számok is szerepelnek, a műveleti sorrend betartásával. A szöveges feladatokban jellemzően **törtrészekkel** kell dolgozni, sokszor úgy, hogy egy tört a **maradékra** vonatkozik. Előfordul a tizedes törtek fajtáira (véges, végtelen szakaszos) vonatkozó kérdés is.`,
    typicalTasks: [
      'Számítsd ki a kifejezés pontos értékét (törtek, tizedes törtek, zárójelek)!',
      'A pénzének $\\frac{2}{5}$ részét elköltötte, a maradék $\\frac{1}{3}$ részét… Mennyi pénze volt?',
      'Melyik tört írható fel véges tizedes törtként? Mi a 20. tizedesjegy?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén a törtek gyakran már az első feladatokban előkerülnek: **műveletek** közönséges és tizedes törtekkel, **összehasonlítás**, sorba rendezés. A szöveges feladatokban jellemzően egy mennyiség **törtrészét** kell kiszámolni, vagy fordítva: a részből kell visszakövetkeztetni az egészre.`,
    typicalTasks: [
      'Számítsd ki: $\\frac{5}{6} - \\frac{1}{4}$; $3{,}2 \\cdot 0{,}5$; $2\\frac{2}{3} : \\frac{4}{9}$.',
      'Állítsd növekvő sorrendbe a törteket!',
      'Egy könyv $\\frac{2}{5}$ részét már elolvasta, ez 60 oldal. Hány oldalas a könyv?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén a törtek többnyire **képekhez és hétköznapi helyzetekhez** kötődnek: hányad részét színezték ki egy alakzatnak, mennyi egy mennyiség fele, negyede, háromnegyede, mennyi a fél óra vagy a negyed kiló. A pontot gyakran az hozza, ha a **„hányad része”** kérdést jól érted.`,
    typicalTasks: [
      'Az ábra hányad része színes?',
      'Mennyi a 24 negyede? Mennyi a 24 háromnegyede?',
      'Melyik több: a torta harmada vagy a negyede?',
    ],
  },

  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Csokoládé',
    difficulty: 1,
    basedOn: 'Mit jelent a tört?',
    levels: NEGYEDIK,
    problem: `Peti csokoládéja 3 sorban, soronként 4 kockából áll. Peti megevett belőle 5 kockát.
a) A tábla hányad részét ette meg?
b) Hányad része maradt meg?
c) Hány kocka a tábla fele?`,
    figure: <ChocolateBar rows={3} cols={4} eaten={5} />,
    steps: [
      { text: `Először számoljuk meg a kockákat: $3 \\cdot 4 = 12$. Ez az egész, tehát a **nevező 12** lesz (tizenkettedek).` },
      { text: `**a)** 12 kockából 5-öt evett meg: $\\frac{5}{12}$ részét.` },
      { text: `**b)** Maradt $12 - 5 = 7$ kocka, vagyis $\\frac{7}{12}$ rész. Ellenőrzés: $\\frac{5}{12} + \\frac{7}{12} = \\frac{12}{12}$, az egész tábla.` },
      { text: `**c)** A tábla fele: $12 : 2 = 6$ kocka.` },
    ],
    answer: `a) $\\frac{5}{12}$; b) $\\frac{7}{12}$; c) 6 kocka.`,
  },
  {
    type: 'example',
    title: 'Úszóedzés',
    difficulty: 1,
    basedOn: 'Egy mennyiség törtrésze',
    problem: `Egy osztályba 28 tanuló jár. A tanulók háromnegyede jár úszni.
a) Hány tanuló jár úszni?
b) Hány tanuló nem jár úszni?`,
    figure: (
      <FractionBars
        rows={[bar(4, 3, { texts: ['?', '?', '?', '?'] })]}
        braces={[{ row: 0, from: 0, to: 4, text: '28 tanuló', side: 'top' }]}
      />
    ),
    steps: [
      { text: `Egy negyed: $28 : 4 = 7$ tanuló (osztunk a **nevezővel**).` },
      { text: `**a)** Három negyed: $7 \\cdot 3 = 21$ tanuló (szorzunk a **számlálóval**).` },
      {
        text: `**b)** A többiek egy negyedet tesznek ki: 7 tanuló. (Vagy: $28 - 21 = 7$.)`,
        figure: (
          <FractionBars
            rows={[bar(4, 3, { texts: ['7', '7', '7', '7'] })]}
            braces={[
              { row: 0, from: 0, to: 3, text: 'úszik: 21', side: 'top' },
              { row: 0, from: 3, to: 4, text: '7', side: 'bottom' },
            ]}
          />
        ),
      },
    ],
    answer: `a) 21 tanuló; b) 7 tanuló.`,
  },
  {
    type: 'example',
    title: 'Pizza ketten',
    difficulty: 1,
    basedOn: 'Törtek összeadása és kivonása',
    levels: NEGYEDIK,
    problem: `Egy pizzát 8 egyforma szeletre vágtak. Anna a pizza $\\frac{3}{8}$ részét, Bori a $\\frac{2}{8}$ részét ette meg.
a) A pizza hányad részét ették meg együtt?
b) Hányad része maradt meg a pizzának?`,
    steps: [
      {
        text: `**a)** Mindkét tört nyolcadokról szól, ezért a **számlálókat** adjuk össze, a nevező marad: $\\frac{3}{8} + \\frac{2}{8} = \\frac{5}{8}$.`,
        figure: <FractionPies pies={[{ parts: 8, filled: 3, filled2: 2 }]} r={54} maxWidth={170} />,
      },
      { text: `**b)** Az egész pizza $\\frac{8}{8}$. Ebből elfogyott $\\frac{5}{8}$: $\\frac{8}{8} - \\frac{5}{8} = \\frac{3}{8}$.` },
    ],
    answer: `a) $\\frac{5}{8}$ részét; b) $\\frac{3}{8}$ része maradt.`,
  },
  {
    type: 'example',
    title: 'Edzés, bevásárlás, üdítő',
    difficulty: 1,
    basedOn: 'Fél, negyed, másfél a hétköznapokban',
    levels: NEGYEDIK,
    problem: `a) Az edzés háromnegyed óráig tart, és 16 óra 30 perckor kezdődik. Mikor ér véget?
b) Zsófi fél kiló lisztet és negyed kiló cukrot vásárolt. Hány dekagramm ez összesen?
c) Hány fél literes poharat lehet megtölteni egy 1,5 literes üveg üdítőből?`,
    steps: [
      {
        text: `**a)** Egy óra 60 perc, ennek negyede 15 perc, háromnegyede $3 \\cdot 15 = 45$ perc. 16 óra 30 perc + 45 perc = 17 óra 15 perc.`,
        figure: <ClockQuarters items={[{ quarters: 3, label: 'háromnegyed óra = 45 perc' }]} />,
      },
      { text: `**b)** 1 kg = 100 dkg. Fél kiló = 50 dkg, negyed kiló = 25 dkg. Összesen $50 + 25 = 75$ dkg.` },
      { text: `**c)** 1,5 liter = másfél liter = egy egész liter és egy fél liter. Egy egész literben 2 fél liter van, és még egy fél: összesen **3** fél liter.` },
    ],
    answer: `a) 17 óra 15 perckor; b) 75 dkg; c) 3 poharat.`,
  },
  {
    type: 'example',
    title: 'Bővítés, egyszerűsítés, vegyes szám',
    difficulty: 1,
    basedOn: 'Egyenlő törtek: bővítés és egyszerűsítés',
    levels: FELSO,
    problem: `a) Írd fel a $\\frac{24}{36}$ törtet legegyszerűbb alakban!
b) Bővítsd a $\\frac{3}{5}$ törtet úgy, hogy a nevezője 40 legyen!
c) Írd fel vegyes számként: $\\frac{17}{5}$!
d) Írd fel áltörtként: $4\\frac{3}{8}$!`,
    steps: [
      { text: `**a)** A 24 és a 36 legnagyobb közös osztója 12: $\\frac{24}{36} = \\frac{24 : 12}{36 : 12} = \\frac{2}{3}$. (Lépésenként is jó: $\\frac{24}{36} = \\frac{12}{18} = \\frac{2}{3}$.)` },
      { text: `**b)** $40 : 5 = 8$, tehát 8-cal bővítünk: $\\frac{3 \\cdot 8}{5 \\cdot 8} = \\frac{24}{40}$.` },
      { text: `**c)** $17 : 5 = 3$, maradék 2. Tehát 3 egész és még 2 ötöd: $3\\frac{2}{5}$.` },
      { text: `**d)** 4 egész $= \\frac{32}{8}$, és még $\\frac{3}{8}$: $\\frac{4 \\cdot 8 + 3}{8} = \\frac{35}{8}$.` },
    ],
    answer: `a) $\\frac{2}{3}$; b) $\\frac{24}{40}$; c) $3\\frac{2}{5}$; d) $\\frac{35}{8}$.`,
  },

  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Mennyi volt a zsebpénz?',
    difficulty: 2,
    basedOn: 'Egy mennyiség törtrésze',
    levels: NEGYEDIK,
    problem: `Gergő a zsebpénzének a negyedét elköltötte, ez 300 forint volt.
a) Mennyi zsebpénze volt Gergőnek?
b) Mennyi pénze maradt?`,
    figure: (
      <FractionBars
        rows={[bar(4, 1, { texts: ['300 Ft', '', '', ''] })]}
        braces={[{ row: 0, from: 0, to: 4, text: 'zsebpénz: ?', side: 'bottom' }]}
      />
    ),
    steps: [
      { text: `A zsebpénzt 4 egyenlő részre osztjuk. Egy rész (egy negyed) 300 Ft, és mind a 4 rész ugyanannyi.` },
      { text: `**a)** Az egész 4 negyed: $4 \\cdot 300 = 1200$ Ft.` },
      { text: `**b)** Maradt 3 negyed: $3 \\cdot 300 = 900$ Ft. Ellenőrzés: $1200 - 300 = 900$. ✓` },
    ],
    answer: `a) 1200 Ft; b) 900 Ft.`,
  },
  {
    type: 'example',
    title: 'Kinek jutott több?',
    difficulty: 2,
    basedOn: 'Törtek összehasonlítása',
    levels: NEGYEDIK,
    problem: `a) Dani és Emma ugyanolyan csokit kapott. Dani a sajátja harmadát, Emma a sajátja negyedét ette meg. Ki evett többet?
b) Állítsd növekvő sorrendbe: $\\frac{5}{9}$, $\\frac{2}{9}$, $\\frac{7}{9}$, $\\frac{4}{9}$.
c) Állítsd növekvő sorrendbe: $\\frac{1}{2}$, $\\frac{1}{6}$, $\\frac{1}{4}$.`,
    steps: [
      {
        text: `**a)** A harmad nagyobb darab, mint a negyed, mert hármas felosztásnál kevesebb, tehát nagyobb darab van: Dani evett többet.`,
        figure: <FractionBars rows={[bar(3, 1, { label: 'Dani' }), bar(4, 1, { label: 'Emma' })]} />,
      },
      { text: `**b)** Egyenlő nevezők (kilencedek): a nagyobb számlálójú a nagyobb. $\\frac{2}{9} < \\frac{4}{9} < \\frac{5}{9} < \\frac{7}{9}$.` },
      { text: `**c)** Egyenlő számlálók (1): a **nagyobb nevezőjű** a kisebb, mert ott kisebbek a darabok. $\\frac{1}{6} < \\frac{1}{4} < \\frac{1}{2}$.` },
    ],
    answer: `a) Dani; b) $\\frac{2}{9} < \\frac{4}{9} < \\frac{5}{9} < \\frac{7}{9}$; c) $\\frac{1}{6} < \\frac{1}{4} < \\frac{1}{2}$.`,
  },
  {
    type: 'example',
    title: 'Sorba rendezés közös nevezővel',
    difficulty: 2,
    basedOn: 'Törtek összehasonlítása',
    levels: FELSO,
    problem: `Állítsd növekvő sorrendbe a következő törteket: $\\frac{2}{3}$, $\\frac{5}{8}$, $\\frac{7}{12}$, $\\frac{3}{4}$.`,
    steps: [
      { text: `A nevezők 3, 8, 12, 4. A legkisebb szám, amely mindegyikkel osztható: **24**. Ez lesz a közös nevező.` },
      {
        text: `Bővítsünk 24-re: $\\frac{2}{3} = \\frac{16}{24}$, $\\frac{5}{8} = \\frac{15}{24}$, $\\frac{7}{12} = \\frac{14}{24}$, $\\frac{3}{4} = \\frac{18}{24}$.`,
      },
      {
        text: `A számlálók sorrendje: $14 < 15 < 16 < 18$. A számegyenesen is látszik, milyen közel vannak egymáshoz:`,
        figure: (
          <FractionNumberLine
            from={0}
            to={1}
            ticks={24}
            width={440}
            marks={[
              { value: 14 / 24, label: { n: 7, d: 12 } },
              { value: 15 / 24, label: { n: 5, d: 8 }, below: true },
              { value: 16 / 24, label: { n: 2, d: 3 } },
              { value: 18 / 24, label: { n: 3, d: 4 }, below: true },
            ]}
          />
        ),
      },
    ],
    answer: `$\\frac{7}{12} < \\frac{5}{8} < \\frac{2}{3} < \\frac{3}{4}$.`,
  },
  {
    type: 'example',
    title: 'Vegyes számok összeadása, kivonása',
    difficulty: 2,
    basedOn: 'Törtek összeadása és kivonása',
    levels: FELSO,
    problem: `Számítsd ki: $2\\frac{1}{3} + \\frac{3}{4} - 1\\frac{5}{6}$.`,
    steps: [
      { text: `Írjuk át a vegyes számokat áltörtté: $2\\frac{1}{3} = \\frac{7}{3}$, $1\\frac{5}{6} = \\frac{11}{6}$.` },
      { text: `A nevezők 3, 4, 6; a legkisebb közös többszörösük **12**. Bővítünk: $\\frac{7}{3} = \\frac{28}{12}$, $\\frac{3}{4} = \\frac{9}{12}$, $\\frac{11}{6} = \\frac{22}{12}$.` },
      { text: `$\\frac{28}{12} + \\frac{9}{12} - \\frac{22}{12} = \\frac{15}{12} = \\frac{5}{4} = 1\\frac{1}{4}$.` },
      { text: `*Ellenőrzés becsléssel:* kb. $2{,}33 + 0{,}75 - 1{,}83 = 1{,}25$. ✓` },
    ],
    answer: `$1\\frac{1}{4}$ (azaz $\\frac{5}{4}$).`,
  },
  {
    type: 'example',
    title: 'Szorzás és osztás törtekkel',
    difficulty: 2,
    basedOn: 'Törtek szorzása és osztása',
    levels: FELSO,
    problem: `Számítsd ki!
a) $\\frac{5}{6} \\cdot \\frac{9}{10}$
b) $2\\frac{2}{3} : \\frac{4}{9}$
c) $\\frac{3}{5} : 6$`,
    steps: [
      { text: `**a)** Egyszerűsítsünk keresztben: az 5 és a 10 osztható 5-tel, a 9 és a 6 osztható 3-mal. $\\frac{5}{6} \\cdot \\frac{9}{10} = \\frac{1}{2} \\cdot \\frac{3}{2} = \\frac{3}{4}$.` },
      { text: `**b)** Előbb áltört: $2\\frac{2}{3} = \\frac{8}{3}$. Osztás helyett szorzás a reciprokkal: $\\frac{8}{3} \\cdot \\frac{9}{4} = \\frac{2}{1} \\cdot \\frac{3}{1} = 6$ (a 8 és a 4 osztható 4-gyel, a 9 és a 3 osztható 3-mal).` },
      { text: `**c)** A 3 nem osztható 6-tal, ezért a nevezőt szorozzuk: $\\frac{3}{5 \\cdot 6} = \\frac{3}{30} = \\frac{1}{10}$.` },
    ],
    answer: `a) $\\frac{3}{4}$; b) 6; c) $\\frac{1}{10}$.`,
  },
  {
    type: 'example',
    title: 'Hány oldalas a könyv?',
    difficulty: 2,
    basedOn: 'Egy mennyiség törtrésze',
    levels: FELSO,
    problem: `Máté egy regény $\\frac{3}{5}$ részét már elolvasta, ez 132 oldal.
a) Hány oldalas a regény?
b) Hány oldal van még hátra?`,
    figure: (
      <FractionBars
        rows={[bar(5, 3)]}
        braces={[
          { row: 0, from: 0, to: 3, text: '132 oldal', side: 'top' },
          { row: 0, from: 0, to: 5, text: 'a regény: ?', side: 'bottom' },
        ]}
      />
    ),
    steps: [
      { text: `Három ötöd 132 oldal, tehát egy ötöd: $132 : 3 = 44$ oldal.` },
      { text: `**a)** Az egész öt ötöd: $44 \\cdot 5 = 220$ oldal.` },
      { text: `**b)** Hátravan két ötöd: $44 \\cdot 2 = 88$ oldal. Ellenőrzés: $132 + 88 = 220$. ✓` },
    ],
    answer: `a) 220 oldalas; b) 88 oldal van hátra.`,
  },
  {
    type: 'example',
    title: 'Műveletek tizedes törtekkel',
    difficulty: 2,
    basedOn: 'Tizedes törtek',
    levels: FELSO,
    problem: `Számítsd ki!
a) $4{,}25 + 0{,}8 - 2{,}375$
b) $0{,}6 \\cdot 0{,}45$
c) $3{,}6 : 0{,}12$`,
    steps: [
      {
        text: `**a)** Vessző a vessző alá, a hiányzó helyekre 0: $4{,}250 + 0{,}800 = 5{,}050$, majd $5{,}050 - 2{,}375 = 2{,}675$.`,
        figure: <DecimalPlaceTable numbers={['4,250', '0,800', '2,375']} intCols={1} decCols={3} />,
      },
      { text: `**b)** $6 \\cdot 45 = 270$. A tényezőkben összesen $1 + 2 = 3$ tizedesjegy van: $0{,}270 = 0{,}27$.` },
      { text: `**c)** Az osztó két tizedesjegyű, ezért mindkét számot 100-zal szorozzuk: $3{,}6 : 0{,}12 = 360 : 12 = 30$.` },
    ],
    answer: `a) $2{,}675$; b) $0{,}27$; c) $30$.`,
  },

  { type: 'section', title: 'Felvételi szintű feladatok', levels: FELSO },
  {
    type: 'example',
    title: 'A maradék része',
    difficulty: 3,
    basedOn: 'Egy mennyiség törtrésze',
    levels: FELSO,
    problem: `Kata a nyári keresetének $\\frac{2}{5}$ részét ruhákra költötte, a **maradék** $\\frac{1}{3}$ részét könyvekre. Így 2400 Ft-ja maradt.
a) Mennyi volt Kata keresete?
b) Mennyit költött könyvekre?`,
    figure: (
      <FractionBars
        labelWidth={70}
        rows={[
          { label: 'kereset', parts: 5, tones: ['used', 'used', 'off', 'off', 'off'] },
          { label: 'maradék', parts: 3, start: 2 / 5, span: 3 / 5, tones: ['on', 'off', 'off'] },
        ]}
        braces={[
          { row: 0, from: 0, to: 2, text: 'ruhák', side: 'top' },
          { row: 1, from: 0, to: 1, text: 'könyvek', side: 'bottom' },
          { row: 1, from: 1, to: 3, text: '2400 Ft', side: 'top' },
        ]}
      />
    ),
    steps: [
      { text: `A ruhák után maradt: $1 - \\frac{2}{5} = \\frac{3}{5}$ rész.` },
      { text: `A könyvekre a **maradék** harmadát költötte: $\\frac{3}{5} \\cdot \\frac{1}{3} = \\frac{1}{5}$ részt (az ábrán: a maradék 3 egyforma darabjából 1, ami pont egy ötöd).` },
      { text: `Végül maradt: $\\frac{3}{5} - \\frac{1}{5} = \\frac{2}{5}$ rész, és ez 2400 Ft. Egy ötöd: $2400 : 2 = 1200$ Ft.` },
      { text: `**a)** A kereset öt ötöd: $5 \\cdot 1200 = 6000$ Ft. **b)** Könyvekre egy ötödöt: 1200 Ft.` },
      { text: `*Ellenőrzés:* ruhák: 6000 Ft $\\frac{2}{5}$ része = 2400 Ft, maradt 3600 Ft; ennek harmada 1200 Ft (könyvek); maradt $3600 - 1200 = 2400$ Ft. ✓` },
    ],
    answer: `a) 6000 Ft; b) 1200 Ft.`,
  },
  {
    type: 'example',
    title: 'Összetett kifejezés',
    difficulty: 3,
    basedOn: 'Negatív törtek és összetett kifejezések',
    levels: NYOLCADIK,
    problem: `Számítsd ki a kifejezés pontos értékét!

$$
\\left(\\frac{2}{3} - 1{,}5\\right) : \\frac{5}{4} + \\frac{1}{3} \\cdot (-0{,}75)
$$`,
    steps: [
      { text: `A $\\frac{2}{3}$ tizedes alakja végtelen, ezért **közönséges törtekkel** számolunk: $1{,}5 = \\frac{3}{2}$ és $-0{,}75 = -\\frac{3}{4}$.` },
      { text: `**Zárójel:** $\\frac{2}{3} - \\frac{3}{2} = \\frac{4}{6} - \\frac{9}{6} = -\\frac{5}{6}$.` },
      { text: `**Osztás és szorzás** (az összeadás előtt): $-\\frac{5}{6} : \\frac{5}{4} = -\\frac{5}{6} \\cdot \\frac{4}{5} = -\\frac{4}{6} = -\\frac{2}{3}$, illetve $\\frac{1}{3} \\cdot \\left(-\\frac{3}{4}\\right) = -\\frac{1}{4}$.` },
      { text: `**Összeadás:** $-\\frac{2}{3} + \\left(-\\frac{1}{4}\\right) = -\\frac{8}{12} - \\frac{3}{12} = -\\frac{11}{12}$.` },
    ],
    answer: `$-\\frac{11}{12}$`,
  },
  {
    type: 'example',
    title: 'Véges vagy szakaszos?',
    difficulty: 3,
    basedOn: 'Tört és tizedes tört átváltása',
    levels: NYOLCADIK,
    problem: `a) Az alábbi törtek közül melyek írhatók fel véges tizedes törtként? $\\frac{7}{16}$, $\\frac{5}{12}$, $\\frac{9}{24}$
b) Írd fel a $\\frac{4}{11}$ tizedes tört alakját! Melyik számjegy áll a tizedesvessző utáni 20. helyen?
c) Írd fel a $0{,}\\dot{4}\\dot{5}$ számot legegyszerűbb alakú törtként!`,
    steps: [
      {
        text: `**a)** Először legegyszerűbb alak, aztán a nevező prímtényezői.
- $\\frac{7}{16}$: $16 = 2^4$, **véges** ($0{,}4375$).
- $\\frac{5}{12}$: nem egyszerűsíthető, $12 = 2^2 \\cdot 3$, a 3 miatt **végtelen szakaszos** ($0{,}41\\dot{6}$).
- $\\frac{9}{24} = \\frac{3}{8}$, $8 = 2^3$, **véges** ($0{,}375$). Itt csapda volt: a 24-ben van 3-as tényező, de egyszerűsítés után eltűnik.`,
      },
      {
        text: `**b)** $4 : 11$: $40 : 11 = 3$, maradék 7; $70 : 11 = 6$, maradék 4. A maradék ismét 4, ezért innen ismétlődik: $\\frac{4}{11} = 0{,}3636\\ldots = 0{,}\\dot{3}\\dot{6}$.`,
      },
      { text: `A szakasz 2 jegyű: a páratlan sorszámú helyeken 3, a páros sorszámúakon 6 áll. A 20 páros, tehát a 20. jegy **6**.` },
      { text: `**c)** A szakasz rögtön a vessző után kezdődik és kétjegyű: $0{,}\\dot{4}\\dot{5} = \\frac{45}{99} = \\frac{5}{11}$ (9-cel egyszerűsítettünk).` },
    ],
    answer: `a) $\\frac{7}{16}$ és $\\frac{9}{24}$; b) $0{,}\\dot{3}\\dot{6}$, a 20. jegy 6; c) $\\frac{5}{11}$.`,
  },

  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Felcserélt számláló és nevező a törtrésznél',
    wrong: `„A 24 háromnegyede: $24 : 3 = 8$, és $8 \\cdot 4 = 32$.”`,
    why: `A háromnegyed kisebb az egésznél, tehát az eredmény nem lehet nagyobb 24-nél. Itt a számlálóval osztottunk és a nevezővel szoroztunk.`,
    right: `A **nevezővel** osztunk (egy negyed: $24 : 4 = 6$), a **számlálóval** szorzunk ($6 \\cdot 3 = 18$).`,
  },
  {
    type: 'mistake',
    title: '„A nagyobb nevezőjű tört a nagyobb”',
    levels: NEGYEDIK,
    wrong: `„$\\frac{1}{8} > \\frac{1}{4}$, mert a 8 nagyobb, mint a 4.”`,
    why: `A nevező azt mondja meg, hány részre vágtuk az egészet. Nyolc részre vágva **kisebb** darabok lesznek, mint négyre vágva.`,
    right: `$\\frac{1}{8} < \\frac{1}{4}$. Gondolj egy pizzára: ha nyolcan osztoznak rajta, mindenki kevesebbet kap, mint ha csak négyen.`,
  },
  {
    type: 'mistake',
    title: 'Számlálót a számlálóhoz, nevezőt a nevezőhöz',
    levels: FELSO,
    wrong: `$\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}$`,
    why: `A $\\frac{2}{5}$ kisebb, mint $\\frac{1}{2}$: két pozitív szám összege nem lehet kisebb az egyik összeadandónál. Különböző nevezőjű törteket nem lehet közvetlenül összeadni.`,
    right: `Közös nevezővel: $\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.`,
  },
  {
    type: 'mistake',
    title: 'A maradék részét az egészből számoltuk',
    levels: FELSO,
    wrong: `„Kata a keresete $\\frac{2}{5}$-ét ruhákra, a maradék $\\frac{1}{3}$-át könyvekre költötte, tehát összesen $\\frac{2}{5} + \\frac{1}{3} = \\frac{11}{15}$ részét költötte el.”`,
    why: `Az $\\frac{1}{3}$ nem az egész keresetre, hanem a **maradékra** ($\\frac{3}{5}$) vonatkozik, így a könyvekre csak $\\frac{3}{5} \\cdot \\frac{1}{3} = \\frac{1}{5}$ rész jut.`,
    right: `Elköltötte: $\\frac{2}{5} + \\frac{1}{5} = \\frac{3}{5}$ részt, maradt $\\frac{2}{5}$. Mindig kérdezd meg: **minek** a része?`,
  },
  {
    type: 'tip',
    title: 'Ellenőrizz becsléssel!',
    body: `Mielőtt leírod az eredményt, nézd meg, van-e értelme. Egy mennyiség valódi törtrésze **kisebb** az egésznél. Két pozitív tört összege **nagyobb** mindkét összeadandónál. Ha az egész 24, a háromnegyede valahol 12 (a fele) és 24 között van.`,
  },
  {
    type: 'tip',
    title: 'Előbb egyszerűsíts, aztán szorozz!',
    levels: FELSO,
    body: `Szorzásnál és osztásnál (a reciprokra váltás után) egyszerűsíts keresztben is, mielőtt összeszoroznád a számokat. Kisebb számokkal kevesebb a hibalehetőség, és a végén nem kell nagy törtet egyszerűsíteni.`,
  },

  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Bálint nyári keresete',
    points: 4,
    levels: NYOLCADIK,
    problem: `Bálint a nyári munkájáért kapott pénz $\\frac{1}{4}$ részét betette a bankszámlájára. A maradék $\\frac{2}{5}$ részéből biciklialkatrészeket vett, majd a megmaradt pénz $\\frac{1}{3}$ részét odaadta a húgának. Ezután 6000 Ft maradt nála.
a) A teljes összeg hányad része maradt végül Bálintnál?
b) Mennyi pénzt kapott Bálint a munkájáért?
c) Mennyibe kerültek az alkatrészek?`,
    steps: [
      {
        text: `**a)** Lépésenként, mindig a **maradékkal** számolva:
- bank után maradt: $1 - \\frac{1}{4} = \\frac{3}{4}$;
- alkatrészek: $\\frac{3}{4} \\cdot \\frac{2}{5} = \\frac{3}{10}$, maradt $\\frac{3}{4} - \\frac{3}{10} = \\frac{15}{20} - \\frac{6}{20} = \\frac{9}{20}$;
- húga: $\\frac{9}{20} \\cdot \\frac{1}{3} = \\frac{3}{20}$, maradt $\\frac{9}{20} - \\frac{3}{20} = \\frac{6}{20} = \\frac{3}{10}$.`,
        figure: (
          <FractionBars
            labelWidth={86}
            rows={[
              { label: 'teljes', parts: 4, tones: ['used', 'off', 'off', 'off'], texts: ['bank', '', '', ''] },
              { label: '1. maradék', parts: 5, start: 1 / 4, span: 3 / 4, tones: ['on', 'on', 'off', 'off', 'off'] },
              { label: '2. maradék', parts: 3, start: 11 / 20, span: 9 / 20, tones: ['on2', 'off', 'off'] },
            ]}
            braces={[
              { row: 1, from: 0, to: 2, text: 'alkatrészek', side: 'top' },
              { row: 2, from: 0, to: 1, text: 'húga', side: 'top' },
              { row: 2, from: 1, to: 3, text: '6000 Ft', side: 'bottom' },
            ]}
          />
        ),
      },
      { text: `**b)** $\\frac{3}{10}$ rész 6000 Ft, tehát $\\frac{1}{10}$ rész $6000 : 3 = 2000$ Ft, az egész $10 \\cdot 2000 = 20\\,000$ Ft.` },
      { text: `**c)** Az alkatrészek a teljes összeg $\\frac{3}{10}$ része: $3 \\cdot 2000 = 6000$ Ft.` },
      { text: `*Ellenőrzés:* bank 5000 Ft, alkatrész 6000 Ft, húga 3000 Ft, maradt 6000 Ft; $5000 + 6000 + 3000 + 6000 = 20\\,000$. ✓` },
    ],
    answer: `a) $\\frac{3}{10}$ része; b) 20 000 Ft; c) 6000 Ft.`,
    scoring: [
      `a) 2 pont: 1 pont, ha a második és a harmadik törtet a maradékra vonatkoztatja ($\\frac{3}{10}$, illetve $\\frac{3}{20}$); 1 pont a helyes eredményért.`,
      `b) 1 pont.`,
      `c) 1 pont.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Számolás és osztálylétszám',
    points: 4,
    levels: HATODIK,
    problem: `a) Számítsd ki: $\\frac{5}{6} - \\frac{1}{4} + \\frac{2}{3}$
b) Számítsd ki: $3{,}2 \\cdot 0{,}5 - 0{,}75$
c) Egy osztályban 12 lány van, ez az osztály létszámának $\\frac{3}{7}$ része. Hányan járnak az osztályba, és hány fiú van köztük?`,
    steps: [
      { text: `**a)** Közös nevező: 12. $\\frac{10}{12} - \\frac{3}{12} + \\frac{8}{12} = \\frac{15}{12} = \\frac{5}{4} = 1\\frac{1}{4}$.` },
      { text: `**b)** Előbb a szorzás: $3{,}2 \\cdot 0{,}5 = 1{,}6$ (fele a 3,2-nek). Utána $1{,}6 - 0{,}75 = 0{,}85$.` },
      {
        text: `**c)** Három heted 12 tanuló, tehát egy heted $12 : 3 = 4$ tanuló. Az osztály hét heted: $7 \\cdot 4 = 28$ tanuló, a fiúk négy heted: $4 \\cdot 4 = 16$.`,
        figure: (
          <FractionBars
            rows={[bar(7, 3, { texts: ['4', '4', '4', '4', '4', '4', '4'] })]}
            braces={[
              { row: 0, from: 0, to: 3, text: 'lányok: 12', side: 'top' },
              { row: 0, from: 3, to: 7, text: 'fiúk', side: 'bottom' },
            ]}
          />
        ),
      },
    ],
    answer: `a) $1\\frac{1}{4}$; b) $0{,}85$; c) 28 tanuló, ebből 16 fiú.`,
    scoring: [
      `a) 1 pont: helyes közös nevező és eredmény (bármely helyes alakban).`,
      `b) 1 pont.`,
      `c) 2 pont: 1 pont az egy hetedért (4) vagy az osztálylétszámért (28), 1 pont a fiúk számáért (16).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Pogácsák',
    points: 3,
    levels: NEGYEDIK,
    problem: `Egy tálcán 36 pogácsa van. Reggel elfogyott a pogácsák negyede, délben pedig a tálcán eredetileg lévő 36 pogácsa harmada.
a) Hány pogácsa fogyott el reggel?
b) Hány pogácsa fogyott el délben?
c) Hány pogácsa maradt a tálcán?`,
    figure: (
      <FractionBars
        rows={[bar(4, 1, { label: 'reggel' }), bar(3, 1, { label: 'délben' })]}
        braces={[{ row: 0, from: 0, to: 4, text: '36 pogácsa', side: 'top' }]}
      />
    ),
    steps: [
      { text: `**a)** A 36 negyede: $36 : 4 = 9$ pogácsa.` },
      { text: `**b)** A 36 harmada: $36 : 3 = 12$ pogácsa. (Délben több fogyott, mert a harmad nagyobb rész, mint a negyed.)` },
      { text: `**c)** Összesen elfogyott $9 + 12 = 21$ pogácsa, maradt $36 - 21 = 15$.` },
    ],
    answer: `a) 9; b) 12; c) 15 pogácsa.`,
    scoring: [`a) 1 pont.`, `b) 1 pont.`, `c) 1 pont (helyes kivonás az a) és b) eredményeiből is elfogadható).`],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.',
  },
];
