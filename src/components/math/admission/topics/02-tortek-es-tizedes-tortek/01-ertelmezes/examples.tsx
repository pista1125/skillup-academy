import type { ExamType, LessonBlock } from '../../../types';
import { FractionBars, FractionNumberLine, FractionPies, bar } from '../figures';
import { DotGroups, ShapeChoices, SharingPies, SquareGrid } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

/** 2.1 A tört értelmezése – KIDOLGOZOTT FELADATOK. A `basedOn` a Tananyag egy szakaszcíme (karakterre egyezzen!). */
export const ertelmezesExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályosok felvételijén a tört értelmezése ritkán önálló feladat, inkább **egy nagyobb feladat része**: egy számolásban vegyes számot kell áltörtté alakítani, egy számegyenesről kell törtet leolvasni, vagy azt kell eldönteni, hány adott nevezőjű tört esik két szám közé. Előfordul, hogy azt kérdezik, **mikor egész** egy tört, vagy mikor **nincs értelme** (0 a nevező).`,
    typicalTasks: [
      'Olvasd le a számegyenesen jelölt pontokat törtként (akár negatívként)!',
      'Hány $\\frac{n}{6}$ alakú tört esik 1 és 2 közé?',
      'Mely pozitív egész $n$-ekre egész szám a $\\frac{24}{n}$?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén a törtek jelentése gyakran **ábrához** vagy **hétköznapi helyzethez** kötődik: hányad része színes egy alakzatnak, mennyi pizza jut egy gyereknek, melyik tört van a számegyenes egy pontjában. A vegyes szám és az áltört közötti átírás jellemzően egy **nagyobb számolási feladat első lépése**.`,
    typicalTasks: [
      'Az ábra hányad része színes? Hányad része nem színes?',
      'Írd fel vegyes számként: $\\frac{23}{6}$; áltörtként: $5\\frac{1}{3}$.',
      'Melyik törtet jelöli a számegyenesen az A pont?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosok felvételijén a törtek többnyire **képekhez** kötődnek: hányad részét színezték ki egy alakzatnak, melyik ábra mutat negyedet, hány kockát kell még kiszínezni, hogy a fele legyen színes. A pontot gyakran az hozza, ha észreveszed, hogy **egyenlők-e a részek**, és tudod, **mi az egész**.`,
    typicalTasks: [
      'Az ábra hányad része színes?',
      'Melyik alakzatnak a negyede színes?',
      'Hány négyzetet kell még kiszínezni, hogy a téglalap fele színes legyen?',
    ],
  },

  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Színes négyzetek',
    difficulty: 1,
    basedOn: 'Számláló és nevező',
    problem: `Az ábrán látható téglalap egyforma négyzetekből áll.
a) A téglalap hányad része színes?
b) Hányad része nem színes?
c) Hány négyzetet kell még kiszínezni, hogy a téglalap **fele** legyen színes?`,
    figure: <SquareGrid rows={2} cols={5} filled={3} />,
    steps: [
      { text: `Az egész a téglalap: $2 \\cdot 5 = 10$ egyforma négyzet. A nevező tehát **10** (tizedek).` },
      { text: `**a)** 3 négyzet színes: a téglalap $\\frac{3}{10}$ része.` },
      { text: `**b)** $10 - 3 = 7$ négyzet nem színes: $\\frac{7}{10}$ rész. Ellenőrzés: $\\frac{3}{10}$ és $\\frac{7}{10}$ együtt $\\frac{10}{10}$, az egész téglalap.` },
      {
        text: `**c)** A 10 négyzet fele 5 négyzet. Most 3 színes, tehát még $5 - 3 = 2$ négyzetet kell kiszínezni.`,
        figure: <SquareGrid rows={2} cols={5} filled={5} />,
      },
    ],
    answer: `a) $\\frac{3}{10}$; b) $\\frac{7}{10}$; c) még 2 négyzetet.`,
  },
  {
    type: 'example',
    title: 'Melyik mutat harmadot?',
    difficulty: 1,
    basedOn: 'Egyenlő részek: mit jelent a tört?',
    problem: `Melyik alakzatnak a **harmada** színes?`,
    figure: (
      <ShapeChoices
        items={[
          { kind: 'circle', sizes: [1, 1, 1], filled: [0], label: 'A' },
          { kind: 'strips', widths: [1, 1, 2], filled: [2], label: 'B' },
          { kind: 'strips', widths: [1, 1, 1], filled: [1], label: 'C' },
          { kind: 'circle', sizes: [2, 1, 1], filled: [0], label: 'D' },
        ]}
      />
    ),
    steps: [
      { text: `Mind a négy alakzat **3 részből** áll. Ez még kevés: azt is meg kell nézni, hogy a részek **egyformák-e**.` },
      { text: `**A** és **C:** a három rész egyforma, és egy színes. Ezeknek a harmada színes.` },
      {
        text: `**B:** a színes rész kétszer akkora, mint a másik kettő. Ha kettévágjuk, 4 egyforma rész lesz, és ebből 2 színes: $\\frac{2}{4}$, vagyis a **fele** színes, nem a harmada.`,
      },
      { text: `**D:** a színes cikk a kör fele (a másik két cikk együtt adja a másik felét). Ez sem harmad.` },
    ],
    answer: `Az **A** és a **C** alakzatnak a harmada színes.`,
  },
  {
    type: 'example',
    title: 'Másfél pizza',
    difficulty: 1,
    basedOn: 'Egy egész és több egész',
    levels: NEGYEDIK,
    problem: `Ebédre 2 egyforma pizzát sütöttek, mindegyiket 4 egyforma szeletre vágták. A család 6 szeletet evett meg.
a) Hány szelet egy egész pizza?
b) Hány pizza fogyott el?
c) Mennyi pizza maradt?`,
    steps: [
      { text: `**a)** Egy pizza 4 szelet, vagyis 4 negyed. A 4 negyed együtt egy egész: $\\frac{4}{4} = 1$.` },
      {
        text: `**b)** A 6 szeletből 4 egy egész pizza, a maradék 2 szelet pedig a második pizza fele. Tehát **másfél** pizza fogyott el.`,
        figure: <FractionPies r={42} pies={[{ parts: 4, filled: 4, label: '1 egész' }, { parts: 4, filled: 2, label: '1 fél' }]} />,
      },
      { text: `**c)** $8 - 6 = 2$ szelet maradt, ez egy pizza **fele**.` },
    ],
    answer: `a) 4 szelet; b) másfél pizza; c) fél pizza.`,
  },
  {
    type: 'example',
    title: 'Áltört és vegyes szám oda-vissza',
    difficulty: 1,
    basedOn: 'Áltört és vegyes szám',
    levels: FELSO,
    problem: `a) Írd fel vegyes számként: $\\frac{17}{5}$ és $\\frac{23}{6}$.
b) Írd fel áltörtként: $2\\frac{3}{4}$ és $5\\frac{1}{3}$.`,
    steps: [
      { text: `**a)** $17 : 5 = 3$, maradék 2, tehát $\\frac{17}{5} = 3\\frac{2}{5}$. Hasonlóan $23 : 6 = 3$, maradék 5, tehát $\\frac{23}{6} = 3\\frac{5}{6}$.` },
      { text: `**b)** $2\\frac{3}{4} = \\frac{2 \\cdot 4 + 3}{4} = \\frac{11}{4}$, és $5\\frac{1}{3} = \\frac{5 \\cdot 3 + 1}{3} = \\frac{16}{3}$.` },
      { text: `*Ellenőrzés visszafelé:* $3 \\cdot 5 + 2 = 17$ ✓, $3 \\cdot 6 + 5 = 23$ ✓, $11 : 4 = 2$ maradék 3 ✓, $16 : 3 = 5$ maradék 1 ✓.` },
    ],
    answer: `a) $3\\frac{2}{5}$ és $3\\frac{5}{6}$; b) $\\frac{11}{4}$ és $\\frac{16}{3}$.`,
  },
  {
    type: 'example',
    title: 'Golyók a dobozban',
    difficulty: 2,
    basedOn: 'Egy csoport törtrésze',
    levels: NEGYEDIK,
    problem: `Egy dobozban 12 golyó van. A golyók **negyede** piros, **harmada** kék, a többi zöld.
a) Hány piros golyó van?
b) Hány kék golyó van?
c) Hány zöld golyó van?
d) A golyók hányad része zöld?`,
    figure: <DotGroups groups={1} per={12} perCols={6} />,
    steps: [
      {
        text: `**a)** A negyedhez a 12 golyót **4 egyenlő csoportra** osztjuk: mindegyikben 3 golyó van. Egy csoport piros: **3** piros golyó.`,
        figure: <DotGroups groups={4} per={3} perCols={3} tones={['on']} />,
      },
      {
        text: `**b)** A harmadhoz a 12 golyót **3 egyenlő csoportra** osztjuk: mindegyikben 4 golyó van. Egy csoport kék: **4** kék golyó.`,
        figure: <DotGroups groups={3} per={4} perCols={2} tones={['on2']} />,
      },
      { text: `**c)** A többi zöld: $12 - 3 - 4 = 5$ golyó.` },
      { text: `**d)** 12 golyóból 5 zöld, tehát a golyók $\\frac{5}{12}$ része zöld.` },
    ],
    answer: `a) 3; b) 4; c) 5; d) $\\frac{5}{12}$ része.`,
  },

  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Ki evett többet?',
    difficulty: 2,
    basedOn: 'Minél több részre osztunk, annál kisebb egy rész',
    levels: NEGYEDIK,
    problem: `Három egyforma tortát vágtak fel. Az elsőt 3, a másodikat 5, a harmadikat 4 egyenlő szeletre. Anna az elsőből, Bence a másodikból, Cili a harmadikból evett **egy-egy** szeletet.
a) Ki evett a legtöbbet?
b) Állítsd sorba a szeleteket a legnagyobbtól a legkisebbig!
c) Bence hány szeletet egyen a második tortából, hogy **legalább a torta felét** megegye?`,
    steps: [
      {
        text: `Anna szelete a torta $\\frac{1}{3}$ része, Bencéé $\\frac{1}{5}$, Cilié $\\frac{1}{4}$. Ugyanakkora tortákról van szó, ezért elég azt nézni, hány részre vágták őket.`,
        figure: (
          <FractionBars
            rows={[bar(3, 1, { label: { n: 1, d: 3 } }), bar(4, 1, { label: { n: 1, d: 4 } }), bar(5, 1, { label: { n: 1, d: 5 } })]}
            rowHeight={28}
          />
        ),
      },
      { text: `**a)** Minél kevesebb részre vágták a tortát, annál nagyobb egy szelet. A legkevesebb (3) részre az első tortát vágták: **Anna** evett a legtöbbet.` },
      { text: `**b)** $\\frac{1}{3} > \\frac{1}{4} > \\frac{1}{5}$, vagyis Anna, Cili, Bence szelete.` },
      {
        text: `**c)** A torta fele 5 szeletből $2\\frac{1}{2}$ szelet lenne. 2 szelet még kevesebb a felénél, 3 szelet már több. Bencének **3** szeletet kell ennie.`,
        figure: <FractionBars rows={[bar(2, 1, { label: { n: 1, d: 2 } }), bar(5, 3, { label: { n: 3, d: 5 } })]} rowHeight={28} />,
      },
    ],
    answer: `a) Anna; b) Anna ($\\frac{1}{3}$), Cili ($\\frac{1}{4}$), Bence ($\\frac{1}{5}$); c) 3 szeletet.`,
  },
  {
    type: 'example',
    title: 'Pizzák igazságosan',
    difficulty: 2,
    basedOn: 'A tört mint osztás',
    levels: FELSO,
    problem: `5 egyforma pizzát 3 gyerek között igazságosan osztunk el.
a) Mennyi pizza jut egy gyereknek? Add meg törtként és vegyes számként is!
b) Hogyan érdemes felvágni a pizzákat?
c) Mennyi jutna egy gyereknek, ha 3 pizzát 8 gyerek között osztanánk el?`,
    steps: [
      { text: `**a)** Az elosztás osztás: $5 : 3 = \\frac{5}{3}$ pizza fejenként. Vegyes számként: $5 : 3 = 1$, maradék 2, tehát $1\\frac{2}{3}$ pizza.` },
      {
        text: `**b)** Minden pizzát **harmadokra** vágunk, és mindenki minden pizzából kap egy szeletet: így mindenki 5 harmadot kap.`,
        figure: <SharingPies pizzas={5} kids={3} />,
      },
      { text: `**c)** $3 : 8 = \\frac{3}{8}$ pizza: minden pizzát nyolcadokra vágunk, és mindenki 3 nyolcadot kap.` },
    ],
    answer: `a) $\\frac{5}{3} = 1\\frac{2}{3}$ pizza; b) mindegyiket harmadokra, mindenki minden pizzából egy szeletet kap; c) $\\frac{3}{8}$ pizza.`,
  },
  {
    type: 'example',
    title: 'Leolvasás a számegyenesről',
    difficulty: 2,
    basedOn: 'A tört a számegyenesen',
    levels: FELSO,
    problem: `Milyen számot jelölnek az A, B és C pontok? A nagyobb számokat vegyes számként is add meg! Hol van a $\\frac{11}{5}$?`,
    figure: (
      <FractionNumberLine
        from={0}
        to={3}
        ticks={5}
        marks={[
          { value: 0.6, label: 'A' },
          { value: 1.4, label: 'B' },
          { value: 2.8, label: 'C' },
        ]}
      />
    ),
    steps: [
      { text: `Számoljuk meg a **közöket** 0 és 1 között: 5 köz van (4 kis vonal osztja fel). Egy lépés tehát $\\frac{1}{5}$.` },
      { text: `**A:** a 0-tól 3 lépés: $\\frac{3}{5}$. **B:** 1 után még 2 lépés: $1\\frac{2}{5} = \\frac{7}{5}$. **C:** 2 után még 4 lépés: $2\\frac{4}{5} = \\frac{14}{5}$.` },
      {
        text: `$\\frac{11}{5} = 2\\frac{1}{5}$, tehát a 2 után az első beosztásnál van.`,
        figure: (
          <FractionNumberLine
            from={0}
            to={3}
            ticks={5}
            marks={[
              { value: 0.6, label: { n: 3, d: 5 } },
              { value: 1.4, label: { n: 2, d: 5, whole: 1 } },
              { value: 2.2, label: { n: 11, d: 5 }, highlight: true },
              { value: 2.8, label: { n: 4, d: 5, whole: 2 } },
            ]}
          />
        ),
      },
    ],
    answer: `A $= \\frac{3}{5}$; B $= 1\\frac{2}{5} = \\frac{7}{5}$; C $= 2\\frac{4}{5} = \\frac{14}{5}$; a $\\frac{11}{5}$ a 2 utáni első beosztásnál van.`,
  },
  {
    type: 'example',
    title: 'Rajzold meg az egészet!',
    difficulty: 2,
    basedOn: 'Az egész visszaépítése a részből',
    levels: FELSO,
    problem: `Az ábrán látható 6 négyzetből álló sáv egy szalag $\\frac{3}{4}$ része.
a) Hány négyzetből áll a szalag $\\frac{1}{4}$ része?
b) Hány négyzetből áll az egész szalag?
c) Hány négyzetből állna az egész szalag, ha a 6 négyzet a szalag $\\frac{3}{2}$ része lenne?`,
    figure: <SquareGrid rows={1} cols={6} filled={6} />,
    steps: [
      { text: `**a)** A $\\frac{3}{4}$ három negyed. A 6 négyzetet **3 egyenlő részre** osztjuk: egy negyed 2 négyzet.` },
      {
        text: `**b)** Az egész 4 negyed: $4 \\cdot 2 = 8$ négyzet. A rajzon még 2 négyzetet kell hozzátenni.`,
        figure: <SquareGrid rows={1} cols={8} filled={6} />,
      },
      { text: `**c)** Most a 6 négyzet három **fél** szalag. Egy fél: $6 : 3 = 2$ négyzet, az egész két fél: 4 négyzet. Mivel a $\\frac{3}{2}$ áltört, az egész **kisebb**, mint a rajz.` },
    ],
    answer: `a) 2; b) 8; c) 4 négyzetből.`,
  },

  { type: 'section', title: 'Felvételi szintű feladatok', levels: NYOLCADIK },
  {
    type: 'example',
    title: 'Törtek két szám között',
    difficulty: 3,
    basedOn: 'A tört a számegyenesen',
    levels: NYOLCADIK,
    problem: `a) Hány olyan $\\frac{n}{6}$ alakú tört van ($n$ egész), amely **nagyobb 1-nél és kisebb 2-nél**?
b) Hány ilyen $\\frac{n}{12}$ alakú tört van?
c) Melyik $\\frac{n}{6}$ alakú tört esik pontosan 1 és 2 közé félútra?`,
    figure: <FractionNumberLine from={0} to={2} ticks={6} />,
    steps: [
      { text: `**a)** Írjuk fel a határokat hatodokban: $1 = \\frac{6}{6}$ és $2 = \\frac{12}{6}$. A köztük lévő törtek számlálója 7, 8, 9, 10, 11: **5** tört. (A $\\frac{6}{6}$ és a $\\frac{12}{6}$ nem számít, mert nem nagyobb 1-nél, illetve nem kisebb 2-nél.)` },
      { text: `**b)** $1 = \\frac{12}{12}$, $2 = \\frac{24}{12}$. A számláló 13-tól 23-ig lehet: $23 - 13 + 1 = 11$ tört. Kétszer finomabb beosztásban több tört fér be.` },
      { text: `**c)** A félút $1\\frac{1}{2}$. Hatodokban: $1\\frac{1}{2} = \\frac{9}{6}$, ez éppen a középső a 7, 8, 9, 10, 11 számlálók közül.` },
    ],
    answer: `a) 5; b) 11; c) $\\frac{9}{6}$.`,
  },
  {
    type: 'example',
    title: 'Mikor egész a tört?',
    difficulty: 3,
    basedOn: 'A tört mint osztás',
    levels: NYOLCADIK,
    problem: `Az $n$ pozitív egész számot jelöl.
a) Hány $n$-re lesz a $\\frac{24}{n}$ tört értéke egész szám?
b) Melyik $n$-ekre lesz a $\\frac{24}{n}$ egész szám, és ráadásul 2-nél nagyobb, de 5-nél kisebb?
c) Miért nem engedtük meg, hogy $n = 0$ legyen?`,
    steps: [
      { text: `**a)** A törtvonal osztás: $\\frac{24}{n} = 24 : n$. Ez akkor egész, ha $n$ osztója a 24-nek. A 24 osztói párban: $1 \\cdot 24$, $2 \\cdot 12$, $3 \\cdot 8$, $4 \\cdot 6$. Tehát $n \\in \\{1, 2, 3, 4, 6, 8, 12, 24\\}$: **8** érték.` },
      { text: `**b)** A 2 és 5 közötti egészek: 3 és 4. $\\frac{24}{n} = 3$, ha $n = 8$; $\\frac{24}{n} = 4$, ha $n = 6$.` },
      { text: `**c)** A $\\frac{24}{0}$ azt jelentené, hogy egy számot 0-val szorozva 24-et kapunk, de ilyen szám nincs. A nevező nem lehet 0.` },
    ],
    answer: `a) 8; b) $n = 6$ és $n = 8$; c) mert 0-val nem lehet osztani.`,
  },
  {
    type: 'example',
    title: 'Az emeletes tört jelentése',
    difficulty: 3,
    basedOn: 'A tört mint osztás',
    levels: NYOLCADIK,
    problem: `Értelmezd az alábbi emeletes törteket osztásként, és add meg az értéküket egy rajz segítségével!
a) $\\dfrac{2}{\\frac{1}{3}}$
b) $\\dfrac{\\frac{1}{2}}{3}$`,
    steps: [
      {
        text: `**a)** A fő törtvonal osztás: $2 : \\frac{1}{3}$, vagyis: **hány harmad van 2 egészben?** Egy egészben 3 harmad van, két egészben $2 \\cdot 3 = 6$.`,
        figure: (
          <FractionBars
            rows={[
              { parts: 3, filled: 3, texts: ['1', '2', '3'], label: '1 egész' },
              { parts: 3, filled: 3, texts: ['4', '5', '6'], label: '1 egész' },
            ]}
            labelWidth={70}
            rowHeight={28}
          />
        ),
      },
      {
        text: `**b)** Most $\\frac{1}{2} : 3$: egy **fél** pizzát osztunk 3 egyenlő részre. Ha a fél pizzát 3 felé vágjuk, és a másik felét is, az egész 6 egyforma részre esik szét, tehát egy rész $\\frac{1}{6}$.`,
        figure: (
          <FractionBars
            rows={[bar(2, 1, { label: { n: 1, d: 2 }, sub: 3 }), bar(6, 1, { label: { n: 1, d: 6 } })]}
            rowHeight={28}
          />
        ),
      },
      { text: `Figyelj a **fő törtvonalra**! Mindkét emeletes törtben egy egész szám és egy egységtört áll, de az a)-ban az egész szám van fölül (azt osztjuk), a b)-ben alul (azzal osztunk). Ezért lesz az egyik eredmény nagy (6), a másik kicsi ($\\frac{1}{6}$).` },
    ],
    answer: `a) $2 : \\frac{1}{3} = 6$; b) $\\frac{1}{2} : 3 = \\frac{1}{6}$.`,
  },

  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'A színeset a nem színeshez hasonlítja',
    wrong: `„8 egyforma részből 3 színes és 5 nem színes, tehát a színes rész $\\frac{3}{5}$.”`,
    why: `A nevező az **összes** rész száma, nem a nem színes részeké. A $\\frac{3}{5}$ azt jelentené, hogy az egész 5 részből áll.`,
    right: `Az egész 8 rész, ebből 3 színes: $\\frac{3}{8}$. (A nem színes rész $\\frac{5}{8}$.)`,
  },
  {
    type: 'mistake',
    title: 'Vegyes számból áltört: összeadás szorzás helyett',
    levels: FELSO,
    wrong: `„$2\\frac{3}{4} = \\frac{2 + 3}{4} = \\frac{5}{4}$.”`,
    why: `A 2 egész nem 2 negyed, hanem $2 \\cdot 4 = 8$ negyed. Ráadásul $\\frac{5}{4} = 1\\frac{1}{4}$, ami 3-nál kisebb, pedig $2\\frac{3}{4}$ majdnem 3.`,
    right: `$2\\frac{3}{4} = \\frac{2 \\cdot 4 + 3}{4} = \\frac{11}{4}$.`,
  },
  {
    type: 'mistake',
    title: 'Vonalakat számol a közök helyett',
    levels: FELSO,
    wrong: `„A számegyenesen 0 és 1 között 4 kis vonal van, tehát negyedekre van osztva.”`,
    why: `A tört nevezője az egyenlő **részek** (közök) száma. 4 belső vonal **5** közre osztja az egységet.`,
    right: `Számold a közöket: 5 köz van, tehát a beosztás **ötödös**, egy lépés $\\frac{1}{5}$.`,
  },
  {
    type: 'tip',
    title: 'Ellenőrizd az egészet!',
    body: `Ha kiszámoltad, mennyi a színes és mennyi a nem színes rész, add össze őket: együtt pontosan **az egészet** kell kiadniuk (pl. $\\frac{3}{10}$ és $\\frac{7}{10}$ együtt $\\frac{10}{10}$). Ha nem, valamit elszámoltál.`,
  },
  {
    type: 'tip',
    title: 'Becsülj a vegyes számmal!',
    levels: FELSO,
    body: `Átírás után nézd meg, nagyjából stimmel-e a nagyság: $\\frac{11}{4}$-ben a 4 kétszer van meg (8), és marad 3, tehát $2\\frac{3}{4}$, vagyis 2 és 3 között van. Ha az áltörtöd 1 és 2 közé esik, a vegyes számod pedig 2 és 3 közé, akkor hibáztál.`,
  },

  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Számegyenes és törtek',
    points: 5,
    levels: NYOLCADIK,
    problem: `A számegyenesen az egységet harmadokra osztottuk.
a) Milyen számot jelölnek az A, B és C pontok? Add meg őket törtként, és ahol lehet, vegyes számként is!
b) Hány olyan $\\frac{p}{3}$ alakú tört van ($p$ egész), amely nagyobb $-2$-nél és kisebb 2-nél?
c) Ezek közül hány egész szám?
d) Melyik egész $p$ esetén nincs értelme a $\\frac{3}{p}$ kifejezésnek, és miért?`,
    figure: (
      <FractionNumberLine
        from={-2}
        to={2}
        ticks={3}
        marks={[
          { value: -5 / 3, label: 'A' },
          { value: 1 / 3, label: 'B' },
          { value: 4 / 3, label: 'C' },
        ]}
      />
    ),
    steps: [
      { text: `**a)** Egy lépés $\\frac{1}{3}$. A: a $-2$ után 1 lépéssel jobbra, vagyis a $-1$-től 2 lépéssel balra: $-1\\frac{2}{3} = -\\frac{5}{3}$. B: $\\frac{1}{3}$. C: az 1 után 1 lépés: $1\\frac{1}{3} = \\frac{4}{3}$.` },
      { text: `**b)** Harmadokban $-2 = -\\frac{6}{3}$ és $2 = \\frac{6}{3}$. A köztük lévő számlálók: $-5, -4, \\dots, 4, 5$, ez $5 + 1 + 5 = 11$ tört (a 0 is benne van).` },
      { text: `**c)** Egész szám, ha $p$ osztható 3-mal: $p = -3, 0, 3$, vagyis a $-1$, a 0 és az 1. Ez **3** szám.` },
      { text: `**d)** $p = 0$ esetén, mert a nevező nem lehet 0: nincs olyan szám, amelyet 0-val szorozva 3-at kapnánk.` },
    ],
    answer: `a) A $= -\\frac{5}{3} = -1\\frac{2}{3}$, B $= \\frac{1}{3}$, C $= \\frac{4}{3} = 1\\frac{1}{3}$; b) 11; c) 3; d) $p = 0$.`,
    scoring: [
      `a) 2 pont: 1 pont a B és a C helyes leolvasásáért, 1 pont a negatív A pontért.`,
      `b) 1 pont: a határok harmadokban, és a helyes darabszám.`,
      `c) 1 pont.`,
      `d) 1 pont: $p = 0$ és indoklás.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Pizzaparti',
    points: 4,
    levels: HATODIK,
    problem: `Egy osztálybulira 7 egyforma pizzát rendeltek, mindegyiket 4 egyenlő szeletre vágták.
a) Bálint 9 szeletet evett meg. Hány pizzát evett? Add meg áltörtként és vegyes számként is!
b) Panni $1\\frac{3}{4}$ pizzát evett meg. Hány szelet ez?
c) A többiek nem ettek. Hány szelet maradt, és ez hány pizza?
d) A megmaradt pizzát 4 tanár között igazságosan osztják el. Mennyi pizza jut egy tanárnak?`,
    steps: [
      { text: `**a)** Egy szelet $\\frac{1}{4}$ pizza, 9 szelet $\\frac{9}{4}$ pizza. $9 : 4 = 2$, maradék 1, tehát $2\\frac{1}{4}$ pizza.` },
      { text: `**b)** $1\\frac{3}{4} = \\frac{1 \\cdot 4 + 3}{4} = \\frac{7}{4}$, vagyis 7 szelet.` },
      { text: `**c)** Összesen $7 \\cdot 4 = 28$ szelet volt. Maradt $28 - 9 - 7 = 12$ szelet, ez $\\frac{12}{4} = 3$ egész pizza.` },
      { text: `**d)** $3 : 4 = \\frac{3}{4}$ pizza jut egy tanárnak.` },
    ],
    answer: `a) $\\frac{9}{4} = 2\\frac{1}{4}$ pizza; b) 7 szelet; c) 12 szelet, 3 pizza; d) $\\frac{3}{4}$ pizza.`,
    scoring: [`a) 1 pont: mindkét alak helyes.`, `b) 1 pont.`, `c) 1 pont: 12 szelet és 3 pizza.`, `d) 1 pont.`],
  },
  {
    type: 'exam-task',
    title: 'Színezés',
    points: 4,
    levels: NEGYEDIK,
    problem: `Az ábrán látható téglalap 12 egyforma négyzetből áll.
