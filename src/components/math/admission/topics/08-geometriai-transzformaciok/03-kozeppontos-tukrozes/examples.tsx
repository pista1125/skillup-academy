import type { LessonBlock } from '../../../types';
import {
  CentralAngleAlternateFigure,
  CentralFixLinesFigure,
  CentralLettersSymmetryFigure,
  CentralQuizGridFigure,
  CentralReflectionPointFigure,
  CentralReflectionTriangleFigure,
  CentralSegmentParallelogramFigure,
  CentralSymmetryShapesFigure,
  ParallelogramSymmetryFigure,
  TwoPerpendicularAxesFigure,
} from './figures';

/**
 * 8.3 Középpontos tükrözés, középpontos szimmetria – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mezőnek karakterre pontosan egyeznie kell a `theory.tsx` egyik szakaszcímével!
 */
export const kozeppontosExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi felvételin a **középpontos tükrözés és középpontos szimmetria** önállóan és más geometriai témákba ágyazva is előkerül: négyzethálós tükörkép-rajzolásnál, szimmetrikus síkidomok (és betűk) válogatásánál, váltószöges szögszámításnál, valamint **paralelogrammák**, **rombuszok** és **téglalapok** oldal-, szög- és átlószámításánál.`,
    typicalTasks: [
      'Pont vagy sokszög középpontos tükörképének megkeresése négyzethálón (lépésszámlálással)',
      'Két pontból vagy két szakaszból a tükrözés középpontjának (felezőpont) meghatározása',
      'Tengelyesen és/vagy középpontosan szimmetrikus alakzatok és nagybetűk felismerése, négyes besorolása',
      'Paralelogramma szögeinek, oldalainak és átlóinak kiszámítása a középpontos szimmetria alapján',
      'Szögszámítás és szakaszszámítás párhuzamos képszakaszok és két merőleges tükörtengely segítségével',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Pont és szakasz középpontos tükrözése négyzethálón',
    difficulty: 1,
    basedOn: 'A középpontos tükrözés fogalma és szerkesztése',
    problem: `Az ábrán látható négyzethálón adott a $P$ és a $Q$ pont, valamint az $O$ középpont. Tükrözd a $PQ$ szakaszt az $O$ pontra!
