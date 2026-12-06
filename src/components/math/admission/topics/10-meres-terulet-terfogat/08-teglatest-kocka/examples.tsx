import type { ExamType, LessonBlock } from '../../../types';
import {
  CornerCutoutSurfaceFigure,
  CuboidDimensionsFigure,
  CuboidEdgeSumFigure,
  CuboidLayerCubesFigure,
  CuboidSurfacePairsFigure,
  GluedCubeCompositeFigure,
  ScalingCubeComparisonFigure,
  WaterTankLevelFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const HAT_NYOLC: ExamType[] = ['6-osztaly', '9-osztaly'];

/**
 * 10.8 Téglatest és kocka felszíne és térfogata – KIDOLGOZOTT FELADATOK.
 */
export const teglatestExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin a téglatestet és a kockát szemléletes, kiskockás dobozos feladatokban kérdezik: meg kell mondani a lapok számát és alakját, **rétegenkénti számolással** meg kell állapítani, hány $1\\text{ cm}$-es kiskocka fér egy dobozba, vagy **hány kiskocka hiányzik** még a doboz telepakolásához.`,
    typicalTasks: [
      'Hány egyforma négyzet vagy téglalap határolja a testet?',
      'Hány kiskocka fér egy 5 × 3 × 2-es dobozba (rétegenkénti számolás)?',
      'Hány kiskockát kell még betenni egy részben teli dobozba, hogy színültig legyen?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin már pontosan kell alkalmazni a **kocka és a téglatest élösszeg-, felszín- és térfogatképletét**, felismerni a **fedél nélküli doboz** ($5$ lap) esetét, kiszámolni a **hiányzó élet** vagy a **vízszintet** adott térfogatból, valamint kiszámolni egyszerű **összerakott téglatestek** adatait.`,
    typicalTasks: [
      'Számítsd ki a zárt vagy felül nyitott téglatest felszínét ($\\text{cm}^2$-ben) és térfogatát ($\\text{cm}^3$-ben)!',
      'Mennyi a hiányzó él hossza, ha adott a térfogat és két él (vagy a $4(a+b+c)$ élösszeg)?',
      'Hány liter víz fér egy téglatest alakú akváriumba ($1\\text{ dm}^3 = 1\\text{ liter}$)?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételi egyik legfontosabb számolási feladata (#9) az **egybevágó kockákból vagy hasábokból ragasztott és kivágott testek** térfogatának és felszínének meghatározása! Használd biztosan a **6 irányú nézetet**, a **ragasztott lapok kivonását**, a **sarokkocka- és alagútkivágás** szabályát, a **$k$-szoros nagyítást** és a **folyadékszint-számítást**.`,
    typicalTasks: [
      'Határozd meg az egybevágó kiskockákból ragasztott test térfogatát és felszínét!',
      'Hogyan változik a felszín, ha egy nagy kocka sarkából, éléről, lapközepéről vagy átmenő lyukkal veszünk ki kiskockákat?',
      'Meddig ér a víz a téglatest alakú tartályban átöntés vagy elfordítás után?',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) — 5 példa ───────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Hány kiskocka fér a dobozba?',
    difficulty: 1,
    basedOn: 'Doboz kitöltése kiskockákkal (rétegenkénti számolás)',
    levels: NEGYEDIK,
    problem: `Egy téglatest alakú doboz belső méretei: $5$ kiskocka hosszú, $3$ kiskocka széles és $2$ kiskocka magas.
a) Hány kiskocka fér el az alsó rétegben?
b) Hány kiskocka fér el összesen a dobozban, ha telepakoljuk?`,
    figure: (
      <CuboidLayerCubesFigure
        cols={5}
        rows={3}
        layers={2}
        filledCols={5}
        filledRows={3}
        filledLayers={1}
        title="5 × 3 × 2-es doboz az alsó réteggel"
        footer="Az alsó sárga réteg már tele van — hány ilyen réteg fér egymás fölé?"
      />
    ),
    steps: [
      {
        text: `**a)** Az alsó rétegben $5$ oszlop és $3$ sor van, így egy rétegbe:
$$5 \\cdot 3 = \\mathbf{15\\text{ kiskocka}}$$
fér el.`,
      },
      {
        text: `**b)** Mivel a doboz $2$ kiskocka magas, pontosan $2$ ilyen réteg fér egymás fölé:
$$15 \\cdot 2 = \\mathbf{30\\text{ kiskocka}}.$$`,
      },
    ],
    answer: `a) **$15$ kiskocka** az alsó rétegben; b) összesen **$30$ kiskocka** fér a dobozba.`,
  },
  {
    type: 'example',
    title: 'Drótváz készítése kockához és téglatesthez (élösszeg)',
    difficulty: 1,
    basedOn: 'A téglatest és a kocka élei és élösszege',
    levels: HAT_NYOLC,
    problem: `Drótból készítünk testvázakat:
a) Hány centiméter drót szükséges egy $a = 8\\text{ cm}$, $b = 5\\text{ cm}$, $c = 4\\text{ cm}$ élű téglatest vázához?
b) Egy kocka drótvázához pontosan $84\\text{ cm}$ drótot használtunk fel. Mekkora ennek a kockának az éle és a térfogata?`,
    figure: <CuboidEdgeSumFigure title="Drótváz: 4(a + b + c) a téglatesthez és 12a a kockához" />,
    steps: [
      {
        text: `**a)** A téglatest minden éléből $4$ darab van:
$$K_{\\text{él}} = 4 \\cdot (8 + 5 + 4) = 4 \\cdot 17 = \\mathbf{68\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A kockának $12$ egyenlő hosszú éle van:
$$12 \\cdot a = 84 \\implies a = 84 : 12 = \\mathbf{7\\text{ cm}}.$$
A kocka térfogata: $V = 7^3 = 7 \\cdot 7 \\cdot 7 = \\mathbf{343\\text{ cm}^3}$.`,
      },
    ],
    answer: `a) **$68\\text{ cm}$** drót; b) a kocka éle **$7\\text{ cm}$**, térfogata **$343\\text{ cm}^3$**.`,
  },
  {
    type: 'example',
    title: 'Téglatest felszíne és térfogata',
    difficulty: 1,
    basedOn: 'A téglatest és a kocka felszíne',
    levels: HATODIK,
    problem: `Egy téglatest élei $a = 6\\text{ cm}$, $b = 4\\text{ cm}$ és $c = 3\\text{ cm}$.
a) Számítsd ki a téglatest **felszínét** ($A$)!
b) Számítsd ki a téglatest **térfogatát** ($V$)!`,
    figure: (
      <CuboidDimensionsFigure
        mode="cuboid"
        aLabel="a = 6 cm"
        bLabel="b = 4 cm"
        cLabel="c = 3 cm"
        title="6 cm × 4 cm × 3 cm-es téglatest"
      />
    ),
    steps: [
      {
        text: `**a)** A téglatest három különböző téglalapjának területe:
- $a \\cdot b = 6 \\cdot 4 = 24\\text{ cm}^2$,
- $a \\cdot c = 6 \\cdot 3 = 18\\text{ cm}^2$,
- $b \\cdot c = 4 \\cdot 3 = 12\\text{ cm}^2$.
Mindegyikből $2$ darab van, így a felszín:
$$A = 2 \\cdot (24 + 18 + 12) = 2 \\cdot 54 = \\mathbf{108\\text{ cm}^2}.$$`,
      },
      {
        text: `**b)** A térfogat a három él szorzata:
$$V = 6 \\cdot 4 \\cdot 3 = \\mathbf{72\\text{ cm}^3}.$$`,
      },
    ],
    answer: `a) $A = \\mathbf{108\\text{ cm}^2}$; b) $V = \\mathbf{72\\text{ cm}^3}$.`,
  },
  {
    type: 'example',
    title: 'Kocka éle a felszínéből és térfogata',
    difficulty: 1,
    basedOn: 'A téglatest és a kocka felszíne',
    levels: HAT_NYOLC,
    problem: `Egy kocka teljes felszíne $A = 150\\text{ cm}^2$.
a) Mekkora a kocka egy lapjának területe, és milyen hosszú az éle ($a$)?
b) Mekkora ennek a kockának a **térfogata** ($V$)?`,
    figure: <CuboidDimensionsFigure mode="cube" cubeEdgeLabel="a = ?" title="A = 6·a² = 150 cm² — mennyi az a él?" />,
    steps: [
      {
        text: `**a)** A kockának $6$ egybevágó négyzetlapja van, ezért egy lap területe:
$$a^2 = \\frac{150}{6} = 25\\text{ cm}^2.$$
Melyik pozitív szám négyzete $25$? Mivel $5 \\cdot 5 = 25$, az él hossza $a = \\mathbf{5\\text{ cm}}$.`,
      },
      {
        text: `**b)** A térfogat:
$$V = a^3 = 5 \\cdot 5 \\cdot 5 = \\mathbf{125\\text{ cm}^3}.$$`,
      },
    ],
    answer: `a) Egy lap **$25\\text{ cm}^2$**, az él **$5\\text{ cm}$**; b) $V = \\mathbf{125\\text{ cm}^3}$.`,
  },
  {
    type: 'example',
    title: 'Öt egybevágó kockából ragasztott test felszíne',
    difficulty: 1,
    basedOn: 'Ragasztott kockákból és hasábokból álló testek térfogata és felszíne',
    levels: NYOLCADIK,
    problem: `Öt darab $2\\text{ cm}$ élű tömör kiskockából ragasztottuk össze az alábbi saroktornyot ($2 \\times 2$-es alap, amelynek egyik hátsó helyén $2$ magas torony áll, a többi három helyen $1$-$1$ kocka).
a) Mekkora az összetett test **térfogata**?
b) Mekkora az összetett test **felszíne**?`,
    figure: (
      <GluedCubeCompositeFigure
        heights={[
          [2, 1],
          [1, 1],
        ]}
        cubeEdgeLabel="2 cm"
        title="Öt 2 cm élű kiskockából ragasztott saroktorony"
        footer="Számold meg a 6 irányból látható kis négyzeteket, vagy vond le a ragasztott lapokat!"
      />
    ),
    steps: [
      {
        text: `**a)** Egy kiskocka térfogata $V_1 = 2^3 = 8\\text{ cm}^3$. Öt kocka térfogata:
$$V = 5 \\cdot 8 = \\mathbf{40\\text{ cm}^3}.$$`,
      },
      {
        text: `**b)** Számoljuk meg a külső kis négyzetek számát **6 irányból**:
- Felülről: $4$ négyzet, alulról: $4$ négyzet.
- Elölről: $3$ négyzet, hátulról: $3$ négyzet.
- Balról: $3$ négyzet, jobbról: $3$ négyzet.
Összesen: $4 + 4 + 3 + 3 + 3 + 3 = 20$ darab $2 \\times 2\\text{ cm}$-es négyzetlap.
(Ellenőrzés ragasztással: $5$ kockának $5 \\cdot 6 = 30$ lapja lenne; $5$ ragasztás $2 \\cdot 5 = 10$ lapot tüntet el: $30 - 10 = 20$!)
Egy kis négyzet területe $2^2 = 4\\text{ cm}^2$, így a felszín:
$$A = 20 \\cdot 4 = \\mathbf{80\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) $V = \\mathbf{40\\text{ cm}^3}$; b) $A = \\mathbf{80\\text{ cm}^2}$.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) — 5 példa ───────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Mennyi kiskocka hiányzik a részben teli dobozból?',
    difficulty: 2,
    basedOn: 'Részben megtöltött doboz kiegészítése',
    levels: NEGYEDIK,
    problem: `Egy $4$ kocka hosszú, $3$ kocka széles és $2$ kocka magas dobozba már beraktunk az alsó rétegbe $2$ teljes sort ($4 \\cdot 2 = 8$ kiskockát).
Hány kiskockát kell még betennünk, hogy a doboz **teljesen megteljen**?`,
    figure: (
      <CuboidLayerCubesFigure
        cols={4}
        rows={3}
        layers={2}
        filledCols={4}
        filledRows={2}
        filledLayers={1}
        title="Hány kiskocka hiányzik még?"
        footer="Jelenleg 8 kiskocka van a 4 × 3 × 2-es dobozban."
      />
    ),
    steps: [
      {
        text: `Először számoljuk ki, hány kiskocka fér el a **teljes** dobozban:
- Egy rétegben $4 \\cdot 3 = 12$ kiskocka fér el.
- A $2$ rétegben összesen $12 \\cdot 2 = 24$ kiskocka fér el.`,
      },
      {
        text: `Mivel $8$ kiskocka már benne van a dobozban, még:
$$24 - 8 = \\mathbf{16\\text{ kiskocka}}$$
hiányzik.`,
      },
    ],
    answer: `Még **$16$ kiskockát** kell betennünk a teljes kitöltéshez.`,
  },
  {
    type: 'example',
    title: 'Fedél nélküli üvegakvárium és hiányzó él',
    difficulty: 2,
    basedOn: 'A téglatest és a kocka térfogata, hiányzó él',
    levels: HATODIK,
    problem: `Egy felül nyitott, téglatest alakú üvegakvárium alapélei $a = 5\\text{ dm}$ és $b = 3\\text{ dm}$. Az akváriumba színültig töltve pontosan **$60\\text{ liter}$** víz fér.
a) Milyen magas ($c$) az akvárium?
b) Hány $\\text{dm}^2$ üveglapból ragasztották össze ezt a **felül nyitott** akváriumot?`,
    figure: (
      <CuboidSurfacePairsFigure
        aLabel="a = 5 dm"
        bLabel="b = 3 dm"
        cLabel="c = ?"
        openTop
        title="Felül nyitott üvegakvárium hálója (5 üveglap)"
        footer="A felső lap hiányzik, így csak 1 alaplap és 4 oldallap van."
      />
    ),
    steps: [
      {
        text: `**a)** Tudjuk, hogy $60\\text{ liter} = 60\\text{ dm}^3$. A térfogat képletéből ($V = a \\cdot b \\cdot c$):
$$60 = 5 \\cdot 3 \\cdot c = 15 \\cdot c \\implies c = \\frac{60}{15} = \\mathbf{4\\text{ dm}}.$$`,
      },
      {
        text: `**b)** Mivel az akvárium teteje nyitott, csak $1$ alaplappal és $4$ oldallappal számolunk:
