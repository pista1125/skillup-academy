import type { ExamType, LessonBlock } from '../../../types';
import {
  EuclideanDiffFigure,
  GcdLcmExponentTable,
  LcmSquareBuildFigure,
  PrimeVennDiagram,
  SimultaneousTimeline,
  ThreeNumberExponentChart,
  TilingGridFigure,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const lnkoLkktExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályosok felvételijén az **LNKO** és az **LKKT** többnyire hétköznapi szöveges feladatokba (csomagolás, egyenlő szeletek, találkozó járatok) vagy **törtek egyszerűsítésébe, közös nevezőre hozásába** rejtve jelenik meg. Sok feladat már a prímtényezős felbontás vagy a különleges esetek (oszthatóság, relatív prímek) ismeretével pillanatok alatt megoldható.`,
    typicalTasks: [
      '48 szál piros és 72 szál fehér virágból legfeljebb hány egyforma csokor készíthető?',
      'Két busz reggel 7:00-kor egyszerre indul. Az egyik 12, a másik 18 percenként jár. Mikor indulnak újra egyszerre?',
      'Add meg a 36 és a 45 legnagyobb közös osztóját és legkisebb közös többszörösét!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a két szám LNKO-ján és LKKT-ján túl gyakoriak a **három számra** vonatkozó feladatok, a **szorzattétel** ($\\text{LNKO} \\cdot \\text{LKKT} = a \\cdot b$) alkalmazása ismeretlen szám keresésére, a **csempézéses / négyzetkirakásos** geometriai feladatok, valamint a **közös maradékot adó** számok megtalálása.`,
    typicalTasks: [
      'Két szám LNKO-ja 15, LKKT-ja 225, az egyik szám 45. Mekkora a másik szám?',
      'Melyik a legkisebb háromjegyű szám, amelyet 6-tal, 8-cal és 10-zel osztva is 3 a maradék?',
      'Egy 42 cm × 28 cm-es téglalapot legnagyobb egyforma négyzetekkel fedünk le. Hány négyzet kell?',
    ],
  },

  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Közös osztók és LNKO felsorolással',
    difficulty: 1,
    basedOn: 'Közös osztók és a legnagyobb közös osztó (LNKO)',
    problem: `a) Sorold fel a **18** és a **30** összes pozitív közös osztóját, és add meg $\\text{LNKO}(18; 30)$ értékét!
b) Hány pozitív közös osztója van a **28**-nak és a **42**-nek?`,
    steps: [
      {
        text: `**a)** Írjuk fel mindkét szám osztóit növekvő sorrendben:
- **18 osztói:** $1, 2, 3, 6, 9, 18$
- **30 osztói:** $1, 2, 3, 5, 6, 10, 15, 30$

A közös osztók: **$1, 2, 3, 6$** (figyeld meg: pontosan a $6$ osztói!). A legnagyobb közös osztó: $\\text{LNKO}(18; 30) = \\mathbf{6}$.`,
      },
      {
        text: `**b)** A $28$ osztói: $1, 2, 4, 7, 14, 28$. A $42$ osztói: $1, 2, 3, 6, 7, 14, 21, 42$.
Közös osztók: **$1, 2, 7, 14$** — vagyis összesen **4 darab** közös osztójuk van ($\\text{LNKO}(28; 42) = 14$).`,
      },
    ],
    answer: `a) közös osztók: 1, 2, 3, 6; LNKO = 6; b) 4 darab közös osztó (1, 2, 7, 14).`,
  },
  {
    type: 'example',
    title: 'Közös többszörösök és LKKT felsorolással',
    difficulty: 1,
    basedOn: 'Közös többszörösök és a legkisebb közös többszörös (LKKT)',
    problem: `a) Határozd meg $\\text{LKKT}(9; 12)$ értékét!
b) Sorold fel a **9** és a **12** összes **120-nál kisebb** pozitív közös többszörösét!`,
    steps: [
      {
        text: `**a)** Soroljuk fel a többszörösöket (elég a nagyobbik szám, a $12$ többszöröseinél ellenőrizni, osztható-e $9$-cel):
- $12$ (nem osztható $9$-cel)
- $24$ (nem osztható $9$-cel)
- **$36$** (osztható $9$-cel: $36 = 4 \\cdot 9$ ✓)

Tehát $\\text{LKKT}(9; 12) = \\mathbf{36}$.`,
      },
      {
        text: `**b)** Minden közös többszörös a $36$ többszöröse, ezért elég $36$-osával lépkedni $120$-ig:
$36, 72, 108$ (a következő a $144$, ami már nagyobb $120$-nál).`,
      },
    ],
    answer: `a) LKKT(9; 12) = 36; b) 36, 72, 108.`,
  },
  {
    type: 'example',
    title: 'Gyors fejszámolás: különleges esetek',
    difficulty: 1,
    basedOn: 'Különleges esetek és a szorzattétel',
    problem: `Határozd meg fejben az alábbi számpárok **LNKO**-ját és **LKKT**-ját!
a) $12$ és $48$
b) $9$ és $16$
c) $25$ és $26$`,
    steps: [
      {
        text: `**a)** A $12$ osztója a $48$-nak ($48 = 4 \\cdot 12$), ezért $\\text{LNKO}(12; 48) = \\mathbf{12}$ és $\\text{LKKT}(12; 48) = \\mathbf{48}$.`,
      },
      {
        text: `**b)** A $9 = 3^2$ és a $16 = 2^4$ számpárnak nincs közös prímtényezője, vagyis **relatív prímek**: $\\text{LNKO}(9; 16) = \\mathbf{1}$ és $\\text{LKKT}(9; 16) = 9 \\cdot 16 = \\mathbf{144}$.`,
      },
      {
        text: `**c)** Két **szomszédos** pozitív egész szám ($25$ és $26$) mindig relatív prím, mert különbségük $1$: $\\text{LNKO}(25; 26) = \\mathbf{1}$ és $\\text{LKKT}(25; 26) = 25 \\cdot 26 = \\mathbf{650}$.`,
      },
    ],
    answer: `a) LNKO = 12, LKKT = 48; b) LNKO = 1, LKKT = 144; c) LNKO = 1, LKKT = 650.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'LNKO és LKKT prímtényezős felbontással',
    difficulty: 2,
    basedOn: 'LNKO és LKKT prímtényezős felbontással',
    problem: `Add meg a **84** és a **90** legnagyobb közös osztóját és legkisebb közös többszörösét prímtényezős felbontással!`,
    steps: [
      {
        text: `Bontsuk fel mindkét számot prímtényezők szorzatára:
- $84 = 2 \\cdot 42 = 2 \\cdot 2 \\cdot 21 = 2^2 \\cdot 3^1 \\cdot 7^1$
- $90 = 2 \\cdot 45 = 2 \\cdot 3 \\cdot 15 = 2^1 \\cdot 3^2 \\cdot 5^1$`,
      },
      {
        text: `Helyezzük el a prímtényezőket Venn-diagramon: a közös részbe egy $2$-es és egy $3$-as kerül.`,
        figure: (
          <PrimeVennDiagram
            labelA="84 = 2²·3·7"
            labelB="90 = 2·3²·5"
            leftOnly={['2', '7']}
            common={['2', '3']}
            rightOnly={['3', '5']}
            gcdLabel="LNKO = 2 · 3 = 6"
            lcmLabel="LKKT = 2²·3²·5·7 = 1260"
          />
        ),
      },
      {
        text: `Kanonikus alakban (táblázattal is ellenőrizve):
- **LNKO** (csak a közös prímek a **kisebb** kitevővel): $2^1 \\cdot 3^1 = \\mathbf{6}$
- **LKKT** (minden prím a **nagyobb** kitevővel): $2^2 \\cdot 3^2 \\cdot 5^1 \\cdot 7^1 = 4 \\cdot 9 \\cdot 5 \\cdot 7 = \\mathbf{1260}$.`,
        figure: (
          <GcdLcmExponentTable
            primes={['2', '3', '5', '7']}
            rows={[
              { label: '84', powers: ['2²', '3¹', '—', '7¹'] },
              { label: '90', powers: ['2¹', '3²', '5¹', '—'] },
            ]}
            gcdPowers={['2¹', '3¹', '—', '—']}
            lcmPowers={['2²', '3²', '5¹', '7¹']}
            gcdValue="6"
            lcmValue="1260"
          />
        ),
      },
    ],
    answer: `LNKO(84; 90) = 6, LKKT(84; 90) = 1260.`,
  },
  {
    type: 'example',
    title: 'Csomagolás és egyszerre induló vonatok',
    difficulty: 2,
    basedOn: 'Szöveges feladatok: mikor LNKO és mikor LKKT?',
    problem: `a) **48** szelet csokoládét és **72** darab cukorkát szeretnénk a **legtöbb** egyforma mikuláscsomagba szétosztani úgy, hogy semmiből ne maradjon ki. Hány csomagot készíthetünk, és mi kerül egy csomagba?
