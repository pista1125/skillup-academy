import type { ExamType, LessonBlock } from '../../../types';
import {
  CommutativeTranslationFigure,
  FriezePatternFigure,
  GridTranslationFigure,
  SuccessiveTranslationFigure,
  TranslationParallelogramAnglesFigure,
  VectorTranslationFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

/**
 * 8.2 Eltolás – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők karakterre pontosan a `theory.tsx` azonos szinten látható szakaszcímeire mutatnak.
 */
export const eltolasExamples: LessonBlock[] = [
  // ── Nyitó vizsgafókuszok ──────────────────────────────────────────────────
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin az eltolás tipikusan **négyzethálós rajzfeladatként** vagy **lépés-leolvasásként** jelenik meg. Meg kell tudnod adni, hányat lépett egy alakzat jobbra/balra és fel/le, illetve meg kell határoznod az új csúcsok helyét anélkül, hogy az alakzat elfordulna.`,
    typicalTasks: [
      'Olvasd le két négyzethálón álló alakzatból, hányat lépett az első jobbra/balra és fel/le!',
      'Toljuk el a háromszöget 4-gyel jobbra és 2-vel fel — hol lesznek az új csúcsai?',
      'Két egymás utáni eltolás után merre kell visszatolni az alakzatot az eredeti helyére?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin az eltolásnál egyszerre kérdeznek rá a **rácson történő eltolásra** (irány és nagyság, két lépés összevonása) és az **eltolt alakzat tulajdonságaira** (oldalhosszak, szögek, párhuzamos oldalak, illetve egy szakasz és képe közötti átfedés).`,
    typicalTasks: [
      'Határozd meg a két egymás utáni eltolást helyettesítő egyetlen eltolás irányát és lépésszámát!',
      'Mekkora lesz az eltolt háromszög oldala, szöge vagy kerülete?',
      'Mely szakaszok párhuzamosak egymással egy téglalap eltolása után?',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az eltolás **vektoros jelöléssel** és **tulajdonság-igazoló feladatokkal** szerepel: vektorösszegzés ($\\vec{v}_1 + \\vec{v}_2$), ellentett vektor ($-\\vec{v}$), párhuzamos szakaszokból adódó **paralelogramma** szögei és oldalai, valamint párhuzamos tükörtengelyek egymás utáni tükrözésének helyettesítése eltolással.`,
    typicalTasks: [
      'Két egymás utáni eltolás eredő vektorának vagy a visszaállító ellentett vektornak a megadása.',
      "Egy AB szakaszt eltolunk a v vektorral: számítsd ki az ABB'A' paralelogramma kerületét vagy szögeit!",
      'Mekkora eltolással helyettesíthető két párhuzamos egyenesre végzett egymás utáni tükrözés?',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) ──────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Eltolás leolvasása két alakzatból',
    difficulty: 1,
    basedOn: 'Az eltolás lépéseinek leolvasása',
    levels: NEGYEDIK,
    problem: `Az alábbi négyzethálón a kék $ABC$ háromszöget eltoltuk a zöld $A'B'C'$ háromszög helyére.
Olvasd le az ábráról, hány egységet lépett a háromszög **jobbra** és hányat **fel**!`,
    figure: (
      <GridTranslationFigure
        cols={9}
        rows={5}
        origPolygon={{
          points: [
            [1, 1],
            [3, 1],
            [1, 3],
          ],
          tone: 'indigo',
          vertexLabels: ['A', 'B', 'C'],
          labelOffsets: [
            [-10, 14],
            [10, 14],
            [-10, -8],
          ],
        }}
        imagePolygon={{
          points: [
            [5, 2],
            [7, 2],
            [5, 4],
          ],
          tone: 'emerald',
          vertexLabels: ["A'", "B'", "C'"],
          labelOffsets: [
            [-10, 14],
            [10, 14],
            [-10, -8],
          ],
        }}
        title="Mekkora volt az eltolás?"
        footer="Hasonlíts össze két összetartozó csúcsot (például A és A' helyét)!"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `Válasszunk ki egy összetartozó csúcspárt, például az **$A$** és az **$A'$** (bal alsó) csúcsot!`,
      },
      {
        text: `Számoljuk meg $A$-tól indulva a lépéseket $A'$-ig:
- Vízszintesen jobbra haladva az $1$-es oszloptól az $5$-ös oszlopig jutunk: $5 - 1 = \\mathbf{4}$ egység **jobbra**.
- Függőlegesen felfelé az $1$-es sortól a $2$-es sorig jutunk: $2 - 1 = \\mathbf{1}$ egység **fel**.`,
      },
      {
        text: `Ellenőrizzük a $C$ és $C'$ csúcsnál is: $C$-től $4$-et jobbra és $1$-et fel lépve pontosan $C'$-be érkezünk.`,
      },
    ],
    answer: `Az eltolás **$4$ egység jobbra** és **$1$ egység fel**.`,
  },
  {
    type: 'example',
    title: 'Eltolt szakasz hossza és iránya',
    difficulty: 1,
    basedOn: 'Az eltolt alakzat tulajdonságai',
    levels: HATODIK,
    problem: `Egy négyzethálón adott a $4\\text{ cm}$ hosszú $AB$ szakasz. Az $AB$ szakaszt eltoljuk $5$ egységgel jobbra és $2$ egységgel le, így kapjuk az $A'B'$ szakaszt.
a) Milyen hosszú az $A'B'$ szakasz?
b) Milyen viszonyban van egymással az $AB$ és az $A'B'$ egyenes?`,
    steps: [
      {
        text: `**a)** Az eltolás **távolságtartó**, tehát a szakaszok hossza nem változik meg: $A'B' = AB = \\mathbf{4\\text{ cm}}$.`,
      },
      {
        text: `**b)** Az eltolás nem forgatja el a szakaszt, ezért az $A'B'$ szakasz egyenese **párhuzamos** az $AB$ szakasz egyenesével ($A'B' \\parallel AB$). (Ha az eltolás pontosan $AB$ irányába esne, a két egyenes egybeesne.)`,
      },
    ],
    answer: `a) **$4\\text{ cm}$**; b) az $A'B'$ és az $AB$ egyenes **párhuzamos**.`,
  },
  {
    type: 'example',
    title: 'Vektorral adott eltolás tulajdonságai és fixpontok',
    difficulty: 1,
    basedOn: 'Eltolás vektorral',
    levels: NYOLCADIK,
    problem: `Egy $ABC$ háromszög oldalai $5\\text{ cm}$, $7\\text{ cm}$ és $9\\text{ cm}$, egyik szöge $62^\\circ$-os. A háromszöget eltoljuk egy $4\\text{ cm}$ hosszú $\\vec{v}$ vektorral, így kapjuk az $A'B'C'$ háromszöget.
a) Mekkora az $A'B'C'$ háromszög kerülete és a $62^\\circ$-os szög képe?
b) Hány fixpontja van ennek az eltolásnak, és mekkora a $BB'$ szakasz hossza?`,
    steps: [
      {
        text: `**a)** Mivel az eltolás egybevágósági transzformáció, **távolság- és szögtartó**:
- A képháromszög oldalai ugyanazok ($5\\text{ cm}$, $7\\text{ cm}$, $9\\text{ cm}$), tehát a kerülete $K = 5 + 7 + 9 = \\mathbf{21\\text{ cm}}$.
- A $62^\\circ$-os szög képe szintén **$62^\\circ$**.`,
      },
      {
        text: `**b)** Mivel a $\\vec{v}$ vektor hossza $4\\text{ cm} \\ne 0$, a sík minden pontja elmozdul, tehát **nincs fixpontja** ($0$ db). Minden pont pontosan a vektor hosszával mozdul el, így $BB' = \\mathbf{4\\text{ cm}}$.`,
      },
    ],
    answer: `a) Kerülete **$21\\text{ cm}$**, a szög képe **$62^\\circ$**; b) **$0$ fixpont**, és $BB' = \\mathbf{4\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Sávdísz ismétlődése eltolással',
    difficulty: 1,
    basedOn: 'Sávdíszek és periodikus minták eltolással',
    levels: HATODIK,
    problem: `Egy díszítő sávdíszen az alapmotívumot minden lépésben **$4\\text{ cm}$-rel jobbra** toljuk el (a sávdísz periódusa $4\\text{ cm}$).
a) Hány eltolási lépésre van szükség ahhoz, hogy az $1.$ motívum kezdőpontjától a $7.$ motívum kezdőpontjáig jussunk?
b) Milyen távolságra van egymástól az $1.$ és a $7.$ motívum kezdőpontja?`,
    figure: <FriezePatternFigure periodLabel="4 cm" maxWidth={420} />,
    steps: [
      {
        text: `**a)** Az $1.$ motívumtól a $2.$ motívumig $1$ lépés, a $3.$ motívumig $2$ lépés kell — általánosan a $7.$ motívumhoz:
$$7 - 1 = \\mathbf{6\\text{ eltolási lépés}}.$$`,
      },
      {
        text: `**b)** Minden eltolási lépés $4\\text{ cm}$ jobbra, ezért a teljes távolság:
$$6 \\cdot 4\\text{ cm} = \\mathbf{24\\text{ cm}}.$$`,
      },
    ],
    answer: `a) **$6$ eltolási lépés**; b) **$24\\text{ cm}$**.`,
  },
  {
    type: 'example',
    title: 'Eltolás leolvasása két egybevágó sokszögből',
    difficulty: 1,
    basedOn: 'Az eltolás leolvasása két alakzatból',
    levels: NYOLCADIK,
    problem: `A négyzethálón a kék $ABC$ háromszöget eltoltuk a zöld $A'B'C'$ háromszögbe. Az $A$ csúcs $1$ egységre van a bal széltől és $1$ egységre az alsó széltől, míg az $A'$ csúcs $6$ egységre van a bal széltől és $3$ egységre az alsó széltől.
a) Olvasd le az eltolás vízszintes és függőleges elmozdulását!
b) Ha az $ABC$ háromszög körüljárása óramutatóval ellentétes, milyen az $A'B'C'$ háromszög körüljárása?`,
    figure: (
      <GridTranslationFigure
        cols={10}
        rows={6}
        origPolygon={{
          points: [
            [1, 1],
            [4, 1],
            [2, 3],
          ],
          tone: 'indigo',
          vertexLabels: ['A', 'B', 'C'],
          labelOffsets: [
            [-10, 14],
            [10, 14],
            [0, -10],
          ],
        }}
        imagePolygon={{
          points: [
            [6, 3],
            [9, 3],
            [7, 5],
          ],
          tone: 'emerald',
          vertexLabels: ["A'", "B'", "C'"],
          labelOffsets: [
            [-10, 14],
            [10, 14],
            [0, -10],
          ],
        }}
        title="Eltolás leolvasása összetartozó csúcsokból"
        footer="Hasonlítsd össze az A és A' csúcsok helyzetét a rácsvonalakon!"
        maxWidth={420}
      />
    ),
    steps: [
      {
        text: `**a)** Hasonlítsuk össze az összetartozó $A$ és $A'$ csúcsokat:
- Vízszintesen: $6 - 1 = \\mathbf{5}$ egység **jobbra**.
- Függőlegesen: $3 - 1 = \\mathbf{2}$ egység **fel**.
(Ellenőrzés a $B$ és $B'$ csúcson is: $4 + 5 = 9$ és $1 + 2 = 3$, pontosan egyezik!)`,
      },
      {
        text: `**b)** Az eltolás **körüljárástartó** transzformáció, ezért az $A'B'C'$ háromszög körüljárása továbbra is az **óramutató járásával ellentétes** marad.`,
      },
    ],
    answer: `a) **$5$ egység jobbra és $2$ egység fel**; b) **óramutató járásával ellentétes** (változatlan).`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) ──────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Eltolt háromszög új csúcsainak meghatározása',
    difficulty: 2,
    basedOn: 'Mi az eltolás a négyzethálón?',
    levels: NEGYEDIK,
    problem: `Az ábrán a kék $ABC$ háromszöget el akarjuk tolni **$3$ egységgel jobbra** és **$2$ egységgel fel**.
a) Ha az $A$ csúcs $3$-at lép jobbra és $2$-t fel, akkor a többi csúcs mennyit lép?
b) Ha $C$-től $B$-ig a kék háromszögben $2$-t kell lépni jobbra és $2$-t le, hogyan jutsz el a zöld $C'$ csúcstól a $B'$ csúcsig?`,
    figure: (
      <GridTranslationFigure
        cols={8}
        rows={5}
        origPolygon={{
          points: [
            [1, 1],
            [3, 1],
            [1, 3],
          ],
          tone: 'indigo',
          vertexLabels: ['A', 'B', 'C'],
          labelOffsets: [
            [-10, 14],
            [10, 14],
            [-10, -8],
          ],
        }}
        stepArrows={[
          {
            from: [1, 1],
            dx: 3,
            dy: 2,
            showComponents: true,
            showRightAngle: true,
            rightLabel: '3 jobbra',
            upLabel: '2 fel',
            tone: 'rose',
            componentTone: 'amber',
          },
        ]}
        dots={[{ x: 4, y: 3, label: "A'", dx: 12, dy: -8, tone: 'emerald' }]}
        title="Hová kerül az eltolt háromszög?"
        footer="Az A' csúcs helye már látszik — innen számold ki B' és C' helyét is!"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**a)** Eltoláskor az alakzat **minden** pontja pontosan ugyanannyit mozdul el, tehát a $B$ és a $C$ csúcs is **$3$ egységgel jobbra** és **$2$ egységgel fel** lép.`,
      },
      {
        text: `**b)** Mivel az eltolás nem forgatja el és nem változtatja meg a háromszög alakját, a $C'$ csúcstól a $B'$ csúcsig pontosan ugyanúgy kell lépni, mint $C$-től $B$-ig: **$2$-t jobbra és $2$-t le**.`,
      },
    ],
    answer: `a) Mindkét másik csúcs is **$3$-at jobbra és $2$-t fel** lép; b) $C'$-től $B'$-ig **$2$-t jobbra és $2$-t le**.`,
  },
  {
    type: 'example',
    title: 'Két egymás utáni eltolás összevonása és visszaállítása',
    difficulty: 2,
    basedOn: 'Eltolás több lépésben és visszafelé',
    levels: HATODIK,
    problem: `Egy négyzetet a négyzethálón először eltolunk **$5$ egységgel jobbra** és **$1$ egységgel fel**, majd az új helyzetéből eltoljuk **$2$ egységgel balra** és **$4$ egységgel fel**.