$$A_{\\text{nyitott}} = a \\cdot b + 2 \\cdot a \\cdot c + 2 \\cdot b \\cdot c = 5 \\cdot 3 + 2 \\cdot 5 \\cdot 4 + 2 \\cdot 3 \\cdot 4 = 15 + 40 + 24 = \\mathbf{79\\text{ dm}^2}.$$`,
      },
    ],
    answer: `a) Az akvárium magassága **$4\\text{ dm}$**; b) **$79\\text{ dm}^2$** üveg kell hozzá.`,
  },
  {
    type: 'example',
    title: 'Úszómedence kicsempézése és feltöltése (5 lap + liter)',
    difficulty: 2,
    basedOn: 'Nyitott tetejű doboz, akvárium és medence felszíne',
    levels: HAT_NYOLC,
    problem: `Egy téglatest alakú kerti medence belső méretei: $8\\text{ m}$ hosszú, $4\\text{ m}$ széles és $1{,}5\\text{ m}$ mély.
a) Hány $\\text{m}^2$ csempe szükséges a medence aljának és négy oldalfalának burkolásához?
b) Hány liter víz fér bele, ha a pereme alatt $30\\text{ cm}$-rel áll meg a vízszint?`,
    steps: [
      {
        text: `**a)** A medence teteje nyitott, ezért **$5$ lap** területét adjuk össze:
- Aljzat: $8 \\cdot 4 = 32\\text{ m}^2$.
- Két hosszabb oldalfal: $2 \\cdot (8 \\cdot 1{,}5) = 2 \\cdot 12 = 24\\text{ m}^2$.
- Két rövidebb oldalfal: $2 \\cdot (4 \\cdot 1{,}5) = 2 \\cdot 6 = 12\\text{ m}^2$.
Összesen: $32 + 24 + 12 = \\mathbf{68\\text{ m}^2}$ csempe.`,
      },
      {
        text: `**b)** A víz mélysége $30\\text{ cm} = 0{,}3\\text{ m}$-rel kevesebb a teljes mélységnél: $h = 1{,}5 - 0{,}3 = 1{,}2\\text{ m}$.
A víz térfogata:
$$V_{\\text{víz}} = 8 \\cdot 4 \\cdot 1{,}2 = 32 \\cdot 1{,}2 = 38{,}4\\text{ m}^3.$$
Mivel $1\\text{ m}^3 = 1000\\text{ liter}$, ez $38{,}4 \\cdot 1000 = \\mathbf{38\\,400\\text{ liter}}$ víz!`,
      },
    ],
    answer: `a) **$68\\text{ m}^2$** csempe; b) **$38\\,400\\text{ liter}$** víz.`,
  },
  {
    type: 'example',
    title: 'Vízszint-számítás akvárium átöntésekor',
    difficulty: 2,
    basedOn: 'Folyadékszint téglatest alakú tartályokban',
    levels: NYOLCADIK,
    problem: `Egy $40\\text{ cm}$ hosszú, $25\\text{ cm}$ széles és $30\\text{ cm}$ magas téglatest alakú akváriumban $18\\text{ cm}$ magasan áll a víz. Az összes vizet átöntjük egy másik, $30\\text{ cm} \\times 20\\text{ cm}$ alapú (és $35\\text{ cm}$ magas) üres akváriumba.