b) A főpályaudvarról az egyik vonat **15 percenként**, a másik **20 percenként** indul. Ha reggel **6:30**-kor egyszerre indulnak, mikor indulnak legközelebb újra egyszerre?`,
    steps: [
      {
        text: `**a)** Egyenlő csomagokra **szétosztunk**, tehát a csomagok száma osztója $48$-nak és $72$-nek is — a legtöbb csomaghoz az **LNKO** kell:
$48 = 2^4 \\cdot 3$, $72 = 2^3 \\cdot 3^2 \\implies \\text{LNKO}(48; 72) = 2^3 \\cdot 3 = \\mathbf{24}$ csomag.

Egy csomagba jut: $48 : 24 = \\mathbf{2}$ csokoládé és $72 : 24 = \\mathbf{3}$ cukorka.`,
      },
      {
        text: `**b)** Egyszerre indulás = közös többszörös → a legelső újbóli találkozáshoz az **LKKT** kell:
$15 = 3 \\cdot 5$, $20 = 2^2 \\cdot 5 \\implies \\text{LKKT}(15; 20) = 2^2 \\cdot 3 \\cdot 5 = \\mathbf{60}$ perc (1 óra).`,
        figure: <SimultaneousTimeline stepA={15} stepB={20} meet={60} labelA="1. vonat" labelB="2. vonat" unit="perc" />,
      },
      {
        text: `6:30 + 60 perc = **7:30**.`,
      },
    ],
    answer: `a) 24 csomag (csomagonként 2 csokoládé és 3 cukorka); b) 7:30-kor.`,
  },
  {
    type: 'example',
    title: 'Törtek egyszerűsítése és közös nevezője',
    difficulty: 2,
    basedOn: 'Kapcsolat a törtekkel: egyszerűsítés és közös nevező',
    problem: `a) Egyszerűsítsd a $\\frac{54}{72}$ törtet egyetlen lépésben a legegyszerűbb alakra!
