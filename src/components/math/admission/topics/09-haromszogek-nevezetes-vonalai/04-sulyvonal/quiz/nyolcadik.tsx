import type { PracticeQuizSet } from '../../../../types';
import {
  CentroidTrisectionFigure,
  MedianAreaHalvingFigure,
  MedianDefinitionFigure,
  RightTriangleMedianFigure,
} from '../figures';

/**
 * 9.4 Súlyvonal, súlypont – 8. osztályos kvíz ('9-osztaly').
 */
export const sulyvonalQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'suly8-e-1',
      question: `Melyik nevezetes vonal köti össze a háromszög csúcsát a szemközti oldal felezőpontjával?`,
      options: ['Magasságvonal', 'Súlyvonal', 'Szögfelező', 'Középvonal'],
      correctAnswer: 1,
      explanation: `A háromszög csúcsát a szemközti oldal felezőpontjával összekötő szakasz a **súlyvonal**.`,
      questionTypeBadge: 'Definíció',
      figure: (
        <MedianDefinitionFigure
          medianLabel="?"
          title="Hogyan hívjuk a C és Fc pontokat összekötő szakaszt?"
          footer="Fc az AB oldal felezőpontja (AFc = FcB)."
          ariaLabel="ABC háromszög a C csúcsot az AB oldal Fc felezőpontjával összekötő szakasszal"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'suly8-e-2',
      question: `Hogyan nevezzük a háromszög három súlyvonalának közös metszéspontját?`,
      options: ['Magasságpont', 'Súlypont', 'Köré írt kör középpontja', 'Beírt kör középpontja'],
      correctAnswer: 1,
      explanation: `A három súlyvonal egy pontban metszi egymást; ez a pont a háromszög **súlypontja** ($S$).`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'suly8-e-3',
      question: `Milyen arányban osztja a súlypont ($S$) a súlyvonalat a csúcstól számítva?`,
      options: ['$1 : 1$', '$2 : 1$', '$3 : 1$', '$3 : 2$'],
      correctAnswer: 1,
      explanation: `A súlypont minden súlyvonalat a csúcstól számítva **$2 : 1$** arányban oszt két részre ($CS = 2 \\cdot SF_c$).`,
      questionTypeBadge: 'Harmadolási arány',
    },
    {
      id: 'suly8-e-4',
      question: `Hol található a háromszög súlypontja hegyes-, derék- és tompaszögű háromszög esetén?`,
      options: [
        'Hegyesszögűnél belül, tompaszögűnél kívül',
        'Mindig a háromszög belsejében',
        'Derékszögűnél a derékszögű csúcsban',
        'Mindig a leghosszabb oldalon',
      ],
      correctAnswer: 1,
      explanation: `Mivel minden oldal felezőpontja az adott oldalszakasz belsejében van, a három súlyvonal és metszéspontjuk, a súlypont **mindig a háromszög belsejében** helyezkedik el.`,
      questionTypeBadge: 'Elhelyezkedés',
    },
    {
      id: 'suly8-e-5',
      question: `Egy háromszög súlyvonala $12\\text{ cm}$ hosszú. Milyen hosszú darabokra osztja a súlypont?`,
      options: ['$6\\text{ cm}$ és $6\\text{ cm}$', '$8\\text{ cm}$ és $4\\text{ cm}$', '$9\\text{ cm}$ és $3\\text{ cm}$', '$10\\text{ cm}$ és $2\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A $2 : 1$ arány miatt a két rész $\\frac{2}{3} \\cdot 12 = \\mathbf{8\\text{ cm}}$ (a csúcs felől) és $\\frac{1}{3} \\cdot 12 = \\mathbf{4\\text{ cm}}$ (az oldalfelező felől).`,
      questionTypeBadge: 'Arányos osztás',
      figure: (
        <CentroidTrisectionFigure
          upperLabel="?"
          lowerLabel="?"
          title="A 12 cm-es súlyvonal két része a súlypontnál"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'suly8-e-6',
      question: `Egy $ABC$ háromszög területe $T$. Meghúzzuk a $CF_c$ súlyvonalat. A teljes $T$ terület hányadrésze az $AF_cC$ háromszög területe?`,
      options: ['$\\frac{1}{4} T$', '$\\frac{1}{3} T$', '$\\frac{1}{2} T$', '$\\frac{2}{3} T$'],
      correctAnswer: 2,
      explanation: `Egy súlyvonal két egyenlő területű részre osztja a háromszöget, ezért az $AF_cC$ háromszög területe az eredeti fele, azaz **$\\frac{1}{2} T$**.`,
      questionTypeBadge: 'Területfelezés',
      figure: (
        <MedianAreaHalvingFigure
          mode="half"
          leftLabel="?"
          rightLabel="?"
          title="Egy súlyvonal két egyenlő részre osztja a T területet"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'suly8-e-7',
      question: `Egy háromszögben a súlyponttól a csúcsig tartó szakasz $10\\text{ cm}$. Milyen hosszú a súlyponttól a szemközti oldal felezőpontjáig tartó szakasz?`,
      options: ['$2{,}5\\text{ cm}$', '$5\\text{ cm}$', '$10\\text{ cm}$', '$20\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A $2 : 1$ arány miatt az oldalfelezőig tartó szakasz a csúcsig tartó szakasz fele: $\\frac{10}{2} = \\mathbf{5\\text{ cm}}$.`,
      questionTypeBadge: 'Harmadolási arány',
    },
    {
      id: 'suly8-e-8',
      question: `Hány darab **egyenlő területű** kis háromszögre osztja az eredeti háromszöget a három súlyvonal együtt?`,
      options: ['$2$-re', '$3$-ra', '$4$-re', '$6$-ra'],
      correctAnswer: 3,
      explanation: `A három súlyvonal az $S$ súlypontban találkozva pontosan **$6$ darab egyenlő területű** kis háromszögre osztja a háromszöget.`,
      questionTypeBadge: 'Területfelosztás',
    },
    {
      id: 'suly8-e-9',
      question: `Az $ABC$ háromszögben az $AB$ oldal hossza $18\\text{ cm}$, és $CF_c$ a hozzá tartozó súlyvonal. Mekkora az $AF_c$ szakasz hossza?`,
      options: ['$6\\text{ cm}$', '$9\\text{ cm}$', '$12\\text{ cm}$', '$18\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az $F_c$ pont az $AB$ oldal felezőpontja, ezért $AF_c = \\frac{18}{2} = \\mathbf{9\\text{ cm}}$.`,
      questionTypeBadge: 'Oldalfelezés',
    },
    {
      id: 'suly8-e-10',
      question: `Egy derékszögű háromszög átfogója $10\\text{ cm}$. Mekkora az átfogóhoz tartozó súlyvonal hossza?`,
      options: ['$4\\text{ cm}$', '$5\\text{ cm}$', '$10\\text{ cm}$', '$20\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Derékszögű háromszögben az átfogóhoz tartozó súlyvonal az átfogó fele: $\\frac{10}{2} = \\mathbf{5\\text{ cm}}$.`,
      questionTypeBadge: 'Derékszögű háromszög',
      figure: (
        <RightTriangleMedianFigure
          hypotenuseLabel="c = 10 cm"
          medianLabel="sc = ?"
          title="Mekkora az átfogóhoz tartozó súlyvonal?"
          maxWidth={380}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'suly8-m-1',
      question: `Egy háromszögben az $S$ súlypont és a $B$ csúcs közötti távolság $BS = 14\\text{ cm}$. Milyen hosszú a $B$ csúcsból induló teljes $s_b$ súlyvonal?`,
      options: ['$7\\text{ cm}$', '$21\\text{ cm}$', '$28\\text{ cm}$', '$42\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A $BS$ szakasz a súlyvonal $\\frac{2}{3}$ része. Így az $\\frac{1}{3}$ rész $SF_b = \\frac{14}{2} = 7\\text{ cm}$, a teljes súlyvonal pedig $s_b = 14 + 7 = \\mathbf{21\\text{ cm}}$.`,
      questionTypeBadge: 'Harmadolási arány',
    },
    {
      id: 'suly8-m-2',
      question: `Egy háromszögben a súlypont és az $AB$ oldal $F_c$ felezőpontja közötti távolság $SF_c = 4{,}5\\text{ cm}$. Mekkora a $CF_c$ teljes súlyvonal?`,
      options: ['$9\\text{ cm}$', '$13{,}5\\text{ cm}$', '$15\\text{ cm}$', '$18\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az $SF_c$ szakasz a súlyvonal harmada, tehát $CF_c = 3 \\cdot 4{,}5 = \\mathbf{13{,}5\\text{ cm}}$.`,
      questionTypeBadge: 'Harmadolási arány',
    },
    {
      id: 'suly8-m-3',
      question: `Egy $ABC$ háromszög területe $T$, súlypontja $S$. A teljes terület hányadrésze az $ABS$ háromszög területe?`,
      options: ['$\\frac{1}{6}$ része', '$\\frac{1}{4}$ része', '$\\frac{1}{3}$ része', '$\\frac{1}{2}$ része'],
      correctAnswer: 2,
      explanation: `A három súlyvonal $6$ egyenlő ($\\frac{1}{6}T$) kis háromszögre oszt. Az $ABS$ háromszög két ilyen részből áll, így területe $\\frac{2}{6}T = \\mathbf{\\frac{1}{3}T}$ (a teljes terület harmada).`,
      questionTypeBadge: 'Területarány',
      figure: (
        <MedianAreaHalvingFigure
          mode="sixths"
          partLabel="T/6"
          title="Mekkora hányada az ABS háromszög az ABC területének?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'suly8-m-4',
      question: `Egy $ABC$ háromszögben a $CF_c$ súlyvonal hossza $24\\text{ cm}$, súlypontja pedig $S$. Mennyi a $CS - SF_c$ szakaszok különbsége?`,
      options: ['$6\\text{ cm}$', '$8\\text{ cm}$', '$12\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A $24\\text{ cm}$-es súlyvonal részei $CS = 16\\text{ cm}$ és $SF_c = 8\\text{ cm}$. Különbségük: $16 - 8 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Szakaszszámítás',
    },
    {
      id: 'suly8-m-5',
      question: `Melyik állítás **IGAZ** a háromszög súlyvonalára egy általános (három különböző oldalú) háromszögben?`,
      options: [
        'Mindig felezi a csúcsnál lévő belső szöget.',
        'Mindig merőleges a szemközti oldalra.',
        'Mindig két egyenlő területű háromszögre osztja a háromszöget.',
        'Mindig egybeesik a szemközti oldal felezőmerőlegesével.',
      ],
      correctAnswer: 2,
      explanation: `Minden háromszögben igaz, hogy bármelyik súlyvonal **két egyenlő területű** részre osztja a háromszöget (mert az alapok egyenlők és a magasság közös).`,
      questionTypeBadge: 'Tulajdonságok',
    },
    {
      id: 'suly8-m-6',
      question: `Egy $ABC$ háromszögben a három súlyvonal az $S$ súlypontban metszi egymást. Milyen arányban áll az $ABS$ háromszög területe az $ASF_c$ kis háromszög területéhez ($T_{ABS} : T_{ASF_c}$)?`,
      options: ['$1 : 1$', '$2 : 1$', '$3 : 1$', '$3 : 2$'],
      correctAnswer: 1,
      explanation: `Az $ABS$ háromszög két egyenlő hatod-háromszögből ($\\triangle ASF_c$ és $\\triangle BSF_c$) áll, ezért területe pontosan kétszerese az $ASF_c$ területének: **$2 : 1$**.`,
      questionTypeBadge: 'Területarány',
    },
    {
      id: 'suly8-m-7',
      question: `Egy $ABC$ derékszögű háromszögben $\\sphericalangle ACB = 90^\\circ$, és $\\alpha = 28^\\circ$. Meghúzzuk az $AB$ átfogóhoz tartozó $CF_c$ súlyvonalat. Mekkora a $\\sphericalangle ACF_c$ szög?`,
      options: ['$28^\\circ$', '$56^\\circ$', '$62^\\circ$', '$45^\\circ$'],
      correctAnswer: 0,
      explanation: `Mivel $CF_c = AF_c = F_cB$, az $AF_cC$ háromszög egyenlő szárú ($AF_c = F_cC$), így alapon fekvő szögei egyenlők: $\\sphericalangle ACF_c = \\alpha = \\mathbf{28^\\circ}$.`,
      questionTypeBadge: 'Derékszögű háromszög',
      figure: (
        <RightTriangleMedianFigure
          hypotenuseLabel="AB"
          medianLabel="sc"
          angleALabel="28°"
          title="Mekkora a ∡ACFc szög?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'suly8-m-8',
      question: `Egy $ABC$ háromszög $S$ súlypontját összekötjük a három csúccsal ($SA, SB, SC$). A keletkező $ABS$ háromszög területének hányszorosa a teljes $ABC$ háromszög területe?`,
      options: ['$2$-szerese', '$3$-szorosa', '$4$-szerese', '$6$-szorosa'],
      correctAnswer: 1,
      explanation: `Az $ABS$ háromszög területe a teljes $ABC$ háromszög területének az $\\frac{1}{3}$ része ($2$ darab hatodrész), így a teljes háromszög területe az $ABS$ területének pontosan **$3$-szorosa**.`,
      questionTypeBadge: 'Területarány',
    },
    {
      id: 'suly8-m-9',
      question: `Egy $ABC$ háromszögben az $A$ csúcsból induló $AF_a$ súlyvonal hossza $18\\text{ cm}$, a $B$ csúcsból induló $BF_b$ súlyvonal hossza $15\\text{ cm}$. Mennyi az $AS + BS$ összeg ($S$ a súlypont)?`,
      options: ['$11\\text{ cm}$', '$22\\text{ cm}$', '$24\\text{ cm}$', '$33\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$AS = \\frac{2}{3} \\cdot 18 = 12\\text{ cm}$ és $BS = \\frac{2}{3} \\cdot 15 = 10\\text{ cm}$. Összegük: $12 + 10 = \\mathbf{22\\text{ cm}}$.`,
      questionTypeBadge: 'Szakaszösszeg',
    },
    {
      id: 'suly8-m-10',
      question: `Egy háromszögben az $CF_c$ súlyvonal a csúcstól a súlypontig terjedő $CS$ része $5\\text{ cm}$-rel hosszabb, mint a súlyponttól az oldalfelezőig terjedő $SF_c$ rész. Mekkora a teljes $CF_c$ súlyvonal?`,
      options: ['$10\\text{ cm}$', '$15\\text{ cm}$', '$20\\text{ cm}$', '$25\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $CS = 2 \\cdot SF_c$, a különbség $CS - SF_c = SF_c = 5\\text{ cm}$. Így a teljes súlyvonal $CF_c = 3 \\cdot 5 = \\mathbf{15\\text{ cm}}$.`,
      questionTypeBadge: 'Szöveges feladat',
    },
  ],
  hard: [
    {
      id: 'suly8-h-1',
      question: `Egy $ABC$ háromszögben a súlyvonalak hossza $s_a = 12\\text{ cm}$, $s_b = 15\\text{ cm}$, az $AB$ oldal hossza pedig $c = 14\\text{ cm}$. Mekkora az $ABS$ háromszög kerülete ($S$ a súlypont)?`,
      options: ['$28\\text{ cm}$', '$32\\text{ cm}$', '$34\\text{ cm}$', '$41\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az $ABS$ háromszög oldalai $AS = \\frac{2}{3} \\cdot 12 = 8\\text{ cm}$, $BS = \\frac{2}{3} \\cdot 15 = 10\\text{ cm}$ és $AB = 14\\text{ cm}$. Kerülete: $8 + 10 + 14 = \\mathbf{32\\text{ cm}}$.`,
      questionTypeBadge: 'Kerületszámítás',
    },
    {
      id: 'suly8-h-2',
      question: `Egy $ABC$ háromszög területe $T$, súlypontja $S$, az oldalfelező pontok $F_a, F_b, F_c$. A teljes $T$ terület hányadrésze az $AF_cSF_b$ négyszög területe?`,
      options: ['$\\frac{1}{6} T$', '$\\frac{1}{4} T$', '$\\frac{1}{3} T$', '$\\frac{1}{2} T$'],
      correctAnswer: 2,
      explanation: `A három súlyvonal $6$ egyenlő ($\\frac{1}{6}T$) kis háromszögre bont. Az $AF_cSF_b$ négyszög pontosan $2$ kis háromszögből áll ($\\triangle ASF_c$ és $\\triangle ASF_b$), így területe $\\frac{2}{6}T = \\mathbf{\\frac{1}{3} T}$.`,
      questionTypeBadge: 'Négyszög területe',
    },
    {
      id: 'suly8-h-3',
      question: `Egy $ABC$ derékszögű háromszögben $\\sphericalangle ACB = 90^\\circ$, az $AB$ átfogó $18\\text{ cm}$, súlypontja pedig $S$. Mekkora a $CS$ szakasz hossza?`,
      options: ['$3\\text{ cm}$', '$4{,}5\\text{ cm}$', '$6\\text{ cm}$', '$9\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az átfogóhoz tartozó súlyvonal $s_c = \\frac{18}{2} = 9\\text{ cm}$. A súlypont $2 : 1$ arányban osztja, ezért $CS = \\frac{2}{3} \\cdot 9 = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Derékszögű + súlypont',
    },
    {
      id: 'suly8-h-4',
      question: `Egy $ABC$ háromszögben behúzzuk a $CF_c$ súlyvonalat ($F_c$ az $AB$ felezőpontja), majd a $BF_cC$ háromszögben a $C$ csúcsból húzott $CF^*$ súlyvonalat ($F^*$ a $BF_c$ szakasz felezőpontja). Hányadrésze az $F^*BC$ háromszög területe az eredeti $ABC$ háromszög területének?`,
      options: ['$\\frac{1}{3}$ része', '$\\frac{1}{4}$ része', '$\\frac{1}{6}$ része', '$\\frac{1}{8}$ része'],
      correctAnswer: 1,
      explanation: `A $CF_c$ súlyvonal felezi a területet ($T_{F_cBC} = \\frac{1}{2}T$), majd a $CF^*$ szakasz ennek az $\\frac{1}{2}$ részét tovább felezi, így $T_{F^*BC} = \\frac{1}{2} \\cdot \\frac{1}{2}T = \\mathbf{\\frac{1}{4}}$ része az eredetinek.`,
      questionTypeBadge: 'Ismételt felezés',
    },
    {
      id: 'suly8-h-5',
      question: `Egy $ABC$ háromszög területe $T$, súlypontja $S$. A $CF_c$ súlyvonalon felvesszük a $CS$ szakasz $P$ felezőpontját. A teljes $T$ terület hányadrésze az $ABP$ háromszög területe?`,
      options: ['$\\frac{1}{3} T$', '$\\frac{1}{2} T$', '$\\frac{2}{3} T$', '$\\frac{3}{4} T$'],
      correctAnswer: 2,
      explanation: `Mivel $CS : SF_c = 2 : 1$, a $P$ felezőponttal $CP = PS = SF_c$, vagyis $PF_c = \\frac{2}{3} CF_c$. A közös $A$-ból induló magasság miatt $T_{APF_c} = \\frac{2}{3} T_{AF_cC} = \\frac{2}{3} \\cdot \\frac{1}{2}T = \\frac{1}{3}T$, és ugyanígy $T_{BPF_c} = \\frac{1}{3}T$. Összesen $T_{ABP} = \\frac{1}{3}T + \\frac{1}{3}T = \\mathbf{\\frac{2}{3} T}$.`,
      questionTypeBadge: 'Területarányok',
    },
    {
      id: 'suly8-h-6',
      question: `Egy $ABC$ derékszögű háromszögben ($\\sphericalangle ACB = 90^\\circ$) az átfogóhoz tartozó $CF_c$ súlyvonal $35^\\circ$-os szöget zár be a $CB$ befogóval ($\\sphericalangle F_cCB = 35^\\circ$). Mekkora a $\\sphericalangle CF_cB$ tompaszög?`,
      options: ['$70^\\circ$', '$110^\\circ$', '$125^\\circ$', '$145^\\circ$'],
      correctAnswer: 1,
      explanation: `A $BF_cC$ háromszög egyenlő szárú ($CF_c = F_cB$), így alapon fekvő szögei egyenlők: $\\sphericalangle F_cBC = \\sphericalangle F_cCB = 35^\\circ$. Ezért $\\sphericalangle CF_cB = 180^\\circ - 2 \\cdot 35^\\circ = \\mathbf{110^\\circ}$.`,
      questionTypeBadge: 'Derékszögű szögszámítás',
    },
    {
      id: 'suly8-h-7',
      question: `Egy $ABC$ háromszögben $F_c$ az $AB$ oldal felezőpontja, $S$ a súlypont. Hányszorosa a teljes $ABC$ háromszög területe az $ASF_c$ kis háromszög területének, ha $SF_b = 5\\text{ cm}$?`,
      options: ['$3$-szorosa', '$4$-szerese', '$6$-szorosa', '$8$-szorosa'],
      correctAnswer: 2,
      explanation: `Az $ASF_c$ kis háromszög egyike a három súlyvonal által alkotott $6$ egyenlő területű résznek, ezért a teljes terület az $ASF_c$ területének pontosan **$6$-szorosa**. (Az $SF_b = 5\\text{ cm}$ adat itt nem szükséges.)`,
      questionTypeBadge: 'Felesleges adat felismerése',
    },
    {
      id: 'suly8-h-8',
      question: `Egy $ABC$ háromszög $S$ súlypontján átmenő $CF_c$ súlyvonalon jelöljük meg a $CS$ szakasz $P$ felezőpontját. Milyen arányban áll egymással a $CP$, $PS$ és $SF_c$ szakaszok hossza ($CP : PS : SF_c$)?`,
      options: ['$1 : 1 : 1$', '$2 : 1 : 1$', '$1 : 2 : 1$', '$2 : 2 : 1$'],
      correctAnswer: 0,
      explanation: `Mivel $CS : SF_c = 2 : 1$, a $CS$ szakasz pontosan két darab $SF_c$ hosszúságú részre feleződik a $P$ pontban, így $CP = PS = SF_c$, azaz az arányuk **$1 : 1 : 1$**!`,
      questionTypeBadge: 'Harmadolás szerkezete',
    },
    {
      id: 'suly8-h-9',
      question: `Egy $ABC$ háromszögben a $CF_c$ súlyvonal hossza egyenlő az $AB$ oldal felével ($CF_c = AF_c = F_cB$), és $\\alpha = 38^\\circ$. Mekkora a $C$ csúcsnál lévő teljes $\\gamma$ szög?`,
      options: ['$76^\\circ$', '$90^\\circ$', '$104^\\circ$', '$114^\\circ$'],
      correctAnswer: 1,
      explanation: `Az $AF_cC$ és $BF_cC$ egyenlő szárú háromszögekből $\\sphericalangle ACF_c = \\alpha$ és $\\sphericalangle BCF_c = \\beta$. A háromszög szögösszegéből $2\\alpha + 2\\beta = 180^\\circ \\Rightarrow \\alpha + \\beta = 90^\\circ$, tehát $\\gamma = \\mathbf{90^\\circ}$!`,
      questionTypeBadge: 'Következtetés',
    },
    {
      id: 'suly8-h-10',
      question: `Egy $ABC$ háromszögben a $CF_c$ súlyvonal teljes hossza $18\\text{ cm}$, az $S$ súlyponton és a $C$ csúcson kívül a $BF_b$ súlyvonal $BF_b = 15\\text{ cm}$. Mekkora a $CS + SF_b$ összeg?`,
      options: ['$11\\text{ cm}$', '$17\\text{ cm}$', '$22\\text{ cm}$', '$23\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$CS = \\frac{2}{3} \\cdot 18 = 12\\text{ cm}$ (a csúcstól a súlypontig), míg $SF_b = \\frac{1}{3} \\cdot 15 = 5\\text{ cm}$ (a súlyponttól az oldalfelezőig). Összegük: $12 + 5 = \\mathbf{17\\text{ cm}}$.`,
      questionTypeBadge: 'Két súlyvonal',
    },
  ],
  cheatSheets: [
    {
      title: 'Súlyvonal és súlypont definíciója',
      items: [
        '**Súlyvonal ($s_a, s_b, s_c$):** a csúcsot a szemközti oldal felezőpontjával ($F_a, F_b, F_c$) összekötő szakasz.',
        '**Súlypont ($S$):** a három súlyvonal metszéspontja — **mindig** a háromszög belsejében van.',
      ],
    },
    {
      title: 'A 2 : 1 harmadolási szabály',
      items: [
        'A súlypont minden súlyvonalat a csúcstól számítva **$2 : 1$** arányban oszt fel ($CS : SF_c = 2 : 1$).',
        '$CS = \\frac{2}{3} s_c$, $SF_c = \\frac{1}{3} s_c$, tehát $CS = 2 \\cdot SF_c$.',
      ],
    },
    {
      title: 'Területfelezés, hatodolás és derékszögű eset',
      items: [
        'Egy súlyvonal **két egyenlő területű** részre ($\\frac{1}{2}$–$\\frac{1}{2}$) oszt.',
        'Mindhárom súlyvonal **$6$ egyenlő területű** kis háromszögre ($\\frac{1}{6}$ részre) bont; $\\triangle ABS = \\triangle BCS = \\triangle CAS = \\frac{1}{3} T$.',
        'Derékszögű háromszögben az átfogóhoz tartozó súlyvonal $s_c = \\frac{c}{2}$.',
      ],
    },
  ],
};
