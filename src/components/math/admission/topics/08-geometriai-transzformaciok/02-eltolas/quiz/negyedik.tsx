import type { PracticeQuizSet } from '../../../../types';
import {
  CandidateTranslationsFigure,
  GridTranslationFigure,
  RightTriangleTranslationFigure,
} from '../figures';

/**
 * 8.2 Eltolás – 4. osztályos gyakorló kvíz ('8-osztaly').
 * Kizárólag négyzethálós lépések (jobbra/balra, fel/le), leolvasás két alakzatból, alakzat állandósága.
 */
export const eltolasQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'elt4-e-1',
      question: `Az alábbi négy ábra közül melyiken látható a kék háromszög helyes **eltolása** a zöld helyzetbe (elfordítás és átfordítás nélkül)?`,
      options: ['Az A ábrán', 'A B ábrán', 'A C ábrán', 'A D ábrán'],
      correctAnswer: 1,
      explanation: `Eltoláskor az alakzat mérete és állása nem változik, csak arrébb csúszik. A **B ábrán** a zöld háromszög ugyanúgy felfelé és jobbra néz, mint a kék, csak elcsúszott jobbra-le; az A-n fejjel lefelé áll, a C-n balra fordult, a D-n pedig kisebb lett.`,
      questionTypeBadge: 'Eltolás felismerése',
      figure: (
        <CandidateTranslationsFigure
          panels={[
            {
              badge: 'A',
              orig: [
                [1, 2],
                [3, 2],
                [1, 4],
              ],
              cand: [
                [3, 3],
                [5, 3],
                [3, 1],
              ],
            },
            {
              badge: 'B',
              orig: [
                [1, 2],
                [3, 2],
                [1, 4],
              ],
              cand: [
                [4, 1],
                [6, 1],
                [4, 3],
              ],
            },
            {
              badge: 'C',
              orig: [
                [1, 2],
                [3, 2],
                [1, 4],
              ],
              cand: [
                [4, 2],
                [6, 2],
                [6, 4],
              ],
            },
            {
              badge: 'D',
              orig: [
                [1, 2],
                [3, 2],
                [1, 4],
              ],
              cand: [
                [4, 2],
                [5, 2],
                [4, 3],
              ],
            },
          ]}
          ariaLabel="Négy négyzetrácsos ábra az eltolás felismeréséhez"
          maxWidth={430}
        />
      ),
    },
    {
      id: 'elt4-e-2',
      question: `Mi történik egy négyzet **méretével**, ha a négyzethálón $4$-gyel jobbra és $3$-mal fel toljuk el?`,
      options: [
        'Kétszer akkora lesz',
        'Kisebb lesz',
        'Pontosan ugyanakkora marad',
        'Elfordul a sarkára állva',
      ],
      correctAnswer: 2,
      explanation: `Az eltolás csak arrébb csúsztatja az alakzatot: az alakja, a mérete és az állása is **pontosan ugyanakkora marad**.`,
      questionTypeBadge: 'Alaptulajdonság',
    },
    {
      id: 'elt4-e-3',
      question: `Az alábbi négyzethálón a kék háromszöget eltoltuk a zöld háromszög helyére. Hány egységet lépett a háromszög **jobbra** és hányat **fel**?`,
      options: [
        '$3$-at jobbra, $2$-t fel',
        '$4$-et jobbra, $2$-t fel',
        '$4$-et jobbra, $1$-et fel',
        '$2$-t jobbra, $3$-at fel',
      ],
      correctAnswer: 1,
      explanation: `Vegyük például a bal alsó csúcsot ($A$): az $1$-es oszlopból az $5$-ösbe jutott ($5 - 1 = \\mathbf{4}$ jobbra), és az $1$-es sorból a $3$-asba emelkedett ($3 - 1 = \\mathbf{2}$ fel).`,
      questionTypeBadge: 'Lépés leolvasása',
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
          imagePolygon={{
            points: [
              [5, 3],
              [7, 3],
              [5, 5],
            ],
            tone: 'emerald',
            vertexLabels: ["A'", "B'", "C'"],
            labelOffsets: [
              [-10, 14],
              [10, 14],
              [-10, -8],
            ],
          }}
          ariaLabel="Kék ABC és zöld A'B'C' háromszög négyzethálón"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'elt4-e-4',
      question: `Egy pontot a négyzethálón eltoltunk **$5$-tel jobbra és $2$-vel fel**. Milyen lépéssel tudjuk visszavinni az eredeti helyére?`,
      options: [
        '$5$-tel balra és $2$-vel le',
        '$5$-tel jobbra és $2$-vel le',
        '$2$-vel balra és $5$-tel le',
        '$5$-tel balra és $2$-vel fel',
      ],
      correctAnswer: 0,
      explanation: `Visszafelé minden irány megfordul, a lépésszámok pedig megmaradnak: a jobbra ellentettje a **balra**, a fel ellentettje a **le**, tehát **$5$-tel balra és $2$-vel le**.`,
      questionTypeBadge: 'Visszafelé eltolás',
    },
    {
      id: 'elt4-e-5',
      question: `Ha egy $6\\text{ cm}$ hosszú szakaszt eltolunk $3$ egységgel jobbra, milyen hosszú lesz a kapott új szakasz?`,
      options: ['$3\\text{ cm}$', '$6\\text{ cm}$', '$9\\text{ cm}$', '$18\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az eltolás nem nyújtja meg és nem rövidíti le a szakaszokat, ezért az új szakasz pontosan **$6\\text{ cm}$** hosszú lesz.`,
      questionTypeBadge: 'Hosszúság megőrzése',
    },
    {
      id: 'elt4-e-6',
      question: `A füzet négyzethálóján a piros zászlócska csúcsa az $A$ pontban van. Ha a zászlócskát $2$-vel balra és $4$-gyel le toljuk el, mennyit lép a zászlócska többi pontja?`,
      options: [
        'A többi pont nem mozdul el',
        'Csak $2$-t lépnek balra, lefelé nem',
        'Minden pont pontosan $2$-t balra és $4$-et le lép',
        'A többi pont az ellenkező irányba lép',
      ],
      correctAnswer: 2,
      explanation: `Eltoláskor az alakzat **minden egyes pontja** pontosan ugyanannyit és ugyanabba az irányba lép: $2$-t balra és $4$-et le.`,
      questionTypeBadge: 'Minden pont együtt lép',
    },
    {
      id: 'elt4-e-7',
      question: `Melyik mindennapi mozgás hasonlít legjobban a síkbeli **eltoláshoz**?`,
      options: [
        'A falon függő tükörbe nézés',
        'A szélmalom lapátjainak forgása',
        'Egy fiók egyenes kihúzása elfordítás nélkül',
        'Egy papírlap félbehajtása',
      ],
      correctAnswer: 2,
      explanation: `A fiók egyenesen, elfordítás és átfordítás nélkül csúszik ki — ez az **eltolás** mintapéldája.`,
      questionTypeBadge: 'Hétköznapi példa',
    },
    {
      id: 'elt4-e-8',
      question: `Az alábbi négyzethálón a kék négyzetet eltoltuk a zöld négyzet helyére. Hány egységet lépett a négyzet **jobbra**?`,
      options: ['$2$ egységet', '$3$ egységet', '$4$ egységet', '$5$ egységet'],
      correctAnswer: 2,
      explanation: `Ne a két négyzet közti üres hézagot ($2$ kocka) számold! A kék négyzet bal alsó sarka az $1$-es vonalon van, a zöld bal alsó sarka az $5$-ös vonalon: $5 - 1 = \\mathbf{4}$ egységet lépett jobbra.`,
      questionTypeBadge: 'Csúcsok követése',
      figure: (
        <GridTranslationFigure
          cols={8}
          rows={4}
          origPolygon={{
            points: [
              [1, 1],
              [3, 1],
              [3, 3],
              [1, 3],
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
          imagePolygon={{
            points: [
              [5, 1],
              [7, 1],
              [7, 3],
              [5, 3],
            ],
            tone: 'emerald',
            vertexLabels: ["A'", "B'", "C'", "D'"],
            labelOffsets: [
              [-10, 14],
              [10, 14],
              [10, -8],
              [-10, -8],
            ],
          }}
          ariaLabel="Kék és zöld négyzet a négyzethálón"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'elt4-e-9',
      question: `Egy alakzatot a négyzethálón először $2$-vel jobbra, aztán $3$-mal fel tolunk. Hogyan jutunk **ugyanoda**, ha először függőlegesen lépünk?`,
      options: [
        'Előbb $3$-mal fel, majd $2$-vel jobbra',
        'Előbb $2$-vel fel, majd $3$-mal jobbra',
        'Előbb $3$-mal le, majd $2$-vel balra',
        'Sehogy, a sorrend megváltoztatja a helyét',
      ],
      correctAnswer: 0,
      explanation: `A vízszintes és függőleges lépések sorrendje **felcserélhető**: $2$ jobbra + $3$ fel ugyanoda visz, mint $3$ fel + $2$ jobbra.`,
      questionTypeBadge: 'Lépések sorrendje',
    },
    {
      id: 'elt4-e-10',
      question: `Egy háromszög oldalai $3\\text{ cm}$, $4\\text{ cm}$ és $5\\text{ cm}$ hosszúak. Eltoljuk $10$ egységgel balra. Mennyi lesz az új háromszög oldalainak összege (kerülete)?`,
      options: ['$10\\text{ cm}$', '$12\\text{ cm}$', '$22\\text{ cm}$', '$2\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Eltoláskor az oldalak hossza nem változik, tehát az új háromszög oldalai is $3\\text{ cm}$, $4\\text{ cm}$ és $5\\text{ cm}$. Összegük: $3 + 4 + 5 = \\mathbf{12\\text{ cm}}$.`,
      questionTypeBadge: 'Kerület eltolás után',
    },
  ],
  medium: [
    {
      id: 'elt4-m-1',
      question: `Az alábbi négyzethálón a kék $L$-alakzatot eltoltuk a zöld $L'$-alakzat helyére. Milyen eltolás történt?`,
      options: [
        '$5$-tel jobbra, $2$-vel le',
        '$4$-gyel jobbra, $1$-gyel le',
        '$5$-tel jobbra, $1$-gyel le',
        '$3$-mal jobbra, $2$-vel le',
      ],
      correctAnswer: 2,
      explanation: `Kövesd a bal alsó sarkot: az $1$-es oszlopból a $6$-os oszlopba lépett ($6 - 1 = \\mathbf{5}$ jobbra), és a $2$-es sorból az $1$-es sorba ($2 - 1 = \\mathbf{1}$ le).`,
      questionTypeBadge: 'Összetett alakzat',
      figure: (
        <GridTranslationFigure
          cols={9}
          rows={5}
          origPolygon={{
            points: [
              [1, 2],
              [3, 2],
              [3, 3],
              [2, 3],
              [2, 4],
              [1, 4],
            ],
            tone: 'indigo',
            centerLabel: 'L',
          }}
          imagePolygon={{
            points: [
              [6, 1],
              [8, 1],
              [8, 2],
              [7, 2],
              [7, 3],
              [6, 3],
            ],
            tone: 'emerald',
            centerLabel: "L'",
          }}
          ariaLabel="Kék L és zöld L' alakzat négyzethálón"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'elt4-m-2',
      question: `Egy bábu egy sakktáblán (négyzethálón) először **$4$-et lép jobbra**, majd **$3$-at lép fel**, végül **$1$-et lép balra**. Összesen milyen irányban és mennyivel került arrébb a kiindulási mezőhöz képest?`,
      options: [
        '$5$-tel jobbra és $3$-mal fel',
        '$3$-mal jobbra és $3$-mal fel',
        '$3$-mal balra és $3$-mal fel',
        '$4$-gyel jobbra és $2$-vel fel',
      ],
      correctAnswer: 1,
      explanation: `Vízszintesen $4$ jobbra és $1$ balra együtt $4 - 1 = \\mathbf{3}$ jobbra; függőlegesen csak $3$-at lépett fel. Összesen tehát **$3$-mal jobbra és $3$-mal fel**.`,
      questionTypeBadge: 'Több lépés összevonása',
    },
    {
      id: 'elt4-m-3',
      question: `Az alábbi négyzethálón a kék $A$ pontot eltoltuk úgy, hogy a zöld $A'$ pontba érkezzen. Ha a kék téglalap többi csúcsát is pontosan ugyanazzal az eltolással mozdítjuk el, melyik oszlopba kerül a $B$ csúcs képe ($B'$)?`,
      options: [
        'A $6$-os oszlopba',
        'A $7$-es oszlopba',
        'A $8$-as oszlopba',
        'Az $5$-ös oszlopba',
      ],
      correctAnswer: 2,
      explanation: `Az $A$ pont az $1$-es oszlopból az $5$-ösbe került, vagyis az eltolás **$4$ egység jobbra** (és $2$ fel). A $B$ pont a $4$-es oszlopon van, így $4 + 4 = \\mathbf{8}$-as oszlopba kerül $B'$.`,
      questionTypeBadge: 'Csúcs helyének számolása',
      figure: (
        <GridTranslationFigure
          cols={9}
          rows={5}
          origPolygon={{
            points: [
              [1, 1],
              [4, 1],
              [4, 2],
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
          dots={[{ x: 5, y: 3, label: "A'", dx: -10, dy: 14, tone: 'emerald' }]}
          stepArrows={[
            {
              from: [1, 1],
              dx: 4,
              dy: 2,
              direct: true,
              dashed: true,
              tone: 'rose',
            },
          ]}
          ariaLabel="Kék téglalap és az eltolt A' pont négyzethálón"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'elt4-m-4',
      question: `Az alábbi ábrán két azonos méretű, derékszögű kék és zöld háromszöget látunk. Ha az $A$ csúcsnál derékszög van, mekkora a jelölt szög a zöld $A'$ csúcsnál?`,
      options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$ (derékszög)', '$180^\\circ$'],
      correctAnswer: 2,
      explanation: `Az eltolás megtartja a szögek nagyságát, ezért az $A$ csúcsnál lévő derékszög képe az $A'$ csúcsnál is pontosan **derékszög ($90^\\circ$)**!`,
      questionTypeBadge: 'Derékszög megőrzése',
      figure: (
        <RightTriangleTranslationFigure
          dx={5}
          dy={1}
          showImageRightAngle={false}
          questionAngle="?"
          hideImageSideLabels
          title="Mekkora szög van az A' csúcsnál?"
          footer="Az eredeti háromszög A csúcsánál derékszög van."
          maxWidth={410}
        />
      ),
    },
    {
      id: 'elt4-m-5',
      question: `Panni lerajzolt egy kis házikót a négyzethálón, majd eltolta $3$-mal balra és $5$-tel fel, végül onnan még $6$-tal jobbra és $2$-vel le. Melyik **egyetlen** eltolással kapta volna meg ugyanezt a végső képet?`,
      options: [
        '$3$-mal jobbra és $3$-mal fel',
        '$9$-cel jobbra és $7$-tel fel',
        '$3$-mal balra és $3$-mal fel',
        '$3$-mal jobbra és $7$-tel fel',
      ],
      correctAnswer: 0,
      explanation: `Vízszintesen: $3$ balra, majd $6$ jobbra $= 6 - 3 = \\mathbf{3\\text{ jobbra}}$. Függőlegesen: $5$ fel, majd $2$ le $= 5 - 2 = \\mathbf{3\\text{ fel}}$.`,
      questionTypeBadge: 'Kettős eltolás',
    },
    {
      id: 'elt4-m-6',
      question: `A négyzethálón egy téglalap bal alsó csúcsa és jobb felső csúcsa közötti út: $4$ lépés jobbra és $2$ lépés fel. A téglalapot eltoljuk $5$-tel jobbra és $3$-mal fel. Hogyan jutunk az új téglalap bal alsó csúcsától az új jobb felső csúcsáig?`,
      options: [
        '$9$ jobbra és $5$ fel',
        '$4$ jobbra és $2$ fel',
        '$5$ jobbra és $3$ fel',
        '$1$ jobbra és $1$ fel',
      ],
      correctAnswer: 1,
      explanation: `A téglalap méretei és állása eltoláskor **nem változnak**! Ezért a saját bal alsó sarkától a jobb felső sarkáig továbbra is **$4$ jobbra és $2$ fel** az út.`,
      questionTypeBadge: 'Alakzat mérete',
    },
    {
      id: 'elt4-m-7',
      question: `Melyik négyzetrácsos rajzpár mutat **tükrözést vagy elforgatást**, és biztosan **NEM** eltolást?`,
      options: [
        'Két azonos méretű nyíl, mindkettő felfelé mutat',
        'Két azonos méretű négyzet, az egyik 2 kockával feljebb van',
        'Egy jobbra néző zászló és egy balra néző zászló',
        'Két egyforma állású kék és zöld házikó egymás mellett',
      ],
      correctAnswer: 2,
      explanation: `Eltoláskor az alakzat nem fordul el és nem fordul át: ha az eredeti zászló jobbra néz, az eltolt zászlónak is jobbra kell néznie! A balra néző zászló átfordítás (tükrözés) vagy elforgatás eredménye.`,
      questionTypeBadge: 'Eltolás vagy más?',
    },
    {
      id: 'elt4-m-8',
      question: `Egy $3$ egység széles és $2$ egység magas téglalapot eltolunk a négyzethálón **$5$ egységgel jobbra** (függőlegesen $0$-t). Hány üres rácsegység marad a két téglalap között?`,
      options: ['$2$ egység', '$3$ egység', '$5$ egység', '$8$ egység'],
      correctAnswer: 0,
      explanation: `Minden csúcs $5$ egységgel került jobbra, amiből $3$ egységet maga a téglalap szélessége foglal el. Így a két téglalap jobb és bal oldala között $5 - 3 = \\mathbf{2}$ egység marad.`,
      questionTypeBadge: 'Hézag számolása',
    },
    {
      id: 'elt4-m-9',
      question: `Az alábbi ábrán a kék háromszöget először eltoltuk a lila $T_1$ háromszögbe, majd onnan a zöld $T_2$ háromszögbe. Mennyit lépett összesen az első ($T$) háromszögtől a végső ($T_2$) háromszögig?`,
      options: [
        '$5$-tel jobbra, $2$-vel fel',
        '$6$-tal jobbra, $1$-gyel fel',
        '$6$-tal jobbra, $2$-vel fel',
        '$4$-gyel jobbra, $3$-mal fel',
      ],
      correctAnswer: 1,
      explanation: `Hasonlítsuk össze az eredeti kék háromszög ($T$) bal alsó csúcsát ($1$-es oszlop, $1$-es sor) a végső zöld $T_2$ háromszög bal alsó csúcsával ($7$-es oszlop, $2$-es sor): $7 - 1 = \\mathbf{6}$ jobbra és $2 - 1 = \\mathbf{1}$ fel.`,
      questionTypeBadge: 'Lánceltolás leolvasása',
      figure: (
        <GridTranslationFigure
          cols={10}
          rows={5}
          origPolygon={{
            points: [
              [1, 1],
              [3, 1],
              [2, 3],
            ],
            tone: 'indigo',
            centerLabel: 'T',
          }}
          imagePolygon={{
            points: [
              [7, 2],
              [9, 2],
              [8, 4],
            ],
            tone: 'emerald',
            centerLabel: 'T2',
          }}
          extraPolygons={[
            {
              points: [
                [4, 3],
                [6, 3],
                [5, 5],
              ],
              tone: 'purple',
              dashed: true,
              centerLabel: 'T1',
            },
          ]}
          ariaLabel="Három háromszög lánceltolása négyzethálón"
          maxWidth={410}
        />
      ),
    },
    {
      id: 'elt4-m-10',
      question: `Bence eltolta a négyzethálón a katicát ábrázoló figurát: előbb $4$-gyel balra, aztán valamennyit jobbra, és így pontosan $1$-gyel jobbra került az eredeti helyéhez képest. Mennyit tolt el a második lépésben jobbra?`,
      options: ['$3$-mal', '$4$-gyel', '$5$-tel', '$1$-gyel'],
      correctAnswer: 2,
      explanation: `Előbb $4$-et lépett balra. Ahhoz, hogy visszajusson a kiindulási pontra, $4$-et kell jobbra lépnie, és még $1$-et tovább jobbra: $4 + 1 = \\mathbf{5}$-tel lépett jobbra.`,
      questionTypeBadge: 'Hiányzó lépés',
    },
  ],
  hard: [
    {
      id: 'elt4-h-1',
      question: `Egy $4$ egység széles négyzetet a négyzethálón eltolunk **$2$ egységgel jobbra** (felfelé és lefelé nem mozdítjuk). A két négyzet fedi egymást egy közös téglalapban. Hány egység széles ez a közös átfedő rész?`,
      options: ['$1$ egység', '$2$ egység', '$4$ egység', '$6$ egység'],
      correctAnswer: 1,
      explanation: `A négyzet $4$ egység széles, és csak $2$ egységgel toltuk jobbra, így az eredeti négyzet bal oldala és az eltolt négyzet bal oldala között $2$ egység van. Az átfedés szélessége $4 - 2 = \\mathbf{2}$ egység.`,
      questionTypeBadge: 'Átfedés',
    },
    {
      id: 'elt4-h-2',
      question: `A négyzethálón egy pontból kiindulva három egymás utáni eltolást végzünk:
1) $3$ jobbra, $2$ fel;
2) $5$ balra, $1$ fel;
3) $4$ jobbra, $3$ le.
Hol áll a pont a végén a kiindulási helyéhez képest?`,
      options: [
        '$2$ jobbra, $0$ fel/le (ugyanabban a sorban)',
        '$2$ balra, $1$ fel',
        '$4$ jobbra, $2$ le',
        'Pontosan a kiindulási helyen',
      ],
      correctAnswer: 0,
      explanation: `Vízszintesen: $3$ jobbra $+\\, 5$ balra $+\\, 4$ jobbra $= 3 - 5 + 4 = \\mathbf{2\\text{ jobbra}}$. Függőlegesen: $2$ fel $+\\, 1$ fel $+\\, 3$ le $= 2 + 1 - 3 = \\mathbf{0}$ (ugyanabban a sorban marad).`,
      questionTypeBadge: 'Három lépés összege',
    },
    {
      id: 'elt4-h-3',
      question: `Egy alakzatot az **$E_1$** eltolás **$3$-mal jobbra és $4$-gyel le**, majd az **$E_2$** eltolás visszavisz pontosan az eredeti helyére. Melyik eltolás felel meg az $E_2$-nek?`,
      options: [
        '$4$-gyel balra és $3$-mal fel',
        '$3$-mal balra és $4$-gyel fel',
        '$3$-mal jobbra és $4$-gyel fel',
        '$3$-mal balra és $4$-gyel le',
      ],
      correctAnswer: 1,
      explanation: `A visszafelé vezető eltolásban a lépések nagysága nem cserélődik fel, csak az irányuk fordul meg: a $3$ jobbra ellentettje **$3$ balra**, a $4$ le ellentettje **$4$ fel**.`,
      questionTypeBadge: 'Visszaállító eltolás',
    },
    {
      id: 'elt4-h-4',
      question: `Az alábbi négy ábra közül melyiken **NEM** eltolással keletkezett a zöld alakzat a kék alakzatból?`,
      options: ['Az A ábrán', 'A B ábrán', 'A C ábrán', 'A D ábrán'],
      correctAnswer: 2,
      explanation: `Az A, B és D ábrán a zöld alakzat pontosan ugyanúgy áll, mint a kék, csak elcsúszott. A **C ábrán** azonban a zöld zászló a másik irányba mutat (tükrözve vagy elforgatva lett), tehát ott **nem** eltolás történt!`,
      questionTypeBadge: 'Kakukktojás keresése',
      figure: (
        <CandidateTranslationsFigure
          panels={[
            {
              badge: 'A',
              orig: [
                [1, 1],
                [2, 1],
                [2, 3],
                [1, 2],
              ],
              cand: [
                [4, 1],
                [5, 1],
                [5, 3],
                [4, 2],
              ],
            },
            {
              badge: 'B',
              orig: [
                [1, 1],
                [2, 1],
                [2, 2],
                [1, 3],
              ],
              cand: [
                [3, 2],
                [4, 2],
                [4, 3],
                [3, 4],
              ],
            },
            {
              badge: 'C',
              orig: [
                [1, 1],
                [2, 1],
                [2, 3],
                [1, 2],
              ],
              cand: [
                [4, 1],
                [5, 1],
                [5, 2],
                [4, 3],
              ],
            },
            {
              badge: 'D',
              orig: [
                [1, 2],
                [3, 2],
                [2, 3],
              ],
              cand: [
                [3, 1],
                [5, 1],
                [4, 2],
              ],
            },
          ]}
          ariaLabel="Négy ábra közül az egyik nem eltolás"
          maxWidth={430}
        />
      ),
    },
    {
      id: 'elt4-h-5',
      question: `Zoli egy $10\\times 10$-es négyzethálón eltolt egy $3$ egység széles és $2$ egység magas téglalapot úgy, hogy a **végső** téglalap bal alsó csúcsa a $7$-es oszlop, $6$-os sor metszéspontjába került. Ha az eltolás **$4$ jobbra és $3$ fel** volt, melyik oszlop és sor metszéspontjában volt az **eredeti** téglalap bal alsó csúcsa?`,
      options: [
        '$3$-as oszlop, $3$-as sor',
        '$11$-es oszlop, $9$-es sor',
        '$4$-es oszlop, $3$-as sor',
        '$3$-as oszlop, $4$-es sor',
      ],
      correctAnswer: 0,
      explanation: `Az eredeti helyet visszafelé számoljuk ki a végsőből: $7 - 4 = \\mathbf{3}$-as oszlop, és $6 - 3 = \\mathbf{3}$-as sor.`,
      questionTypeBadge: 'Kiinduló pont keresése',
    },
    {
      id: 'elt4-h-6',
      question: `Egy egyenes úton egymás után egyforma kerítésoszlopok állnak, szomszédos oszlopok között mindig $2\\text{ m}$ a távolság. Ha az $1$-es oszlopból a $4$-es oszlopba **eltolással** visszük át egy tábla képét, összesen hány métert mozdul el a tábla?`,
      options: ['$4\\text{ m}$', '$6\\text{ m}$', '$8\\text{ m}$', '$2\\text{ m}$'],
      correctAnswer: 1,
      explanation: `Az $1$-es és a $4$-es oszlop között $4 - 1 = 3$ köz van. Mindegyik köz $2\\text{ m}$, így az eltolás távolsága $3 \\cdot 2 = \\mathbf{6\\text{ m}}$.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'elt4-h-7',
      question: `Két pont közötti eltolás során az $A$ pont $3$-mal jobbra és $4$-gyel fel mozdult. Ha a $B$ pont ugyanettől az eltolástól az $5$-ös oszlop, $6$-os sor helyre került, hol volt a $B$ pont eltolás előtt?`,
      options: [
        '$2$-es oszlop, $2$-es sor',
        '$8$-as oszlop, $10$-es sor',
        '$1$-es oszlop, $2$-es sor',
        '$2$-es oszlop, $3$-as sor',
      ],
      correctAnswer: 0,
      explanation: `Mivel az eltolás $3$ jobbra és $4$ fel, visszafelé $3$-at balra ($5 - 3 = \\mathbf{2}$-es oszlop) és $4$-et le ($6 - 4 = \\mathbf{2}$-es sor) kell lépni.`,
      questionTypeBadge: 'Eredeti csúcs keresése',
    },
    {
      id: 'elt4-h-8',
      question: `Egy négyzet egyik oldala $5\\text{ cm}$ hosszú. Eltoljuk a négyzetet $8\\text{ cm}$-rel jobbra, majd $8\\text{ cm}$-rel balra. Hol van a négyzet a két lépés után, és mekkora a területe?`,
      options: [
        '$16\\text{ cm}$-rel jobbra, területe $25\\text{ cm}^2$',
        'Visszakerült az eredeti helyére, területe $25\\text{ cm}^2$',
        'Visszakerült az eredeti helyére, területe $20\\text{ cm}^2$',
        '$8\\text{ cm}$-rel jobbra, területe $25\\text{ cm}^2$',
      ],
      correctAnswer: 1,
      explanation: `A $8\\text{ cm}$ jobbra és $8\\text{ cm}$ balra pontosan kioltja egymást, így a négyzet **visszakerül az eredeti helyére**. A területe változatlanul $5 \\cdot 5 = \\mathbf{25\\text{ cm}^2}$.`,
      questionTypeBadge: 'Önkiejtő eltolás',
    },
    {
      id: 'elt4-h-9',
      question: `Egy lépcsőzetes sormintában ugyanazt a mintaelemet toljuk el újra és újra jobbra úgy, hogy a mintaelem szélessége $3$ kocka, és az egyes darabok között pontosan $1$ kocka üres hely marad. Hány egységet kell tolni minden újabb darabot az előzőhöz képest?`,
      options: ['$1$ egységet', '$2$ egységet', '$3$ egységet', '$4$ egységet'],
      correctAnswer: 3,
      explanation: `Az újabb mintaelem bal szélének túl kell jutnia az előző elem $3$ kockás szélességén ÉS az $1$ kockás üres helyen is: $3 + 1 = \\mathbf{4}$ egység jobbra!`,
      questionTypeBadge: 'Sorminta eltolással',
    },
    {
      id: 'elt4-h-10',
      question: `Melyik állítás **HAMIS** a négyzethálós eltolásra?`,
      options: [
        'Az eltolt alakzat ugyanolyan alakú és méretű marad.',
        'A két egymás utáni eltolás sorrendje felcserélhető.',
        'Ha $4$-et jobbra és $2$-t le tolunk, egyetlen pont sem marad a régi helyén.',
        'Eltoláskor az alakzat néha elfordul $90^\\circ$-kal.',
      ],
      correctAnswer: 3,
      explanation: `Eltoláskor az alakzat **soha nem fordul el**, mindig ugyanabban az állásban marad!`,
      questionTypeBadge: 'Igaz–hamis',
    },
  ],
  cheatSheets: [
    {
      title: 'Eltolás a négyzethálón',
      items: [
        'Az eltolás az alakzat **minden pontját ugyanannyit csúsztatja** jobbra/balra és fel/le.',
        'Az alakzat **nem fordul el**, **nem tükröződik**, **mérete és alakja ugyanaz marad**.',
        'A vízszintes és függőleges lépések sorrendje **felcserélhető** ($3$ jobbra + $2$ fel = $2$ fel + $3$ jobbra).',
      ],
    },
    {
      title: 'Leolvasás két alakzatból',
      items: [
        'Mindig **összetartozó csúcsokat** köss össze (pl. bal alsó saroktól a bal alsó sarokig)!',
        'Vigyázz: **ne a két alakzat közti üres hézagot** számold, hanem egy pont teljes elmozdulását!',
      ],
    },
    {
      title: 'Visszafelé és több lépésben',
      items: [
        'Visszafelé minden irány megfordul: **jobbra $\\leftrightarrow$ balra**, **fel $\\leftrightarrow$ le**.',
        'Több egymás utáni eltolásnál a azonos irányú lépések **összeadódnak**, az ellentétesek **kivonódnak**.',
      ],
    },
  ],
};