b) Számítsd ki a legkisebb közös nevező segítségével: $\\frac{7}{24} + \\frac{5}{36}$!`,
    steps: [
      {
        text: `**a)** Keressük a számláló és a nevező legnagyobb közös osztóját:
$54 = 2 \\cdot 3^3$, $72 = 2^3 \\cdot 3^2 \\implies \\text{LNKO}(54; 72) = 2 \\cdot 3^2 = 18$.
Osszuk el a számlálót és a nevezőt $18$-cal:
$$
\\frac{54}{72} = \\frac{54 : 18}{72 : 18} = \\frac{3}{4}
$$`,
      },
      {
        text: `**b)** A legkisebb közös nevező a $24$ és a $36$ LKKT-ja:
$24 = 2^3 \\cdot 3$, $36 = 2^2 \\cdot 3^2 \\implies \\text{LKKT}(24; 36) = 2^3 \\cdot 3^2 = \\mathbf{72}$.

Bővítsünk $72$-re ($72 : 24 = 3$, illetve $72 : 36 = 2$):
$$
\\frac{7}{24} + \\frac{5}{36} = \\frac{21}{72} + \\frac{10}{72} = \\frac{31}{72}
$$
Mivel $31$ prímszám és nem osztja a $72$-t, a tört már nem egyszerűsíthető.`,
      },
    ],
    answer: `a) 3/4; b) 31/72.`,
  },
  {
    type: 'example',
    title: 'Három szám és a szorzattétel',
    difficulty: 2,
    basedOn: 'Különleges esetek és a szorzattétel',
    levels: NYOLCADIK,
    problem: `a) Határozd meg a **36**, a **48** és a **60** számok LNKO-ját és LKKT-ját!
b) Két pozitív egész szám legnagyobb közös osztója **14**, legkisebb közös többszöröse **420**. Ha az egyik szám **70**, mekkora a másik szám?`,
    steps: [
      {
        text: `**a)** Prímtényezős felbontás:
- $36 = 2^2 \\cdot 3^2$
- $48 = 2^4 \\cdot 3^1$
- $60 = 2^2 \\cdot 3^1 \\cdot 5^1$

- **LNKO** (mindháromban szereplő prímek a legkisebb kitevővel): $2^2 \\cdot 3^1 = \\mathbf{12}$.
- **LKKT** (minden előforduló prím a legnagyobb kitevővel): $2^4 \\cdot 3^2 \\cdot 5^1 = 16 \\cdot 9 \\cdot 5 = \\mathbf{720}$.`,
      },
      {
        text: `**b)** Alkalmazzuk a két számra érvényes szorzattételt:
$$
a \\cdot b = \\text{LNKO}(a; b) \\cdot \\text{LKKT}(a; b)
$$
Behelyettesítve: $70 \\cdot b = 14 \\cdot 420 \\implies b = \\frac{14 \\cdot 420}{70} = 14 \\cdot 6 = \\mathbf{84}$.

*Ellenőrzés:* $70 = 2 \\cdot 5 \\cdot 7$ és $84 = 2^2 \\cdot 3 \\cdot 7 \\implies \\text{LNKO} = 2 \\cdot 7 = 14$ ✓ és $\\text{LKKT} = 4 \\cdot 3 \\cdot 5 \\cdot 7 = 420$ ✓.`,
      },
    ],
    answer: `a) LNKO = 12, LKKT = 720; b) a másik szám 84.`,
  },
  {
    type: 'example',
    title: 'Csempézés vs. találkozás: LNKO vagy LKKT a szöveges feladatban?',
    difficulty: 2,
    basedOn: 'Szöveges feladatok: mikor LNKO és mikor LKKT?',
    levels: HATODIK,
    problem: `a) **15 cm × 10 cm**-es téglalap alakú kártyákból forgatás nélkül szeretnénk a **legkisebb** tömör négyzetet kirakni. Mekkora lesz a négyzet oldala, és hány kártya kell hozzá?
