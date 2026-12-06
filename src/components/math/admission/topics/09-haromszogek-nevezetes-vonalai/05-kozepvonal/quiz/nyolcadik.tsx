import type { PracticeQuizSet } from '../../../../types';
import {
  MedialTriangleFourPartsFigure,
  MidsegmentRightTriangleFigure,
  MidsegmentTheoremFigure,
} from '../figures';

/**
 * 9.5 Középvonal – 8. osztályos gyakorló kvíz ('9-osztaly').
 * Prefix: kozv8- (e-1..10, m-1..10, h-1..10).
 */
export const kozepvonalQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'kozv8-e-1',
      question: `Melyik két pontot köti össze a háromszög **középvonala**?`,
      options: [
        'Egy csúcsot és a szemközti oldal felezőpontját',
        'Két oldal felezőpontját',
        'Egy csúcsot és a szemközti oldalra állított merőleges talppontját',
        'Két csúcsot és a belső szögfelezők metszéspontját',
      ],
      correctAnswer: 1,
      explanation: `A háromszög középvonala definíció szerint a háromszög **két oldalának felezőpontját** összekötő szakasz (a csúcsot a szemközti oldal felezőpontjával a súlyvonal köti össze).`,
      questionTypeBadge: 'Fogalom',
    },
    {
      id: 'kozv8-e-2',
      question: `Az ábrán látható $ABC$ háromszögben az $F_aF_b$ szakasz középvonal, és az $AB$ oldal hossza $14\\text{ cm}$. Mekkora az $F_aF_b$ középvonal hossza?`,
      options: ['$7\\text{ cm}$', '$14\\text{ cm}$', '$28\\text{ cm}$', '$4{,}5\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A középvonal-tétel szerint a középvonal hossza a vele párhuzamos harmadik oldal hosszának a fele: $\\frac{14}{2} = \\mathbf{7\\text{ cm}}$.`,
      questionTypeBadge: 'Középvonal hossza',
      figure: (
        <MidsegmentTheoremFigure
          midsegmentLabel="?"
          baseLabel="14 cm"
          title="Mekkora az FaFb középvonal?"
          footer="Fa a BC, Fb az AC oldal felezőpontja."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kozv8-e-3',
      question: `Az $ABC$ háromszög $F_aF_b$ középvonala $5{,}5\\text{ cm}$ hosszú. Mekkora a vele párhuzamos $AB$ oldal hossza?`,
      options: ['$2{,}75\\text{ cm}$', '$8{,}25\\text{ cm}$', '$11\\text{ cm}$', '$16{,}5\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A harmadik oldal mindig kétszer akkora, mint a vele párhuzamos középvonal: $AB = 2 \\cdot 5{,}5 = \\mathbf{11\\text{ cm}}$.`,
      questionTypeBadge: 'Oldalhossz',
      figure: (
        <MidsegmentTheoremFigure
          midsegmentLabel="5,5 cm"
          baseLabel="?"
          title="Mekkora az AB oldal?"
          footer="Fa a BC, Fb az AC oldal felezőpontja."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kozv8-e-4',
      question: `Hány **középvonala** van összesen egy háromszögnek?`,
      options: ['$1$', '$2$', '$3$', '$6$'],
      correctAnswer: 2,
      explanation: `Mivel a háromszögnek $3$ oldala van, $3$ oldalfelező pontja létezik, és ezek páronkénti összekötésével pontosan **$3$ középvonal** adódik.`,
      questionTypeBadge: 'Tulajdonság',
    },
    {
      id: 'kozv8-e-5',
      question: `Hány darab **egymással egybevágó** kis háromszögre bontja a háromszöget a három középvonala?`,
      options: ['$2$', '$3$', '$4$', '$6$'],
      correctAnswer: 2,
      explanation: `A három középvonal (a három csúcsnál lévő három kis háromszöggel és a középső középvonal-háromszöggel együtt) pontosan **$4$ egybevágó** háromszögre bontja az eredetit.`,
      questionTypeBadge: 'Felbontás',
      figure: (
        <MedialTriangleFourPartsFigure
          showAreaFractions={false}
          title="A három középvonal az ABC háromszögben"
          footer="Számold meg a kialakuló kis háromszögeket!"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kozv8-e-6',
      question: `Melyik állítás **IGAZ** a háromszög minden középvonalára?`,
      options: [
        'Merőleges a harmadik oldalra, és fele akkora.',
        'Párhuzamos a harmadik oldallal, és fele akkora.',
        'Átmegy a háromszög szemközti csúcsán.',
        'Felezi a háromszög egyik belső szögét.',
      ],
      correctAnswer: 1,
      explanation: `A középvonal-tétel pontos állítása: a középvonal **párhuzamos** a harmadik oldallal, és hossza annak **fele** ($k \\parallel c$ és $k = \\frac{c}{2}$).`,
      questionTypeBadge: 'Elmélet',
    },
    {
      id: 'kozv8-e-7',
      question: `Egy háromszög oldalai $6\\text{ cm}$, $8\\text{ cm}$ és $10\\text{ cm}$. Mennyi a három középvonala által alkotott kis háromszög **kerülete**?`,
      options: ['$8\\text{ cm}$', '$12\\text{ cm}$', '$18\\text{ cm}$', '$24\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az eredeti háromszög kerülete $K = 6 + 8 + 10 = 24\\text{ cm}$. A középvonal-háromszög kerülete ennek a fele: $\\frac{24}{2} = \\mathbf{12\\text{ cm}}$.`,
      questionTypeBadge: 'Kerület',
    },
    {
      id: 'kozv8-e-8',
      question: `Egy háromszög középvonalai egy $9\\text{ cm}$ kerületű kis háromszöget zárnak közre. Mennyi az **eredeti** háromszög kerülete?`,
      options: ['$4{,}5\\text{ cm}$', '$18\\text{ cm}$', '$27\\text{ cm}$', '$36\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel a középvonal-háromszög kerülete $K_{\\text{közép}} = \\frac{K}{2}$, az eredeti kerület ennek kétszerese: $K = 2 \\cdot 9 = \\mathbf{18\\text{ cm}}$.`,
      questionTypeBadge: 'Kerület',
    },
    {
      id: 'kozv8-e-9',
      question: `A három középvonal négy egybevágó részre osztja az $ABC$ háromszöget. Az eredeti háromszög területének **hányad része** egy ilyen kis háromszög területe?`,
      options: ['$\\frac{1}{2}$', '$\\frac{1}{3}$', '$\\frac{1}{4}$', '$\\frac{1}{6}$'],
      correctAnswer: 2,
      explanation: `Mivel a három középvonal $4$ egybevágó (így azonos területű) kis háromszögre osztja a háromszöget, mindegyik kis háromszög területe az eredeti **$\\frac{1}{4}$** része.`,
      questionTypeBadge: 'Területi arány',
    },
    {
      id: 'kozv8-e-10',
      question: `Az ábrán látható derékszögű háromszögben $\\sphericalangle C = 90^\\circ$ és a függőleges befogó $BC = 10\\text{ cm}$. Mekkora a $BC$-vel párhuzamos $F_bF_c$ középvonal hossza?`,
      options: ['$4\\text{ cm}$', '$5\\text{ cm}$', '$10\\text{ cm}$', '$20\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az $F_bF_c$ középvonal párhuzamos a $BC$ befogóval, ezért hossza annak pontosan a fele: $\\frac{10}{2} = \\mathbf{5\\text{ cm}}$.`,
      questionTypeBadge: 'Derékszögű háromszög',
      figure: (
        <MidsegmentRightTriangleFigure
          legA="10 cm"
          legB="b"
          midLabel="?"
          showRightAngleAtC
          showRightAngleAtMid
          title="Derékszögű háromszög középvonala"
          footer="Fc az AB átfogó, Fb az AC befogó felezőpontja."
          maxWidth={390}
        />
      ),
    },
  ],
  medium: [
    {
      id: 'kozv8-m-1',
      question: `Az ábrán az $F_aF_b$ középvonal párhuzamos az $AB$ oldallal, és $\\sphericalangle CAB = 58^\\circ$. Hány fokos a $\\sphericalangle CF_bF_a$ szög?`,
      options: ['$29^\\circ$', '$58^\\circ$', '$64^\\circ$', '$122^\\circ$'],
      correctAnswer: 1,
      explanation: `Mivel $F_aF_b \\parallel AB$, az $AC$ szelő által bezárt $\\sphericalangle CF_bF_a$ és $\\sphericalangle CAB$ **egyállású szögek**, ezért egyenlők: $\\sphericalangle CF_bF_a = \\mathbf{58^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
      figure: (
        <MidsegmentTheoremFigure
          midsegmentLabel="FaFb"
          baseLabel="AB"
          angleAtA="58°"
          angleAtFb="?"
          title="Egyállású szög a középvonalnál"
          footer="FaFb ∥ AB"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kozv8-m-2',
      question: `Az $ABC$ háromszögben $\\sphericalangle CAB = 46^\\circ$ és $\\sphericalangle ACB = 64^\\circ$. Az $F_a$ a $BC$, az $F_b$ az $AC$ oldal felezőpontja. Mekkora a $\\sphericalangle CF_aF_b$ szög?`,
      options: ['$46^\\circ$', '$64^\\circ$', '$70^\\circ$', '$110^\\circ$'],
      correctAnswer: 2,
      explanation: `Először számoljuk ki a $B$-nél lévő szöget: $\\beta = 180^\\circ - (46^\\circ + 64^\\circ) = 70^\\circ$. Mivel $F_aF_b \\parallel AB$, az $\\sphericalangle CF_aF_b$ szög egyállású a $\\beta$ szöggel, így $\\sphericalangle CF_aF_b = \\mathbf{70^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
      figure: (
        <MidsegmentTheoremFigure
          midsegmentLabel="FaFb"
          baseLabel="AB"
          angleAtA="46°"
          angleAtFa="?"
          title="Mekkora a ∢CFaFb szög, ha ∢ACB = 64°?"
          footer="Először határozd meg a B csúcsnál lévő szöget!"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'kozv8-m-3',
      question: `Egy $ABC$ háromszögben $\\sphericalangle CAB = 72^\\circ$, és az $F_aF_b$ középvonal párhuzamos az $AB$ oldallal ($F_b \\in AC$, $F_a \\in BC$). Hány fokos az $\\sphericalangle AF_bF_a$ szög?`,
      options: ['$36^\\circ$', '$72^\\circ$', '$108^\\circ$', '$144^\\circ$'],
      correctAnswer: 2,
      explanation: `Az $F_aF_b \\parallel AB$ párhuzamosság miatt $\\sphericalangle CF_bF_a = \\sphericalangle CAB = 72^\\circ$. Mivel $A$, $F_b$, $C$ egy egyenesen vannak, az $\\sphericalangle AF_bF_a$ ennek a mellékszöge: $180^\\circ - 72^\\circ = \\mathbf{108^\\circ}$.`,
      questionTypeBadge: 'Mellékszög',
    },
    {
      id: 'kozv8-m-4',
      question: `Az ábrán látható $ABC$ derékszögű háromszögben $\\sphericalangle C = 90^\\circ$, $F_b$ az $AC$, $F_c$ pedig az $AB$ oldal felezőpontja. Mekkora szöget zár be az $F_bF_c$ középvonal az $AC$ befogóval ($\\sphericalangle AF_bF_c$)?`,
      options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$'],
      correctAnswer: 2,
      explanation: `Mivel az $F_bF_c$ középvonal párhuzamos a $BC$ befogóval, és $BC \\perp AC$, ezért $F_bF_c \\perp AC$ is teljesül — vagyis az $\\sphericalangle AF_bF_c$ szög pontosan **$90^\\circ$**.`,
      questionTypeBadge: 'Merőlegesség',
      figure: (
        <MidsegmentRightTriangleFigure
          legA="a"
          legB="b"
          midLabel="FbFc"
          showRightAngleAtC
          showRightAngleAtMid={false}
          title="Mekkora szöget zár be az FbFc középvonal az AC oldallal?"
          footer="Használd fel, hogy FbFc ∥ BC és BC ⊥ AC!"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kozv8-m-5',
      question: `Egy háromszögben behúzzuk mindhárom középvonalat. Az eredeti háromszög területének hány **százalékát** teszi ki a középső középvonal-háromszög?`,
      options: ['$20\\%$', '$25\\%$', '$33{,}3\\%$', '$50\\%$'],
      correctAnswer: 1,
      explanation: `A három középvonal $4$ egybevágó kis háromszögre osztja az eredetit, így a középső háromszög a teljes terület $\\frac{1}{4}$ része, vagyis $\\mathbf{25\\%}$-a.`,
      questionTypeBadge: 'Területi arány',
    },
    {
      id: 'kozv8-m-6',
      question: `Egy háromszögből az egyik középvonala mentén levágjuk a csúcs melletti kis háromszöget. Az eredeti háromszög területének **hányad része** marad meg?`,
      options: ['$\\frac{1}{4}$', '$\\frac{1}{2}$', '$\\frac{2}{3}$', '$\\frac{3}{4}$'],
      correctAnswer: 3,
      explanation: `A középvonal által levágott csúcs melletti kis háromszög az eredeti $\\frac{1}{4}$ része, így a megmaradó négyszög az eredeti $1 - \\frac{1}{4} = \\mathbf{\\frac{3}{4}}$ része ($75\\%$).`,
      questionTypeBadge: 'Területi arány',
    },
    {
      id: 'kozv8-m-7',
      question: `Az $ABC$ háromszögben $AB = 10\\text{ cm}$ és $AC = 8\\text{ cm}$, az oldalak felezőpontjai $F_a \\in BC$, $F_b \\in AC$ és $F_c \\in AB$. Mennyi az $AF_cF_aF_b$ **paralelogramma** kerülete?`,
      options: ['$9\\text{ cm}$', '$14\\text{ cm}$', '$18\\text{ cm}$', '$28\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az $AF_cF_aF_b$ paralelogramma két szomszédos oldala $AF_c = \\frac{AB}{2} = 5\\text{ cm}$ és $AF_b = \\frac{AC}{2} = 4\\text{ cm}$ (a szemközti két középvonal is ugyanilyen hosszú: $F_bF_a = 5\\text{ cm}$ és $F_cF_a = 4\\text{ cm}$). Így a kerülete $2 \\cdot (5 + 4) = \\mathbf{18\\text{ cm}}$.`,
      questionTypeBadge: 'Paralelogramma kerülete',
      figure: (
        <MedialTriangleFourPartsFigure
          showAreaFractions={false}
          highlightParallelogram
          sideLabels={{ b: '8 cm', c: '10 cm' }}
          title="Mekkora az AFcFaFb paralelogramma kerülete?"
          footer="Fc az AB, Fb az AC, Fa a BC felezőpontja."
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kozv8-m-8',
      question: `Melyik állítás **HAMIS** a középvonal és a súlyvonal összehasonlításában?`,
      options: [
        'Mindkettőből pontosan $3$ darab van egy háromszögben.',
        'A középvonal két oldalfelezőt köt össze, a súlyvonal egy csúcsot és egy oldalfelezőt.',
        'Mind a középvonal, mind a súlyvonal párhuzamos a harmadik oldallal.',
        'A középvonalak $4$, a súlyvonalak $6$ egyenlő területű részre osztják a háromszöget.',
      ],
      correctAnswer: 2,
      explanation: `Csak a **középvonal** párhuzamos a harmadik oldallal! A súlyvonal a szemközti csúcsból indul, ezért metszi (felezi) a harmadik oldalt.`,
      questionTypeBadge: 'Igaz–hamis',
    },
    {
      id: 'kozv8-m-9',
      question: `Egy egyenlő szárú háromszög szárai $10\\text{ cm}$-esek, alapja $6\\text{ cm}$. Mennyi a középvonalaiból alkotott kis háromszög kerülete?`,
      options: ['$13\\text{ cm}$', '$16\\text{ cm}$', '$26\\text{ cm}$', '$8\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `Az eredeti háromszög kerülete $10 + 10 + 6 = 26\\text{ cm}$. A középvonal-háromszög kerülete ennek a fele: $\\frac{26}{2} = \\mathbf{13\\text{ cm}}$.`,
      questionTypeBadge: 'Egyenlő szárú háromszög',
    },
    {
      id: 'kozv8-m-10',
      question: `Egy háromszög három középvonalának hossza összeadva $13{,}5\\text{ cm}$. Mekkora a háromszög három **oldalának** összege (kerülete)?`,
      options: ['$6{,}75\\text{ cm}$', '$20{,}25\\text{ cm}$', '$27\\text{ cm}$', '$54\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A három középvonal összege megegyezik a középvonal-háromszög kerületével ($k_a + k_b + k_c = \\frac{a+b+c}{2}$). Így az eredeti kerület $2 \\cdot 13{,}5 = \\mathbf{27\\text{ cm}}$.`,
      questionTypeBadge: 'Kerület',
    },
  ],
  hard: [
    {
      id: 'kozv8-h-1',
      question: `Egy háromszög középvonalai egy $3{,}5\\text{ cm}$, $4{,}5\\text{ cm}$ és $6\\text{ cm}$ oldalú háromszöget alkotnak. Mekkora az **eredeti** háromszög **leghosszabb** oldala?`,
      options: ['$9\\text{ cm}$', '$12\\text{ cm}$', '$14\\text{ cm}$', '$28\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az eredeti háromszög oldalai a megfelelő középvonalak kétszeresei ($7\\text{ cm}$, $9\\text{ cm}$, $12\\text{ cm}$), így a leghosszabb oldal $2 \\cdot 6 = \\mathbf{12\\text{ cm}}$.`,
      questionTypeBadge: 'Visszafejtés',
    },
    {
      id: 'kozv8-h-2',
      question: `Az $ABC$ háromszög $AB$ oldala $24\\text{ cm}$. Berajzoljuk a középvonal-háromszöget ($F_aF_bF_c$), majd ennek is berajzoljuk az $F_aF_b$-vel párhuzamos középvonalát! Milyen hosszú ez a második lépésben kapott kis középvonal?`,
      options: ['$3\\text{ cm}$', '$4\\text{ cm}$', '$6\\text{ cm}$', '$12\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az első középvonal hossza $F_aF_b = \\frac{24}{2} = 12\\text{ cm}$. Ennek a középvonal-háromszögnek az $F_aF_b$-vel párhuzamos saját középvonala ismét fele akkora: $\\frac{12}{2} = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Lépcsőzetes felezés',
    },
    {
      id: 'kozv8-h-3',
      question: `Egy $ABC$ háromszögből képezzük a középvonal-háromszöget ($H_1$), majd $H_1$ középvonalai segítségével annak a középvonal-háromszögét ($H_2$). Az eredeti $ABC$ háromszög területének **hányad része** a $H_2$ háromszög területe?`,
      options: ['$\\frac{1}{8}$', '$\\frac{1}{12}$', '$\\frac{1}{16}$', '$\\frac{1}{64}$'],
      correctAnswer: 2,
      explanation: `Minden középvonal-háromszög területe az őt befogadó háromszög területének $\\frac{1}{4}$ része. Így $H_1$ az eredeti $\\frac{1}{4}$-e, $H_2$ pedig $H_1$-nek a $\\frac{1}{4}$-e: $\\frac{1}{4} \\cdot \\frac{1}{4} = \\mathbf{\\frac{1}{16}}$.`,
      questionTypeBadge: 'Területi arány',
    },
    {
      id: 'kozv8-h-4',
      question: `Egy háromszög oldalai egymást követő **páros** egész számok (centiméterben), a középvonal-háromszögének kerülete pedig $15\\text{ cm}$. Mekkora a háromszög **legrövidebb** középvonala?`,
      options: ['$3\\text{ cm}$', '$4\\text{ cm}$', '$5\\text{ cm}$', '$8\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az eredeti háromszög kerülete $2 \\cdot 15 = 30\\text{ cm}$. Három egymást követő páros szám összege $30$: $(x - 2) + x + (x + 2) = 30 \\implies 3x = 30 \\implies x = 10$, tehát az oldalak $8\\text{ cm}, 10\\text{ cm}, 12\\text{ cm}$. A legrövidebb középvonal a legrövidebb oldal fele: $\\frac{8}{2} = \\mathbf{4\\text{ cm}}$.`,
      questionTypeBadge: 'Egyenlet és középvonal',
    },
    {
      id: 'kozv8-h-5',
      question: `Egy $ABC$ derékszögű háromszögben $\\sphericalangle C = 90^\\circ$, a két befogó $BC = 10\\text{ cm}$ és $AC = 14\\text{ cm}$. Az oldalak felezőpontjai $F_a \\in BC$, $F_b \\in AC$ és $F_c \\in AB$. Milyen négyszög az $CF_bF_cF_a$, és mennyi a kerülete?`,
      options: [
        'Téglalap, kerülete $12\\text{ cm}$',
        'Téglalap, kerülete $24\\text{ cm}$',
        'Rombusz, kerülete $24\\text{ cm}$',
        'Általános paralelogramma, kerülete $24\\text{ cm}$',
      ],
      correctAnswer: 1,
      explanation: `Mivel $F_bF_c \\parallel BC$ és $F_aF_c \\parallel AC$, az $CF_bF_cF_a$ paralelogramma, amelynek $C$-nél $90^\\circ$-os szöge van — tehát **téglalap**! Oldalai $CF_b = F_aF_c = \\frac{14}{2} = 7\\text{ cm}$ és $CF_a = F_bF_c = \\frac{10}{2} = 5\\text{ cm}$, így a kerülete $2 \\cdot (7 + 5) = \\mathbf{24\\text{ cm}}$.`,
      questionTypeBadge: 'Derékszögű háromszög',
    },
    {
      id: 'kozv8-h-6',
      question: `Az $ABC$ háromszögben $\\sphericalangle A = 52^\\circ$ és $\\sphericalangle B = 74^\\circ$. Az oldalak felezőpontjai $F_a \\in BC$, $F_b \\in AC$ és $F_c \\in AB$. Hány fokos a középvonal-háromszög $F_c$ csúcsánál lévő $\\sphericalangle F_bF_cF_a$ szöge?`,
      options: ['$52^\\circ$', '$54^\\circ$', '$63^\\circ$', '$74^\\circ$'],
      correctAnswer: 1,
      explanation: `Mivel $F_cF_b \\parallel BC$ és $F_cF_a \\parallel AC$, a középső $F_aF_bF_c$ háromszög egybevágó a $C$ csúcsnál levő $F_bF_aC$ háromszöggel (szögei egyenlők az eredeti háromszög szögeivel, az $F_c$ csúcs pedig a $C$ csúccsal szemközti, egyenlő szögű csúcs). Így $\\sphericalangle F_bF_cF_a = \\sphericalangle ACB = 180^\\circ - (52^\\circ + 74^\\circ) = \\mathbf{54^\\circ}$.`,
      questionTypeBadge: 'Szögek a középvonal-háromszögben',
    },
    {
      id: 'kozv8-h-7',
      question: `Egy konvex $ABCD$ négyszög két átlója $AC = 14\\text{ cm}$ és $BD = 18\\text{ cm}$. Ha összekötjük a négyszög négy oldalának felezőpontját egymás után, mekkora lesz a keletkező négyszög **kerülete**?`,
      options: ['$16\\text{ cm}$', '$24\\text{ cm}$', '$32\\text{ cm}$', '$64\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az $ABC$ és az $ADC$ háromszögben az $AC$ átlóval párhuzamos két középvonal hossza egyaránt $\\frac{14}{2} = 7\\text{ cm}$. A $BCD$ és a $BAD$ háromszögben a $BD$ átlóval párhuzamos másik két középvonal hossza $\\frac{18}{2} = 9\\text{ cm}$. Így a felezőpontokból kapott négyszög kerülete $7 + 9 + 7 + 9 = \\mathbf{32\\text{ cm}}$.`,
      questionTypeBadge: 'Négyszög felezőpontjai',
    },
    {
      id: 'kozv8-h-8',
      question: `Egy szabályos háromszög kerülete $42\\text{ cm}$. Ha az egyik középvonala mentén levágjuk a csúcsnál lévő kis háromszöget, mekkora lesz a megmaradó **trapéz** kerülete?`,
      options: ['$21\\text{ cm}$', '$28\\text{ cm}$', '$35\\text{ cm}$', '$42\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A szabályos háromszög egy oldala $\\frac{42}{3} = 14\\text{ cm}$. A trapéz négy oldala: a teljes alap ($14\\text{ cm}$), a két fél szár ($7\\text{ cm}$ és $7\\text{ cm}$) és a középvonal ($7\\text{ cm}$). A kerület tehát $14 + 7 + 7 + 7 = \\mathbf{35\\text{ cm}}$.`,
      questionTypeBadge: 'Kerületszámítás',
    },
    {
      id: 'kozv8-h-9',
      question: `Az $ABC$ háromszög $F_aF_b$ középvonala levágja a $\\triangle F_bF_aC$ kis háromszöget, és meghagyja az $ABF_aF_b$ négyszöget. Hogyan aránylik a levágott kis háromszög az $ABF_aF_b$ **négyszöghöz** (területarány)?`,
      options: ['$1 : 2$', '$1 : 3$', '$1 : 4$', '$2 : 3$'],
      correctAnswer: 1,
      explanation: `A három középvonal $4$ egybevágó kis háromszögre bontja az eredetit. A csúcsnál levágott $\\triangle F_bF_aC$ pontosan **$1$** kis háromszögből, az alatta maradó $ABF_aF_b$ négyszög pedig **$3$** kis háromszögből áll — tehát az arány **$1 : 3$**.`,
      questionTypeBadge: 'Területi arány',
    },
    {
      id: 'kozv8-h-10',
      question: `Egy háromszög egyik oldalának és a vele párhuzamos középvonalának **összege** $27\\text{ cm}$. Mekkora ez a középvonal?`,
      options: ['$6{,}75\\text{ cm}$', '$9\\text{ cm}$', '$13{,}5\\text{ cm}$', '$18\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Jelöljük a középvonalat $k$-val! Ekkor a harmadik oldal $c = 2k$, tehát $k + 2k = 27 \\implies 3k = 27 \\implies k = \\mathbf{9\\text{ cm}}$ (a harmadik oldal pedig $18\\text{ cm}$).`,
      questionTypeBadge: 'Egyenletes feladat',
    },
  ],
  cheatSheets: [
    {
      title: 'A középvonal-tétel',
      items: [
        '**Középvonal:** két oldal **felezőpontját** összekötő szakasz (nem csúcsból indul!).',
        '**Középvonal-tétel:** $k_c \\parallel c$ és $k_c = \\frac{c}{2}$ (vagyis $c = 2k_c$).',
        '**Szögszámítás:** $k_c \\parallel c$ miatt az egyállású szögek egyenlők!',
      ],
    },
    {
      title: 'Három középvonal, kerület, arány',
      items: [
        'A $3$ középvonal **$4$ egybevágó** kis háromszögre bont ($T_{\\text{kis}} = \\frac{T}{4}$).',
        'A **középvonal-háromszög kerülete** az eredeti fele: $K_{\\text{közép}} = \\frac{K}{2}$.',
        'Egy középvonal által levágott csúcs-háromszög $\\frac{1}{4}$, a maradék négyszög pedig $\\frac{3}{4}$ részű (arányuk $1 : 3$).',
      ],
    },
    {
      title: 'Különleges esetek és csapdák',
      items: [
        '**Derékszögű háromszögben** a befogóval párhuzamos középvonal **merőleges** a másik befogóra.',
        '**Belső paralelogramma:** két szomszédos kis háromszög paralelogrammát alkot ($T = \\frac{T_{ABC}}{2}$).',
        'Ne keverd össze a **súlyvonallal** (csúcs – felezőpont, $2 : 1$ arány, $6$ rész)!',
      ],
    },
  ],
};
