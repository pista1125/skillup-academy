import type { ExamType, LessonBlock } from '../../../types';
import { PartWholeBar, RemainderCascade } from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

/** 2.6 Törtrész és visszakövetkeztetés az egészre – KIDOLGOZOTT FELADATOK. A `basedOn` a Tananyag egy szakaszcíme (karakterre egyezzen!). */
export const tortreszExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételi szöveges feladataiban klasszikus a **többlépéses „maradék törtrésze”** (gyakran fix összeggel kiegészítve). Aki rajzol egy gyors szakaszos ábrát és visszafelé számol, biztosan megkapja a teljes pontszámot.`,
    typicalTasks: [
      'Egy könyv $\\frac{1}{4}$-ét, majd a maradék $\\frac{2}{3}$-át elolvastam, és még 45 oldal maradt. Hány oldalas a könyv?',
      'Peti elköltötte a pénze felét és még 300 Ft-ot, majd a maradék harmadát, így 1200 Ft-ja maradt. Mennyi volt neki?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin szinte minden évben van egy 4–5 pontos törtrészes szöveges feladat: egészből rész, részből egész, vagy két lépésben a maradék törtrésze.`,
    typicalTasks: [
      'Egy osztály 28 tanulójának $\\frac{3}{7}$-e lány. Hány fiú jár az osztályba?',
      'Egy út $\\frac{3}{5}$ része 27 km. Hány km a teljes út?',
      'Egy tekercs szalag $\\frac{1}{3}$-át, majd a maradék $\\frac{1}{2}$-ét levágták, így 12 m maradt. Milyen hosszú volt?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályosoknál a törtrész-számolás konkrét tárgyakkal (matricák, cukorkák, osztálylétszám) és mindennapi mértékegységekkel (óra, méter, kg, liter) jelenik meg.`,
    typicalTasks: [
      'Mennyi 36-nak a háromnegyede?',
      'Hány perc másfél óra? Hány gramm háromnegyed kilogramm?',
      'Egy zacskó cukor harmada 8 szem. Hány szem cukor van a zacskóban?',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Matricagyűjtemény',
    difficulty: 1,
    basedOn: 'Egy mennyiség törtrésze',
    levels: NEGYEDIK,
    problem: `Bencének 32 matricája van. A matricák $\\frac{3}{4}$ része focis, a többi autós.
a) Hány focis matricája van?
b) Hány autós matricája van?`,
    figure: <PartWholeBar parts={4} filled={3} wholeLabel="32 matrica" partLabel="focis = ?" />,
    steps: [
      { text: `**a)** 1 negyed: $32 : 4 = 8$ matrica. 3 negyed: $8 \\cdot 3 = 24$ focis matrica.` },
      { text: `**b)** A maradék 1 negyed: $32 - 24 = 8$ autós matrica.` },
    ],
    answer: `a) 24 focis; b) 8 autós matrica.`,
  },
  {
    type: 'example',
    title: 'Mértékegységek törtrészei',
    difficulty: 1,
    basedOn: 'Fél, negyed, háromnegyed a hétköznapokban',
    levels: NEGYEDIK,
    problem: `Váltsd át!
a) $\\frac{3}{4}$ óra = ? perc
b) $\\frac{1}{4}$ kg = ? gramm
c) $1\\frac{1}{2}$ méter = ? cm`,
    steps: [
      { text: `**a)** 1 óra = 60 perc. Negyede $60 : 4 = 15$ perc, háromnegyede $15 \\cdot 3 = 45$ perc.` },
      { text: `**b)** 1 kg = 1000 g. Negyede $1000 : 4 = 250\\text{ g}$.` },
      { text: `**c)** 1 m = 100 cm, fél m = 50 cm, tehát másfél méter $100 + 50 = 150\\text{ cm}$.` },
    ],
    answer: `a) 45 perc; b) 250 g; c) 150 cm.`,
  },
  {
    type: 'example',
    title: 'Részből az egész (4. o.)',
    difficulty: 1,
    basedOn: 'Visszafelé: a részből az egész',
    levels: NEGYEDIK,
    problem: `Lili elolvasott 12 oldalt egy mesekönyvből, és ez a könyv **harmada** ($\\frac{1}{3}$).
a) Hány oldalas az egész mesekönyv?
b) Hány oldala van még hátra?`,
    figure: <PartWholeBar parts={3} filled={1} wholeLabel="Egész könyv = ?" partLabel="1/3 = 12 oldal" />,
    steps: [
      { text: `**a)** Ha 1 harmad 12 oldal, akkor 3 harmad (az egész könyv) $12 \\cdot 3 = 36$ oldal.` },
      { text: `**b)** $36 - 12 = 24$ oldal van még hátra.` },
    ],
    answer: `a) 36 oldalas; b) 24 oldal.`,
  },
  {
    type: 'example',
    title: 'Visszakövetkeztetés törtből az egészre',
    difficulty: 1,
    basedOn: 'Visszafelé: a részből az egész',
    levels: FELSO,
    problem: `Egy kerékpárút $\\frac{3}{5}$ része 27 km hosszú.
a) Milyen hosszú a teljes kerékpárút?
b) Hány km-t kell még megtenni a végéig?`,
    figure: <PartWholeBar parts={5} filled={3} wholeLabel="Teljes út = ?" partLabel="3/5 = 27 km" />,
    steps: [
      { text: `**a)** 3 ötöd = 27 km → 1 ötöd = $27 : 3 = 9\\text{ km}$. A teljes út (5 ötöd): $9 \\cdot 5 = 45\\text{ km}$.` },
      { text: `**b)** A maradék 2 ötöd: $2 \\cdot 9 = 18\\text{ km}$ (vagy $45 - 27 = 18\\text{ km}$).` },
    ],
    answer: `a) 45 km; b) 18 km.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Kettős mértékegységes feladat',
    difficulty: 2,
    basedOn: 'Fél, negyed, háromnegyed a hétköznapokban',
    levels: NEGYEDIK,
    problem: `Egy 2 literes kancsó tele van limonádéval. Megittunk belőle fél litert, majd még 3 decilitert. Hány deciliter limonádé maradt a kancsóban?`,
    steps: [
      { text: `Váltsunk mindent deciliterbe: 2 liter = 20 dl, fél liter = 5 dl.` },
      { text: `Összesen elfogyott $5 + 3 = 8\\text{ dl}$. Maradt $20 - 8 = 12\\text{ dl}$.` },
    ],
    answer: `12 deciliter limonádé maradt.`,
  },
  {
    type: 'example',
    title: 'A maradék törtrésze – könyvolvasás',
    difficulty: 2,
    basedOn: 'A maradék törtrésze',
    levels: FELSO,
    problem: `Anna egy regény $\\frac{1}{4}$ részét szombaton, a **maradék** $\\frac{2}{3}$ részét vasárnap olvasta el. Így még 45 oldala maradt hétfőre. Hány oldalas a regény?`,
    figure: <RemainderCascade parts1={4} used1={1} parts2={3} used2={2} label1="szombat (1/4)" label2="maradék (3/4)" finalLabel="45 oldal" />,
    steps: [
      { text: `Szombat után maradt $1 - \\frac{1}{4} = \\frac{3}{4}$ rész.` },
      { text: `Vasárnap ennek a $\\frac{2}{3}$-át olvasta el, tehát a maradéknak az **$1 - \\frac{2}{3} = \\frac{1}{3}$** része maradt meg: ez a teljes könyv $\\frac{3}{4} \\cdot \\frac{1}{3} = \\frac{1}{4}$ része!` },
      { text: `Ha a könyv $\\frac{1}{4}$ része 45 oldal, akkor az egész könyv $45 \\cdot 4 = 180$ oldalas.` },
    ],
    answer: `180 oldalas a regény.`,
  },
  {
    type: 'example',
    title: 'Különbségből az egész',
    difficulty: 2,
    basedOn: 'Visszafelé: a részből az egész',
    levels: FELSO,
    problem: `Egy osztályban a tanulók $\\frac{5}{8}$ része lány, a többi fiú. A lányok 6-tal többen vannak, mint a fiúk. Hány tanuló jár az osztályba?`,
    steps: [
      { text: `Ha a lányok aránya $\\frac{5}{8}$, akkor a fiúké $1 - \\frac{5}{8} = \\frac{3}{8}$.` },
      { text: `A különbségük $\\frac{5}{8} - \\frac{3}{8} = \\frac{2}{8} = \\frac{1}{4}$ rész, és ez pontosan **6 fő**.` },
      { text: `Ha az osztály negyede 6 fő, akkor az egész osztály $6 \\cdot 4 = 24$ fős.` },
    ],
    answer: `24 tanuló jár az osztályba.`,
  },

  // ── Felvételi szintű feladatok (difficulty: 3) ─────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Visszafelé következtetés fix összeggel',
    difficulty: 3,
    basedOn: 'Többlépéses visszafelé következtetés',
    levels: NYOLCADIK,
    problem: `Peti elköltötte a zsebpénze felét és még 300 Ft-ot, majd a maradék $\\frac{1}{3}$ részét. Végül 1200 Ft-ja maradt. Mennyi pénze volt eredetileg?`,
    steps: [
      { text: `**Haladjunk visszafelé a végétől!** A második vásárláskor elköltötte a maradék $\\frac{1}{3}$-át, így annak a **$\\frac{2}{3}$** része maradt meg, ami 1200 Ft.` },
      { text: `Tehát a 2. vásárlás előtt $1200 : \\frac{2}{3} = 1200 \\cdot \\frac{3}{2} = 1800\\text{ Ft}$-ja volt.` },
      { text: `Az 1. vásárlás végén még elköltött 300 Ft-ot, ezért előtte $1800 + 300 = 2100\\text{ Ft}$-ja volt — ez volt az eredeti pénz **fele**.` },
      { text: `Az eredeti zsebpénz tehát $2100 \\cdot 2 = 4200\\text{ Ft}$. *Ellenőrzés:* $4200 : 2 - 300 = 1800$; $1800 \\cdot \\frac{2}{3} = 1200$ ✓.` },
    ],
    answer: `4200 Ft-ja volt eredetileg.`,
  },
  {
    type: 'example',
    title: 'Három napos túra (maradék maradéka)',
    difficulty: 3,
    basedOn: 'A maradék törtrésze',
    levels: FELSO,
    problem: `Egy túra 1. napján az út $\\frac{2}{5}$ részét, 2. napján a **maradék** $\\frac{1}{3}$ részét tették meg. A 3. napra 24 km maradt. Hány km volt a teljes túra?`,
    figure: <RemainderCascade parts1={5} used1={2} parts2={3} used2={1} label1="1. nap (2/5)" label2="maradék (3/5)" finalLabel="24 km" />,
    steps: [
      { text: `1. nap után maradt $1 - \\frac{2}{5} = \\frac{3}{5}$ rész.` },
      { text: `2. nap a maradék $\\frac{1}{3}$-át tették meg, így a maradék $\\frac{2}{3}$-a maradt a 3. napra: $\\frac{3}{5} \\cdot \\frac{2}{3} = \\frac{2}{5}$ rész.` },
      { text: `Ha az út $\\frac{2}{5}$ része 24 km, akkor 1 ötöd $= 12\\text{ km}$, a teljes túra pedig $5 \\cdot 12 = 60\\text{ km}$.` },
    ],
    answer: `60 km volt a teljes túra.`,
  },

  // ── Tipikus hibák és trükkök ───────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Összeadja az első törtet a „maradék törtrészével”',
    levels: FELSO,
    wrong: `„Elköltöttem $\\frac{1}{3}$-át, majd a maradék $\\frac{1}{2}$-ét → összesen $\\frac{1}{3} + \\frac{1}{2} = \\frac{5}{6}$.”`,
    why: `A $\\frac{1}{2}$ nem a teljes pénz fele, hanem csak a megmaradt $\\frac{2}{3}$ fele ($\\frac{1}{3}$)!`,
    right: `Mindig szorozz a maradékkal: $\\frac{2}{3} \\cdot \\frac{1}{2} = \\frac{1}{3}$, összesen $\\frac{2}{3}$ fogyott el.`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizd a végeredményt előrefelé!',
    body: `Ha visszafelé számoltad ki az egészet (pl. 4200 Ft), 10 másodperc alatt futtasd végig rajta a feladat szövegét elölről: ha a végén pontosan a megadott maradékot kapod, 100%, hogy hibátlan a megoldásod!`,
  },

  // ── Így jöhet a felvételin (exam-task, 3 db) ───────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Almaszedés három kosárban',
    points: 5,
    levels: NYOLCADIK,
    problem: `Egy ládából az almák $\\frac{1}{3}$ részét eladták délelőtt, majd délután a **maradék** $\\frac{3}{5}$ részét, és még 4 kg-ot. Este 12 kg alma maradt a ládában.
a) Hány kg alma volt a ládában a délutáni árusítás előtt?
b) Hány kg alma volt eredetileg a ládában?
c) Az eredeti mennyiség hányad részét adták el összesen?`,
    steps: [
      { text: `**a)** Délután a 4 kg előtt $12 + 4 = 16\\text{ kg}$ maradt, és ez a délelőtti maradék $1 - \\frac{3}{5} = \\frac{2}{5}$ része. Tehát délután elején $16 : \\frac{2}{5} = 40\\text{ kg}$ volt.` },
      { text: `**b)** Ez a 40 kg az eredeti mennyiség $1 - \\frac{1}{3} = \\frac{2}{3}$ része, tehát eredetileg $40 : \\frac{2}{3} = 60\\text{ kg}$ alma volt.` },
      { text: `**c)** Eladtak $60 - 12 = 48\\text{ kg}$-ot, ez $\\frac{48}{60} = \\frac{4}{5}$ rész.` },
    ],
    answer: `a) 40 kg; b) 60 kg; c) $\\frac{4}{5}$ részét.`,
    scoring: [`a) 2 pont.`, `b) 2 pont.`, `c) 1 pont: legegyszerűbb alak.`],
  },
  {
    type: 'exam-task',
    title: 'Kirándulás költségei',
    points: 4,
    levels: HATODIK,
    problem: `Dóri a megtakarított pénzének $\\frac{2}{5}$ részéből vonatjegyet vett, a **maradék** $\\frac{1}{3}$ részéből ebédelt. Így 2400 Ft-ja maradt.