b) Egy **60 cm × 45 cm**-es plakátot a **legnagyobb** egyforma négyzetekre vágunk fel maradék nélkül. Mekkora egy négyzet oldala, és hány négyzetet kapunk?
c) Két jelzőlámpa **12:00**-kor egyszerre villan fel. Az egyik **8 másodpercenként**, a másik **12 másodpercenként** villan. Hány másodperc múlva villannak újra egyszerre?`,
    steps: [
      {
        text: `**a)** Kis téglalapokból nagy négyzetet **építünk**, ezért a négyzet oldala többszöröse a $15$-nek és a $10$-nek is → **LKKT**:
$15 = 3 \\cdot 5$, $10 = 2 \\cdot 5 \\implies \\text{LKKT}(15; 10) = 2 \\cdot 3 \\cdot 5 = \\mathbf{30}\\text{ cm}$.
Széltében $30 : 15 = 2$, magasságban $30 : 10 = 3$ kártya fér el, tehát $2 \\cdot 3 = \\mathbf{6}$ kártya kell.`,
        figure: <LcmSquareBuildFigure tileW={15} tileH={10} unit="cm" />,
      },
      {
        text: `**b)** Itt nagy téglalapot **darabolunk** egyforma négyzetekre, így a négyzet oldala osztója a $60$-nak és a $45$-nek → **LNKO**:
$60 = 2^2 \\cdot 3 \\cdot 5$, $45 = 3^2 \\cdot 5 \\implies \\text{LNKO}(60; 45) = 3 \\cdot 5 = \\mathbf{15}\\text{ cm}$.
Összesen $(60 : 15) \\cdot (45 : 15) = 4 \\cdot 3 = \\mathbf{12}$ négyzetet kapunk.`,
      },
      {
        text: `**c)** Egyszerre történő ismétlődés → **LKKT**: $\\text{LKKT}(8; 12) = \\mathbf{24}$ másodperc múlva villannak újra egyszerre.`,
        figure: <SimultaneousTimeline stepA={8} stepB={12} meet={24} labelA="1. lámpa" labelB="2. lámpa" unit="mp" />,
      },
    ],
    answer: `a) 30 cm-es négyzet, 6 kártya; b) 15 cm-es négyzetek, 12 darab; c) 24 másodperc múlva.`,
  },
  {
    type: 'example',
    title: 'Három szám LNKO-ja, LKKT-ja és a szorzattétel csapdája',
    difficulty: 2,
    basedOn: 'Három szám LNKO-ja és LKKT-ja (a szorzattétel csapdája!)',
    levels: NYOLCADIK,
    problem: `Adott a **18**, a **24** és a **30** szám.
a) Határozd meg a három szám prímtényezős felbontásával az $\\text{LNKO}(18; 24; 30)$ és az $\\text{LKKT}(18; 24; 30)$ értékét!
b) Ellenőrizd számlálással, hogy teljesül-e az $\\text{LNKO} \\cdot \\text{LKKT} = 18 \\cdot 24 \\cdot 30$ egyenlőség! Ha nem, miért tér el a két szorzat?`,
    steps: [
      {
        text: `**a)** Írjuk fel mindhárom számot kanonikus alakban:
- $18 = 2^1 \\cdot 3^2$
- $24 = 2^3 \\cdot 3^1$
- $30 = 2^1 \\cdot 3^1 \\cdot 5^1$

- **LNKO** (csak a mindháromban meglévő prímek, legkisebb kitevővel; az $5$-ös hiányzik a $18$-ból és a $24$-ből): $2^1 \\cdot 3^1 = \\mathbf{6}$.
- **LKKT** (minden előforduló prím, legnagyobb kitevővel): $2^3 \\cdot 3^2 \\cdot 5^1 = 8 \\cdot 9 \\cdot 5 = \\mathbf{360}$.`,
        figure: (
          <ThreeNumberExponentChart
            primes={['2', '3', '5']}
            rows={[
              { label: 'A = 18', powers: ['2¹', '3²', '—'] },
              { label: 'B = 24', powers: ['2³', '3¹', '—'] },
              { label: 'C = 30', powers: ['2¹', '3¹', '5¹'] },
            ]}
            gcdPowers={['2¹', '3¹', '—']}
            lcmPowers={['2³', '3²', '5¹']}
            gcdValue="6"
            lcmValue="360"
            middleLostNote="Kimaradó középső tényezők: 2¹ · 3¹ = 6 (nincs minden tényező a szorzatban)"
            productText="6 · 360 = 2160 ≠ 18 · 24 · 30 = 12 960"
          />
        ),
      },
      {
        text: `**b)** Számoljuk ki a két szorzatot:
- $\\text{LNKO} \\cdot \\text{LKKT} = 6 \\cdot 360 = \\mathbf{2160}$
- $18 \\cdot 24 \\cdot 30 = \\mathbf{12\\,960}$

