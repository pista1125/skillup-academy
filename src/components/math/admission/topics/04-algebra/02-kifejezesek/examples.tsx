import type { ExamType, LessonBlock } from '../../../types';
import {
  ExpressionTranslationCards,
  LikeTermsGrouping,
  ShapePerimeterModel,
  SubstitutionFlowBox,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályosoknak szól)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const kifejezesekExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin a betűs kifejezések leggyakrabban **szöveges állítások rövid leírásaként** (pl. életkor, pénz, egymást követő számok), **behelyettesítéses számolásként** vagy **egyszerűbb összevonásként** jelennek meg. Gyakori még, hogy egy téglalap vagy háromszög oldalait betűvel adják meg, és a kerületét kell kifejezni.`,
    typicalTasks: [
      'Írd fel betűs kifejezéssel: „Péternek x Ft-ja van, Annának kétszer annyi és még 300 Ft-ja. Mennyi pénzük van együtt?”',
      'Számítsd ki a 3a − 2b + 7 kifejezés értékét, ha a = 5 és b = 4!',
      'Vond össze az egynemű tagokat: 6x + 4y − 2x − y + 9!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a betűs kifejezések már **több változóval, magasabb hatványokkal, negatív számokkal és törtekkel** együtt szerepelnek. Rendszeres vizsgakérdés a negatív számok hatványozása behelyettesítéskor ($x^2$ vs. $-x^2$), az egynemű és különnemű tagok szétválasztása ($3x$ vs. $3x^2$, $2xy$ vs. $-5yx$), valamint **összetett síkidomok** kerületének és területének felírása.`,
    typicalTasks: [
      'Mennyi a 2x² − 5x + 3 kifejezés helyettesítési értéke, ha x = −3?',
      'Egyszerűsítsd összevonással: 4x² − 3xy + 7x − x² + 5yx − 9x!',
      'Egy L-alakú lemez oldalhosszait x-szel adták meg. Írd fel a kerületét és a területét a lehető legegyszerűbb alakban!',
    ],
  },

  // ── 1. Alapfeladatok ───────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Rövidített írásmód és szöveges fordítás',
    difficulty: 1,
    basedOn: 'Szövegből betűs kifejezés felírása',
    levels: HATODIK,
    problem: `Írd fel a lehető legrövidebb betűs kifejezéssel az alábbiakat!
a) Egy szám ($n$) ötszörösénél $4$-gyel kisebb szám.
b) Két szám ($a$ és $b$) összegének a fele.
c) Anna $x$ éves, bátyja $3$ évvel idősebb nála. Hány évesek **együtt**?`,
    figure: (
      <ExpressionTranslationCards
        title="Magyar mondat → algebrai alak"
        rows={[
          { phrase: 'n ötszörösénél 4-gyel kisebb', expr: '5n − 4', tone: 'purple' },
          { phrase: 'a és b összegének a fele', expr: '(a + b) / 2', tone: 'indigo' },
          { phrase: 'Anna és bátyja kora együtt', expr: 'x + (x + 3)', tone: 'emerald' },
        ]}
      />
    ),
    steps: [
      { text: `**a)** Az $n$ ötszöröse $5 \\cdot n = 5n$. Ennél $4$-gyel kisebb: **$5n - 4$**.` },
      { text: `**b)** Először összeadjuk a két számot: $a + b$, majd ennek vesszük a felét, vagyis törtvonallal elosztjuk $2$-vel: **$\\frac{a + b}{2}$**.` },
      { text: `**c)** Anna $x$ éves, bátyja $x + 3$ éves. Együtt: $x + x + 3 = 2x + 3$.` },
    ],
    answer: `a) 5n − 4; b) (a + b) / 2; c) 2x + 3.`,
  },
  {
    type: 'example',
    title: 'Helyettesítési érték pozitív számokkal és egyszerű törttel',
    difficulty: 1,
    basedOn: 'Helyettesítési érték kiszámítása',
    levels: HATODIK,
    problem: `Számítsd ki az alábbi kifejezések helyettesítési értékét!
a) $4a - 3b + 2$, ha $a = 5$ és $b = 6$.
b) $\\frac{x + 8}{2} + 3x$, ha $x = 4$.`,
    steps: [
      { text: `**a)** Írjuk ki a rejtett szorzásjeleket: $4 \\cdot a - 3 \\cdot b + 2$. Helyettesítsünk be: $4 \\cdot 5 - 3 \\cdot 6 + 2$.` },
      { text: `Előbb a szorzások: $20 - 18 + 2 = 2 + 2 = 4$.` },
      { text: `**b)** Helyettesítsük be az $x = 4$-et: $\\frac{4 + 8}{2} + 3 \\cdot 4 = \\frac{12}{2} + 12 = 6 + 12 = 18$.` },
    ],
    answer: `a) 4; b) 18.`,
  },
  {
    type: 'example',
    title: 'Helyettesítési érték negatív számmal és hatvánnyal',
    difficulty: 1,
    basedOn: 'Helyettesítési érték kiszámítása',
    levels: NYOLCADIK,
    problem: `Számítsd ki a $3x^2 - 4x + 1$ kifejezés értékét, ha $x = -2$!`,
    figure: (
      <SubstitutionFlowBox
        title="Helyettesítés zárójellel (x = −2)"
        inputLabel="x = −2"
        templateLabel="3 · (   )² − 4 · (   ) + 1"
        substitutedLabel="3 · (−2)² − 4 · (−2) + 1"
        breakdownLabel="3 · 4 + 8 + 1"
        resultLabel="?"
        warningNote="Vigyázz: (−2)² = +4, és −4 · (−2) = +8!"
      />
    ),
    steps: [
      { text: `Készítsünk zárójeles sablont: $3 \\cdot (\\;)^2 - 4 \\cdot (\\;) + 1$, és írjuk bele a $-2$-t: $3 \\cdot (-2)^2 - 4 \\cdot (-2) + 1$.` },
      { text: `Először a hatványozás: $(-2)^2 = (-2) \\cdot (-2) = +4$. Így az első tag $3 \\cdot 4 = 12$.` },
      { text: `A második tag: $-4 \\cdot (-2) = +8$.` },
      { text: `Összeadva: $12 + 8 + 1 = 21$.` },
    ],
    answer: `21.`,
  },
  {
    type: 'example',
    title: 'Egynemű és különnemű tagok szétválogatása',
    difficulty: 1,
    basedOn: 'Egynemű kifejezések és összevonás',
    problem: `Vond össze az egynemű kifejezéseket!
a) $5a + 3b - 2a + 7b - 4$
b) $4x^2 + 3x - x^2 + 5x - 8$`,
    steps: [
      { text: `**a)** Válogassuk szét az $a$-s, a $b$-s és a számtagokat:
- $a$-s tagok: $5a - 2a = 3a$
- $b$-s tagok: $3b + 7b = 10b$
- Számtag: $-4$
Összevont alak: **$3a + 10b - 4$**.` },
      { text: `**b)** Figyeljünk arra, hogy az $x^2$ és az $x$ **különnemű**!
- $x^2$-es tagok: $4x^2 - x^2 = 4x^2 - 1x^2 = 3x^2$
- $x$-es tagok: $3x + 5x = 8x$
- Számtag: $-8$
Összevont alak: **$3x^2 + 8x - 8$**.` },
    ],
    answer: `a) 3a + 10b − 4; b) 3x² + 8x − 8.`,
  },

  // ── 2. Közepes feladatok ───────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Téglalap és háromszög kerülete betűkkel',
    difficulty: 2,
    basedOn: 'Geometriai kifejezések: kerület és terület betűkkel',
    levels: HATODIK,
    problem: `Egy téglalap rövidebb oldala $a$ cm, a hosszabb oldala $3$ cm-rel hosszabb nála.
a) Írd fel a téglalap kerületét $a$-val kifejezve, összevont alakban!
b) Mennyi a kerület, ha $a = 7$ cm?`,
    figure: (
      <ShapePerimeterModel
        mode="rectangle"
        topLabel="a + 3"
        sideLabel="a"
        caption="Mind a 4 oldal hosszát összeadjuk"
      />
    ),
    steps: [
      { text: `**a)** A téglalap két rövidebb oldala $a$ és $a$, két hosszabb oldala pedig $a + 3$ és $a + 3$.` },
      { text: `A kerület a négy oldal összege: $K = a + (a + 3) + a + (a + 3)$.` },
      { text: `Vonjuk össze az egynemű tagokat: az $a$-k összege $a + a + a + a = 4a$, a számoké $3 + 3 = 6$. Tehát **$K = 4a + 6$**.` },
      { text: `**b)** Ha $a = 7$, akkor $K = 4 \\cdot 7 + 6 = 28 + 6 = 34$ cm. *(Ellenőrzés: az oldalak $7$ és $10$ cm, $2 \\cdot (7 + 10) = 34$ cm. ✓)*` },
    ],
    answer: `a) K = 4a + 6 (cm); b) 34 cm.`,
  },
  {
    type: 'example',
    title: 'Helyettesítés törtekkel és negatív számmal',
    difficulty: 2,
    basedOn: 'Helyettesítési érték kiszámítása',
    levels: NYOLCADIK,
    problem: `Számítsd ki az alábbi kifejezés értékét, ha $a = -\\frac{1}{2}$ és $b = 3$!
$$\\frac{4a^2 - 2b}{a + b}$$`,
    steps: [
      { text: `Először számoljuk ki a **számlálót**! Behelyettesítve $a = -\\frac{1}{2}$ és $b = 3$:
$$4 \\cdot \\left(-\\frac{1}{2}\\right)^2 - 2 \\cdot 3 = 4 \\cdot \\frac{1}{4} - 6 = 1 - 6 = -5$$` },
      { text: `Most számoljuk ki a **nevezőt**:
$$a + b = -\\frac{1}{2} + 3 = 2{,}5 = \\frac{5}{2}$$` },
      { text: `Osszuk el a számlálót a nevezővel (törttel úgy osztunk, hogy a reciprokával szorzunk):
$$\\frac{-5}{\\frac{5}{2}} = -5 \\cdot \\frac{2}{5} = -2$$` },
    ],
    answer: `−2.`,
  },
  {
    type: 'example',
    title: 'Összetett összevonás több változóval (xy és yx)',
    difficulty: 2,
    basedOn: 'Egynemű kifejezések és összevonás',
    levels: NYOLCADIK,
    problem: `Vond össze a következő kifejezés egynemű tagjait, majd számítsd ki a helyettesítési értékét $x = 2$, $y = -3$ esetén!
$$3x^2 - 2xy + 5y^2 - x^2 + 6yx - 4y^2 - 4xy$$`,
    figure: (
      <LikeTermsGrouping
        title="Egynemű csoportok (xy = yx!)"
        sourceExpr="3x² − 2xy + 5y² − x² + 6yx − 4y² − 4xy"
        groups={[
          { groupTitle: 'x²-esek', terms: ['+3x²', '−x²'], sumLabel: '2x²', tone: 'purple' },
          { groupTitle: 'xy / yx-esek', terms: ['−2xy', '+6yx', '−4xy'], sumLabel: '0', tone: 'indigo' },
          { groupTitle: 'y²-esek', terms: ['+5y²', '−4y²'], sumLabel: '+y²', tone: 'emerald' },
        ]}
        resultExpr="?"
      />
    ),
    steps: [
      { text: `**1. Összevonás:** ne feledd, hogy a szorzás felcserélhető, így a $+6yx$ ugyanaz, mint a $+6xy$!
- $x^2$-es tagok: $3x^2 - x^2 = 2x^2$
- $xy$-os tagok: $-2xy + 6xy - 4xy = (-2 + 6 - 4)xy = 0 \\cdot xy = 0$ (kiesik!)
- $y^2$-es tagok: $5y^2 - 4y^2 = 1y^2 = y^2$
Az összevont alak tehát nagyon egyszerű: **$2x^2 + y^2$**.` },
      { text: `**2. Helyettesítés** ($x = 2$, $y = -3$): érdemes az összevont alakba helyettesíteni, mert sokkal gyorsabb!
$$2 \\cdot 2^2 + (-3)^2 = 2 \\cdot 4 + 9 = 8 + 9 = 17$$` },
    ],
    answer: `Összevont alak: 2x² + y²; helyettesítési érték: 17.`,
  },
  {
    type: 'example',
    title: 'Kifejezés egyszerűsítése behelyettesítés előtt',
    difficulty: 2,
    basedOn: 'Egynemű kifejezések és összevonás',
    levels: HATODIK,
    problem: `Mennyi az $5a + 7b - 3a + 2b - 2a - 8b + 12$ kifejezés értéke, ha $a = 197$ és $b = 15$?`,
    steps: [
      { text: `Ha rögtön behelyettesítenénk a $197$-et, sokat és nehezen kellene szorozni! Először inkább **vonjuk össze** az egynemű tagokat!` },
      { text: `- $a$-s tagok: $5a - 3a - 2a = (5 - 3 - 2)a = 0 \\cdot a = 0$ — az $a$ teljesen eltűnik!
- $b$-s tagok: $7b + 2b - 8b = (7 + 2 - 8)b = 1b = b$
- Számtag: $+12$
Az összevont kifejezés: **$b + 12$**.` },
      { text: `Most helyettesítsük be a $b = 15$-öt (az $a = 197$ értékétől nem is függ a kifejezés!): $15 + 12 = 27$.` },
    ],
    answer: `27 (az összevont alak b + 12, az a értéke kiesik).`,
  },

  // ── 3. Nehéz feladatok ─────────────────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Három egymást követő szám és helyettesítéses próba',
    difficulty: 3,
    basedOn: 'Szövegből betűs kifejezés felírása',
    levels: HATODIK,
    problem: `Három egymást követő páratlan szám közül a legkisebb legyen $p$.
a) Írd fel a másik két számot $p$-vel kifejezve!
b) Írd fel a három szám összegét a legegyszerűbb, összevont alakban!
c) Ha $p = 15$, mennyi lesz az összeg, és osztható-e az így kapott összeg $3$-mal? Vajon **minden** $p$-re osztható $3$-mal a három szám összege?`,
    steps: [
      { text: `**a)** Két szomszédos páratlan szám különbsége $2$, ezért a legkisebb után következő páratlan szám $p + 2$, a harmadik pedig $p + 4$.` },
      { text: `**b)** A három szám összege: $p + (p + 2) + (p + 4) = 3p + 6$.` },
      { text: `**c)** Ha $p = 15$: $3 \\cdot 15 + 6 = 45 + 6 = 51$, ami osztható $3$-mal ($51 = 3 \\cdot 17$).` },
      { text: `Minden egész $p$-re igaz, hogy $3p + 6 = 3 \\cdot (p + 2)$, hiszen a $3p$ is és a $6$ is osztható $3$-mal — tehát három egymást követő páratlan szám összege **mindig** osztható $3$-mal!` },
    ],
    answer: `a) p + 2 és p + 4; b) 3p + 6; c) 51, és igen, minden p-re osztható 3-mal.`,
  },
  {
    type: 'example',
    title: 'Kétjegyű szám és tükörképe betűkkel',
    difficulty: 3,
    basedOn: 'Szövegből betűs kifejezés felírása',
    levels: NYOLCADIK,
    problem: `Egy kétjegyű szám tízes helyiértékén az $a$, egyes helyiértékén a $b$ számjegy áll ($a > b$).
a) Írd fel az eredeti szám értékét és a számjegyek felcserélésével kapott szám értékét $a$-val és $b$-vel!
b) Írd fel a két szám **összegét** összevont alakban! Melyik kétjegyű számmal osztható biztosan ez az összeg?
c) Írd fel a két szám **különbségét** is! Melyik számmal osztható biztosan a különbség?`,
    steps: [
      { text: `**a)** Mivel $a$ a tízesek, $b$ az egyesek helyén áll, az eredeti szám értéke **$10a + b$**. A megfordított számban $b$ a tízes, $a$ az egyes, így annak értéke **$10b + a$**.` },
      { text: `**b)** Összegük: $(10a + b) + (10b + a) = 11a + 11b = 11(a + b)$. Tehát a két szám összege mindig osztható **$11$**-gyel!` },
      { text: `**c)** Különbségük: $(10a + b) - (10b + a) = 10a + b - 10b - a = 9a - 9b = 9(a - b)$. Tehát a két szám különbsége mindig osztható **$9$**-cel!` },
    ],
    answer: `a) 10a + b és 10b + a; b) 11a + 11b (mindig osztható 11-gyel); c) 9a − 9b (mindig osztható 9-cel).`,
  },
  {
    type: 'example',
    title: 'L-alakú síkidom kerülete és területe betűkkel',
    difficulty: 3,
    basedOn: 'Geometriai kifejezések: kerület és terület betűkkel',
    levels: NYOLCADIK,
    problem: `Az ábrán látható L-alakú síkidom minden szöge derékszög. Az oldalak hossza centiméterben: felső vízszintes szakasz $2x + 1$, bal oldali függőleges él $x + 3$, a kivágott sarok vízszintes szélessége $x$, a jobb oldali alsó függőleges él $x + 1$.
a) Fejezd ki a hiányzó függőleges belső él hosszát $x$-szel!
b) Add meg a síkidom **kerületét** összevont alakban!
c) Add meg a síkidom **területét** is összevont alakban!`,
    figure: (
      <ShapePerimeterModel
        mode="l-shape"
        topLabel="2x + 1"
        sideLabel="x + 3"
        notchTopLabel="x"
        notchSideLabel="x + 1"
      />
    ),
    steps: [
      { text: `**a)** A bal oldali teljes magasság $x + 3$. A jobb oldali alsó szakasz $x + 1$, ezért a hiányzó belső függőleges él: $(x + 3) - (x + 1) = x + 3 - x - 1 = 2$ cm!` },
      { text: `**b)** A legalsó vízszintes él hossza $(2x + 1) + x = 3x + 1$. Adjuk össze mind a $6$ oldalt:
$$K = (2x + 1) + 2 + x + (x + 1) + (3x + 1) + (x + 3)$$
Összevonva az $x$-eseket ($2 + 1 + 1 + 3 + 1 = 8x$) és a számokat ($1 + 2 + 1 + 1 + 3 = 8$): **$K = 8x + 8$** cm.` },
      { text: `*(Gyors ellenőrzés: a befoglaló teljes téglalap oldalai $3x + 1$ és $x + 3$, kerülete $2(3x + 1 + x + 3) = 2(4x + 4) = 8x + 8$. ✓)*` },
      { text: `**c)** Terület: bontsuk fel egy bal oldali $(2x + 1) \\times (x + 3)$-as és egy jobb oldali $x \\times (x + 1)$-es téglalapra:
$$T = (2x + 1)(x + 3) + x(x + 1) = (2x^2 + 6x + x + 3) + (x^2 + x) = 3x^2 + 8x + 3\\text{ cm}^2$$` },
    ],
    answer: `a) 2 cm; b) K = 8x + 8 cm; c) T = 3x² + 8x + 3 cm².`,
  },

  // ── 4. Tipikus hibák ──────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Felcseréli a kivonás sorrendjét szövegfordításnál',
    wrong: `„A $b$-ből kivonunk $5$-öt $\\to 5 - b$” és „$x$-nél $3$-mal kisebb $\\to 3 - x$”.`,
    why: `A magyar toldalék dönti el a sorrendet: amiből kivonunk (*-ból/-ből*), vagy amihez viszonyítunk (*-nál/-nél*), az áll **elöl**!`,
    right: `„$b$-ből kivonunk $5$-öt” $\\to b - 5$; „$x$-nél $3$-mal kisebb” $\\to x - 3$.`,
  },
  {
    type: 'mistake',
    title: 'Elfelejti a zárójelet negatív szám négyzetre emelésénél',
    levels: NYOLCADIK,
    wrong: `„Ha $a = -3$, akkor $2a^2 = 2 \\cdot -3^2 = 2 \\cdot (-9) = -18$.”`,
    why: `Az $a^2$ az $a$ szám négyzetét jelenti: $(-3) \\cdot (-3) = +9$. Zárójel nélkül a számológép és a műveleti sorrend is először a $3^2$-t számolja ki, és csak utána teszi elé a mínuszt.`,
    right: `Mindig tegyél zárójelet a negatív szám köré: $2 \\cdot (-3)^2 = 2 \\cdot 9 = +18$.`,
  },
  {
    type: 'mistake',
    title: 'Összevonásnál eltünteti a betűt, ha 1 vagy −1 az együttható',
    wrong: `„$5x - 4x = 1$” vagy „$3a - a = 3$”.`,
    why: `Az $5x - 4x$ jelentése $5$ darab $x$-ből elveszünk $4$ darab $x$-et — marad **$1$ darab $x$**, nem pedig a puszta $1$-es szám! Hasonlóan a $3a - a$ esetén a $-a$ az $-1 \\cdot a$-t jelenti, nem vonunk ki $a$-t betűként.`,
    right: `$5x - 4x = 1x = x$, és $3a - a = 3a - 1a = 2a$.`,
  },
  {
    type: 'tip',
    title: 'Gyors önellenőrzés behelyettesítéssel összevonás után',
    body: `Ha nem vagy biztos abban, hogy jól vontad-e össze a kifejezést (például $4x - 2y - x + 5y = 3x + 3y$), válassz egyszerű próbaszámokat (pl. $x = 2$, $y = 3$)! Számold ki az **eredeti** kifejezés értékét ($8 - 6 - 2 + 15 = 15$) és az **összevont** alakét ($3 \\cdot 2 + 3 \\cdot 3 = 6 + 9 = 15$). Ha egyezik, jó úton jársz! *(Vigyázz: az $x = 0$ vagy $x = 1$ néha elrejtheti a hibát, ezért inkább $2$-t vagy $3$-at válassz!)*`,
  },

  // ── 5. Így jöhet a felvételin ──────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Betűs kifejezések, összevonás és behelyettesítés (6. osztály)',
    points: 5,
    levels: HATODIK,
    problem: `a) Írd fel betűs kifejezéssel: *„Egy kosárban $k$ darab alma van, egy dobozban pedig $4$-gyel több, mint az almák számának a kétszerese. Hány gyümölcs van összesen a kosárban és a dobozban?”* (Add meg összevont alakban is!)
b) Vond össze az egynemű tagokat: $7a + 3b - 2a - b + 8 - 3a$!
c) Számítsd ki a b) feladatban kapott kifejezés értékét, ha $a = 5$ és $b = 4$!`,
    steps: [
      { text: `**a)** A kosárban $k$ alma van, a dobozban $2k + 4$. Összesen: $k + (2k + 4) = 3k + 4$ darab gyümölcs.` },
      { text: `**b)** Válogassuk szét a tagokat:
- $a$-s tagok: $7a - 2a - 3a = 2a$
- $b$-s tagok: $3b - b = 2b$
- Számtag: $+8$
Összevont alak: **$2a + 2b + 8$**.` },
      { text: `**c)** Helyettesítsük be az $a = 5$, $b = 4$ értékeket az összevont alakba:
$$2 \\cdot 5 + 2 \\cdot 4 + 8 = 10 + 8 + 8 = 26$$` },
    ],
    answer: `a) 3k + 4; b) 2a + 2b + 8; c) 26.`,
    scoring: [
      `a) 2 pont: 1 pont a dobozban lévő mennyiség (2k + 4) felírásáért, 1 pont a helyes összevont összegért (3k + 4).`,
      `b) 2 pont: 1 pont az a-s tagok helyes összevonásáért (2a), 1 pont a b-s tagok és a konstans hibátlan megadásáért (+2b + 8).`,
      `c) 1 pont: a pontos helyettesítési érték (26) kiszámításáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Összetett kifejezés összevonása és negatív behelyettesítés (8. osztály)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Adott a következő algebrai kifejezés:
$$A = 5x^2 - 3xy + 4x - 2x^2 + 7yx - 9x + 6$$
a) Egyszerűsítsd az $A$ kifejezést az egynemű tagok összevonásával!
b) Számítsd ki az $A$ helyettesítési értékét, ha $x = -2$ és $y = \\frac{1}{2}$!
c) Milyen $y$ értéket válasszunk $x = -2$ mellett, hogy az $A$ kifejezés értéke pontosan **$0$** legyen?`,
    steps: [
      { text: `**a)** Rendezzük a tagokat betűrész szerint (figyelve, hogy $7yx = 7xy$):
- $x^2$-es tagok: $5x^2 - 2x^2 = 3x^2$
- $xy$-os tagok: $-3xy + 7xy = 4xy$
- $x$-es tagok: $4x - 9x = -5x$
- Számtag: $+6$
Tehát **$A = 3x^2 + 4xy - 5x + 6$**.` },
      { text: `**b)** Helyettesítsük be $x = -2$ és $y = \\frac{1}{2}$ értékeit zárójelekkel:
$$A = 3 \\cdot (-2)^2 + 4 \\cdot (-2) \\cdot \\frac{1}{2} - 5 \\cdot (-2) + 6$$
Számoljuk ki tagonként: $3 \\cdot 4 = 12$; $4 \\cdot (-2) \\cdot \\frac{1}{2} = -4$; $-5 \\cdot (-2) = +10$.
Így $A = 12 - 4 + 10 + 6 = 24$.` },
      { text: `**c)** Helyettesítsük be csak az $x = -2$-t az összevont alakba:
$$3 \\cdot (-2)^2 + 4 \\cdot (-2) \\cdot y - 5 \\cdot (-2) + 6 = 12 - 8y + 10 + 6 = 28 - 8y$$
Ennek kell $0$-nak lennie: $28 - 8y = 0 \\implies 8y = 28 \\implies y = \\frac{28}{8} = \\frac{7}{2} = 3{,}5$.` },
    ],
    answer: `a) 3x² + 4xy − 5x + 6; b) 24; c) y = 3,5 (vagy 7/2).`,
    scoring: [
      `a) 2 pont: az összevont alak hibátlan felírásáért (1 hiba esetén 1 pont, több hiba esetén 0 pont).`,
      `b) 2 pont: 1 pont a helyes zárójeles behelyettesítésért és előjelekért, 1 pont a helyes végeredményért (24).`,
      `c) 2 pont: 1 pont a 28 − 8y = 0 összefüggés felírásáért, 1 pont a helyes y = 3,5 érték kiszámításáért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Ha bizonytalan vagy valamelyik lépésben (például a $(-2)^2$ előjelében vagy az egynemű tagok felismerésében), lapozz vissza a Tananyag fülre!`,
  },
];
