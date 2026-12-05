import type { PracticeQuizSet } from '../../../../types';
import {
  AxialReflectionPrincipleFigure,
  GridReflectionFigure,
  PolygonSymmetryAxesFigure,
  SymmetricLettersFigure,
} from '../figures';

/**
 * 8.1 Tengelyes tükrözés, tengelyes szimmetria – 4. osztályos kvíz ('8-osztaly').
 */
export const tengelyesQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'ttuk4-e-1',
      question: `Az alábbi nyomtatott nagybetűk közül melyik **tengelyesen szimmetrikus**?`,
      options: ['F', 'L', 'A', 'R'],
      correctAnswer: 2,
      explanation: `Az **A** betűt függőlegesen félbe lehet hajtani úgy, hogy a két oldala pontosan fedje egymást. Az F, az L és az R betűnek nincs szimmetriatengelye.`,
      questionTypeBadge: 'Betűk szimmetriája',
      figure: (
        <SymmetricLettersFigure
          letters={['F', 'L', 'A', 'R']}
          showAxes={false}
          title="Melyik betű szimmetrikus?"
          ariaLabel="Négy nyomtatott nagybetű: F, L, A, R"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'ttuk4-e-2',
      question: `Melyik hétköznapi jelenség hasonlít leginkább a **tengelyes tükrözésre**?`,
      options: [
        'Egy autó egyenes úton előre gurul',
        'A nyugodt tó vizében megjelenő tájkép',
        'A szélmalom lapátjainak körbeforgása',
        'Egy fénykép kinagyítása fénymásolón',
      ],
      correctAnswer: 1,
      explanation: `A tó vízszintes vízfelülete tükörtengelyként működik, a vízben látható kép pedig a felette lévő táj **tükörképe**.`,
      questionTypeBadge: 'Mindennapi szimmetria',
    },
    {
      id: 'ttuk4-e-3',
      question: `Hány **szimmetriatengelye** van a négyzetnek?`,
      options: ['$1$', '$2$', '$4$', '$8$'],
      correctAnswer: 2,
      explanation: `A négyzetnek **$4$ szimmetriatengelye** van: kettő a szemközti oldalak felezőpontjait köti össze, kettő pedig a két átlója.`,
      questionTypeBadge: 'Síkidomok szimmetriája',
      figure: (
        <PolygonSymmetryAxesFigure
          shape="square"
          showAxes={false}
          showRightAngles={false}
          title="Négyzet"
          ariaLabel="Egy négyzet szimmetriatengelyek nélkül"
          maxWidth={270}
        />
      ),
    },
    {
      id: 'ttuk4-e-4',
      question: `Melyik nyomtatott nagybetűnek **nincs** egyetlen szimmetriatengelye sem?`,
      options: ['M', 'T', 'N', 'V'],
      correctAnswer: 2,
      explanation: `Az M, a T és a V betű függőleges tengelyre szimmetrikus. Az **N** betűt sem függőlegesen, sem vízszintesen nem lehet úgy félbehajtani, hogy fedje önmagát.`,
      questionTypeBadge: 'Betűk szimmetriája',
      figure: (
        <SymmetricLettersFigure
          letters={['M', 'T', 'N', 'V']}
          showAxes={false}
          title="Melyik betűnek nincs szimmetriatengelye?"
          ariaLabel="Négy nyomtatott nagybetű: M, T, N, V"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'ttuk4-e-5',
      question: `A $P$ pontot tükrözzük a $t$ tükörtengelyre. Ha a $P$ pont **rajta van** a $t$ tengelyen, hova kerül a $P'$ tükörképe?`,
      options: [
        'A $t$ tengelytől $1$ egységre jobbra',
        'Pontosan ugyanoda, ahol $P$ van (helyben marad)',
        'A $t$ tengely túlsó végére',
        'A $t$ tengelytől $2$ egységre balra',
      ],
      correctAnswer: 1,
      explanation: `Mivel a pont távolsága a tengelytől $0$, a tükörképe is $0$ távolságra lesz — tehát **a tengelyen lévő pont helyben marad**.`,
      questionTypeBadge: 'Tükörképtulajdonság',
    },
    {
      id: 'ttuk4-e-6',
      question: `Melyik síkidomnak van **pontosan $2$** szimmetriatengelye?`,
      options: ['A négyzetnek', 'A körnek', 'A téglalapnak (amely nem négyzet)', 'Egy három különböző oldalú háromszögnek'],
      correctAnswer: 2,
      explanation: `A nem négyzet téglalapnak **$2$** szimmetriatengelye van: a két szemközti oldal felezőpontjait összekötő egyenesek (az átlója nem szimmetriatengely!).`,
      questionTypeBadge: 'Síkidomok szimmetriája',
    },
    {
      id: 'ttuk4-e-7',
      question: `Az alábbi ábrán egy $P$ pontot látsz a függőleges $t$ tükörtengelytől balra. Melyik jelölt pont ($A, B, C$ vagy $D$) a $P$ pont **tükörképe** a $t$ tengelyre?`,
      options: ['$A$', '$B$', '$C$', '$D$'],
      correctAnswer: 1,
      explanation: `A $P$ pont $3$ egységre van balra a $t$ tengelytől és a $4$-es sorban áll. A tükörképe ugyanabban a sorban, $3$ egységre jobbra található: ez a **$B$** pont.`,
      questionTypeBadge: 'Négyzethálós tükrözés',
      figure: (
        <GridReflectionFigure
          cols={9}
          rows={6}
          axis={{ x1: 4, y1: 0, x2: 4, y2: 6 }}
          points={[{ x: 1, y: 4, label: 'P', dx: -14, dy: -6, tone: 'indigo' }]}
          candidatePoints={[
            { x: 6, y: 4, label: 'A', dx: 6, dy: -8, tone: 'emerald' },
            { x: 7, y: 4, label: 'B', dx: 6, dy: -8, tone: 'emerald' },
            { x: 7, y: 2, label: 'C', dx: 6, dy: -8, tone: 'emerald' },
            { x: 5, y: 4, label: 'D', dx: 6, dy: -8, tone: 'emerald' },
          ]}
          title="Melyik pont P tükörképe?"
          ariaLabel="Négyzetháló P ponttal és A, B, C, D jelöltpontokkal a t tengely jobb oldalán"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'ttuk4-e-8',
      question: `Egy $6\\text{ cm}$ hosszú szakaszt tükrözünk egy egyenesre. Milyen hosszú lesz a tükörképe?`,
      options: ['$3\\text{ cm}$', '$6\\text{ cm}$', '$12\\text{ cm}$', 'Attól függ, milyen messze van a tengelytől'],
      correctAnswer: 1,
      explanation: `A tengelyes tükrözés során az alakzat mérete nem változik, ezért a szakasz tükörképe is pontosan **$6\\text{ cm}$** hosszú lesz.`,
      questionTypeBadge: 'Mérettartás',
    },
    {
      id: 'ttuk4-e-9',
      question: `Hány szimmetriatengelye van egy **körnek**?`,
      options: ['$1$', '$2$', '$4$', 'Végtelen sok'],
      correctAnswer: 3,
      explanation: `A kör középpontján átmenő **minden egyes** egyenes szimmetriatengelye a körnek, tehát **végtelen sok** szimmetriatengelye van.`,
      questionTypeBadge: 'Síkidomok szimmetriája',
      figure: (
        <PolygonSymmetryAxesFigure
          shape="circle"
          showAxes={false}
          showRightAngles={false}
          title="Kör"
          ariaLabel="Körvonal a középpontjával"
          maxWidth={260}
        />
      ),
    },
    {
      id: 'ttuk4-e-10',
      question: `Melyik nyomtatott nagybetűnek van **vízszintes** szimmetriatengelye?`,
      options: ['E', 'M', 'T', 'V'],
      correctAnswer: 0,
      explanation: `Az **E** betű felső és alsó fele vízszintesen félbehajtva pontosan fedi egymást. Az M, a T és a V csak függőleges tengelyre szimmetrikus.`,
      questionTypeBadge: 'Betűk szimmetriája',
    },
  ],
  medium: [
    {
      id: 'ttuk4-m-1',
      question: `Az alábbi betűk közül hány olyan van, amelyiknek **pontosan $2$** szimmetriatengelye van: **A, H, I, L, O, T, X**?`,
      options: ['$2$ darab', '$3$ darab', '$4$ darab', '$5$ darab'],
      correctAnswer: 2,
      explanation: `Vizsgáljuk meg őket egyesével:
- **A, T**: $1$ szimmetriatengely (függőleges).
- **L**: $0$ szimmetriatengely.
- **H, I, O, X**: mindegyiknek van függőleges és vízszintes szimmetriatengelye is ($2$ db).
Összesen **$4$** ilyen betű van.`,
      questionTypeBadge: 'Betűk szimmetriája',
    },
    {
      id: 'ttuk4-m-2',
      question: `Az ábrán egy $P$ pontot látunk a $t$ tükörtengelytől balra $4\\text{ cm}$ távolságra. Milyen messze lesz egymástól a $P$ pont és a $P'$ tükörképe?`,
      options: ['$2\\text{ cm}$', '$4\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A $P$ pont $4\\text{ cm}$-re van a tengelytől balra, a $P'$ tükörképe pedig $4\\text{ cm}$-re jobbra, így a két pont távolsága $4 + 4 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Távolság a tengelytől',
      figure: (
        <AxialReflectionPrincipleFigure
          mode="point"
          distanceLeftLabel="4 cm"
          distanceRightLabel="?"
          title="P és P' távolsága"
          ariaLabel="P pont 4 cm távolságra a t tengelytől, a P' tükörkép távolsága kérdéses"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'ttuk4-m-3',
      question: `A négyzethálón adott a **vízszintes** $t$ tükörtengely és felette a $K$ pont. Melyik jelölt pont ($A, B, C$ vagy $D$) a $K$ pont tükörképe a $t$ tengelyre?`,
      options: ['$A$', '$B$', '$C$', '$D$'],
      correctAnswer: 2,
      explanation: `A $K$ pont $2$ egységre van a vízszintes $t$ tengely **felett** a $4$-es oszlopban. A tükörképe ugyanabban az oszlopban, $2$ egységre a $t$ tengely **alatt** van: ez a **$C$** pont.`,
      questionTypeBadge: 'Vízszintes tengely',
      figure: (
        <GridReflectionFigure
          cols={8}
          rows={6}
          axis={{ x1: 0, y1: 3, x2: 8, y2: 3 }}
          points={[{ x: 4, y: 5, label: 'K', dx: 8, dy: -6, tone: 'indigo' }]}
          candidatePoints={[
            { x: 4, y: 2, label: 'A', dx: 8, dy: 4, tone: 'emerald' },
            { x: 3, y: 1, label: 'B', dx: -14, dy: 4, tone: 'emerald' },
            { x: 4, y: 1, label: 'C', dx: 8, dy: 4, tone: 'emerald' },
            { x: 5, y: 1, label: 'D', dx: 8, dy: 4, tone: 'emerald' },
          ]}
          title="Tükrözés vízszintes tengelyre"
          ariaLabel="K pont a vízszintes t tengely felett, alatta A, B, C, D pontok"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'ttuk4-m-4',
      question: `Egy nyomtatott **8**-as számjegyet (amelynek a felső és alsó karikája egyforma) felírunk egy papírra. Hány szimmetriatengelye van?`,
      options: ['$0$', '$1$', '$2$', '$4$'],
      correctAnswer: 2,
      explanation: `A szabályos **8**-as számjegy függőlegesen is és vízszintesen is pontosan félbehajtható, tehát **$2$** szimmetriatengelye van.`,
      questionTypeBadge: 'Számjegyek szimmetriája',
    },
    {
      id: 'ttuk4-m-5',
      question: `Egy óra kijelzőjén a digitális **10:01** időpont látható szimmetrikus számjegyekkel. Melyik az a digitális időpont az alábbiak közül, amelyik **függőleges tengelyre** szimmetrikus tükörképet ad (mintha kétjegyű-kétjegyű szimmetrikus írás lenne, ahol a kettőspont a tengelyen van)?`,
      options: ['12:21', '13:31', '15:51', '20:05'],
      correctAnswer: 3,
      explanation: `A **2** tükörképe függőleges tengelyre az **5** (digitális hét-szegmenses kijelzőn!), a **0** tükörképe pedig önmaga (**0**). Ezért a **20:05** bal és jobb oldala egymás függőleges tükörképe (míg a 12:21-ben a 2 tükörképe 5 lenne, nem 2; a 3-as tükörképe pedig fordított E).`,
      questionTypeBadge: 'Játékos szimmetria',
    },
    {
      id: 'ttuk4-m-6',
      question: `Az alábbi négyzethálón egy **átlós** $t$ tükörtengelyt és egy $P$ pontot látsz. Melyik jelölt pont ($A, B, C$ vagy $D$) a $P$ pont tükörképe?`,
      options: ['$A$', '$B$', '$C$', '$D$'],
      correctAnswer: 2,
      explanation: `A $P$ pontból függőlegesen lefelé $2$ egységgel érjük el a $t$ tengelyt. Az átlós $45^\\circ$-os tengelynél a függőleges irány vízszintesbe fordul, így a tengelytől $2$ egységet jobbra lépve a **$C$** pontba jutunk.`,
      questionTypeBadge: 'Átlós tükörtengely',
      figure: (
        <GridReflectionFigure
          cols={6}
          rows={6}
          axis={{ x1: 0.5, y1: 0.5, x2: 5.5, y2: 5.5 }}
          points={[{ x: 2, y: 4, label: 'P', dx: -14, dy: -6, tone: 'indigo' }]}
          candidatePoints={[
            { x: 4, y: 4, label: 'A', dx: 6, dy: -6, tone: 'emerald' },
            { x: 3, y: 1, label: 'B', dx: 6, dy: 12, tone: 'emerald' },
            { x: 4, y: 2, label: 'C', dx: 8, dy: 4, tone: 'emerald' },
            { x: 2, y: 0, label: 'D', dx: 8, dy: -4, tone: 'emerald' },
          ]}
          title="Melyik pont P tükörképe az átlós t tengelyre?"
          ariaLabel="Átlós t tengely négyzethálón P ponttal és A, B, C, D jelöltekkel"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'ttuk4-m-7',
      question: `Egy téglalap kerülete $24\\text{ cm}$, egyik oldala $8\\text{ cm}$. Hány **szimmetriatengelye** van ennek a téglalapnak?`,
      options: ['$1$', '$2$', '$4$', '$0$'],
      correctAnswer: 1,
      explanation: `A téglalap két szomszédos oldalának összege $24 : 2 = 12\\text{ cm}$, így a másik oldala $12 - 8 = 4\\text{ cm}$. Mivel $8 \\neq 4$, ez nem négyzet, tehát pontosan **$2$ szimmetriatengelye** van.`,
      questionTypeBadge: 'Szöveges geometria',
    },
    {
      id: 'ttuk4-m-8',
      question: `Egy háromszög minden oldala $7\\text{ cm}$ hosszú. Hány szimmetriatengelye van ennek a háromszögnek?`,
      options: ['$0$', '$1$', '$2$', '$3$'],
      correctAnswer: 3,
      explanation: `Mivel mindhárom oldala egyenlő ($7\\text{ cm}$), ez egy **szabályos háromszög**, amelynek mindhárom csúcsán át húzható egy-egy szimmetriatengely — összesen **$3$** darab.`,
      questionTypeBadge: 'Háromszög szimmetriája',
      figure: (
        <PolygonSymmetryAxesFigure
          shape="equilateral-triangle"
          showAxes={false}
          showRightAngles={false}
          title="Egyenlő oldalú háromszög"
          ariaLabel="Három egyenlő oldalú háromszög szimmetriatengelyek nélkül"
          maxWidth={270}
        />
      ),
    },
    {
      id: 'ttuk4-m-9',
      question: `A négyzethálón egy háromszög egyik csúcsa $2$ egységre, a második $5$ egységre van a függőleges $t$ tengelytől balra, a harmadik csúcsa pedig **rajta fekszik** a $t$ tengelyen. A három tükörkép-csúcs közül hány kerül a tengelytől **jobbra**?`,
      options: ['$0$', '$1$', '$2$', '$3$'],
      correctAnswer: 2,
      explanation: `A tengelytől balra lévő $2$ csúcs tükörképe a tengelytől **jobbra** kerül. A tengelyen fekvő harmadik csúcs viszont helyben marad (továbbra is a tengelyen lesz). Így pontosan **$2$** csúcs kerül jobbra.`,
      questionTypeBadge: 'Tükrözés tulajdonsága',
    },
    {
      id: 'ttuk4-m-10',
      question: `Melyik állítás **HAMIS** a tengelyes tükrözésre?`,
      options: [
        'Egy $10\\text{ cm}$-es szakasz tükörképe is $10\\text{ cm}$ hosszú.',
        'A téglalap két átlója a téglalap szimmetriatengelye.',
        'A tükörtengelyen lévő pontok helyben maradnak.',
        'A négyzetnek $4$ szimmetriatengelye van.',
      ],
      correctAnswer: 1,
      explanation: `A nem négyzet téglalap átlója mentén félbehajtva a lapot a csúcsok **nem** fedik egymást, tehát az átló **nem** szimmetriatengelye a téglalapnak!`,
      questionTypeBadge: 'Igaz–hamis',
    },
  ],
  hard: [
    {
      id: 'ttuk4-h-1',
      question: `Egy téglalapot rárajzoltunk a négyzethálóra úgy, hogy a téglalap bal oldali éle $2$ egységre van a függőleges $t$ tükörtengelytől balra, a jobb oldali éle pedig $3$ egységre van a $t$ tengelytől jobbra. Ha az egész téglalapot tükrözzük a $t$ tengelyre, mekkora lesz az **eredeti téglalap és a tükörképe által együttesen lefedett sáv** szélessége?`,
      options: ['$5$ egység', '$6$ egység', '$8$ egység', '$10$ egység'],
      correctAnswer: 1,
      explanation: `A jobb oldali él ($3$ egységre jobbra) tükörképe **$3$ egységre balra** kerül! A bal oldali él ($2$ egységre balra) tükörképe $2$ egységre jobbra kerül, ami az eredetin belül marad. Így az egyesített alakzat $3$ egységre balra és $3$ egységre jobbra ér el a tengelytől: szélessége $3 + 3 = \\mathbf{6}$ egység.`,
      questionTypeBadge: 'Átfedő tükrözés',
    },
    {
      id: 'ttuk4-h-2',
      question: `Nézd meg a négyzethálón a kék $ABC$ háromszöget és a függőleges $t$ tengelyt! A tükörképe az $A'B'C'$ háromszög. Hány egységre van egymástól a $B$ csúcs és a $B'$ tükörképe?`,
      options: ['$3$ egységre', '$4$ egységre', '$6$ egységre', '$8$ egységre'],
      correctAnswer: 3,
      explanation: `Olvassuk le a $B$ csúcs helyzetét: a $t$ tengely az $5$-ös függőleges vonalon van, a $B$ csúcs pedig az $1$-esen, tehát $5 - 1 = 4$ egységre balra a tengelytől. A $B'$ tükörkép $4$ egységre lesz jobbra, ezért $B$ és $B'$ távolsága $4 + 4 = \\mathbf{8}$ egység.`,
      questionTypeBadge: 'Négyzetháló leolvasás',
      figure: (
        <GridReflectionFigure
          cols={10}
          rows={6}
          axis={{ x1: 5, y1: 0, x2: 5, y2: 6 }}
          polygon={[
            [4, 5],
            [1, 3],
            [3, 1],
          ]}
          showImage={false}
          points={[
            { x: 4, y: 5, label: 'A', dx: -14, dy: -4, tone: 'indigo' },
            { x: 1, y: 3, label: 'B', dx: -14, dy: 4, tone: 'indigo' },
            { x: 3, y: 1, label: 'C', dx: -14, dy: 10, tone: 'indigo' },
          ]}
          title="Mekkora a B és B' közötti távolság?"
          ariaLabel="ABC háromszög a függőleges t tengelytől balra négyzethálón"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'ttuk4-h-3',
      question: `Egy nyomtatott **MOMA** szót felírunk egy üveglapra, majd egy vízszintes tükörtengelyre (az írás vonala alá helyezett tükörre) tükrözzük. Melyik szó maradna teljesen **változatlan** (önmagával megegyező) egy **vízszintes** tükörtengelyre való tükrözéskor?`,
      options: ['MAMA', 'HIDE', 'BOOK', 'CODE'],
      correctAnswer: 3,
      explanation: `Vízszintes tükörtengelyre csak az a betű nem változik meg, amelyiknek **van vízszintes szimmetriatengelye**! A **C**, **O**, **D**, **E** betűk mindegyikének van vízszintes szimmetriatengelye, így a **CODE** szó vízszintesen tükrözve teljesen változatlan marad!`,
      questionTypeBadge: 'Szavak tükrözése',
    },
    {
      id: 'ttuk4-h-4',
      question: `Egy papírlapra felírtunk egy szót nyomtatott nagybetűkkel, és egy **függőleges** tükörben (a szó jobb oldala mellé állított tükörben) pontosan ugyanezt a szót láttuk vissza! Melyik szó lehetett ez?`,
      options: ['AHA', 'BOB', 'MAMA', 'TATA'],
      correctAnswer: 0,
      explanation: `Ahhoz, hogy a szó tükörképe egy függőleges tengelyre önmaga maradjon, minden betűjének **függőleges szimmetriatengelyűnek** kell lennie, ÉS visszafelé olvasva is ugyanazt a szót kell adnia! Az **AHA** szóban az A és a H is függőlegesen szimmetrikus, és visszafelé is **AHA** (a BOB-ban a B megfordul, a MAMA és a TATA pedig visszafelé AMAM és ATAT).`,
      questionTypeBadge: 'Tükörszavak',
    },
    {
      id: 'ttuk4-h-5',
      question: `Egy függőleges $t$ tükörtengelytől balra egy négyzet alakú rácsterület $6$ darab teljes rácskockát foglal el (egy $2 \\times 3$-as téglalap, amely nem ér hozzá a tengelyhez). Ha tükrözzük a $t$ tengelyre, hány rácskockát foglal el a tükörkép, és hány rácskockát fed le a két alakzat **együtt**?`,
      options: [
        'Tükörkép: $6$ kocka; együtt: $6$ kocka',
        'Tükörkép: $6$ kocka; együtt: $12$ kocka',
        'Tükörkép: $12$ kocka; együtt: $18$ kocka',
        'Tükörkép: $3$ kocka; együtt: $9$ kocka',
      ],
      correctAnswer: 1,
      explanation: `Mivel a tükrözés mérettartó, a tükörkép is pontosan **$6$** rácskockát foglal el. Mivel az eredeti téglalap a tengely bal oldalán van, a tükörkép teljesen a jobb oldalra kerül (nincs átfedés), így együtt $6 + 6 = \\mathbf{12}$ rácskockát fednek le.`,
      questionTypeBadge: 'Terület négyzethálón',
    },
    {
      id: 'ttuk4-h-6',
      question: `Egy szimmetrikus nyílhegyet rajzolunk a négyzethálóra: a csúcsa a függőleges $t$ tengelyen van, a szárnyai pedig balra és jobbra ugyanannyira nyúlnak ki. Ha a szimmetriatengely mentén **félbehajtjuk** és egy egyenes vágással levágjuk a két felső sarkot egyszerre, hány új oldala vagy sarka keletkezik az egész kinyitott papíralakzatnak attól az egy vágástól (ha nem érinti a hajtásvonalat)?`,
      options: ['$1$ új oldala', '$2$ új oldala', '$3$ új oldala', '$4$ új oldala'],
      correctAnswer: 1,
      explanation: `Mivel a papír félbe van hajtva, egyetlen egyenes vágás (amely nem érinti a tengelyt) **két** egymásnak tükörkép új élt vág le egyszerre: egyet a bal, egyet a jobb oldalon — tehát **$2$ új oldala** keletkezik.`,
      questionTypeBadge: 'Papírhajtogatás',
    },
    {
      id: 'ttuk4-h-7',
      question: `Egy kétoldalas szimmetrikus díszhez az $A$ pontot a függőleges $t$ tengelyre tükröztük, így kaptuk $A'$-t. Ezután az $A'$ pontot tükröztük egy **vízszintes** $v$ tengelyre, így kaptuk $A''$-t. Ha $A$ a $t$-től $3$ egységre balra és $v$-től $2$ egységre felfelé volt, hol van $A''$ az $A$-hoz képest?`,
      options: [
        '$6$ egységre jobbra és $4$ egységre lefelé',
        '$3$ egységre jobbra és $2$ egységre lefelé',
        '$6$ egységre balra és $4$ egységre felfelé',
        'Pontosan ugyanott van, ahol $A$ volt',
      ],
      correctAnswer: 0,
      explanation: `Először $t$-re tükrözve $A'$ a tengelytől $3$ egységre jobbra kerül, tehát $A$-tól **$6$ egységre jobbra** van (és ugyanúgy $2$-vel $v$ felett). Ezután $v$-re tükrözve $A''$ $2$ egységre $v$ alá kerül, tehát $A'$-től **$4$ egységre lefelé** van. Összesen $A$-hoz képest **$6$ egységre jobbra és $4$ egységre lefelé** található.`,
      questionTypeBadge: 'Kétlépéses tükrözés',
    },
    {
      id: 'ttuk4-h-8',
      question: `Egy négyzet egyik oldalának hossza $5\\text{ cm}$. Tükrözzük a négyzetet az egyik oldalegyenese mentén! Mekkora lesz a két négyzetből álló nagy téglalap kerülete?`,
      options: ['$20\\text{ cm}$', '$30\\text{ cm}$', '$35\\text{ cm}$', '$40\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Ha egy $5\\text{ cm}$ oldalú négyzetet az egyik oldalára tükrözünk, két egymás mellé illesztett négyzetet kapunk, vagyis egy $10\\text{ cm} \\times 5\\text{ cm}$-es téglalapot. Ennek kerülete $2 \\cdot (10 + 5) = \\mathbf{30\\text{ cm}}$.`,
      questionTypeBadge: 'Kerület tükrözéssel',
    },
    {
      id: 'ttuk4-h-9',
      question: `Egy egyenesen három pont fekszik: $A$, $B$, $C$ ebben a sorrendben, és $AB = 3\\text{ cm}$, $BC = 5\\text{ cm}$. A függőleges $t$ tükörtengely merőleges az egyenesre, és pontosan a $B$ ponton megy át. Milyen távolságra lesz egymástól az $A'$ tükörkép és a $C$ pont?`,
      options: ['$2\\text{ cm}$', '$3\\text{ cm}$', '$5\\text{ cm}$', '$8\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `Mivel $t$ átmegy $B$-n, a $B$ pont helyben marad ($B' = B$). Az $A$ pont $B$-től $3\\text{ cm}$-re balra volt, ezért $A'$ a tengely (vagyis $B$) jobb oldalára kerül $3\\text{ cm}$-re, vagyis a $BC$ szakaszra esik! Mivel $BC = 5\\text{ cm}$ és $BA' = 3\\text{ cm}$, az $A'$ és $C$ távolsága $5 - 3 = \\mathbf{2\\text{ cm}}$.`,
      questionTypeBadge: 'Tükrözés egyenesen',
    },
    {
      id: 'ttuk4-h-10',
      question: `Melyik számjegy-sorozat néz ki **pontosan ugyanúgy** akkor is, ha vízszintes tükörben (fejjel lefelé, a sor alá tett vízszintes tengelyre tükrözve) nézzük, mint eredetileg (szimmetrikus digitális számjegyekkel: $0, 1, 3, 8$)?`,
      options: ['$108$', '$128$', '$368$', '$817$'],
      correctAnswer: 0,
      explanation: `A vízszintes tükörben csak az a számjegy marad ugyanaz, amelyiknek van vízszintes szimmetriatengelye: ilyenek a **$0$**, az **$1$** (függőleges pálcika), a **$3$** és a **$8$**. A $2, 6, 7$ számjegyek megfordulnak, ezért csak a **$108$** marad változatlan.`,
      questionTypeBadge: 'Számok tükrözése',
    },
  ],
  cheatSheets: [
    {
      title: 'Tükrözés négyzethálón',
      items: [
        'Minden csúcspontból indulj **merőlegesen** a tükörtengely felé, és számold meg a lépéseket!',
        'A tengely túloldalán lépj pontosan **ugyanannyit** tovább!',
        'A tükörtengelyen lévő pontok **helyben maradnak**.',
      ],
    },
    {
      title: 'Betűk szimmetriatengelyei',
      items: [
        '**1 függőleges tengely:** A, M, T, U, V',
        '**1 vízszintes tengely:** B, C, D, E',
        '**2 tengely:** H, I, O, X',
        '**0 tengely:** F, G, J, L, N, P, R, S, Z',
      ],
    },
    {
      title: 'Síkidomok szimmetriatengelyei',
      items: [
        '**Négyzet:** $4$ szimmetriatengely ($2$ oldalfelező + $2$ átló).',
        '**Téglalap (nem négyzet):** $2$ szimmetriatengely (az átló **nem** az!).',
        '**Kör:** végtelen sok szimmetriatengely.',
      ],
    },
  ],
};