Milyen magasra emelkedik a víz az új akváriumban?`,
    figure: <WaterTankLevelFigure aLabel="a = 40 cm" bLabel="b = 25 cm" cLabel="c = 30 cm" hLabel="h = 18 cm" title="Átöntéskor a víz térfogata (18 000 cm³) változatlan marad" />,
    steps: [
      {
        text: `Számoljuk ki a víz térfogatát az első akváriumban:
$$V_{\\text{víz}} = 40 \\cdot 25 \\cdot 18 = 1000 \\cdot 18 = 18\\,000\\text{ cm}^3.$$`,
      },
      {
        text: `Az új akvárium alapterülete $T_{\\text{alap}} = 30 \\cdot 20 = 600\\text{ cm}^2$. Mivel a víz térfogata változatlan marad:
$$h' = \\frac{V_{\\text{víz}}}{T_{\\text{alap}}} = \\frac{18\\,000}{600} = \\mathbf{30\\text{ cm}}.$$
(Mivel az új akvárium $35\\text{ cm}$ magas, a víz nem folyik ki belőle!)`,
      },
    ],
    answer: `Az új akváriumban **$30\\text{ cm}$** magasan áll majd a víz.`,
  },
  {
    type: 'example',
    title: 'Élhossz háromszorozása: hány százalékkal nő a felszín és a térfogat?',
    difficulty: 2,
    basedOn: 'Kockák elvétele és az élek nagyítása',
    levels: NYOLCADIK,
    problem: `Egy kocka alakú ajándékdoboz minden élét a **$3$-szorosára** növeljük ($k = 3$).
a) Hányszorosára nő a doboz **felszíne** és **térfogata**?
b) Ha az eredeti kis doboz felszíne $24\\text{ cm}^2$ és térfogata $8\\text{ cm}^3$, mekkora lesz a nagy doboz felszíne és térfogata?`,
    figure: <ScalingCubeComparisonFigure title="k-szoros élnövelés: A → k²·A, V → k³·V" />,
    steps: [
      {
        text: `**a)** Mivel $k = 3$:
- A felszín **$k^2 = 3^2 = 9$-szeresére** nő.
- A térfogat **$k^3 = 3^3 = 27$-szeresére** nő.`,
      },
      {
        text: `**b)** Számoljuk ki az új értékeket:
$$A_{\\text{nagy}} = 9 \\cdot 24 = \\mathbf{216\\text{ cm}^2}, \\qquad V_{\\text{nagy}} = 27 \\cdot 8 = \\mathbf{216\\text{ cm}^3}.$$
(Ellenőrzés: a kis kocka éle $2\\text{ cm}$, a nagyé $6\\text{ cm}$; $6 \\cdot 6^2 = 216\\text{ cm}^2$, $6^3 = 216\\text{ cm}^3$!)`,
      },
    ],
    answer: `a) A felszín **$9$-szeresére**, a térfogat **$27$-szeresére** nő; b) $A = \\mathbf{216\\text{ cm}^2}$, $V = \\mathbf{216\\text{ cm}^3}$.`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) — 4 példa ────────────────────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Kockákból rakott doboz és többrétegű csomagolás',
    difficulty: 3,
    basedOn: 'Részben megtöltött doboz kiegészítése',
    levels: NEGYEDIK,
    problem: `Lili egy nagy dobozt pakol tele $2\\text{ cm}$ élű kiskockákkal. A doboz belső méretei: $10\\text{ cm}$ hosszú, $6\\text{ cm}$ széles és $4\\text{ cm}$ magas.
a) Hány $2\\text{ cm}$ élű kiskocka fér egymás mellé hosszában, széltében és magasságban?
b) Hány darab $2\\text{ cm}$-es kiskocka fér el összesen ebben a dobozban?`,
    steps: [
      {
        text: `**a)** Vigyázat: most nem $1\\text{ cm}$-es, hanem **$2\\text{ cm}$-es** kockákat teszünk a dobozba!
- Hosszában: $10 : 2 = 5$ kiskocka.
- Széltében: $6 : 2 = 3$ kiskocka.
- Magasságban: $4 : 2 = 2$ réteg.`,
      },
      {
        text: `**b)** Egy rétegbe $5 \\cdot 3 = 15$ kiskocka fér, és $2$ réteg van egymás felett:
$$15 \\cdot 2 = \\mathbf{30\\text{ kiskocka}}.$$`,
      },
    ],
    answer: `a) Hosszában **$5$**, széltében **$3$**, magasságban **$2$** kocka; b) összesen **$30$ kiskocka** fér bele.`,
  },
  {
    type: 'example',
    title: 'Összerakott két téglatest felszíne és térfogata',
    difficulty: 3,
    basedOn: 'Összerakott téglatestek',
    levels: HATODIK,
    problem: `Két teljesen egyforma téglatestet, amelyeknek az élei $6\\text{ cm}$, $4\\text{ cm}$ és $2\\text{ cm}$, úgy ragasztunk össze, hogy a **legnagyobb** lapjaikkal ($6\\text{ cm} \\times 4\\text{ cm}$) feküdjenek egymáson.
a) Mekkora az új téglatest térfogata?
b) Mekkora az új téglatest felszíne?`,
    steps: [
      {
        text: `**a)** Ha a két $6 \\times 4 \\times 2\\text{ cm}$-es téglatestet a $6 \\times 4$-es lapjukon egymásra tesszük, akkor az új nagy téglatest élei $6\\text{ cm}$, $4\\text{ cm}$ és $2 + 2 = 4\\text{ cm}$ lesznek!
Térfogata:
$$V = 6 \\cdot 4 \\cdot 4 = \\mathbf{96\\text{ cm}^3}.$$
(Ellenőrzés: $2 \\cdot (6 \\cdot 4 \\cdot 2) = 2 \\cdot 48 = 96\\text{ cm}^3$.)`,
      },
      {
        text: `**b)** A $6 \\times 4 \\times 4\\text{ cm}$-es nagy téglatest felszíne:
$$A = 2 \\cdot (6 \\cdot 4 + 6 \\cdot 4 + 4 \\cdot 4) = 2 \\cdot (24 + 24 + 16) = 2 \\cdot 64 = \\mathbf{128\\text{ cm}^2}.$$
(Ellenőrzés ragasztással: egy téglatest felszíne $2 \\cdot (24 + 12 + 8) = 88\\text{ cm}^2$; kettő együtt $176\\text{ cm}^2$, amiből a $2$ összeragasztott $24\\text{ cm}^2$-es lap eltűnt: $176 - 2 \\cdot 24 = 128\\text{ cm}^2$!)`,
      },
    ],
    answer: `a) $V = \\mathbf{96\\text{ cm}^3}$; b) $A = \\mathbf{128\\text{ cm}^2}$.`,
  },
  {
    type: 'example',
    title: 'Kockák elvétele egy 3 × 3 × 3-as nagy kockából',
    difficulty: 3,
    basedOn: 'Kockák elvétele és az élek nagyítása',
    levels: NYOLCADIK,
    problem: `Egy $3 \\times 3 \\times 3$-as nagy kocka, amely $3\\text{ cm}$ élű kiskockákból áll (tehát a nagy kocka éle $9\\text{ cm}$), teljes felszínét kiszámoljuk, majd **kiveszünk** belőle **egy** sarokkockát ÉS **egy** (nem a kivett sarok melletti) lapközép-kiskockát.
a) Mekkora volt az eredeti nagy kocka térfogata és felszíne?
b) Mennyi lesz a megmaradt test **térfogata** és **felszíne**?`,
    figure: <CornerCutoutSurfaceFigure title="Sarokkocka kivágása: −3 + 3 = 0 · Lapközép kivágása: −1 + 5 = +4 lap" />,
    steps: [
      {
        text: `**a)** Egy $3\\text{ cm}$ élű kiskocka térfogata $V_1 = 3^3 = 27\\text{ cm}^3$, egy lapjának területe $T_1 = 3^2 = 9\\text{ cm}^2$.