A két érték **nem egyenlő** ($12\\,960 : 2160 = 6$)! Azért, mert a szorzattétel csak **két** számra igaz: három számnál a középső kitevők ($2$-esből egy $2^1$, $3$-asból egy $3^1$, szorzatuk $2 \\cdot 3 = 6$) kimaradnak az LNKO és az LKKT szorzatából.`,
      },
    ],
    answer: `a) LNKO = 6, LKKT = 360; b) nem teljesül (2160 ≠ 12 960), mert a szorzattétel csak két számra igaz.`,
  },

  // ── Nehezebb feladatok ─────────────────────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Kartonlap feldarabolása és kétjegyű közös többszörösök',
    difficulty: 3,
    basedOn: 'Szöveges feladatok: mikor LNKO és mikor LKKT?',
    levels: HATODIK,
    problem: `a) Egy **42 cm × 28 cm**-es téglalap alakú kartonlapot a **lehető legnagyobb**, egyforma négyzetekre vágunk fel úgy, hogy ne maradjon hulladék. Mekkora lesz egy négyzet oldala, és hány négyzetet kapunk?
b) Hány olyan **kétjegyű** pozitív egész szám van, amely osztható **6-tal és 9-cel is**?`,
    steps: [
      {
        text: `**a)** A négyzet oldalhossza osztója kell legyen a $42$-nek és a $28$-nak is, és minél nagyobbat keresünk → **LNKO**:
$42 = 2 \\cdot 3 \\cdot 7$, $28 = 2^2 \\cdot 7 \\implies \\text{LNKO}(42; 28) = 2 \\cdot 7 = \\mathbf{14}\\text{ cm}$.`,
        figure: <TilingGridFigure cols={3} rows={2} tileSize={14} unit="cm" />,
      },
      {
        text: `Hosszában $42 : 14 = 3$ négyzet, széltében $28 : 14 = 2$ négyzet fér el, vagyis összesen $3 \\cdot 2 = \\mathbf{6}$ négyzetet kapunk.`,
      },
      {
        text: `**b)** Aki $6$-tal és $9$-cel is osztható, az többszöröse az $\\text{LKKT}(6; 9) = 18$-nak.
Soroljuk fel a $18$ kétjegyű többszöröseit: $18, 36, 54, 72, 90$ (a következő $108$, az már háromjegyű). Összesen **5 darab** ilyen szám van.`,
      },
    ],
    answer: `a) 14 cm-es oldalak, 6 darab négyzet; b) 5 darab (18, 36, 54, 72, 90).`,
  },
  {
    type: 'example',
    title: 'Maradékos LKKT-feladat és legkisebb négyzet téglalapokból',
    difficulty: 3,
    basedOn: 'Szöveges feladatok: mikor LNKO és mikor LKKT?',
    levels: NYOLCADIK,
    problem: `a) Melyik a legkisebb **háromjegyű** pozitív egész szám, amelyet **6-tal, 8-cal és 10-zel** elosztva is **3** maradékot kapunk?
b) **12 cm × 18 cm**-es téglalap alakú lapokból forgatás nélkül szeretnénk egy tömör **négyzetet** kirakni. Mekkora a legkisebb ilyen négyzet oldalhossza, és hány téglalap kell hozzá?`,
    steps: [
      {
        text: `**a)** Ha a keresett $N$ számból levonunk $3$-at, akkor $N - 3$ maradék nélkül osztható $6$-tal, $8$-cal és $10$-zel is!
Számítsuk ki az LKKT-t:
$6 = 2 \\cdot 3$, $8 = 2^3$, $10 = 2 \\cdot 5 \\implies \\text{LKKT}(6; 8; 10) = 2^3 \\cdot 3 \\cdot 5 = 120$.

Tehát $N - 3$ a $120$ többszöröse ($0, 120, 240, \\dots$), így $N$ lehetséges értékei $3, 123, 243, \\dots$. A legkisebb háromjegyű ezek közül a **123**.
*(Ellenőrzés: $123 : 6 = 20$ maradék $3$; $123 : 8 = 15$ maradék $3$; $123 : 10 = 12$ maradék $3$. ✓)*`,
      },
      {
        text: `**b)** A négyzet oldala egyszerre többszöröse a $12$-nek és a $18$-nak is, ezért a legkisebb oldalhossz:
$\\text{LKKT}(12; 18) = \\mathbf{36}\\text{ cm}$.

Vízszintesen $36 : 12 = 3$ téglalap, függőlegesen $36 : 18 = 2$ téglalap fér el, így összesen $3 \\cdot 2 = \\mathbf{6}$ téglalap szükséges.`,
      },
    ],
    answer: `a) 123; b) 36 cm-es négyzet, 6 darab téglalapból.`,
  },
  {
    type: 'example',
    title: 'Ismeretlen számpár keresése az LNKO és az összeg alapján',
    difficulty: 3,
    basedOn: 'Különleges esetek és a szorzattétel',
    levels: NYOLCADIK,
    problem: `Két pozitív egész szám legnagyobb közös osztója **12**, az összegük pedig **84**. Melyik lehet ez a két szám? Add meg az összes lehetséges számpárt!`,
    steps: [
      {
        text: `Mivel mindkét szám osztható $12$-vel, felírhatjuk őket $a = 12x$ és $b = 12y$ alakban, ahol $x$ és $y$ pozitív egész számok, és **relatív prímek**: $\\text{LNKO}(x; y) = 1$ (különben az LNKO nagyobb lenne $12$-nél!).`,
      },
      {
        text: `Helyettesítsük be az összegbe:
$$
12x + 12y = 84 \\implies 12(x + y) = 84 \\implies x + y = 7
$$`,
      },
      {
        text: `Keressük meg a $7$ összes olyan felbontását két pozitív egészre ($x \\le y$), ahol $\\text{LNKO}(x; y) = 1$:
- $x = 1, y = 6$: $\\text{LNKO}(1; 6) = 1$ ✓ → $12 \\cdot 1 = \\mathbf{12}$ és $12 \\cdot 6 = \\mathbf{72}$
- $x = 2, y = 5$: $\\text{LNKO}(2; 5) = 1$ ✓ → $12 \\cdot 2 = \\mathbf{24}$ és $12 \\cdot 5 = \\mathbf{60}$
- $x = 3, y = 4$: $\\text{LNKO}(3; 4) = 1$ ✓ → $12 \\cdot 3 = \\mathbf{36}$ és $12 \\cdot 4 = \\mathbf{48}$

Mindhárom párnál az LNKO pontosan $12$, az összeg pedig $84$.`,
      },
    ],
    answer: `Három megoldás van: (12; 72), (24; 60) és (36; 48).`,
  },
  {
    type: 'example',
    title: 'Visszafelé: adott LNKO-ból és LKKT-ból a két szám',
    difficulty: 3,
    basedOn: 'Venn-diagramos és halmazos szemléltetés',
    levels: NYOLCADIK,
    problem: `Két pozitív egész szám legnagyobb közös osztója **12**, legkisebb közös többszöröse pedig **180**. Melyik lehet ez a két szám? Add meg az összes lehetséges $(a; b)$ számpárt ($a \\le b$)!`,
    steps: [
      {
        text: `Használjuk a Venn-diagramos felírást! A metszet szorzata az LNKO ($d = 12$), ezért:
$$
a = 12x, \\quad b = 12y
$$
ahol $x$ és $y$ a bal és a jobb külső tartomány szorzata, így **relatív prímek**: $\\text{LNKO}(x; y) = 1$.`,
      },
      {
        text: `Az LKKT a három tartomány szorzata, vagyis $12 \\cdot x \\cdot y = 180$. Osszuk el mindkét oldalt $12$-vel:
$$
x \\cdot y = 180 : 12 = 15
$$`,
      },
      {
        text: `Keressük a $15$ összes olyan szorzattá bontását ($x \\le y$), ahol $\\text{LNKO}(x; y) = 1$:
- $x = 1, y = 15$ ($\\text{LNKO}(1; 15) = 1$ ✓) → $a = 12 \\cdot 1 = \\mathbf{12}$, $b = 12 \\cdot 15 = \\mathbf{180}$
- $x = 3, y = 5$ ($\\text{LNKO}(3; 5) = 1$ ✓) → $a = 12 \\cdot 3 = \\mathbf{36}$, $b = 12 \\cdot 5 = \\mathbf{60}$.`,
        figure: (
          <PrimeVennDiagram
            labelA="a = 36"
            labelB="b = 60"
            leftOnly={['3']}
            common={['2', '2', '3']}
            rightOnly={['5']}
            gcdLabel="LNKO = 12"
            lcmLabel="LKKT = 180"
          />
        ),
      },
    ],
    answer: `Két számpár felel meg: (12; 180) és (36; 60).`,
  },
  {
    type: 'example',
    title: 'Különbség osztója (euklideszi gyorsítás) nagy számoknál',
    difficulty: 3,
    basedOn: 'Relatív prímek és a különbség osztója (euklideszi gyorsítás)',
    problem: `Számítsd ki prímtényezős felbontás nélkül, a különbség osztójának szabályával!
a) $\\text{LNKO}(2022; 2028)$
b) $\\text{LNKO}(415; 430)$ — és döntsd el, egyszerűsíthető-e a $\\frac{415}{430}$ tört!
c) Bizonyítsd be, hogy $\\text{LNKO}(2025; 2026) = 1$!`,
    steps: [
      {
        text: `**a)** Minden közös osztó osztója a két szám különbségének is: $2028 - 2022 = 6$.
Tehát $\\text{LNKO}(2022; 2028) = \\text{LNKO}(2022; 6)$.
Mivel $2022$ páros ($2$-vel osztható) és számjegyeinek összege $2 + 0 + 2 + 2 = 6$ ($3$-mal osztható), ezért $2022$ osztható $6$-tal ($2022 = 6 \\cdot 337$). Így $\\text{LNKO}(2022; 2028) = \\mathbf{6}$.`,
      },
      {
        text: `**b)** A különbség: $430 - 415 = 15$, így $\\text{LNKO}(415; 430) = \\text{LNKO}(415; 15)$.