a) A téglalap hányad része színes?
b) Lili azt mondja: „A színes rész a téglalap negyede.” Igaza van? Miért?
c) Hány négyzetet kell még kiszínezni, hogy a téglalap **fele** legyen színes?
d) Hány négyzetet kell még kiszínezni (a mostani 3 mellé), hogy a téglalap **háromnegyede** legyen színes?`,
    figure: <SquareGrid rows={3} cols={4} filled={3} byColumn />,
    steps: [
      { text: `**a)** 12 négyzetből 3 színes: $\\frac{3}{12}$ rész.` },
      {
        text: `**b)** Igaza van. A téglalap 4 egyforma oszlopból áll, mindegyikben 3 négyzet. Ez **4 egyenlő rész**, és a színes rész pontosan egy oszlop, vagyis a téglalap negyede.`,
        figure: <SquareGrid rows={3} cols={4} filled={3} byColumn colGroups />,
      },
      { text: `**c)** A fele 2 oszlop, azaz 6 négyzet. Már 3 színes, kell még $6 - 3 = 3$.` },
      { text: `**d)** A háromnegyede 3 oszlop, azaz 9 négyzet. Kell még $9 - 3 = 6$.` },
    ],
    answer: `a) $\\frac{3}{12}$; b) igen, mert a színes rész 4 egyforma oszlop közül egy; c) 3 négyzetet; d) 6 négyzetet.`,
    scoring: [`a) 1 pont (az $\\frac{1}{4}$ is elfogadható).`, `b) 1 pont: helyes válasz indoklással.`, `c) 1 pont.`, `d) 1 pont.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.',
  },
];
