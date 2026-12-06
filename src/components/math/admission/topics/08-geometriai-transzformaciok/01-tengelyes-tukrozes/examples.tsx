import type { ExamType, LessonBlock } from '../../../types';
import {
  AxialReflectionPrincipleFigure,
  AxisAngleCalculationFigure,
  AxisFinderPerpBisectorFigure,
  DoubleReflectionFigure,
  EverydaySymmetryFigure,
  GridReflectionFigure,
  PolygonSymmetryAxesFigure,
  SymmetricLettersFigure,
} from './figures';

const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

export const tengelyesExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    levels: NEGYEDIK,
    body: `A 4. osztályos felvételin a tengelyes tükrözés szinte mindig **négyzethálós** vagy **szimmetrikus alakzatokat, betűket felismerő** feladatként jelenik meg. Kérhetik, hogy keresd meg egy pont vagy sokszög tükörképét, számold meg a szimmetriatengelyeket, vagy egészíts ki egy félkész szimmetrikus ábrát.`,
    typicalTasks: [
      'Rajzold meg (vagy válaszd ki) a négyzethálón látható alakzat tükörképét a megadott tükörtengelyre!',
      'Melyik betűnek van pontosan egy, illetve pontosan két szimmetriatengelye?',
      'Hány szimmetriatengelye van a négyzetnek és a téglalapnak?',
    ],
  },
  {
    type: 'exam-focus',
    levels: HATODIK,
    body: `A 6. osztályos felvételin már fontos a **tükrözés pontos geometriai tulajdonságainak** ismerete (távolságtartás, szögtartás, $PP' \\perp t$, fixpontok a tengelyen), a **ferde tengelyre való tükrözés** négyzethálón, valamint a **szimmetriatengelyek számának** pontos megadása háromszögekre, négyszögekre és a körre.`,
    typicalTasks: [
      'Tükrözz egy háromszöget 45°-os (átlós) tükörtengelyre négyzethálón!',
      'Mely pontok maradnak helyben a t tengelyre való tükrözés során?',
      'Állítsd növekvő sorrendbe a megadott síkidomokat a szimmetriatengelyeik száma szerint!',
    ],
  },
  {
    type: 'exam-focus',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin a tengelyes tükrözés tulajdonságai (különösen a **szögtartás**, a **tengely felezőmerőleges szerepe**, az **ellentétes körüljárás** és a **kettős tükrözés**) mellett gyakoriak a **háromszögek és speciális négyszögek** szimmetriájára épülő **szögszámításos** és összetett gondolkodtató feladatok.`,
    typicalTasks: [
      'Számítsd ki egy deltoid vagy egyenlő szárú háromszög hiányzó szögeit a szimmetriatengely segítségével!',
      'Melyik négyszögnek van pontosan 1, 2, illetve 4 szimmetriatengelye, és melyiknek nincs?',
      'Milyen transzformáció keletkezik két párhuzamos vagy két metsző tengelyre való egymás utáni tükrözéssel?',
    ],
  },

  // ── 1. Alapfeladatok (difficulty: 1) ──────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Nyomtatott betűk szimmetriatengelyei',
    difficulty: 1,
    basedOn: 'Szimmetrikus alakzatok, betűk és szimmetriatengelyek',
    levels: NEGYEDIK,
    problem: `Nézd meg figyelmesen az alábbi nyomtatott nagybetűket: **A**, **E**, **H**, **F**, **N**!
a) Mely betűk **nem** tengelyesen szimmetrikusak?
b) Melyik betűnek van **kettő** szimmetriatengelye?`,
    figure: <SymmetricLettersFigure letters={['A', 'E', 'H', 'F', 'N']} showAxes={false} title="Vizsgálandó nagybetűk" />,
    steps: [
      {
        text: `**a)** Próbáljuk meg minden betűt képzeletben függőlegesen vagy vízszintesen félbehajtani:
- Az **A** függőlegesen félbehajtható ($1$ tengely).
- Az **E** vízszintesen félbehajtható ($1$ tengely).
- A **H** függőlegesen és vízszintesen is félbehajtható ($2$ tengely).
- Az **F** és az **N** sem függőlegesen, sem vízszintesen, sem ferdén nem hajtható úgy félbe, hogy a két fele fedje egymást.`,
      },
      {
        text: `**b)** A felsoroltak közül egyedül a **H** betűnek van két szimmetriatengelye (egy függőleges és egy vízszintes).`,
      },
    ],
    answer: `a) Az **F** és az **N** betű nem szimmetrikus; b) a **H** betűnek van $2$ szimmetriatengelye.`,
  },
  {
    type: 'example',
    title: 'Pont és távolság tengelyes tükrözéskor',
    difficulty: 1,
    basedOn: 'Tengelyes tükrözés és a tükörkép',
    levels: HATODIK,
    problem: `A $P$ pontot tükrözzük a $t$ egyenesre, így kapjuk a $P'$ pontot. A $PP'$ szakasz a $T$ pontban metszi a $t$ tengelyt, és tudjuk, hogy $PT = 3{,}8\\text{ cm}$.