A $15$ osztói: $1, 3, 5, 15$. Nézzük, melyik osztja a $415$-öt:
- $5$-re végződik → osztható **$5$-tel** ✓;
- számjegyösszege $4 + 1 + 5 = 10$ → nem osztható $3$-mal, tehát $15$-tel sem.
Ezért $\\text{LNKO}(415; 430) = \\mathbf{5}$, tehát a $\\frac{415}{430}$ tört **egyszerűsíthető** $5$-tel: $\\frac{415 : 5}{430 : 5} = \\frac{83}{86}$.`,
        figure: <EuclideanDiffFigure a={430} b={415} unitSize={5} />,
      },
      {
        text: `**c)** A két szám különbsége $2026 - 2025 = 1$. Mivel minden közös osztójuknak osztania kell az $1$-et is, az egyetlen pozitív közös osztójuk az **$1$**, vagyis $\\text{LNKO}(2025; 2026) = \\mathbf{1}$.`,
      },
    ],
    answer: `a) 6; b) LNKO = 5, egyszerűsíthető (83/86); c) különbségük 1, ezért LNKO = 1.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Téglalapokból négyzet vs. téglalap felosztása négyzetekre',
    wrong: `„Egy 24 cm × 18 cm-es téglalapot csempézünk — LKKT(24; 18) = 72 cm-es csempékkel!”`,
    why: `Egy $72\\text{ cm}$-es csempe nagyobb, mint maga a szoba ($24\\text{ cm} \\times 18\\text{ cm}$)! Ha **feldarabolsz / lefeded** a téglalapot, a csempe **osztója** az oldalaknak (**LNKO**); ha kis téglalapokból **építesz nagy négyzetet**, akkor a négyzet oldala **többszöröse** az oldalaknak (**LKKT**).`,
    right: `Szétosztás / lefedés = **LNKO** ($6\\text{ cm}$); összeépítés nagyobb négyzetté = **LKKT** ($72\\text{ cm}$).`,
  },
  {
    type: 'mistake',
    title: 'Három szám LNKO-jánál figyelmen kívül hagyja, hogy az egyikből hiányzik egy prím',
    wrong: `„$A = 2^2 \\cdot 3$, $B = 2 \\cdot 3^2$, $C = 3 \\cdot 5$, tehát $\\text{LNKO}(A; B; C) = 2 \\cdot 3 = 6$.”`,
    why: `A $2$-es nincs benne a $C = 15$ számban ($6$ nem osztja a $15$-öt!). Az LNKO-ba csak olyan prímtényező kerülhet, amely **mindegyik** számban előfordul.`,
    right: `Mindháromban csak a $3$ van jelen, ezért $\\text{LNKO}(12; 18; 15) = \\mathbf{3}$.`,
  },
  {
    type: 'mistake',
    title: 'Összetett számokra azt hiszi, nem lehetnek relatív prímek',
    wrong: `„A 15 és a 16 nem relatív prím, mert egyik sem prímszám.”`,
    why: `A „relatív prím” jelentése nem az, hogy a számok prímszámok, hanem hogy **egymáshoz képest** nincs $1$-nél nagyobb közös osztójuk ($15 = 3 \\cdot 5$ és $16 = 2^4$).`,
    right: `$\\text{LNKO}(15; 16) = 1$, tehát a $15$ és a $16$ **relatív prímek**, és $\\text{LKKT}(15; 16) = 15 \\cdot 16 = 240$.`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Visszafejtésnél elfelejti a relatív prímségi feltételt',
    wrong: `„Ha $\\text{LNKO}(a; b) = 10$ és $\\text{LKKT}(a; b) = 120$, akkor $x \\cdot y = 12$, így a $(20; 60)$ pár is jó, mert $x = 2, y = 6$.”`,
    why: `Ha $x = 2$ és $y = 6$, akkor a két szám $a = 20$ és $b = 60$, amelyeknek a legnagyobb közös osztója **$20$**, nem $10$! A közös $2$-es tényező még a metszetbe tartozott volna.`,
    right: `Csak a **relatív prím** $(x; y)$ párok jók ($\\text{LNKO}(x; y) = 1$): itt $(1; 12) \\to (10; 120)$ és $(3; 4) \\to (30; 40)$.`,
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés két számnál',
    body: `Ha kiszámoltad két szám **LNKO**-ját és **LKKT**-ját, mindig két másodperc alatt ellenőrizheted az eredményt:
1. Az LNKO $\\le$ kisebb szám, és osztja mindkettőt?
2. Az LKKT $\\ge$ nagyobb szám, és osztható mindkettővel?
3. Két számnál: $\\text{LNKO} \\cdot \\text{LKKT} = a \\cdot b$ teljesül? (Ha nem, biztosan elszámoltál egy kitevőt!)`,
  },
  {
    type: 'tip',
    title: 'Közeli nagy számoknál válassz különbség-trükköt!',
    body: `Ha két nagy szám csak néhány egységgel tér el egymástól (pl. $2022$ és $2028$, vagy $415$ és $430$), ne kezdj prímtényezős létrába: előbb vond ki a kisebbet a nagyobból, mert az LNKO-juk megegyezik a különbséggel vett LNKO-val!`,
  },

  // ── Így jöhet a felvételin ─────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Csokor-kötés, prímtényezők és törtek',
    points: 5,
    levels: HATODIK,
    problem: `a) Határozd meg a **36** és a **45** számok legnagyobb közös osztóját és legkisebb közös többszörösét!
b) Egy virágüzletben **54 szál rózsa** és **72 szál tulipán** van. Legfeljebb hány egyforma csokor készíthető belőlük úgy, hogy minden virág elfogyjon, és minden csokorba ugyanannyi rózsa és ugyanannyi tulipán kerüljön? Hány rózsa és hány tulipán lesz egy csokorban?
c) Add össze a két törtet a legkisebb közös nevező segítségével: $\\frac{5}{12} + \\frac{7}{15}$!`,
    steps: [
      {
        text: `**a)** $36 = 2^2 \\cdot 3^2$, $45 = 3^2 \\cdot 5$.
- $\\text{LNKO}(36; 45) = 3^2 = \\mathbf{9}$
- $\\text{LKKT}(36; 45) = 2^2 \\cdot 3^2 \\cdot 5 = 4 \\cdot 9 \\cdot 5 = \\mathbf{180}$.`,
      },
      {
        text: `**b)** A legtöbb egyforma csokor száma $\\text{LNKO}(54; 72)$:
$54 = 2 \\cdot 3^3$, $72 = 2^3 \\cdot 3^2 \\implies \\text{LNKO}(54; 72) = 2 \\cdot 3^2 = \\mathbf{18}$ csokor.
Egy csokorban $54 : 18 = \\mathbf{3}$ rózsa és $72 : 18 = \\mathbf{4}$ tulipán van.`,
      },
      {
        text: `**c)** $\\text{LKKT}(12; 15) = 60$.
$$
\\frac{5}{12} + \\frac{7}{15} = \\frac{25}{60} + \\frac{28}{60} = \\frac{53}{60}
$$`,
      },
    ],
    answer: `a) LNKO = 9, LKKT = 180; b) 18 csokor, egyenként 3 rózsa és 4 tulipán; c) 53/60.`,
    scoring: [
      `a) 2 pont: 1 pont a helyes LNKO-ért (9), 1 pont a helyes LKKT-ért (180).`,
      `b) 2 pont: 1 pont a csokrok számáért (18), 1 pont a csokronkénti virágszámokért (3 rózsa, 4 tulipán).`,
      `c) 1 pont: a közös nevezőre hozás és a pontos összeg ($53/60$) megadásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Három szám, szorzattétel és maradékos LKKT',
    points: 6,
    levels: NYOLCADIK,
    problem: `a) Határozd meg a **48**, a **72** és a **90** számok legnagyobb közös osztóját és legkisebb közös többszörösét!
