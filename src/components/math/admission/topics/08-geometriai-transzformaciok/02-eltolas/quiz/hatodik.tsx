import type { PracticeQuizSet } from '../../../../types';
import {
  CandidateTranslationsFigure,
  GridTranslationFigure,
  RightTriangleTranslationFigure,
} from '../figures';

/**
 * 8.2 Eltolás – 6. osztályos gyakorló kvíz ('6-osztaly').
 * Négyzethálós eltolás, az eltolás iránya és nagysága, az eltolt alakzat tulajdonságai.
 */
export const eltolasQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'elt6-e-1',
      question: `Mi határozza meg egyértelműen egy alakzat síkbeli **eltolását**?`,
      options: [
        'Csak az eltolás iránya',
        'Csak az eltolás nagysága (távolsága)',
        'Az eltolás iránya és nagysága együtt',
        'Az alakzat területe és kerülete',
      ],
      correctAnswer: 2,
      explanation: `Egy eltolást pontosan két adat határoz meg: **milyen irányba** és **mekkora távolságra (nagysággal)** mozdul el az alakzat minden pontja.`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'elt6-e-2',
      question: `Az alábbi négyzethálón az $ABCD$ téglalapot eltoltuk az $A'B'C'D'$ téglalapba. Mekkora az eltolás vízszintes és függőleges elmozdulása?`,
      options: [
        '$5$ egység jobbra, $2$ egység fel',
        '$4$ egység jobbra, $2$ egység fel',
        '$2$ egység jobbra, $2$ egység fel',
        '$4$ egység jobbra, $3$ egység fel',
      ],
      correctAnswer: 1,
      explanation: `Kövesd például a $D$ és $D'$ csúcsokat: $D$ az $1$-es oszlopból az $5$-ösbe ($5 - 1 = \\mathbf{4}$ jobbra), és a $3$-as sorból az $5$-ösbe ($5 - 3 = \\mathbf{2}$ fel) mozdult.`,
      questionTypeBadge: 'Irány és nagyság',
      figure: (
        <GridTranslationFigure
          cols={9}
          rows={6}
          origPolygon={{
            points: [
              [1, 1],
              [4, 1],
              [4, 3],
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
              [5, 3],
              [8, 3],
              [8, 5],
              [5, 5],
            ],
            tone: 'emerald',
            vertexLabels: ["A'", "B'", "C'", "D'"],
            labelOffsets: [
              [-10, 14],
              [12, 14],
              [12, -8],
              [-10, -8],
            ],
          }}
          ariaLabel="ABCD téglalap és eltolt képe négyzethálón"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'elt6-e-3',
      question: `Egy $7{,}5\\text{ cm}$ hosszú $PQ$ szakaszt eltolunk $4\\text{ cm}$-rel északkeleti irányba. Milyen hosszú lesz a kapott $P'Q'$ szakasz?`,
      options: ['$3{,}5\\text{ cm}$', '$4\\text{ cm}$', '$7{,}5\\text{ cm}$', '$11{,}5\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az eltolás **távolságtartó**, ezért a szakasz hossza változatlan marad: $P'Q' = PQ = \\mathbf{7{,}5\\text{ cm}}$.`,
      questionTypeBadge: 'Távolságtartás',
    },
    {
      id: 'elt6-e-4',
      question: `Ha egy $38^\\circ$-os szöget eltolunk a síkon $6\\text{ cm}$-rel jobbra, hány fokos lesz az eltolt szög?`,
      options: ['$38^\\circ$', '$52^\\circ$', '$76^\\circ$', '$142^\\circ$'],
      correctAnswer: 0,
      explanation: `Az eltolás **szögtartó** transzformáció, így a szög nagysága pontosan ugyanannyi ($38^\\circ$) marad.`,
      questionTypeBadge: 'Szögtartás',
    },
    {
      id: 'elt6-e-5',
      question: `Eltolás közben az $A$ pont az $A'$ pontba, a $B$ pont pedig a $B'$ pontba kerül ($AA' = 5\\text{ cm}$). Mekkora a $BB'$ szakasz hossza?`,
      options: [
        'Kisebb, mint $5\\text{ cm}$',
        'Pontos $5\\text{ cm}$',
        'Nagyobb, mint $5\\text{ cm}$',
        'Attól függ, milyen messze van $B$ az $A$-tól',
      ],
      correctAnswer: 1,
      explanation: `Eltoláskor az alakzat **minden** pontja pontosan ugyanakkora távolságra és ugyanabba az irányba mozdul el, tehát $BB' = AA' = \\mathbf{5\\text{ cm}}$.`,
      questionTypeBadge: 'Egyenlő elmozdulás',
    },
    {
      id: 'elt6-e-6',
      question: `Milyen viszonyban van egymással egy $AB$ szakasz és az eltolt $A'B'$ képszakasza, ha az eltolás iránya nem párhuzamos $AB$-vel?`,
      options: [
        'Merőlegesek egymásra',
        'Metszik egymást egy pontban',
        'Párhuzamosak és egyenlő hosszúak',
        'Különböző hosszúságúak',
      ],
      correctAnswer: 2,
      explanation: `Eltoláskor egy szakasz és a képe **párhuzamos és egyenlő hosszúságú** ($AB \\parallel A'B'$ és $AB = A'B'$).`,
      questionTypeBadge: 'Párhuzamosság',
    },
    {
      id: 'elt6-e-7',
      question: `Az alábbi ábrán négy négyzetrácsos megoldás közül melyik mutatja a kék $L$-alakzat helyes eltolását?`,
      options: ['Az A', 'A B', 'A C', 'A D'],
      correctAnswer: 0,
      explanation: `Csak az **A** ábrán maradt meg az $L$-alakzat mérete és állása (a szára felfelé és jobbra néz); a B-n átfordult balra, a C-n lefelé fordult, a D-n pedig megnagyobbodott.`,
      questionTypeBadge: 'Ábrafelismerés',
      figure: (
        <CandidateTranslationsFigure
          panels={[
            {
              badge: 'A',
              orig: [
                [1, 1],
                [2, 1],
                [2, 2],
                [1.5, 2],
                [1.5, 3],
                [1, 3],
              ],
              cand: [
                [4, 2],
                [5, 2],
                [5, 3],
                [4.5, 3],
                [4.5, 4],
                [4, 4],
              ],
            },
            {
              badge: 'B',
              orig: [
                [1, 1],
                [2, 1],
                [2, 2],
                [1.5, 2],
                [1.5, 3],
                [1, 3],
              ],
              cand: [
                [4, 1],
                [5, 1],
                [5, 3],
                [4.5, 3],
                [4.5, 2],
                [4, 2],
              ],
            },
            {
              badge: 'C',
              orig: [
                [1, 1],
                [2, 1],
                [2, 2],
                [1.5, 2],
                [1.5, 3],
                [1, 3],
              ],
              cand: [
                [4, 3],
                [5, 3],
                [5, 2],
                [4.5, 2],
                [4.5, 1],
                [4, 1],
              ],
            },
            {
              badge: 'D',
              orig: [
                [1, 1],
                [2, 1],
                [2, 2],
                [1.5, 2],
                [1.5, 3],
                [1, 3],
              ],
              cand: [
                [3, 1],
                [5, 1],
                [5, 2],
                [4, 2],
                [4, 4],
                [3, 4],
              ],
            },
          ]}
          ariaLabel="Négy négyzethálós jelölt az eltolás kiválasztásához"
          maxWidth={430}
        />
      ),
    },
    {
      id: 'elt6-e-8',
      question: `Egy négyzet kerülete $24\\text{ cm}$. Eltoljuk $8\\text{ cm}$-rel balra és $5\\text{ cm}$-rel fel. Mennyi lesz az eltolt négyzet kerülete?`,
      options: ['$11\\text{ cm}$', '$24\\text{ cm}$', '$37\\text{ cm}$', '$48\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az eltolt alakzat **egybevágó** az eredetivel, tehát oldalai és így a kerülete sem változik: **$24\\text{ cm}$**.`,
      questionTypeBadge: 'Egybevágóság',
    },
    {
      id: 'elt6-e-9',
      question: `Ha egy alakzatot eltolunk $6$ egységgel balra és $3$ egységgel fel, milyen irányú és nagyságú eltolással vihetjük vissza az eredeti helyére?`,
      options: [
        '$6$ egység jobbra, $3$ egység le',
        '$6$ egység balra, $3$ egység le',
        '$3$ egység jobbra, $6$ egység le',
        '$6$ egység jobbra, $3$ egység fel',
      ],
      correctAnswer: 0,
      explanation: `A visszafelé eltolás iránya minden tengelyirányban az ellentétes, nagysága ugyanaz marad: **$6$ egység jobbra, $3$ egység le**.`,
      questionTypeBadge: 'Ellentétes eltolás',
    },
    {
      id: 'elt6-e-10',
      question: `Hány olyan pont van egy síkon, amely helyben marad egy $4\\text{ cm}$-es eltolás során?`,
      options: ['Egyetlen pont sem ($0$ db)', '$1$ pont', '$2$ pont', 'Végtelen sok pont'],
      correctAnswer: 0,
      explanation: `Mivel az eltolás nagysága $4\\text{ cm} \\ne 0$, a sík **minden** pontja pontosan $4\\text{ cm}$-t mozdul el, így egyetlen pont sem marad helyben.`,
      questionTypeBadge: 'Helyben maradó pontok',
    },
  ],
  medium: [
    {
      id: 'elt6-m-1',
      question: `Az alábbi négyzethálón egy derékszögű háromszöget toltunk el. A kép háromszögben mit állíthatunk az $A'$ csúcsnál lévő szögről és az $A'B'$ oldalról?`,
      options: [
        "Az A' csúcsnál hegyesszög van, és A'B' = 2 cm",
        "Az A' csúcsnál derékszög (90°) van, és A'B' = 3 cm",
        "Az A' csúcsnál derékszög (90°) van, de A'B' hosszabb lett",
        "Az A' csúcsnál tompaszög van, és A'B' = 3 cm",
      ],
      correctAnswer: 1,
      explanation: `Az eltolás szögtartó és távolságtartó: az $A$ csúcsnál lévő derékszög ($90^\\circ$) az $A'$ csúcsnál is **$90^\\circ$** marad, az $A'B'$ oldal hossza pedig pontosan megegyezik $AB = \\mathbf{3\\text{ cm}}$-rel.`,
      questionTypeBadge: 'Tulajdonságok',
      figure: (
        <RightTriangleTranslationFigure
          dx={5}
          dy={1}
          sideLabels={['2 cm', '3 cm']}
          showImageRightAngle={false}
          questionAngle="?"
          hideImageSideLabels
          title="Milyen lesz az eltolt háromszög A' csúcsánál lévő szöge és A'B' oldala?"
          footer="Az eredeti ABC háromszög A csúcsánál derékszög van."
          maxWidth={420}
        />
      ),
    },
    {
      id: 'elt6-m-2',
      question: `Egy sokszöget először eltolunk **$7$ egységgel jobbra és $3$ egységgel le**, majd a kapott képet eltoljuk **$4$ egységgel balra és $8$ egységgel fel**. Milyen egyetlen eltolás viszi át az eredeti alakzatot közvetlenül a végső helyzetébe?`,
      options: [
        '$3$ egység jobbra, $5$ egység fel',
        '$11$ egység jobbra, $5$ egység fel',
        '$3$ egység balra, $5$ egység fel',
        '$3$ egység jobbra, $11$ egység fel',
      ],
      correctAnswer: 0,
      explanation: `Vízszintesen: $7$ jobbra, majd $4$ balra $= 7 - 4 = \\mathbf{3\\text{ jobbra}}$. Függőlegesen: $3$ le, majd $8$ fel $= 8 - 3 = \\mathbf{5\\text{ fel}}$.`,
      questionTypeBadge: 'Eltolások összevonása',
    },
    {
      id: 'elt6-m-3',
      question: `Egy $ABCD$ téglalap $AB$ oldala $6\\text{ cm}$, $BC$ oldala $4\\text{ cm}$. A téglalapot eltoljuk $10\\text{ cm}$-rel az $AB$ oldal irányába, így kapjuk az $A'B'C'D'$ téglalapot. Mennyi a két téglalap közötti hézag szélessége ($BA'$)?`,
      options: ['$2\\text{ cm}$', '$4\\text{ cm}$', '$6\\text{ cm}$', '$10\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az $A'$ pont $10\\text{ cm}$-re került az $A$ ponttól. Mivel a $B$ pont $6\\text{ cm}$-re van $A$-tól ugyanabban az irányban, a $B$ és $A'$ közötti távolság $10 - 6 = \\mathbf{4\\text{ cm}}$.`,
      questionTypeBadge: 'Távolság számolása',
    },
    {
      id: 'elt6-m-4',
      question: `Az alábbi négyzethálón a kék háromszöget két egymást követő eltolással vittük a zöld helyre (közben megálltunk a szaggatott lila háromszögnél). Ha a második eltolás **$3$ egység jobbra és $1$ egység le** volt, mi volt az **első** eltolás (a kéktől a liláig)?`,
      options: [
        '$3$ jobbra, $2$ fel',
        '$2$ jobbra, $3$ fel',
        '$4$ jobbra, $2$ fel',
        '$3$ jobbra, $3$ fel',
      ],
      correctAnswer: 0,
      explanation: `A kék háromszög bal alsó csúcsa $(1; 1)$-ben van, a lila háromszögé $(4; 3)$-ban: $4 - 1 = \\mathbf{3}$ jobbra és $3 - 1 = \\mathbf{2}$ fel! (Innen $+3$ jobbra és $-1$ le valóban $(7; 2)$-be visz.)`,
      questionTypeBadge: 'Köztes eltolás',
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
            centerLabel: '1',
          }}
          imagePolygon={{
            points: [
              [7, 2],
              [9, 2],
              [8, 4],
            ],
            tone: 'emerald',
            centerLabel: '3',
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
              centerLabel: '2',
            },
          ]}
          ariaLabel="Kék, szaggatott lila és zöld háromszög négyzethálón"
          maxWidth={410}
        />
      ),
    },
    {
      id: 'elt6-m-5',
      question: `Egy egyenlő szárú háromszög szárszöge $40^\\circ$. Eltoljuk a háromszöget $5$ egységgel jobbra és $4$ egységgel le. Mekkorák lesznek az eltolt háromszög **alapon fekvő szögei**?`,
      options: ['$40^\\circ$', '$50^\\circ$', '$70^\\circ$', '$140^\\circ$'],
      correctAnswer: 2,
      explanation: `Az eredeti háromszög alapon fekvő szögei egyenlők: $(180^\\circ - 40^\\circ) : 2 = 70^\\circ$. Mivel az eltolás szögtartó, az eltolt háromszög alapon fekvő szögei is **$70^\\circ$-osak** lesznek.`,
      questionTypeBadge: 'Szögszámítás',
    },
    {
      id: 'elt6-m-6',
      question: `Ha egy $ABC$ háromszöget eltolunk úgy, hogy $A'$ az $A$-tól $4\\text{ cm}$-re, északra kerüljön, melyik szakaszpár lesz biztosan **egyenlő hosszúságú és párhuzamos** egymással?`,
      options: [
        '$AB$ és $BC$',
        "$AA'$ és $BB'$",
        "$AB$ és $B'C'$",
        "$AC$ és $BB'$",
      ],
      correctAnswer: 1,
      explanation: `Minden csúcs pontosan ugyanabba az irányba (északra) és ugyanannyit ($4\\text{ cm}$-t) mozdul el, ezért az összekötő $AA'$, $BB'$ és $CC'$ szakaszok **mind párhuzamosak és egyenlő hosszúak**.`,
      questionTypeBadge: 'Párhuzamos elmozdulások',
    },
    {
      id: 'elt6-m-7',
      question: `Egy $9\\text{ cm}$ hosszú $AB$ szakaszt eltolunk egyenesének irányában, $B$ felé **$5\\text{ cm}$-rel**, így kapjuk az $A'B'$ szakaszt. Milyen hosszú a két szakasz **közös (átfedő)** része, az $A'B$ szakasz?`,
      options: ['$4\\text{ cm}$', '$5\\text{ cm}$', '$9\\text{ cm}$', '$14\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `Mivel $A'$ az $A$-tól $5\\text{ cm}$-re van $B$ felé az $AB$ szakaszon, a közös rész $B$-ig tart: $A'B = 9 - 5 = \\mathbf{4\\text{ cm}}$.`,
      questionTypeBadge: 'Szakaszok átfedése',
    },
    {
      id: 'elt6-m-8',
      question: `Egy paralelogramma területe $36\\text{ cm}^2$. Eltoljuk $12\\text{ cm}$-rel jobbra. Mennyi lesz az eltolt paralelogramma területe?`,
      options: ['$12\\text{ cm}^2$', '$24\\text{ cm}^2$', '$36\\text{ cm}^2$', '$48\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Az eltolás egybevágó alakzatot hoz létre, tehát a területe pontosan ugyanakkora marad: **$36\\text{ cm}^2$**.`,
      questionTypeBadge: 'Terület megőrzése',
    },
    {
      id: 'elt6-m-9',
      question: `Az $e$ egyenesen egymástól $4\\text{ cm}$-re van az $A$ és a $B$ pont. Eltoljuk az $e$ egyenest rá merőleges irányban $3\\text{ cm}$-rel, így kapjuk az $e'$ egyenest. Milyen távolságra van az $e'$ egyenes az $e$ egyenestől?`,
      options: ['$1\\text{ cm}$', '$3\\text{ cm}$', '$4\\text{ cm}$', '$7\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel az eltolás merőleges az $e$ egyenesre és $3\\text{ cm}$ nagyságú, az új $e'$ egyenes párhuzamos $e$-vel, és pont **$3\\text{ cm}$** távolságra van tőle.`,
      questionTypeBadge: 'Egyenes eltolása',
    },
    {
      id: 'elt6-m-10',
      question: `Két pontot, $P$-t és $Q$-t ugyanazzal az eltolással visszük a $P'$ és $Q'$ pontokba. Ha a $PQ$ szakasz hossza $6\\text{ cm}$, és az eltolás iránya merőleges $PQ$-ra, nagysága $4\\text{ cm}$, milyen alakzat a $PQQ'P'$ négyszög?`,
      options: ['Csak általános trapéz', 'Téglalap', 'Négyzet', 'Hegyesszögű háromszög'],
      correctAnswer: 1,
      explanation: `A $PQ$ és $P'Q'$ oldalak párhuzamosak és $6\\text{ cm}$ hosszúak; a $PP'$ és $QQ'$ elmozdulások merőlegesek $PQ$-ra és $4\\text{ cm}$ hosszúak. Ezért mind a négy szög derékszög, az oldalak $6\\text{ cm}$ és $4\\text{ cm}$ — tehát **téglalap**!`,
      questionTypeBadge: 'Keletkező négyszög',
    },
  ],
  hard: [
    {
      id: 'elt6-h-1',
      question: `Egy $6\\text{ cm}$ oldalú négyzetet eltolunk egyik oldalával párhuzamosan **$2\\text{ cm}$-rel**, majd az új helyzetéből az erre merőleges oldal irányában **$3\\text{ cm}$-rel**. Mekkora a kiindulási és a végső négyzet **közös részének (átfedésének) területe**?`,
      options: ['$6\\text{ cm}^2$', '$12\\text{ cm}^2$', '$18\\text{ cm}^2$', '$36\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `Vízszintesen $2\\text{ cm}$-t csúszott el, így az átfedés szélessége $6 - 2 = \\mathbf{4\\text{ cm}}$. Függőlegesen $3\\text{ cm}$-t csúszott el, így az átfedés magassága $6 - 3 = \\mathbf{3\\text{ cm}}$. A közös rész egy $4\\text{ cm} \\times 3\\text{ cm}$-es téglalap, területe $4 \\cdot 3 = \\mathbf{12\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kétirányú átfedés',
    },
    {
      id: 'elt6-h-2',
      question: `Az alábbi négyzethálón a kék $A$ pontot először a lila $B$ pontba toltuk, majd onnan a zöld $C$ pontba. Melyik lépéspárral lehet visszavinni egy lépésben a $C$ pontot az $A$ pontba?`,
      options: [
        '$6$ balra, $2$ le',
        '$6$ jobbra, $2$ fel',
        '$5$ balra, $2$ le',
        '$6$ balra, $3$ le',
      ],
      correctAnswer: 0,
      explanation: `Olvassuk le $A$ és $C$ helyzetét: $A$ az $(1; 1)$ rácspontban, $C$ a $(7; 3)$ rácspontban van. $A$-ból $C$-be tehát $6$ jobbra és $2$ fel vezet az út, így vissza $C$-ből $A$-ba **$6$ balra és $2$ le**.`,
      questionTypeBadge: 'Visszaút egy lépésben',
      figure: (
        <GridTranslationFigure
          cols={9}
          rows={5}
          origPolygon={{
            points: [
              [1, 1],
              [2, 1],
              [1, 2],
            ],
            tone: 'indigo',
            vertexLabels: ['A', '', ''],
            labelOffsets: [
              [-10, 14],
              [0, 0],
              [0, 0],
            ],
          }}
          imagePolygon={{
            points: [
              [7, 3],
              [8, 3],
              [7, 4],
            ],
            tone: 'emerald',
            vertexLabels: ['C', '', ''],
            labelOffsets: [
              [-10, 14],
              [0, 0],
              [0, 0],
            ],
          }}
          extraPolygons={[
            {
              points: [
                [4, 4],
                [5, 4],
                [4, 5],
              ],
              tone: 'purple',
              dashed: true,
              vertexLabels: ['B', '', ''],
              labelOffsets: [
                [-10, 14],
                [0, 0],
                [0, 0],
              ],
            },
          ]}
          ariaLabel="Háromszög eltolása A-ból B-n át C-be"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'elt6-h-3',
      question: `Egy egyenes mentén az $AB$ szakaszt kétszer toljuk el egymás után ugyanabba az irányba, először $4\\text{ cm}$-rel, majd $3\\text{ cm}$-rel. Ha az eredeti $AB$ szakasz hossza $10\\text{ cm}$, mekkora az $A$ pont és a végső $B''$ pont távolsága ($AB''$)?`,
      options: ['$13\\text{ cm}$', '$14\\text{ cm}$', '$17\\text{ cm}$', '$24\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az eredeti $AB$ szakasz $10\\text{ cm}$. A $B$ pont két lépésben összesen $4 + 3 = 7\\text{ cm}$-rel tolódik tovább $B$ irányába, így $AB'' = 10 + 7 = \\mathbf{17\\text{ cm}}$.`,
      questionTypeBadge: 'Egyenes menti eltolás',
    },
    {
      id: 'elt6-h-4',
      question: `Két párhuzamos egyenes, $e$ és $f$ távolsága $5\\text{ cm}$. Egy harmadik, szintén párhuzamos $g$ egyenes úgy jött létre, hogy az $e$ egyenest eltoltuk $f$ felé, arra merőlegesen $8\\text{ cm}$-rel. Mekkora távolságra van a $g$ egyenes az $f$ egyenestől?`,
      options: ['$3\\text{ cm}$', '$5\\text{ cm}$', '$8\\text{ cm}$', '$13\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `Az $e$-től $f$ felé haladva $5\\text{ cm}$ után elérjük $f$-et, majd még $8 - 5 = \\mathbf{3\\text{ cm}}$-t megyünk tovább, tehát $g$ és $f$ távolsága **$3\\text{ cm}$**.`,
      questionTypeBadge: 'Párhuzamos egyenesek',
    },
    {
      id: 'elt6-h-5',
      question: `Egy háromszöget eltoltunk a négyzethálón $a$ egységgel jobbra és $b$ egységgel fel, majd még egyszer ugyanezzel az eltolással, és végül visszatoltuk $4$-gyel balra és $6$-tal le. Így pontosan az eredeti helyére jutott vissza! Mennyi $a$ és $b$?`,
      options: [
        '$a = 2,\\; b = 3$',
        '$a = 4,\\; b = 6$',
        '$a = 1,\\; b = 3$',
        '$a = 2,\\; b = 6$',
      ],
      correctAnswer: 0,
      explanation: `Kétszer ugyanazzal az eltolással $2a$ jobbra és $2b$ fel lépett. Ha $4$ balra és $6$ le vitte vissza az eredeti helyre, akkor $2a = 4 \\Rightarrow a = \\mathbf{2}$ és $2b = 6 \\Rightarrow b = \\mathbf{3}$.`,
      questionTypeBadge: 'Lépések visszafejtése',
    },
    {
      id: 'elt6-h-6',
      question: `Egy $3\\text{ cm}$ széles és $4\\text{ cm}$ magas téglalap alakú matricát sorozatban eltolunk jobbra úgy, hogy két szomszédos matrica között mindig $1{,}5\\text{ cm}$ üres hely legyen. Hány centiméterre van az $1.$ matrica bal széle az $5.$ matrica bal szélétől?`,
      options: ['$13{,}5\\text{ cm}$', '$16{,}5\\text{ cm}$', '$18\\text{ cm}$', '$22{,}5\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Egyetlen lépés (matrica szélessége + rés) $3 + 1{,}5 = 4{,}5\\text{ cm}$. Az $1.$-től az $5.$-ig $4$ ilyen eltolás történik: $4 \\cdot 4{,}5 = \\mathbf{18\\text{ cm}}$.`,
      questionTypeBadge: 'Ismételt eltolás',
    },
    {
      id: 'elt6-h-7',
      question: `Egy síkon egy $K$ kör sugara $4\\text{ cm}$. Eltoljuk a $K$ kört egy $6\\text{ cm}$ nagyságú eltolással, így kapjuk a $K'$ kört. Mekkora a két kör középpontjának távolsága, és hány közös pontja van a két körvonalnak?`,
      options: [
        'Távolság $6\\text{ cm}$, és $2$ közös pontjuk van',
        'Távolság $6\\text{ cm}$, és nincs közös pontjuk',
        'Távolság $10\\text{ cm}$, és $1$ közös pontjuk van',
        'Távolság $4\\text{ cm}$, és $2$ közös pontjuk van',
      ],
      correctAnswer: 0,
      explanation: `Az eltolás miatt $OO' = 6\\text{ cm}$. Mindkét kör sugara $4\\text{ cm}$, így a sugarak összege $4 + 4 = 8\\text{ cm} > 6\\text{ cm}$, különbsége $0 < 6\\text{ cm}$, ezért a két körvonal **$2$ pontban metszi egymást**.`,
      questionTypeBadge: 'Kör eltolása',
    },
    {
      id: 'elt6-h-8',
      question: `Egy $ABC$ derékszögű háromszögben $\\alpha = 32^\\circ$ és $\\gamma = 90^\\circ$. A háromszöget eltoljuk egy tetszőleges nem nulla eltolással $A'B'C'$ háromszögbe. Mennyi $\\beta' + \\gamma'$?`,
      options: ['$122^\\circ$', '$148^\\circ$', '$90^\\circ$', '$58^\\circ$'],
      correctAnswer: 1,
      explanation: `Az eredeti háromszögben $\\beta = 180^\\circ - 90^\\circ - 32^\\circ = 58^\\circ$. Eltolás után a szögek nem változnak: $\\beta' = 58^\\circ$ és $\\gamma' = 90^\\circ$, tehát $\\beta' + \\gamma' = 58^\\circ + 90^\\circ = \\mathbf{148^\\circ}$.`,
      questionTypeBadge: 'Szögek összege',
    },
    {
      id: 'elt6-h-9',
      question: `Melyik állítás **IGAZ** minden nem nulla síkbeli eltolásra?`,
      options: [
        'Megváltoztatja a sokszögek csúcsainak körüljárási sorrendjét.',
        'Minden egyenest önmagával párhuzamos egyenesbe visz át.',
        'Mindig van pontosan egy helyben maradó pontja.',
        'Kétszeresére növeli a szakaszok hosszát.',
      ],
      correctAnswer: 1,
      explanation: `Eltoláskor minden egyenes képe önmagával **párhuzamos** (különleges esetben önmaga, ha az egyenes iránya megegyezik az eltolás irányával). Nincs fixpontja, nem változtatja a hosszt és a körüljárási irányt sem.`,
      questionTypeBadge: 'Igaz–hamis',
    },
    {
      id: 'elt6-h-10',
      question: `Dávid két egyforma, $3\\text{ cm} \\times 4\\text{ cm}$-es téglalapot rajzolt a négyzethálóra: a másodikat az elsőből **$3$ jobbra és $4$ fel** eltolással kapta, majd a másodikat is eltolta **$3$ jobbra és $4$ fel** egy harmadik téglalapba. Ha az első téglalap átlója $5\\text{ cm}$, hány centiméterre van az első téglalap bal alsó csúcsa a harmadik téglalap bal alsó csúcsától (ha $1$ rácsegység $= 1\\text{ cm}$)?`,
      options: ['$7\\text{ cm}$', '$10\\text{ cm}$', '$14\\text{ cm}$', '$5\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Az $1.$ csúcstól a $2.$-ig $3$ jobbra és $4$ fel lépés egy $3$-$4$-$5$-ös derékszögű háromszöget ad (ahogy a $3\\times 4$-es téglalap $5\\text{ cm}$-es átlója is mutatja!). Kétszer ugyanez egy irányban $2 \\cdot 5 = \\mathbf{10\\text{ cm}}$.`,
      questionTypeBadge: 'Irány és távolság',
    },
  ],
  cheatSheets: [
    {
      title: 'Az eltolás meghatározása és tulajdonságai',
      items: [
        'Az eltolást egyértelműen megadja az **irány** és a **nagyság** (négyzethálón vízszintes és függőleges lépések).',
        '**Távolságtartó:** minden szakasz hossza változatlan marad ($A\'B\' = AB$).',
        '**Szögtartó:** minden szög ugyanakkora marad ($\\alpha\' = \\alpha$).',
        '**Egybevágó:** az eredeti és az eltolt alakzat egybevágó és azonos állású.',
      ],
    },
    {
      title: 'Párhuzamos szakaszok és elmozdulások',
      items: [
        'Minden pont ugyanannyit és ugyanabba az irányba lép: $AA\' = BB\' = CC\'$ és $AA\' \\parallel BB\' \\parallel CC\'$.',
        'A megfelelő oldalak párhuzamosak és egyenlők: $AB \\parallel A\'B\'$ és $AB = A\'B\'$.',
        'Nem nulla eltolásnál **nincs helyben maradó pont**!',
      ],
    },
    {
      title: 'Több eltolás összevonása és átfedés',
      items: [
        'Egymás utáni eltolásoknál azonos irányok **összeadódnak**, ellentétesek **kivonódnak**.',
        'Visszafelé minden irány megfordul (jobbra $\\leftrightarrow$ balra, fel $\\leftrightarrow$ le).',
        'Átfedés akkor van, ha az eltolás kisebb, mint az alakzat adott irányú mérete.',
      ],
    },
  ],
};