Az eredeti $9\\text{ cm}$ élű nagy kocka:
$$V_{\\text{eredeti}} = 9^3 = \\mathbf{729\\text{ cm}^3}, \\qquad A_{\\text{eredeti}} = 6 \\cdot 9^2 = 6 \\cdot 81 = \\mathbf{486\\text{ cm}^2}.$$`,
      },
      {
        text: `**b)** Összesen $2$ kiskockát vettünk ki, ezért a térfogat:
$$V_{\\text{új}} = 729 - 2 \\cdot 27 = 729 - 54 = \\mathbf{675\\text{ cm}^3}.$$
A felszín változása:
- A **sarokkocka** kivétele **nem** változtatja a felszínt ($-3 + 3 = 0$ kis lap).
- A **lapközép-kiskocka** kivételekor eltűnik $1$ külső lap, de megjelenik $5$ új belső lap, tehát $+4$ kis négyzetlapnyi növekedés történik: $+4 \\cdot 9 = +36\\text{ cm}^2$.
Így az új felszín:
$$A_{\\text{új}} = 486 + 36 = \\mathbf{522\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) $V = \\mathbf{729\\text{ cm}^3}$, $A = \\mathbf{486\\text{ cm}^2}$; b) $V_{\\text{új}} = \\mathbf{675\\text{ cm}^3}$, $A_{\\text{új}} = \\mathbf{522\\text{ cm}^2}$.`,
  },
  {
    type: 'example',
    title: 'Átmenő alagút fúrása egy 3 × 3 × 3-as nagy kockába',
    difficulty: 3,
    basedOn: 'Kivágott és összetett testek haladó feladatai',
    levels: NYOLCADIK,
    problem: `Egy $2\\text{ cm}$ élű kiskockákból összeragasztott $3 \\times 3 \\times 3$-as nagy kockán (éle $6\\text{ cm}$) a szemközti lapok közepén át egy $1 \\times 1 \\times 3$ kiskockás **átmenő alagutat** vágunk ki (tehát $3$ kiskockát távolítunk el egy egyenes vonalban).
Számítsd ki a lyukas test **térfogatát** és **felszínét**!`,
    steps: [
      {
        text: `Egy kiskocka térfogata $2^3 = 8\\text{ cm}^3$, egy lapjának területe $2^2 = 4\\text{ cm}^2$.
- **Térfogat:** a $27$ kiskockából $3$-at vettünk ki, maradt $24$ kiskocka:
$$V = 24 \\cdot 8 = \\mathbf{192\\text{ cm}^3}.$$`,
      },
      {
        text: `**Felszín:** az eredeti nagy kocka felszíne $6 \\cdot 9 = 54$ kis négyzetlap ($54 \\cdot 4 = 216\\text{ cm}^2$).
- Az alagút két végén eltűnik **$2$** külső négyzetlap ($-2$).
- Az alagút belsejében $4$ fal keletkezik, mindegyik $3$ kiskocka hosszú, azaz $4 \\cdot 3 = \\mathbf{12}$ új belső négyzetlap ($+12$).
Összesen $54 - 2 + 12 = 64$ négyzetlap, így:
$$A = 64 \\cdot 4 = \\mathbf{256\\text{ cm}^2}.$$`,
      },
    ],
    answer: `A lyukas test térfogata **$192\\text{ cm}^3$**, felszíne **$256\\text{ cm}^2$**.`,
  },

  // ── Tipikus hibák (4 mistake blokk) ───────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Különböző mértékegységeket szoroz össze',
    levels: HATODIK,
    wrong: `„Egy $2\\text{ dm}$ hosszú, $5\\text{ cm}$ széles és $4\\text{ cm}$ magas doboz térfogata $2 \\cdot 5 \\cdot 4 = 40\\text{ cm}^3$.”`,
    why: `A $2\\text{ dm}$ deciméterben van, az $5\\text{ cm}$ és $4\\text{ cm}$ pedig centiméterben! Különböző mértékegységeket tilos közvetlenül összeszorozni.`,
    right: `Mindig váltsd át az összes élt **azonos** mértékegységre ($2\\text{ dm} = 20\\text{ cm}$), és csak utána számolj: $20 \\cdot 5 \\cdot 4 = \\mathbf{400\\text{ cm}^3}$!`,
  },
  {
    type: 'mistake',
    title: 'A 2-es szorzót elfelejti a téglatest felszínénél',
    levels: HAT_NYOLC,
    wrong: `„A $6 \\times 4 \\times 3\\text{ cm}$-es téglatest felszíne $6\\cdot 4 + 6\\cdot 3 + 4\\cdot 3 = 54\\text{ cm}^2$.”`,
    why: `Ez csak $3$ különböző lap összege (alul, elöl, oldalt) — a velük szemben lévő $3$ párjuk lemaradt!`,
    right: `Zárt téglatestnél mindig szorozd meg $2$-vel: $A = 2 \\cdot 54 = \\mathbf{108\\text{ cm}^2}$!`,
  },
  {
    type: 'mistake',
    title: 'Azt hiszi, sarokkocka kivágásakor csökken a felszín',
    levels: NYOLCADIK,
    wrong: `„Kivettünk egy sarokkockát, ezért a test kisebb lett, így a felszíne is csökkent $3$ négyzetlappal.”`,
    why: `A térfogat valóban csökken $1$ kiskockányival, de a sarok helyén nyíló **három új belső lap** pontosan pótolja az eltűnt $3$ külső lapot!`,
    right: `Sarokkocka elvételekor a felszín **változatlan** ($-3 + 3 = 0$); élközépnél $+2$, lapközépnél $+4$ négyzetlappal **nő**!`,
  },
  {
    type: 'mistake',
    title: 'Élduplázáskor a térfogatot is csak duplázza',
    levels: NYOLCADIK,
    wrong: `„Ha a kocka éle kétszer akkora, akkor kétszer annyi víz fér bele.”`,
    why: `Mind a **három** irányban (hossz, szélesség, magasság) megkétszereződik az él, így a térfogat $2 \\cdot 2 \\cdot 2 = 2^3 = \\mathbf{8}$-szorosára nő!`,
    right: `$k$-szoros élhossz esetén: élösszeg $\\times k$, felszín $\\times k^2$, térfogat $\\times k^3$!`,
  },
  {
    type: 'tip',
    title: 'Hogyan ellenőrizzük a 6 irányú nézetet ragasztott testnél?',
    levels: NYOLCADIK,
    body: `Ha egy ragasztott kockaépítményben nincs híd vagy alagút (azaz minden nézetben egy összefüggő vetületet látsz), akkor **mindig igaz**, hogy az elölnézet = hátulnézet, a balnézet = jobbnézet, és a felülnézet = alulnézet! Így elég csak $3$ irányt (elöl, oldal, felül) megszámolni, és a kapott négyzetek számát **megduplázni**! (Ha van átlátásos lyuk vagy U-alakú öböl, akkor a belső rejtett oldalfalakat is add hozzá!)`,
  },

  // ── Így jöhet a felvételin (érintetlenül megőrzött exam-task blokkok) ─────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Dobozok és egységkockák (4. osztályos felvételi)',
    points: 5,
    levels: NEGYEDIK,
    problem: `Egy téglatest alakú papírdoboz belső méretei: $6$ egység hosszú, $4$ egység széles és $3$ egység magas.
