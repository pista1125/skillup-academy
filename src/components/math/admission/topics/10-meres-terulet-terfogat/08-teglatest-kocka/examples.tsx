import type { ExamType, LessonBlock } from '../../../types';
import {
  CuboidDimensionsFigure,
  CuboidLayerCubesFigure,
  CuboidSurfacePairsFigure,
  GluedCubeCompositeFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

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
    body: `A 6. osztályos felvételin már pontosan kell alkalmazni a **kocka és a téglatest felszín- és térfogatképletét**, felismerni a **fedél nélküli doboz** ($5$ lap) esetét, kiszámolni a **hiányzó élet** adott térfogatból vagy élösszegből, valamint kiszámolni egyszerű **összerakott téglatestek** adatait.`,
    typicalTasks: [
      'Számítsd ki a zárt vagy felül nyitott téglatest felszínét ($\\text{cm}^2$-ben) és térfogatát ($\\text{cm}^3$-ben)!',
      'Mennyi a hiányzó él hossza, ha adott a térfogat és két él (vagy a $4(a+b+c)$ élösszeg)?',
      'Hány liter víz fér egy téglatest alakú akváriumba ($1\\text{ dm}^3 = 1\\text{ liter}$)?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos központi felvételi egyik legfontosabb számolási feladata (#9) az **egybevágó kockákból vagy hasábokból ragasztott testek** térfogatának és felszínének meghatározása! Használd biztosan a **6 irányú nézetet**, a **ragasztott lapok kivonását**, a **sarokkocka kivételének** szabályát és a **folyadékszint-számítást**.`,
    typicalTasks: [
      'Határozd meg az egybevágó kiskockákból ragasztott test térfogatát és felszínét!',
      'Hogyan változik a felszín, ha egy nagy kocka sarkából, éléről vagy lapközepéről veszünk ki $1$ kiskockát?',
      'Meddig ér a víz a téglatest alakú tartályban átöntés vagy elfordítás után?',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) ──────────────────────────────────────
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
(Ellenőrzés ragasztással: $5$ kockának $5 \\cdot 6 = 30$ lapja lenne; az alapon $4$ érintkezés van és a toronynál $1$ függőleges érintkezés, az összesen $5$ ragasztás, ami $2 \\cdot 5 = 10$ lapot tüntet el: $30 - 10 = 20$!)
Egy kis négyzet területe $2^2 = 4\\text{ cm}^2$, így a felszín:
$$A = 20 \\cdot 4 = \\mathbf{80\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) $V = \\mathbf{40\\text{ cm}^3}$; b) $A = \\mathbf{80\\text{ cm}^2}$.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) ──────────────────────────────────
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
    title: 'Vízszint-számítás akvárium átöntésekor',
    difficulty: 2,
    basedOn: 'Folyadékszint téglatest alakú tartályokban',
    levels: NYOLCADIK,
    problem: `Egy $40\\text{ cm}$ hosszú, $25\\text{ cm}$ széles és $30\\text{ cm}$ magas téglatest alakú akváriumban $18\\text{ cm}$ magasan áll a víz. Az összes vizet átöntjük egy másik, $30\\text{ cm} \\times 20\\text{ cm}$ alapú (és $35\\text{ cm}$ magas) üres akváriumba.
Milyen magasra emelkedik a víz az új akváriumban?`,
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

  // ── 3. Haladó feladatok (difficulty: 3) ───────────────────────────────────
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

  // ── Tipikus hibák ─────────────────────────────────────────────────────────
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
    type: 'tip',
    title: 'Hogyan ellenőrizzük a 6 irányú nézetet ragasztott testnél?',
    levels: NYOLCADIK,
    body: `Ha egy ragasztott kockaépítményben nincs híd vagy alagút (azaz minden nézetben egy összefüggő vetületet látsz), akkor **mindig igaz**, hogy az elölnézet = hátulnézet, a balnézet = jobbnézet, és a felülnézet = alulnézet! Így elég csak $3$ irányt (elöl, oldal, felül) megszámolni, és a kapott négyzetek számát **megduplázni**! (Ha van átlátásos lyuk vagy U-alakú öböl, akkor a belső rejtett oldalfalakat is add hozzá!)`,
  },

  // ── Így jöhet a felvételin ────────────────────────────────────────────────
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
    body: `Szeretnéd átismételni a felszín- és térfogatképleteket, a nyitott dobozt vagy a hiányzó él számítását? Kattints vissza a Tananyag fülre!`,
  },
  {
    type: 'link',
    levels: NYOLCADIK,
    target: 'theory',
    body: `Szeretnéd átismételni a ragasztott kockák szabályait, a sarokkocka kivételét vagy a vizes tartályos feladatokat? Kattints vissza a Tananyag fülre!`,
  },
];