a) Hány egységet kell lépned $P$-ből $O$-ba, és hova kerül a $P'$ tükörkép?
b) Hová kerül a $Q'$ pont, és milyen hosszú lesz a $P'Q'$ szakasz a $PQ$ szakaszhoz képest?`,
    figure: (
      <CentralQuizGridFigure
        cols={10}
        rows={6}
        center={[5, 3]}
        segments={[{ from: [2, 2], to: [4, 1], color: '#4f46e5', width: 2.8 }]}
        points={[
          { pos: [2, 2], label: 'P', color: '#4f46e5', dx: -10, dy: 14 },
          { pos: [4, 1], label: 'Q', color: '#4f46e5', dx: 0, dy: -10 },
        ]}
        title="PQ szakasz tükrözése az O középpontra"
        footer="Használd a négyzethálós lépésszámlálást!"
      />
    ),
    steps: [
      {
        text: `**a) A $P$ pont tükrözése:** A négyzethálón $P$-ből az $O$ középpontba **3 egységet jobbra** és **1 egységet lefelé** lépve jutunk el.
Ugyanezt a lépést ismételjük meg $O$-ból kiindulva: még **3-at jobbra** és **1-et lefelé**! Így a $P'$ pont a jobb oldali $(8; 4)$ rácspontra kerül.`,
      },
      {
        text: `**b) A $Q$ pont tükrözése és a kép tulajdonsága:** $Q$-ból $O$-ba **1 egység jobbra** és **2 egység lefelé** vezet.
$O$-ból még **1-et jobbra** és **2-t lefelé** lépve kapjuk a $Q'$ pontot a $(6; 5)$ rácsponton.
A középpontos tükrözés távolságtartó, ezért **$P'Q' = PQ$** (és $P'Q' \\parallel PQ$).`,
        figure: (
          <CentralQuizGridFigure
            cols={10}
            rows={6}
            center={[5, 3]}
            segments={[
              { from: [2, 2], to: [4, 1], color: '#4f46e5', width: 2.8 },
              { from: [8, 4], to: [6, 5], color: '#7c3aed', width: 2.8 },
              { from: [2, 2], to: [8, 4], color: '#64748b', dashed: true, width: 1.3 },
              { from: [4, 1], to: [6, 5], color: '#64748b', dashed: true, width: 1.3 },
            ]}
            points={[
              { pos: [2, 2], label: 'P', color: '#4f46e5', dx: -10, dy: 14 },
              { pos: [4, 1], label: 'Q', color: '#4f46e5', dx: 0, dy: -10 },
              { pos: [8, 4], label: "P'", color: '#7c3aed', dx: 12, dy: 12 },
              { pos: [6, 5], label: "Q'", color: '#7c3aed', dx: -10, dy: 14 },
            ]}
            title="A kész tükörkép: P′Q′ ∥ PQ és P′Q′ = PQ"
          />
        ),
      },
    ],
    answer: `a) $P$-ből $O$-ba 3 jobbra, 1 le; innen tovább ugyanennyivel kapjuk $P'$-t. b) $Q$-ból $O$-ba 1 jobbra, 2 le, így $Q'$ ugyanekkora lépéssel tovább van; $P'Q' = PQ$.`,
  },
  {
    type: 'example',
    title: 'Középpontosan szimmetrikus síkidomok válogatása',
    difficulty: 1,
    basedOn: 'Középpontosan szimmetrikus alakzatok',
    problem: `Az alábbi hat síkidom közül válaszd ki azokat, amelyek **középpontosan szimmetrikusak**, és mindegyiknél nevezd meg a szimmetriaközéppont helyét!
*(1) Szabályos ötszög, (2) Rombusz, (3) Deltoid, (4) Szabályos hatszög, (5) Egyenlő szárú trapéz, (6) Kör.*`,
    figure: (
      <CentralSymmetryShapesFigure
        mode="single"
        shape="rhombus"
        showDiagonals
        showRightAngles
        title="Példa négyszögre: rombusz az átlóival"
        footer="Gondold végig 180°-os elforgatással mind a hat alakzatra!"
      />
    ),
    steps: [
      {
        text: `**1. Képzeljük el a $180^\\circ$-os elforgatást:** Egy alakzat pontosan akkor középpontosan szimmetrikus, ha egy alkalmas $O$ pont körül $180^\\circ$-kal elforgatva önmagát fedi le.`,
      },
      {
        text: `**2. Vizsgáljuk meg egyenként a hat alakzatot:**
- **(1) Szabályos ötszög:** páratlan ($5$) oldalszámú $\\implies$ **NEM** középpontosan szimmetrikus.
- **(2) Rombusz:** paralelogramma $\\implies$ **IGEN**, középpontja a két átló metszéspontja.
- **(3) Deltoid:** tengelyesen szimmetrikus, de az egyik csúccsal szemben különböző hosszúságú szárak állnak $\\implies$ **NEM** középpontosan szimmetrikus.
- **(4) Szabályos hatszög:** páros ($6$) oldalszámú $\\implies$ **IGEN**, középpontja a főátlók metszéspontja.
- **(5) Egyenlő szárú trapéz:** $180^\\circ$-kal elforgatva a hosszabb alap kerül felülre $\\implies$ **NEM** középpontosan szimmetrikus.
- **(6) Kör:** **IGEN**, szimmetriaközéppontja a kör középpontja.`,
      },
    ],
    answer: `Középpontosan szimmetrikus: **(2) rombusz** (átlók metszéspontja), **(4) szabályos hatszög** (főátlók metszéspontja), **(6) kör** (kör középpontja).`,
  },
  {
    type: 'example',
    title: 'A tükrözés középpontjának megkeresése négyzethálón',
    difficulty: 1,
    basedOn: 'A középpontos tükrözés fogalma és szerkesztése',
    problem: `A négyzethálón adott az $A(1; 5)$ pont és középpontos tükörképe, az $A'(9; 1)$ pont (oszlop; sor).
a) Határozd meg a tükrözés $O$ középpontjának helyét a rácson!
b) Ugyanerre az $O$ középpontra tükrözve hova kerül a $B(3; 2)$ pont tükörképe, $B'$?`,
    figure: (
      <CentralQuizGridFigure
        cols={10}
        rows={6}
        segments={[{ from: [1, 5], to: [9, 1], color: '#64748b', dashed: true, width: 1.5 }]}
        points={[
          { pos: [1, 5], label: 'A', color: '#4f46e5', dx: -10, dy: 12 },
          { pos: [9, 1], label: "A'", color: '#7c3aed', dx: 12, dy: -8 },
          { pos: [3, 2], label: 'B', color: '#059669', dx: -10, dy: -8 },
        ]}
        title="Keresd meg az O középpontot A és A' alapján!"
        footer="O mindig az AA' szakasz felezőpontja"
      />
    ),
    steps: [
      {
        text: `**a) $O$ megkeresése felezéssel:** $A(1; 5)$-ből $A'(9; 1)$-be **$8$ egységet jobbra** ($9 - 1 = 8$) és **$4$ egységet felfelé** ($5 - 1 = 4$) lépünk.
Ennek pontosan a fele **$4$ jobbra, $2$ fel**:
$$O = (1 + 4;\\ 5 - 2) = \\mathbf{(5; 3)}$$`,
      },
      {
        text: `**b) $B(3; 2)$ tükrözése $O(5; 3)$-ra:** $B$-ből $O$-ba **$2$ jobbra, $1$ le** vezet.
$O$-ból még **$2$-t jobbra, $1$-et le** lépve kapjuk $B'$-t:
$$B' = (5 + 2;\\ 3 + 1) = \\mathbf{(7; 4)}$$`,
      },
    ],
    answer: `a) $O(5; 3)$; b) $B'(7; 4)$.`,
  },
  {
    type: 'example',
    title: 'Fixpont és fix egyenesek felismerése középpontos tükrözésnél',
    difficulty: 1,
    basedOn: 'A középpontos tükrözés tulajdonságai',
    problem: `Az $O$ pontra vonatkozó középpontos tükrözés során vizsgáljuk meg az alábbi három állítást, és döntsük el róluk, hogy **IGAZ** vagy **HAMIS**!
a) Ha egy $f$ egyenes átmegy az $O$ ponton, akkor az $f$ egyenes képe önmaga ($f' = f$).
b) Az $O$ ponton átmenő $f$ egyenesnek minden pontja fixpont.
c) Ha egy $e$ egyenes nem megy át $O$-n, akkor az $e$ és $e'$ egyeneseknek nincs közös pontjuk.`,
    figure: (
      <CentralFixLinesFigure
        title="Fix egyenes (f) és párhuzamos képegyenes (e')"
        footer="Döntsd el a három állítás igazságértékét az ábra segítségével!"
      />
    ),
    steps: [
      {
        text: `**a) IGAZ:** Az $O$-n átmenő $f$ egyenes minden $Q$ pontjának $O$-ra vett tükörképe is az $f$ egyenesen fekszik (mivel $Q, O, Q'$ egy egyenesen vannak), tehát az egész egyenes önmagára képződik ($f' = f$).`,
      },
      {
        text: `**b) HAMIS:** Csak maga az **$O$ középpont** fixpont! Az $f$ egyenes többi pontja elmozdul az $O$ túloldalára ($Q \\mapsto Q'$, ahol $Q' \\ne Q$).`,
      },
      {
        text: `**c) IGAZ:** Ha $e$ nem megy át $O$-n, akkor $e' \\parallel e$, és $e'$ az $O$ másik oldalán fekszik, tehát két különböző párhuzamos egyenesről van szó — metszéspontjuk (közös pontjuk) nincs.`,
      },
    ],
    answer: `a) IGAZ; b) HAMIS (csak $O$ fixpont); c) IGAZ ($e' \\parallel e$ és nem esnek egybe).`,
  },
  {
    type: 'example',
    title: 'Nagybetűk és síkidomok négyes szimmetria-besorolása',
    difficulty: 1,
    basedOn: 'Középpontos és tengelyes szimmetria összehasonlítása',
    problem: `Sorold be a következő $6$ alakzatot/nyomtatott nagybetűt a négy szimmetria-kategóriába (*csak tengelyes*, *csak középpontos*, *mindkettő*, *egyik sem*):
**Z, X, M, P, téglalap, egyenlő szárú háromszög.**`,
    figure: (
      <CentralLettersSymmetryFigure
        title="Emlékeztető a négy szimmetria-kategóriához"
        footer="Próbáld ki fejben a tükörtengelyt és a 180°-os elforgatást is!"
      />
    ),
    steps: [
      {
        text: `**Vizsgáljuk meg sorban mind a hat elemet:**
- **Z:** $180^\\circ$-kal elforgatva ugyanaz a Z betű, de nincs szimmetriatengelye $\\implies$ **csak középpontos**.
- **X:** vízszintes és függőleges tükörtengelye is van, és $180^\\circ$-ra önmagába fordul $\\implies$ **mindkettő**.
- **M:** függőleges tükörtengelye van, de fejjel lefelé W lesz belőle $\\implies$ **csak tengelyes**.
- **P:** sem tükörtengelye, sem szimmetriaközéppontja nincs $\\implies$ **egyik sem**.
- **Téglalap:** $2$ szimmetriatengelye és $1$ szimmetriaközéppontja van $\\implies$ **mindkettő**.
- **Egyenlő szárú háromszög:** $1$ szimmetriatengelye van (ha nem szabályos), de háromszögként nem lehet középpontos $\\implies$ **csak tengelyes**.`,
      },
    ],
    answer: `Csak tengelyes: **M, egyenlő szárú háromszög**; csak középpontos: **Z**; mindkettő: **X, téglalap**; egyik sem: **P**.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Derékszögű háromszög középpontos tükrözése: szögek és oldalak',
    difficulty: 2,
    basedOn: 'A középpontos tükrözés tulajdonságai',
    problem: `Az $\\triangle ABC$ derékszögű háromszögben $\\sphericalangle BAC = 90^\\circ$, $\\sphericalangle ABC = 38^\\circ$, és $AB = 6\\text{ cm}$. A háromszöget tükrözzük az $O$ középpontra, így kapjuk az $\\triangle A'B'C'$ háromszöget.
a) Hány fokos az $\\sphericalangle A'C'B'$ szög?
b) Mekkora az $A'B'$ oldal hossza, és milyen helyzetű az $AB$ oldalhoz képest?
c) Azonos vagy ellentétes-e a $\\triangle A'B'C'$ körüljárási iránya az $\\triangle ABC$-ével?`,
    figure: (
      <CentralReflectionTriangleFigure
        variant="right-triangle"
        showConstruction
        showRightAngles
        angleB="38°"
        sideAB="6 cm"
        sideA1B1="?"
        angleC1="?"
        title="Derékszögű háromszög tükörképe az O pontra"
        footer="Használd a távolság-, szög- és körüljárástartást!"
      />
    ),
    steps: [
      {
        text: `**a)** Először számoljuk ki az eredeti $\\triangle ABC$ háromszög $C$-nél lévő szögét:
$$\\sphericalangle ACB = 90^\\circ - 38^\\circ = 52^\\circ$$
Mivel a középpontos tükrözés **szögtartó**, a képszög is ugyanekkora:
$$\\sphericalangle A'C'B' = \\sphericalangle ACB = \\mathbf{52^\\circ}$$`,
      },
      {
        text: `**b)** A középpontos tükrözés **távolságtartó**, ezért **$A'B' = AB = 6\\text{ cm}$**.
Továbbá bármely szakasz középpontos tükörképe **párhuzamos** az eredeti szakasszal: **$A'B' \\parallel AB$**.`,
      },
      {
        text: `**c)** Mivel a középpontos tükrözés megegyezik az $O$ körüli $180^\\circ$-os forgatással, **megtartja a körüljárási irányt** (tehát **azonos** a körüljárásuk).`,
      },
    ],
    answer: `a) $\\sphericalangle A'C'B' = 52^\\circ$; b) $A'B' = 6\\text{ cm}$ és $A'B' \\parallel AB$; c) azonos körüljárásúak.`,
  },
  {
    type: 'example',
    title: 'Paralelogramma szögei és átlói a középpontos szimmetriából',
    difficulty: 2,
    basedOn: 'A paralelogramma tulajdonságai középpontos szimmetriából',
    problem: `Az $ABCD$ paralelogramma két átlójának metszéspontja $O$. Tudjuk, hogy $\\sphericalangle DAB = 64^\\circ$, $AO = 5{,}5\\text{ cm}$ és $BD = 9\\text{ cm}$.
a) Hány fokos a paralelogramma többi belső szöge ($\\sphericalangle ABC$, $\\sphericalangle BCD$, $\\sphericalangle CDA$)?
b) Mekkora az $AC$ átló és a $BO$ félátló hossza?`,
    figure: (
      <ParallelogramSymmetryFigure
        showDiagonals
        showDiagTicks
        angleA="64°"
        angleB="?"
        angleC="?"
        labelAO="5,5 cm"
        title="ABCD paralelogramma az O szimmetriaközépponttal"
        footer="O felezi az átlókat, a szemközti szögek pedig egymás tükörképei"
      />
    ),
    steps: [
      {
        text: `**a) Szögek:** Az $O$-ra való középpontos szimmetria miatt a szemközti szögek egymás tükörképei, így egyenlők:
$$\\sphericalangle BCD = \\sphericalangle DAB = \\mathbf{64^\\circ}$$
A szomszédos szögek összege $180^\\circ$, ezért:
$$\\sphericalangle ABC = \\sphericalangle CDA = 180^\\circ - 64^\\circ = \\mathbf{116^\\circ}$$`,
      },
      {
        text: `**b) Átlók:** A középpontos szimmetria miatt $O$ mindkét átló felezőpontja:
- $AC = 2 \\cdot AO = 2 \\cdot 5{,}5 = \\mathbf{11\\text{ cm}}$
- $BO = BD : 2 = 9 : 2 = \\mathbf{4{,}5\\text{ cm}}$`,
      },
    ],
    answer: `a) $\\sphericalangle BCD = 64^\\circ$, $\\sphericalangle ABC = \\sphericalangle CDA = 116^\\circ$; b) $AC = 11\\text{ cm}$, $BO = 4{,}5\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Párhuzamos egyenesek távolsága és szakasz képe',
    difficulty: 2,
    basedOn: 'Szakaszok és egyenesek képe: párhuzamos és egyenlő szakaszok',
    problem: `Az $e$ egyenesen felvesszük az $AB = 7\\text{ cm}$ hosszú szakaszt. Az $O$ pont az $e$ egyenestől $4{,}2\\text{ cm}$ távolságra van. Tükrözzük az $e$ egyenest és az $AB$ szakaszt az $O$ pontra ($e'$ és $A'B'$)!
a) Milyen messze van egymástól az $e$ és az $e'$ egyenes?
b) Mekkora az $ABA'B'$ négyszög területe?`,
    figure: (
      <CentralSegmentParallelogramFigure
        showParallelogramEdges
        labelAB="7 cm"
        labelA1B1="7 cm"
        title="AB szakasz tükrözése O-ra: az ABA′B′ paralelogramma"
        footer="Az e és e' párhuzamos egyenesek távolsága a paralelogramma magassága!"
      />
    ),
    steps: [
      {
        text: `**a) Az $e$ és $e'$ egyenesek távolsága:** Mivel $O$ nincs rajta az $e$ egyenesen, $e' \\parallel e$, és mindkettő $4{,}2\\text{ cm}$-re van $O$-tól a két ellentétes oldalon:
$$d(e, e') = 2 \\cdot 4{,}2\\text{ cm} = \\mathbf{8{,}4\\text{ cm}}$$`,
      },
      {
        text: `**b) Az $ABA'B'$ paralelogramma területe:** Az $ABA'B'$ négyszög paralelogramma, amelynek $AB = 7\\text{ cm}$ oldalához tartozó magassága pontosan a két párhuzamos oldal ($e$ és $e'$) távolsága, vagyis $m = 8{,}4\\text{ cm}$:
$$T = AB \\cdot m = 7 \\cdot 8{,}4 = \\mathbf{58{,}8\\text{ cm}^2}$$`,
      },
    ],
    answer: `a) $8{,}4\\text{ cm}$; b) $58{,}8\\text{ cm}^2$.`,
  },
  {
    type: 'example',
    title: 'Szögszámítás váltószögekkel középpontos tükrözés után',
    difficulty: 2,
    basedOn: 'Szögszámítás és szakaszszámítás középpontos tükrözéssel',
    problem: `Az $AB$ szakaszt tükrözzük a nem rajta lévő $O$ pontra, így kapjuk az $A'B'$ szakaszt. Tudjuk, hogy $\\sphericalangle OAB = 34^\\circ$, $\\sphericalangle OBA = 68^\\circ$ és $AB = 8\\text{ cm}$.
a) Hány fokos az $\\sphericalangle OA'B'$ és az $\\sphericalangle A'OB'$ szög?
b) Ha $OA = 5\\text{ cm}$ és $OB = 4\\text{ cm}$, mekkora az $\\triangle OA'B'$ háromszög kerülete?`,
    figure: (
      <CentralAngleAlternateFigure
        angleA="34°"
        angleA1="?"
        angleB="68°"
        angleO="?"
        labelAB="8 cm"
        labelA1B1="?"
        title="Szögszámítás az OAB és OA′B′ háromszögekben"
        footer="Használd a váltószögeket és a középpontos tükrözés egybevágóságát!"
      />
    ),
    steps: [
      {
        text: `**a) Szögek:** Mivel $AB \\parallel A'B'$ és az $AA'$ egyenes metszi őket, az $\\sphericalangle OA'B'$ és az $\\sphericalangle OAB$ **váltószögek** (és a tükrözés szögtartása miatt is egyenlők):
$$\\sphericalangle OA'B' = \\sphericalangle OAB = \\mathbf{34^\\circ}$$
Az $\\triangle OAB$ háromszög belső szögeinek összege $180^\\circ$, így:
$$\\sphericalangle AOB = 180^\\circ - (34^\\circ + 68^\\circ) = 180^\\circ - 102^\\circ = 78^\\circ$$
Csúcsszögek (és szögtartás) miatt $\\sphericalangle A'OB' = \\sphericalangle AOB = \\mathbf{78^\\circ}$.`,
      },
      {
        text: `**b) Az $\\triangle OA'B'$ kerülete:** A középpontos tükrözés távolságtartó, ezért $OA' = OA = 5\\text{ cm}$, $OB' = OB = 4\\text{ cm}$ és $A'B' = AB = 8\\text{ cm}$:
$$K = 5 + 4 + 8 = \\mathbf{17\\text{ cm}}$$`,
      },
    ],
    answer: `a) $\\sphericalangle OA'B' = 34^\\circ$, $\\sphericalangle A'OB' = 78^\\circ$; b) $K = 17\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Két merőleges tengelyre való egymás utáni tükrözés',
    difficulty: 2,
    basedOn: 'Középpontos tükrözés mint 180°-os forgatás és két merőleges tengelyes tükrözés',
    problem: `A koordináta-rendszerben adott a $P(-4; 3)$ pont. Először tükrözzük $P$-t az $y$-tengelyre ($P_1$), majd $P_1$-et az $x$-tengelyre ($P'$).
a) Add meg a $P_1$ és a $P'$ pont koordinátáit!
b) Melyik egyetlen transzformáció viszi át közvetlenül $P$-t $P'$-be?
c) Mekkora a $PP'$ szakasz hossza, ha $OP = 5$ egység?`,
    figure: (
      <TwoPerpendicularAxesFigure
        title="Egymás utáni tükrözés az y- és az x-tengelyre"
        footer="Az y-tengely és az x-tengely merőleges egymásra, metszéspontjuk az O origó"
      />
    ),
    steps: [
      {
        text: `**a) A két tükrözés lépésenként:**
- Az $y$-tengelyre tükrözve az első koordináta előjele fordul meg: $P(-4; 3) \\mapsto P_1\\mathbf{(4; 3)}$.
- Az $x$-tengelyre tükrözve a második koordináta előjele fordul meg: $P_1(4; 3) \\mapsto P'\\mathbf{(4; -3)}$.`,
      },
      {
        text: `**b) Egyetlen transzformáció:** Mivel a két tengely merőleges egymásra és az $O(0; 0)$ origóban metszi egymást, a két tengelyes tükrözés együtt pontosan az **$O(0; 0)$ origóra vonatkozó középpontos tükrözés** (vagyis az $O$ körüli $180^\\circ$-os forgatás).`,
      },
      {
        text: `**c) A $PP'$ távolság:** Mivel $O$ a $PP'$ szakasz felezőpontja és $OP = 5$ egység:
$$PP' = 2 \\cdot OP = 2 \\cdot 5 = \\mathbf{10\\text{ egység}}$$`,
      },
    ],
    answer: `a) $P_1(4; 3)$, $P'(4; -3)$; b) origóra való középpontos tükrözés ($180^\\circ$-os forgatás); c) $PP' = 10$ egység.`,
  },

  // ── Összetettebb feladatok (difficulty: 3) ─────────────────
  { type: 'section', title: 'Összetettebb feladatok' },
  {
    type: 'example',
    title: 'Szakasz tükrözése középpontra és a keletkező négyszög vizsgálata',
    difficulty: 3,
    basedOn: 'Szakaszok és egyenesek képe: párhuzamos és egyenlő szakaszok',
    problem: `Adott egy $AB$ szakasz és egy az egyenesén kívüli $O$ pont. Tükrözzük az $AB$ szakaszt az $O$ pontra, a tükörkép legyen $A'B'$. Tudjuk, hogy $OA = 5\\text{ cm}$, $OB = 5\\text{ cm}$ és $OA \\perp OB$.
a) Milyen különleges négyszög az $ABA'B'$ négyszög? Indokold középpontos szimmetriával!
b) Mekkora az $AA'$ és $BB'$ átlók hossza?`,
    figure: (
      <CentralSegmentParallelogramFigure
        showParallelogramEdges
        showRightAngleAtO
        labelAB="AB"
        labelA1B1="A'B'"
        title="OA = OB = 5 cm és OA ⊥ OB"
        footer="Nézd meg az AA′ és BB′ átlók hosszát és szögét az O pontban!"
      />
    ),
    steps: [
      {
        text: `**a) A négyszög típusa:** Mivel $A'$ az $A$, $B'$ pedig a $B$ középpontos tükörképe az $O$ pontra, az $O$ pont **felezi az $AA'$ és a $BB'$ átlókat**, tehát az $ABA'B'$ négyszög biztosan **paralelogramma** (szimmetriaközéppontja $O$).
Továbbá $OA = OB = 5\\text{ cm}$ miatt $AA' = 2 \\cdot 5 = 10\\text{ cm}$ és $BB' = 2 \\cdot 5 = 10\\text{ cm}$ — vagyis az átlók **egyenlők**.
Ráadásul $OA \\perp OB$ miatt az átlók **merőlegesek** is egymásra!
Egy olyan paralelogramma, amelynek átlói egyenlők és merőlegesek is egymásra, pontosan **négyzet**.`,
      },
      {
        text: `**b) Az átlók hossza:**
$$AA' = 2 \\cdot OA = 10\\text{ cm}, \\qquad BB' = 2 \\cdot OB = 10\\text{ cm}$$`,
      },
    ],
    answer: `a) Az $ABA'B'$ négyszög **négyzet**, mert átlói felezik egymást, egyenlők és merőlegesek. b) $AA' = BB' = 10\\text{ cm}$.`,
  },
  {
    type: 'example',
    title: 'Paralelogramma hiányzó csúcsának és szögének meghatározása',
    difficulty: 3,
    basedOn: 'A paralelogramma tulajdonságai középpontos szimmetriából',
    problem: `Egy $ABCD$ paralelogramma két szomszédos csúcsa és az átlók $O$ metszéspontja látható a négyzethálón: $A$ és $B$ adott, valamint $O$. Emellett tudjuk, hogy a paralelogramma két szomszédos belső szöge közül az egyik $36^\\circ$-kal nagyobb a másiknál.
a) Határozd meg a $C$ és $D$ csúcsok helyét a négyzethálón középpontos tükrözéssel!
b) Hány fokosak a paralelogramma belső szögei?`,
    figure: (
      <CentralQuizGridFigure
        cols={10}
        rows={6}
        center={[5, 3]}
        segments={[{ from: [2, 4], to: [6, 4], color: '#4f46e5', width: 2.6 }]}
        points={[
          { pos: [2, 4], label: 'A', color: '#4f46e5', dx: -10, dy: 14 },
          { pos: [6, 4], label: 'B', color: '#4f46e5', dx: 12, dy: 14 },
        ]}
        title="ABCD paralelogramma adott A, B csúcsai és O középpontja"
        footer="C az A, D pedig a B tükörképe az O pontra!"
      />
    ),
    steps: [
      {
        text: `**a) $C$ és $D$ megszerkesztése:**
- $A$-ból $O$-ba: **3 jobbra, 1 fel** $\\implies$ $O$-ból ugyanennyivel tovább kapjuk $C$-t (**8 oszlop, 2. sor**).
- $B$-ből $O$-ba: **1 balra, 1 fel** $\\implies$ $O$-ból ugyanennyivel tovább kapjuk $D$-t (**4 oszlop, 2. sor**).`,
        figure: (
          <CentralQuizGridFigure
            cols={10}
            rows={6}
            center={[5, 3]}
            polygon={[
              [2, 4],
              [6, 4],
              [8, 2],
              [4, 2],
            ]}
            segments={[
              { from: [2, 4], to: [8, 2], color: '#64748b', dashed: true, width: 1.4 },
              { from: [6, 4], to: [4, 2], color: '#64748b', dashed: true, width: 1.4 },
            ]}
            points={[
              { pos: [2, 4], label: 'A', color: '#4f46e5', dx: -10, dy: 14 },
              { pos: [6, 4], label: 'B', color: '#4f46e5', dx: 12, dy: 14 },
              { pos: [8, 2], label: 'C', color: '#7c3aed', dx: 12, dy: -8 },
              { pos: [4, 2], label: 'D', color: '#7c3aed', dx: -10, dy: -8 },
            ]}
            title="A teljes ABCD paralelogramma"
          />
        ),
      },
      {
        text: `**b) A belső szögek kiszámítása:** A paralelogramma két szomszédos szögének összege $180^\\circ$. Legyen a kisebbik szög $x$, ekkor a nagyobbik $x + 36^\\circ$:
$$x + (x + 36^\\circ) = 180^\\circ \\implies 2x = 144^\\circ \\implies x = 72^\\circ$$
A nagyobb szög $72^\\circ + 36^\\circ = 108^\\circ$. A középpontos szimmetria miatt a szemközti szögek megegyeznek, így a szögek: **$72^\\circ, 108^\\circ, 72^\\circ, 108^\\circ$**.`,
      },
    ],
    answer: `a) $C$ az $A$, $D$ a $B$ középpontos tükörképe $O$-ra; b) a paralelogramma szögei $72^\\circ, 108^\\circ, 72^\\circ, 108^\\circ$.`,
  },
  {
    type: 'example',
    title: 'Rombusz és téglalap felismerése átlók és szimmetria alapján',
    difficulty: 3,
    basedOn: 'Középpontos és tengelyes szimmetria összehasonlítása',
    problem: `Egy $ABCD$ négyszög középpontosan szimmetrikus az átlói $O$ metszéspontjára, és pontosan $2$ szimmetriatengelye van.
a) Melyik két négyszögtípus jöhet szóba?
b) Tudjuk továbbá, hogy az átlói merőlegesek egymásra ($AC \\perp BD$), és $AC = 12\\text{ cm}$, $BD = 16\\text{ cm}$. Mekkora a négyszög oldala és területe?`,
    figure: (
      <CentralSymmetryShapesFigure
        mode="single"
        shape="rhombus"
        showDiagonals
        showRightAngles
        title="Középpontosan szimmetrikus négyszög 2 tengellyel és merőleges átlókkal"
        footer="Az O pont felezi mindkét átlót, és derékszögű háromszögekre bontja az alakzatot"
      />
    ),
    steps: [
      {
        text: `**a) A két lehetséges négyszög:** A középpontosan szimmetrikus négyszögek pontosan a paralelogrammák. Közülük az általános paralelogrammának $0$, a négyzetnek $4$, míg a **téglalapnak** (nem négyzet) és a **rombusznak** (nem négyzet) pontosan **$2$ szimmetriatengelye** van.`,
      },
      {
        text: `**b) Oldal és terület:** Mivel az átlók merőlegesek egymásra (és nem egyenlők: $12 \\ne 16$), az alakzat **rombusz**.
A középpontos szimmetria miatt $O$ felezi az átlókat:
$$AO = 12 : 2 = 6\\text{ cm}, \\qquad BO = 16 : 2 = 8\\text{ cm}$$
Az $\\triangle AOB$ derékszögű háromszögben Pitagorasz tételével az oldal:
$$AB = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = \\mathbf{10\\text{ cm}}$$
A rombusz területe az átlók szorzatának fele:
$$T = \\frac{AC \\cdot BD}{2} = \\frac{12 \\cdot 16}{2} = \\mathbf{96\\text{ cm}^2}$$`,
      },
    ],
    answer: `a) Téglalap vagy rombusz (nem négyzet); b) rombusz, oldala $10\\text{ cm}$, területe $96\\text{ cm}^2$.`,
  },
  {
    type: 'example',
    title: 'Két egymás utáni középpontos tükrözés különböző pontokra',
    difficulty: 3,
    basedOn: 'Tipikus hibák és gyors ellenőrzési lista középpontos tükrözésnél',
    problem: `Egy egyenesen sorrendben fekszenek az $A$, $O_1$ és $O_2$ pontok úgy, hogy $AO_1 = 3\\text{ cm}$ és $O_1O_2 = 5\\text{ cm}$. Először tükrözzük az $A$ pontot az $O_1$ pontra ($A'$), majd az $A'$ pontot az $O_2$ pontra ($A''$).
a) Milyen messze van $A'$ az $O_2$ ponttól?
b) Mekkora az $AA''$ távolság, és milyen egyetlen transzformációval egyenértékű két egymás utáni középpontos tükrözés ($O_1$-re, majd $O_2$-re)?`,
    figure: (
      <CentralReflectionPointFigure
        variant="distance-quiz"
        showCompassArc={false}
        pointLabel="A"
        centerLabel="O₁"
        imageLabel="A'"
        distLeft="3 cm"
        distRight="3 cm"
        title="Első lépés: A tükrözése O₁-re (AO₁ = O₁A' = 3 cm)"
        footer="Készíts számegyeneses vázlatot A, O₁, A', O₂ és A'' sorrendjéről!"
      />
    ),
    steps: [
      {
        text: `**a) Helyezzük el a pontokat egy számegyenesen!** Legyen $A = 0$, ekkor $O_1 = 3$ és $O_2 = 3 + 5 = 8$.
- $A$-t $O_1 = 3$-ra tükrözve $A' = 3 + 3 = \\mathbf{6}$.
- Így $A'$ és $O_2$ távolsága: $A'O_2 = 8 - 6 = \\mathbf{2\\text{ cm}}$.`,
      },
      {
        text: `**b) Második tükrözés ($A' \\to A''$ az $O_2 = 8$ pontra):**
Mivel $A' = 6$ pont $2\\text{ cm}$-rel balra van $O_2 = 8$-tól, a tükörképe $2\\text{ cm}$-rel jobbra lesz:
$$A'' = 8 + 2 = 10 \\implies AA'' = 10 - 0 = \\mathbf{10\\text{ cm}}$$
Figyeld meg: $AA'' = 10\\text{ cm} = 2 \\cdot O_1O_2$! Két egymás utáni középpontos tükrözés ($O_1$-re, majd $O_2$-re) mindig egy **$2 \\cdot \\overrightarrow{O_1O_2}$ vektorú eltolással** egyenértékű!`,
      },
    ],
    answer: `a) $A'O_2 = 2\\text{ cm}$; b) $AA'' = 10\\text{ cm}$, és a két középpontos tükrözés együtt egy $2 \\cdot O_1O_2 = 10\\text{ cm}$-es eltolás.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A körüljárási irány és a tengelyes tükrözés összekeverése',
    wrong: `„A középpontos tükrözés megváltoztatja a háromszög körüljárási irányát, mert minden tükrözés átfordítja az alakzatot.”`,
    why: `Csak a **tengelyes** tükrözés változtatja meg a körüljárási irányt! A **középpontos** tükrözés a síkban való $180^\\circ$-os elforgatásnak felel meg, ezért nem fordítja ki a síkból az alakzatot.`,
    right: `A középpontos tükrözés **megtartja a körüljárási irányt** (ahogy az eltolás és minden forgatás is).`,
  },
  {
    type: 'mistake',
    title: 'A szimmetrikus trapéz középpontos szimmetrikusnak hitt alakzata',
    wrong: `„Az egyenlő szárú trapéz szép szimmetrikus, tehát van középpontos szimmetriája is.”`,
    why: `Az egyenlő szárú trapéznak **tengelyes** szimmetriája van (1 szimmetriatengely), de ha $180^\\circ$-kal elforgatjuk, a két különböző hosszúságú alapja helyet cserél, így nem fedi önmagát.`,
    right: `A trapézok közül kizárólag a **paralelogrammák** (és speciális eseteik: téglalap, rombusz, négyzet) középpontosan szimmetrikusak.`,
  },
  {
    type: 'mistake',
    title: 'Az általános paralelogrammának tükörtengelyeket tulajdonítanak',
    wrong: `„A paralelogramma átlói a szimmetriatengelyei is.”`,
    why: `Ha egy általános paralelogrammát az egyik átlójára tükrözöl, a rövidebb és a hosszabb oldala nem fedi egymást! Az átlók csak a **rombusznál** (és négyzetnél) szimmetriatengelyek.`,
    right: `Az általános paralelogrammának **$0$ szimmetriatengelye** van, de **$1$ szimmetriaközéppontja** (az átlók metszéspontja).`,
  },
  {
    type: 'mistake',
    title: 'A fix egyenes pontjainak fixpontként való kezelése',
    wrong: `„Mivel az $O$-n átmenő egyenes fix egyenes, minden rajta lévő $P$ pontra $P' = P$.”`,
    why: `Az egyenes egésze marad önmagában, de a rajta lévő pontok $O$ kivételével átkerülnek $O$ túloldalára ($OP = OP'$).`,
    right: `Középpontos tükrözésnél kizárólag **egyetlen fixpont** létezik: maga az **$O$ középpont**.`,
  },
  {
    type: 'tip',
    title: 'Gyors teszt a középpontos szimmetriához: „fejjel lefelé” próba',
    body: `Ha el akarod dönteni egy ábráról vagy betűről, hogy középpontosan szimmetrikus-e, **fordítsd el fejben $180^\\circ$-kal** (mintha fejjel lefelé néznéd a papírt)! Ha pontosan ugyanúgy néz ki (például az **N, S, Z, H, O** betűk, a rombusz, a szabályos hatszög), akkor középpontosan szimmetrikus; ha más lesz (például **A, M, T**, deltoid, egyenlő szárú háromszög), akkor nem.`,
  },

  // ── Így jöhet a felvételin (exam-task) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Felvételi minta — Paralelogramma és szimmetriák tulajdonságai',
    points: 5,
    problem: `Az $ABCD$ négyszög átlói az $O$ pontban metszik egymást, és az $O$ pont az $AC$ és a $BD$ szakasznak is felezőpontja. Tudjuk továbbá, hogy $AB = 9\\text{ cm}$, $BC = 6\\text{ cm}$, $AO = 5\\text{ cm}$, és $\\sphericalangle ABC = 115^\\circ$.
a) Milyen négyszög az $ABCD$, és mi az $O$ pont geometriai szerepe?
b) Határozd meg a $CD$ és $AD$ oldalak, valamint az $AC$ átló hosszát!
c) Hány fokosak az $\\sphericalangle ADC$ és a $\\sphericalangle DAB$ szögek?`,
    figure: (
      <ParallelogramSymmetryFigure
        showDiagonals
        showDiagTicks
        labelAB="9 cm"
        labelBC="6 cm"
        labelAO="5 cm"
        angleB="115°"
        angleD="?"
        angleA="?"
        title="Felvételi feladat: O felezi az AC és BD átlókat"
      />
    ),
    steps: [
      {
        text: `**a)** Mivel az átlók felezik egymást az $O$ pontban, az $ABCD$ négyszög az $O$ pontra **középpontosan szimmetrikus** (vagyis **paralelogramma**), $O$ pedig a **szimmetriaközéppontja**.`,
      },
      {
        text: `**b)** A középpontos szimmetria miatt a szemközti oldalak egyenlők:
$$CD = AB = \\mathbf{9\\text{ cm}}, \\qquad AD = BC = \\mathbf{6\\text{ cm}}$$
Az $AC$ átló hossza pedig az $AO$ félátló kétszerese:
$$AC = 2 \\cdot AO = 2 \\cdot 5 = \\mathbf{10\\text{ cm}}$$`,
      },
      {
        text: `**c)** A szemközti szögek egyenlők, a szomszédosak összege $180^\\circ$:
$$\\sphericalangle ADC = \\sphericalangle ABC = \\mathbf{115^\\circ}$$
$$\\sphericalangle DAB = 180^\\circ - 115^\\circ = \\mathbf{65^\\circ}$$`,
      },
    ],
    answer: `a) Paralelogramma, $O$ a szimmetriaközéppont; b) $CD = 9\\text{ cm}$, $AD = 6\\text{ cm}$, $AC = 10\\text{ cm}$; c) $\\sphericalangle ADC = 115^\\circ$, $\\sphericalangle DAB = 65^\\circ$.`,
    scoring: [
      `a) 1 pont a paralelogramma felismeréséért és az $O$ szimmetriaközéppont megnevezéséért.`,
      `b) 2 pont: 1 pont a két szemközti oldal ($9\\text{ cm}$, $6\\text{ cm}$) megadásáért, 1 pont az $AC = 10\\text{ cm}$ átlóhosszért.`,
      `c) 2 pont: 1 pont az $\\sphericalangle ADC = 115^\\circ$ és 1 pont a $\\sphericalangle DAB = 65^\\circ$ kiszámításáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Felvételi minta — Két egymást követő tükrözés és ponttávolság',
    points: 4,
    problem: `Az $O$ ponttól $3{,}5\\text{ cm}$ távolságra felvesszük a $P$ pontot. Először tükrözzük a $P$ pontot az $O$ pontra (kapott pont: $P'$), majd a $P'$ pontot tükrözzük a $P$ pontra (kapott pont: $P''$).
a) Mekkora a $PP'$ szakasz hossza?
b) Milyen messze van a $P''$ pont az $O$ ponttól?`,
    figure: (
      <CentralReflectionPointFigure
        variant="distance-quiz"
        showCompassArc={false}
        distLeft="3,5 cm"
        distRight="?"
        title="P tükrözése O-ra (→ P′), majd P′ tükrözése P-re (→ P″)"
        footer="Készíts vázlatot egy egyenes mentén!"
      />
    ),
    steps: [
      {
        text: `**a)** Mivel $O$ a $PP'$ szakasz felezőpontja, $OP' = OP = 3{,}5\\text{ cm}$, így:
$$PP' = 3{,}5 + 3{,}5 = \\mathbf{7\\text{ cm}}$$`,
      },
      {
        text: `**b)** Most a $P'$ pontot tükrözzük a $P$ középpontra, tehát $P$ felezi a $P'P''$ szakaszt:
$$PP'' = P'P = 7\\text{ cm}$$
Mivel $P''$ a $P$-ből az $O$-val **ellentétes** irányban $7\\text{ cm}$-re van, $O$-tól való távolsága:
$$OP'' = OP + PP'' = 3{,}5 + 7 = \\mathbf{10{,}5\\text{ cm}}$$`,
      },
    ],
    answer: `a) $PP' = 7\\text{ cm}$; b) $OP'' = 10{,}5\\text{ cm}$.`,
    scoring: [
      `a) 2 pont: 1 pont az $OP' = 3{,}5\\text{ cm}$ felismeréséért, 1 pont a $PP' = 7\\text{ cm}$ eredményért.`,
      `b) 2 pont: 1 pont a $PP'' = 7\\text{ cm}$ meghatározásáért, 1 pont az $OP'' = 10{,}5\\text{ cm}$ végeredményért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: `Szeretnéd átismételni a középpontos tükrözés definícióját, a szimmetrikus alakzatok táblázatát vagy a paralelogramma tulajdonságait? Térj vissza a Tananyag fülre!`,
  },
];