b) Két pozitív egész szám legnagyobb közös osztója **15**, legkisebb közös többszöröse **225**. Ha az egyik szám **45**, mekkora a másik szám?
c) Melyik az a legkisebb **100-nál nagyobb** egész szám, amelyet **8-cal** és **12-vel** elosztva is **5** maradékot kapunk?`,
    steps: [
      {
        text: `**a)** Kanonikus alakok:
- $48 = 2^4 \\cdot 3$
- $72 = 2^3 \\cdot 3^2$
- $90 = 2 \\cdot 3^2 \\cdot 5$

- $\\text{LNKO}(48; 72; 90) = 2^1 \\cdot 3^1 = \\mathbf{6}$
- $\\text{LKKT}(48; 72; 90) = 2^4 \\cdot 3^2 \\cdot 5 = 16 \\cdot 9 \\cdot 5 = \\mathbf{720}$.`,
      },
      {
        text: `**b)** A szorzattétel alapján:
$$
45 \\cdot b = 15 \\cdot 225 \\implies b = \\frac{15 \\cdot 225}{45} = \\frac{225}{3} = \\mathbf{75}
$$
*(Ellenőrzés: $45 = 3^2 \\cdot 5$, $75 = 3 \\cdot 5^2 \\implies \\text{LNKO} = 15$, $\\text{LKKT} = 225$. ✓)*`,
      },
      {
        text: `**c)** $N - 5$ osztható $8$-cal és $12$-vel is, ezért többszöröse $\\text{LKKT}(8; 12) = 24$-nek.
A lehetséges számok: $24k + 5$, vagyis $5, 29, 53, 77, \\mathbf{101}, 125, \\dots$
A legkisebb $100$-nál nagyobb ilyen szám a **101**. *(Ellenőrzés: $101 = 12 \\cdot 8 + 5 = 8 \\cdot 12 + 5$. ✓)*`,
      },
    ],
    answer: `a) LNKO = 6, LKKT = 720; b) 75; c) 101.`,
    scoring: [
      `a) 2 pont: 1 pont a helyes LNKO-ért (6), 1 pont a helyes LKKT-ért (720).`,
      `b) 2 pont: 1 pont a szorzattétel felírásáért, 1 pont a helyes végeredményért (75).`,
      `c) 2 pont: 1 pont az LKKT(8; 12) = 24 és a 24k + 5 alak felismeréséért, 1 pont a 101-es végeredményért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépésben bizonytalan vagy, nézd át újra az elméleti összefoglalót és az ábrákat.',
  },
];