a) Milyen **egyetlen** eltolással lehetett volna ugyanezt elérni?
b) Milyen eltolással jut vissza a négyzet a végső helyéről az eredeti kiindulási helyére?`,
    steps: [
      {
        text: `**a)** Összegezzük külön a vízszintes és külön a függőleges elmozdulásokat:
- **Vízszintesen:** $5$ jobbra, majd $2$ balra $\\Rightarrow 5 - 2 = \\mathbf{3\\text{ egység jobbra}}$.
- **Függőlegesen:** $1$ fel, majd még $4$ fel $\\Rightarrow 1 + 4 = \\mathbf{5\\text{ egység fel}}$.`,
      },
      {
        text: `**b)** A végső helyből visszafelé pontosan az ellentett irányokba kell lépni ugyanannyit: **$3$ egység balra** és **$5$ egység le**.`,
      },
    ],
    answer: `a) **$3$ egység jobbra és $5$ egység fel**; b) **$3$ egység balra és $5$ egység le**.`,
  },
  {
    type: 'example',
    title: 'Szakasz eltolása és a paralelogramma kerülete',
    difficulty: 2,
    basedOn: 'Az eltolás tulajdonságai és a párhuzamos szakaszok',
    levels: NYOLCADIK,
    problem: `Egy $6\\text{ cm}$ hosszú $AB$ szakaszt eltolunk egy $4{,}5\\text{ cm}$ hosszúságú $\\vec{v}$ vektorral, amely nem párhuzamos az $AB$ egyenesével. Az $A$ pont képe $A'$, a $B$ pont képe $B'$.
