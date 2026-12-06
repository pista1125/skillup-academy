import type { ExamType, LessonBlock } from '../../../types';
import {
  CommonRemainderDiagram,
  DivisionWithRemainderBar,
  DivisorPairsArc,
  MultipleJumpLine,
  RectangleFactorModels,
  RemainderCycleWheel,
  SquareDivisorTable,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

export const osztoTobbszorosExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az osztó és a többszörös önállóan és szöveges feladatokba ágyazva is előfordul: gyakori az **osztók számának paritása** (négyzetszámok), a **többszörösök megszámolása** egy adott intervallumban, a **ciklikus ismétlődés** (hét napjai, sorozat $n$-edik eleme), valamint az **együttes maradékos feltételek** megoldása.`,
    typicalTasks: [
      'Hány olyan kétjegyű szám van, amelynek páratlan számú (vagy pontosan 3) pozitív osztója van?',
      'Hány darab 6-tal osztható egész szám van 100 és 400 között?',
      'Ha ma csütörtök van, milyen nap lesz 123 nap múlva? Melyik a legkisebb szám, amely 4-gyel osztva 1, 5-tel osztva 2 maradékot ad?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin rendszeresen kérik egy szám **összes osztójának** hiánytalan felsorolását, a **közös osztók és közös többszörösök** megkeresését, egy adott tartományba eső többszörösök kiválasztását, valamint a **maradékos osztásra** épülő logikai és szöveges feladatokat.`,
    typicalTasks: [
      'Sorold fel a 36 összes pozitív osztóját növekvő sorrendben!',
      'Melyek a 24 és a 36 közös osztói? Melyek a 6 és a 8 közös többszörösei 80-ig?',
      'Egy számot 9-cel osztva a hányados 7, a maradék a lehető legnagyobb. Melyik ez a szám?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin biztosan kell tudni, mi a különbség az **osztó** és a **többszörös** között, hogyan írjuk fel egy szám **összes osztóját** és **első többszöröseit**, valamint hogyan ellenőrizzük és fordítjuk vissza a **maradékos osztást** (szöveges feladatokban is).`,
    typicalTasks: [
      'Írd fel a 24 összes osztóját, majd a 7 első öt többszörösét!',
      'Melyik a legnagyobb szám, amelyet 6-tal elosztva 8 a hányados?',
      '45 diófát 7 sorba ültetünk egyenletesen. Hány fa kerül egy sorba, és hány marad ki?',
    ],
  },

  // ── 1. Alapfeladatok ────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Osztók, többszörösök és téglalapok',
    difficulty: 1,
    basedOn: 'Mi az osztó és mi a többszörös?',
    levels: NEGYEDIK,
    problem: `a) Döntsd el, melyik állítás igaz és melyik hamis!
1. A 6 osztója a 42-nek.
2. A 8 többszöröse a 32-nek.
3. Az 1 minden számnak osztója.
b) 18 egyforma négyzetlapból hányféle különböző téglalapot tudsz kirakni? Írd fel belőlük a 18 összes osztóját!`,
    steps: [
      {
        text: `**a)**
1. **Igaz**, mert $42 : 6 = 7$ (maradék 0).
2. **Hamis**, mert a 8 kisebb a 32-nél: a 8 **osztója** a 32-nek, a 32 a többszöröse a 8-nak!
3. **Igaz**, mert minden szám elosztható 1-gyel ($n : 1 = n$).`,
      },
      {
        text: `**b)** Keressük a 18 szorzatfelbontásait: $1 \\cdot 18$, $2 \\cdot 9$, $3 \\cdot 6$. Tehát **3 különböző téglalap** rakható ki, és ezek oldalhosszai adják a 18 összes osztóját: **1, 2, 3, 6, 9, 18**.`,
        figure: (
          <RectangleFactorModels
            total={18}
            rects={[
              { rows: 1, cols: 18 },
              { rows: 2, cols: 9 },
              { rows: 3, cols: 6 },
            ]}
          />
        ),
      },
    ],
    answer: `a) 1. igaz, 2. hamis, 3. igaz; b) 3 téglalap; osztók: 1, 2, 3, 6, 9, 18.`,
  },
  {
    type: 'example',
    title: 'Összes osztó megkeresése osztópárokkal',
    difficulty: 1,
    basedOn: 'Egy szám összes osztója: az osztópárok módszere',
    problem: `Írd fel növekvő sorrendben az alábbi számok **összes** pozitív osztóját az osztópárok módszerével!
a) 28
b) 25`,
    steps: [
      {
        text: `**a) A 28 osztópárjai:**
- $1 \\cdot 28 = 28$ → 1 és 28
- $2 \\cdot 14 = 28$ → 2 és 14
- 3 nem osztja a 28-at
- $4 \\cdot 7 = 28$ → 4 és 7
- 5 és 6 nem osztja; a 7 már megvan, megállunk.

Tehát a 28 osztói: **1, 2, 4, 7, 14, 28** (6 darab).`,
        figure: <DivisorPairsArc numberLabel="28" divisors={[1, 2, 4, 7, 14, 28]} />,
      },
      {
        text: `**b) A 25 osztópárjai:**
- $1 \\cdot 25 = 25$ → 1 és 25
- 2, 3, 4 nem osztja a 25-öt
- $5 \\cdot 5 = 25$ → az **5** önmagával áll párban, ezért csak egyszer írjuk le!

Tehát a 25 osztói: **1, 5, 25** (3 darab).`,
      },
    ],
    answer: `a) 1, 2, 4, 7, 14, 28; b) 1, 5, 25.`,
  },
  {
    type: 'example',
    title: 'Maradékos osztás és ellenőrzése',
    difficulty: 1,
    basedOn: 'Maradékos osztás és ellenőrzése',
    problem: `a) Végezd el a $59 : 8$ maradékos osztást, majd ellenőrizd szorzással!
b) Egy számot **9-cel** elosztva a hányados **6**, a maradék **7**. Melyik ez a szám?`,
    steps: [
      {
        text: `**a)** A 8-as szorzótáblában a 59 alatt lévő legnagyobb többszörös a $7 \\cdot 8 = 56$. A maradék $59 - 56 = 3$.
Ellenőrzés: $7 \\cdot 8 + 3 = 56 + 3 = 59$, és $3 < 8$. ✓`,
        figure: (
          <DivisionWithRemainderBar
            dividend={59}
            divisor={8}
            quotient={7}
            remainder={3}
            caption="7 · 8 + 3 = 59 (maradék < osztó)"
          />
        ),
      },
      {
        text: `**b)** Visszafejtjük az osztandót: $D = q \\cdot d + r = 6 \\cdot 9 + 7 = 54 + 7 = \\mathbf{61}$. (Ellenőrzés: $7 < 9$ ✓.)`,
      },
    ],
    answer: `a) 7, maradék 3; b) 61.`,
  },
  {
    type: 'example',
    title: 'Közös osztók és közös többszörösök felsorolással',
    difficulty: 1,
    basedOn: 'Közös osztók és közös többszörösök',
    levels: FELSO,
    problem: `a) Sorold fel a **18** és a **30** összes pozitív közös osztóját! Melyik a legnagyobb?
b) Sorold fel a **6** és a **8** első három pozitív közös többszörösét!`,
    steps: [
      {
        text: `**a)** Írjuk fel mindkét szám osztóit:
- 18 osztói: **1, 2, 3, 6**, 9, 18
- 30 osztói: **1, 2, 3**, 5, **6**, 10, 15, 30

A közös osztók: **1, 2, 3, 6**. A legnagyobb közös osztó a **6**.`,
      },
      {
        text: `**b)** Írjuk fel a két szám első többszöröseit:
- 6 többszörösei: 6, 12, 18, **24**, 30, 36, 42, **48**, 54, 60, 66, **72**, …
- 8 többszörösei: 8, 16, **24**, 32, 40, **48**, 56, 64, **72**, …

Az első három közös többszörös: **24, 48, 72** (figyeld meg: mind a 24 többszörösei!).`,
        figure: <MultipleJumpLine max={48} stepA={6} stepB={8} labelA="6 többszörösei" labelB="8 többszörösei" />,
      },
    ],
    answer: `a) 1, 2, 3, 6 (legnagyobb: 6); b) 24, 48, 72.`,
  },

  // ── 2. Közepes feladatok ────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Többszörösök tartományban és maradékos osztás',
    difficulty: 2,
    basedOn: 'Többszörösök és megszámlálás adott tartományban',
    levels: NEGYEDIK,
    problem: `a) Írd fel a **6** összes olyan többszörösét, amely nagyobb **20-nál**, de kisebb **50-nél**!
b) Virágboltba **40 szál** rózsa érkezett, ezekből **6 szálas** csokrokat kötnek. Hány teljes csokor készül, és hány szál marad ki? Legalább hány szálat kell még hozni, hogy egy újabb teljes csokor is kijöjjön?`,
    steps: [
      { text: `**a)** A 6 első többszörösei: 6, 12, 18, **24, 30, 36, 42, 48**, 54… A 20 és 50 közé esők: **24, 30, 36, 42, 48** (5 darab).` },
      { text: `**b)** $40 : 6 = 6$, maradék **4** (mert $6 \\cdot 6 + 4 = 40$). Tehát **6 teljes csokor** készül, és **4 szál** marad ki.` },
      { text: `A kimaradt 4 szálhoz még $6 - 4 = \\mathbf{2}$ szálat kell hozni, hogy meglegyen a 6 szál egy újabb csokorhoz.` },
    ],
    answer: `a) 24, 30, 36, 42, 48; b) 6 teljes csokor, 4 szál marad ki, 2 szálat kell még hozni.`,
  },
  {
    type: 'example',
    title: 'Többszörösök megszámolása intervallumban',
    difficulty: 2,
    basedOn: 'Többszörösök és megszámlálás adott tartományban',
    levels: FELSO,
    problem: `a) Hány darab **8-cal osztható** pozitív egész szám van **50-től 200-ig** (mindkét határt beleértve)?
b) Hány olyan szám van **1-től 30-ig**, amelynek **páratlan számú** pozitív osztója van? Sorold fel őket!`,
    steps: [
      {
        text: `**a)** Számoljuk ki 1-től 200-ig, majd vonjuk ki az 1-től 49-ig tartókat:
- $200 : 8 = 25$ (maradék 0), tehát 1-től 200-ig **25** darab 8-as többszörös van.
- $49 : 8 = 6$ (maradék 1), tehát 50 alatt **6** darab van ($8, 16, 24, 32, 40, 48$).
- A különbség: $25 - 6 = \\mathbf{19}$ darab.

*Ellenőrzés sorszámmal:* az első $7 \\cdot 8 = 56$, az utolsó $25 \\cdot 8 = 200$. Darabszám: $25 - 7 + 1 = 19$. ✓`,
      },
      {
        text: `**b)** Egy számnak pontosan akkor van **páratlan** számú osztója, ha **négyzetszám** ($k^2$). A 30-ig terjedő négyzetszámok: $1^2 = 1$, $2^2 = 4$, $3^2 = 9$, $4^2 = 16$, $5^2 = 25$. Ez **5 darab** szám (a $6^2 = 36$ már nagyobb 30-nál).`,
      },
    ],
    answer: `a) 19 darab; b) 5 darab (1, 4, 9, 16, 25).`,
  },
  {
    type: 'example',
    title: 'Legkisebb és legnagyobb szám adott hányadossal',
    difficulty: 2,
    basedOn: 'Maradékos osztás és ellenőrzése',
    problem: `Egy természetes számot **9-cel** elosztva a hányados **12**.
a) Milyen **maradékok** lehetségesek ebben az osztásban?
b) Melyik a **legkisebb** és melyik a **legnagyobb** ilyen szám?
c) Hány különböző szám ad **12** hányadost 9-cel osztva?`,
    steps: [
      { text: `**a)** A maradék mindig nemnegatív és szigorúan kisebb az osztónál ($0 \\le r < 9$), ezért a lehetséges maradékok: **0, 1, 2, 3, 4, 5, 6, 7, 8**.` },
      {
        text: `**b)** Az osztandó $D = 12 \\cdot 9 + r = 108 + r$:
- Legkisebb ($r = 0$): $108 + 0 = \\mathbf{108}$.
- Legnagyobb ($r = 8$): $108 + 8 = \\mathbf{116}$.`,
      },
      { text: `**c)** A 0-tól 8-ig terjedő maradékok száma **9** ($108, 109, \\dots, 116$ — összesen 9 szám).` },
    ],
    answer: `a) 0, 1, 2, 3, 4, 5, 6, 7, 8; b) legkisebb: 108, legnagyobb: 116; c) 9 darab.`,
  },
  {
    type: 'example',
    title: 'Mikor indulnak újra együtt?',
    difficulty: 2,
    basedOn: 'Közös osztók és közös többszörösök',
    levels: FELSO,
    problem: `Egy megállóból az A jelű busz **10 percenként**, a B jelű busz **15 percenként** indul. Reggel **8:00-kor** mindkét busz egyszerre indult.
a) Mikor indulnak legközelebb újra egyszerre?
b) 8:00 és 10:00 között (a 8:00-t és a 10:00-t is beleszámítva) hány alkalommal indulnak egyszerre?`,
    steps: [
      {
        text: `**a)** Az A busz 10, 20, **30**, 40, 50, **60**, … perc múlva indul; a B busz 15, **30**, 45, **60**, … perc múlva. A legkisebb közös többszörös **30 perc**, ezért legközelebb **8:30-kor** indulnak újra együtt.`,
        figure: <MultipleJumpLine max={60} stepA={10} stepB={15} labelA="A busz (+10 p)" labelB="B busz (+15 p)" />,
      },
      {
        text: `**b)** Mivel 30 percenként találkoznak, az együtt indulások időpontjai: **8:00, 8:30, 9:00, 9:30, 10:00** — összesen **5 alkalommal**.`,
      },
    ],
    answer: `a) 8:30-kor; b) 5 alkalommal.`,
  },

  {
    type: 'example',
    title: 'Négyzetszámok és pontosan 3 vagy páratlan számú osztójú számok',
    difficulty: 2,
    basedOn: 'Páratlan számú osztó = négyzetszám (és osztók száma kis számoknál)',
    levels: FELSO,
    problem: `Vizsgáljuk az **$1$-től $50$-ig** terjedő pozitív egész számokat!
a) Hánynak van közülük **páratlan számú** pozitív osztója? Sorold fel őket!
b) Melyek azok, amelyeknek **pontosan 3** pozitív osztójuk van?`,
    steps: [
      {
        text: `**a)** Egy számnak pontosan akkor van páratlan sok osztója, ha **négyzetszám** ($k \\cdot k$). Az $1$-től $50$-ig terjedő négyzetszámok:
- $1^2 = 1$ (1 osztó: 1)
- $2^2 = 4$ (3 osztó: 1, 2, 4)
- $3^2 = 9$ (3 osztó: 1, 3, 9)
- $4^2 = 16$ (5 osztó: 1, 2, 4, 8, 16)
- $5^2 = 25$ (3 osztó: 1, 5, 25)
- $6^2 = 36$ (9 osztó)
- $7^2 = 49$ (3 osztó: 1, 7, 49)

A következő már $8^2 = 64 > 50$, tehát összesen **7 darab** ilyen szám van: **1, 4, 9, 16, 25, 36, 49**.`,
        figure: <SquareDivisorTable />,
      },
      {
        text: `**b)** Pontosan **3** osztója csak a **prímszámok négyzeteinek** van ($1, p, p^2$). A fenti listából:
- az $1$-nek csak $1$ osztója van;
- a $16 = 4^2$-nak $5$, a $36 = 6^2$-nak $9$ osztója van (összetett alapok!).

Így a pontosan 3 osztójú számok 50-ig: **4, 9, 25, 49** (4 darab).`,
      },
    ],
    answer: `a) 7 darab (1, 4, 9, 16, 25, 36, 49); b) 4, 9, 25, 49.`,
  },

  // ── 3. Felvételi szintű feladatok ───────────────────────────
  { type: 'section', title: 'Felvételi szintű feladatok' },
  {
    type: 'example',
    title: 'Hány matricája van Dórinak?',
    difficulty: 3,
    basedOn: 'Maradékos osztás és ellenőrzése',
    levels: NEGYEDIK,
    problem: `Dóri matricáinak száma **20-nál több**, de **40-nél kevesebb**.
- Ha **4-esével** csoportosítja őket, **1 matrica** marad.
- Ha **5-ösével** csoportosítja őket, **2 matrica** marad.
Hány matricája van Dórinak?`,
    steps: [
      { text: `**1. lépés:** Írjuk fel a 20 és 40 közötti számokat, amelyek **4-gyel osztva 1-et** adnak maradékul ($4 \\cdot k + 1$): $21, 25, 29, 33, \\mathbf{37}$.` },
      { text: `**2. lépés:** Írjuk fel a 20 és 40 közötti számokat, amelyek **5-tel osztva 2-t** adnak maradékul ($5 \\cdot m + 2$): $22, 27, 32, \\mathbf{37}$.` },
      { text: `**3. lépés:** A két listában csak egyetlen közös szám van: a **37**. Ellenőrzés: $37 : 4 = 9$, maradék 1 ✓; $37 : 5 = 7$, maradék 2 ✓; és $20 < 37 < 40$ ✓.` },
    ],
    answer: `37 matricája van.`,
  },
  {
    type: 'example',
    title: 'Közös feltételek és négyzetszámok',
    difficulty: 3,
    basedOn: 'Közös osztók és közös többszörösök',
    levels: HATODIK,
    problem: `a) Írd fel az összes olyan **kétjegyű** számot, amelynek **osztója a 6 és a 9 is**, és kisebb **60-nál**!
b) A felírt számok közül melyiknek van **páratlan számú** pozitív osztója? Indokold meg a választ!`,
    steps: [
      { text: `**a)** Olyan számokat keresünk, amelyek a 6-nak és a 9-nek is többszörösei:
- 6 többszörösei: 6, 12, **18**, 24, 30, **36**, 42, 48, **54**, 60…
- 9 többszörösei: 9, **18**, 27, **36**, 45, **54**, 63…

A 60-nál kisebb kétjegyű közös többszörösök: **18, 36, 54**.` },
      {
        text: `**b)** Soroljuk fel az osztóikat (vagy használjuk a négyzetszám-szabályt):
- 18 osztói: 1, 2, 3, 6, 9, 18 (6 db — páros)
- **36** osztói: 1, 2, 3, 4, 6, 9, 12, 18, 36 (**9 db — páratlan**, mert $36 = 6 \\cdot 6$ négyzetszám!)
- 54 osztói: 1, 2, 3, 6, 9, 18, 27, 54 (8 db — páros)`,
        figure: <DivisorPairsArc numberLabel="36" divisors={[1, 2, 3, 4, 6, 9, 12, 18, 36]} />,
      },
    ],
    answer: `a) 18, 36, 54; b) a 36-nak, mert négyzetszám (9 osztója van).`,
  },
  {
    type: 'example',
    title: 'Hét napjai és ismétlődő gyöngysor',
    difficulty: 3,
    basedOn: 'Periodikus ismétlődés és közös maradékos feltételek',
    levels: NYOLCADIK,
    problem: `a) Ha ma **szombat** van, milyen nap lesz **150 nap múlva**?
b) Éva piros (P), kék (K), zöld (Z) és sárga (S) gyöngyöket fűz fel ismétlődő sorrendben: **P, K, Z, S, P, K, Z, S, …** Milyen színű lesz a **2027.** gyöngy?`,
    steps: [
      {
        text: `**a)** A hét **7 napból** áll, ezért osszuk el 150-et 7-tel:
$$
150 : 7 = 21, \\quad \\text{maradék } 3 \\quad (21 \\cdot 7 = 147)
$$
21 teljes hét után (147 nap múlva) újra szombat van. Innen 3 napot lépünk tovább: vasárnap, hétfő, **kedd**.`,
        figure: (
          <RemainderCycleWheel
            labels={['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V']}
            startIndex={5}
            targetIndex={1}
            centerTitle="150 = 21 · 7 + 3"
            centerSub="Szo + 3 nap → Kedd"
          />
        ),
      },
      {
        text: `**b)** A minta **4 elemből** áll (1: P, 2: K, 3: Z, 0/4: S). Osszuk el a 2027-et 4-gyel:
$$
2027 : 4 = 506, \\quad \\text{maradék } 3 \\quad (506 \\cdot 4 = 2024)
$$
Az 506 teljes ciklus után (2024. gyöngy: S) a 3. elem következik: P (2025.), K (2026.), **Z (2027.)**. Tehát a 2027. gyöngy **zöld**.`,
      },
    ],
    answer: `a) kedd; b) zöld (Z).`,
  },
  {
    type: 'example',
    title: 'Három maradékos feltétel egyszerre',
    difficulty: 3,
    basedOn: 'Periodikus ismétlődés és közös maradékos feltételek',
    levels: NYOLCADIK,
    problem: `Melyik az a **legkisebb pozitív egész** szám, amelyet:
- **5-tel** osztva **3** a maradék,
- **6-tal** osztva **4** a maradék,
- és **7-tel** maradék nélkül osztható?`,
    steps: [
      { text: `**1. lépés (közös hiány észrevétele):** figyeld meg, hogy mind az 5-nél ($5 - 3 = 2$), mind a 6-nál ($6 - 4 = 2$) pontosan **2 hiányzik** a következő osztható számhoz! Ezért $n + 2$ osztható 5-tel is és 6-tal is.` },
      { text: `**2. lépés:** Mivel 5 és 6 relatív prímek, $n + 2$ osztható $5 \\cdot 6 = 30$-cal. Így $n + 2 \\in \\{30, 60, 90, 120, \\dots\\}$, vagyis $n \\in \\{28, 58, 88, 118, \\dots\\}$.` },
      { text: `**3. lépés:** Keressük a lista legkisebb elemét, amely osztható **7-tel**: már a legelső szám, a **28** osztható 7-tel ($28 = 4 \\cdot 7$)! Ellenőrzés: $28 : 5 = 5$ mar. 3 ✓; $28 : 6 = 4$ mar. 4 ✓; $28 : 7 = 4$ mar. 0 ✓.` },
    ],
    answer: `28.`,
  },

  {
    type: 'example',
    title: 'Hiányos maradékos szöveges feladat',
    difficulty: 3,
    basedOn: 'Közös maradékos felvételi feladatok lépésről lépésre',
    levels: FELSO,
    problem: `Marci az üveggolyóit díszdobozokba rendezi.
- Ha **4-esével** teszi őket dobozokba, **2 golyó** marad ki.
- Ha **6-osával** csomagolja őket, **4 golyó** marad ki.
- Ha **8-asával** csomagolja őket, **6 golyó** marad ki.
a) Ha $10$-nél több golyója van, **legalább** hány golyója lehet Marcinak?
b) Kiderül, hogy a golyók száma **50 és 90 közé** esik, és **7-esével** csomagolva egyetlen golyó sem marad ki. Hány golyója van Marcinak?`,
    steps: [
      {
        text: `**a) Közös hiány felismerése:** nézzük meg, mennyire van szükség mindegyik esetben egy újabb teljes dobozhoz:
- $4 - 2 = \\mathbf{2}$ hiányzik,
- $6 - 4 = \\mathbf{2}$ hiányzik,
- $8 - 6 = \\mathbf{2}$ hiányzik!

Tehát ha hozzáadnánk **2** golyót ($N + 2$), az már maradék nélkül osztható lenne $4$-gyel, $6$-tal és $8$-cal is. A $4, 6, 8$ legkisebb pozitív közös többszöröse a **24** (mert $8, 16, \\mathbf{24}$ osztható $4$-gyel és $6$-tal is).
Így $N + 2 \\in \\{24, 48, 72, 96, \\dots\\}$, vagyis:
$$
N \\in \\{22, 46, 70, 94, \\dots\\}
$$
A legkisebb $10$-nél nagyobb megoldás tehát a **22**.`,
        figure: <CommonRemainderDiagram lcm={24} sameRemainder={2} sameDeficit={2} />,
      },
      {
        text: `**b)** Az $50$ és $90$ közé eső egyetlen jelölt a listánkból a **70** ($3 \\cdot 24 - 2 = 70$).
Ellenőrizzük minden feltételre:
- $70 : 4 = 17$, maradék **2** ✓
- $70 : 6 = 11$, maradék **4** ✓
- $70 : 8 = 8$, maradék **6** ✓
- $70 : 7 = 10$, maradék **0** ✓

Tehát Marcinak pontosan **70** golyója van.`,
      },
    ],
    answer: `a) legalább 22 golyó; b) 70 golyó.`,
  },

  // ── 4. Tipikus hibák feladatmegoldás közben ─────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Kihagyja az 1-et vagy önmagát az osztók közül',
    wrong: `„A 12 osztói: 2, 3, 4, 6.”`,
    why: `A felsorolásból hiányzik az **1** és maga a **12**, pedig $1 \\cdot 12 = 12$ is osztópár ($12 : 1 = 12$, $12 : 12 = 1$).`,
    right: `Mindig az $1 \\cdot n$ osztópárral kezdd a felsorolást! A 12 összes osztója: **1, 2, 3, 4, 6, 12** (6 db).`,
  },
  {
    type: 'mistake',
    title: 'A 0-t osztónak vagy többszörösnek veszi keverve',
    levels: FELSO,
    wrong: `„A 0 osztója a 6-nak.” vagy „Az 5 legkisebb pozitív többszöröse a 0.”`,
    why: `0-val nem osztunk, így a **0 nem osztója** semmilyen nemnulla számnak. A 0 minden nemnulla szám többszöröse ugyan, de **nem pozitív**!`,
    right: `Az 5 legkisebb **pozitív** többszöröse maga az **5** ($1 \\cdot 5$).`,
  },
  {
    type: 'mistake',
    title: 'A ciklus első elemét és a maradékot elcsúszva számolja',
    levels: NYOLCADIK,
    wrong: `„Hétfő + 7 nap = vasárnap.” vagy „Ha a maradék 0, az az 1. elem a sorozatban.”`,
    why: `7 nap múlva **ugyanaz** a nap van (hétfő + 7 = hétfő), nem a megelőző! Egy $k$ hosszú ciklusban pedig a **0 maradék** mindig a ciklus **utolsó ($k$-adik)** elemét jelenti.`,
    right: `Számolj $n = q \\cdot k + r$ alakkal: $r = 0$ esetén a ciklus $k$-adik (utolsó) eleme jön, $r = 1$ esetén az 1. elem.`,
  },
  {
    type: 'mistake',
    title: 'Azonos hiánynál hozzáadja a hiányt az LKKT-hoz',
    levels: FELSO,
    wrong: `„A 4, 6, 8 osztóknál 2 hiányzik, a közös többszörös 24, tehát a keresett szám $24 + 2 = 26$.”`,
    why: `Ha a $26$-ot elosztjuk $4$-gyel, $6$-tal vagy $8$-cal, mindenhol **$2$** lesz a maradék, nem pedig a hiányzó $2$ előtti maradék ($2, 4, 6$)! Az LKKT-ból a közös hiányt **kivonni** kell.`,
    right: `Azonos hiánynál $N + 2 = 24 \\implies N = 24 - 2 = \\mathbf{22}$ ($22 : 6 = 3$ mar. $4$, $22 : 8 = 2$ mar. $6$ ✓).`,
  },
  {
    type: 'tip',
    title: 'Ellenőrizd az osztópárokkal, hogy nem maradt-e ki osztó!',
    body: `Ha felírtad egy szám osztóit növekvő sorrendben, kösd össze az elsőt az utolsóval, a másodikat az utolsó előttivel és így tovább. Minden pár szorzatának meg kell egyeznie a számmal! Ha valamelyik számnak nincs párja, akkor csak négyzetszám középső osztója lehet ($k \\cdot k$).`,
  },
  {
    type: 'tip',
    title: 'Maradékos feladatnál mindig írj próbát a végén!',
    body: `Ha megtaláltad a keresett számot (például 37 vagy 28), végezd el vele fejben az összes osztást! Különösen ellenőrizd, hogy **minden maradék kisebb az osztónál**, és minden feltétel (kétjegyű, legkisebb, intervallumon belüli) teljesül-e.`,
  },

  // ── 5. Így jöhet a felvételin ───────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Többszörösök, osztók száma és ciklusok',
    points: 5,
    levels: NYOLCADIK,
    problem: `a) Hány olyan **kétjegyű** pozitív egész szám van, amely osztható **4-gyel**?
b) Hány olyan **kétjegyű** pozitív egész szám van, amelynek **pontosan 3 pozitív osztója** van? Sorold fel őket!
c) Ha ma **csütörtök** van, milyen nap lesz **50 nap múlva**?`,
    steps: [
      { text: `**a)** A kétjegyű 4-es többszörösök a 12-től ($3 \\cdot 4$) a 96-ig ($24 \\cdot 4$) tartanak. Darabszámuk: $24 - 3 + 1 = \\mathbf{22}$ (vagy $99 : 4 - 9 : 4 = 24 - 2 = 22$).` },
      { text: `**b)** Pontosan 3 osztója csak a **prímszámok négyzeteinek** van ($1, p, p^2$). Nézzük végig őket: $2^2 = 4$ (egyjegyű), $3^2 = 9$ (egyjegyű), **$5^2 = 25$** (kétjegyű ✓), **$7^2 = 49$** (kétjegyű ✓), $11^2 = 121$ (háromjegyű). Tehát **2 darab**: 25 és 49.` },
      { text: `**c)** $50 : 7 = 7$, maradék **1** ($7 \\cdot 7 = 49$). Hét teljes hét után újra csütörtök van, plusz 1 nap: **péntek**.` },
    ],
    answer: `a) 22 darab; b) 2 darab (25 és 49); c) péntek.`,
    scoring: [
      `a) 2 pont: helyes darabszám (22) levezetéssel vagy megfelelő számolással.`,
      `b) 2 pont: 1 pont a két jó szám (25, 49) megadásáért, 1 pont a pontos darabszámért (2) és azért, hogy más szám nincs köztük.`,
      `c) 1 pont: péntek.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Közös osztók és maradékos csomagolás',
    points: 4,
    levels: HATODIK,
    problem: `a) Sorold fel a **40** összes pozitív osztóját növekvő sorrendben!
