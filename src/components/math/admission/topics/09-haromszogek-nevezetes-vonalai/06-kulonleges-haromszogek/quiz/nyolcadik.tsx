import type { PracticeQuizSet } from '../../../../types';
import {
  EquilateralCentersFigure,
  IsoscelesCoincidentLineFigure,
  RightTriangleSpecialLinesFigure,
} from '../figures';

/**
 * 9.6 Nevezetes vonalak különleges háromszögekben – 8. osztályos gyakorló kvíz ('9-osztaly').
 * Prefix: kuh8- (e-1..10, m-1..10, h-1..10).
 */
export const kulonlegesQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'kuh8-e-1',
      question: `Egy egyenlő szárú $ABC$ háromszögben ($AC = BC$) melyik oldalhoz tartozó nevezetes vonalak esnek egybe a szimmetriatengellyel?`,
      options: [
        'Csak az egyik szárhoz ($AC$) tartozók',
        'Az $AB$ alaphoz tartozó magasság, súlyvonal, szögfelező és oldalfelező merőleges',
        'Mindhárom oldalhoz tartozó magasság, súlyvonal és szögfelező',
        'Egyik sem esik egybe egyenlő szárú háromszögben',
      ],
      correctAnswer: 1,
      explanation: `Egy általános egyenlő szárú háromszög szimmetriatengelye a $C$ csúcsból az $AB$ alapra húzott vonal, amely egyszerre **$m_c$ magasság, $s_c$ súlyvonal, $f_\\gamma$ szögfelező és $f_c$ alapfelező merőleges**.`,
      questionTypeBadge: 'Egyenlő szárú háromszög',
    },
    {
      id: 'kuh8-e-2',
      question: `Melyik háromszögben esik egybe egyetlen pontban **mind a négy** nevezetes pont ($K = O = M = S$)?`,
      options: [
        'Minden egyenlő szárú háromszögben',
        'A szabályos (egyenlő oldalú) háromszögben',
        'A derékszögű háromszögben',
        'Bármely hegyesszögű háromszögben',
      ],
      correctAnswer: 1,
      explanation: `Egyedül a **szabályos háromszögben** esik egybe mind a négy nevezetes pont ($K = O = M = S$). Egyenlő szárú háromszögben csak egy egyenesen sorakoznak.`,
      questionTypeBadge: 'Nevezetes pontok',
    },
    {
      id: 'kuh8-e-3',
      question: `Hol található a **derékszögű háromszög** köré írt körének középpontja ($K$)?`,
      options: [
        'A derékszögű csúcsban',
        'Az átfogó felezőpontjában',
        'A rövidebb befogó felezőpontjában',
        'A háromszögön kívül',
      ],
      correctAnswer: 1,
      explanation: `A Thalész-tétel szerint a derékszögű háromszög köré írt körének középpontja pontosan **az átfogó felezőpontja** ($K = F_c$).`,
      questionTypeBadge: 'Derékszögű háromszög',
    },
    {
      id: 'kuh8-e-4',
      question: `Hol található a **derékszögű háromszög** magasságpontja ($M$)?`,
      options: [
        'Az átfogó felezőpontjában',
        'A derékszögű csúcsban',
        'A háromszögön kívül',
        'Az átfogó harmadolópontjában',
      ],
      correctAnswer: 1,
      explanation: `Derékszögű háromszögben a két befogó merőleges egymásra, így maguk is magasságvonalak — metszéspontjuk a **derékszögű csúcs** ($M = C$).`,
      questionTypeBadge: 'Magasságpont',
    },
    {
      id: 'kuh8-e-5',
      question: `Az ábrán látható derékszögű háromszög átfogója $AB = 14\\text{ cm}$. Mekkora az átfogóhoz tartozó $CK$ súlyvonal hossza?`,
      options: ['$3{,}5\\text{ cm}$', '$7\\text{ cm}$', '$14\\text{ cm}$', '$28\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Derékszögű háromszögben $K$ a köré írt kör középpontja, ezért $CK = KA = KB = R = \\frac{14}{2} = \\mathbf{7\\text{ cm}}$.`,
      questionTypeBadge: 'Átfogó súlyvonala',
      figure: (
        <RightTriangleSpecialLinesFigure
          mode="circumcenter"
          hypLabel="14 cm"
          medianLabel="?"
          title="Mekkora az átfogóhoz tartozó súlyvonal?"
          footer="K az AB átfogó felezőpontja."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kuh8-e-6',
      question: `Egy szabályos háromszög magassága $m = 9\\text{ cm}$. Mekkora a **beírt körének** sugara ($r$)?`,
      options: ['$1{,}5\\text{ cm}$', '$3\\text{ cm}$', '$4{,}5\\text{ cm}$', '$6\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Szabályos háromszögben a közös középpont $2 : 1$ arányban osztja a magasságot, így a beírt kör sugara a magasság harmada: $r = \\frac{9}{3} = \\mathbf{3\\text{ cm}}$.`,
      questionTypeBadge: 'Szabályos háromszög',
      figure: (
        <EquilateralCentersFigure
          rLabel="r = ?"
          RLabel="R = 2r"
          mLabel="m = 9 cm"
          title="Szabályos háromszög: m = 9 cm"
          footer="A középpont 2 : 1 arányban osztja a magasságot."
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kuh8-e-7',
      question: `Egy szabályos háromszög magassága $m = 12\\text{ cm}$. Mekkora a **köré írt körének** sugara ($R$)?`,
      options: ['$4\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$', '$10\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Szabályos háromszögben a köré írt kör sugara a magasság kétharmada: $R = \\frac{2}{3} \\cdot 12 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Szabályos háromszög',
    },
    {
      id: 'kuh8-e-8',
      question: `Az ábrán látható egyenlő szárú $ABC$ háromszögben ($AC = BC$) a szárszög $\\sphericalangle ACB = 68^\\circ$. Mekkora szöget zár be az alaphoz tartozó $m_c = CT$ magasság az $AC$ szárral ($\\sphericalangle ACT$)?`,
      options: ['$22^\\circ$', '$34^\\circ$', '$56^\\circ$', '$68^\\circ$'],
      correctAnswer: 1,
      explanation: `Egyenlő szárú háromszögben az alaphoz tartozó magasság egyben a szárszög szögfelezője is, tehát $\\sphericalangle ACT = \\frac{68^\\circ}{2} = \\mathbf{34^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
      figure: (
        <IsoscelesCoincidentLineFigure
          showCenters={false}
          showRightAngle
          halfApexLabel="?"
          title="Egyenlő szárú háromszög: szárszög = 68°"
          footer="Az alaphoz tartozó magasság felezi a szárszöget."
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kuh8-e-9',
      question: `Egy egyenlő szárú háromszög alapja $AB = 12\\text{ cm}$, az alaphoz tartozó magasság talppontja $T$. Mekkora az $AT$ szakasz hossza?`,
      options: ['$3\\text{ cm}$', '$4\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Egyenlő szárú háromszögben az alaphoz tartozó magasság egyben súlyvonal is, tehát $T$ felezi az alapot: $AT = \\frac{12}{2} = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Oldalfelezés',
    },
    {
      id: 'kuh8-e-10',
      question: `Melyik háromszögben igaz, hogy mind a négy nevezetes pont ($K, O, M, S$) **ugyanazon az egyenesen** fekszik (de általában nem esnek egybe)?`,
      options: [
        'Csak derékszögű háromszögben',
        'Egyenlő szárú (nem szabályos) háromszögben',
        'Csak tompaszögű háromszögben',
        'Egyik háromszögben sem',
      ],
      correctAnswer: 1,
      explanation: `Egyenlő szárú háromszögben a szimmetriatengely egyben $f_c$, $f_\\gamma$, $m_c$ és $s_c$, így mind a négy nevezetes pont ($K, O, M, S$) rajta van ezen az egyetlen szimmetriatengelyen.`,
      questionTypeBadge: 'Elmélet',
    },
  ],
  medium: [
    {
      id: 'kuh8-m-1',
      question: `Az ábrán látható egyenlő szárú $ABC$ háromszögben ($AC = BC$) az alapon fekvő $\\sphericalangle CAB$ szög $52^\\circ$. Hány fokos az $m_c$ magasság és az $AC$ szár által bezárt $\\sphericalangle ACT$ szög?`,
      options: ['$26^\\circ$', '$38^\\circ$', '$52^\\circ$', '$76^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $ATC$ derékszögű háromszögben $\\sphericalangle ATC = 90^\\circ$ és $\\sphericalangle CAT = 52^\\circ$, ezért $\\sphericalangle ACT = 90^\\circ - 52^\\circ = \\mathbf{38^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
      figure: (
        <IsoscelesCoincidentLineFigure
          showCenters={false}
          showRightAngle
          baseAngleLabel="52°"
          halfApexLabel="?"
          title="Mekkora a szárszög fele (∢ACT)?"
          footer="Használd az ATC derékszögű háromszöget!"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kuh8-m-2',
      question: `Egy szabályos háromszög köré írt körének sugara $R = 6\\text{ cm}$. Mekkora a **beírt kör sugara ($r$)** és a **magasság ($m$)**?`,
      options: [
        '$r = 3\\text{ cm}$ és $m = 9\\text{ cm}$',
        '$r = 2\\text{ cm}$ és $m = 8\\text{ cm}$',
        '$r = 4\\text{ cm}$ és $m = 10\\text{ cm}$',
        '$r = 3\\text{ cm}$ és $m = 12\\text{ cm}$',
      ],
      correctAnswer: 0,
      explanation: `Szabályos háromszögben $R = 2r$ és $m = R + r = 3r$. Így $r = \\frac{6}{2} = \\mathbf{3\\text{ cm}}$, és $m = 6 + 3 = \\mathbf{9\\text{ cm}}$.`,
      questionTypeBadge: 'Szabályos háromszög',
    },
    {
      id: 'kuh8-m-3',
      question: `Egy szabályos háromszög beírt körének sugara $r = 4{,}5\\text{ cm}$. Mekkora a **köré írt körének** sugara ($R$)?`,
      options: ['$2{,}25\\text{ cm}$', '$6{,}75\\text{ cm}$', '$9\\text{ cm}$', '$13{,}5\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Szabályos háromszögben a köré írt kör sugara pontosan kétszerese a beírt kör sugarának: $R = 2 \\cdot 4{,}5 = \\mathbf{9\\text{ cm}}$.`,
      questionTypeBadge: 'Szabályos háromszög',
    },
    {
      id: 'kuh8-m-4',
      question: `Egy derékszögű háromszög átfogóhoz tartozó súlyvonala $s_c = 6{,}5\\text{ cm}$. Mekkora a háromszög **átfogója** ($c$)?`,
      options: ['$6{,}5\\text{ cm}$', '$9{,}75\\text{ cm}$', '$13\\text{ cm}$', '$19{,}5\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Derékszögű háromszögben $s_c = \\frac{c}{2}$, tehát az átfogó az átfogóhoz tartozó súlyvonal kétszerese: $c = 2 \\cdot 6{,}5 = \\mathbf{13\\text{ cm}}$.`,
      questionTypeBadge: 'Derékszögű háromszög',
    },
    {
      id: 'kuh8-m-5',
      question: `Az ábrán látható $ABC$ derékszögű háromszögben $\\sphericalangle C = 90^\\circ$, $\\sphericalangle CBA = 36^\\circ$, és $K$ az $AB$ átfogó felezőpontja. Hány fokos az $\\sphericalangle ACK$ szög?`,
      options: ['$18^\\circ$', '$36^\\circ$', '$54^\\circ$', '$72^\\circ$'],
      correctAnswer: 2,
      explanation: `Először a $CAB$ szög: $\\sphericalangle CAB = 90^\\circ - 36^\\circ = 54^\\circ$. Mivel $KA = KC$ (a köré írt kör sugarai), az $ACK$ háromszög egyenlő szárú, így $\\sphericalangle ACK = \\sphericalangle CAB = \\mathbf{54^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
      figure: (
        <RightTriangleSpecialLinesFigure
          mode="circumcenter"
          angleAtB="36°"
          askedAngle="?"
          title="Mekkora az ∢ACK szög?"
          footer="KA = KC = KB, így ACK egyenlő szárú háromszög."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kuh8-m-6',
      question: `Egy $ABC$ derékszögű háromszögben $\\sphericalangle C = 90^\\circ$, $\\sphericalangle CAB = 32^\\circ$, az átfogó felezőpontja pedig $K$. Mekkora a $\\sphericalangle AKC$ szög?`,
      options: ['$58^\\circ$', '$64^\\circ$', '$116^\\circ$', '$148^\\circ$'],
      correctAnswer: 2,
      explanation: `Mivel $KA = KC$, az $ACK$ háromszög egyenlő szárú, alapon fekvő szögei $\\sphericalangle KAC = \\sphericalangle KCA = 32^\\circ$. A $K$-nál lévő szárszög ezért $\\sphericalangle AKC = 180^\\circ - (32^\\circ + 32^\\circ) = \\mathbf{116^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
    },
    {
      id: 'kuh8-m-7',
      question: `Egy derékszögű háromszög befogói $a = 6\\text{ cm}$ és $b = 8\\text{ cm}$, átfogója $c = 10\\text{ cm}$. Mekkora a **beírt körének** sugara ($r$)?`,
      options: ['$1{,}5\\text{ cm}$', '$2\\text{ cm}$', '$3\\text{ cm}$', '$5\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A derékszögű háromszög beírt körének sugara: $r = \\frac{a + b - c}{2} = \\frac{6 + 8 - 10}{2} = \\frac{4}{2} = \\mathbf{2\\text{ cm}}$.`,
      questionTypeBadge: 'Beírt kör sugara',
      figure: (
        <RightTriangleSpecialLinesFigure
          mode="incircle"
          legALabel="6 cm"
          legBLabel="8 cm"
          title="Derékszögű háromszög beírt köre (c = 10 cm)"
          footer="Használd az r = (a + b − c) / 2 képletet!"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kuh8-m-8',
      question: `Egy derékszögű háromszög oldalai $5\\text{ cm}$, $12\\text{ cm}$ és $13\\text{ cm}$. Mekkora távolságra van egymástól a **magasságpontja ($M$)** és a **köré írt kör középpontja ($K$)**?`,
      options: ['$2\\text{ cm}$', '$5\\text{ cm}$', '$6{,}5\\text{ cm}$', '$13\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Derékszögű háromszögben $M = C$ (a derékszögű csúcs) és $K = F_c$ (az átfogó felezőpontja), tehát az $MK$ távolság éppen a $CK = R = \\frac{13}{2} = \\mathbf{6{,}5\\text{ cm}}$.`,
      questionTypeBadge: 'Nevezetes pontok távolsága',
    },
    {
      id: 'kuh8-m-9',
      question: `Egy egyenlő szárú $ABC$ háromszögben ($AC = BC$) az $AB$ alaphoz tartozó $m_c$ magasság hossza $9\\text{ cm}$. Milyen messze van a háromszög **súlypontja ($S$)** a $C$ csúcstól?`,
      options: ['$3\\text{ cm}$', '$4{,}5\\text{ cm}$', '$6\\text{ cm}$', '$7{,}5\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Egyenlő szárú háromszögben az alaphoz tartozó magasság egyben **súlyvonal** is ($s_c = m_c = 9\\text{ cm}$). A súlypont $2 : 1$ arányban osztja a súlyvonalat a csúcstól számítva, tehát $CS = \\frac{2}{3} \\cdot 9 = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Súlypont és egybeesés',
    },
    {
      id: 'kuh8-m-10',
      question: `Melyik állítás **HAMIS** a különleges háromszögekre?`,
      options: [
        'Szabályos háromszögben a köré írt kör sugara a beírt kör sugarának kétszerese ($R = 2r$).',
        'Derékszögű háromszögben a köré írt kör középpontja az átfogó felezőpontja.',
        'Derékszögű háromszögben a súlypont egybeesik a magasságponttal.',
        'Egyenlő szárú háromszögben az alaphoz tartozó szimmetriatengely felezi a szárszöget.',
      ],
      correctAnswer: 2,
      explanation: `Derékszögű háromszögben a magasságpont ($M$) a **derékszögű csúcs**, a súlypont ($S$) viszont mindig a háromszög **belsejében** van, tehát sosem esnek egybe!`,
      questionTypeBadge: 'Igaz–hamis',
    },
  ],
  hard: [
    {
      id: 'kuh8-h-1',
      question: `Egy $ABC$ derékszögű háromszögben ($\\sphericalangle C = 90^\\circ$) az $AB$ átfogó hossza $24\\text{ cm}$. Mekkora a távolság a $C$ derékszögű csúcs és a háromszög **súlypontja ($S$)** között?`,
      options: ['$4\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$', '$12\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Derékszögű háromszögben az átfogóhoz tartozó súlyvonal hossza $s_c = \\frac{c}{2} = \\frac{24}{2} = 12\\text{ cm}$. Mivel a súlypont $2 : 1$ arányban osztja a súlyvonalat a csúcstól számítva: $CS = \\frac{2}{3} \\cdot 12 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Súlypont derékszögű háromszögben',
    },
    {
      id: 'kuh8-h-2',
      question: `Egy derékszögű háromszög befogói $a = 8\\text{ cm}$ és $b = 15\\text{ cm}$, átfogója $c = 17\\text{ cm}$. Mennyi a **köré írt** és a **beírt** kör sugarának **összege** ($R + r$)?`,
      options: ['$8{,}5\\text{ cm}$', '$11{,}5\\text{ cm}$', '$14{,}5\\text{ cm}$', '$23\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$R = \\frac{c}{2} = \\frac{17}{2} = 8{,}5\\text{ cm}$, és $r = \\frac{a + b - c}{2} = \\frac{8 + 15 - 17}{2} = \\frac{6}{2} = 3\\text{ cm}$. Összegük: $R + r = 8{,}5 + 3 = \\mathbf{11{,}5\\text{ cm}}$ (ami egyébként mindig $\\frac{a + b}{2}$!).`,
      questionTypeBadge: 'Sugarak összege',
    },
    {
      id: 'kuh8-h-3',
      question: `Egy egyenlő szárú $ABC$ háromszögben ($AC = BC$) az $A$ és $B$ csúcsokból induló belső szögfelezők az $O$ pontban metszik egymást, és $\\sphericalangle AOB = 124^\\circ$. Mekkora szöget zár be az alaphoz tartozó $m_c$ magasság az $AC$ szárral?`,
      options: ['$28^\\circ$', '$34^\\circ$', '$56^\\circ$', '$68^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $AOB$ egyenlő szárú háromszögben $\\frac{\\alpha}{2} = \\frac{180^\\circ - 124^\\circ}{2} = 28^\\circ$, tehát $\\alpha = \\beta = 56^\\circ$. Így a szárszög $\\gamma = 180^\\circ - 2 \\cdot 56^\\circ = 68^\\circ$. Mivel $m_c$ felezi $\\gamma$-t, a keresett szög $\\frac{68^\\circ}{2} = \\mathbf{34^\\circ}$.`,
      questionTypeBadge: 'Összetett szögszámítás',
    },
    {
      id: 'kuh8-h-4',
      question: `Egy szabályos háromszögben a köré írt kör és a beírt kör sugarának **különbsége** $R - r = 4\\text{ cm}$. Mekkora a háromszög **magassága** ($m$)?`,
      options: ['$6\\text{ cm}$', '$8\\text{ cm}$', '$12\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Szabályos háromszögben $R = 2r$, így $R - r = 2r - r = r = 4\\text{ cm}$. Mivel a magasság $m = 3r$, ezért $m = 3 \\cdot 4 = \\mathbf{12\\text{ cm}}$.`,
      questionTypeBadge: 'Arányok',
    },
    {
      id: 'kuh8-h-5',
      question: `Egy **egyenlő szárú derékszögű** háromszög átfogója $c = 16\\text{ cm}$. Mekkora az átfogóhoz tartozó **$m_c$ magasság** hossza?`,
      options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$12\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Egyenlő szárú háromszögben az alaphoz (itt az átfogóhoz) tartozó magasság egybeesik a súlyvonallal ($m_c = s_c$). Derékszögű háromszögben pedig $s_c = \\frac{c}{2} = \\frac{16}{2} = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Kettős tulajdonság',
    },
    {
      id: 'kuh8-h-6',
      question: `Egy derékszögű háromszög oldalai $a = 9\\text{ cm}$, $b = 12\\text{ cm}$ és $c = 15\\text{ cm}$. Mekkora a távolság a háromszög **magasságpontja ($M$)** és **súlypontja ($S$)** között?`,
      options: ['$2{,}5\\text{ cm}$', '$4\\text{ cm}$', '$5\\text{ cm}$', '$7{,}5\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Derékszögű háromszögben $M = C$, így a keresett $MS$ távolság éppen a $CS$ szakasz. Mivel az átfogóhoz tartozó súlyvonal $s_c = \\frac{15}{2} = 7{,}5\\text{ cm}$, és a súlypont $2 : 1$ arányban osztja: $CS = \\frac{2}{3} \\cdot 7{,}5 = \\mathbf{5\\text{ cm}}$.`,
      questionTypeBadge: 'Nevezetes pontok távolsága',
    },
    {
      id: 'kuh8-h-7',
      question: `Egy egyenlő szárú $ABC$ háromszögben ($AC = BC$) az $AB$ alapra húzott szimmetriatengely talppontja $T$, a köré írt kör középpontja pedig $K$. Ha $K$ a $CT$ szakaszon belül van, $CK = 5\\text{ cm}$ és $KT = 3\\text{ cm}$, akkor mekkora a $CT$ magasság, és milyen szögű a háromszög?`,
      options: [
        '$CT = 8\\text{ cm}$, hegyesszögű',
        '$CT = 8\\text{ cm}$, tompaszögű',
        '$CT = 2\\text{ cm}$, hegyesszögű',
        '$CT = 8\\text{ cm}$, derékszögű',
      ],
      correctAnswer: 0,
      explanation: `Mivel $K$ a $CT$ szakaszon belül van, $CT = CK + KT = 5 + 3 = \\mathbf{8\\text{ cm}}$. Mivel a köré írt kör $K$ középpontja a háromszög **belsejében** helyezkedik el, a háromszög biztosan **hegyesszögű**.`,
      questionTypeBadge: 'Köré írt kör középpontja',
    },
    {
      id: 'kuh8-h-8',
      question: `Egy $ABC$ háromszögben a $c = AB$ oldalhoz tartozó $s_c$ súlyvonal hossza pontosan a fele a $c$ oldalnak ($s_c = \\frac{c}{2}$), és $\\sphericalangle CAB = 37^\\circ$. Hány fokos az $\\sphericalangle CBA$ szög?`,
      options: ['$37^\\circ$', '$53^\\circ$', '$74^\\circ$', '$106^\\circ$'],
      correctAnswer: 1,
      explanation: `Ha $CF_c = F_cA = F_cB$, akkor az $A, B, C$ pontok egy körön vannak az $AB$ átmérővel (Thalész-tétel megfordítása), tehát $\\sphericalangle ACB = 90^\\circ$! Így $\\sphericalangle CBA = 90^\\circ - 37^\\circ = \\mathbf{53^\\circ}$.`,
      questionTypeBadge: 'Megfordítás és szögszámítás',
    },
    {
      id: 'kuh8-h-9',
      question: `Egy szabályos háromszögben a köré írt kör sugarának, a beírt kör sugarának és a magasságnak az összege $R + r + m = 24\\text{ cm}$. Mekkora a **köré írt kör sugara ($R$)**?`,
      options: ['$4\\text{ cm}$', '$6\\text{ cm}$', '$8\\text{ cm}$', '$12\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Szabályos háromszögben $R = 2r$ és $m = 3r$. Behelyettesítve: $2r + r + 3r = 24 \\implies 6r = 24 \\implies r = 4\\text{ cm}$, innen $R = 2 \\cdot 4 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Egyenlet szabályos háromszöggel',
    },
    {
      id: 'kuh8-h-10',
      question: `Egy egyenlő szárú $ABC$ háromszögben ($AC = BC$) az $AC$ szár szakaszfelező merőlegese áthalad a $B$ csúcson. Hány fokos a háromszög $\\gamma$ szárszöge ($\\sphericalangle ACB$)?`,
      options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
      correctAnswer: 2,
      explanation: `Mivel $B$ rajta van az $AC$ szakasz felezőmerőlegesén, egyenlő távol van $A$-tól és $C$-től, tehát $BA = BC$. Mivel eredetileg is $AC = BC$, mindhárom oldal egyenlő ($AB = BC = AC$), vagyis a háromszög **szabályos**, így $\\gamma = \\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Ponthalmaz és egyenlőség',
    },
  ],
  cheatSheets: [
    {
      title: 'Egyenlő szárú és szabályos háromszög',
      items: [
        '**Egyenlő szárú ($a = b$):** a szimmetriatengely egyszerre $m_c = s_c = f_\\gamma = f_c$; **$K, O, M, S$** mind ezen a tengelyen van.',
        '**Szabályos ($a = b = c$):** mindhárom tengely egybeesik, és **$K = O = M = S$**.',
        '**Szabályos arányok:** $R = \\frac{2}{3}m$, $r = \\frac{1}{3}m$, azaz **$R = 2r$** és **$m = 3r = R + r$**.',
      ],
    },
    {
      title: 'Derékszögű háromszög (γ = 90°)',
      items: [
        '**Köré írt kör kp. ($K$):** az **átfogó felezőpontja** ($s_c = R = \\frac{c}{2}$).',
        '**Szögszámítási trükk:** a $CK = s_c$ súlyvonal két **egyenlő szárú** rész-háromszögre ($\\triangle ACK$, $\\triangle BCK$) bont.',
        '**Magasságpont ($M$):** a **derékszögű csúcs** ($M = C$), mert a két befogó maga is magasság.',
      ],
    },
    {
      title: 'Beírt kör és összehasonlítás',
      items: [
        '**Derékszögű beírt sugár:** $r = \\frac{a + b - c}{2}$ (és $R + r = \\frac{a + b}{2}$).',
        '**Súlypont ($S$) a derékszögűben:** az átfogóhoz tartozó $s_c$-n $CS = \\frac{2}{3}s_c = \\frac{c}{3}$.',
        '**Megfordítás:** ha egy háromszögben $s_c = \\frac{c}{2}$, akkor a $C$ csúcsnál **$90^\\circ$** van!',
      ],
    },
  ],
};
