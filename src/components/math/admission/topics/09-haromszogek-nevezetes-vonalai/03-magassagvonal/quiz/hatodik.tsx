import type { PracticeQuizSet } from '../../../../types';
import {
  AltitudeAngleChasingFigure,
  AltitudeDefinitionFigure,
  AltitudeInverseSideFigure,
  AltitudeTypesComparisonFigure,
  IdentifyAltitudeQuizFigure,
} from '../figures';

/**
 * 9.3 Magasságvonal, magasság – 6. osztályos kvíz ('6-osztaly').
 */
export const magassagQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'mag6-e-1',
      question: `Hogyan nevezzük azt az egyenest, amely a háromszög egyik csúcsából indul, és merőleges a szemközti oldal egyenesére?`,
      options: ['Oldalfelező', 'Magasságvonal', 'Szögfelező', 'Átló'],
      correctAnswer: 1,
      explanation: `A háromszög egyik csúcsából a szemközti oldal egyenesére bocsátott merőleges egyenes a **magasságvonal**.`,
      questionTypeBadge: 'Definíció',
    },
    {
      id: 'mag6-e-2',
      question: `Mekkora szöget zár be a háromszög magassága a hozzá tartozó oldal egyenesével?`,
      options: ['$45^\\circ$-os szöget', '$60^\\circ$-os szöget', '$90^\\circ$-os szöget (derékszöget)', '$180^\\circ$-os szöget'],
      correctAnswer: 2,
      explanation: `A magasság mindig **merőleges** a szemközti oldal egyenesére, tehát pontosan **$90^\\circ$-os** (derékszöget) zár be vele.`,
      questionTypeBadge: 'Tulajdonság',
      figure: (
        <AltitudeDefinitionFigure
          heightLabel="m"
          baseLabel="c"
          showRightAngleMark={false}
          showExtendedLine={false}
          title="Milyen szöget zár be a m magasság a c oldallal?"
          footer="A C csúcsból húzott magasság a Tc talppontban éri el az AB oldalt."
          ariaLabel="ABC háromszög a C csúcsból az AB oldalra húzott magassággal"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'mag6-e-3',
      question: `Hány magassága van összesen egy háromszögnek?`,
      options: ['$1$', '$2$', '$3$', '$6$'],
      correctAnswer: 2,
      explanation: `A háromszögnek $3$ oldala és $3$ csúcsa van; mindegyik oldalhoz tartozik egy-egy magasság, így összesen **$3$** magassága van.`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'mag6-e-4',
      question: `Az alábbi $ABC$ háromszögben a $C$ csúcsból három szakaszt húztunk az $AB$ oldalhoz: $CP$, $CQ$ és $CR$. Melyik szakasz az $AB$ oldalhoz tartozó magasság?`,
      options: ['A $CP$ szakasz', 'A $CQ$ szakasz', 'A $CR$ szakasz', 'Egyik sem'],
      correctAnswer: 0,
      explanation: `A három szakasz közül kizárólag a **$CP$** szakasz merőleges az $AB$ oldalra, ezért $CP$ a magasság.`,
      questionTypeBadge: 'Felismerés',
      figure: (
        <IdentifyAltitudeQuizFigure
          variant="acute"
          title="Melyik szakasz merőleges az AB oldalra?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'mag6-e-5',
      question: `Milyen rajzeszköz segít a legegyszerűbben a háromszög magasságának megrajzolásában egy már megrajzolt háromszögben?`,
      options: ['Csak körző', 'Szögmérő nélküli egyenes vonalzó', 'Derékszögű vonalzó', 'Sablonkör'],
      correctAnswer: 2,
      explanation: `A **derékszögű vonalzó** egyik befogóját az oldalra illesztve, a másik él mentén azonnal meghúzható a csúcson átmenő merőleges magasság.`,
      questionTypeBadge: 'Rajzolás',
    },
    {
      id: 'mag6-e-6',
      question: `Egy hegyesszögű háromszögben hol helyezkednek el a magasságszakaszok?`,
      options: [
        'Mindhárom a háromszög belsejében fut',
        'Mindhárom a háromszögön kívül fut',
        'Csak az egyik van belül, kettő kívül',
        'Egybeesnek a háromszög oldalaival',
      ],
      correctAnswer: 0,
      explanation: `Hegyesszögű háromszögben mindhárom talppont az oldalszakaszokra esik, így **mindhárom magasságszakasz a háromszög belsejében** fut.`,
      questionTypeBadge: 'Elhelyezkedés',
    },
    {
      id: 'mag6-e-7',
      question: `Egy derékszögű háromszög befogói $5\\text{ cm}$ és $12\\text{ cm}$. Mekkora az $5\\text{ cm}$-es befogóhoz tartozó magasság?`,
      options: ['$5\\text{ cm}$', '$6\\text{ cm}$', '$12\\text{ cm}$', '$17\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Derékszögű háromszögben a két befogó merőleges egymásra, ezért az egyik befogóhoz tartozó magasság maga a **másik befogó**: **$12\\text{ cm}$**.`,
      questionTypeBadge: 'Derékszögű háromszög',
      figure: (
        <AltitudeTypesComparisonFigure
          mode="right-single"
          title="Derékszögű háromszög befogói mint magasságok"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'mag6-e-8',
      question: `Melyik jelölés szokásos a háromszög $b$ oldalához tartozó magasságszakasz hosszára?`,
      options: ['$m_b$', '$b_m$', '$s_b$', '$f_b$'],
      correctAnswer: 0,
      explanation: `A háromszög $a, b, c$ oldalaihoz tartozó magasságokat rendre **$m_a, m_b, m_c$** betűkkel jelöljük.`,
      questionTypeBadge: 'Jelölés',
    },
    {
      id: 'mag6-e-9',
      question: `Hogyan hívjuk azt a pontot, ahol a csúcsból húzott magasság eléri a szemközti oldal egyenesét?`,
      options: ['Csúcspont', 'Talppont', 'Felezőpont', 'Végpont'],
      correctAnswer: 1,
      explanation: `A merőleges egyenes és az oldal egyenesének metszéspontja a magasság **talppontja** (jele például $T_c$).`,
      questionTypeBadge: 'Fogalmak',
    },
    {
      id: 'mag6-e-10',
      question: `Ha egy háromszögben a $C$ csúcsból húzott magasság a háromszögön belül van, hány kisebb derékszögű háromszögre bontja az eredeti háromszöget?`,
      options: ['$1$-re', '$2$-re', '$3$-ra', '$4$-re'],
      correctAnswer: 1,
      explanation: `A belső magasság két oldalán $90^\\circ$-os szög keletkezik, ezért pontosan **$2$ darab derékszögű háromszögre** bontja az eredeti háromszöget.`,
      questionTypeBadge: 'Felbontás',
    },
  ],
  medium: [
    {
      id: 'mag6-m-1',
      question: `Az alábbi tompaszögű $ABC$ háromszögben az $AB$ oldal egyenesét meghosszabbítottuk jobbra. Melyik szakasz az $AB$ oldalhoz tartozó magasság?`,
      options: ['A $CP$ szakasz', 'A $CB$ szakasz', 'A $CR$ szakasz', 'A $CT$ szakasz'],
      correctAnswer: 3,
      explanation: `Tompaszög esetén a magasság talppontja az oldal meghosszabbítására esik úgy, hogy a szakasz **merőleges** az $AB$ egyenesére — ez a **$CT$ szakasz**.`,
      questionTypeBadge: 'Tompaszögű eset',
      figure: (
        <IdentifyAltitudeQuizFigure
          variant="obtuse"
          title="Melyik szakasz az AB oldalhoz tartozó magasság?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'mag6-m-2',
      question: `Egy $ABC$ háromszögben $\\alpha = 52^\\circ$, és a $C$ csúcsból az $AB$ oldal belsejére bocsátott magasság talppontja $T_c$. Mekkora a $\\sphericalangle ACT_c$ szög?`,
      options: ['$28^\\circ$', '$38^\\circ$', '$52^\\circ$', '$42^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $AT_cC$ háromszög derékszögű ($\\sphericalangle AT_cC = 90^\\circ$), így a két hegyesszög összege $90^\\circ$. Ezért $\\sphericalangle ACT_c = 90^\\circ - 52^\\circ = \\mathbf{38^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
      figure: (
        <AltitudeAngleChasingFigure
          variant="single-altitude"
          alphaLabel="52°"
          askedLabel="?"
          title="Mekkora a ∡ACTc szög?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'mag6-m-3',
      question: `Egy $ABC$ derékszögű háromszögben $\\sphericalangle ACB = 90^\\circ$. Hány magassága esik egybe magával a háromszög oldalaival?`,
      options: ['$0$', '$1$', '$2$', '$3$'],
      correctAnswer: 2,
      explanation: `Derékszögű háromszögben a két **befogó** ($AC$ és $BC$) egymásra merőleges, ezért mindkettő maga is magasság ($2$ darab).`,
      questionTypeBadge: 'Derékszögű háromszög',
    },
    {
      id: 'mag6-m-4',
      question: `Egy tompaszögű háromszög három magassága közül hány esik a háromszögön **kívülre** (az oldalak meghosszabbítására)?`,
      options: ['$0$', '$1$', '$2$', '$3$'],
      correctAnswer: 2,
      explanation: `Tompaszögű háromszögben a tompaszögű csúcsból induló magasság **belül** halad, a két hegyesszögű csúcsból induló magasság pedig **kívülre** esik ($2$ darab).`,
      questionTypeBadge: 'Tompaszögű háromszög',
    },
    {
      id: 'mag6-m-5',
      question: `Egy háromszög oldalai $a = 10\\text{ cm}$, $b = 7\\text{ cm}$, $c = 5\\text{ cm}$. Melyik oldalhoz tartozik a **legrövidebb** magasság?`,
      options: [
        'Az $a = 10\\text{ cm}$-es oldalhoz',
        'A $b = 7\\text{ cm}$-es oldalhoz',
        'A $c = 5\\text{ cm}$-es oldalhoz',
        'Mindhárom magasság egyforma hosszú',
      ],
      correctAnswer: 0,
      explanation: `Ugyanannak a háromszögnek a **leghosszabb** oldalához tartozik a **legrövidebb** magasság ($a \\cdot m_a = b \\cdot m_b = c \\cdot m_c$). Így a $10\\text{ cm}$-es $a$ oldalhoz tartozik a legrövidebb magasság.`,
      questionTypeBadge: 'Oldal és magasság',
    },
    {
      id: 'mag6-m-6',
      question: `Egy háromszögben a $C$ csúcsból húzott $CT_c$ belső magasság $25^\\circ$-os ($\\sphericalangle ACT_c$) és $35^\\circ$-os ($\\sphericalangle BCT_c$) részekre osztja a $\\gamma$ szöget. Mekkorák rendre a háromszög $\\alpha$ és $\\beta$ szögei?`,
      options: [
        '$65^\\circ$ és $55^\\circ$',
        '$50^\\circ$ és $70^\\circ$',
        '$60^\\circ$ és $70^\\circ$',
        '$35^\\circ$ és $25^\\circ$',
      ],
      correctAnswer: 0,
      explanation: `A két derékszögű segédháromszögből: $\\alpha = 90^\\circ - 25^\\circ = \\mathbf{65^\\circ}$ és $\\beta = 90^\\circ - 35^\\circ = \\mathbf{55^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
    },
    {
      id: 'mag6-m-7',
      question: `Egy háromszögben az $a = 12\\text{ cm}$-es oldalhoz tartozó magasság $m_a = 4\\text{ cm}$. Mekkora a $b = 8\\text{ cm}$-es oldalhoz tartozó $m_b$ magasság?`,
      options: ['$3\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $a \\cdot m_a = b \\cdot m_b$, ezért $12 \\cdot 4 = 8 \\cdot m_b$, vagyis $48 = 8 \\cdot m_b$, ahonnan $m_b = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Magasság kiszámítása',
      figure: (
        <AltitudeInverseSideFigure
          sideALabel="a = 12 cm"
          sideBLabel="b = 8 cm"
          maLabel="ma = 4 cm"
          mbLabel="mb = ?"
          title="Mekkora az mb magasság?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'mag6-m-8',
      question: `Egy egyenlő szárú háromszög szárszöge $50^\\circ$. Ha meghúzzuk az alaphoz tartozó magasságot, mekkora szöget zár be ez a magasság az egyik szárral?`,
      options: ['$25^\\circ$', '$40^\\circ$', '$50^\\circ$', '$65^\\circ$'],
      correctAnswer: 0,
      explanation: `Egyenlő szárú háromszögben az alaphoz tartozó magasság szimmetriatengely, ezért felezi a szárszöget: $\\frac{50^\\circ}{2} = \\mathbf{25^\\circ}$. (Ellenőrzés: az alapon fekvő szög $65^\\circ$, és $90^\\circ - 65^\\circ = 25^\\circ$.)`,
      questionTypeBadge: 'Egyenlő szárú háromszög',
    },
    {
      id: 'mag6-m-9',
      question: `Egy $ABC$ háromszögben a $C$ csúcsból induló $CT_c$ magasság az $AB$ oldal belsejére esik, $\\sphericalangle ACT_c = 28^\\circ$ és $\\sphericalangle BCT_c = 41^\\circ$. Mekkora az $\\alpha$ és $\\beta$ szög?`,
      options: [
        '$52^\\circ$ és $49^\\circ$',
        '$62^\\circ$ és $49^\\circ$',
        '$62^\\circ$ és $39^\\circ$',
        '$72^\\circ$ és $59^\\circ$',
      ],
      correctAnswer: 1,
      explanation: `Az $AT_cC$ és $BT_cC$ derékszögű háromszögekből: $\\alpha = 90^\\circ - 28^\\circ = \\mathbf{62^\\circ}$, és $\\beta = 90^\\circ - 41^\\circ = \\mathbf{49^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
    },
    {
      id: 'mag6-m-10',
      question: `Mikor esik a háromszög egyik csúcsából induló magasság **pontosan az egyik szomszédos oldalra**?`,
      options: [
        'Ha a háromszög szabályos',
        'Ha a szemközti oldal egyik végpontjánál derékszög van',
        'Ha a háromszög tompaszögű',
        'Soha nem eshet oldalra',
      ],
      correctAnswer: 1,
      explanation: `Ha a szemközti oldal egyik csúcsánál $90^\\circ$-os (derék) szög van, akkor a harmadik csúcsot azzal összekötő befogó már merőleges az oldalra, tehát maga a magasság.`,
      questionTypeBadge: 'Következtetés',
    },
  ],
  hard: [
    {
      id: 'mag6-h-1',
      question: `Egy $ABC$ háromszögben $\\beta = 118^\\circ$. A $C$ csúcsból merőlegest bocsátunk az $AB$ oldal meghosszabbítására, talppontja $T$. Mekkora a $\\sphericalangle BCT$ szög?`,
      options: ['$28^\\circ$', '$32^\\circ$', '$62^\\circ$', '$118^\\circ$'],
      correctAnswer: 0,
      explanation: `A $B$ csúcsnál a mellékszög $\\sphericalangle TBC = 180^\\circ - 118^\\circ = 62^\\circ$. A $BTC$ derékszögű háromszögből $\\sphericalangle BCT = 90^\\circ - 62^\\circ = \\mathbf{28^\\circ}$.`,
      questionTypeBadge: 'Külső magasság',
    },
    {
      id: 'mag6-h-2',
      question: `Egy háromszög két oldala $a = 15\\text{ cm}$ és $b = 9\\text{ cm}$. A $b$ oldalhoz tartozó magasság $m_b = 5\\text{ cm}$. Mekkora az $a$ oldalhoz tartozó $m_a$ magasság?`,
      options: ['$3\\text{ cm}$', '$4{,}5\\text{ cm}$', '$6\\text{ cm}$', '$8{,}3\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `Mivel $a \\cdot m_a = b \\cdot m_b$, ezért $15 \\cdot m_a = 9 \\cdot 5 = 45$, ahonnan $m_a = \\frac{45}{15} = \\mathbf{3\\text{ cm}}$.`,
      questionTypeBadge: 'Oldal–magasság arány',
    },
    {
      id: 'mag6-h-3',
      question: `Egy háromszög három oldala $6\\text{ cm}$, $8\\text{ cm}$ és $10\\text{ cm}$, és tudjuk, hogy a $6\\text{ cm}$-es és a $8\\text{ cm}$-es oldal derékszöget zár be egymással. Mekkora a $10\\text{ cm}$-es oldalhoz tartozó magasság?`,
      options: ['$4\\text{ cm}$', '$4{,}8\\text{ cm}$', '$5\\text{ cm}$', '$7\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A két befogó egymás magassága, tehát az egyikhez ($6\\text{ cm}$) tartozó magasság $8\\text{ cm}$. Így $6 \\cdot 8 = 10 \\cdot m_c \\implies 48 = 10 \\cdot m_c \\implies m_c = \\mathbf{4{,}8\\text{ cm}}$.`,
      questionTypeBadge: 'Derékszögű háromszög',
    },
    {
      id: 'mag6-h-4',
      question: `Egy $ABC$ háromszögben a $C$ csúcsból induló $CT_c$ magasság **külső** helyzetű (a $T_c$ talppont az $AB$ szakasz $B$-n túli meghosszabbításán van). Tudjuk, hogy $\\alpha = 34^\\circ$ és $\\gamma = 26^\\circ$. Mekkora a $\\sphericalangle BCT_c$ szög?`,
      options: ['$26^\\circ$', '$30^\\circ$', '$34^\\circ$', '$60^\\circ$'],
      correctAnswer: 1,
      explanation: `Először számoljuk ki a $\\beta$ szöget: $\\beta = 180^\\circ - 34^\\circ - 26^\\circ = 120^\\circ$. A $B$-nél lévő mellékszög $\\sphericalangle T_cBC = 180^\\circ - 120^\\circ = 60^\\circ$. A $BT_cC$ derékszögű háromszögből $\\sphericalangle BCT_c = 90^\\circ - 60^\\circ = \\mathbf{30^\\circ}$.`,
      questionTypeBadge: 'Külső magasság szöge',
    },
    {
      id: 'mag6-h-5',
      question: `Egy szabályos háromszög egy csúcsából meghúzzuk a szemközti oldalra a magasságot. Milyen szöget zár be ez a magasság a másik két oldallal?`,
      options: ['$15^\\circ$-ot', '$30^\\circ$-ot', '$45^\\circ$-ot', '$60^\\circ$-ot'],
      correctAnswer: 1,
      explanation: `A szabályos háromszög minden belső szöge $60^\\circ$. A magasság által létrehozott derékszögű háromszögben a felső szög $90^\\circ - 60^\\circ = \\mathbf{30^\\circ}$ mindkét oldalon.`,
      questionTypeBadge: 'Szabályos háromszög',
    },
    {
      id: 'mag6-h-6',
      question: `Egy hegyesszögű $ABC$ háromszögben az $A$ csúcsból induló magasság a $BC$ oldalt a $T_a$ pontban metszi, a $B$ csúcsból induló pedig az $AC$ oldalt a $T_b$ pontban. Ha $\\alpha = 56^\\circ$ és $\\beta = 74^\\circ$, mekkora a $\\sphericalangle BAT_a$ és a $\\sphericalangle ABT_b$ szög **összege**?`,
      options: ['$50^\\circ$', '$80^\\circ$', '$100^\\circ$', '$130^\\circ$'],
      correctAnswer: 0,
      explanation: `Az $ABT_a$ derékszögű háromszögből $\\sphericalangle BAT_a = 90^\\circ - 74^\\circ = 16^\\circ$. Az $ABT_b$ derékszögű háromszögből $\\sphericalangle ABT_b = 90^\\circ - 56^\\circ = 34^\\circ$. Összegük: $16^\\circ + 34^\\circ = \\mathbf{50^\\circ}$.`,
      questionTypeBadge: 'Két magasság',
    },
    {
      id: 'mag6-h-7',
      question: `Egy háromszög három magassága $m_a = 6\\text{ cm}$, $m_b = 4\\text{ cm}$, $m_c = 3\\text{ cm}$. Melyik állítás **IGAZ** a háromszög oldalairól?`,
      options: [
        '$a > b > c$',
        '$c > b > a$',
        '$b > a > c$',
        '$a = b = c$',
      ],
      correctAnswer: 1,
      explanation: `A legrövidebb magassághoz tartozik a leghosszabb oldal, a leghosszabb magassághoz pedig a legrövidebb oldal. Mivel $m_c < m_b < m_a$, ezért az oldalak sorrendje: **$c > b > a$**.`,
      questionTypeBadge: 'Logikai sorrend',
    },
    {
      id: 'mag6-h-8',
      question: `Egy egyenlő szárú háromszög egyik alapon fekvő szöge $72^\\circ$. Mekkora szöget zár be az alaphoz tartozó magasság az egyik szárral?`,
      options: ['$18^\\circ$', '$24^\\circ$', '$36^\\circ$', '$54^\\circ$'],
      correctAnswer: 0,
      explanation: `Az alaphoz tartozó magasság derékszögű háromszöget alkot a szárral és az alap felével, így a kért szög $90^\\circ - 72^\\circ = \\mathbf{18^\\circ}$.`,
      questionTypeBadge: 'Egyenlő szárú háromszög',
    },
    {
      id: 'mag6-h-9',
      question: `Egy $ABC$ háromszögben az $a = 16\\text{ cm}$-es oldalhoz tartozó magasság $m_a = 6\\text{ cm}$, a $c$ oldalhoz tartozó magasság pedig $m_c = 12\\text{ cm}$. Mekkora a $c$ oldal hossza?`,
      options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$10\\text{ cm}$', '$12\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Ugyanabban a háromszögben az oldal és a hozzá tartozó magasság szorzata mindig egyenlő ($a \\cdot m_a = c \\cdot m_c$): $16 \\cdot 6 = 96 = c \\cdot 12 \\implies c = \\frac{96}{12} = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Oldalhossz kiszámítása',
    },
    {
      id: 'mag6-h-10',
      question: `Melyik állítás **HAMIS** a háromszög magasságairól?`,
      options: [
        'Minden háromszögnek pontosan $3$ magassága van.',
        'Hegyesszögű háromszögben minden magasság a háromszög belsejében halad.',
        'A magasság mindig felezi azt az oldalt, amelyikre merőleges.',
        'Derékszögű háromszögben a két befogó maga is magasság.',
      ],
      correctAnswer: 2,
      explanation: `A magasság a szemközti oldalra merőleges, de általános háromszögben **nem felezi** az oldalt (csak szimmetrikus, például egyenlő szárú háromszög alapjánál esik a felezőpontra).`,
      questionTypeBadge: 'Igaz-hamis',
    },
  ],
  cheatSheets: [
    {
      title: 'A magasság fogalma és jelölése',
      items: [
        '**Magasságvonal:** a csúcsból a szemközti oldal **egyenesére** bocsátott merőleges egyenes ($90^\\circ$).',
        '**Magasságszakasz ($m_a, m_b, m_c$):** a csúcs és a **talppont** ($T$) közötti szakasz hossza.',
        'Minden háromszögnek **$3$** magassága van.',
      ],
    },
    {
      title: 'A magasság helyzete háromszögtípusonként',
      items: [
        '**Hegyesszögű:** mindhárom magasságszakasz **belül** halad.',
        '**Derékszögű:** a két **befogó** maga is magasság ($90^\\circ$-ban találkoznak).',
        '**Tompaszögű:** a két hegyesszögű csúcsból induló magasság az oldal **meghosszabbítására** (kívülre) esik.',
      ],
    },
    {
      title: 'Szögszámítás és oldal–magasság kapcsolat',
      items: [
        'A belső magasság két **derékszögű háromszöget** hoz létre: a hegyesszög és a mellette lévő rész összege **$90^\\circ$**.',
        'Ugyanabban a háromszögben $a \\cdot m_a = b \\cdot m_b = c \\cdot m_c$ (hosszabb oldalhoz **rövidebb** magasság tartozik).',
      ],
    },
  ],
};
