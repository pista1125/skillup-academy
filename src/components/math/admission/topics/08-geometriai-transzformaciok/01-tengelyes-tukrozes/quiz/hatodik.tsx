import type { PracticeQuizSet } from '../../../../types';
import {
  AxialReflectionPrincipleFigure,
  CompassReflectionFigure,
  GridReflectionFigure,
  PolygonSymmetryAxesFigure,
} from '../figures';

/**
 * 8.1 Tengelyes tükrözés, tengelyes szimmetria – 6. osztályos kvíz ('6-osztaly').
 */
export const tengelyesQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'ttuk6-e-1',
      question: `Tengelyes tükrözés során a $P$ pontot a $t$ egyenesre tükrözzük, így kapjuk $P'$-t. Milyen szöget zár be a $PP'$ szakasz a $t$ tükörtengellyel (ha $P \\notin t$)?`,
      options: ['$45^\\circ$-os szöget', '$60^\\circ$-os szöget', '$90^\\circ$-os szöget (derékszöget)', '$180^\\circ$-os szöget'],
      correctAnswer: 2,
      explanation: `A tengelyes tükrözés definíciója szerint a $PP'$ összekötő szakasz **merőleges** a $t$ tükörtengelyre ($PP' \\perp t$), azaz $90^\\circ$-os szöget zár be vele.`,
      questionTypeBadge: 'Definíció',
      figure: (
        <AxialReflectionPrincipleFigure
          mode="point"
          hideImage
          hideRightAngleMark
          distanceLeftLabel="d"
          title="Milyen szögben találkozik a szakasz a tengellyel?"
          footer="A P pontból a t tükörtengelyhez húzott segédszakasz."
          ariaLabel="P pont és t tükörtengely egy szakasszal összekötve"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'ttuk6-e-2',
      question: `Mely pontok alkotják a $t$ egyenesre való tengelyes tükrözés **fixpontjait** (helyben maradó pontjait)?`,
      options: [
        'Egyedül a $t$ tengely egyik kiválasztott pontja',
        'A $t$ tükörtengely összes pontja',
        'A $t$ tengelyen kívüli pontok',
        'Nincs egyetlen fixpontja sem',
      ],
      correctAnswer: 1,
      explanation: `A $t$ tengelyen lévő minden pont távolsága $0$ a tengelytől, ezért tükörképük önmaguk ($F' = F$). Tehát a $t$ egyenes **összes pontja** fixpont.`,
      questionTypeBadge: 'Fixpontok',
    },
    {
      id: 'ttuk6-e-3',
      question: `Egy háromszög oldalai $5\\text{ cm}$, $7\\text{ cm}$ és $9\\text{ cm}$, legnagyobb szöge $96^\\circ$. Tükrözzük a háromszöget egy egyenesre! Mekkora lesz a tükörkép **leghosszabb oldala** és **legnagyobb szöge**?`,
      options: [
        '$4{,}5\\text{ cm}$ és $48^\\circ$',
        '$9\\text{ cm}$ és $84^\\circ$',
        '$9\\text{ cm}$ és $96^\\circ$',
        '$18\\text{ cm}$ és $96^\\circ$',
      ],
      correctAnswer: 2,
      explanation: `A tengelyes tükrözés **távolság- és szögtartó**, így sem a szakaszok hossza, sem a szögek nagysága nem változik: a leghosszabb oldal **$9\\text{ cm}$**, a legnagyobb szög **$96^\\circ$** marad.`,
      questionTypeBadge: 'Tulajdonságok',
    },
    {
      id: 'ttuk6-e-4',
      question: `Hány szimmetriatengelye van egy **egyenlő szárú, de nem szabályos** háromszögnek?`,
      options: ['$0$', '$1$', '$2$', '$3$'],
      correctAnswer: 1,
      explanation: `Az egyenlő szárú háromszögnek pontosan **$1$** szimmetriatengelye van: az alap felezőmerőlegese, amely átmegy a szárszög csúcsán.`,
      questionTypeBadge: 'Szimmetriatengelyek',
      figure: (
        <PolygonSymmetryAxesFigure
          shape="isosceles-triangle"
          showAxes={false}
          showRightAngles={false}
          title="Egyenlő szárú háromszög"
          ariaLabel="Egyenlő szárú háromszög szimmetriatengelyek nélkül"
          maxWidth={270}
        />
      ),
    },
    {
      id: 'ttuk6-e-5',
      question: `Az $A$ pont távolsága a $t$ tükörtengelytől $3{,}5\\text{ cm}$. Mekkora az $A$ pont és az $A'$ tükörképe közötti $AA'$ szakasz hossza?`,
      options: ['$1{,}75\\text{ cm}$', '$3{,}5\\text{ cm}$', '$7\\text{ cm}$', '$10{,}5\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A $t$ tengely felezi az $AA'$ szakaszt ($AT = TA' = 3{,}5\\text{ cm}$), így $AA' = 2 \\cdot 3{,}5 = \\mathbf{7\\text{ cm}}$.`,
      questionTypeBadge: 'Távolságszámítás',
    },
    {
      id: 'ttuk6-e-6',
      question: `Hány szimmetriatengelye van egy **három különböző oldalú** háromszögnek?`,
      options: ['$0$', '$1$', '$2$', '$3$'],
      correctAnswer: 0,
      explanation: `Ha egy háromszögnek három különböző hosszúságú oldala van, akkor nincs két egyenlő szára, ezért **$0$** szimmetriatengelye van.`,
      questionTypeBadge: 'Szimmetriatengelyek',
    },
    {
      id: 'ttuk6-e-7',
      question: `Az alábbi szerkesztési ábrán a $P$ pont $t$ tengelyre vonatkozó tükörképét szerkesztjük. Mit mérünk fel a körzővel a $T$ talppontból a merőleges túloldalára?`,
      options: [
        'Egy tetszőleges $1\\text{ cm}$-es szakaszt',
        'A $TP$ távolságot',
        'A $t$ tengely hosszát',
        'A $TP$ távolság felét',
      ],
      correctAnswer: 1,
      explanation: `A tengelyes tükörkép ugyanolyan messze van a tengelytől, mint az eredeti pont ($TP' = TP$), ezért a $T$ talppontból a **$TP$ távolságot** mérjük fel körzővel a túloldalra.`,
      questionTypeBadge: 'Szerkesztés',
      figure: (
        <CompassReflectionFigure
          hideImage
          title="Tükörkép szerkesztése"
          ariaLabel="P pontból t tengelyre állított merőleges és T talppont"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'ttuk6-e-8',
      question: `Hány szimmetriatengelye van egy **szabályos (egyenlő oldalú) háromszögnek**?`,
      options: ['$1$', '$2$', '$3$', '$6$'],
      correctAnswer: 2,
      explanation: `A szabályos háromszög mindhárom oldala egyenlő, így mindhárom oldalának felezőmerőlegese szimmetriatengely — összesen **$3$** darab.`,
      questionTypeBadge: 'Szimmetriatengelyek',
    },
    {
      id: 'ttuk6-e-9',
      question: `Az alábbi négyzethálón a kék $P$ pontot tükrözzük a ferde $t$ tengelyre. Melyik jelölt pont ($A, B, C$ vagy $D$) a helyes tükörkép?`,
      options: ['$A$', '$B$', '$C$', '$D$'],
      correctAnswer: 1,
      explanation: `A $P$ ponttól függőlegesen lefelé $3$ rácslépéssel érjük el a $t$ átlós tükörtengelyt. Mivel a $45^\\circ$-os átlós tükörtengely a függőleges irányt vízszintesbe fordítja, innen még $3$ rácslépést jobbra haladva a **$B$** pontba jutunk.`,
      questionTypeBadge: 'Ferde tükörtengely',
      figure: (
        <GridReflectionFigure
          cols={6}
          rows={6}
          axis={{ x1: 0.5, y1: 0.5, x2: 5.5, y2: 5.5 }}
          points={[{ x: 1, y: 4, label: 'P', dx: -12, dy: -6, tone: 'indigo' }]}
          candidatePoints={[
            { x: 4, y: 4, label: 'A', dx: 6, dy: -6, tone: 'emerald' },
            { x: 4, y: 1, label: 'B', dx: 6, dy: 12, tone: 'emerald' },
            { x: 3, y: 2, label: 'C', dx: 6, dy: 12, tone: 'emerald' },
            { x: 5, y: 1, label: 'D', dx: 6, dy: 12, tone: 'emerald' },
          ]}
          title="Melyik pont P tükörképe?"
          ariaLabel="Ferde t tengely négyzethálón P ponttal és A, B, C, D pontokkal"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'ttuk6-e-10',
      question: `Melyik síkidomnak van **legtöbb** szimmetriatengelye az alábbiak közül?`,
      options: ['Négyzet', 'Téglalap', 'Szabályos háromszög', 'Kör'],
      correctAnswer: 3,
      explanation: `A téglalapnak $2$, a szabályos háromszögnek $3$, a négyzetnek $4$, a **körnek** pedig **végtelen sok** szimmetriatengelye van.`,
      questionTypeBadge: 'Összehasonlítás',
    },
  ],
  medium: [
    {
      id: 'ttuk6-m-1',
      question: `A $P$ és $P'$ pontok egymás tükörképei a $t$ egyenesre, és $PP' = 9{,}4\\text{ cm}$. Mekkora a $P$ pont távolsága a $t$ tükörtengelytől?`,
      options: ['$4{,}2\\text{ cm}$', '$4{,}7\\text{ cm}$', '$9{,}4\\text{ cm}$', '$18{,}8\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A $t$ tengely merőlegesen **felezi** a $PP'$ szakaszt, tehát a $P$ pont távolsága a $t$ tengelytől $PT = \\frac{PP'}{2} = \\frac{9{,}4}{2} = \\mathbf{4{,}7\\text{ cm}}$.`,
      questionTypeBadge: 'Számítás',
    },
    {
      id: 'ttuk6-m-2',
      question: `Az $AB$ szakaszt tükrözzük a $t$ tengelyre, és tudjuk, hogy $A$ és $B$ a tengely különböző oldalain van, az $AB$ szakasz pedig az $M$ pontban metszi a $t$ tengelyt. Melyik állítás **IGAZ** a $t$ tengely és az $A'B'$ tükörképszakasz metszéspontjára?`,
      options: [
        'Az $A\'B\'$ szakasz nem metszi a $t$ tengelyt.',
        'Az $A\'B\'$ szakasz is pontosan az $M$ pontban metszi a $t$ tengelyt.',
        'Az $A\'B\'$ szakasz az $M$-től különböző pontban metszi a $t$ tengelyt.',
        'Az $A\'B\'$ szakasz párhuzamos a $t$ tengellyel.',
      ],
      correctAnswer: 1,
      explanation: `Mivel az $M$ pont rajta van a $t$ tükörtengelyen, $M$ **fixpont** ($M' = M$). Ezért a tükörkép $A'B'$ szakasz is pontosan áthalad az **$M$** ponton!`,
      questionTypeBadge: 'Fixpont alkalmazása',
    },
    {
      id: 'ttuk6-m-3',
      question: `Az alábbi négyzethálón a kék $ABC$ háromszög egyik csúcsa a $(1; 5)$, másik a $(3; 5)$, harmadik a $(2; 3)$ rácsponton van, a $t$ tükörtengely pedig a $(0; 1)$ és $(5; 6)$ pontokon átmenő átlós egyenes. Hol lesz a $(1; 5)$ csúcs tükörképe?`,
      options: ['$(4; 2)$ pontban', '$(5; 2)$ pontban', '$(4; 1)$ pontban', '$(2; 4)$ pontban'],
      correctAnswer: 0,
      explanation: `A $t$ tükörtengely a négyzetháló kockáinak átlóján halad végig ($1$-et jobbra, $1$-et fel lépéssel). A $(1; 5)$ pontból függőlegesen lefelé $3$ egységgel érjük el a tengely $(1; 2)$ rácspontját. Átlós ($45^\\circ$-os) tengely esetén a függőleges lépés vízszintesbe fordul, így innen jobbra $3$ egységet haladva a **$(4; 2)$** pontba jutunk!`,
      questionTypeBadge: 'Átlós tükrözés',
      figure: (
        <GridReflectionFigure
          cols={7}
          rows={6}
          axis={{ x1: 0, y1: 1, x2: 5, y2: 6 }}
          polygon={[
            [1, 5],
            [3, 5],
            [2, 3],
          ]}
          showImage={false}
          points={[{ x: 1, y: 5, label: 'A', dx: -12, dy: -6, tone: 'indigo' }]}
          title="Átlós tengely: hol lesz az A' pont?"
          ariaLabel="Háromszög az átlós t tengely felett négyzethálón"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'ttuk6-m-4',
      question: `Melyik számsorozat mutatja helyesen a következő síkidomok szimmetriatengelyeinek számát ebben a sorrendben: **három különböző oldalú háromszög; egyenlő szárú háromszög; téglalap; szabályos háromszög; négyzet**?`,
      options: ['$0, 1, 2, 3, 4$', '$0, 1, 4, 3, 2$', '$1, 2, 2, 3, 4$', '$0, 3, 2, 1, 4$'],
      correctAnswer: 0,
      explanation: `Sorban: három különböző oldalú háromszög ($0$), egyenlő szárú háromszög ($1$), téglalap ($2$), szabályos háromszög ($3$), négyzet ($4$). A sorozat: **$0, 1, 2, 3, 4$**.`,
      questionTypeBadge: 'Rendszerezés',
    },
    {
      id: 'ttuk6-m-5',
      question: `Egy téglalap két szomszédos oldala $6\\text{ cm}$ és $10\\text{ cm}$. Tükrözzük a téglalapot az egyik **rövidebb** oldalegyenesére! Mekkora lesz az eredeti téglalapból és tükörképéből összerakott nagy téglalap kerülete?`,
      options: ['$32\\text{ cm}$', '$52\\text{ cm}$', '$64\\text{ cm}$', '$44\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Ha a $6\\text{ cm}$-es rövidebb oldalegyenesre tükrözzük, két $10\\text{ cm}$-es oldal kerül egymás folytatásába, így egy $20\\text{ cm} \\times 6\\text{ cm}$-es téglalap keletkezik. Ennek kerülete $2 \\cdot (20 + 6) = \\mathbf{52\\text{ cm}}$.`,
      questionTypeBadge: 'Kerület tükrözéssel',
    },
    {
      id: 'ttuk6-m-6',
      question: `Adott két különböző pont, $A$ és $B$. Hány olyan egyenes létezik a síkon, amelyre az $A$ pont tükörképe **pontosan a $B$ pont**?`,
      options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
      correctAnswer: 1,
      explanation: `Ha $A$ tükörképe $B$, akkor a tükörtengelynek merőlegesnek kell lennie az $AB$ szakaszra és át kell mennie az $AB$ felezőpontján — ez pontosan az $AB$ szakasz **felezőmerőlegese**, amiből egyetlen egy van ($1$).`,
      questionTypeBadge: 'Tengely keresése',
    },
    {
      id: 'ttuk6-m-7',
      question: `Egy tengelyesen szimmetrikus ötszög kerülete $38\\text{ cm}$. A szimmetriatengely átmegy az $A$ csúcson és merőlegesen felezi a szemközti $CD$ oldalt. Tudjuk, hogy $AB = 9\\text{ cm}$, $BC = 6\\text{ cm}$. Mekkora a $CD$ oldal hossza?`,
      options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$10\\text{ cm}$', '$15\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A szimmetria miatt $AE = AB = 9\\text{ cm}$ és $ED = BC = 6\\text{ cm}$. A négy ismert oldal összege $9 + 9 + 6 + 6 = 30\\text{ cm}$, így a maradék $CD$ oldal hossza $38 - 30 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Szimmetria és kerület',
    },
    {
      id: 'ttuk6-m-8',
      question: `Egy háromszög oldalai $6\\text{ cm}$, $8\\text{ cm}$ és $10\\text{ cm}$. Tükrözzük egy adott egyenesre. Mennyi lesz a tükörkép háromszög **területe**, ha az eredeti háromszög derékszögű ($6\\text{ cm}$ és $8\\text{ cm}$ a két befogó)?`,
      options: ['$12\\text{ cm}^2$', '$24\\text{ cm}^2$', '$30\\text{ cm}^2$', '$48\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A tengelyes tükrözés távolság- és szögtartó, így az alakzat területe sem változik! A derékszögű háromszög területe $\\frac{6 \\cdot 8}{2} = \\mathbf{24\\text{ cm}^2}$, és ugyanennyi a tükörkép területe is.`,
      questionTypeBadge: 'Területmegőrzés',
    },
    {
      id: 'ttuk6-m-9',
      question: `Az $e$ egyenes merőleges a $t$ tükörtengelyre. Mi lesz az $e$ egyenes tükörképe a $t$ tengelyre?`,
      options: [
        'Egy az $e$-vel párhuzamos, de tőle különböző egyenes',
        'Maga az $e$ egyenes (önmagába megy át)',
        'Maga a $t$ tengely',
        'Egy az $e$-re merőleges egyenes',
      ],
      correctAnswer: 1,
      explanation: `Ha az $e$ egyenes merőleges a $t$ tengelyre, akkor minden $P \\in e$ pontból a $t$-re bocsátott merőleges egyenes maga az $e$, tehát $P'$ is rajta van az $e$ egyenesen. Így **$e$ önmagába megy át**!`,
      questionTypeBadge: 'Fixegyenesek',
    },
    {
      id: 'ttuk6-m-10',
      question: `Melyik állítás **HAMIS** a tengelyes tükrözéssel kapcsolatban?`,
      options: [
        'Ha egy szakasz párhuzamos a tükörtengellyel, akkor a tükörképe is párhuzamos a tengellyel.',
        'Ha egy alakzatnak pontosan $1$ szimmetriatengelye van, akkor nem lehet négyzet.',
        'Egy $40^\\circ$-os szög tükörképe lehet $50^\\circ$-os is, ha ferde a tengely.',
        'A tükörtengely pontjai helyben maradnak.',
      ],
      correctAnswer: 2,
      explanation: `A tengelyes tükrözés **mindig szögtartó**, függetlenül a tengely helyzetétől! Egy $40^\\circ$-os szög tükörképe mindig pontosan **$40^\\circ$** marad.`,
      questionTypeBadge: 'Igaz–hamis',
    },
  ],
  hard: [
    {
      id: 'ttuk6-h-1',
      question: `Egy kör középpontja $O$, sugara $4\\text{ cm}$. A $t$ tükörtengely távolsága az $O$ ponttól $6\\text{ cm}$. Tükrözzük a kört a $t$ tengelyre, így kapjuk a tükörkép $O'$ középpontú kört! Mekkora a két kör középpontjának ($O$ és $O'$) távolsága, és metszik-e egymást a körök?`,
      options: [
        '$OO\' = 12\\text{ cm}$, nem metszik egymást',
        '$OO\' = 12\\text{ cm}$, $2$ pontban metszik egymást',
        '$OO\' = 6\\text{ cm}$, érintik egymást',
        '$OO\' = 8\\text{ cm}$, $2$ pontban metszik egymást',
      ],
      correctAnswer: 0,
      explanation: `Az $O$ pont $6\\text{ cm}$-re van $t$-től, így $O'$ szintén $6\\text{ cm}$-re van a túloldalon, vagyis $OO' = 6 + 6 = \\mathbf{12\\text{ cm}}$. Mivel a körök sugara $4\\text{ cm}$, a tengelyt nem is érik el ($4 < 6$), két külön oldalon maradnak, így **nem metszik egymást** (a két sugár összege $4 + 4 = 8 < 12$).`,
      questionTypeBadge: 'Kör tükrözése',
    },
    {
      id: 'ttuk6-h-2',
      question: `Egy $A$, $B$, $C$ csúcsú háromszögben a $t$ tükörtengely pontosan áthalad az $A$ csúcson, és nem merőleges az $AB$ oldalra. Az $ABC$ háromszög kerülete $22\\text{ cm}$, az $AB$ oldal hossza $7\\text{ cm}$. Tükrözzük a háromszöget a $t$ tengelyre, így kapjuk az $AB'C'$ háromszöget. Mennyi a két háromszög kerületének összege?`,
      options: ['$22\\text{ cm}$', '$35\\text{ cm}$', '$44\\text{ cm}$', '$30\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A tengelyes tükrözés távolságtartó, ezért a tükörkép háromszög kerülete pontosan ugyanannyi, mint az eredetié ($22\\text{ cm}$). A két háromszög kerületének összege tehát $22 + 22 = \\mathbf{44\\text{ cm}}$.`,
      questionTypeBadge: 'Kerületösszeg',
    },
    {
      id: 'ttuk6-h-3',
      question: `Adott egy $t$ egyenes, és annak ugyanazon az oldalán két pont, $P$ és $Q$. A $P$ pont $t$-re vonatkozó tükörképe $P'$. A $t$ egyenes melyik $M$ pontja esetén lesz a $PM + MQ$ úthossz a **legrövidebb**?`,
      options: [
        'Ahol $PM$ merőleges $t$-re',
        'Ahol $M$ a $P\'Q$ szakasz és a $t$ tengely metszéspontja',
        'Ahol $M$ felezi a $P$ és $Q$ merőleges talppontjai közötti szakaszt',
        'Minden $M$ pontra ugyanakkora az úthossz',
      ],
      correctAnswer: 1,
      explanation: `A tükrözés miatt $PM = P'M$ minden $M \\in t$ pontra! Így $PM + MQ = P'M + MQ$, ami pontosan akkor a legrövidebb, ha a $P'$, $M$, $Q$ pontok **egy egyenesre** esnek — vagyis $M$ a **$P'Q$ szakasz és a $t$ tengely metszéspontja**!`,
      questionTypeBadge: 'Legrövidebb út (Hérón)',
    },
    {
      id: 'ttuk6-h-4',
      question: `Egy $P$ pontot először tükrözünk a $t_1$ függőleges egyenesre ($P_1$), majd $P_1$-et tükrözzük a $t_1$-gyel párhuzamos, attól $5\\text{ cm}$-re jobbra lévő $t_2$ egyenesre ($P_2$). Ha $P$ a $t_1$ tengelytől $2\\text{ cm}$-re balra volt, milyen messze van egymástól $P$ és $P_2$?`,
      options: ['$4\\text{ cm}$', '$7\\text{ cm}$', '$10\\text{ cm}$', '$14\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `1. lépés: $P$ $2\\text{ cm}$-re van $t_1$-től balra $\\Rightarrow P_1$ $2\\text{ cm}$-re van $t_1$-től jobbra.
2. lépés: Mivel $t_2$ $5\\text{ cm}$-re van $t_1$-től jobbra, $P_1$ távolsága $t_2$-től $5 - 2 = 3\\text{ cm}$ balra $\\Rightarrow P_2$ $3\\text{ cm}$-re van $t_2$-től jobbra, vagyis $t_1$-től $5 + 3 = 8\\text{ cm}$-re jobbra!
Mivel $P$ $2\\text{ cm}$-re volt $t_1$-től balra, a $P$ és $P_2$ távolsága $2 + 8 = \\mathbf{10\\text{ cm}}$ (mindig a párhuzamos tengelyek távolságának kétszerese!).`,
      questionTypeBadge: 'Kettős tükrözés',
    },
    {
      id: 'ttuk6-h-5',
      question: `Hány szimmetriatengelye van az alábbi négy síkidomnak **összesen**: egy $5\\text{ cm}$ oldalú négyzet; egy $3\\text{ cm} \\times 7\\text{ cm}$-es téglalap; egy $4\\text{ cm}, 4\\text{ cm}, 6\\text{ cm}$ oldalú háromszög; egy $6\\text{ cm}$ oldalú szabályos háromszög?`,
      options: ['$8$', '$9$', '$10$', '$11$'],
      correctAnswer: 2,
      explanation: `Négyzet: $4$, téglalap ($3 \\neq 7$): $2$, egyenlő szárú háromszög ($4, 4, 6$): $1$, szabályos háromszög: $3$. Összesen: $4 + 2 + 1 + 3 = \\mathbf{10}$.`,
      questionTypeBadge: 'Összesítés',
    },
    {
      id: 'ttuk6-h-6',
      question: `Egy analóg óra pontosan **$2$ órát** mutat (a nagymutató a $12$-esen, a kismutató a $2$-esen áll). Ha az óralapot tükrözzük a $12$–$6$ függőleges átmérőre, hány órát mutat a tükörkép?`,
      options: ['$10$ órát', '$8$ órát', '$2$ órát', '$4$ órát'],
      correctAnswer: 0,
      explanation: `A $12$–$6$ átmérő függőleges szimmetriatengely: a $12$-es helyben marad (nagymutató marad a $12$-esen), a $2$-es szám pedig átkerül a másik oldalra a **$10$-es** helyére! Tehát a tükörkép **$10$ órát** mutat.`,
      questionTypeBadge: 'Óra a tükörben',
    },
    {
      id: 'ttuk6-h-7',
      question: `Egy $t$ egyenesre tükröztük az $ABC$ háromszöget. Tudjuk, hogy az $A$ pont fixpont ($A' = A$), $BC = 6\\text{ cm}$, és a $B$ pont távolsága a $t$ tengelytől $2{,}5\\text{ cm}$. Melyik állítás **BIZTOSAN IGAZ** az alábbiak közül?`,
      options: [
        'A $C$ pont is a $t$ tengelyen van.',
        'A $BB\'$ szakasz hossza $5\\text{ cm}$, és $B\'C\' = 6\\text{ cm}$.',
        'Az $ABC$ háromszög egyenlő szárú.',
        'A $CC\'$ szakasz hossza is $5\\text{ cm}$.',
      ],
      correctAnswer: 1,
      explanation: `Mivel $B$ távolsága $t$-től $2{,}5\\text{ cm}$, a tükörképpel vett távolsága $BB' = 2 \\cdot 2{,}5 = 5\\text{ cm}$. A távolságtartás miatt $B'C' = BC = 6\\text{ cm}$. A $C$ pont távolságát és az $AC$ hosszát viszont nem ismerjük.`,
      questionTypeBadge: 'Következtetés',
    },
    {
      id: 'ttuk6-h-8',
      question: `Egy négyzet alakú papírlapot először az egyik átlója mentén félbehajtunk, majd újra félbehajtjuk úgy, hogy a négy eredeti csúcs pontosan fedje egymást (így egy kisebb derékszögű háromszöget kapunk). Ha a papír középpontjában lévő derékszögű csúcsból egyetlen egyenes vágással levágunk egy kis háromszöget, milyen alakú **nyílás** lesz a kinyitott papír közepén?`,
      options: ['Háromszög', 'Négyzet (csúcsára állított négyzet)', 'Kör', 'Hatszög'],
      correctAnswer: 1,
      explanation: `A kétszeri hajtás két merőleges szimmetriatengelyt ad a középpontban. Egyetlen egyenes vágás a középponti saroknál $4$-szer tükröződik a két tengelyre, így középen egy szimmetrikus **$4$ oldalú** nyílás keletkezik: egy csúcsára állított **négyzet**!`,
      questionTypeBadge: 'Papírhajtogatás',
    },
    {
      id: 'ttuk6-h-9',
      question: `Egy $A(2; 4)$ és $B(6; 4)$ pont közötti szakaszt négyzethálón nézünk (az első szám a vízszintes, a második a függőleges rácsvonal sorszáma). Melyik függőleges egyenes lesz az $AB$ szakasz **szimmetriatengelye**?`,
      options: [
        'Az $1$-es függőleges rácsvonal',
        'A $2$-es függőleges rácsvonal',
        'A $4$-es függőleges rácsvonal',
        'A $6$-os függőleges rácsvonal',
      ],
      correctAnswer: 2,
      explanation: `Az $AB$ szakasz két végpontja a $2$-es és a $6$-os függőleges vonalon van. A szimmetriatengelynek pontosan félúton, a $\\frac{2 + 6}{2} = \\mathbf{4}$-es függőleges rácsvonalon kell áthaladnia (merőlegesen a vízszintes $AB$ szakaszra)!`,
      questionTypeBadge: 'Tengely megkeresése',
    },
    {
      id: 'ttuk6-h-10',
      question: `Egy $60^\\circ$-os és egy $80^\\circ$-os belső szöggel rendelkező háromszöget tükrözünk egy egyenesre. Mekkora lesz a tükörkép háromszög **harmadik** belső szöge?`,
      options: ['$20^\\circ$', '$40^\\circ$', '$60^\\circ$', '$140^\\circ$'],
      correctAnswer: 1,
      explanation: `A háromszög harmadik belső szöge $180^\\circ - (60^\\circ + 80^\\circ) = 40^\\circ$. Mivel a tengelyes tükrözés **szögtartó**, a tükörkép harmadik belső szöge is pontosan **$40^\\circ$**.`,
      questionTypeBadge: 'Szögszámítás',
    },
  ],
  cheatSheets: [
    {
      title: 'Tengelyes tükrözés tulajdonságai',
      items: [
        'Ha $P \\notin t$, akkor $PP\' \\perp t$ és a $t$ tengely **felezi** a $PP\'$ szakaszt ($PT = TP\'$).',
        '**Fixpontok:** a $t$ tükörtengely összes pontja ($F\' = F$).',
        '**Távolság- és szögtartó:** a szakaszok hossza, a szögek nagysága és a terület változatlan.',
      ],
    },
    {
      title: 'Szerkesztés körzővel és vonalzóval',
      items: [
        '1. Állíts **merőlegest** $P$-ből a $t$ tengelyre (talppont: $T$).',
        '2. Mérd át körzővel a $TP$ távolságot a $t$ tengely túloldalára ($TP\' = TP$).',
      ],
    },
    {
      title: 'Szimmetriatengelyek száma (6. o.)',
      items: [
        'Általános háromszög: **$0$** | Egyenlő szárú háromszög: **$1$** | Szabályos háromszög: **$3$**',
        'Téglalap (nem négyzet): **$2$** | Négyzet: **$4$** | Kör: **végtelen sok**',
      ],
    },
  ],
};