a) Hány lapja, éle és csúcsa van ennek a doboznak (ha teteje is van)?
b) Hány $1$ egység élű kiskocka fér az alsó rétegbe, és hány fér el összesen a telepakolt dobozban?
c) Ha már betettünk a dobozba $32$ kiskockát, hány kiskocka hiányzik még a telepakolásához?`,
    steps: [
      {
        text: `**a)** A téglatestnek **$6$ lapja**, **$12$ éle** és **$8$ csúcsa** van.`,
      },
      {
        text: `**b)** Az alsó rétegbe $6 \\cdot 4 = \\mathbf{24}$ kiskocka fér. Mivel $3$ réteg magas a doboz, összesen $24 \\cdot 3 = \\mathbf{72}$ kiskocka fér el benne.`,
      },
      {
        text: `**c)** A hiányzó kiskockák száma: $72 - 32 = \\mathbf{40}$ kiskocka.`,
      },
    ],
    answer: `a) **$6$ lap, $12$ él, $8$ csúcs**; b) az alsó rétegbe **$24$**, összesen **$72$** kiskocka; c) **$40$ kiskocka** hiányzik.`,
    scoring: [
      `a) 1 pont: mindhárom számadat ($6, 12, 8$) helyes megadásáért.`,
      `b) 3 pont: 1 pont az alsó réteg ($24$) kiszámításáért, 2 pont a teljes darabszámért ($72$).`,
      `c) 1 pont: a $72 - 32 = 40$ kivonásért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Téglatest felszíne, térfogata és hiányzó éle (6. osztályos felvételi)',
    points: 6,
    levels: HATODIK,
    problem: `Egy téglatest alapélei $a = 8\\text{ cm}$ és $b = 5\\text{ cm}$, térfogata pedig $240\\text{ cm}^3$.
a) Számítsd ki a téglatest harmadik élének ($c$) a hosszát!
b) Számítsd ki a téglatest összes élhosszának az összegét!
c) Számítsd ki a téglatest teljes felszínét ($A$)!`,
    steps: [
      {
        text: `**a)** A térfogatból:
$$240 = 8 \\cdot 5 \\cdot c = 40 \\cdot c \\implies c = \\frac{240}{40} = \\mathbf{6\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Minden élhosszból $4$-$4$ darab van:
$$\\text{Élek összege} = 4 \\cdot (8 + 5 + 6) = 4 \\cdot 19 = \\mathbf{76\\text{ cm}}.$$`,
      },
      {
        text: `**c)** A téglatest felszíne:
$$A = 2 \\cdot (8 \\cdot 5 + 8 \\cdot 6 + 5 \\cdot 6) = 2 \\cdot (40 + 48 + 30) = 2 \\cdot 118 = \\mathbf{236\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) $c = \\mathbf{6\\text{ cm}}$; b) élek összege **$76\\text{ cm}$**; c) $A = \\mathbf{236\\text{ cm}^2}$.`,
    scoring: [
      `a) 2 pont: 1 pont a $240 = 40c$ egyenlet felírásáért, 1 pont a $c = 6\\text{ cm}$ eredményért.`,
      `b) 2 pont: 1 pont a $4 \\cdot (a + b + c)$ képletért, 1 pont a $76\\text{ cm}$ eredményért.`,
      `c) 2 pont: 1 pont a három lapterület ($40, 48, 30$) helyes kiszámításáért, 1 pont a $236\\text{ cm}^2$-ért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Ragasztott kockákból álló test térfogata és felszíne (8. osztályos felvételi 9. feladat minta)',
    points: 7,
    levels: NYOLCADIK,
    problem: `Hat darab $3\\text{ cm}$ élű, egybevágó tömör kiskockából ragasztottuk össze az alábbi lépcsős testet ($2 \\times 2$-es alap, amelynek hátsó sorában $2$ és $2$ magas oszlop, első sorában $1$ és $1$ magas oszlop áll — a két hátsó kockán van még $1$-$1$ kocka).
a) Hány $\\text{cm}^3$ ennek az összetett testnek a **térfogata**?
b) Hány $\\text{cm}^2$ a test **felszíne**?
c) Ha a testet egy nagy téglatest alakú festékesdobozba merítjük, majd kiemeljük és megszárad, hány olyan kiskocka van benne, amelynek **pontosan $4$ lapja** lett festékes?`,
    figure: (
      <GluedCubeCompositeFigure
        heights={[
          [2, 2],
          [1, 1],
        ]}
        cubeEdgeLabel="3 cm"
        title="6 db 3 cm élű kiskockából ragasztott lépcső"
        footer="Hátsó sor: 2 és 2 magas; első sor: 1 és 1 magas."
      />
    ),
    steps: [
      {
        text: `**a)** Egy kiskocka térfogata $3^3 = 27\\text{ cm}^3$. Hat kocka térfogata:
$$V = 6 \\cdot 27 = \\mathbf{162\\text{ cm}^3}.$$`,
      },
      {
        text: `**b)** Számoljuk meg a külső négyzetlapok számát **6 irányból** (nincs belső lyuk):
- Elölről: $4$ négyzet, hátulról: $4$ négyzet ($2+2$).
- Felülről: $4$ négyzet, alulról: $4$ négyzet.
- Balról: $3$ négyzet ($2+1$), jobbról: $3$ négyzet ($2+1$).
Összesen $4 + 4 + 4 + 4 + 3 + 3 = 22$ külső négyzetlap. (Ellenőrzés: $6 \\cdot 6 = 36$ lapból $7$ ragasztás van $\\implies 36 - 14 = 22$!)
Egy négyzetlap területe $3^2 = 9\\text{ cm}^2$, így a felszín:
$$A = 22 \\cdot 9 = \\mathbf{198\\text{ cm}^2}.$$`,
      },
      {
        text: `**c)** Vizsgáljuk meg mind a $6$ kiskocka ragasztott (eltakart) lapjainak számát:
- Felső hátsó $2$ kocka: mindkettőnek csak az alja és az egymás melletti oldala van ragasztva ($2$ takart lap $\\implies 6 - 2 = \\mathbf{4}$ szabad, festékes lap!).
- Alsó hátsó $2$ kocka: $3$ irányból vannak ragasztva (felfelé, előre, oldalra $\\implies 3$ takart lap $\\implies 3$ szabad, festékes lap).
- Alsó első $2$ kocka: hátra és oldalra vannak ragasztva ($2$ takart lap $\\implies 6 - 2 = \\mathbf{4}$ festékes lap!).
Tehát a felső sor $2$ kockájának és az első sor $2$ kockájának is pontosan $4$ festékes lapja van: összesen **$4$** kiskocka.`,
      },
    ],
    answer: `a) $V = \\mathbf{162\\text{ cm}^3}$; b) $A = \\mathbf{198\\text{ cm}^2}$; c) **$4$ kiskockának** lesz pontosan $4$ festékes lapja.`,
    scoring: [
      `a) 2 pont: 1 pont egy kocka térfogatáért ($27$), 1 pont a teljes térfogatért ($162\\text{ cm}^3$).`,
      `b) 3 pont: 2 pont a $22$ külső négyzetlap helyes meghatározásáért, 1 pont a $198\\text{ cm}^2$ felszínért.`,
      `c) 2 pont: 1 pont a felső hátsó $2$ kockáért, 1 pont az első sor $2$ kockájáért (összesen $4$ db).`,
    ],
  },
  {
    type: 'link',
    levels: NEGYEDIK,
    target: 'theory',
    body: `Szeretnéd átismételni a téglatest és a kocka tulajdonságait vagy a rétegenkénti számolást? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: HATODIK,
    target: 'theory',
    body: `Szeretnéd átismételni az élösszeget, a felszín- és térfogatképleteket, a nyitott dobozt vagy a vízszint számítását? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni a ragasztott kockák szabályait, a sarok- és alagút-kivágást, a nagyítást vagy a vizes tartályos feladatokat? Kattints vissza a Tananyag fülre!`,
  },
];