a) A teljes pénze hányad része maradt meg?
b) Mennyi pénze volt eredetileg?
c) Mennyibe került a vonatjegy?`,
    steps: [
      { text: `**a)** Vonatjegy után $\\frac{3}{5}$ maradt; ebéd után ennek $\\frac{2}{3}$-a maradt: $\\frac{3}{5} \\cdot \\frac{2}{3} = \\frac{2}{5}$ rész.` },
      { text: `**b)** Ha $\\frac{2}{5}$ rész = 2400 Ft, akkor 1 ötöd = 1200 Ft, az egész $5 \\cdot 1200 = 6000\\text{ Ft}$.` },
      { text: `**c)** Vonatjegy: $\\frac{2}{5}$ rész = **2400 Ft**.` },
    ],
    answer: `a) $\\frac{2}{5}$; b) 6000 Ft; c) 2400 Ft.`,
    scoring: [`a) 1 pont.`, `b) 2 pont.`, `c) 1 pont.`],
  },
  {
    type: 'exam-task',
    title: 'Tornaterem és sportnap',
    points: 4,
    levels: NEGYEDIK,
    problem: `Egy 28 fős osztályban a gyerekek $\\frac{3}{4}$ része futóversenyre nevezett, a többiek távolugrásra.
a) Hány gyerek nevezett futóversenyre?
b) Hány gyerek nevezett távolugrásra?
c) A verseny háromnegyed óráig tartott. Hány perc ez?`,
    steps: [
      { text: `**a)** $28 : 4 = 7$ (1 negyed), $7 \\cdot 3 = 21$ gyerek futóversenyre.` },
      { text: `**b)** $28 - 21 = 7$ gyerek távolugrásra.` },
      { text: `**c)** Háromnegyed óra = **45 perc**.` },
    ],
    answer: `a) 21 gyerek; b) 7 gyerek; c) 45 perc.`,
    scoring: [`a) 2 pont.`, `b) 1 pont.`, `c) 1 pont.`],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik lépés nem világos, nézd át újra a hozzá tartozó elméleti részt.`,
  },
];
