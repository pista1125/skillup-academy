import type { PracticeQuizSet } from '../../../../types';
import {
  IsoscelesHeightFigure,
  LadderWallFigure,
  PythagorasBasicFigure,
  PythagorasSquaresVisualFigure,
  RectangleDiagonalFigure,
  RhombusDiagonalsFigure,
} from '../figures';

/**
 * 7.7 Pitagorasz-tétel – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Témák: Pitagorasz-tétel és megfordítása, befogó és átfogó kiszámítása,
 * pitagoraszi számhármasok, téglalap és négyzet átlója, rombusz átlói és oldala,
 * egyenlő szárú háromszög és trapéz magasságszakasza, szöveges távolságfeladatok.
 */
export const pitagoraszQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'pit8-e-1',
      question: `Melyik tétel mondja ki, hogy minden derékszögű háromszögben a két befogó hosszának négyzetösszege egyenlő az átfogó hosszának négyzetével?`,
      options: [
        'Pitagorasz-tétel',
        'Thalész-tétel',
        'Külső szög tétel',
        'Háromszög-egyenlőtlenség',
      ],
      correctAnswer: 0,
      explanation: `A **Pitagorasz-tétel** ($a^2 + b^2 = c^2$) kapcsolja össze a derékszögű háromszög két befogóját ($a, b$) és átfogóját ($c$).`,
      questionTypeBadge: 'Tétel felismerése',
    },
    {
      id: 'pit8-e-2',
      question: `Az ábrán látható derékszögű háromszög befogói $3\\text{ cm}$ és $4\\text{ cm}$. Hány centiméter az átfogója ($c$)?`,
      options: ['$5\\text{ cm}$', '$6\\text{ cm}$', '$7\\text{ cm}$', '$25\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A Pitagorasz-tétel szerint $c^2 = 3^2 + 4^2 = 9 + 16 = 25$, innen $c = \\sqrt{25} = \\mathbf{5\\text{ cm}}$.`,
      questionTypeBadge: 'Átfogó számítása',
      figure: (
        <PythagorasBasicFigure
          title="Derékszögű háromszög (3 cm és 4 cm befogók)"
          ariaLabel="Derékszögű háromszög 3 cm és 4 cm hosszú befogókkal, az átfogó jelölése kérdőjel"
          legA="3 cm"
          legB="4 cm"
          hypC="c = ?"
          footer=""
          maxWidth={360}
        />
      ),
    },
    {
      id: 'pit8-e-3',
      question: `Egy derékszögű háromszög három oldalának hossza $5\\text{ cm}$, $12\\text{ cm}$ és $13\\text{ cm}$. Melyik oldal a háromszög **átfogója**?`,
      options: [
        'A $5\\text{ cm}$-es oldal',
        'A $12\\text{ cm}$-es oldal',
        'A $13\\text{ cm}$-es oldal',
        'Bármelyik két oldal lehet átfogó',
      ],
      correctAnswer: 2,
      explanation: `A derékszögű háromszögben a derékszöggel szemben lévő **átfogó** mindig a leghosszabb oldal, tehát itt a **$13\\text{ cm}$-es** oldal.`,
      questionTypeBadge: 'Fogalmak',
    },
    {
      id: 'pit8-e-4',
      question: `Az ábrán a $3$ és $4$ egység befogójú derékszögű háromszög oldalaira rácsnégyzeteket rajzoltunk. Hány kis egyenlő négyzetecske van az átfogóra rajzolt négyzetben?`,
      options: ['$7$', '$20$', '$25$', '$49$'],
      correctAnswer: 2,
      explanation: `A két befogóra rajzolt négyzetben $3^2 = 9$ és $4^2 = 16$ kis négyzetecske van. A Pitagorasz-tétel szerint az átfogó négyzetében $9 + 16 = \\mathbf{25}$ kis négyzetecske található.`,
      questionTypeBadge: 'Vizuális szemléltetés',
      figure: (
        <PythagorasSquaresVisualFigure
          title="Rácsnégyzetek a derékszögű háromszög oldalain"
          ariaLabel="Derékszögű háromszög 3 és 4 hosszúságú befogókkal, rajtuk 9 és 16 négyzetcellával, az átfogóra rajzolt négyzet kérdőjellel"
          hideResult
          maxWidth={400}
        />
      ),
    },
    {
      id: 'pit8-e-5',
      question: `Egy derékszögű háromszög átfogója $10\\text{ cm}$, egyik befogója $6\\text{ cm}$. Mennyi a másik befogó hossza?`,
      options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$', '$64\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Befogó keresésekor kivonunk az átfogó négyzetéből: $b^2 = 10^2 - 6^2 = 100 - 36 = 64 \\implies b = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Befogó számítása',
    },
    {
      id: 'pit8-e-6',
      question: `Egy derékszögű háromszög átfogója $13\\text{ cm}$, egyik befogója $5\\text{ cm}$. Hány centiméter a másik befogó?`,
      options: ['$8\\text{ cm}$', '$10\\text{ cm}$', '$12\\text{ cm}$', '$14\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `$b^2 = 13^2 - 5^2 = 169 - 25 = 144 \\implies b = \\sqrt{144} = \\mathbf{12\\text{ cm}}$.`,
      questionTypeBadge: 'Befogó számítása',
    },
    {
      id: 'pit8-e-7',
      question: `Az ábrán látható téglalap oldalai $8\\text{ cm}$ és $6\\text{ cm}$. Hány centiméter az $AC$ átló?`,
      options: ['$10\\text{ cm}$', '$12\\text{ cm}$', '$14\\text{ cm}$', '$48\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A téglalap két szomszédos oldala befogó, az átló pedig átfogó: $d = \\sqrt{8^2 + 6^2} = \\sqrt{64 + 36} = \\sqrt{100} = \\mathbf{10\\text{ cm}}$.`,
      questionTypeBadge: 'Téglalap átlója',
      figure: (
        <RectangleDiagonalFigure
          title="Téglalap 8 cm és 6 cm oldalakkal"
          ariaLabel="Téglalap 8 cm és 6 cm oldalakkal, az átló jelölése kérdőjel"
          sideA="8 cm"
          sideB="6 cm"
          diagD="d = ?"
          footer=""
          maxWidth={360}
        />
      ),
    },
    {
      id: 'pit8-e-8',
      question: `Az alábbi oldalhármasok közül melyikből szerkeszthető **derékszögű** háromszög?`,
      options: [
        '$2\\text{ cm},\\ 3\\text{ cm},\\ 4\\text{ cm}$',
        '$3\\text{ cm},\\ 4\\text{ cm},\\ 6\\text{ cm}$',
        '$6\\text{ cm},\\ 8\\text{ cm},\\ 10\\text{ cm}$',
        '$5\\text{ cm},\\ 6\\text{ cm},\\ 7\\text{ cm}$',
      ],
      correctAnswer: 2,
      explanation: `A Pitagorasz-tétel megfordítása alapján ellenőrizzük: $6^2 + 8^2 = 36 + 64 = 100 = 10^2$, így a **$6; 8; 10$** hármas derékszögű háromszöget ad.`,
      questionTypeBadge: 'Tétel megfordítása',
    },
    {
      id: 'pit8-e-9',
      question: `Egy négyzet minden oldala $5\\text{ cm}$. Mekkora a négyzet átlója?`,
      options: ['$5\\text{ cm}$', '$10\\text{ cm}$', '$5\\sqrt{2}\\text{ cm}$', '$5\\sqrt{3}\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A négyzet két oldala és az átlója egyenlő szárú derékszögű háromszöget alkot: $d = \\sqrt{5^2 + 5^2} = \\sqrt{50} = \\mathbf{5\\sqrt{2}\\text{ cm}}$.`,
      questionTypeBadge: 'Négyzet átlója',
    },
    {
      id: 'pit8-e-10',
      question: `Egy derékszögű háromszög két befogója $1\\text{ cm}$ és $2\\text{ cm}$. Mekkora az átfogó pontos hossza?`,
      options: ['$3\\text{ cm}$', '$\\sqrt{3}\\text{ cm}$', '$\\sqrt{5}\\text{ cm}$', '$5\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `$c^2 = 1^2 + 2^2 = 1 + 4 = 5$, tehát az átfogó hossza **$c = \\sqrt{5}\\text{ cm}$**.`,
      questionTypeBadge: 'Gyökös eredmény',
    },
  ],

  medium: [
    {
      id: 'pit8-m-1',
      question: `Egy derékszögű háromszög átfogója $17\\text{ cm}$, az egyik befogója $15\\text{ cm}$. Hány centiméter a másik befogó?`,
      options: ['$2\\text{ cm}$', '$8\\text{ cm}$', '$9\\text{ cm}$', '$12\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$b^2 = 17^2 - 15^2 = 289 - 225 = 64 \\implies b = \\sqrt{64} = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Pitagoraszi számhármas',
    },
    {
      id: 'pit8-m-2',
      question: `Egy derékszögű háromszög befogói $7\\text{ cm}$ és $24\\text{ cm}$. Hány centiméter az átfogója?`,
      options: ['$25\\text{ cm}$', '$26\\text{ cm}$', '$28\\text{ cm}$', '$31\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `$c^2 = 7^2 + 24^2 = 49 + 576 = 625 \\implies c = \\sqrt{625} = \\mathbf{25\\text{ cm}}$.`,
      questionTypeBadge: 'Pitagoraszi számhármas',
    },
    {
      id: 'pit8-m-3',
      question: `Az ábrán látható téglalap átlója $15\\text{ cm}$, egyik oldala $9\\text{ cm}$. Hány centiméter a téglalap másik oldala ($b$)?`,
      options: ['$6\\text{ cm}$', '$12\\text{ cm}$', '$18\\text{ cm}$', '$\\sqrt{306}\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az átló az átfogó, ezért kivonunk: $b^2 = 15^2 - 9^2 = 225 - 81 = 144 \\implies b = \\mathbf{12\\text{ cm}}$.`,
      questionTypeBadge: 'Téglalap oldala átlóból',
      figure: (
        <RectangleDiagonalFigure
          title="Téglalap adott átlóval"
          ariaLabel="Téglalap 15 cm átlóval és 9 cm oldallal, a másik oldal jelölése kérdőjel"
          sideA="b = ?"
          sideB="9 cm"
          diagD="15 cm"
          footer=""
          maxWidth={360}
        />
      ),
    },
    {
      id: 'pit8-m-4',
      question: `Egy rombusz két átlója $e = 16\\text{ cm}$ és $f = 12\\text{ cm}$. Hány centiméter a rombusz egy oldala ($a$)?`,
      options: ['$10\\text{ cm}$', '$14\\text{ cm}$', '$20\\text{ cm}$', '$28\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A rombusz átlói merőlegesen felezik egymást, így a félátlók $8\\text{ cm}$ és $6\\text{ cm}$. A rombusz oldala: $a = \\sqrt{8^2 + 6^2} = \\sqrt{100} = \\mathbf{10\\text{ cm}}$.`,
      questionTypeBadge: 'Rombusz oldala',
      figure: (
        <RhombusDiagonalsFigure
          title="Rombusz adott átlókkal"
          ariaLabel="Rombusz merőlegesen felező átlókkal: e = 16 cm és f = 12 cm, az oldal jelölése kérdőjel"
          sideLabel="a = ?"
          halfELabel="e / 2"
          halfFLabel="f / 2"
          diagNote="e = 16 cm,  f = 12 cm"
          footer=""
          maxWidth={370}
        />
      ),
    },
    {
      id: 'pit8-m-5',
      question: `Egy rombusz oldala $13\\text{ cm}$, egyik átlója $24\\text{ cm}$. Mennyi a rombusz másik átlójának a hossza?`,
      options: ['$5\\text{ cm}$', '$10\\text{ cm}$', '$11\\text{ cm}$', '$12\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az ismert átló fele $\\frac{24}{2} = 12\\text{ cm}$. A másik félátló: $\\sqrt{13^2 - 12^2} = \\sqrt{169 - 144} = 5\\text{ cm}$. A teljes átló ennek a kétszerese: $2 \\cdot 5 = \\mathbf{10\\text{ cm}}$.`,
      questionTypeBadge: 'Rombusz átlója',
    },
    {
      id: 'pit8-m-6',
      question: `Az ábrán látható egyenlő szárú háromszög szára $10\\text{ cm}$, alapja $12\\text{ cm}$. Mekkora az alaphoz tartozó magasságszakasza ($m$)?`,
      options: ['$6\\text{ cm}$', '$8\\text{ cm}$', '$9\\text{ cm}$', '$11\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A csúcsból húzott merőleges felezi az alapot ($12 : 2 = 6\\text{ cm}$). A derékszögű háromszögre: $m = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Egyenlő szárú háromszög',
      figure: (
        <IsoscelesHeightFigure
          variant="triangle"
          title="Egyenlő szárú háromszög magasságszakasza"
          ariaLabel="Egyenlő szárú háromszög 10 cm szárral és 12 cm alappal, az alaphoz tartozó merőleges szakasz jelölése kérdőjel"
          legLabel="10 cm"
          baseLabel="12 cm"
          heightLabel="m = ?"
          halfBaseLabel="a / 2"
          footer=""
          maxWidth={370}
        />
      ),
    },
    {
      id: 'pit8-m-7',
      question: `Egy $13\\text{ m}$ hosszú létrát egy függőleges falnak támasztunk úgy, hogy a létra alja $5\\text{ m}$-re van a faltól. Milyen magasra ér fel a létra teteje a falon?`,
      options: ['$8\\text{ m}$', '$10\\text{ m}$', '$12\\text{ m}$', '$18\\text{ m}$'],
      correctAnswer: 2,
      explanation: `A létra az átfogó ($13\\text{ m}$), a faltávolság az egyik befogó ($5\\text{ m}$). A magasság a falon: $h = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\mathbf{12\\text{ m}}$.`,
      questionTypeBadge: 'Szöveges feladat',
      figure: (
        <LadderWallFigure
          title="Falnak támasztott 13 m-es létra"
          ariaLabel="Falnak támasztott 13 méteres létra, alja 5 méterre a faltól, a falon elért magasság jelölése kérdőjel"
          ladderLabel="13 m"
          groundLabel="5 m"
          wallLabel="h = ?"
          maxWidth={350}
        />
      ),
    },
    {
      id: 'pit8-m-8',
      question: `Az alábbi oldalhármasok közül melyik **NEM** alkot derékszögű háromszöget?`,
      options: [
        '$9\\text{ cm},\\ 12\\text{ cm},\\ 15\\text{ cm}$',
        '$10\\text{ cm},\\ 24\\text{ cm},\\ 26\\text{ cm}$',
        '$7\\text{ cm},\\ 24\\text{ cm},\\ 25\\text{ cm}$',
        '$6\\text{ cm},\\ 9\\text{ cm},\\ 12\\text{ cm}$',
      ],
      correctAnswer: 3,
      explanation: `Ellenőrizzük a negyedik opciót: $6^2 + 9^2 = 36 + 81 = 117 \\neq 144 = 12^2$, így a $6; 9; 12$ oldalú háromszög **nem derékszögű**. A többi mind pitagoraszi számhármas vagy annak többszöröse.`,
      questionTypeBadge: 'Tétel megfordítása',
    },
    {
      id: 'pit8-m-9',
      question: `Egy derékszögű háromszög két befogója $1{,}5\\text{ cm}$ és $2\\text{ cm}$. Hány centiméter az átfogója?`,
      options: ['$2{,}5\\text{ cm}$', '$3\\text{ cm}$', '$3{,}5\\text{ cm}$', '$6{,}25\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `$c^2 = 1{,}5^2 + 2^2 = 2{,}25 + 4 = 6{,}25 \\implies c = \\sqrt{6{,}25} = \\mathbf{2{,}5\\text{ cm}}$ (a $3; 4; 5$ hármas fele).`,
      questionTypeBadge: 'Tizedestörtes befogók',
    },
    {
      id: 'pit8-m-10',
      question: `Mennyi egy $6\\text{ cm}$ oldalú szabályos háromszög alaphoz tartozó magasságszakaszának hossza?`,
      options: ['$3\\text{ cm}$', '$3\\sqrt{2}\\text{ cm}$', '$3\\sqrt{3}\\text{ cm}$', '$6\\sqrt{3}\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A magasságszakasz felezi az alapot ($3\\text{ cm}$), így $m = \\sqrt{6^2 - 3^2} = \\sqrt{36 - 9} = \\sqrt{27} = \\mathbf{3\\sqrt{3}\\text{ cm}}$.`,
      questionTypeBadge: 'Szabályos háromszög',
    },
  ],

  hard: [
    {
      id: 'pit8-h-1',
      question: `Az ábrán látható egyenlő szárú trapéz párhuzamos alapjai $14\\text{ cm}$ és $8\\text{ cm}$, szárai $5\\text{ cm}$-esek. Hány centiméter a két alap közötti merőleges magasságszakasz ($m$)?`,
      options: ['$3\\text{ cm}$', '$4\\text{ cm}$', '$5\\text{ cm}$', '$\\sqrt{21}\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A hosszabb alapon levágott két egyenlő szélső darab: $\\frac{14 - 8}{2} = 3\\text{ cm}$. A keletkező derékszögű háromszögből: $m = \\sqrt{5^2 - 3^2} = \\sqrt{25 - 9} = \\mathbf{4\\text{ cm}}$.`,
      questionTypeBadge: 'Egyenlő szárú trapéz',
      figure: (
        <IsoscelesHeightFigure
          variant="trapezoid"
          title="Egyenlő szárú trapéz adott alapokkal és szárral"
          ariaLabel="Egyenlő szárú trapéz 14 cm és 8 cm alapokkal, 5 cm szárakkal, a magasságszakasz jelölése kérdőjel"
          legLabel="5 cm"
          baseLabel="14 cm"
          topBaseLabel="8 cm"
          heightLabel="m = ?"
          halfBaseLabel="?"
          footer=""
          maxWidth={380}
        />
      ),
    },
    {
      id: 'pit8-h-2',
      question: `Egy egyenlő szárú trapéz alapjai $17\\text{ cm}$ és $7\\text{ cm}$, a két alap közötti merőleges magasságszakasz pedig $5\\text{ cm}$. Hány centiméter a trapéz egyik átlója?`,
      options: ['$12\\text{ cm}$', '$13\\text{ cm}$', '$14\\text{ cm}$', '$\\sqrt{194}\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A rövidebb alap végpontjából bocsátott merőleges a hosszabb alapot $12\\text{ cm}$-es és $5\\text{ cm}$-es darabra bontja (mivel a szélső darab $\\frac{17 - 7}{2} = 5\\text{ cm}$, így a másik oldalra maradó rész $17 - 5 = 12\\text{ cm}$). Az átló befogói tehát $12\\text{ cm}$ és $5\\text{ cm}$: $d = \\sqrt{12^2 + 5^2} = \\mathbf{13\\text{ cm}}$.`,
      questionTypeBadge: 'Trapéz átlója',
    },
    {
      id: 'pit8-h-3',
      question: `Egy négyzet átlója pontosan $12\\text{ cm}$. Mekkora a négyzet egy oldalának a hossza?`,
      options: ['$6\\text{ cm}$', '$6\\sqrt{2}\\text{ cm}$', '$12\\sqrt{2}\\text{ cm}$', '$4\\sqrt{3}\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Ha a négyzet oldala $a$, akkor $a^2 + a^2 = 12^2 \\implies 2a^2 = 144 \\implies a^2 = 72 \\implies a = \\sqrt{36 \\cdot 2} = \\mathbf{6\\sqrt{2}\\text{ cm}}$.`,
      questionTypeBadge: 'Négyzet oldala átlóból',
    },
    {
      id: 'pit8-h-4',
      question: `Az $ABC$ derékszögű háromszögben a derékszög $B$-nél van, $AB = 9\\text{ cm}$ és $BC = 12\\text{ cm}$. Az $AC$ oldalra kívülről ráillesztett $ACD$ derékszögű háromszögben a derékszög $C$-nél van, és $AD = 25\\text{ cm}$. Hány centiméter a $CD$ szakasz?`,
      options: ['$16\\text{ cm}$', '$18\\text{ cm}$', '$20\\text{ cm}$', '$22\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Először az $ABC$ háromszög átfogója: $AC = \\sqrt{9^2 + 12^2} = 15\\text{ cm}$. Ezután az $ACD$ háromszögben $AD = 25\\text{ cm}$ az átfogó és $AC = 15\\text{ cm}$ az egyik befogó, így $CD = \\sqrt{25^2 - 15^2} = \\sqrt{400} = \\mathbf{20\\text{ cm}}$.`,
      questionTypeBadge: 'Láncolt háromszögek',
    },
    {
      id: 'pit8-h-5',
      question: `Egy egyenlő szárú háromszög szára $15\\text{ cm}$, az alaphoz tartozó magasságszakasz hossza $9\\text{ cm}$. Hány centiméter a háromszög alapja?`,
      options: ['$12\\text{ cm}$', '$18\\text{ cm}$', '$24\\text{ cm}$', '$30\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A fél alap hossza: $\\sqrt{15^2 - 9^2} = \\sqrt{225 - 81} = \\sqrt{144} = 12\\text{ cm}$. A teljes alap ennek a kétszerese: $a = 2 \\cdot 12 = \\mathbf{24\\text{ cm}}$.`,
      questionTypeBadge: 'Egyenlő szárú háromszög alapja',
    },
    {
      id: 'pit8-h-6',
      question: `Egy $10\\text{ m}$ hosszú létrát a függőleges falnak támasztunk úgy, hogy a teteje $8\\text{ m}$ magasan éri a falat. Hány méterrel kerül távolabb a létra alja a faltól, ha a teteje $2\\text{ m}$-rel lejjebb csúszik a falon?`,
      options: ['$1\\text{ m}$-rel', '$2\\text{ m}$-rel', '$4\\text{ m}$-rel', '$8\\text{ m}$-rel'],
      correctAnswer: 1,
      explanation: `Kezdetben a faltávolság $\\sqrt{10^2 - 8^2} = 6\\text{ m}$. Miután a teteje $8 - 2 = 6\\text{ m}$ magasságba csúszik, az új faltávolság $\\sqrt{10^2 - 6^2} = 8\\text{ m}$. A növekedés: $8 - 6 = \\mathbf{2\\text{ m}}$.`,
      questionTypeBadge: 'Elmozduló létra',
    },
    {
      id: 'pit8-h-7',
      question: `Egy derékszögű háromszög egyik befogója $8\\text{ cm}$, az átfogója pedig $2\\text{ cm}$-rel hosszabb a másik befogójánál. Hány centiméter a háromszög átfogója?`,
      options: ['$15\\text{ cm}$', '$16\\text{ cm}$', '$17\\text{ cm}$', '$19\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Legyen a másik befogó $x$, ekkor az átfogó $x + 2$. A Pitagorasz-tétellel: $x^2 + 8^2 = (x + 2)^2 \\implies x^2 + 64 = x^2 + 4x + 4 \\implies 4x = 60 \\implies x = 15\\text{ cm}$. Az átfogó tehát $15 + 2 = \\mathbf{17\\text{ cm}}$.`,
      questionTypeBadge: 'Egyenlet felírása',
    },
    {
      id: 'pit8-h-8',
      question: `Egy derékszögű háromszög belső szögei $30^\\circ$, $60^\\circ$ és $90^\\circ$. Ha a legrövidebb oldala $6\\text{ cm}$, mekkora a $60^\\circ$-os szöggel szemközti befogója?`,
      options: ['$6\\sqrt{2}\\text{ cm}$', '$6\\sqrt{3}\\text{ cm}$', '$12\\text{ cm}$', '$3\\sqrt{3}\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A $30^\\circ\\text{–}60^\\circ\\text{–}90^\\circ$ háromszög egy szabályos háromszög fele, ezért az átfogó a legrövidebb befogó kétszerese ($12\\text{ cm}$). A másik befogó: $\\sqrt{12^2 - 6^2} = \\sqrt{108} = \\mathbf{6\\sqrt{3}\\text{ cm}}$.`,
      questionTypeBadge: 'Nevezetes háromszög',
    },
    {
      id: 'pit8-h-9',
      question: `Egy derékszögű trapéz párhuzamos alapjai $15\\text{ cm}$ és $7\\text{ cm}$, az alapokra merőleges szára pedig $6\\text{ cm}$. Hány centiméter a trapéz másik (ferde) szára?`,
      options: ['$8\\text{ cm}$', '$10\\text{ cm}$', '$12\\text{ cm}$', '$14\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A rövidebb alap végpontjából az alapra bocsátott $6\\text{ cm}$-es merőleges levág egy derékszögű háromszöget, amelynek alsó befogója $15 - 7 = 8\\text{ cm}$. A ferde szár: $\\sqrt{8^2 + 6^2} = \\sqrt{100} = \\mathbf{10\\text{ cm}}$.`,
      questionTypeBadge: 'Derékszögű trapéz',
    },
    {
      id: 'pit8-h-10',
      question: `Egy rombusz minden oldala $25\\text{ cm}$, az egyik átlója $14\\text{ cm}$. Hány centiméter a rombusz másik átlója?`,
      options: ['$24\\text{ cm}$', '$36\\text{ cm}$', '$48\\text{ cm}$', '$50\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az ismert átló fele $\\frac{14}{2} = 7\\text{ cm}$. A másik félátló: $\\sqrt{25^2 - 7^2} = \\sqrt{625 - 49} = \\sqrt{576} = 24\\text{ cm}$. A teljes második átló: $2 \\cdot 24 = \\mathbf{48\\text{ cm}}$.`,
      questionTypeBadge: 'Rombusz átlója',
    },
  ],

  cheatSheets: [
    {
      title: 'A Pitagorasz-tétel és alapképletek',
      items: [
        'Derékszögű háromszögben a két befogó ($a, b$) fogja közre a derékszöget, az átfogó ($c$) a derékszöggel szemben lévő leghosszabb oldal.',
        'Pitagorasz-tétel: $a^2 + b^2 = c^2$.',
        'Átfogó keresése: $c = \\sqrt{a^2 + b^2}$ (összeadás).',
        'Befogó keresése: $a = \\sqrt{c^2 - b^2}$ (kivonás a leghosszabb oldal négyzetéből!).',
      ],
    },
    {
      title: 'Pitagorasz-tétel megfordítása és számhármasok',
      items: [
        'Rendezd sorba a három oldalt ($a \\le b < c$)! Ha $a^2 + b^2 = c^2$, akkor a háromszög derékszögű.',
        'Gyakori pitagoraszi számhármasok: $3; 4; 5$, $\\ 5; 12; 13$, $\\ 8; 15; 17$, $\\ 7; 24; 25$ (és ezek $2$-szeresei, $3$-szorosai stb.).',
      ],
    },
    {
      title: 'Alkalmazás téglalapban, négyzetben és rombuszban',
      items: [
        'Téglalap átlója: $d = \\sqrt{a^2 + b^2}$.',
        'Négyzet átlója: $d = a\\sqrt{2}$ (fordítva: $a = \\frac{d}{\\sqrt{2}}$).',
        'Rombusz átlói merőlegesen felezik egymást: $\\left(\\frac{e}{2}\\right)^2 + \\left(\\frac{f}{2}\\right)^2 = a^2$ (mindig a félátlókkal számolj!).',
      ],
    },
    {
      title: 'Egyenlő szárú háromszög és trapéz bontása',
      items: [
        'Egyenlő szárú háromszögben a csúcsból az alapra bocsátott merőleges felezi az alapot: $m^2 + \\left(\\frac{a}{2}\\right)^2 = b^2$.',
        'Szabályos háromszög magasságszakasza: $m = \\frac{a\\sqrt{3}}{2}$.',
        'Egyenlő szárú trapéznál a szélső derékszögű háromszög alsó befogója $\\frac{a - c}{2}$, így $m^2 + \\left(\\frac{a - c}{2}\\right)^2 = b^2$.',
      ],
    },
  ],
};