a) Milyen négyszög az $ABB'A'$? Indokold!
b) Számítsd ki az $ABB'A'$ négyszög kerületét!`,
    figure: (
      <VectorTranslationFigure
        mode="parallelogram"
        showStandaloneVector={false}
        title="Az AB szakasz és eltolt képe"
        footer="Hasonlítsd össze az AB és A'B', valamint az AA' és BB' szakaszok hosszát és állását!"
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**a)** Az eltolás tulajdonságai miatt:
- $A'B' \\parallel AB$ és $A'B' = AB = 6\\text{ cm}$,
- továbbá $\\overrightarrow{AA'} = \\overrightarrow{BB'} = \\vec{v}$, ezért $AA' \\parallel BB'$ és $AA' = BB' = 4{,}5\\text{ cm}$.
Mivel az $A, B, A'$ pontok nem esnek egy egyenesre és a szemközti oldalak párhuzamosak (és egyenlők), az $ABB'A'$ négyszög **paralelogramma**.`,
      },
      {
        text: `**b)** A paralelogramma kerülete a két szomszédos oldal összegének kétszerese:
$$K = 2 \\cdot (6 + 4{,}5) = 2 \\cdot 10{,}5 = \\mathbf{21\\text{ cm}}.$$`,
      },
    ],
    answer: `a) Az $ABB'A'$ négyszög **paralelogramma**; b) kerülete **$21\\text{ cm}$**.`,
  },
  {
    type: 'example',
    title: 'Eltolás vagy más mozgatás? Az állás vizsgálata',
    difficulty: 2,
    basedOn: 'Mit őriz meg az eltolás?',
    levels: NEGYEDIK,
    problem: `Anna rajzolt a füzetébe egy kis zászlót, amelynek a rúdja függőleges, a háromszög alakú lobogója pedig **jobbra** mutat. Ezután három új zászlót rajzolt mellé:
1. Az első zászló rúdja függőleges, a lobogója **balra** mutat.
2. A második zászló rúdja függőleges, a lobogója **jobbra** mutat, és pontosan ugyanolyan méretű.
3. A harmadik zászló rúdja **vízszintes**, a lobogója felfelé mutat.
Melyik zászló keletkezhetett **eltolással**, és miért nem a másik kettő?`,
    steps: [
      {
        text: `Az eltolás legfontosabb szabálya, hogy az alakzat **mérete, alakja és állása** is változatlan marad (nem fordul el és nem tükröződik):
- Az **1. zászló** lobogója a másik oldalra (balra) mutat, tehát **megfordult (tükröződött)** — nem eltolás!
- A **3. zászló** rúdja vízszintes lett, tehát **elfordult** — nem eltolás!`,
      },
      {
        text: `A **2. zászló** pontosan ugyanolyan méretű, és az állása is változatlan (függőleges rúd, jobbra mutató lobogó), így **egyedül a 2. zászló** keletkezhetett eltolással.`,
      },
    ],
    answer: `Csak a **2. zászló** keletkezhetett eltolással (az 1. tükröződött, a 3. elfordult).`,
  },
  {
    type: 'example',
    title: 'Paralelogramma szögeinek kiszámítása eltolással',
    difficulty: 2,
    basedOn: 'Eltolás és szögszámítás: a keletkező paralelogramma',
    levels: NYOLCADIK,
    problem: `Az $AB$ szakaszt eltoljuk egy $\\vec{v}$ vektorral az $A'B'$ szakaszba úgy, hogy $\\vec{v}$ nem párhuzamos $AB$-vel, és az $AB$ szakasz a $\\vec{v}$ vektorral **$72^\\circ$-os** szöget zár be ($\\angle BAA' = 72^\\circ$).
Számítsd ki az $ABB'A'$ négyszög összes többi belső szögét!`,
    figure: (
      <TranslationParallelogramAnglesFigure
        alphaLabel="72°"
        betaLabel="?"
        title="Szögszámítás az ABB'A' paralelogrammában"
        footer="A szemközti szögek egyenlők, a szomszédos szögek összege 180°."
        maxWidth={420}
      />
    ),
    steps: [
      {
        text: `Az eltolás tulajdonságai miatt $AB \\parallel A'B'$ és $AA' \\parallel BB'$, ezért az $ABB'A'$ négyszög **paralelogramma**.`,
      },
      {
        text: `A paralelogrammában a **szemközti szögek egyenlők**, a **szomszédos szögek összege $180^\\circ$**:
- $\\angle A'B'B = \\angle BAA' = \\mathbf{72^\\circ}$,
- $\\angle AA'B' = \\angle ABB' = 180^\\circ - 72^\\circ = \\mathbf{108^\\circ}$.
(Ellenőrzés: $72^\\circ + 108^\\circ + 72^\\circ + 108^\\circ = 360^\\circ$.)`,
      },
    ],
    answer: `$\\angle A'B'B = \\mathbf{72^\\circ}$, és $\\angle AA'B' = \\angle ABB' = \\mathbf{108^\\circ}$.`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) ───────────────────────────────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Kettős eltolás visszafejtése négyzethálón',
    difficulty: 3,
    basedOn: 'Mit őriz meg az eltolás?',
    levels: NEGYEDIK,
    problem: `Péter egy háromszöget a négyzethálón előbb eltolt **$2$-vel balra és $3$-mal fel**, aztán még **$6$-tal jobbra és $1$-gyel le**.
a) Összesen mennyit mozdult el a háromszög a kiindulási helyétől jobbra vagy balra, illetve fel vagy le?
b) Ha az egyik csúcs körül egy $2\\text{ cm}$-es és egy $3\\text{ cm}$-es oldal derékszöget zár be az eredeti háromszögben, mekkorák lesznek ezek az oldalak és a szögük a kétszeres eltolás után?`,
    steps: [
      {
        text: `**a)** Vizsgáljuk külön a két irányt:
- Vízszintesen: előbb $2$-t balra, majd $6$-ot jobbra. A $6$ jobbra legyőzi a $2$ balrát, marad $6 - 2 = \\mathbf{4}$ egység **jobbra**.
- Függőlegesen: előbb $3$-at fel, majd $1$-et le, marad $3 - 1 = \\mathbf{2}$ egység **fel**.`,
      },
      {
        text: `**b)** Mivel az eltolás minden lépésnél megőrzi az alakzat méretét és formáját, a két oldal továbbra is **$2\\text{ cm}$ és $3\\text{ cm}$** hosszú lesz, és a közbezárt szögük is pontosan **derékszög** marad.`,
      },
    ],
    answer: `a) Összesen **$4$-gyel jobbra és $2$-vel fel** mozdult el; b) az oldalak **$2\\text{ cm}$ és $3\\text{ cm}$**, szögük **derékszög** marad.`,
  },
  {
    type: 'example',
    title: 'Két alakzat átfedése és az eltolás távolsága',
    difficulty: 3,
    basedOn: 'Eltolás négyzethálón: irány és nagyság',
    levels: HATODIK,
    problem: `Egy $ABCD$ négyzet oldala $5\\text{ cm}$ hosszú, az $AB$ oldal vízszintes. A négyzetet eltoljuk az $AB$ oldal irányába (jobbra) **$3\\text{ cm}$-rel**, így kapjuk az $A'B'C'D'$ négyzetet.
a) Mekkora az $A'B'C'D'$ négyzet és az eredeti $ABCD$ négyzet közös részének (átfedésének) alakja és méretei?
b) Mennyi a közös rész területe?`,
    steps: [
      {
        text: `**a)** Mivel a négyzet $5\\text{ cm}$ széles és csak $3\\text{ cm}$-rel toltuk jobbra, az $A'$ pont $3\\text{ cm}$-re van az $A$ ponttól az $AB$ szakaszon belül! Így az $A'B$ átfedő vízszintes szakasz hossza:
$$5 - 3 = \\mathbf{2\\text{ cm}}.$$
Függőlegesen nem toltuk el a négyzetet, ezért a közös rész magassága végig $5\\text{ cm}$ marad. Tehát az átfedés egy **$2\\text{ cm} \\times 5\\text{ cm}$-es téglalap**.`,
      },
      {
        text: `**b)** A téglalap területe:
$$T = 2\\text{ cm} \\cdot 5\\text{ cm} = \\mathbf{10\\text{ cm}^2}.$$`,
      },
    ],
    answer: `a) Egy **$2\\text{ cm} \\times 5\\text{ cm}$-es téglalap**; b) területe **$10\\text{ cm}^2$**.`,
  },
  {
    type: 'example',
    title: 'Egymás utáni tükrözés párhuzamos tengelyekre és vektorösszegzés',
    difficulty: 3,
    basedOn: 'Egymás utáni eltolások és az ellentett vektor',
    levels: NYOLCADIK,
    problem: `Egy $P$ pontot először tengelyesen tükrözünk a függőleges $t_1$ egyenesre, majd a kapott $P_1$ pontot tengelyesen tükrözzük a $t_1$-gyel párhuzamos, tőle jobbra $3{,}5\\text{ cm}$ távolságra lévő $t_2$ egyenesre. Ezután a kapott $P_2$ pontot még eltoljuk a függőlegesen lefelé mutató, $5\\text{ cm}$ hosszú $\\vec{w}$ vektorral, így kapjuk a $P_3$ pontot.
a) Milyen egyetlen eltolással helyettesíthető a $t_1$-re, majd $t_2$-re történő két tükrözés?
b) Milyen messze van a $P$ ponttól a végső $P_3$ pont?`,
    figure: (
      <SuccessiveTranslationFigure
        mode="sum"
        v1Label="v (2d)"
        v2Label="w"
        sumLabel="v + w"
        title="Két merőleges lépés eredője: v + w"
        footer="Az első eltolás vízszintesen jobbra mutat (2d = 7 cm), a második függőlegesen lefelé (5 cm)."
        maxWidth={410}
      />
    ),
    steps: [
      {
        text: `**a)** Két párhuzamos tükörtengelyre ($t_1 \\parallel t_2$) végzett egymás utáni tengelyes tükrözés egy olyan eltolással egyenértékű, amely **merőleges a tengelyekre**, az első tengelytől a második felé (**jobbra**) mutat, és hossza a tengelyek távolságának kétszerese:
$$2 \\cdot 3{,}5\\text{ cm} = \\mathbf{7\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A $P \\to P_2$ eltolás vízszintesen jobbra $7\\text{ cm}$, a $P_2 \\to P_3$ eltolás pedig függőlegesen lefelé $5\\text{ cm}$. A két elmozdulás merőleges egymásra, így a $PP_3$ távolság egy derékszögű háromszög átfogója, amelyet Pitagorasz-tétellel számolunk ki:
$$PP_3 = \\sqrt{7^2 + 5^2} = \\sqrt{49 + 25} = \\sqrt{74}\\text{ cm} \\approx \\mathbf{8{,}6\\text{ cm}}.$$`,
      },
    ],
    answer: `a) A tengelyekre merőlegesen, jobbra mutató **$7\\text{ cm}$ hosszú** eltolással; b) $PP_3 = \\mathbf{\\sqrt{74}\\text{ cm}}$ (kb. $8{,}6\\text{ cm}$).`,
  },
  {
    type: 'example',
    title: 'Zárt eltoláslánc és sorrend felcserélhetősége',
    difficulty: 3,
    basedOn: 'Sorrend felcserélhetősége és ellentett eltolás',
    levels: NYOLCADIK,
    problem: `Egy $ABC$ háromszöget a négyzethálón három egymás utáni eltolással mozgatunk:
- Első eltolás ($\\vec{v}_1$): **$4$ egység jobbra, $3$ egység fel**.
- Második eltolás ($\\vec{v}_2$): **$1$ egység jobbra, $5$ egység le**.
a) Ha megcseréljük az első két eltolás sorrendjét ($\\vec{v}_2$, majd $\\vec{v}_1$), változik-e a háromszög köztes helye, illetve a két lépés utáni végső helye?
b) Milyen $\\vec{v}_3$ harmadik eltolással tér vissza a háromszög pontosan az eredeti kiindulási helyére ($\\vec{v}_1 + \\vec{v}_2 + \\vec{v}_3 = \\vec{0}$)?`,
    figure: <CommutativeTranslationFigure maxWidth={420} />,
    steps: [
      {
        text: `**a)** A köztes hely természetesen más lesz ($B_2 \\ne B_1$), de az eltolások sorrendje **felcserélhető** ($\\vec{v}_1 + \\vec{v}_2 = \\vec{v}_2 + \\vec{v}_1$), ezért a két lépés utáni **végső hely pontosan ugyanaz marad**!`,
      },
      {
        text: `**b)** Először számoljuk ki a $\\vec{v}_1 + \\vec{v}_2$ eredő eltolást komponensenként:
- Vízszintesen: $4$ jobbra $+\\, 1$ jobbra $= \\mathbf{5\\text{ egység jobbra}}$.
- Függőlegesen: $3$ fel $+\\, 5$ le $= \\mathbf{2\\text{ egység le}}$.
Ahhoz, hogy a háromszög visszatérjen az eredeti helyére, az eredő **ellentett vektorával** ($\\vec{v}_3 = -(\\vec{v}_1 + \\vec{v}_2)$) kell eltolni: **$5$ egység balra és $2$ egység fel**!`,
      },
    ],
    answer: `a) A köztes hely változik, a **végső hely nem változik**; b) $\\vec{v}_3$: **$5$ egység balra és $2$ egység fel**.`,
  },

  // ── Tipikus hibák ─────────────────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák feladatmegoldás közben' },
  {
    type: 'mistake',
    title: 'Csak az egyik csúcsot tolja el, a többit rossz irányba méri',
    levels: NEGYEDIK,
    wrong: `„Az $A$ csúcsot $3$-mal jobbra toltam, ezért az egész háromszöget az $A'$ mellé rajzolom balra.”`,
    why: `Az alakzat minden pontja ugyanarra és ugyanannyit lép! Ha a háromszög többi csúcsa az $A$ csúcstól jobbra volt, akkor $A'$-től is jobbra marad.`,
    right: `Mindig **minden egyes csúcsot külön** számolj ki ($A \\to A'$, $B \\to B'$, $C \\to C'$), vagy az $A'$ pontból pontosan ugyanabban az állásban rajzold meg az alakzatot!`,
  },
  {
    type: 'mistake',
    title: 'Eltérő eltolásvektorokkal mozdítja a szakasz két végét',
    levels: NYOLCADIK,
    wrong: `„Ha $\\vec{v}$ jobbra-fel mutat, az $A$ pontot eltolom $\\vec{v}$-vel, a $B$ pontot meg csak jobbra.”`,
    why: `Eltoláskor minden egyes ponthoz **ugyanazt a $\\vec{v}$ vektort** mérjük fel (párhuzamos, azonos irányú és azonos hosszúságú)!`,
    right: `Mindig ellenőrizd, hogy $\\overrightarrow{AA'} \\parallel \\overrightarrow{BB'}$ és $AA' = BB'$ teljesül-e!`,
  },
  {
    type: 'mistake',
    title: 'Sávdísznél a két minta közötti rést veszi periódusnak',
    levels: HATODIK,
    wrong: `„A sávdísz két zászlója között $2\\text{ cm}$ üres hely van, tehát a periódusa $2\\text{ cm}$.”`,
    why: `A periódus mindig egy motívum **azonos pontjait** (pl. bal szélétől a következő bal széléig) köti össze, tehát a motívum saját szélessége is beleszámít!`,
    right: `Mindig a **motívum szélessége + a köztük lévő rés** adja az eltolás periódusát (pl. $3\\text{ cm} + 2\\text{ cm} = \\mathbf{5\\text{ cm}}$).`,
  },
  {
    type: 'mistake',
    title: 'Ellentétes irányú eltolások hosszát összeadja',
    levels: NYOLCADIK,
    wrong: `„Ha először $6\\text{ cm}$-rel jobbra, majd $2\\text{ cm}$-rel balra tolok el egy alakzatot, az eredő eltolás $6 + 2 = 8\\text{ cm}$.”`,
    why: `A két eltolás **ellentétes irányú**, így a második eltolás részben visszahozza az alakzatot a kiindulási hely felé!`,
    right: `Ellentétes irányú eltolások hosszát mindig **kivonjuk** egymásból ($6 - 2 = \\mathbf{4\\text{ cm}}$ jobbra), és az eredő a nagyobb eltolás irányába mutat.`,
  },
  {
    type: 'tip',
    title: 'Rácslépések összeadása = gyors ellenőrzés',
    body: `Ha négyzethálós feladatban több eltolást hajtasz végre egymás után, ne rajzold meg az összes köztes alakzatot, ha nem kérik! Először add össze a **jobbra (+)** és **balra (–)** lépéseket, majd a **fel (+)** és **le (–)** lépéseket — és egyetlen lépéssel rajzold be a végső helyzetet!`,
  },

  // ── Így jöhet a felvételin ────────────────────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Eltolás a négyzethálón (4. osztályos felvételi)',
    points: 5,
    levels: NEGYEDIK,
    problem: `Az alábbi négyzethálón látható egy kék $ABCD$ téglalap ($A$ a bal alsó, $B$ a jobb alsó, $C$ a jobb felső, $D$ a bal felső sarok).
a) Hány egység széles és hány egység magas a téglalap?
b) A téglalapot eltoljuk **$4$ egységgel jobbra** és **$2$ egységgel fel**. Ha az $A$ saroktól számolod az új $A'$ helyét, hány egység távolság lesz vízszintesen az eredeti téglalap jobb oldala ($BC$) és az új téglalap bal oldala ($A'D'$) között?
c) Mivel lehet egyetlen eltolással visszahozni az új téglalapot az eredeti helyére?`,
    figure: (
      <GridTranslationFigure
        cols={9}
        rows={5}
        origPolygon={{
          points: [
            [1, 1],
            [3, 1],
            [3, 2],
            [1, 2],
          ],
          tone: 'indigo',
          vertexLabels: ['A', 'B', 'C', 'D'],
          labelOffsets: [
            [-10, 14],
            [10, 14],
            [10, -8],
            [-10, -8],
          ],
        }}
        title="Kék ABCD téglalap a négyzethálón"
        footer="Olvasd le a téglalap méreteit a rácsvonalakról!"
        maxWidth={400}
      />
    ),
    steps: [
      {
        text: `**a)** A rácskockákból leolvasható: az $AB$ oldal $3 - 1 = \\mathbf{2}$ egység széles, a $BC$ oldal $2 - 1 = \\mathbf{1}$ egység magas.`,
      },
      {
        text: `**b)** Az $A$ csúcs az $1$-es vonalon van, $4$-et jobbra lépve az $A'$ az $5$-ös vonalra kerül. Az eredeti $B$ (a jobb oldal) a $3$-as vonalon van, tehát a két téglalap között vízszintesen $5 - 3 = \\mathbf{2}$ egység rés marad.`,
      },
      {
        text: `**c)** Visszafelé minden irány az ellentettjére változik: **$4$ egységgel balra** és **$2$ egységgel le**.`,
      },
    ],
    answer: `a) **$2$ egység széles, $1$ egység magas**; b) **$2$ egység**; c) **$4$ egységgel balra, $2$ egységgel le**.`,
    scoring: [
      `a) 2 pont: 1 pont a szélesség (2 egység), 1 pont a magasság (1 egység) helyes leolvasásáért.`,
      `b) 2 pont: 1 pont az A' helyének meghatározásáért (5-ös vonal), 1 pont a köztes hézag (2 egység) kiszámításáért.`,
      `c) 1 pont: mindkét visszaállító irány és lépésszám helyes megadásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Eltolás tulajdonságai és összetett lépések (6. osztályos felvételi)',
    points: 5,
    levels: HATODIK,
    problem: `Egy derékszögű háromszög két rövidebb oldala $3\\text{ cm}$ és $4\\text{ cm}$, a leghosszabb oldala $5\\text{ cm}$. A háromszöget a négyzethálón eltoljuk **$3$ egységgel balra és $2$ egységgel fel**, majd az új helyzetéből **$7$ egységgel jobbra és $2$ egységgel le**.
a) Milyen egyetlen eltolás viszi át az eredeti háromszöget közvetlenül a végső helyére?
b) Mekkora lesz a végső háromszög kerülete, és hány fokos lesz a legnagyobb szöge?`,
    steps: [
      {
        text: `**a)** Összegezzük a két lépést irányonként:
- Vízszintesen: $3$ balra és $7$ jobbra $\\Rightarrow 7 - 3 = \\mathbf{4\\text{ egység jobbra}}$.
- Függőlegesen: $2$ fel és $2$ le $\\Rightarrow 2 - 2 = \\mathbf{0}$ (magassága nem változik!).
Tehát az egyetlen eltolás: **$4$ egység jobbra**.`,
      },
      {
        text: `**b)** Mivel az eltolás távolság- és szögtartó (egybevágó alakzatot ad), a végső háromszög oldalai továbbra is $3\\text{ cm}$, $4\\text{ cm}$ és $5\\text{ cm}$, így a kerülete:
$$K = 3 + 4 + 5 = \\mathbf{12\\text{ cm}}.$$
A háromszög derékszögű maradt, tehát legnagyobb szöge a derékszög, vagyis **$90^\\circ$**.`,
      },
    ],
    answer: `a) **$4$ egység jobbra** (függőlegesen $0$); b) kerülete **$12\\text{ cm}$**, legnagyobb szöge **$90^\\circ$**.`,
    scoring: [
      `a) 2 pont: 1 pont a vízszintes elmozdulás (4 jobbra), 1 pont a függőleges kioltás (0) megállapításáért.`,
      `b) 3 pont: 2 pont a kerület helyes kiszámításáért (12 cm), 1 pont a legnagyobb szög megadásáért (90°).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Eltolás vektorral, párhuzamos szakaszok és szögszámítás (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Az $AB$ szakasz hossza $8\\text{ cm}$. Eltoljuk egy $5\\text{ cm}$ hosszúságú $\\vec{v}$ vektorral, amely az $AB$ szakasszal $65^\\circ$-os szöget zár be ($\\angle BAA' = 65^\\circ$). Az $A$ és $B$ pontok képei $A'$ és $B'$.
a) Mekkora az $ABB'A'$ négyszög $\\angle AA'B'$ és $\\angle A'B'B$ szöge?
b) Mennyi az $ABB'A'$ négyszög kerülete?
c) Melyik vektorral kell visszatolni az $A'B'$ szakaszt az $AB$ szakaszba?`,
    steps: [
      {
        text: `**a)** Mivel $\\overrightarrow{AA'} = \\overrightarrow{BB'} = \\vec{v}$, az $ABB'A'$ négyszög **paralelogramma**:
- A szemközti szögei egyenlők: $\\angle A'B'B = \\angle BAA' = \\mathbf{65^\\circ}$.
- Az egy száron (egy oldalon) fekvő szomszédos szögek összege $180^\\circ$: $\\angle AA'B' = 180^\\circ - 65^\\circ = \\mathbf{115^\\circ}$.`,
      },
      {
        text: `**b)** A paralelogramma oldalai $AB = A'B' = 8\\text{ cm}$ és $AA' = BB' = 5\\text{ cm}$, ezért a kerülete:
$$K = 2 \\cdot (8 + 5) = \\mathbf{26\\text{ cm}}.$$`,
      },
      {
        text: `**c)** Az $A'B'$ szakaszt a **$-\\vec{v}$** ellentett vektorral (amely párhuzamos $\\vec{v}$-vel, hossza $5\\text{ cm}$, de ellentétes irányú) kell visszatolni az $AB$ szakaszba.`,
      },
    ],
    answer: `a) $\\angle AA'B' = \\mathbf{115^\\circ}$, $\\angle A'B'B = \\mathbf{65^\\circ}$; b) **$26\\text{ cm}$**; c) a **$-\\vec{v}$** ellentett vektorral.`,
    scoring: [
      `a) 3 pont: 1 pont az ABB'A' paralelogramma felismeréséért, 1 pont a 115°-os, 1 pont a 65°-os szög kiszámításáért.`,
      `b) 2 pont: 1 pont a képlet/összeadás felírásáért, 1 pont a helyes kerületért (26 cm).`,
      `c) 1 pont: az ellentett vektor (-v) megnevezéséért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Szeretnéd átismételni a szabályokat, az ábrákat vagy a villámellenőrzést? Kattints vissza a Tananyag fülre!`,
  },
];