b) Melyek a **40** és a **24** **közös osztói**, és melyik közülük a legnagyobb?
c) Egy kosárban **10-nél több** alma van. Ha 6-osával vagy 8-asával csomagoljuk őket zacskókba, mindkét esetben **2 alma** marad ki. Legalább hány alma van a kosárban?`,
    steps: [
      { text: `**a)** Osztópárokkal: $1 \\cdot 40$, $2 \\cdot 20$, $4 \\cdot 10$, $5 \\cdot 8$. Növekvőben: **1, 2, 4, 5, 8, 10, 20, 40**.` },
      { text: `**b)** A 24 osztói: 1, 2, 3, 4, 6, 8, 12, 24. A közös osztók: **1, 2, 4, 8**. A legnagyobb közös osztó a **8**.` },
      { text: `**c)** Ha kivesszük a kimaradó 2 almát, a maradék mennyiség osztható 6-tal és 8-cal is, tehát közös többszörösük. A 6 és 8 legkisebb pozitív közös többszöröse **24**. Így legalább $24 + 2 = \\mathbf{26}$ alma van a kosárban. (Ellenőrzés: $26 : 6 = 4$ mar. 2 ✓, $26 : 8 = 3$ mar. 2 ✓.)` },
    ],
    answer: `a) 1, 2, 4, 5, 8, 10, 20, 40; b) közös osztók: 1, 2, 4, 8 (legnagyobb: 8); c) legalább 26 alma.`,
    scoring: [
      `a) 1 pont: mind a 8 osztó hiánytalanul.`,
      `b) 2 pont: 1 pont a közös osztók listájáért (1, 2, 4, 8), 1 pont a legnagyobbért (8).`,
      `c) 1 pont: 26 alma.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Osztók, többszörösök és ceruzacsomagok',
    points: 4,
    levels: NEGYEDIK,
    problem: `a) Írd fel a **20** összes osztóját növekvő sorrendben!
b) Írd fel a **8** azon többszöröseit, amelyek **20-nál nagyobbak**, de **60-nál kisebbek**!
c) Egy dobozban **53 ceruza** van. **7 egyforma** csomagot készítünk belőlük úgy, hogy minden csomagba a lehető legtöbb ceruza kerüljön. Hány ceruza kerül egy csomagba, és hány ceruza marad ki?`,
    steps: [
      { text: `**a)** Osztópárokkal: $1 \\cdot 20$, $2 \\cdot 10$, $4 \\cdot 5$ → **1, 2, 4, 5, 10, 20**.` },
      { text: `**b)** A 8 többszörösei: 8, 16, **24, 32, 40, 48, 56**, 64… A 20 és 60 közé esők: **24, 32, 40, 48, 56**.` },
      { text: `**c)** $53 : 7 = 7$, maradék **4** (mert $7 \\cdot 7 = 49$, $53 - 49 = 4$). Tehát **7 ceruza** kerül egy csomagba, és **4 ceruza** marad ki.` },
    ],
    answer: `a) 1, 2, 4, 5, 10, 20; b) 24, 32, 40, 48, 56; c) 7 ceruza egy csomagba, 4 marad ki.`,
    scoring: [
      `a) 1 pont: mind a 6 osztó hiánytalanul.`,
      `b) 2 pont: mind az 5 jó többszörös, felesleges szám nélkül (1 hibánál 1 pont).`,
      `c) 1 pont: 7 ceruza és 4 maradék.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha valamelyik lépés vagy szabály nem világos, nézd át újra a Tananyag fülön az osztópárokat és a maradékos osztást!`,
  },
];
