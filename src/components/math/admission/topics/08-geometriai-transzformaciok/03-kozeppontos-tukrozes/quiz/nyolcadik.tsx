import type { PracticeQuizSet } from '../../../../types';
import {
  CentralQuizGridFigure,
  CentralReflectionPointFigure,
  CentralReflectionTriangleFigure,
  CentralSegmentParallelogramFigure,
  CentralSymmetryShapesFigure,
  ParallelogramSymmetryFigure,
} from '../figures';

/**
 * 8.3 Középpontos tükrözés, középpontos szimmetria – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * Prefix: kp8- (10 könnyű + 10 közepes + 10 nehéz = 30 kérdés).
 */
export const kozeppontosQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'kp8-e-1',
      question: `Az ábrán a $P$ pontot az $O$ középpontra tükrözve kapjuk a $P'$ pontot. Ha $PO = 4\\text{ cm}$, mekkora az $OP'$ és a $PP'$ szakasz hossza?`,
      options: [
        '$OP\' = 2\\text{ cm},\\; PP\' = 4\\text{ cm}$',
        '$OP\' = 4\\text{ cm},\\; PP\' = 8\\text{ cm}$',
        '$OP\' = 8\\text{ cm},\\; PP\' = 12\\text{ cm}$',
        '$OP\' = 4\\text{ cm},\\; PP\' = 4\\text{ cm}$',
      ],
      correctAnswer: 1,
      explanation: `Középpontos tükrözéskor az $O$ pont a $PP'$ szakasz felezőpontja, ezért $OP' = PO = 4\\text{ cm}$, a teljes távolság pedig $PP' = 4 + 4 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Középpontos tükrözés definíciója',
      figure: (
        <CentralReflectionPointFigure
          variant="distance-quiz"
          showCompassArc={false}
          distLeft="4 cm"
          distRight="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-e-2',
      question: `Hány fixpontja (helyben maradó pontja) van egy adott $O$ középpontra vonatkozó középpontos tükrözésnek a síkon?`,
      options: [
        'Nincs fixpontja ($0$ db)',
        'Pontosan $1$ fixpontja van (maga az $O$ középpont)',
        'Pontosan $2$ fixpontja van',
        'Végtelen sok fixpontja van',
      ],
      correctAnswer: 1,
      explanation: `Minden $P \\ne O$ pont átkerül az $O$ túloldalára, tehát elmozdul. Egyedül maga az **$O$ középpont** marad helyben ($O' = O$).`,
      questionTypeBadge: 'Fixpontok száma',
    },
    {
      id: 'kp8-e-3',
      question: `Hány fokos forgatással egyezik meg az $O$ pontra vonatkozó középpontos tükrözés?`,
      options: ['$60^\\circ$', '$90^\\circ$', '$180^\\circ$', '$360^\\circ$'],
      correctAnswer: 2,
      explanation: `A középpontos tükrözés pontosan megegyezik a középpont körüli **$180^\\circ$-os** elforgatással.`,
      questionTypeBadge: 'Forgatással való kapcsolat',
    },
    {
      id: 'kp8-e-4',
      question: `Az alábbi síkidomok közül melyiknek NINCS középpontos szimmetriája?`,
      options: ['Paralelogramma', 'Rombusz', 'Szabályos háromszög', 'Szabályos hatszög'],
      correctAnswer: 2,
      explanation: `A **szabályos háromszög** páratlan ($3$) oldalszámú, ezért ha $180^\\circ$-kal elforgatjuk, a csúcsa az ellenkező irányba mutat, nem fedi le önmagát. A többi felsorolt alakzat középpontosan szimmetrikus.`,
      questionTypeBadge: 'Középpontos szimmetria felismerése',
    },
    {
      id: 'kp8-e-5',
      question: `Az ábrán látható négyzethálón tükrözzük a $P$ pontot az $O$ középpontra! A jelölt pontok közül melyik lesz a $P'$ tükörkép?`,
      options: ['Az $A$ pont', 'A $B$ pont', 'A $C$ pont', 'A $D$ pont'],
      correctAnswer: 2,
      explanation: `$P$-ből $O$-ba **3 egységet jobbra** és **1 egységet fel** lépünk. Ugyanennyit továbblépve $O$-ból ($+3$ jobbra, $+1$ fel) pontosan a **$C$ pontba** jutunk.`,
      questionTypeBadge: 'Tükrözés négyzethálón',
      figure: (
        <CentralQuizGridFigure
          cols={10}
          rows={6}
          center={[5, 3]}
          segments={[{ from: [2, 4], to: [5, 3], color: '#4f46e5', dashed: true, width: 1.6 }]}
          points={[
            { pos: [2, 4], label: 'P', color: '#4f46e5', dx: -10, dy: 14 },
            { pos: [7, 2], label: 'A', color: '#334155', dx: -8, dy: -8 },
            { pos: [8, 3], label: 'B', color: '#334155', dx: 11, dy: 12 },
            { pos: [8, 2], label: 'C', color: '#334155', dx: 11, dy: -8 },
            { pos: [6, 4], label: 'D', color: '#334155', dx: 10, dy: 14 },
          ]}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-e-6',
      question: `Melyik állítás IGAZ a középpontos tükrözés tulajdonságaira egy háromszög esetén?`,
      options: [
        'Megváltoztatja a háromszög körüljárási irányát.',
        'Megtartja a háromszög körüljárási irányát, oldalhosszait és szögeit is.',
        'Megváltoztatja a belső szögek nagyságát.',
        'Kétszeresére növeli a háromszög oldalait.',
      ],
      correctAnswer: 1,
      explanation: `A középpontos tükrözés egybevágósági transzformáció és egy $180^\\circ$-os forgatással egyezik meg, ezért **távolság- és szögtartó**, valamint **megtartja a körüljárási irányt**.`,
      questionTypeBadge: 'Transzformáció tulajdonságai',
    },
    {
      id: 'kp8-e-7',
      question: `Az ábrán az $\\triangle ABC$ derékszögű háromszögben $\\sphericalangle BAC = 90^\\circ$ és $\\sphericalangle ABC = 35^\\circ$. A háromszöget tükrözzük az $O$ középpontra, így kapjuk az $\\triangle A'B'C'$ képháromszöget. Hány fokos az $\\sphericalangle A'C'B'$ szög?`,
      options: ['$35^\\circ$', '$45^\\circ$', '$55^\\circ$', '$90^\\circ$'],
      correctAnswer: 2,
      explanation: `Az $\\triangle ABC$ derékszögű háromszögben $\\sphericalangle ACB = 90^\\circ - 35^\\circ = 55^\\circ$. A középpontos tükrözés szögtartó, így $\\sphericalangle A'C'B' = \\mathbf{55^\\circ}$.`,
      questionTypeBadge: 'Szögtartás derékszögű háromszögön',
      figure: (
        <CentralReflectionTriangleFigure
          variant="right-triangle"
          showConstruction
          showRightAngles
          hideImageLabels
          angleB="35°"
          angleC1="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-e-8',
      question: `Az alábbi nyomtatott nagybetűk közül melyik **középpontosan szimmetrikus**?`,
      options: ['A', 'M', 'Z', 'T'],
      correctAnswer: 2,
      explanation: `Ha a **Z** betűt a középpontja körül $180^\\circ$-kal elforgatjuk, pontosan ugyanúgy néz ki. Az A, M és T betűknek csak függőleges szimmetriatengelyük van.`,
      questionTypeBadge: 'Betűk szimmetriája',
    },
    {
      id: 'kp8-e-9',
      question: `Az ábrán látható $ABCD$ paralelogramma szimmetriaközéppontja az átlók $O$ metszéspontja. Ha $\\sphericalangle DAB = 70^\\circ$, hány fokos a szemközti $\\sphericalangle BCD$ és a szomszédos $\\sphericalangle ABC$ szög?`,
      options: [
        '$\\sphericalangle BCD = 70^\\circ,\\; \\sphericalangle ABC = 110^\\circ$',
        '$\\sphericalangle BCD = 110^\\circ,\\; \\sphericalangle ABC = 70^\\circ$',
        '$\\sphericalangle BCD = 70^\\circ,\\; \\sphericalangle ABC = 70^\\circ$',
        '$\\sphericalangle BCD = 140^\\circ,\\; \\sphericalangle ABC = 40^\\circ$',
      ],
      correctAnswer: 0,
      explanation: `A középpontos szimmetria miatt a szemközti szögek egyenlők ($\\sphericalangle BCD = 70^\\circ$), a szomszédos szögek összege pedig $180^\\circ$, így $\\sphericalangle ABC = 180^\\circ - 70^\\circ = \\mathbf{110^\\circ}$.`,
      questionTypeBadge: 'Paralelogramma szögei',
      figure: (
        <ParallelogramSymmetryFigure
          showDiagonals
          showDiagTicks
          angleA="70°"
          angleB="?"
          angleC="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-e-10',
      question: `Egy $AB$ szakaszt tükrözünk egy rajta kívül lévő $O$ középpontra, így kapjuk az $A'B'$ szakaszt. Milyen kapcsolat áll fenn az $AB$ és az $A'B'$ szakaszok között?`,
      options: [
        'Merőlegesek egymásra és egyenlő hosszúak.',
        'Párhuzamosak egymással és egyenlő hosszúak.',
        'Kétszer olyan hosszú a kép, mint az eredeti.',
        'Mindig egy egyenesre esnek.',
      ],
      correctAnswer: 1,
      explanation: `A középpontos tükrözés távolságtartó ($AB = A'B'$), és minden rajta kívüli szakaszt önmagával **párhuzamos** szakaszba visz ($AB \\parallel A'B'$).`,
      questionTypeBadge: 'Szakasz képe',
    },
  ],

  medium: [
    {
      id: 'kp8-m-1',
      question: `Az ábrán az $A'B'$ szakasz az $AB$ szakasz középpontos tükörképe ($A$ képe $A'$, $B$ képe $B'$). A négyzethálón jelölt négy pont közül melyik a tükrözés középpontja?`,
      options: ['A $K$ pont', 'Az $L$ pont', 'Az $M$ pont', 'Az $N$ pont'],
      correctAnswer: 1,
      explanation: `A tükrözés középpontja az $AA'$ és a $BB'$ szakasz közös felezőpontja. $A$-ból $A'$-be $6$ jobbra, $2$ le vezet, ennek fele $3$ jobbra, $1$ le, ami pontosan az **$L$ pontba** mutat.`,
      questionTypeBadge: 'Középpont megkeresése',
      figure: (
        <CentralQuizGridFigure
          cols={10}
          rows={6}
          segments={[
            { from: [2, 2], to: [4, 1], color: '#4f46e5', width: 2.8 },
            { from: [8, 4], to: [6, 5], color: '#7c3aed', width: 2.8 },
          ]}
          points={[
            { pos: [2, 2], label: 'A', color: '#4f46e5', dx: -10, dy: 14 },
            { pos: [4, 1], label: 'B', color: '#4f46e5', dx: 0, dy: -10 },
            { pos: [8, 4], label: "A'", color: '#7c3aed', dx: 11, dy: 12 },
            { pos: [6, 5], label: "B'", color: '#7c3aed', dx: -10, dy: 14 },
            { pos: [4, 3], label: 'K', color: '#e11d48', dx: -10, dy: 13 },
            { pos: [5, 3], label: 'L', color: '#e11d48', dx: 0, dy: -10 },
            { pos: [6, 3], label: 'M', color: '#e11d48', dx: 10, dy: 13 },
            { pos: [5, 2], label: 'N', color: '#e11d48', dx: 0, dy: -10 },
          ]}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-m-2',
      question: `Az ábrán látható $ABCD$ paralelogramma átlói az $O$ pontban metszik egymást. Tudjuk, hogy $AO = 6\\text{ cm}$ és $BO = 4\\text{ cm}$. Mennyi a két átló hosszának összege ($AC + BD$)?`,
      options: ['$10\\text{ cm}$', '$16\\text{ cm}$', '$20\\text{ cm}$', '$24\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A középpontos szimmetria miatt az átlók felezik egymást, így $AC = 2 \\cdot 6 = 12\\text{ cm}$ és $BD = 2 \\cdot 4 = 8\\text{ cm}$. Összegük: $12 + 8 = \\mathbf{20\\text{ cm}}$.`,
      questionTypeBadge: 'Paralelogramma átlói',
      figure: (
        <ParallelogramSymmetryFigure
          showDiagonals
          showDiagTicks
          labelAO="6 cm"
          labelBO="4 cm"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-m-3',
      question: `Hány olyan síkidom van a következő hat alakzat között, amely **középpontosan szimmetrikus**: *általános paralelogramma, téglalap, deltoid, egyenlő szárú trapéz, rombusz, négyzet*?`,
      options: ['$2$ darab', '$3$ darab', '$4$ darab', '$5$ darab'],
      correctAnswer: 2,
      explanation: `Középpontosan szimmetrikus az **általános paralelogramma**, a **téglalap**, a **rombusz** és a **négyzet** (összesen **$4$ darab**). A deltoid és az egyenlő szárú trapéz csak tengelyesen szimmetrikus.`,
      questionTypeBadge: 'Négyszögek szimmetriája',
    },
    {
      id: 'kp8-m-4',
      question: `Az ábrán az $AB = 9\\text{ cm}$ szakaszt tükrözzük a rajta kívül lévő $O$ pontra, így kapjuk az $A'B'$ szakaszt. Ha $AB' = 5\\text{ cm}$, mekkora az $ABA'B'$ négyszög kerülete?`,
      options: ['$14\\text{ cm}$', '$23\\text{ cm}$', '$28\\text{ cm}$', '$36\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mivel $O$ felezi az $AA'$ és $BB'$ átlókat, az $ABA'B'$ négyszög paralelogramma: $A'B' = AB = 9\\text{ cm}$ és $A'B = AB' = 5\\text{ cm}$. Kerülete: $2 \\cdot (9 + 5) = \\mathbf{28\\text{ cm}}$.`,
      questionTypeBadge: 'Szakaszból keletkező paralelogramma',
      figure: (
        <CentralSegmentParallelogramFigure
          showParallelogramEdges
          labelAB="9 cm"
          labelA1B1="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-m-5',
      question: `Egy $e$ egyenes áthalad az $O$ tükrözési középponton. Mi az $e$ egyenes képe az $O$-ra vonatkozó középpontos tükrözés során?`,
      options: [
        'Egy $e$-vel párhuzamos, de tőle különböző egyenes.',
        'Egy $e$-re merőleges egyenes.',
        'Önmaga (az $e$ egyenes), de az $O$ kivételével pontjai a túloldalra kerülnek.',
        'Csak egyetlen pont (az $O$ pont).',
      ],
      correctAnswer: 2,
      explanation: `Ha $O$ rajta van az $e$ egyenesen, akkor az $e$ bármely $P$ pontjának tükörképe is az $e$ egyenesre esik, így $e$ **egészében önmagára képződik** (fix egyenes), miközben pontjai ($O$ kivételével) helyet cserélnek.`,
      questionTypeBadge: 'Fix egyenesek',
    },
    {
      id: 'kp8-m-6',
      question: `Az ábrán látható $\\triangle ABC$ háromszöget tükrözzük az $O$ középpontra. A jelölt pontok közül melyik lesz az $A$ csúcs tükörképe?`,
      options: ['A $K$ pont', 'Az $L$ pont', 'Az $M$ pont', 'Az $N$ pont'],
      correctAnswer: 1,
      explanation: `$A$-ból $O$-ba **3 egység jobbra** és **2 egység le** vezet. Ugyanekkora lépéssel $O$-ból továbbhaladva ($+3$ jobbra, $+2$ le) az **$L$ pontba** érkezünk.`,
      questionTypeBadge: 'Háromszög tükrözése rácson',
      figure: (
        <CentralQuizGridFigure
          cols={10}
          rows={6}
          center={[5, 3]}
          polygon={[
            [2, 1],
            [4, 1],
            [3, 3],
          ]}
          points={[
            { pos: [2, 1], label: 'A', color: '#4f46e5', dx: -10, dy: -6 },
            { pos: [4, 1], label: 'B', color: '#4f46e5', dx: 11, dy: -6 },
            { pos: [3, 3], label: 'C', color: '#4f46e5', dx: -10, dy: 13 },
            { pos: [7, 5], label: 'K', color: '#7c3aed', dx: 0, dy: -9 },
            { pos: [8, 5], label: 'L', color: '#7c3aed', dx: 11, dy: 12 },
            { pos: [8, 4], label: 'M', color: '#7c3aed', dx: 11, dy: -6 },
            { pos: [6, 5], label: 'N', color: '#7c3aed', dx: -10, dy: 12 },
          ]}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-m-7',
      question: `Az alábbi szabályos sokszögek közül melyiknek VAN középpontos szimmetriája?`,
      options: [
        'Szabályos háromszög',
        'Szabályos ötszög',
        'Szabályos hétszög',
        'Szabályos nyolcszög',
      ],
      correctAnswer: 3,
      explanation: `A szabályos sokszögek közül kizárólag a **páros oldalszámúak** ($4, 6, 8, \\dots$) középpontosan szimmetrikusak, tehát a **szabályos nyolcszög**.`,
      questionTypeBadge: 'Szabályos sokszögek',
    },
    {
      id: 'kp8-m-8',
      question: `Az ábrán látható rombusz az átlói $O$ metszéspontjára középpontosan szimmetrikus. Ha a rombusz egyik belső szöge $56^\\circ$, hány fokos a vele szomszédos belső szög, illetve az átlók által $O$-nál bezárt szög?`,
      options: [
        '$56^\\circ$ és $90^\\circ$',
        '$124^\\circ$ és $90^\\circ$',
        '$124^\\circ$ és $56^\\circ$',
        '$34^\\circ$ és $90^\\circ$',
      ],
      correctAnswer: 1,
      explanation: `Mivel a rombusz paralelogramma, a szomszédos szögek összege $180^\\circ$, így a szomszédos szög $180^\\circ - 56^\\circ = \\mathbf{124^\\circ}$. A rombusz átlói pedig **merőlegesek** egymásra ($\\mathbf{90^\\circ}$).`,
      questionTypeBadge: 'Rombusz szimmetriája',
      figure: (
        <CentralSymmetryShapesFigure
          mode="single"
          shape="rhombus"
          showDiagonals
          showRightAngles={false}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-m-9',
      question: `Egy paralelogramma egyik belső szöge $28^\\circ$-kal kisebb a vele szomszédos belső szögnél. Hány fokosak a paralelogramma belső szögei?`,
      options: [
        '$62^\\circ, 118^\\circ, 62^\\circ, 118^\\circ$',
        '$76^\\circ, 104^\\circ, 76^\\circ, 104^\\circ$',
        '$72^\\circ, 108^\\circ, 72^\\circ, 108^\\circ$',
        '$82^\\circ, 98^\\circ, 82^\\circ, 98^\\circ$',
      ],
      correctAnswer: 1,
      explanation: `A szomszédos szögek összege $180^\\circ$. Legyen a kisebb szög $x$, ekkor $x + (x + 28^\\circ) = 180^\\circ \\implies 2x = 152^\\circ \\implies x = 76^\\circ$, a nagyobbik pedig $76^\\circ + 28^\\circ = 104^\\circ$. A szemközti szögek megegyeznek.`,
      questionTypeBadge: 'Paralelogramma szögszámítás',
    },
    {
      id: 'kp8-m-10',
      question: `Az $\\triangle ABC$ háromszöget tükrözzük az $O$ középpontra, majd a kapott $\\triangle A'B'C'$ háromszöget még egyszer tükrözzük ugyanarra az $O$ középpontra. Mi lesz a végeredmény?`,
      options: [
        'Egy $O$ körüli $90^\\circ$-os elforgatott háromszög',
        'Maga az eredeti $\\triangle ABC$ háromszög (minden csúcs önmagába tér vissza)',
        'Egy az $AB$-vel merőleges háromszög',
        'A háromszög $O$-ra vonatkozó $2$-szeres nagyítása',
      ],
      correctAnswer: 1,
      explanation: `Két egymás utáni $180^\\circ$-os forgatás ugyanazon $O$ pont körül $360^\\circ$-os forgatást ad, vagyis minden pont **visszatér az eredeti helyére**.`,
      questionTypeBadge: 'Kétszeres tükrözés ugyanarra a pontra',
    },
  ],

  hard: [
    {
      id: 'kp8-h-1',
      question: `Az ábrán a $P$ pont az $O$ ponttól $4\\text{ cm}$ távolságra van. Először tükrözzük $P$-t az $O$-ra (kapjuk $P'$-t), majd $P'$-t tükrözzük a $P$ pontra (kapjuk $P''$-t). Mekkora az $OP''$ távolság?`,
      options: ['$8\\text{ cm}$', '$10\\text{ cm}$', '$12\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az első tükrözéssel $OP' = OP = 4\\text{ cm}$, tehát $PP' = 8\\text{ cm}$. A második tükrözéskor $P$ felezi a $P'P''$ szakaszt, így $PP'' = P'P = 8\\text{ cm}$ az $O$-val ellentétes irányban. Ezért $OP'' = OP + PP'' = 4 + 8 = \\mathbf{12\\text{ cm}}$.`,
      questionTypeBadge: 'Két középpontos tükrözés egymás után',
      figure: (
        <CentralReflectionPointFigure
          variant="distance-quiz"
          showCompassArc={false}
          distLeft="4 cm"
          distRight="?"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-h-2',
      question: `Egy $\\triangle ABC$ háromszög területe $18\\text{ cm}^2$. Tükrözzük a háromszöget a $BC$ oldal felezőpontjára ($F$), így kapjuk a $\\triangle A'CB$ háromszöget. Milyen négyszöget alkot együtt a két háromszög ($ABA'C$), és mekkora a területe?`,
      options: [
        'Téglalap, területe $36\\text{ cm}^2$',
        'Paralelogramma, területe $36\\text{ cm}^2$',
        'Deltoid, területe $36\\text{ cm}^2$',
        'Paralelogramma, területe $18\\text{ cm}^2$',
      ],
      correctAnswer: 1,
      explanation: `Mivel $F$ felezi a $BC$ és az $AA'$ átlókat is, az $ABA'C$ négyszög átlói felezik egymást, tehát **paralelogramma** (általános esetben nem feltétlenül téglalap!). Területe a két egybevágó háromszög területének összege: $18 + 18 = \\mathbf{36\\text{ cm}^2}$.`,
      questionTypeBadge: 'Háromszög kiegészítése tükrözéssel',
    },
    {
      id: 'kp8-h-3',
      question: `Az ábrán látható négyzethálón egy $ABCD$ paralelogramma két szomszédos csúcsa ($A$ és $B$), valamint az átlók $O$ metszéspontja látható. A jelölt pontok közül melyik lesz a $C$ csúcs?`,
      options: ['A $P$ pont', 'A $Q$ pont', 'Az $R$ pont', 'Az $S$ pont'],
      correctAnswer: 0,
      explanation: `A paralelogramma középpontosan szimmetrikus az $O$ pontra, így $C$ az $A$ csúcs tükörképe $O$-ra. $A$-ból $O$-ba $2$ jobbra, $1$ fel vezet, innen ugyanennyivel tovább a **$P$ pontba** jutunk.`,
      questionTypeBadge: 'Paralelogramma csúcsa rácson',
      figure: (
        <CentralQuizGridFigure
          cols={10}
          rows={6}
          center={[4, 3]}
          segments={[{ from: [2, 4], to: [5, 4], color: '#4f46e5', width: 2.6 }]}
          points={[
            { pos: [2, 4], label: 'A', color: '#4f46e5', dx: -10, dy: 14 },
            { pos: [5, 4], label: 'B', color: '#4f46e5', dx: 12, dy: 14 },
            { pos: [6, 2], label: 'P', color: '#7c3aed', dx: 0, dy: -9 },
            { pos: [7, 2], label: 'Q', color: '#7c3aed', dx: 11, dy: -9 },
            { pos: [6, 3], label: 'R', color: '#7c3aed', dx: 11, dy: 12 },
            { pos: [5, 2], label: 'S', color: '#7c3aed', dx: -10, dy: -9 },
          ]}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-h-4',
      question: `Egy $AB = 8\\text{ cm}$ hosszúságú szakaszt tükrözünk egy $O$ pontra, így kapjuk az $A'B'$ szakaszt. Tudjuk, hogy $OA = OB$ és $\\sphericalangle AOB = 90^\\circ$. Milyen négyszög az $ABA'B'$, és mekkora a kerülete?`,
      options: [
        'Rombusz (nem négyzet), kerülete $32\\text{ cm}$',
        'Téglalap (nem négyzet), kerülete $28\\text{ cm}$',
        'Négyzet, kerülete $32\\text{ cm}$',
        'Négyzet, kerülete $20\\text{ cm}$',
      ],
      correctAnswer: 2,
      explanation: `Az $O$ pont felezi az $AA'$ és $BB'$ átlókat, $OA = OB$ miatt az átlók **egyenlők** ($AA' = BB'$), $\\sphericalangle AOB = 90^\\circ$ miatt pedig **merőlegesek** is egymásra. Így az $ABA'B'$ **négyzet**, mind a négy oldala $AB = 8\\text{ cm}$, kerülete $4 \\cdot 8 = \\mathbf{32\\text{ cm}}$.`,
      questionTypeBadge: 'Speciális négyszög átlókból',
    },
    {
      id: 'kp8-h-5',
      question: `Az ábrán látható $ABCD$ paralelogramma két szomszédos belső szöge $2x + 15^\\circ$ és $3x + 25^\\circ$. Hány fokos a paralelogramma kisebbik belső szöge?`,
      options: ['$28^\\circ$', '$68^\\circ$', '$71^\\circ$', '$109^\\circ$'],
      correctAnswer: 2,
      explanation: `A szomszédos szögek összege $180^\\circ$: $(2x + 15^\\circ) + (3x + 25^\\circ) = 180^\\circ \\implies 5x + 40^\\circ = 180^\\circ \\implies 5x = 140^\\circ \\implies x = 28^\\circ$. A két szög: $2 \\cdot 28^\\circ + 15^\\circ = \\mathbf{71^\\circ}$ és $3 \\cdot 28^\\circ + 25^\\circ = 109^\\circ$.`,
      questionTypeBadge: 'Paralelogramma szögei egyenlettel',
      figure: (
        <ParallelogramSymmetryFigure
          showDiagonals
          showDiagTicks
          angleA="2x + 15°"
          angleB="3x + 25°"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-h-6',
      question: `Egy négyszögről tudjuk, hogy középpontosan szimmetrikus, pontosan $2$ szimmetriatengelye van, azonban a két átlója **nem** egyenlő hosszú. Melyik négyszög ez?`,
      options: [
        'Általános paralelogramma',
        'Téglalap (nem négyzet)',
        'Rombusz (nem négyzet)',
        'Négyzet',
      ],
      correctAnswer: 2,
      explanation: `A téglalapnak és a rombusznak is $2$ szimmetriatengelye és $1$ szimmetriaközéppontja van. A téglalap átlói egyenlők, míg a nem négyzet **rombusz** átlói különböző hosszúságúak (de merőlegesek).`,
      questionTypeBadge: 'Négyszög azonosítása szimmetriákból',
    },
    {
      id: 'kp8-h-7',
      question: `Az ábrán az $\\triangle ABC$ derékszögű háromszögben $\\sphericalangle BAC = 90^\\circ$ és $\\sphericalangle ABC = 28^\\circ$. A háromszöget tükrözzük az $O$ középpontra, így kapjuk az $\\triangle A'B'C'$ háromszöget. Hány fokos szöget zár be egymással az $AC$ és az $A'B'$ egyenes?`,
      options: ['$28^\\circ$', '$62^\\circ$', '$90^\\circ$', '$118^\\circ$'],
      correctAnswer: 2,
      explanation: `Középpontos tükrözéskor minden szakasz képe párhuzamos az eredetivel, tehát $A'B' \\parallel AB$. Mivel $AC \\perp AB$ ($90^\\circ$), ezért $AC$ merőleges az $AB$-vel párhuzamos $A'B'$ egyenesre is: a bezárt szög **$90^\\circ$**.`,
      questionTypeBadge: 'Párhuzamosság és merőlegesség',
      figure: (
        <CentralReflectionTriangleFigure
          variant="right-triangle"
          showConstruction
          showRightAngles
          hideImageLabels
          angleB="28°"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-h-8',
      question: `A síkon adott két különböző pont, $O_1$ és $O_2$, amelyek távolsága $5\\text{ cm}$. Egy $P$ pontot először tükrözünk $O_1$-re (kapjuk $P_1$-et), majd $P_1$-et tükrözzük $O_2$-re (kapjuk $P_2$-t). Mekkora a $PP_2$ távolság?`,
      options: [
        '$2{,}5\\text{ cm}$',
        '$5\\text{ cm}$',
        '$10\\text{ cm}$',
        'Függ a $P$ pont helyzetétől',
      ],
      correctAnswer: 2,
      explanation: `Két különböző középpontra való egymás utáni középpontos tükrözés mindig olyan eltolást eredményez, amelynek hossza a két középpont távolságának kétszerese: $PP_2 = 2 \\cdot O_1O_2 = 2 \\cdot 5 = \\mathbf{10\\text{ cm}}$.`,
      questionTypeBadge: 'Két különböző középpontra tükrözés',
    },
    {
      id: 'kp8-h-9',
      question: `Az ábrán látható derékszögű $\\triangle ABC$ háromszöget tükrözzük az $O$ középpontra, így kapjuk az $\\triangle A'B'C'$ háromszöget. Mekkora az $\\triangle A'B'C'$ területe rácsegység-négyzetben, és milyen hosszú az $A'B'$ befogója?`,
      options: [
        '$4{,}5\\text{ egység}^2$ és $A\'B\' = 3\\text{ egység}$',
        '$9\\text{ egység}^2$ és $A\'B\' = 3\\text{ egység}$',
        '$4{,}5\\text{ egység}^2$ és $A\'B\' = 6\\text{ egység}$',
        '$6\\text{ egység}^2$ és $A\'B\' = 4\\text{ egység}$',
      ],
      correctAnswer: 0,
      explanation: `Az eredeti derékszögű háromszög két befogója $AB = 3$ és $BC = 3$ egység, területe $\\frac{3 \\cdot 3}{2} = 4{,}5$ egység$^2$. Mivel a középpontos tükrözés egybevágósági transzformáció, a kép területe is **$4{,}5\\text{ egység}^2$**, és $A'B' = AB = \\mathbf{3\\text{ egység}}$.`,
      questionTypeBadge: 'Terület és hossz megőrzése rácson',
      figure: (
        <CentralQuizGridFigure
          cols={10}
          rows={6}
          center={[5, 3]}
          polygon={[
            [1, 4],
            [4, 4],
            [4, 1],
          ]}
          rightAngles={[{ vertex: [4, 4], u: [-1, 0], w: [0, -1], color: '#4f46e5' }]}
          points={[
            { pos: [1, 4], label: 'A', color: '#4f46e5', dx: -10, dy: 14 },
            { pos: [4, 4], label: 'B', color: '#4f46e5', dx: 12, dy: 14 },
            { pos: [4, 1], label: 'C', color: '#4f46e5', dx: 12, dy: -6 },
          ]}
          maxWidth={390}
        />
      ),
    },
    {
      id: 'kp8-h-10',
      question: `Hány szimmetriatengelye és hány szimmetriaközéppontja van egy **szabályos tízszögnek**, illetve egy **szabályos kilencszögnek**?`,
      options: [
        'Tízszög: $10$ tengely, $1$ középpont; kilencszög: $9$ tengely, $1$ középpont.',
        'Tízszög: $10$ tengely, $1$ középpont; kilencszög: $9$ tengely, $0$ középpont.',
        'Tízszög: $5$ tengely, $1$ középpont; kilencszög: $9$ tengely, $0$ középpont.',
        'Tízszög: $10$ tengely, $0$ középpont; kilencszög: $9$ tengely, $0$ középpont.',
      ],
      correctAnswer: 1,
      explanation: `Minden szabályos $n$-szögnek pontosan **$n$ szimmetriatengelye** van. Középpontos szimmetriája viszont csak a **páros** oldalszámú szabályos sokszögeknek van ($1$ középpont a tízszögnek, $0$ a kilencszögnek).`,
      questionTypeBadge: 'Szabályos sokszögek szimmetriái',
    },
  ],

  cheatSheets: [
    {
      title: 'Középpontos tükrözés alapjai',
      items: [
        '$P$ képe $O$-ra az a $P\'$ pont, amelyre $O$ a $PP\'$ szakasz **felezőpontja** ($PO = OP\'$).',
        'Négyzethálón: lépj el $P$-ből $O$-ba, majd pontosan ugyanannyit ugyanabba az irányba tovább!',
        'Az egyetlen **fixpont** maga az $O$ középpont; az $O$-n átmenő egyenesek önmagukra képződnek.',
      ],
    },
    {
      title: 'Tulajdonságok és a 180 fokos forgatás',
      items: [
        'Egybevágósági transzformáció: **távolság- és szögtartó**, valamint **megtartja a körüljárási irányt**.',
        'Megegyezik az $O$ körüli **$180^\\circ$-os forgatással**.',
        'Bármely $AB$ szakasz képe **párhuzamos és egyenlő**: $A\'B\' \\parallel AB$ és $A\'B\' = AB$.',
      ],
    },
    {
      title: 'Középpontosan szimmetrikus alakzatok',
      items: [
        '**VAN középpontos szimmetriája:** kör, paralelogramma, téglalap, rombusz, négyzet, páros oldalszámú szabályos sokszögek ($2k$-szögek), illetve az **H, I, N, O, S, X, Z** betűk.',
        '**NINCS középpontos szimmetriája:** szabályos háromszög és ötszög (páratlan oldalszám!), egyenlő szárú háromszög, deltoid, egyenlő szárú trapéz.',
        'Gyors próba: képzeld el az alakzatot $180^\\circ$-kal elforgatva („fejjel lefelé”)!',
      ],
    },
    {
      title: 'A paralelogramma tulajdonságai',
      items: [
        'Szimmetriaközéppontja az átlók $O$ metszéspontja ($A \\leftrightarrow C$, $B \\leftrightarrow D$).',
        'Az átlók **felezik egymást** ($AO = OC$, $BO = OD$).',
        'Szemközti oldalak **párhuzamosak és egyenlők**; szemközti szögek **egyenlők**; szomszédos szögek összege **$180^\\circ$**.',
      ],
    },
  ],
};
