import type { PracticeQuizSet } from '../../../../types';
import {
  AxialReflectionPrincipleFigure,
  AxisAngleCalculationFigure,
  PolygonSymmetryAxesFigure,
} from '../figures';

/**
 * 8.1 Tengelyes tükrözés, tengelyes szimmetria – 8. osztályos kvíz ('9-osztaly').
 */
export const tengelyesQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'ttuk8-e-1',
      question: `Az $ABC$ háromszög csúcsainak körüljárási iránya az óramutató járásával **megegyező**. Mi történik a körüljárási iránnyal, ha a háromszöget tengelyesen tükrözzük egy egyenesre?`,
      options: [
        'Változatlan marad (óramutató járásával megegyező)',
        'Megfordul (óramutató járásával ellentétes lesz)',
        'Attól függ, hogy függőleges vagy ferde-e a tükörtengely',
        'Csak akkor fordul meg, ha a háromszög metszi a tengelyt',
      ],
      correctAnswer: 1,
      explanation: `A tengelyes tükrözés minden esetben **megfordítja a körüljárási irányt** (ellentétes körüljárású képet ad), függetlenül a tengely helyzetétől.`,
      questionTypeBadge: 'Körüljárás',
      figure: (
        <AxialReflectionPrincipleFigure
          hideImage={false}
          showDistances={false}
          title="Eredeti alakzat és tükörképe"
          ariaLabel="ABC háromszög és tükörképe a t tengelyre"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'ttuk8-e-2',
      question: `Az alábbi négyszögek közül melyiknek **NINCS** egyetlen szimmetriatengelye sem?`,
      options: ['Deltoid', 'Egyenlő szárú trapéz', 'Rombusz', 'Általános paralelogramma'],
      correctAnswer: 3,
      explanation: `Az **általános paralelogrammának** (amely nem téglalap és nem rombusz) **$0$** szimmetriatengelye van (középpontos szimmetriája viszont van). A deltoidnak és az egyenlő szárú trapéznak $1$, a rombusznak $2$ szimmetriatengelye van.`,
      questionTypeBadge: 'Négyszögek szimmetriája',
      figure: (
        <PolygonSymmetryAxesFigure
          shape="parallelogram"
          showAxes={false}
          showRightAngles={false}
          title="Paralelogramma"
          ariaLabel="Általános paralelogramma ábrája"
          maxWidth={290}
        />
      ),
    },
    {
      id: 'ttuk8-e-3',
      question: `Hány szimmetriatengelye van egy **rombusznak** (amely nem négyzet)?`,
      options: ['$0$', '$1$', '$2$', '$4$'],
      correctAnswer: 2,
      explanation: `A rombusznak pontosan **$2$ szimmetriatengelye** van: a két átló egyenese.`,
      questionTypeBadge: 'Négyszögek szimmetriája',
      figure: (
        <PolygonSymmetryAxesFigure
          shape="rhombus"
          showAxes={false}
          showRightAngles={false}
          title="Rombusz"
          ariaLabel="Rombusz szimmetriatengelyek nélkül"
          maxWidth={270}
        />
      ),
    },
    {
      id: 'ttuk8-e-4',
      question: `Hány szimmetriatengelye van egy **szabályos hétszögnek**?`,
      options: ['$0$', '$1$', '$7$', '$14$'],
      correctAnswer: 2,
      explanation: `Minden szabályos $n$-szögnek pontosan **$n$** darab szimmetriatengelye van, tehát a szabályos hétszögnek **$7$**.`,
      questionTypeBadge: 'Szabályos sokszögek',
    },
    {
      id: 'ttuk8-e-5',
      question: `Egy $ABCD$ deltoid szimmetriatengelye az $AC$ átló. Ha az $\\angle ABC$ szög $104^\\circ$, mekkora az $\\angle ADC$ szög?`,
      options: ['$52^\\circ$', '$76^\\circ$', '$104^\\circ$', '$152^\\circ$'],
      correctAnswer: 2,
      explanation: `A deltoid $AC$ szimmetriatengelyére a $B$ és a $D$ csúcs egymás tükörképe, a tengelyes tükrözés pedig szögtartó, ezért $\\angle ADC = \\angle ABC = \\mathbf{104^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
      figure: (
        <AxisAngleCalculationFigure
          variant="kite-symmetry"
          givenLabel="104°"
          askedLabel="?"
          title="Deltoid: mekkora a D csúcsnál lévő szög?"
          ariaLabel="ABCD deltoid az AC szimmetriatengellyel, B-nél 104 fok, D-nél kérdőjel"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'ttuk8-e-6',
      question: `Az alábbi négyszögek közül melyiknek van **pontosan $1$** szimmetriatengelye, amelyik **nem** megy át egyik csúcsán sem?`,
      options: ['Deltoid', 'Rombusz', 'Egyenlő szárú (húr)trapéz', 'Négyzet'],
      correctAnswer: 2,
      explanation: `Az **egyenlő szárú trapéz** szimmetriatengelye a két párhuzamos alap felezőmerőlegese, tehát egyik csúcsán sem halad át (szemben a deltoiddal és a rombusszal, amelyeknek az átlói a tengelyek).`,
      questionTypeBadge: 'Négyszögek szimmetriája',
      figure: (
        <PolygonSymmetryAxesFigure
          shape="isosceles-trapezoid"
          showAxes={false}
          showRightAngles={false}
          title="Egyenlő szárú trapéz"
          ariaLabel="Egyenlő szárú trapéz szimmetriatengely nélkül"
          maxWidth={290}
        />
      ),
    },
    {
      id: 'ttuk8-e-7',
      question: `Melyik transzformációtípusba tartozik a **tengelyes tükrözés**?`,
      options: [
        'Hasonlósági transzformáció, amely megváltoztatja a távolságokat',
        'Irányítástartó egybevágósági transzformáció',
        'Irányításváltó (ellentétes körüljárású) egybevágósági transzformáció',
        'Csak az átmérőkre alkalmazható transzformáció',
      ],
      correctAnswer: 2,
      explanation: `A tengelyes tükrözés távolság- és szögtartó (tehát **egybevágósági transzformáció**), ugyanakkor megfordítja a körüljárási irányt (**irányításváltó**).`,
      questionTypeBadge: 'Elmélet',
    },
    {
      id: 'ttuk8-e-8',
      question: `A $P$ pontot a $t$ tengelyre tükröztük ($P'$). Mi a $t$ egyenes geometriai szerepe a $PP'$ szakaszhoz képest (ha $P \\notin t$)?`,
      options: [
        'A $PP\'$ szakasszal párhuzamos egyenes',
        'A $PP\'$ szakasz felezőmerőlegese',
        'A $PP\'$ szakasz egyik végpontján átmenő érintő',
        'A $PP\'$ szakaszt $1:2$ arányban osztó egyenes',
      ],
      correctAnswer: 1,
      explanation: `Mivel $t \\perp PP'$ és $t$ felezi a $PP'$ szakaszt, a $t$ tengely pontosan a $PP'$ szakasz **felezőmerőlegese**.`,
      questionTypeBadge: 'Geometriai kapcsolat',
    },
    {
      id: 'ttuk8-e-9',
      question: `Egy $ABC$ háromszöget tükröztünk a $t$ tengelyre, és így kaptuk az $A'B'C'$ háromszöget. Az $\\angle BAC$ szög $42^\\circ$-os. Mekkora az $\\angle B'A'C'$ szög?`,
      options: ['$21^\\circ$', '$42^\\circ$', '$48^\\circ$', '$138^\\circ$'],
      correctAnswer: 1,
      explanation: `A tengelyes tükrözés szögtartó, ezért a megfelelő csúcsoknál lévő szögek egyenlők: $\\angle B'A'C' = \\angle BAC = \\mathbf{42^\\circ}$.`,
      questionTypeBadge: 'Szögtartás',
      figure: (
        <AxisAngleCalculationFigure
          variant="reflected-angle"
          givenLabel="42°"
          askedLabel="?"
          title="Tükrözött háromszög szöge"
          ariaLabel="ABC és A'B'C' tükrös háromszögek, A-nál 42 fok, A'-nél kérdőjel"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'ttuk8-e-10',
      question: `Hány szimmetriatengelye van egy **szabályos tízszögnek**?`,
      options: ['$2$', '$5$', '$10$', '$20$'],
      correctAnswer: 2,
      explanation: `A szabályos $n$-szögnek pontosan $n$ szimmetriatengelye van: a szabályos tízszögnek $5$ átlós és $5$ oldalfelező tengelye van, összesen **$10$**.`,
      questionTypeBadge: 'Szabályos sokszögek',
    },
  ],
  medium: [
    {
      id: 'ttuk8-m-1',
      question: `Az alábbi egyenlő szárú $ABC$ háromszögben ($AC = BC$) a $t$ szimmetriatengely merőleges az $AB$ alapra a $T$ pontban, és $\\angle ACT = 34^\\circ$. Mekkora az $A$ csúcsnál lévő $\\alpha$ alapon fekvő szög?`,
      options: ['$34^\\circ$', '$56^\\circ$', '$68^\\circ$', '$112^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $ATC$ háromszögben $\\angle ATC = 90^\\circ$ és $\\angle ACT = 34^\\circ$, ezért $\\alpha = 180^\\circ - 90^\\circ - 34^\\circ = \\mathbf{56^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
      figure: (
        <AxisAngleCalculationFigure
          variant="isosceles-axis"
          givenLabel="34°"
          askedLabel="?"
          title="Mekkora az alapon fekvő szög?"
          ariaLabel="ABC egyenlő szárú háromszög szimmetriatengellyel, C-nél lévő félszög 34 fok, A-nál kérdőjel"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'ttuk8-m-2',
      question: `Egy rombusz egyik belső szöge $64^\\circ$. Mekkora szögeket zár be a rombusz egyik oldala a **két átlóval**?`,
      options: [
        '$32^\\circ$-ot és $58^\\circ$-ot',
        '$64^\\circ$-ot és $26^\\circ$-ot',
        '$32^\\circ$-ot és $64^\\circ$-ot',
        '$45^\\circ$-ot és $45^\\circ$-ot',
      ],
      correctAnswer: 0,
      explanation: `A rombusz két átlója szimmetriatengely, ezért **felezi** a belső szögeket és **merőleges** egymásra! A $64^\\circ$-os szög fele $\\frac{64^\\circ}{2} = \\mathbf{32^\\circ}$. A másik belső szög $180^\\circ - 64^\\circ = 116^\\circ$, amelynek fele $\\frac{116^\\circ}{2} = \\mathbf{58^\\circ}$ (és ellenőrzésként $32^\\circ + 58^\\circ = 90^\\circ$).`,
      questionTypeBadge: 'Rombusz szögei',
    },
    {
      id: 'ttuk8-m-3',
      question: `Egy $ABCD$ húrtrapézban ($AB \\parallel CD$) a két alapon fekvő szög különbsége $48^\\circ$ ($\\alpha > \\delta$). Mekkora a trapéz **két különböző** belső szöge?`,
      options: [
        '$114^\\circ$ és $66^\\circ$',
        '$120^\\circ$ és $72^\\circ$',
        '$108^\\circ$ és $60^\\circ$',
        '$132^\\circ$ és $84^\\circ$',
      ],
      correctAnswer: 0,
      explanation: `A szimmetria miatt a két alsó szög egyenlő ($\\alpha = \\beta$), a két felső szög is egyenlő ($\\gamma = \\delta$), és egy száron fekvő szögek összege $180^\\circ$:
$$\\alpha + \\delta = 180^\\circ, \\qquad \\alpha - \\delta = 48^\\circ.$$
Összeadva: $2\\alpha = 228^\\circ \\Rightarrow \\alpha = \\mathbf{114^\\circ}$, és $\\delta = 180^\\circ - 114^\\circ = \\mathbf{66^\\circ}$.`,
      questionTypeBadge: 'Húrtrapéz szögei',
    },
    {
      id: 'ttuk8-m-4',
      question: `Melyik transzformációval helyettesíthető két **párhuzamos** egyenesre ($t_1 \\parallel t_2$, távolságuk $4\\text{ cm}$) történő egymás utáni tengelyes tükrözés?`,
      options: [
        'Tengelyes tükrözéssel a két tengely közötti felezőegyenesre',
        '$8\\text{ cm}$-es eltolással a tengelyekre merőleges irányban',
        '$4\\text{ cm}$-es eltolással a tengelyekkel párhuzamos irányban',
        '$180^\\circ$-os forgatással',
      ],
      correctAnswer: 1,
      explanation: `Két párhuzamos tengelyre való egymás utáni tükrözés mindig a tengelyekre **merőleges irányú eltolást** eredményez, amelynek nagysága a két tengely távolságának a **kétszerese**: $2 \\cdot 4 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Kettős tükrözés',
    },
    {
      id: 'ttuk8-m-5',
      question: `Két egymást metsző egyenes, $t_1$ és $t_2$ $35^\\circ$-os szöget zár be egymással. Egy alakzatot először a $t_1$-re, majd a $t_2$-re tükrözünk. Milyen egyetlen transzformációval helyettesíthető ez a két tükrözés?`,
      options: [
        'Eltolással a metszésponttól $70\\text{ cm}$-re',
        'A metszéspont körüli $70^\\circ$-os elforgatással',
        'A metszéspont körüli $35^\\circ$-os elforgatással',
        'Egy újabb tengelyes tükrözéssel',
      ],
      correctAnswer: 1,
      explanation: `Két metsző tengelyre való egymás utáni tükrözés a metszéspont körüli **elforgatást** ad, amelynek szöge a két tengely hajlásszögének a **kétszerese**: $2 \\cdot 35^\\circ = \\mathbf{70^\\circ}$.`,
      questionTypeBadge: 'Kettős tükrözés',
    },
    {
      id: 'ttuk8-m-6',
      question: `Egy $t$ tengelyre való tükrözéskor az $e$ egyenes **egészként önmagába megy át** (minden pontjának tükörképe is rajta van $e$-n), de **nem minden pontja** fixpont. Mi lehet az $e$ egyenes?`,
      options: [
        'Csak maga a $t$ tengely',
        'Bármely, a $t$ tengellyel párhuzamos, de tőle különböző egyenes',
        'Bármely, a $t$ tengelyre merőleges egyenes',
        'Nincs ilyen egyenes',
      ],
      correctAnswer: 2,
      explanation: `Ha $e \\perp t$, akkor az $e$ minden pontjának tükörképe is rajta van az $e$-n, tehát $e$ **fixegyenes**, ugyanakkor csak az $e \\cap t$ metszéspontja fixpont!`,
      questionTypeBadge: 'Fixegyenesek',
    },
    {
      id: 'ttuk8-m-7',
      question: `Egy szabályos hatszöget a közepén áthaladó egyik olyan szimmetriatengelyére tükrözünk, amely **két szemközti csúcson** halad át. Hány **fixpontja** van ennek a tükrözésnek a hatszög kerületén (határvonalán)?`,
      options: ['$0$', '$2$', '$4$', '$6$'],
      correctAnswer: 1,
      explanation: `A hatszög határvonalából pontosan azok a pontok maradnak helyben, amelyek rajta vannak a tükörtengelyen. A két szemközti csúcson átmenő tengely pontosan ebben a **$2$ csúcsban** metszi a hatszög határvonalát (a többi oldalpont a tengely egyik vagy másik oldalán van).`,
      questionTypeBadge: 'Fixpontok sokszögön',
      figure: (
        <PolygonSymmetryAxesFigure
          shape="regular-hexagon"
          showAxes={false}
          showRightAngles={false}
          title="Szabályos hatszög"
          ariaLabel="Szabályos hatszög szimmetriatengelyek nélkül"
          maxWidth={270}
        />
      ),
    },
    {
      id: 'ttuk8-m-8',
      question: `Egy deltoid egyik tengelyen lévő csúcsánál a belső szög $68^\\circ$, a másik tengelyen lévő csúcsánál $44^\\circ$. Mekkora a szimmetriatengelyen kívüli két csúcsnál lévő egy-egy belső szög?`,
      options: ['$112^\\circ$', '$124^\\circ$', '$136^\\circ$', '$248^\\circ$'],
      correctAnswer: 1,
      explanation: `A deltoid két tengelyen kívüli csúcsa egymás tükörképe, ezért szögeik egyenlők:
$$\\beta = \\delta = \\frac{360^\\circ - (68^\\circ + 44^\\circ)}{2} = \\frac{248^\\circ}{2} = \\mathbf{124^\\circ}.$$`,
      questionTypeBadge: 'Deltoid szögei',
    },
    {
      id: 'ttuk8-m-9',
      question: `Egy szabályos sokszögnek **pontosan $12$** szimmetriatengelye van. Hány olyan szimmetriatengelye van, amelyik **két szemközti oldal felezőpontján** megy át?`,
      options: ['$3$', '$4$', '$6$', '$12$'],
      correctAnswer: 2,
      explanation: `A $12$ szimmetriatengelyű szabályos sokszög a **szabályos tizenkétszög** (páros oldalszám). Páros $n$ esetén a $n$ tengely fele ($\\frac{12}{2} = \\mathbf{6}$ db) szemközti csúcsokon, másik fele ($\\mathbf{6}$ db) szemközti oldalak felezőpontjain halad át.`,
      questionTypeBadge: 'Szabályos sokszögek',
    },
    {
      id: 'ttuk8-m-10',
      question: `Melyik állítás **HAMIS** a négyszögek tengelyes szimmetriájáról?`,
      options: [
        'Minden négyzet egyben rombusz és téglalap is, így $4$ szimmetriatengelye van.',
        'Ha egy négyszög átlói merőlegesen felezik egymást, akkor biztosan van legalább $2$ szimmetriatengelye.',
        'Minden trapéznak van legalább $1$ szimmetriatengelye.',
        'A deltoid két átlója mindig merőleges egymásra.',
      ],
      correctAnswer: 2,
      explanation: `Csak az **egyenlő szárú trapéznak** (húrtrapéznak) van szimmetriatengelye! Egy általános, eltérő szárú trapéznak **$0$** szimmetriatengelye van.`,
      questionTypeBadge: 'Igaz–hamis',
    },
  ],
  hard: [
    {
      id: 'ttuk8-h-1',
      question: `Egy $ABC$ derékszögű háromszögben ($\\angle C = 90^\\circ$ és $\\angle A = 32^\\circ$) az $AB$ átfogóra tükrözzük a $C$ csúcsot, így kapjuk $C'$-t. Mekkora az $\\angle CAC'$ szög, és milyen speciális négyszög az $ACBC'$?`,
      options: [
        '$\\angle CAC\' = 32^\\circ$, téglalap',
        '$\\angle CAC\' = 64^\\circ$, deltoid',
        '$\\angle CAC\' = 64^\\circ$, rombusz',
        '$\\angle CAC\' = 58^\\circ$, deltoid',
      ],
      correctAnswer: 1,
      explanation: `Az $AB$ átfogó a szimmetriatengely, ezért $AC = AC'$ és $BC = BC'$, vagyis $ACBC'$ egy **deltoid** (mivel $\\angle A = 32^\\circ \\neq 45^\\circ$, így $AC \\neq BC$, ezért nem négyzet és nem rombusz!). Az $AB$ tengely felezi a $\\angle CAC'$ szöget, tehát $\\angle CAC' = 2 \\cdot 32^\\circ = \\mathbf{64^\\circ}$.`,
      questionTypeBadge: 'Alakzat tükrözése',
    },
    {
      id: 'ttuk8-h-2',
      question: `Egy egyenlő szárú háromszög szimmetriatengelye és egyik szára $25^\\circ$-os szöget zár be egymással. Tükrözzük ezt a háromszöget az **egyik szárának** egyenesére! Mekkora szöget zár be az eredeti alap és az alap tükörképe (az eredeti háromszöggel közös alappontban)?`,
      options: ['$50^\\circ$', '$65^\\circ$', '$130^\\circ$', '$155^\\circ$'],
      correctAnswer: 2,
      explanation: `Mivel a tengely és a szár $25^\\circ$-os szöget zár be, a teljes szárszög $2 \\cdot 25^\\circ = 50^\\circ$, így az alapon fekvő szög $\\alpha = \\frac{180^\\circ - 50^\\circ}{2} = 65^\\circ$. A szár egyenesére tükrözve az alap és a tükörképe együttes szöge a szár két oldalán $65^\\circ + 65^\\circ = \\mathbf{130^\\circ}$.`,
      questionTypeBadge: 'Összetett szögszámítás',
    },
    {
      id: 'ttuk8-h-3',
      question: `Egy $P$ pontból az $e$ és $f$ egyenesek mindegyike $30^\\circ$-os szöget zár be egymással a közös $O$ metszéspontjukban. Először tükrözzük $P$-t az $e$ egyenesre ($P_1$), majd $P$-t külön tükrözzük az $f$ egyenesre is ($P_2$). Mekkora az $\\angle P_1 O P_2$ szög, ha $P$ az $e$ és $f$ által bezárt $30^\\circ$-os hegyesszög **belsejében** fekszik?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
      correctAnswer: 2,
      explanation: `Jelöljük az $OP$ félegyenes szögeit: $e$-vel $\\alpha$, $f$-fel $\\beta$ szöget zár be, ahol $\\alpha + \\beta = 30^\\circ$. Tükrözés után $\\angle(OP_1, e) = \\alpha$ a túloldalon, és $\\angle(f, OP_2) = \\beta$ a túloldalon. Így $\\angle P_1 O P_2 = \\alpha + (\\alpha + \\beta) + \\beta = 2(\\alpha + \\beta) = 2 \\cdot 30^\\circ = \\mathbf{60^\\circ}$!`,
      questionTypeBadge: 'Szögek tükrözése',
    },
    {
      id: 'ttuk8-h-4',
      question: `Adott egy $ABC$ háromszög, amelynek kerülete $24\\text{ cm}$, és a $t$ tükörtengely egyáltalán nem metszi a háromszöget. Tükrözzük a háromszöget a $t$ tengelyre ($A'B'C'$). Ha az $AA' + BB' + CC'$ összekötő szakaszok hossza összesen $30\\text{ cm}$, mennyi az $A, B, C$ csúcsok $t$ tengelytől mért távolságainak összege?`,
      options: ['$10\\text{ cm}$', '$15\\text{ cm}$', '$24\\text{ cm}$', '$30\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Minden csúcsra igaz, hogy a pont és tükörképe közötti távolság a tengelytől mért távolság **kétszerese** ($AA' = 2 d_A$, $BB' = 2 d_B$, $CC' = 2 d_C$). Így $2(d_A + d_B + d_C) = 30\\text{ cm}$, ahonnan $d_A + d_B + d_C = \\frac{30}{2} = \\mathbf{15\\text{ cm}}$.`,
      questionTypeBadge: 'Távolságösszeg',
    },
    {
      id: 'ttuk8-h-5',
      question: `Egy téglalap átlói $32^\\circ$-os szöget zárnak be a hosszabbik oldallal. Tükrözzük a téglalapot az egyik átlójára! Mekkora hegyesszöget zár be az eredeti téglalap hosszabbik oldala és annak tükörképe?`,
      options: ['$16^\\circ$', '$32^\\circ$', '$58^\\circ$', '$64^\\circ$'],
      correctAnswer: 3,
      explanation: `Ha a hosszabbik oldal $32^\\circ$-os szöget zár be az átlóval (amely most a tükörtengely), akkor az átlóra tükrözött hosszabbik oldal a tengely túloldalán szintén $32^\\circ$-os szöget zár be az átlóval! A két oldal közötti szög tehát $32^\\circ + 32^\\circ = \\mathbf{64^\\circ}$.`,
      questionTypeBadge: 'Téglalap tükrözése',
    },
    {
      id: 'ttuk8-h-6',
      question: `Hány olyan **különböző** szimmetriatengelye van egy $6$ egybevágó négyzetből kirakott, közös oldalú, téglalap alakú $2 \\times 3$-as hálónak (ha a belső rácsvonalak is látszanak)?`,
      options: ['$1$', '$2$', '$4$', '$6$'],
      correctAnswer: 1,
      explanation: `A $2 \\times 3$-as téglalap ($2$ egység magas, $3$ egység széles) oldalai nem egyenlők, és a belső rácsvonalak is pontosan a két oldalfelező egyenesre szimmetrikusak — így az egész ábrának pontosan **$2$** szimmetriatengelye van (egy függőleges és egy vízszintes).`,
      questionTypeBadge: 'Rácsalakzat szimmetriája',
    },
    {
      id: 'ttuk8-h-7',
      question: `Egy konvex négyszög két szomszédos oldala egyenlő, és a többi két oldala is egyenlő, de ez a két pár különböző hosszúságú. Hány olyan egybevágósági transzformáció van a síkon (az identitást, vagyis a helyben hagyást is beleszámítva), amely önmagába viszi ezt a négyszöget?`,
      options: ['$1$', '$2$', '$4$', '$8$'],
      correctAnswer: 1,
      explanation: `Ez a négyszög egy általános **deltoid**, amelynek pontosan **$1$** szimmetriatengelye van (és nincs középpontos vagy $90^\\circ$/$180^\\circ$ forgatásszimmetriája). Így csak az **identitás** (helyben hagyás) és az **1 tengelyes tükrözés** viszi önmagába — összesen **$2$** transzformáció.`,
      questionTypeBadge: 'Szimmetriák száma',
    },
    {
      id: 'ttuk8-h-8',
      question: `Egy $ABCD$ rombuszban a $\\angle BAD$ szög fele akkora, mint az $\\angle ABC$ szög. Tükrözzük a rombuszt az $AC$ átlójára! Mekkora a $BD$ átló tükörképe és az $AB$ oldal által bezárt hegyesszög?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
      correctAnswer: 2,
      explanation: `A rombusz szomszédos szögeinek összege $180^\\circ$, tehát $\\alpha + 2\\alpha = 180^\\circ \\Rightarrow \\alpha = \\angle BAD = 60^\\circ$ és $\\angle ABC = 120^\\circ$. Mivel az $AC$ átló szimmetriatengelye a rombusznak és $AC \\perp BD$, a $BD$ átló tükörképe **önmaga** ($BD$)! A $BD$ átló felezi a $120^\\circ$-os $\\angle ABC$ szöget, tehát $AB$-vel $\\frac{120^\\circ}{2} = \\mathbf{60^\\circ}$-os szöget zár be.`,
      questionTypeBadge: 'Rombusz és szimmetria',
    },
    {
      id: 'ttuk8-h-9',
      question: `Egy egyenesen fekvő $A, B, C$ pontok esetén (ahol $B$ az $A$ és $C$ között van) a $t_1$ tengely az $AB$ szakasz felezőmerőlegese, a $t_2$ tengely pedig a $BC$ szakasz felezőmerőlegese. Tudjuk, hogy $A$-t $t_1$-re tükrözve $B$-t kapjuk, majd $B$-t $t_2$-re tükrözve $C$-t kapjuk. Ha $AB = 5\\text{ cm}$ és $AC = 12\\text{ cm}$, mekkora a párhuzamos $t_1$ és $t_2$ tengelyek távolsága?`,
      options: ['$5\\text{ cm}$', '$6\\text{ cm}$', '$7\\text{ cm}$', '$12\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $t_1$ felezi $AB$-t ($TB = \\frac{5}{2} = 2{,}5\\text{ cm}$), $t_2$ pedig felezi $BC$-t ($BC = 12 - 5 = 7\\text{ cm}$, így $BU = \\frac{7}{2} = 3{,}5\\text{ cm}$), a két párhuzamos tengely távolsága $2{,}5 + 3{,}5 = \\mathbf{6\\text{ cm}}$ (pontosan az $AC = 12\\text{ cm}$ fele, hiszen a kettős tükrözés $2 \\cdot d = 12\\text{ cm}$ eltolást ad!).`,
      questionTypeBadge: 'Kettős tükrözés',
    },
    {
      id: 'ttuk8-h-10',
      question: `Hány szimmetriatengelye van **összesen** egy szabályos háromszögnek, egy húrtrapéznak, egy rombusznak, egy általános paralelogrammának és egy szabályos ötszögnek?`,
      options: ['$9$', '$10$', '$11$', '$12$'],
      correctAnswer: 2,
      explanation: `Számoljuk össze egyenként: szabályos háromszög ($3$), húrtrapéz ($1$), rombusz ($2$), általános paralelogramma ($0$), szabályos ötszög ($5$). Összesen: $3 + 1 + 2 + 0 + 5 = \\mathbf{11}$.`,
      questionTypeBadge: 'Összesítés',
    },
  ],
  cheatSheets: [
    {
      title: 'Tengelyes tükrözés (8. o.)',
      items: [
        'Egybevágósági transzformáció: **távolság- és szögtartó**.',
        '**Megfordítja a körüljárási irányt** (ellentétes körüljárású kép).',
        '**Fixpontok:** a $t$ tengely pontjai. **Fixegyenesek:** $t$ és minden $t$-re merőleges egyenes.',
      ],
    },
    {
      title: 'Háromszögek és négyszögek tengelyei',
      items: [
        'Egyenlő szárú $\\triangle$: **$1$** | Szabályos $\\triangle$: **$3$** | Szabályos $n$-szög: **$n$**',
        'Általános paralelogramma: **$0$** | Deltoid: **$1$** | Húrtrapéz: **$1$**',
        'Rombusz: **$2$** | Téglalap (nem négyzet): **$2$** | Négyzet: **$4$**',
      ],
    },
    {
      title: 'Kettős tükrözés és szögszámítás',
      items: [
        'Két párhuzamos tengely ($d$ távolságra) $\\Rightarrow$ **$2d$** merőleges eltolás.',
        'Két metsző tengely ($\\varphi$ szögben) $\\Rightarrow$ **$2\\varphi$** szögű elforgatás.',
        'A szimmetriatengely felezi az átmetszett csúcsok szögét, és merőleges a tükörpárok összekötőire.',
      ],
    },
  ],
};