a) Mekkora a $PP'$ szakasz teljes hossza?
b) Mekkora szöget zár be a $PP'$ szakasz a $t$ egyenessel?`,
    figure: (
      <AxialReflectionPrincipleFigure
        mode="point"
        distanceLeftLabel="3,8 cm"
        distanceRightLabel="?"
        title="A P pont tükrözése a t tengelyre"
      />
    ),
    steps: [
      {
        text: `**a)** A tengelyes tükrözés definíciója szerint a $t$ tengely **felezi** a $PP'$ szakaszt, vagyis $TP' = PT = 3{,}8\\text{ cm}$. Ezért:
$$PP' = PT + TP' = 3{,}8 + 3{,}8 = \\mathbf{7{,}6\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Mivel $PP' \\perp t$, a két egyenes találkozásánál **derékszög** keletkezik, vagyis **$90^\\circ$-os** szöget zárnak be.`,
      },
    ],
    answer: `a) $PP' = \\mathbf{7{,}6\\text{ cm}}$; b) **$90^\\circ$** (derékszög).`,
  },
  {
    type: 'example',
    title: 'Körüljárás és tengelyes tükrözés tulajdonságai',
    difficulty: 1,
    basedOn: 'A tengelyes tükrözés tulajdonságai és a körüljárás',
    levels: NYOLCADIK,
    problem: `Egy $ABC$ háromszög oldalai $AB = 5\\text{ cm}$, $BC = 6\\text{ cm}$, $CA = 7\\text{ cm}$, és a $\\beta$ szöge $78^\\circ$. Az $ABC$ csúcsok sorrendje az óramutató járásával **ellentétes** irányú. Tükrözzük a háromszöget egy $t$ egyenesre, így kapjuk az $A'B'C'$ háromszöget!
a) Mekkora az $A'B'$ oldal hossza és a $\\beta'$ szög nagysága?
b) Milyen az $A'B'C'$ háromszög körüljárási iránya?`,
    steps: [
      {
        text: `**a)** A tengelyes tükrözés **távolság- és szögtartó** egybevágósági transzformáció, ezért minden oldalhossz és minden belső szög változatlan marad:
$$A'B' = AB = \\mathbf{5\\text{ cm}}, \\qquad \\beta' = \\beta = \\mathbf{78^\\circ}.$$`,
      },
      {
        text: `**b)** A tengelyes tükrözés **megfordítja** a körüljárási irányt. Mivel az $ABC$ körüljárása az óramutató járásával ellentétes volt, az $A'B'C'$ tükörkép körüljárása az **óramutató járásával megegyező** lesz.`,
      },
    ],
    answer: `a) $A'B' = 5\\text{ cm}$ és $\\beta' = 78^\\circ$; b) az **óramutató járásával megegyező** (ellentétes körüljárás).`,
  },
  {
    type: 'example',
    title: 'Tükörtengely megtalálása két pontból',
    difficulty: 1,
    basedOn: 'A tükörtengely megtalálása: a szakaszfelező merőleges',
    levels: HATODIK,
    problem: `A $P$ pontot tükröztük egy ismeretlen $t$ tengelyre, így kaptuk a $P'$ pontot. A $PP'$ szakasz hossza $9\\text{ cm}$, és tudjuk, hogy egy $X$ pont rajta van a $t$ tükörtengelyen, $P$-től $6{,}5\\text{ cm}$ távolságra.
a) Hogyan nevezzük a $t$ egyenest a $PP'$ szakaszhoz viszonyítva, és milyen messze van $P$ a $t$ tengelytől?
b) Milyen messze van az $X$ pont a $P'$ ponttól?`,
    figure: <AxisFinderPerpBisectorFigure maxWidth={410} />,
    steps: [
      {
        text: `**a)** A $t$ tükörtengely pontosan a $PP'$ szakasz **felezőmerőlegese** ($PP' \\perp t$ és $PT = TP'$). Ezért a $P$ pont távolsága a $t$ tengelytől a teljes $PP'$ szakasz fele:
$$PT = \\frac{9\\text{ cm}}{2} = \\mathbf{4{,}5\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A szakaszfelező merőleges minden pontja egyenlő távolságra van a szakasz két végpontjától ($P$-től és $P'$-től). Mivel $X \\in t$, ezért:
$$XP' = XP = \\mathbf{6{,}5\\text{ cm}}.$$`,
      },
    ],
    answer: `a) A $PP'$ szakasz **felezőmerőlegese**, a $P$ pont távolsága **$4{,}5\\text{ cm}$**; b) $XP' = \\mathbf{6{,}5\\text{ cm}}$.`,
  },
  {
    type: 'example',
    title: 'Szabályos sokszögek és a kör szimmetriatengelyei',
    difficulty: 1,
    basedOn: 'Szabályos sokszögek és a kör szimmetriatengelyei',
    levels: NYOLCADIK,
    problem: `Hasonlítsd össze egy szabályos ötszög, egy szabályos tízszög és egy kör szimmetriatengelyeit!
a) Hány szimmetriatengelye van a szabályos ötszögnek és hány a szabályos tízszögnek?
b) A szabályos tízszög szimmetriatengelyei közül hány halad át két szemközti csúcson, és hány felez meg két szemközti oldalt?`,
    figure: <PolygonSymmetryAxesFigure shape="regular-pentagon" title="Szabályos ötszög: 5 szimmetriatengely" maxWidth={290} />,
    steps: [
      {
        text: `**a)** Minden szabályos $n$-szögnek pontosan $n$ szimmetriatengelye van, ezért:
- a szabályos ötszögnek **$5$**,
- a szabályos tízszögnek **$10$** szimmetriatengelye van (a körnek pedig **végtelen sok**).`,
      },
      {
        text: `**b)** Páros oldalú szabályos $n$-szög esetén a tengelyek fele csúcsokon, másik fele szemközti oldalak felezőpontjain halad át:
$$\\frac{10}{2} = \\mathbf{5}\\text{ átlós tengely (csúcs–csúcs)}, \\qquad \\frac{10}{2} = \\mathbf{5}\\text{ oldalfelező tengely}.$$`,
      },
    ],
    answer: `a) Ötszög: **$5$**, tízszög: **$10$** (kör: végtelen sok); b) **$5$** csúcson átmenő és **$5$** oldalfelező tengely.`,
  },

  // ── 2. Közepes feladatok (difficulty: 2) ──────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Háromszög csúcsainak tükrözése négyzethálón',
    difficulty: 2,
    basedOn: 'Tükörkép rajzolása négyzethálón',
    levels: NEGYEDIK,
    problem: `A négyzethálón adott a függőleges $t$ tükörtengely, és tőle balra az $ABC$ háromszög.
- Az $A$ csúcs $1$ egységre van a $t$ tengelytől balra.
- A $B$ csúcs $4$ egységre van a $t$ tengelytől balra.
- A $C$ csúcs $2$ egységre van a $t$ tengelytől balra.
Hány egységre lesz egymástól a $B$ pont és a $B'$ tükörképe, illetve melyik csúcs tükörképe kerül legközelebb a $t$ tengelyhez?`,
    figure: (
      <GridReflectionFigure
        cols={10}
        rows={6}
        axis={{ x1: 5, y1: 0, x2: 5, y2: 6 }}
        polygon={[
          [4, 4],
          [1, 3],
          [3, 1],
        ]}
        showImage={false}
        points={[
          { x: 4, y: 4, label: 'A', dx: -14, dy: -6, tone: 'indigo' },
          { x: 1, y: 3, label: 'B', dx: -14, dy: 4, tone: 'indigo' },
          { x: 3, y: 1, label: 'C', dx: -14, dy: 10, tone: 'indigo' },
        ]}
        title="Háromszög tükrözése a függőleges t tengelyre"
        footer="Számold meg minden csúcstól a t tengelyig tartó vízszintes rácslépéseket!"
      />
    ),
    steps: [
      {
        text: `Mivel a $t$ tengely függőleges, mindegyik csúcsból **vízszintesen** (merőlegesen) lépünk át a jobb oldalra:
- $A'$ a tengelytől $1$ egységre jobbra kerül.
- $B'$ a tengelytől $4$ egységre jobbra kerül.
- $C'$ a tengelytől $2$ egységre jobbra kerül.`,
      },
      {
        text: `A $B$ és a $B'$ pont közötti távolság a tengelyig és tovább vezető lépések összege:
$$4 + 4 = \\mathbf{8\\text{ egység}}.$$
A $t$ tengelyhez legközelebb az **$A'$** pont lesz (mindössze $1$ egységre).`,
      },
    ],
    answer: `A $B$ és $B'$ pont távolsága **$8$ egység**, a tengelyhez pedig **$A'$** kerül a legközelebb ($1$ egységre).`,
  },
  {
    type: 'example',
    title: 'Tükrözés 45°-os átlós tengelyre négyzethálón',
    difficulty: 2,
    basedOn: 'Tükrözés négyzethálón és szerkesztéssel',
    levels: HATODIK,
    problem: `Az alábbi négyzethálón egy átlós $t$ tükörtengelyt és egy $P$ pontot látunk. A $P$ pontból függőlegesen lefelé $3$ rácslépéssel érjük el a $t$ tengelyt.
Merre és hány rácslépést kell tennünk a $t$ tengelyen lévő ponttól, hogy megtaláljuk a $P'$ tükörképet?`,
    figure: (
      <GridReflectionFigure
        cols={7}
        rows={6}
        axis={{ x1: 0.5, y1: 0.5, x2: 5.5, y2: 5.5 }}
        points={[{ x: 2, y: 5, label: 'P', dx: -12, dy: -6, tone: 'indigo' }]}
        showImage={false}
        title="Átlós tükörtengely: merre van P'?"
      />
    ),
    steps: [
      {
        text: `Vegyük észre, hogy a $t$ tengely minden rácskocka átlóján halad át ($45^\\circ$-os szögben). A $P$ ponttól a tengely $(2; 2)$ pontjáig **függőlegesen $3$ egységet** haladtunk lefelé (vagy ami ezzel ekvivalens: $1{,}5$ kockaátlót átlósan jobbra-lefelé).`,
      },
      {
        text: `Ha a $45^\\circ$-os tükörtengelyre tükrözünk, a függőleges irányból **vízszintes irány** lesz! Így a $(2; 2)$ pontból **jobbra $3$ egységet** haladva jutunk a $P'$ ponthoz (az $(5; 2)$ rácspontba). Ellenőrzés: a $PP'$ szakasz valóban merőleges a $t$ tengelyre, és mindkét pont $1{,}5$ kockaátlóra van tőle!`,
      },
    ],
    answer: `A tengelytől **jobbra $3$ rácsegységet** kell lépni (így $P'$ a $t$-vel merőleges átló mentén túloldalra kerül).`,
  },
  {
    type: 'example',
    title: 'Szögszámítás egyenlő szárú háromszög szimmetriatengelyével',
    difficulty: 2,
    basedOn: 'Tengelyes szimmetria a szögszámításban',
    levels: NYOLCADIK,
    problem: `Az $ABC$ egyenlő szárú háromszög ($AC = BC$) szimmetriatengelye a $t$ egyenes, amely a $C$ csúcson és az $AB$ alap $T$ felezőpontján halad át. Tudjuk, hogy az $\\angle ACT$ szög nagysága **$28^\\circ$**.
a) Mekkora az $\\angle ACB$ szárszög?
b) Mekkora a háromszög $A$ csúcsánál lévő alapon fekvő $\\alpha$ szög?`,
    figure: (
      <AxisAngleCalculationFigure
        variant="isosceles-axis"
        givenLabel="28°"
        askedLabel="?"
        title="Egyenlő szárú háromszög szögszámítása"
      />
    ),
    steps: [
      {
        text: `**a)** Az egyenlő szárú háromszög $t$ szimmetriatengelye áthalad a $C$ csúcson, ezért **felezi** a $C$-nél lévő belső szöget ($\\angle ACT = \\angle BCT = 28^\\circ$). Tehát a teljes szárszög:
$$\\angle ACB = 2 \\cdot 28^\\circ = \\mathbf{56^\\circ}.$$`,
      },
      {
        text: `**b)** Mivel a $t$ tengely merőleges az $AB$ alapra ($\\angle ATC = 90^\\circ$), az $ATC$ derékszögű háromszögből azonnal adódik $\\alpha$:
$$\\alpha = 180^\\circ - 90^\\circ - 28^\\circ = \\mathbf{62^\\circ}.$$
(Ellenőrzés: a háromszög szögeinek összege $62^\\circ + 62^\\circ + 56^\\circ = 180^\\circ$.)`,
      },
    ],
    answer: `a) $\\angle ACB = \\mathbf{56^\\circ}$; b) $\\alpha = \\mathbf{62^\\circ}$.`,
  },
  {
    type: 'example',
    title: 'Számjegyek és szavak tengelyes szimmetriája',
    difficulty: 2,
    basedOn: 'Szimmetrikus alakzatok, betűk és szimmetriatengelyek',
    levels: NEGYEDIK,
    problem: `Nézd meg a szabályos nyomtatott számjegyeket: **0, 1, 3, 5, 8**, valamint a nagybetűvel írt szavakat: **AHA, BED, PAP**!
a) Melyik számjegynek van pontosan **$2$** szimmetriatengelye?
b) Melyik szó szimmetrikus **vízszintes** tükörtengelyre, és melyik **függőleges** tükörtengelyre?`,
    figure: <EverydaySymmetryFigure maxWidth={410} />,
    steps: [
      {
        text: `**a)** A számjegyek közül:
- A **0** és a **8** függőlegesen is és vízszintesen is félbehajtható ($2$ szimmetriatengely).
- A **3**-nak csak $1$ vízszintes szimmetriatengelye van; az **1**-nek és az **5**-nek nincs.`,
      },
      {
        text: `**b)** Vizsgáljuk meg a szavakat:
- A **BED** minden betűje (B, E, D) vízszintes tengelyre szimmetrikus, ezért a teljes **BED** szó **vízszintes** tengelyre szimmetrikus!
- Az **AHA** középső betűje (H) és a szélső azonos betűi (A–A) is függőlegesen szimmetrikusak, így az **AHA** szó **függőleges** tengelyre szimmetrikus!
- A **PAP** nem szimmetrikus, mert a P betű tükörképe fordított P.`,
      },
    ],
    answer: `a) A **0** és a **8** számjegynek; b) vízszintesre a **BED**, függőlegesre az **AHA** szimmetrikus.`,
  },
  {
    type: 'example',
    title: 'Szakasz tükrözése tengelyre: metszéspont és fixpont',
    difficulty: 2,
    basedOn: 'Pont, szakasz és alakzat szerkesztése tengelyre',
    levels: NYOLCADIK,
    problem: `Az $AB$ szakasz hossza $10\\text{ cm}$, és a $t$ tükörtengely a szakaszt egy $M$ pontban metszi úgy, hogy $AM = 3{,}5\\text{ cm}$. Tükrözzük az $AB$ szakaszt a $t$ tengelyre, így kapjuk az $A'B'$ szakaszt!
a) Melyik pont marad helyben a tükrözés során, és mekkora az $MB'$ szakasz hossza?
b) Ha az $AB$ szakasz $32^\\circ$-os szöget zár be a $t$ tengellyel, mekkora hegyesszöget zár be egymással az $AB$ és az $A'B'$ egyenes?`,
    steps: [
      {
        text: `**a)** Mivel az $M$ pont rajta van a $t$ tükörtengelyen, $M$ **fixpont** ($M' = M$). Az eredeti szakaszon $MB = AB - AM = 10 - 3{,}5 = 6{,}5\\text{ cm}$. A távolságtartás miatt:
$$MB' = M'B' = MB = \\mathbf{6{,}5\\text{ cm}}.$$`,
      },
      {
        text: `**b)** A szögtartás miatt a tükörkép $A'B'$ egyenes is pontosan $32^\\circ$-os szöget zár be a $t$ tengellyel annak túloldalán (a $t$ tengely a szögfelezőjük). Ezért az $AB$ és $A'B'$ egyenesek által bezárt hegyesszög:
$$2 \\cdot 32^\\circ = \\mathbf{64^\\circ}.$$`,
      },
    ],
    answer: `a) Az **$M$ pont** marad helyben, $MB' = \\mathbf{6{,}5\\text{ cm}}$; b) **$64^\\circ$**.`,
  },

  // ── 3. Haladó feladatok (difficulty: 3) ───────────────────────────────────
  { type: 'section', title: 'Haladó feladatok' },
  {
    type: 'example',
    title: 'Tükrözés olyan tengelyre, amely metszi az alakzatot',
    difficulty: 3,
    basedOn: 'Tükörkép rajzolása négyzethálón',
    levels: NEGYEDIK,
    problem: `Egy téglalap alakú lap két szomszédos oldala $6$ egység és $4$ egység hosszú. A függőleges $t$ tükörtengely pontosan áthalad a téglalap belsején: a téglalap bal oldali széle $2$ egységre van a $t$ tengelytől balra, a jobb oldali széle pedig $4$ egységre van tőle jobbra.
Ha az egész téglalapot tükrözzük a $t$ tengelyre, mekkora lesz az **eredeti téglalap és a tükörképe együttes (összeillesztett) alakzatának** vízszintes szélessége?`,
    steps: [
      {
        text: `Nézzük meg, hova kerül a két függőleges oldal tükrözés után:
- A bal oldali szél ($2$ egységre balra) tükrözve **$2$ egységre jobbra** kerül.
- A jobb oldali szél ($4$ egységre jobbra) tükrözve **$4$ egységre balra** kerül!`,
      },
      {
        text: `Így az egyesített alakzat bal oldalon $4$ egységig ér el a tengelytől balra, jobb oldalon pedig $4$ egységig ér el a tengelytől jobbra. A teljes vízszintes szélesség ezért:
$$4 + 4 = \\mathbf{8\\text{ egység}}.$$`,
      },
    ],
    answer: `Az együttes alakzat vízszintes szélessége **$8$ egység** lesz.`,
  },
  {
    type: 'example',
    title: 'Szimmetriatengelyek száma és összehasonlítása',
    difficulty: 3,
    basedOn: 'A tengelyes tükrözés tulajdonságai és a szimmetriatengelyek száma',
    levels: HATODIK,
    problem: `Az alábbi öt síkidom közül válaszd ki, mennyi a szimmetriatengelyeik számának **összege**:
1. Egy olyan téglalap, amelynek oldalai $4\\text{ cm}$ és $7\\text{ cm}$.
2. Egy olyan háromszög, amelynek minden oldala $5\\text{ cm}$.
3. Egy olyan háromszög, amelynek oldalai $6\\text{ cm}$, $6\\text{ cm}$ és $4\\text{ cm}$.
4. Egy négyzet.
5. Egy olyan háromszög, amelynek oldalai $3\\text{ cm}$, $4\\text{ cm}$ és $5\\text{ cm}$.`,
    steps: [
      {
        text: `Határozzuk meg külön-külön minden síkidom szimmetriatengelyeinek számát:
1. Nem négyzet téglalap ($4 \\neq 7$): **$2$** szimmetriatengely.
2. Szabályos háromszög ($5\\text{ cm}, 5\\text{ cm}, 5\\text{ cm}$): **$3$** szimmetriatengely.
3. Egyenlő szárú háromszög ($6\\text{ cm}, 6\\text{ cm}, 4\\text{ cm}$): **$1$** szimmetriatengely.
4. Négyzet: **$4$** szimmetriatengely.
5. Általános (három különböző oldalú) háromszög: **$0$** szimmetriatengely.`,
      },
      {
        text: `Adjuk össze az öt értéket:
$$2 + 3 + 1 + 4 + 0 = \\mathbf{10}.$$`,
      },
    ],
    answer: `A szimmetriatengelyek számának összege **$10$**.`,
  },
  {
    type: 'example',
    title: 'Deltoid és kettős tükrözés szögszámítása',
    difficulty: 3,
    basedOn: 'Tengelyesen szimmetrikus háromszögek és négyszögek',
    levels: NYOLCADIK,
    problem: `Egy $ABCD$ deltoid szimmetriatengelye az $AC$ átló. Tudjuk, hogy $\\angle DAB = 70^\\circ$, $\\angle BCD = 46^\\circ$, és az átlók metszéspontja $M$.
a) Mekkora az $\\angle ABC$ és az $\\angle ADC$ szög?
b) Mekkora szögei vannak az $ABM$ háromszögnek?`,
    steps: [
      {
        text: `**a)** A deltoid $AC$ szimmetriatengelyére a $B$ és a $D$ csúcs egymás tükörképe, ezért $\\angle ABC = \\angle ADC$. A négyszög belső szögeinek összege $360^\\circ$, így:
$$\\angle ABC = \\angle ADC = \\frac{360^\\circ - (70^\\circ + 46^\\circ)}{2} = \\frac{244^\\circ}{2} = \\mathbf{122^\\circ}.$$`,
      },
      {
        text: `**b)** Az $AC$ szimmetriatengely:
- **felezi** a $\\angle DAB$ szöget, tehát $\\angle MAB = \\frac{70^\\circ}{2} = \\mathbf{35^\\circ}$;
- **merőlegesen** metszi a $BD$ átlót, tehát $\\angle AMB = \\mathbf{90^\\circ}$.
Ebből a harmadik szög az $ABM$ derékszögű háromszögben:
$$\\angle ABM = 180^\\circ - 90^\\circ - 35^\\circ = \\mathbf{55^\\circ}.$$`,
      },
    ],
    answer: `a) $\\angle ABC = \\angle ADC = \\mathbf{122^\\circ}$; b) az $ABM$ háromszög szögei **$35^\\circ$, $55^\\circ$ és $90^\\circ$**.`,
  },
  {
    type: 'example',
    title: 'Két párhuzamos és két metsző tükörtengely hatása',
    difficulty: 3,
    basedOn: 'Két egymás utáni tengelyes tükrözés',
    levels: NYOLCADIK,
    problem: `Egy $F$ alakzatot két egymás utáni tengelyes tükrözéssel viszünk át az $F_2$ alakzatba.
a) Az első esetben a $t_1$ és $t_2$ tengelyek párhuzamosak, és távolságuk $4{,}5\\text{ cm}$. Milyen egyetlen transzformációval egyenértékű a két tükrözés, és mekkora a távolsága?
b) A második esetben a $t_1$ és $t_2$ tengelyek az $O$ pontban $35^\\circ$-os szögben metszik egymást. Milyen egyetlen transzformációt kapunk, és mi történik az $F$ alakzat körüljárási irányával?`,
    figure: <DoubleReflectionFigure mode="intersecting" maxWidth={420} />,
    steps: [
      {
        text: `**a)** Két párhuzamos tengelyre ($t_1 \\parallel t_2$) végzett egymás utáni tükrözés a tengelyekre merőleges irányú **eltolás**, amelynek nagysága a tengelyek távolságának kétszerese:
$$2 \\cdot 4{,}5\\text{ cm} = \\mathbf{9\\text{ cm}}.$$`,
      },
      {
        text: `**b)** Két $\\varphi = 35^\\circ$-os szögben metsző tengelyre végzett egymás utáni tükrözés az $O$ metszéspont körüli **$2\\varphi$ szögű elforgatás**:
$$2 \\cdot 35^\\circ = \\mathbf{70^\\circ}.$$
Mivel a körüljárási irány mindkét tükrözésnél megfordul, kétszeres megfordulás után **helyreáll** (megegyezik az eredeti $F$ alakzat körüljárásával).`,
      },
    ],
    answer: `a) **$9\\text{ cm}$-es eltolás** a tengelyekre merőlegesen; b) $O$ körüli **$70^\\circ$-os elforgatás**, **változatlan** körüljárással.`,
  },

  // ── Tipikus hibák ─────────────────────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A szimmetrikus két betűt összekeveri az eltolással',
    levels: NEGYEDIK,
    wrong: `„A P betűt ha jobbra eltolom, ugyanolyan P betűt kapok, tehát tükörszimmetrikus.”`,
    why: `Tengelyes tükrözéskor a bal és jobb oldal **megfordul** (mintha tükörbe nézne)! A **P** betű tükörképe egy fordított (balra néző) P, ezért nem fedi önmagát.`,
    right: `Mindig képzeld el, hogy **félbehajtod** a lapot a tengely mentén: csak akkor szimmetrikus, ha a két fél pontosan összeillik.`,
  },
  {
    type: 'mistake',
    title: 'A deltoid mindkét átlóját szimmetriatengelynek veszi',
    levels: NYOLCADIK,
    wrong: `„A deltoidnak $2$ szimmetriatengelye van, mindkét átlója.”`,
    why: `Általános deltoid esetén csak a két egyforma oldal találkozását összekötő **egyik** átló szimmetriatengely; a másik átló két oldalán lévő két-két oldal hossza eltér!`,
    right: `Az általános deltoidnak pontosan **$1$** szimmetriatengelye van; csak akkor van $2$ tengelye, ha mind a négy oldala egyenlő (azaz **rombusz**).`,
  },
  {
    type: 'mistake',
    title: 'Összekeveri a pont tengelytől való távolságát a két pont távolságával',
    levels: HATODIK,
    wrong: `„Ha a $P$ pont $5\\text{ cm}$-re van a $t$ tükörtengelytől, akkor a $P'$ tükörképe $5\\text{ cm}$-re van $P$-től.”`,
    why: `A $5\\text{ cm}$ csak a **tengelyig** mért távolság ($PT = 5\\text{ cm}$), de a $P'$ pont a tengely túloldalán még ugyanannyira van ($TP' = 5\\text{ cm}$)!`,
    right: `A pont és a tükörképe közötti távolság mindig a tengelytől mért távolság **kétszerese**: $PP' = 2 \\cdot 5 = \\mathbf{10\\text{ cm}}$.`,
  },
  {
    type: 'mistake',
    title: 'Két metsző tengely szögét nem szorozza meg kettővel',
    levels: NYOLCADIK,
    wrong: `„Ha $t_1$ és $t_2$ $45^\\circ$-os szöget zárnak be, a két tükrözés együtt $45^\\circ$-os elforgatás.”`,
    why: `Az első tükrözés megkétszerezi a pont és $t_1$ közötti szöget, a második pedig a $t_2$-hez viszonyított szöget — a kettő összege mindig a tengelyek bezárt szögének **kétszerese**!`,
    right: `Két $\\varphi$ szögű metsző tengelyre tükrözés mindig **$2\\varphi$** szögű elforgatás (tehát $45^\\circ$ esetén $2 \\cdot 45^\\circ = \\mathbf{90^\\circ}$-os elforgatás).`,
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés szerkesztésnél és rácson',
    levels: HATODIK,
    body: `Miután megrajzoltad az alakzat tükörképét, ellenőrizd két gyors próbával:
1. A megfelelő csúcsokat ($A$ és $A'$) összekötve minden szakasz **merőleges** a $t$ tengelyre?
2. A két tengelyen átívelő megfelelő oldal ($AB$ és $A'B'$) pontosan **egyenlő hosszú**?`,
  },

  // ── Így jöhet a felvételin ────────────────────────────────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Négyzethálós tükrözés és szimmetriatengelyek (4. osztályos felvételi)',
    points: 5,
    levels: NEGYEDIK,
    problem: `a) Az alábbi betűk közül írd ki azokat, amelyeknek **pontosan egy** szimmetriatengelyük van: **C, F, H, L, T, X, Z**!
b) Egy négyzethálón a függőleges $t$ tükörtengelytől balra egy négyzet egyik csúcsa $3$ egységre, a legtávolabbi csúcsa pedig $6$ egységre van a $t$ tengelytől. Milyen messze lesz egymástól a legtávolabbi csúcs és annak a tükörképe?
c) Hány szimmetriatengelye van egy $5\\text{ cm}$ oldalú négyzetnek?`,
    steps: [
      {
        text: `**a)** Vizsgáljuk meg egyenként a betűket:
- **C**: $1$ vízszintes szimmetriatengely.
- **F, L, Z**: $0$ szimmetriatengely.
- **H, X**: $2$ szimmetriatengely (függőleges és vízszintes).
- **T**: $1$ függőleges szimmetriatengely.
Tehát a pontosan egy tengellyel rendelkezők: **C** és **T**.`,
      },
      {
        text: `**b)** A legtávolabbi csúcs $6$ egységre van balra a $t$ tengelytől, így a tükörképe $6$ egységre kerül jobbra. A két pont közötti távolság:
$$6 + 6 = \\mathbf{12\\text{ egység}}.$$`,
      },
      {
        text: `**c)** Minden négyzetnek **$4$ szimmetriatengelye** van ($2$ oldalfelező egyenes és $2$ átló).`,
      },
    ],
    answer: `a) **C, T**; b) **$12$ egység**; c) **$4$** szimmetriatengely.`,
    scoring: [
      `a) 2 pont: 1 pont a C-ért, 1 pont a T-ért (helytelen plusz betű esetén pontlevonás).`,
      `b) 2 pont: 1 pont a tükörkép távolságának meghatározásáért (6 egység jobbra), 1 pont a teljes távolságért (12 egység).`,
      `c) 1 pont: a négyzet 4 szimmetriatengelyének helyes megadásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Szerkesztési tulajdonságok és szimmetriatengelyek (6. osztályos felvételi)',
    points: 6,
    levels: HATODIK,
    problem: `Egy $A$, $B$, $C$ csúcsú háromszög oldalai $AB = 5\\text{ cm}$, $BC = 5\\text{ cm}$ és $AC = 6\\text{ cm}$.
a) Hány szimmetriatengelye van ennek a háromszögnek, és melyik csúcson halad át?
b) Tükrözzük az $ABC$ háromszöget egy olyan $t$ egyenesre, amely áthalad a $C$ csúcson, de az $A$ és $B$ pont nincs rajta. Mely csúcsok maradnak helyben a tükrözés során?
c) Ha az $A$ pont távolsága a $t$ tengelytől $2{,}4\\text{ cm}$, mekkora az $AA'$ szakasz hossza, és milyen szöget zár be a $t$ egyenessel?`,
    steps: [
      {
        text: `**a)** Mivel pontosan két oldala egyenlő ($AB = BC = 5\\text{ cm}$, $AC = 6\\text{ cm}$), ez egy **egyenlő szárú háromszög**, amelynek alapja az $AC$ oldal. Így **$1$ szimmetriatengelye** van, és ez a két egyenlő szár találkozásánál lévő **$B$ csúcson** halad át.`,
      },
      {
        text: `**b)** Tengelyes tükrözésnél kizárólag a $t$ tükörtengelyen lévő pontok maradnak helyben. Mivel csak a $C$ csúcs van rajta $t$-n, **csak a $C$ csúcs marad helyben** ($C' = C$).`,
      },
      {
        text: `**c)** A $t$ tengely merőlegesen felezi az $AA'$ szakaszt, ezért:
$$AA' = 2 \\cdot 2{,}4 = \\mathbf{4{,}8\\text{ cm}},$$
és az $AA'$ szakasz **$90^\\circ$-os** (derékszöget) zár be a $t$ egyenessel.`,
      },
    ],
    answer: `a) **$1$ szimmetriatengely**, a **$B$ csúcson** halad át; b) csak a **$C$ csúcs**; c) $AA' = \\mathbf{4{,}8\\text{ cm}}$, és **$90^\\circ$-os** szöget zár be $t$-vel.`,
    scoring: [
      `a) 2 pont: 1 pont a szimmetriatengelyek számára (1), 1 pont a B csúcs megnevezésére.`,
      `b) 1 pont: kizárólag a C csúcs helyben maradásának felismeréséért.`,
      `c) 3 pont: 2 pont az AA' = 4,8 cm kiszámításáért, 1 pont a 90°-os (merőleges) szög megadásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Szimmetrikus négyszögek és szögszámítás (8. osztályos felvételi)',
    points: 6,
    levels: NYOLCADIK,
    problem: `Egy tengelyesen szimmetrikus $ABCD$ négyszögről tudjuk, hogy az $AC$ átlója a szimmetriatengelye, $AB = AD = 6\\text{ cm}$, $CB = CD = 9\\text{ cm}$, és a tengely a $C$ csúcsnál lévő szöget két $26^\\circ$-os részre osztja.
a) Mi a négyszög pontos neve, és hány szimmetriatengelye van?
b) Mekkora a négyszög $\\angle BCD$ szöge?
c) Ha $\\angle BAD = 84^\\circ$, mekkora a négyszög $B$ csúcsánál lévő belső szöge ($\\angle ABC$)?`,
    steps: [
      {
        text: `**a)** Két-két szomszédos oldala egyenlő ($AB = AD = 6\\text{ cm}$ és $CB = CD = 9\\text{ cm}$), de a két pár hossza különböző ($6 \\neq 9$), ezért ez egy **deltoid**, és pontosan **$1$ szimmetriatengelye** van (az $AC$ átló).`,
      },
      {
        text: `**b)** Az $AC$ szimmetriatengely felezi a $C$-nél lévő szöget, így:
$$\\angle BCD = 2 \\cdot 26^\\circ = \\mathbf{52^\\circ}.$$`,
      },
      {
        text: `**c)** Mivel a $B$ és a $D$ csúcs egymás tükörképe az $AC$ tengelyre, $\\angle ABC = \\angle ADC$. A négyszög belső szögeinek összege $360^\\circ$:
$$\\angle ABC = \\frac{360^\\circ - (84^\\circ + 52^\\circ)}{2} = \\frac{224^\\circ}{2} = \\mathbf{112^\\circ}.$$`,
      },
    ],
    answer: `a) **Deltoid**, **$1$** szimmetriatengelye van; b) $\\angle BCD = \\mathbf{52^\\circ}$; c) $\\angle ABC = \\mathbf{112^\\circ}$.`,
    scoring: [
      `a) 2 pont: 1 pont a deltoid pontos megnevezéséért, 1 pont a szimmetriatengelyek számáért (1).`,
      `b) 1 pont: a C-nél lévő teljes szög (52°) kiszámításáért.`,
      `c) 3 pont: 1 pont a tükörszimmetria (∠ABC = ∠ADC) használatáért, 1 pont a 360°-os szögösszeg felírásáért, 1 pont a helyes végeredményért (112°).`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Szeretnéd átismételni a tükörszimmetria szabályait, a betűk és síkidomok szimmetriatengelyeit vagy a szögszámítási trükköket? Kattints vissza a Tananyag fülre!`,
  },
];
