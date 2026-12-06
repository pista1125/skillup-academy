import type { PracticeQuizSet } from '../../../../types';
import {
  AltitudeAngleChasingFigure,
  AltitudeInverseSideFigure,
  OrthocenterLocationFigure,
} from '../figures';

/**
 * 9.3 Magasságvonal, magasságpont – 8. osztályos kvíz ('9-osztaly').
 */
export const magassagQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'mag8-e-1',
      question: `Hogyan nevezzük a háromszög három magasságvonalának közös metszéspontját?`,
      options: ['Súlypont', 'Magasságpont', 'Köré írt kör középpontja', 'Beírt kör középpontja'],
      correctAnswer: 1,
      explanation: `A háromszög három magasságvonala egy pontban metszi egymást; ezt a pontot **magasságpontnak** ($M$) nevezzük.`,
      questionTypeBadge: 'Definíció',
    },
    {
      id: 'mag8-e-2',
      question: `Hol található a **hegyesszögű** háromszög magasságpontja ($M$)?`,
      options: [
        'A háromszög belsejében',
        'A háromszög egyik csúcsában',
        'A leghosszabb oldal felezőpontjában',
        'A háromszögön kívül',
      ],
      correctAnswer: 0,
      explanation: `Hegyesszögű háromszögben mindhárom magasság a háromszögön belül fut, ezért a **magasságpont a háromszög belsejében** van.`,
      questionTypeBadge: 'Magasságpont helye',
      figure: (
        <OrthocenterLocationFigure
          triangleType="acute"
          title="Hegyesszögű háromszög három magasságvonala"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'mag8-e-3',
      question: `Hol található egy **derékszögű** háromszög magasságpontja?`,
      options: [
        'Az átfogó felezőpontjában',
        'A derékszögű csúcsban',
        'A háromszög belsejében, az átfogóhoz közel',
        'A háromszögön kívül',
      ],
      correctAnswer: 1,
      explanation: `Derékszögű háromszögben a két befogó merőleges egymásra, tehát mindkettő magasságvonal. Így mindhárom magasságvonal a **derékszögű csúcsban** metszi egymást.`,
      questionTypeBadge: 'Magasságpont helye',
    },
    {
      id: 'mag8-e-4',
      question: `Hol helyezkedik el egy **tompaszögű** háromszög magasságpontja?`,
      options: [
        'Mindig a háromszög belsejében',
        'A tompaszögű csúcsban',
        'A háromszögön kívül',
        'A leghosszabb oldalon',
      ],
      correctAnswer: 2,
      explanation: `Tompaszögű háromszögben a két hegyesszögű csúcsból induló magasságvonal az oldalak meghosszabbítására esik, és a három egyenes a **háromszögön kívül** metszi egymást.`,
      questionTypeBadge: 'Magasságpont helye',
    },
    {
      id: 'mag8-e-5',
      question: `Egy $ABC$ derékszögű háromszögben $\\sphericalangle ACB = 90^\\circ$, a befogók hossza $AC = 9\\text{ cm}$ és $BC = 12\\text{ cm}$. Mekkora a $BC$ oldalhoz tartozó $m_a$ magasság?`,
      options: ['$6\\text{ cm}$', '$9\\text{ cm}$', '$12\\text{ cm}$', '$15\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Derékszögű háromszögben az egyik befogóra merőleges magasság maga a **másik befogó**. Így a $BC = a$ oldalhoz tartozó magasság az $AC$ befogó, azaz **$9\\text{ cm}$**.`,
      questionTypeBadge: 'Derékszögű háromszög',
    },
    {
      id: 'mag8-e-6',
      question: `Melyik állítás **IGAZ** a magasságvonalra?`,
      options: [
        'Mindig felezi a szemközti oldalt.',
        'Mindig merőleges a szemközti oldal egyenesére.',
        'Mindig felezi a csúcsnál lévő belső szöget.',
        'Mindig átmegy a háromszög oldalfelező pontján.',
      ],
      correctAnswer: 1,
      explanation: `A magasságvonal a csúcsból a szemközti oldal egyenesére bocsátott **merőleges** egyenes. Oldal- vagy szögfelezés csak speciális (pl. egyenlő szárú) esetben teljesül.`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'mag8-e-7',
      question: `Ha egy háromszög magasságpontja ($M$) **pontosan egybeesik az egyik csúccsal**, milyen típusú a háromszög a szögei szerint?`,
      options: ['Hegyesszögű', 'Derékszögű', 'Tompaszögű', 'Csak szabályos lehet'],
      correctAnswer: 1,
      explanation: `Csak **derékszögű** háromszögben esik a magasságpont a háromszög egyik csúcsába (mégpedig a derékszögű csúcsba).`,
      questionTypeBadge: 'Következtetés',
    },
    {
      id: 'mag8-e-8',
      question: `Egy háromszög oldalai $a = 6\\text{ cm}$, $b = 9\\text{ cm}$, $c = 11\\text{ cm}$. Melyik oldalhoz tartozik a **leghosszabb** magasság?`,
      options: ['Az $a = 6\\text{ cm}$-es oldalhoz', 'A $b = 9\\text{ cm}$-es oldalhoz', 'A $c = 11\\text{ cm}$-es oldalhoz', 'Mindhárom magasság egyforma'],
      correctAnswer: 0,
      explanation: `Az $a \\cdot m_a = b \\cdot m_b = c \\cdot m_c$ összefüggés miatt a **legrövidebb oldalhoz** ($a = 6\\text{ cm}$) tartozik a **leghosszabb magasság**.`,
      questionTypeBadge: 'Oldal–magasság kapcsolat',
    },
    {
      id: 'mag8-e-9',
      question: `Egy egyenlő szárú háromszög alapon fekvő szöge $50^\\circ$. Hány fokos szöget zár be az alaphoz tartozó magasságvonal az egyik szárral?`,
      options: ['$25^\\circ$', '$40^\\circ$', '$50^\\circ$', '$90^\\circ$'],
      correctAnswer: 1,
      explanation: `Az alaphoz tartozó magasságvonal derékszögű háromszöget alkot a szárral és az alap felével, így $90^\\circ - 50^\\circ = \\mathbf{40^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
    },
    {
      id: 'mag8-e-10',
      question: `Egy hegyesszögű $ABC$ háromszögben $\\gamma = 64^\\circ$. Az $A$ és $B$ csúcsból induló magasságvonalak az $M$ magasságpontban metszik egymást. Mekkora az $\\sphericalangle AMB$ szög?`,
      options: ['$64^\\circ$', '$116^\\circ$', '$128^\\circ$', '$90^\\circ$'],
      correctAnswer: 1,
      explanation: `A $CT_bMT_a$ négyszög két derékszöge miatt $\\sphericalangle T_bMT_a = 180^\\circ - \\gamma = 180^\\circ - 64^\\circ = \\mathbf{116^\\circ}$, és $\\sphericalangle AMB$ ennek a csúcsszöge.`,
      questionTypeBadge: 'Magasságpont szöge',
      figure: (
        <AltitudeAngleChasingFigure
          variant="orthocenter-quad"
          gammaLabel="64°"
          askedLabel="?"
          title="Mekkora az ∡AMB szög?"
          maxWidth={380}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'mag8-m-1',
      question: `Egy hegyesszögű $ABC$ háromszögben $\\alpha = 48^\\circ$ és $\\beta = 62^\\circ$. Mekkora az $A$ és $B$ csúcsból induló magasságvonalak által bezárt $\\sphericalangle AMB$ szög?`,
      options: ['$70^\\circ$', '$110^\\circ$', '$118^\\circ$', '$132^\\circ$'],
      correctAnswer: 1,
      explanation: `Először $\\gamma = 180^\\circ - 48^\\circ - 62^\\circ = 70^\\circ$. A $CT_bMT_a$ négyszögből $\\sphericalangle AMB = 180^\\circ - 70^\\circ = \\mathbf{110^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
    },
    {
      id: 'mag8-m-2',
      question: `Egy hegyesszögű $ABC$ háromszög magasságpontja $M$, és tudjuk, hogy $\\sphericalangle AMB = 128^\\circ$. Mekkora a háromszög $C$ csúcsánál lévő $\\gamma$ szög?`,
      options: ['$26^\\circ$', '$52^\\circ$', '$64^\\circ$', '$128^\\circ$'],
      correctAnswer: 1,
      explanation: `Hegyesszögű háromszögben $\\sphericalangle AMB + \\gamma = 180^\\circ$, ezért $\\gamma = 180^\\circ - 128^\\circ = \\mathbf{52^\\circ}$.`,
      questionTypeBadge: 'Visszafelé szögszámítás',
    },
    {
      id: 'mag8-m-3',
      question: `Egy háromszögben $a = 12\\text{ cm}$, $m_a = 5\\text{ cm}$, és a $b$ oldalhoz tartozó magasság $m_b = 6\\text{ cm}$. Mekkora a $b$ oldal hossza?`,
      options: ['$8\\text{ cm}$', '$10\\text{ cm}$', '$14{,}4\\text{ cm}$', '$15\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az $a \\cdot m_a = b \\cdot m_b$ egyenlőség alapján $12 \\cdot 5 = b \\cdot 6 \\implies 60 = 6b \\implies b = \\mathbf{10\\text{ cm}}$.`,
      questionTypeBadge: 'Fordított arányosság',
    },
    {
      id: 'mag8-m-4',
      question: `Egy háromszög két oldalának aránya $a : b = 3 : 4$. Milyen arányban áll egymással a hozzájuk tartozó két magasság ($m_a : m_b$)?`,
      options: ['$3 : 4$', '$4 : 3$', '$9 : 16$', '$1 : 2$'],
      correctAnswer: 1,
      explanation: `Mivel $a \\cdot m_a = b \\cdot m_b$, ezért $\\dfrac{m_a}{m_b} = \\dfrac{b}{a} = \\mathbf{4 : 3}$ (a rövidebb oldalhoz tartozik a hosszabb magasság).`,
      questionTypeBadge: 'Arányok',
    },
    {
      id: 'mag8-m-5',
      question: `Egy $ABC$ háromszögben a $C$ csúcsnál tompaszög van ($\\gamma = 115^\\circ$). Az $M$ magasságpont a háromszögön kívül helyezkedik el. Mekkora az $A$ és $B$ csúcsból induló magasságvonalak által az $M$ pontnál bezárt **hegyesszög** ($\\sphericalangle AMB$)?`,
      options: ['$25^\\circ$', '$65^\\circ$', '$115^\\circ$', '$75^\\circ$'],
      correctAnswer: 1,
      explanation: `A $T_a$ és $T_b$ talppontok a $C$-n túli oldalmeghosszabbításokra esnek, így a $CT_aMT_b$ négyszög (vagy a csúcsszöges segédháromszög) alapján a magasságvonalak hegyesszöge $180^\\circ - 115^\\circ = \\mathbf{65^\\circ}$.`,
      questionTypeBadge: 'Tompaszögű magasságpont',
      figure: (
        <OrthocenterLocationFigure
          triangleType="obtuse"
          title="Tompaszögű háromszög magasságpontja (M)"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'mag8-m-6',
      question: `Egy $ABC$ derékszögű háromszögben $\\sphericalangle ACB = 90^\\circ$, $\\alpha = 36^\\circ$, és a $C$ csúcsból az $AB$ átfogóra bocsátott magasság talppontja $T_c$. Mekkora a $\\sphericalangle BCT_c$ szög?`,
      options: ['$36^\\circ$', '$54^\\circ$', '$45^\\circ$', '$72^\\circ$'],
      correctAnswer: 0,
      explanation: `Először $\\beta = 90^\\circ - 36^\\circ = 54^\\circ$. A $BT_cC$ derékszögű háromszögből $\\sphericalangle BCT_c = 90^\\circ - 54^\\circ = \\mathbf{36^\\circ}$ (megegyezik $\\alpha$-val!).`,
      questionTypeBadge: 'Derékszögű háromszög',
    },
    {
      id: 'mag8-m-7',
      question: `Egy háromszög oldalai $a = 18\\text{ cm}$ és $b = 12\\text{ cm}$. A $b$ oldalhoz tartozó magasság $m_b = 9\\text{ cm}$. Mekkora az $a$ oldalhoz tartozó $m_a$ magasság?`,
      options: ['$4\\text{ cm}$', '$6\\text{ cm}$', '$13{,}5\\text{ cm}$', '$8\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$18 \\cdot m_a = 12 \\cdot 9 = 108 \\implies m_a = \\frac{108}{18} = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Magasság kiszámítása',
      figure: (
        <AltitudeInverseSideFigure
          sideALabel="a = 18 cm"
          sideBLabel="b = 12 cm"
          maLabel="ma = ?"
          mbLabel="mb = 9 cm"
          title="Mekkora az ma magasság?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'mag8-m-8',
      question: `Melyik háromszögben esik egybe az egyik magasságvonal a hozzá tartozó oldal felezőmerőlegesével?`,
      options: [
        'Csak derékszögű háromszögben',
        'Egyenlő szárú háromszögben (az alaphoz tartozó magasság)',
        'Minden háromszögben',
        'Egyetlen háromszögben sem',
      ],
      correctAnswer: 1,
      explanation: `Egyenlő szárú háromszögben a két egyenlő szár közös csúcsából az alapra bocsátott magasság egyben szimmetriatengely, így merőlegesen felezi az alapot.`,
      questionTypeBadge: 'Szimmetria és magasság',
    },
    {
      id: 'mag8-m-9',
      question: `Egy $ABC$ hegyesszögű háromszögben az $A$ és $C$ csúcsból húzott magasságok metszéspontja $M$. Ha $\\sphericalangle AMC = 112^\\circ$, mekkora a háromszög $\\beta$ szöge?`,
      options: ['$22^\\circ$', '$56^\\circ$', '$68^\\circ$', '$112^\\circ$'],
      correctAnswer: 2,
      explanation: `A $B$ csúcsból kiinduló két oldalra bocsátott magasságok szöge $\\sphericalangle AMC = 180^\\circ - \\beta$, ezért $\\beta = 180^\\circ - 112^\\circ = \\mathbf{68^\\circ}$.`,
      questionTypeBadge: 'Magasságpont szöge',
    },
    {
      id: 'mag8-m-10',
      question: `Ha egy háromszög egyik oldala a $20\\%$-ával hosszabb egy másik oldalánál ($a = 1{,}2 \\cdot b$), akkor a hozzá tartozó magasság hányszorosa a másik magasságnak ($m_a / m_b$)?`,
      options: ['$\\frac{6}{5}$-szöröse', '$\\frac{5}{6}$-szorosa', '$\\frac{4}{5}$-szöröse', '$\\frac{3}{4}$-szerese'],
      correctAnswer: 1,
      explanation: `Mivel $a = \\frac{6}{5}b$ és $a \\cdot m_a = b \\cdot m_b$, ezért $\\dfrac{m_a}{m_b} = \\dfrac{b}{a} = \\mathbf{\\frac{5}{6}}$.`,
      questionTypeBadge: 'Arányosság',
    },
  ],
  hard: [
    {
      id: 'mag8-h-1',
      question: `Egy $ABC$ hegyesszögű háromszögben a $B$ csúcsból húzott magasság talppontja $T_b$, az $A$ csúcsból húzott magasság talppontja $T_a$, metszéspontjuk $M$. Ha $\\sphericalangle MAB = 24^\\circ$ és $\\sphericalangle MBA = 32^\\circ$, mekkora a háromszög $\\gamma$ szöge?`,
      options: ['$56^\\circ$', '$66^\\circ$', '$124^\\circ$', '$34^\\circ$'],
      correctAnswer: 0,
      explanation: `Az $ABM$ háromszögből $\\sphericalangle AMB = 180^\\circ - (24^\\circ + 32^\\circ) = 124^\\circ$. Mivel hegyesszögű háromszögben $\\gamma = 180^\\circ - \\sphericalangle AMB$, ezért $\\gamma = 180^\\circ - 124^\\circ = \\mathbf{56^\\circ}$.`,
      questionTypeBadge: 'Összetett szögszámítás',
    },
    {
      id: 'mag8-h-2',
      question: `Egy háromszög oldalai arányosak a $3 : 4 : 6$ számokkal ($a : b : c = 3 : 4 : 6$). Milyen arányban áll egymással a három magasság ($m_a : m_b : m_c$)?`,
      options: ['$6 : 4 : 3$', '$4 : 3 : 2$', '$3 : 4 : 6$', '$2 : 3 : 4$'],
      correctAnswer: 1,
      explanation: `Mivel $a \\cdot m_a = b \\cdot m_b = c \\cdot m_c = K$, ezért $m_a : m_b : m_c = \\frac{1}{3} : \\frac{1}{4} : \\frac{1}{6}$. Mindegyiket $12$-vel szorozva: $\\mathbf{4 : 3 : 2}$.`,
      questionTypeBadge: 'Hármas arány',
    },
    {
      id: 'mag8-h-3',
      question: `Egy $ABC$ háromszög magasságpontja $M$ egybeesik a $B$ csúccsal, továbbá $\\alpha = 37^\\circ$. Mekkora a $\\gamma$ szög, és mekkora a $B$-ből az $AC$-re bocsátott magasság által az $AB$ oldallal bezárt szög?`,
      options: [
        '$\\gamma = 53^\\circ$ és $53^\\circ$',
        '$\\gamma = 53^\\circ$ és $37^\\circ$',
        '$\\gamma = 37^\\circ$ és $53^\\circ$',
        '$\\gamma = 63^\\circ$ és $27^\\circ$',
      ],
      correctAnswer: 0,
      explanation: `Ha $M = B$, akkor a háromszög derékszögű a $B$ csúcsnál ($\\beta = 90^\\circ$), tehát $\\gamma = 90^\\circ - 37^\\circ = \\mathbf{53^\\circ}$. A $B$-ből induló $BT_b$ magasság az $ABT_b$ derékszögű háromszögben $\\sphericalangle ABT_b = 90^\\circ - 37^\\circ = \\mathbf{53^\\circ}$-os szöget zár be $AB$-vel.`,
      questionTypeBadge: 'Derékszögű háromszög',
    },
    {
      id: 'mag8-h-4',
      question: `Egy háromszögben a $b$ és $c$ oldalhoz tartozó magasságok összege $m_b + m_c = 15\\text{ cm}$, a két oldal aránya pedig $b : c = 2 : 3$. Mekkora a $b$ oldalhoz tartozó $m_b$ magasság?`,
      options: ['$6\\text{ cm}$', '$9\\text{ cm}$', '$10\\text{ cm}$', '$5\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $b : c = 2 : 3$, a fordított arányosság miatt $m_b : m_c = 3 : 2$. A $15\\text{ cm}$-t $3:2$ arányban felosztva $1$ rész $= 15 / 5 = 3\\text{ cm}$, így $m_b = 3 \\cdot 3 = \\mathbf{9\\text{ cm}}$.`,
      questionTypeBadge: 'Arányos osztás',
    },
    {
      id: 'mag8-h-5',
      question: `Egy tompaszögű $ABC$ háromszögben a $C$ csúcsnál lévő $\\gamma$ tompaszög $122^\\circ$-os, az $A$ csúcsnál lévő szög $\\alpha = 26^\\circ$. Mekkora a $\\sphericalangle T_aAB$ szög, ha $T_a$ az $A$-ból a $BC$ egyenesére bocsátott magasság talppontja?`,
      options: ['$26^\\circ$', '$32^\\circ$', '$58^\\circ$', '$64^\\circ$'],
      correctAnswer: 2,
      explanation: `Először számítsuk ki a $\\beta$ szöget: $\\beta = 180^\\circ - 122^\\circ - 26^\\circ = 32^\\circ$. A $BT_aA$ háromszögben a $T_a$ talppontnál derékszög van ($\\sphericalangle BT_aA = 90^\\circ$, mert $T_a$ a $BC$ meghosszabbításán fekszik), így $\\sphericalangle T_aAB = 90^\\circ - \\beta = 90^\\circ - 32^\\circ = \\mathbf{58^\\circ}$.`,
      questionTypeBadge: 'Tompaszögű szögszámítás',
    },
    {
      id: 'mag8-h-6',
      question: `Egy egyenlő szárú $ABC$ háromszögben ($AC = BC$) az alaphoz tartozó magasság ($CT_c$) és a szárhoz tartozó magasság ($AT_a$) az $M$ magasságpontban metszik egymást, és $\\sphericalangle AMC = 115^\\circ$. Mekkorák a háromszög belső szögei?`,
      options: [
        '$65^\\circ, 65^\\circ, 50^\\circ$',
        '$50^\\circ, 50^\\circ, 80^\\circ$',
        '$70^\\circ, 70^\\circ, 40^\\circ$',
        '$57{,}5^\\circ, 57{,}5^\\circ, 65^\\circ$',
      ],
      correctAnswer: 0,
      explanation: `Mivel $\\sphericalangle AMC = 115^\\circ$, az $AT_a$ és $CT_c$ magasságvonalak metszéspontjánál $\\beta = 180^\\circ - 115^\\circ = \\mathbf{65^\\circ}$. Mivel az $ABC$ háromszög egyenlő szárú ($AC = BC$), $\\alpha = \\beta = \\mathbf{65^\\circ}$, a szárszög pedig $\\gamma = 180^\\circ - 2 \\cdot 65^\\circ = \\mathbf{50^\\circ}$.`,
      questionTypeBadge: 'Egyenlő szárú + M',
    },
    {
      id: 'mag8-h-7',
      question: `Egy $ABC$ hegyesszögű háromszögben az $A$ és $B$ csúcsból húzott magasságok metszéspontja $M$. Melyik állítás **BIZTOSAN IGAZ** az $\\sphericalangle ABM$ és az $\\alpha$ szögek kapcsolatára?`,
      options: [
        '$\\sphericalangle ABM + \\alpha = 90^\\circ$',
        '$\\sphericalangle ABM + \\alpha = 180^\\circ$',
        '$\\sphericalangle ABM = \\alpha$',
        'Az összeg csak egyenlő szárú háromszögben állandó',
      ],
      correctAnswer: 0,
      explanation: `A $B$ csúcsból induló $BT_b$ magasság merőleges az $AC$ oldalra, ezért az $ABT_b$ derékszögű háromszögben a két hegyesszög összege $90^\\circ$: $\\sphericalangle ABM + \\alpha = \\mathbf{90^\\circ}$.`,
      questionTypeBadge: 'Bizonyítás',
    },
    {
      id: 'mag8-h-8',
      question: `Egy $ABC$ háromszög magasságai $m_a = 12\\text{ cm}$, $m_b = 15\\text{ cm}$, $m_c = 20\\text{ cm}$. Ha a leghosszabb oldal $a = 25\\text{ cm}$, mekkora a háromszög kerülete?`,
      options: ['$55\\text{ cm}$', '$60\\text{ cm}$', '$65\\text{ cm}$', '$70\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az állandó szorzat: $a \\cdot m_a = 25 \\cdot 12 = 300$. Ebből $b = \\frac{300}{15} = 20\\text{ cm}$ és $c = \\frac{300}{20} = 15\\text{ cm}$. A kerület: $K = 25 + 20 + 15 = \\mathbf{60\\text{ cm}}$. (Ez éppen egy derékszögű háromszög!)`,
      questionTypeBadge: 'Kerületszámítás',
    },
    {
      id: 'mag8-h-9',
      question: `Melyik háromszögre teljesül, hogy a magasságpontja ($M$) a háromszögön **belül** van, és távolsága a három csúcstól egyforma ($MA = MB = MC$)?`,
      options: [
        'Minden egyenlő szárú háromszögre',
        'Csak a szabályos (egyenlő oldalú) háromszögre',
        'A derékszögű egyenlő szárú háromszögre',
        'Egyetlen háromszögre sem',
      ],
      correctAnswer: 1,
      explanation: `Ha $MA = MB = MC$, akkor a magasságpont egybeesik a körülírt kör középpontjával ($M = K$). Ez pontosan a **szabályos háromszögre** teljesül.`,
      questionTypeBadge: 'Különleges eset',
    },
    {
      id: 'mag8-h-10',
      question: `Egy $ABC$ hegyesszögű háromszögben a $C$ csúcsból húzott magasság $22^\\circ$-os ($\\sphericalangle ACT_c$) és $36^\\circ$-os ($\\sphericalangle BCT_c$) részekre osztja a $\\gamma$ szöget. Mekkora az $A$ és $B$ csúcsból húzott magasságok által bezárt $\\sphericalangle AMB$ tompaszög?`,
      options: ['$58^\\circ$', '$112^\\circ$', '$122^\\circ$', '$132^\\circ$'],
      correctAnswer: 2,
      explanation: `A teljes $\\gamma$ szög $\\gamma = 22^\\circ + 36^\\circ = 58^\\circ$. A magasságpontnál bezárt $\\sphericalangle AMB$ szög pedig $180^\\circ - \\gamma = 180^\\circ - 58^\\circ = \\mathbf{122^\\circ}$.`,
      questionTypeBadge: 'Kombinált szögszámítás',
    },
  ],
  cheatSheets: [
    {
      title: 'Magasságvonalak és a magasságpont (M)',
      items: [
        'A három magasságvonal mindig **egyetlen pontban** ($M$, magasságpont) metszi egymást.',
        '**Hegyesszögű:** $M$ a háromszög **belsejében** van.',
        '**Derékszögű:** $M$ a **derékszögű csúcsban** van (a két befogó maga a magasság).',
        '**Tompaszögű:** $M$ a háromszögön **kívül** található.',
      ],
    },
    {
      title: 'Magasságpontos szögszámítás',
      items: [
        'A $CT_c$ belső magasságnál: $\\sphericalangle ACT_c = 90^\\circ - \\alpha$ és $\\sphericalangle BCT_c = 90^\\circ - \\beta$.',
        'Hegyesszögű háromszögben a $CT_bMT_a$ négyszögből: $\\sphericalangle AMB = 180^\\circ - \\gamma$.',
      ],
    },
    {
      title: 'Oldalhossz és magasság fordított aránya',
      items: [
        'Ugyanabban a háromszögben $a \\cdot m_a = b \\cdot m_b = c \\cdot m_c$.',
        'A **hosszabb oldalhoz** mindig **rövidebb magasság** tartozik ($a : b = m_b : m_a$).',
      ],
    },
  ],
};
