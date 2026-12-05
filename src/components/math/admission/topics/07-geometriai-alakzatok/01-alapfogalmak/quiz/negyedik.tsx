import type { PracticeQuizSet } from '../../../../types';
import {
  CollinearPointsFigure,
  LineRaySegmentFigure,
  ParallelPerpendicularGridFigure,
} from '../figures';

/**
 * 7.1 Alapfogalmak: pont, egyenes, szakasz, párhuzamos és merőleges – 4. osztályos kvíz ('8-osztaly').
 * Kizárólag pont, egyenes, félegyenes, szakasz felismerése, párhuzamos és merőleges vonalak négyzethálón és a környezetünkben.
 */
export const alapfogalmakQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'galap4-e-1',
      question: `Milyen geometriai alakzat látható az alábbi ábrán?`,
      options: ['Egyenes', 'Félegyenes', 'Szakasz', 'Pont'],
      correctAnswer: 2,
      explanation: `A vonal mindkét végét egy-egy pont ($A$ és $B$) zárja le, nem megy tovább a végtelenbe, ezért ez egy **szakasz**.`,
      questionTypeBadge: 'Alakzat felismerése',
      figure: (
        <LineRaySegmentFigure
          mode="single"
          singleKind="segment"
          pointLabels={['A', 'B']}
          ariaLabel="Két végpont által határolt kék vonal"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'galap4-e-2',
      question: `Melyik alakzat nyúlik a végtelenbe **mindkét irányban**?`,
      options: ['A szakasz', 'Az egyenes', 'A félegyenes', 'A pont'],
      correctAnswer: 1,
      explanation: `Az **egyenesnek** nincs sem kezdőpontja, sem végpontja — mindkét irányban végtelenül folytatódik.`,
      questionTypeBadge: 'Alapfogalmak',
    },
    {
      id: 'galap4-e-3',
      question: `Melyik alakzat hosszát lehet **megmérni** vonalzóval?`,
      options: ['A pontét', 'Az egyenesét', 'A félegyenesét', 'A szakaszét'],
      correctAnswer: 3,
      explanation: `Csak a **szakasznak** van két végpontja, ezért csak a szakasz hossza véges és mérhető meg vonalzóval.`,
      questionTypeBadge: 'Mérhetőség',
    },
    {
      id: 'galap4-e-4',
      question: `Az alábbi ábrán az $O$ kezdőpontból induló vonal a $P$ ponton áthaladva végpont nélkül tovább tart. Mi a pontos neve?`,
      options: ['Szakasz', 'Félegyenes', 'Egyenes', 'Pontsor'],
      correctAnswer: 1,
      explanation: `Van egy kezdőpontja ($O$), és ettől kezdve csak **egy irányba** folytatódik a végtelenbe — ezért ez egy **félegyenes**.`,
      questionTypeBadge: 'Alakzat felismerése',
      figure: (
        <LineRaySegmentFigure
          mode="single"
          singleKind="ray"
          pointLabels={['O', 'P']}
          ariaLabel="O kezdőpontból induló, egy irányba végpont nélkül tovább futó vonal"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'galap4-e-5',
      question: `Melyik hétköznapi példa mutat **párhuzamos** egyeneseket?`,
      options: [
        'A füzetlap sarka',
        'A nyílegyenes vasúti pálya két sínje',
        'A kinyitott olló két szára',
        'Az óra mutatói 3 órakor',
      ],
      correctAnswer: 1,
      explanation: `A két vasúti sín egyforma távolságra fut egymástól, és sosem metszi egymást, tehát **párhuzamosak**.`,
      questionTypeBadge: 'Környezetünk',
    },
    {
      id: 'galap4-e-6',
      question: `Hogyan nevezzük azokat a metsző egyeneseket, amelyek **derékszögben** találkoznak egymással (mint a füzet sarkán)?`,
      options: ['Párhuzamos egyeneseknek', 'Merőleges egyeneseknek', 'Görbe vonalaknak', 'Félegyeneseknek'],
      correctAnswer: 1,
      explanation: `Ha két egyenes derékszögben metszi egymást, akkor **merőlegesek** egymásra.`,
      questionTypeBadge: 'Merőlegesség',
    },
    {
      id: 'galap4-e-7',
      question: `Hány **végpontja** van egy szakasznak?`,
      options: ['$0$', '$1$', '$2$', 'Végtelen sok'],
      correctAnswer: 2,
      explanation: `Minden szakasznak pontosan **$2$ végpontja** van.`,
      questionTypeBadge: 'Alapfogalmak',
    },
    {
      id: 'galap4-e-8',
      question: `Az alábbi képen látható vonal mindkét irányban végpont nélkül folytatódik tovább. Melyik fogalmat ábrázolja?`,
      options: ['Szakaszt', 'Félegyenest', 'Egyenest', 'Csúcsot'],
      correctAnswer: 2,
      explanation: `Nincs egyik végén sem végpont, mindkét irányban végtelenül tovább fut — ez az **egyenes**.`,
      questionTypeBadge: 'Alakzat felismerése',
      figure: (
        <LineRaySegmentFigure
          mode="single"
          singleKind="line"
          pointLabels={['A', 'B']}
          lineName="e"
          ariaLabel="Mindkét irányban végpont nélkül folytatódó vonal két ponttal"
          maxWidth={340}
        />
      ),
    },
    {
      id: 'galap4-e-9',
      question: `Milyen betűvel szoktuk jelölni a **pontokat** a rajzokon?`,
      options: [
        'Nagy nyomtatott betűvel (pl. $A$, $B$, $P$)',
        'Csak számokkal',
        'Kis dőlt betűvel (pl. $e$, $f$)',
        'Kis nyilakkal',
      ],
      correctAnswer: 0,
      explanation: `A **pontokat** nagy nyomtatott betűvel ($A, B, P$), az egyeneseket kis betűvel ($e, f$) jelöljük.`,
      questionTypeBadge: 'Jelölések',
    },
    {
      id: 'galap4-e-10',
      question: `Melyik tárgy élei **merőlegesek** egymásra?`,
      options: [
        'A zebra két fehér csíkja',
        'A létra két hosszú szára',
        'Az ablak vízszintes alsó és függőleges oldalsó kerete',
        'A vonalzód két hosszabbik oldala',
      ],
      correctAnswer: 2,
      explanation: `Az ablak alsó (vízszintes) és oldalsó (függőleges) kerete derékszögben találkozik, tehát **merőlegesek** egymásra.`,
      questionTypeBadge: 'Környezetünk',
    },
  ],
  medium: [
    {
      id: 'galap4-m-1',
      question: `A négyzethálón látható vonalak közül melyik két egyenes **párhuzamos** egymással?`,
      options: ['$e$ és $g$', '$e$ és $f$', '$f$ és $g$', '$g$ és $h$'],
      correctAnswer: 1,
      explanation: `Az **$e$** és az **$f$** egyenes is vízszintes rácsvonalon halad, így sosem metszik egymást — egymással párhuzamosak.`,
      questionTypeBadge: 'Négyzetháló',
      figure: (
        <ParallelPerpendicularGridFigure
          cols={7}
          rows={5}
          lines={[
            { x1: 0.5, y1: 4, x2: 4.5, y2: 4, label: 'e', labelPos: 'end', labelDy: -8, tone: 'indigo', arrows: true },
            { x1: 0.5, y1: 2, x2: 4.5, y2: 2, label: 'f', labelPos: 'end', labelDy: -8, tone: 'purple', arrows: true },
            { x1: 5.5, y1: 0.5, x2: 5.5, y2: 4.5, label: 'g', labelPos: 'end', labelDx: 10, tone: 'emerald', arrows: true },
            { x1: 1, y1: 0.5, x2: 4, y2: 3.5, label: 'h', labelPos: 'end', labelDx: 8, labelDy: -6, tone: 'rose', arrows: true },
          ]}
          rightAngles={[]}
          ariaLabel="Négyzetháló négy jelölt egyenessel"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'galap4-m-2',
      question: `Az alábbi négyzethálón melyik két egyenes **merőleges** egymásra?`,
      options: ['$a$ és $b$', '$b$ és $c$', '$a$ és $c$', '$c$ és $d$'],
      correctAnswer: 2,
      explanation: `Az **$a$** egyenes vízszintes, a **$c$** egyenes pedig függőleges rácsvonalon fut, ezért derékszögben metszik egymást — vagyis **merőlegesek**.`,
      questionTypeBadge: 'Négyzetháló',
      figure: (
        <ParallelPerpendicularGridFigure
          cols={7}
          rows={5}
          lines={[
            { x1: 0.5, y1: 3, x2: 6.5, y2: 3, label: 'a', labelPos: 'start', labelDx: -8, labelDy: -8, tone: 'indigo', arrows: true },
            { x1: 0.5, y1: 1, x2: 5.5, y2: 2.5, label: 'b', labelPos: 'start', labelDx: -8, labelDy: -8, tone: 'purple', arrows: true },
            { x1: 4, y1: 0.5, x2: 4, y2: 4.5, label: 'c', labelPos: 'end', labelDx: 10, tone: 'emerald', arrows: true },
            { x1: 1, y1: 0.5, x2: 3, y2: 4.5, label: 'd', labelPos: 'end', labelDx: -10, tone: 'amber', arrows: true },
          ]}
          rightAngles={[]}
          ariaLabel="Négyzetháló a, b, c, d egyenesekkel"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'galap4-m-3',
      question: `Az ábrán egy egyenes vonalon az $A$, $B$ és $C$ pontokat jelöltük be. Hány különböző **szakasz** olvasható le a három pont között?`,
      options: ['$2$', '$3$', '$4$', '$6$'],
      correctAnswer: 1,
      explanation: `A leolvasható szakaszok: **$AB$**, **$BC$** és a teljes **$AC$** — ez összesen **$3$** szakasz.`,
      questionTypeBadge: 'Szakaszok számolása',
      figure: (
        <CollinearPointsFigure
          labels={['A', 'B', 'C']}
          lineName="e"
          ariaLabel="Egy egyenes három kijelölt ponttal"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'galap4-m-4',
      question: `Peti lerajzolt a füzetébe egy $6\\text{ cm}$ hosszú vonalat, mindkét végén lezárva, majd Anna lerajzolt egy egyenest $8\\text{ cm}$-es darabon. Melyik a hosszabb?`,
      options: [
        'Peti vonala, mert ő pontosan kimérte',
        'Anna egyenese, mert minden egyenes végtelen hosszú',
        'Egyforma hosszúak',
        'Nem lehet eldönteni a rajz alapján',
      ],
      correctAnswer: 1,
      explanation: `Peti vonala egy $6\\text{ cm}$-es **szakasz**, míg Anna rajza egy **egyenes** darabját mutatja — a valóságban az egyenes **végtelen** hosszú!`,
      questionTypeBadge: 'Fogalomtisztázás',
    },
    {
      id: 'galap4-m-5',
      question: `Melyik nyomtatott nagybetűben találunk **párhuzamos** vonalakat, de **nincs** benne merőleges?`,
      options: ['**E**', '**L**', '**N**', '**T**'],
      correctAnswer: 2,
      explanation: `Az **N** betű két függőleges szára párhuzamos egymással, és a középső ferde vonal nem derékszögben metszi őket. (Az E, L és T betűkben van derékszög.)`,
      questionTypeBadge: 'Betűk geometriája',
    },
    {
      id: 'galap4-m-6',
      question: `Melyik nyomtatott nagybetűben találunk **egymásra merőleges** vonalakat?`,
      options: ['**V**', '**X** (keskeny)', '**L**', '**O**'],
      correctAnswer: 2,
      explanation: `Az **L** betű függőleges és vízszintes szára derékszögben találkozik, vagyis **merőlegesek** egymásra.`,
      questionTypeBadge: 'Betűk geometriája',
    },
    {
      id: 'galap4-m-7',
      question: `Hány **egyenest** lehet húzni két különböző adott ponton ($A$-n és $B$-n) át?`,
      options: ['Egyet sem', 'Pontosan egyet', 'Kettőt', 'Végtelen sokat'],
      correctAnswer: 1,
      explanation: `Két különböző ponton át mindig **pontosan egy** egyenes húzható.`,
      questionTypeBadge: 'Alapigazság',
    },
    {
      id: 'galap4-m-8',
      question: `Hány egyenes húzható egyetlen adott $P$ ponton át?`,
      options: ['Csak egy', 'Csak kettő', 'Négy', 'Végtelen sok'],
      correctAnswer: 3,
      explanation: `Egyetlen ponton át bármilyen irányban húzhatunk egyeneseket, így **végtelen sok** egyenes megy át rajta.`,
      questionTypeBadge: 'Alapigazság',
    },
    {
      id: 'galap4-m-9',
      question: `Egy zseblámpát bekapcsolunk a sötétben, és a fénye egyenesen előre világít. Melyik geometriai alakzatra hasonlít leginkább a fénysugár?`,
      options: ['Pontra', 'Szakaszra', 'Félegyenesre', 'Két párhuzamos egyenesre'],
      correctAnswer: 2,
      explanation: `A zseblámpának van egy **kezdőpontja**, és onnan a fény **egy irányban** halad tovább — éppen úgy, mint a **félegyenes**.`,
      questionTypeBadge: 'Környezetünk',
    },
    {
      id: 'galap4-m-10',
      question: `Az alábbi négyzethálón az $AB$ szakasz hosszát nézzük rácsegységben. Hány egység hosszú az $AB$ szakasz?`,
      options: ['$3$ egység', '$4$ egység', '$5$ egység', '$6$ egység'],
      correctAnswer: 2,
      explanation: `Az $A$ pont az $1$. függőleges vonalon, a $B$ pont a $6$. függőleges vonalon áll, így közöttük $6 - 1 = \\mathbf{5}$ rácsegység van.`,
      questionTypeBadge: 'Négyzetháló',
      figure: (
        <ParallelPerpendicularGridFigure
          cols={7}
          rows={3}
          lines={[{ x1: 1, y1: 1.5, x2: 6, y2: 1.5, tone: 'indigo', endpoints: true }]}
          points={[
            { x: 1, y: 1.5, label: 'A', dx: -8, dy: -10, tone: 'rose' },
            { x: 6, y: 1.5, label: 'B', dx: 6, dy: -10, tone: 'rose' },
          ]}
          rightAngles={[]}
          ariaLabel="Négyzetháló A és B végpontokkal megrajzolt vízszintes szakasszal"
          maxWidth={360}
        />
      ),
    },
  ],
  hard: [
    {
      id: 'galap4-h-1',
      question: `Az alábbi négyzethálón az $e$ és $f$ szakaszok látszólag nem érnek össze. Mi történik, ha **egyenesként** képzeljük el őket, és mindkét irányban meghosszabbítjuk őket?`,
      options: [
        'Sosem találkoznak, mert párhuzamosak',
        'Metszik egymást, mert közelednek egymás felé',
        'Merőlegesek egymásra',
        'Egybeesnek',
      ],
      correctAnswer: 1,
      explanation: `Az $e$ egyenes vízszintes, az $f$ viszont ferde (jobbra haladva felfelé tart). Ha meghosszabbítjuk őket jobbra, **metszik egymást** — tehát nem párhuzamosak!`,
      questionTypeBadge: 'Hosszabbítás',
      figure: (
        <ParallelPerpendicularGridFigure
          cols={7}
          rows={5}
          lines={[
            { x1: 1, y1: 4, x2: 4, y2: 4, label: 'e', labelPos: 'mid', labelDy: -8, tone: 'indigo', arrows: true },
            { x1: 1, y1: 1, x2: 3, y2: 2, label: 'f', labelPos: 'mid', labelDy: 16, tone: 'rose', arrows: true },
          ]}
          rightAngles={[]}
          ariaLabel="Négyzetháló egy vízszintes és egy ferde egyenessel"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'galap4-h-2',
      question: `Egy egyenesen négy pontot vettünk fel sorban: $A, B, C, D$. Hány különböző **szakasz** van az ábrán?`,
      options: ['$3$', '$4$', '$6$', '$8$'],
      correctAnswer: 2,
      explanation: `Soroljuk fel őket: $AB, AC, AD$ ($3$ db), $BC, BD$ ($2$ db), $CD$ ($1$ db). Összesen $3 + 2 + 1 = \\mathbf{6}$ szakasz.`,
      questionTypeBadge: 'Szakaszok számolása',
      figure: (
        <CollinearPointsFigure
          labels={['A', 'B', 'C', 'D']}
          lineName="e"
          ariaLabel="Egy egyenes négy ponttal: A, B, C, D"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'galap4-h-3',
      question: `Nézd meg a négyzethálón a három ferde szakaszt! Melyik kettő **párhuzamos** egymással?`,
      options: ['$a$ és $b$', '$a$ és $c$', '$b$ és $c$', 'Egyik sem párhuzamos'],
      correctAnswer: 0,
      explanation: `Az **$a$** és a **$b$** szakasz egyaránt pontosan „$2$ jobbra, $2$ fel” lépcsővel (átlósan) halad minden kockában, ezért azonos az irányuk és **párhuzamosak**. A $c$ laposabb („$3$ jobbra, $1$ fel”).`,
      questionTypeBadge: 'Átlós párhuzamos',
      figure: (
        <ParallelPerpendicularGridFigure
          cols={7}
          rows={5}
          lines={[
            { x1: 1, y1: 2, x2: 3, y2: 4, label: 'a', labelPos: 'mid', labelDx: -10, labelDy: -6, tone: 'indigo', endpoints: true },
            { x1: 3, y1: 1, x2: 5, y2: 3, label: 'b', labelPos: 'mid', labelDx: -10, labelDy: -6, tone: 'emerald', endpoints: true },
            { x1: 3, y1: 3.5, x2: 6, y2: 4.5, label: 'c', labelPos: 'mid', labelDy: -8, tone: 'rose', endpoints: true },
          ]}
          rightAngles={[]}
          ariaLabel="Három ferde szakasz négyzethálón: a, b és c"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'galap4-h-4',
      question: `Az $e$ egyenes párhuzamos az $f$ egyenessel. A $g$ egyenes merőleges az $e$-re. Hogyan viszonyul a $g$ egyenes az $f$ egyeneshez?`,
      options: [
        'Párhuzamos az $f$-fel',
        'Merőleges az $f$-re',
        'Nem éri el az $f$-et',
        'Egybeesik az $f$-fel',
      ],
      correctAnswer: 1,
      explanation: `Ha két vonal párhuzamos (mint két vízszintes sáv), és egy harmadik függőleges vonal derékszögben átvágja az egyiket, akkor a másikat is **derékszögben metszi** — tehát **merőleges** rá.`,
      questionTypeBadge: 'Logikai lánc',
    },
    {
      id: 'galap4-h-5',
      question: `Három pontot ($A, B, C$) úgy veszünk fel egy lapon, hogy **nem** esnek egy egyenesre. Hány különböző egyenest húzhatunk, amelyek pontosan két ponton mennek át?`,
      options: ['$1$', '$2$', '$3$', '$6$'],
      correctAnswer: 2,
      explanation: `Minden pontpár egy egyenest ad: az $A$–$B$, a $B$–$C$ és az $A$–$C$ pontpáron át **$3$** különböző egyenes húzható.`,
      questionTypeBadge: 'Pontok és egyenesek',
    },
    {
      id: 'galap4-h-6',
      question: `Egy téglalap alakú lap négy oldalát meghosszabbítjuk egyenessé. Hány pár **párhuzamos** egyenest kapunk így?`,
      options: ['$1$ párt', '$2$ párt', '$4$ párt', '$0$ párt'],
      correctAnswer: 1,
      explanation: `A téglalap szemközti oldalai párhuzamosak: a felső az alsóval ($1$. pár) és a bal oldali a jobb oldalival ($2$. pár), tehát **$2$ párt** kapunk.`,
      questionTypeBadge: 'Alakzatok oldalai',
    },
    {
      id: 'galap4-h-7',
      question: `Egy négyzet alakú térkép sarkainál hány **merőleges** oldalpár találkozik összesen?`,
      options: ['$1$', '$2$', '$3$', '$4$'],
      correctAnswer: 3,
      explanation: `A négyzet mind a **$4$ sarkánál** két-két oldal derékszögben találkozik, így $4$ merőleges oldalpár van.`,
      questionTypeBadge: 'Alakzatok oldalai',
    },
    {
      id: 'galap4-h-8',
      question: `Egy egyenesen a $K$, $L$, $M$ pontok ebben a sorrendben vannak. A $KL$ szakasz hossza $4\\text{ cm}$, az $LM$ szakasz hossza $7\\text{ cm}$. Milyen hosszú a $KM$ szakasz?`,
      options: ['$3\\text{ cm}$', '$10\\text{ cm}$', '$11\\text{ cm}$', '$28\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mivel $L$ a $K$ és az $M$ között van az egyenesen, a szakaszok összeadódnak: $KM = 4 + 7 = \\mathbf{11\\text{ cm}}$.`,
      questionTypeBadge: 'Szakaszok hossza',
    },
    {
      id: 'galap4-h-9',
      question: `Melyik állítás **HAMIS** a négyzethálóról?`,
      options: [
        'Bármely két vízszintes rácsvonal párhuzamos egymással.',
        'Egy vízszintes és egy függőleges rácsvonal merőleges egymásra.',
        'Két függőleges rácsvonal derékszögben metszi egymást.',
        'A rácskockák sarkainál derékszögek vannak.',
      ],
      correctAnswer: 2,
      explanation: `Két függőleges rácsvonal ugyanabba az irányba fut, tehát **párhuzamosak** egymással, nem metszik egymást!`,
      questionTypeBadge: 'Igaz–hamis',
    },
    {
      id: 'galap4-h-10',
      question: `Egy vonalon az $A$ pontból balra és jobbra is végtelenül fut egy-egy **félegyenes**. Hány különböző félegyenes indul ki összesen két pontból ($A$-ból és $B$-ből), amelyek ugyanazon az egyenesen vannak?`,
      options: ['$2$', '$3$', '$4$', '$6$'],
      correctAnswer: 2,
      explanation: `Az $A$ pontból $2$ félegyenes indul (balra és jobbra), és a $B$ pontból is $2$ félegyenes indul (balra és jobbra) — összesen $2 + 2 = \\mathbf{4}$ félegyenes.`,
      questionTypeBadge: 'Félegyenesek',
    },
  ],
  cheatSheets: [
    {
      title: 'Pont, egyenes, félegyenes, szakasz',
      items: [
        '**Pont ($A, P$):** csak egy hely a síkon, nincs kiterjedése.',
        '**Egyenes ($e$):** mindkét irányban végtelen (nem mérhető).',
        '**Félegyenes ($OP$):** van kezdőpontja, egy irányba végtelen.',
        '**Szakasz ($AB$):** két végpont közötti, mérhető vonaldarab.',
      ],
    },
    {
      title: 'Párhuzamos és merőleges',
      items: [
        '**Párhuzamos:** sosem metszi egymást, egy irányba fut (mint a sínek).',
        '**Merőleges:** derékszögben metszi egymást (mint a füzet sarka).',
        'Rövid szakaszokat képzeletben mindig **hosszabbíts meg**, mielőtt eldöntöd, párhuzamosak-e!',
      ],
    },
    {
      title: 'Szakaszok számolása sorban',
      items: [
        'Egy egyenes $3$ pontja ($A, B, C$) között **$3$ szakasz** van: $AB, AC, BC$.',
        'Egy egyenes $4$ pontja ($A, B, C, D$) között **$6$ szakasz** van: $AB, AC, AD, BC, BD, CD$.',
      ],
    },
  ],
};
