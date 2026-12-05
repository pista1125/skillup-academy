import type { PracticeQuizSet } from '../../../../types';
import {
  TriangleByAnglesFigure,
  TriangleCountingFigure,
  TriangleQuizDiagramFigure,
} from '../figures';

/**
 * 7.3 Háromszögek – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * Kizárólag felismerés, csoportosítás (derékszögű, egyenlő oldalú, egyenlő szárú) és háromszögek számolása ábrán.
 */
export const haromszogekQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'har4-e-1',
      question: `Hány csúcsa és hány oldala van minden háromszögnek?`,
      options: ['$3$ csúcsa és $3$ oldala', '$3$ csúcsa és $4$ oldala', '$4$ csúcsa és $3$ oldala', '$2$ csúcsa és $3$ oldala'],
      correctAnswer: 0,
      explanation: `A háromszög neve is mutatja: $3$ egyenes szakasz (oldal) határolja, amelyek $3$ csúcsban találkoznak.`,
      questionTypeBadge: 'Alapfogalmak',
    },
    {
      id: 'har4-e-2',
      question: `Melyik háromszögnek van mind a $3$ oldala egyforma hosszú?`,
      options: ['Általános háromszög', 'Egyenlő oldalú háromszög', 'Derékszögű háromszög', 'Tompaszögű háromszög'],
      correctAnswer: 1,
      explanation: `Az **egyenlő oldalú háromszög** mindhárom oldala pontosan ugyanakkora hosszúságú.`,
      questionTypeBadge: 'Oldalak szerint',
    },
    {
      id: 'har4-e-3',
      question: `Egy háromszög oldalai $5\\text{ cm}$, $5\\text{ cm}$ és $8\\text{ cm}$ hosszúak. Milyen háromszög ez?`,
      options: ['Egyenlő oldalú háromszög', 'Egyenlő szárú háromszög', 'Általános háromszög', 'Derékszögű háromszög'],
      correctAnswer: 1,
      explanation: `Két oldala egyforma hosszú ($5\\text{ cm}$ és $5\\text{ cm}$), a harmadik különböző, ezért **egyenlő szárú háromszög**.`,
      questionTypeBadge: 'Oldalak szerint',
    },
    {
      id: 'har4-e-4',
      question: `Mit jelöl az ábrán a sarokban látható negyedkörív és a benne lévő pont?`,
      options: ['Tompaszöget', 'Hegyesszöget', 'Derékszöget', 'Egyenlő oldalakat'],
      correctAnswer: 2,
      explanation: `A negyedkörív benne egy ponttal a **derékszög** magyar matematikai jelölése.`,
      questionTypeBadge: 'Derékszög jelölése',
      figure: (
        <TriangleQuizDiagramFigure
          kind="right"
          showRightAngle={true}
          ariaText="Háromszög egyik sarkában negyedkörívvel és ponttal jelölt szög"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'har4-e-5',
      question: `Hány háromszög látható az ábrán?`,
      options: ['$2$', '$3$', '$4$', '$5$'],
      correctAnswer: 1,
      explanation: `Van $2$ kis háromszög (bal és jobb oldali), és a kettő együtt kiadja az $1$ nagy háromszöget: $2 + 1 = \\mathbf{3}$.`,
      questionTypeBadge: 'Háromszögek számlálása',
      figure: (
        <TriangleCountingFigure
          variant="fan-2"
          title="Számold meg az összes háromszöget!"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'har4-e-6',
      question: `Milyen alakúak a közlekedési *„Elsőbbségadás kötelező”* és *„Veszélyes útkanyarulat”* KRESZ-táblák, ha mindhárom oldaluk egyforma hosszú?`,
      options: ['Általános háromszög', 'Derékszögű háromszög', 'Egyenlő oldalú háromszög', 'Tompaszögű háromszög'],
      correctAnswer: 2,
      explanation: `Mindhárom oldaluk egyenlő hosszú, ezért **egyenlő oldalú háromszögek**.`,
      questionTypeBadge: 'Mindennapi geometria',
    },
    {
      id: 'har4-e-7',
      question: `Hány derékszög lehet **legfeljebb** egy háromszögben?`,
      options: ['$0$', '$1$', '$2$', '$3$'],
      correctAnswer: 1,
      explanation: `Egy háromszögben legfeljebb **egy** derékszög lehet (ha kettő lenne, a két szár párhuzamos maradna, és nem záródna be háromszöggé).`,
      questionTypeBadge: 'Szögek szerint',
    },
    {
      id: 'har4-e-8',
      question: `Egy háromszög minden szöge kisebb a derékszögnél. Hogy hívjuk ezt a háromszöget?`,
      options: ['Derékszögű háromszög', 'Tompaszögű háromszög', 'Hegyesszögű háromszög', 'Egyenlő oldalú háromszög'],
      correctAnswer: 2,
      explanation: `Ha mindhárom szög kisebb a derékszögnél (vagyis mindhárom hegyesszög), akkor **hegyesszögű háromszögről** beszélünk.`,
      questionTypeBadge: 'Szögek szerint',
    },
    {
      id: 'har4-e-9',
      question: `Ha egy téglalapot egyetlen átlójával (saroktól szemközti sarokig húzott vonallal) kettévágunk, milyen síkidomokat kapunk?`,
      options: [
        'Két egyenlő oldalú háromszöget',
        'Két derékszögű háromszöget',
        'Két tompaszögű háromszöget',
        'Egy háromszöget és egy négyszöget',
      ],
      correctAnswer: 1,
      explanation: `A téglalap két sarkában megmarad a derékszög, ezért az átló **két egyforma derékszögű háromszögre** vágja.`,
      questionTypeBadge: 'Alakzatok felbontása',
    },
    {
      id: 'har4-e-10',
      question: `Melyik háromszög van az ábra közepén?`,
      options: ['Hegyesszögű háromszög', 'Derékszögű háromszög', 'Tompaszögű háromszög', 'Egyik sem háromszög'],
      correctAnswer: 1,
      explanation: `A középső háromszögben jól látható a derékszög (negyedkörív és pont), tehát az a **derékszögű háromszög**.`,
      questionTypeBadge: 'Ábraolvasás',
      figure: <TriangleByAnglesFigure hideLabels={true} ariaText="Három különböző háromszög egymás mellett" maxWidth={440} />,
    },
  ],
  medium: [
    {
      id: 'har4-m-1',
      question: `Hány háromszög látható ezen a két vonallal felosztott ábrán?`,
      options: ['$3$', '$4$', '$5$', '$6$'],
      correctAnswer: 3,
      explanation: `$1$ részből álló: $3$ db. $2$ részből álló: $2$ db. $3$ részből álló (a nagy): $1$ db. Összesen $3 + 2 + 1 = \\mathbf{6}$.`,
      questionTypeBadge: 'Háromszögek számlálása',
      figure: (
        <TriangleCountingFigure
          variant="fan-3"
          title="Hány háromszög van az ábrán?"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'har4-m-2',
      question: `Az ábrán egy nagy háromszögben berajzoltunk egy fejjel lefelé álló kis háromszöget. Hány háromszög látható az ábrán összesen?`,
      options: ['$4$', '$5$', '$6$', '$7$'],
      correctAnswer: 1,
      explanation: `Van $4$ kis háromszög ($3$ a sarkokban, $1$ középen) és $1$ nagy külső háromszög: $4 + 1 = \\mathbf{5}$. (Két kis részből összeillesztve csak négyszög keletkezik.)`,
      questionTypeBadge: 'Háromszögek számlálása',
      figure: (
        <TriangleCountingFigure
          variant="mid-triangle"
          title="Számold meg a kicsiket és a nagyot is!"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'har4-m-3',
      question: `Egy pálcikakészletben $4\\text{ cm}$, $4\\text{ cm}$, $4\\text{ cm}$ és $7\\text{ cm}$ hosszú pálcikák vannak. Milyen háromszöget **NEM** tudsz kirakni közülük három pálcika választásával?`,
      options: [
        'Egyenlő oldalú háromszöget ($4, 4, 4$)',
        'Egyenlő szárú háromszöget ($4, 4, 7$)',
        'Általános háromszöget (három különböző oldalút)',
        'Mindhárom fajtát ki lehet rakni',
      ],
      correctAnswer: 2,
      explanation: `Csak kétféle hosszúságú pálcikánk van ($4\\text{ cm}$ és $7\\text{ cm}$), így lehetetlen három különböző hosszúságú pálcikát kiválasztani.`,
      questionTypeBadge: 'Logikai válogatás',
    },
    {
      id: 'har4-m-4',
      question: `Hány háromszög látható az ábrán, ha a két átlót berajzoltuk a téglalapba?`,
      options: ['$4$', '$6$', '$8$', '$10$'],
      correctAnswer: 2,
      explanation: `Van $4$ kis háromszög középen találkozva, és egy-egy átló két nagyobb derékszögű háromszögre vágja a téglalapot ($2 + 2 = 4$). Összesen $4 + 4 = \\mathbf{8}$ háromszög.`,
      questionTypeBadge: 'Háromszögek számlálása',
      figure: (
        <TriangleCountingFigure
          variant="rect-diagonals"
          title="Téglalap két átlójával"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'har4-m-5',
      question: `Az ábrán egy háromszöget egy függőleges és egy vízszintes vonallal osztottunk fel. Hány háromszög látható az ábrán?`,
      options: ['$4$', '$5$', '$6$', '$8$'],
      correctAnswer: 2,
      explanation: `A vízszintes vonal felett $3$ háromszög van ($2$ kicsi + $1$ összetett). Teljes magasságban szintén $3$ háromszög van ($2$ magasabb + $1$ legnagy). Az alsó két darab négyszög! Összesen $3 + 3 = \\mathbf{6}$ háromszög.`,
      questionTypeBadge: 'Háromszögek számlálása',
      figure: (
        <TriangleCountingFigure
          variant="two-tier"
          title="Kétszintes felosztott háromszög"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'har4-m-6',
      question: `Milyen fajta háromszög látható az alábbi ábrán az oldalai hossza alapján?`,
      options: ['Általános háromszög', 'Egyenlő szárú háromszög', 'Egyenlő oldalú háromszög', 'Nem lehet eldönteni'],
      correctAnswer: 1,
      explanation: `A két ferde oldalon egyforma kis vonás jelzi, hogy ugyanakkora hosszúak, a harmadik oldal viszont nem kapott vonást — ez egy **egyenlő szárú háromszög**.`,
      questionTypeBadge: 'Oldaljelölések',
      figure: (
        <TriangleQuizDiagramFigure
          kind="isosceles"
          ariaText="Háromszög két oldalán egyforma vonással"
          maxWidth={290}
        />
      ),
    },
    {
      id: 'har4-m-7',
      question: `Egy **egyenlő oldalú** háromszög két oldalának hossza együtt $14\\text{ cm}$. Hány centiméter hosszú a harmadik oldala?`,
      options: ['$7\\text{ cm}$', '$14\\text{ cm}$', '$21\\text{ cm}$', '$4\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `Az egyenlő oldalú háromszög minden oldala egyforma. Ha kettő együtt $14\\text{ cm}$, akkor egy oldal $14 : 2 = \\mathbf{7\\text{ cm}}$, tehát a harmadik is $7\\text{ cm}$.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'har4-m-8',
      question: `Melyik állítás **HAMIS** minden háromszögre?`,
      options: [
        'Minden háromszögnek $3$ csúcsa van',
        'Egy háromszögben lehet egy tompaszög',
        'Egy háromszögben lehet két derékszög is',
        'Minden háromszögben van legalább két hegyesszög',
      ],
      correctAnswer: 2,
      explanation: `Egy háromszögben **soha** nem lehet két derékszög, mert két merőleges szár párhuzamos lenne egymással, és nem találkoznának a harmadik csúcsban!`,
      questionTypeBadge: 'Igaz vagy hamis',
    },
    {
      id: 'har4-m-9',
      question: `Egy téglalap alakú papírlapba behúzzuk mindkét átlóját (a két átló nem merőleges egymásra). Hány **derékszögű** háromszög látható az ábrán?`,
      options: ['$2$', '$4$', '$6$', '$8$'],
      correctAnswer: 1,
      explanation: `A $4$ középső kis háromszögben nincs derékszög. Csak a $4$ nagy háromszög tartalmazza a téglalap egy-egy sarkát (derékszögét), így **$4$** derékszögű háromszög van.`,
      questionTypeBadge: 'Tulajdonságok',
      figure: (
        <TriangleCountingFigure
          variant="rect-diagonals"
          title="Téglalap két átlójával"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'har4-m-10',
      question: `Hány háromszög látható azon a rajzon, ahol egy nagy háromszög felső csúcsából $3$ egyenes szakasz indul ki az aljára?`,
      options: ['$4$', '$7$', '$9$', '$10$'],
      correctAnswer: 3,
      explanation: `$1$ részből álló: $4$ db. $2$ részből álló: $3$ db. $3$ részből álló: $2$ db. $4$ részből álló: $1$ db. Összesen $4 + 3 + 2 + 1 = \\mathbf{10}$.`,
      questionTypeBadge: 'Háromszögek számlálása',
      figure: (
        <TriangleCountingFigure
          variant="fan-4"
          title="Három belső szakasszal felosztott háromszög"
          maxWidth={310}
        />
      ),
    },
  ],
  hard: [
    {
      id: 'har4-h-1',
      question: `Hány háromszög látható ezen a kétszintes ábrán?`,
      options: ['$6$', '$9$', '$12$', '$15$'],
      correctAnswer: 2,
      explanation: `A felső szinten $3 + 2 + 1 = 6$ háromszög van. A teljes magasságban (egészen az aljáig) szintén $3 + 2 + 1 = 6$ háromszög van. Az alsó szint részei négyszögek. Összesen $6 + 6 = \\mathbf{12}$.`,
      questionTypeBadge: 'Összetett számlálás',
      figure: (
        <TriangleCountingFigure
          variant="two-tier-3"
          title="Hány háromszög van összesen?"
          maxWidth={310}
        />
      ),
    },
    {
      id: 'har4-h-2',
      question: `Egy nagy háromszögbe az alsó két csúcsából egy-egy egyenes szakaszt húztunk a szemközti oldalra (lásd az ábrát). Összesen hány háromszög keletkezett?`,
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 3,
      explanation: `Számoljuk gondosan: $3$ kis háromszög alul és két oldalt (a felső rész $4$-szög!); $4$ két részből álló háromszög (két nagy alsó és két nagy oldalsó); és $1$ az egész külső háromszög. Összesen $3 + 4 + 1 = \\mathbf{8}$ háromszög!`,
      questionTypeBadge: 'Összetett számlálás',
      figure: (
        <TriangleCountingFigure
          variant="double-split"
          title="Két metsző belső szakasszal tagolt háromszög"
          maxWidth={310}
        />
      ),
    },
    {
      id: 'har4-h-3',
      question: `Egy **egyenlő szárú** háromszög egyik szára $9\\text{ cm}$, az alapja pedig $5\\text{ cm}$. Mennyi a három oldal hosszának összege?`,
      options: ['$14\\text{ cm}$', '$19\\text{ cm}$', '$23\\text{ cm}$', '$27\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az egyenlő szárú háromszög két szára egyforma hosszú ($9\\text{ cm}$ és $9\\text{ cm}$), az alapja $5\\text{ cm}$. Összegük: $9 + 9 + 5 = \\mathbf{23\\text{ cm}}$.`,
      questionTypeBadge: 'Oldalhosszak',
    },
    {
      id: 'har4-h-4',
      question: `Egy négyzetet a két átlójával $4$ kis háromszögre vágunk (mivel négyzet, az átlók középen derékszögben metszik egymást). Hány **derékszögű háromszög** van az így kapott alakzatban összesen?`,
      options: ['$4$', '$6$', '$8$', '$12$'],
      correctAnswer: 2,
      explanation: `A négyzet esetében mind a $4$ kis középső háromszög derékszögű (a középpontnál derékszög van), és a $4$ nagyobb háromszög is derékszögű (a négyzet sarkainál). Összesen $4 + 4 = \\mathbf{8}$ derékszögű háromszög!`,
      questionTypeBadge: 'Négyzet és háromszög',
    },
    {
      id: 'har4-h-5',
      question: `Egy egyenlő szárú háromszög három oldalának hossza összesen $20\\text{ cm}$, és az alapja $4\\text{ cm}$. Hány centiméter hosszú az egyik szára?`,
      options: ['$6\\text{ cm}$', '$8\\text{ cm}$', '$12\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Vonjuk ki a $20\\text{ cm}$-ből a $4\\text{ cm}$-es alapot: a két egyenlő szár együtt $20 - 4 = 16\\text{ cm}$. Egy szár hossza: $16 : 2 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Visszafelé számolás',
    },
    {
      id: 'har4-h-6',
      question: `Az alábbi négy állítás közül melyik **IGAZ** minden **egyenlő oldalú** háromszögre?`,
      options: [
        'Van benne egy derékszög',
        'Egyben egyenlő szárú és hegyesszögű háromszög is',
        'Két oldala hosszabb a harmadiknál',
        'Van benne egy tompaszög',
      ],
      correctAnswer: 1,
      explanation: `Az egyenlő oldalú háromszögnek legalább két oldala is egyenlő (sőt mind a $3$), így egyenlő szárú is, és minden szöge kisebb a derékszögnél (hegyesszögű).`,
      questionTypeBadge: 'Halmazkapcsolat',
    },
    {
      id: 'har4-h-7',
      question: `Bence pálcikákból három különböző háromszöget rakott ki, amelyek nem érnek össze: egy egyenlő oldalút, egy derékszögűt és egy tompaszögűt. Legfeljebb hány derékszög van Bence három háromszögében **összesen**?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 0,
      explanation: `Az egyenlő oldalú háromszög minden szöge hegyesszög ($0$ derékszög). A tompaszögűben van $1$ tompaszög és $2$ hegyesszög ($0$ derékszög). Csak a derékszögűben van $1$ derékszög — összesen tehát **$1$**!`,
      questionTypeBadge: 'Szögek összevetése',
    },
    {
      id: 'har4-h-8',
      question: `Hány darab kis háromszöglap kell ahhoz, hogy egy kétszer akkora oldalú nagy háromszöget rakjunk ki belőlük pontosan az ábrán látható elrendezésben?`,
      options: ['$2$', '$3$', '$4$', '$6$'],
      correctAnswer: 2,
      explanation: `Ahogy az ábra is mutatja: $3$ sarkon álló és $1$ fejjel lefelé illesztett, összesen **$4$** egyforma kis háromszög ad ki egy kétszer akkora oldalú nagy háromszöget.`,
      questionTypeBadge: 'Kirakós',
      figure: (
        <TriangleCountingFigure
          variant="mid-triangle"
          title="Nagy háromszög kis részekből"
          maxWidth={290}
        />
      ),
    },
    {
      id: 'har4-h-9',
      question: `Egy derékszögű háromszög oldalai $6\\text{ cm}$, $8\\text{ cm}$ és $10\\text{ cm}$ hosszúak. Ha az összes oldalát az $1\\text{ cm}$-es gyufaszálakból rakjuk ki, hány gyufaszál kell hozzá?`,
      options: ['$18$', '$20$', '$24$', '$26$'],
      correctAnswer: 2,
      explanation: `A három oldal együtt $6 + 8 + 10 = \\mathbf{24\\text{ cm}}$, tehát $24$ gyufaszál szükséges.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'har4-h-10',
      question: `Egy nagy háromszög csúcsából $4$ belső egyenes szakaszt húzunk a szemközti oldalra (így $5$ egymás melletti kis háromszögre osztjuk). Hány háromszög keletkezik **összesen**?`,
      options: ['$10$', '$12$', '$15$', '$20$'],
      correctAnswer: 2,
      explanation: `$1$ részes: $5$; $2$ részes: $4$; $3$ részes: $3$; $4$ részes: $2$; $5$ részes: $1$. Összesen $5 + 4 + 3 + 2 + 1 = \\mathbf{15}$ háromszög!`,
      questionTypeBadge: 'Szabályfelismerés',
    },
  ],
  cheatSheets: [
    {
      title: 'Háromszögek oldalak szerint',
      items: [
        'Általános háromszög: mind a $3$ oldala különböző hosszúságú.',
        'Egyenlő szárú háromszög: van két egyforma hosszú oldala (szárak), a harmadik az alap.',
        'Egyenlő oldalú háromszög: mind a $3$ oldala egyforma hosszú.',
      ],
    },
    {
      title: 'Háromszögek szögek szerint',
      items: [
        'Hegyesszögű: mind a $3$ szöge kisebb a derékszögnél.',
        'Derékszögű: van benne pontosan $1$ derékszög (negyedkörív és pont jelöli).',
        'Tompaszögű: van benne pontosan $1$ tompaszög (nagyobb a derékszögnél).',
      ],
    },
    {
      title: 'Háromszögek összeszámlálása ábrán',
      items: [
        'Számozd meg a kis részeket, majd számold meg először az $1$ részes, aztán a $2$ részes, végül a $3+$ részes háromszögeket!',
        'Ellenőrizd, hogy minden összeillesztett alakzatnak tényleg $3$ egyenes oldala van-e (a négyszögeket ne számold bele!).',
      ],
    },
  ],
};
