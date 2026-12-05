import type { PracticeQuizSet } from '../../../../types';
import { ChessGridFigure, CompassDisplacementFigure, GridPathFigure } from '../figures';

/**
 * 6.1 Tájékozódás négyzethálón, helymeghatározás – gyakorló kvíz a 4. osztályosoknak (8 évfolyamos gimnáziumi felvételi, '8-osztaly').
 * Kizárólag sakktábla-jelölés (oszlop–sor), lépések, irányváltások és útvonalkövetés.
 */
export const negyzetaloQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'nh4-e-1',
      question: `A sakktáblán a **$B2$** mezőről **$3$-at jobbra** és **$2$-t fel** lépünk. Melyik mezőre érkezünk?`,
      options: ['$D4$', '$E4$', '$E3$', '$C5$'],
      correctAnswer: 1,
      explanation: `A $B$ oszlopból $3$-at jobbra lépve az $E$ oszlopba érünk ($B \\to C \\to D \\to E$). A $2$. sorból $2$-t felfelé lépve a $4$. sorba érünk ($2 + 2 = 4$), tehát a cél az **$E4$** mező.`,
      questionTypeBadge: 'Sakktábla-jelölés',
    },
    {
      id: 'nh4-e-2',
      question: `Melyik állítás igaz a **$D5$** mezőről a sakktáblán?`,
      options: [
        'Az $5$. oszlop és a $D$ sor metszésében van',
        'A $D$ oszlop és az $5$. sor metszésében van',
        'A $4$. sor és az $5$. oszlop metszésében van',
        'A $C$ oszlop és a $4$. sor metszésében van',
      ],
      correctAnswer: 1,
      explanation: `A jelölésben mindig az **első jel az oszlop ($D$)**, a **második a sor ($5$)**, tehát a $D$ oszlop és az $5$. sor találkozásánál van.`,
      questionTypeBadge: 'Oszlop és sor',
    },
    {
      id: 'nh4-e-3',
      question: `Az ábrán látható négyzethálón melyik mezőn áll a csillag ($\\bigstar$)?`,
      options: ['$B4$', '$D2$', '$C2$', '$D3$'],
      correctAnswer: 1,
      explanation: `Olvassuk le alulról az oszlopot: a csillag a **$D$ oszlopban** van. Bal oldalon a sor: a **$2$. sorban** van. Így a mező címe **$D2$**.`,
      questionTypeBadge: 'Helymeghatározás',
      figure: (
        <ChessGridFigure
          colLabels={['A', 'B', 'C', 'D', 'E']}
          rowLabels={['1', '2', '3', '4']}
          cells={[{ col: 3, row: 1, label: '★', tone: 'indigo' }]}
          ariaLabel="Négyzetháló egy kijelölt csillaggal"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'nh4-e-4',
      question: `Ha **Észak (fel)** felé nézel, és **$90^\\circ$-ot jobbra** fordulsz, melyik irányba nézel ezután?`,
      options: ['Nyugat (balra)', 'Dél (le)', 'Kelet (jobbra)', 'Észak (fel)'],
      correctAnswer: 2,
      explanation: `Az iránytűn Észak van felül; ha innen jobbra fordulsz egy negyedfordulatot, **Kelet (jobbra)** felé nézel.`,
      questionTypeBadge: 'Irányváltás',
    },
    {
      id: 'nh4-e-5',
      question: `Egy bábu az **$A1$** mezőről az **$A5$** mezőre lép, minden lépésben csak szomszédos mezőre. Hány lépést tett meg?`,
      options: ['$3$ lépést', '$4$ lépést', '$5$ lépést', '$6$ lépést'],
      correctAnswer: 1,
      explanation: `Az $A1$ kiinduló mező még $0$ lépés. Innen $A2$ ($1$.), $A3$ ($2$.), $A4$ ($3$.), $A5$ ($4$.) — összesen $5 - 1 = \\mathbf{4}$ lépés.`,
      questionTypeBadge: 'Lépésszámlálás',
    },
    {
      id: 'nh4-e-6',
      question: `Melyik lépés pontos **ellentéte** a *„$3$ jobbra”* lépésnek?`,
      options: ['$3$ fel', '$3$ le', '$3$ balra', '$1$ jobbra'],
      correctAnswer: 2,
      explanation: `A jobbra irány ellentéte a **balra**, így a $3$ jobbra lépést a **$3$ balra** lépés teszi semmissé.`,
      questionTypeBadge: 'Ellentétes irányok',
    },
    {
      id: 'nh4-e-7',
      question: `Hány lépést tett meg összesen a bábu az ábrán látható nyilazott útvonalon $S$-től a kérdőjelig?`,
      options: ['$4$ lépést', '$5$ lépést', '$6$ lépést', '$3$ lépést'],
      correctAnswer: 1,
      explanation: `Számoljuk meg az útvonal nyilait (lépéseit): $2$ jobbra $+$ $2$ fel $+$ $1$ balra $= \\mathbf{5}$ lépés.`,
      questionTypeBadge: 'Útvonal követése',
      figure: (
        <GridPathFigure
          cols={4}
          rows={4}
          start={{ c: 1, r: 1, label: 'S' }}
          end={{ c: 2, r: 3, isQuestion: true }}
          paths={[
            {
              nodes: [
                [1, 1],
                [2, 1],
                [3, 1],
                [3, 2],
                [3, 3],
                [2, 3],
              ],
              tone: 'indigo',
              showArrows: true,
            },
          ]}
          ariaLabel="Nyilazott útvonal az S ponttól a kérdőjelig"
          maxWidth={350}
        />
      ),
    },
    {
      id: 'nh4-e-8',
      question: `Az **$E4$** mezőről lépünk **$2$-t balra** és **$1$-et le**. Melyik mezőre jutunk?`,
      options: ['$C3$', '$C5$', '$D2$', '$B3$'],
      correctAnswer: 0,
      explanation: `Az $E$ oszlopból $2$-t balra lépve a $C$ oszlopba ($E \\to D \\to C$), a $4$. sorból $1$-et le lépve a $3$. sorba érünk: **$C3$**.`,
      questionTypeBadge: 'Sakktábla-jelölés',
    },
    {
      id: 'nh4-e-9',
      question: `Peti a **$C3$** mezőről előbb **$2$-t fel**, majd **$2$-t le** lép. Melyik mezőn áll most?`,
      options: ['$C5$', '$C1$', '$C3$', '$E3$'],
      correctAnswer: 2,
      explanation: `A $2$ fel és $2$ le ellentétes lépések kioltják egymást, így Peti visszakerül a **$C3$** mezőre.`,
      questionTypeBadge: 'Ellentétes lépések',
    },
    {
      id: 'nh4-e-10',
      question: `Ha egy térképen **Kelet (K)** felé mész $4$ lépést, majd **Nyugat (Ny)** felé $1$ lépést, mennyivel vagy messzebb a kezdőhelyedtől keletre?`,
      options: ['$5$ lépéssel', '$3$ lépéssel', '$4$ lépéssel', '$2$ lépéssel'],
      correctAnswer: 1,
      explanation: `A $4$ keleti lépésből $1$ nyugati lépés visszafelé megy: $4 - 1 = \\mathbf{3}$ lépéssel vagy keletebbre a kezdőhelyedtől.`,
      questionTypeBadge: 'Irányok összevonása',
    },
  ],
  medium: [
    {
      id: 'nh4-m-1',
      question: `Egy kisegér az **$A1$** mezőről indul, és ezeket a lépéseket teszi: **$4$ jobbra, $2$ fel, $1$ balra, $1$ fel**. Melyik mezőre ér?`,
      options: ['$D4$', '$E3$', '$C4$', '$D3$'],
      correctAnswer: 0,
      explanation: `Oszlop: az $A$-ból $4$-et jobbra ($E$), majd $1$-et balra ($D$). Sor: az $1$-ből $2$-t fel ($3$), majd $1$-et fel ($4$). Végpont: **$D4$**.`,
      questionTypeBadge: 'Lépéssorozat',
    },
    {
      id: 'nh4-m-2',
      question: `Az ábrán látható helyzetben **Kelet (K)** felé nézel, majd **$90^\\circ$-ot balra** fordulsz. Melyik égtáj felé nézel ezután?`,
      options: ['Dél (D)', 'Nyugat (Ny)', 'Észak (É)', 'Kelet (K)'],
      correctAnswer: 2,
      explanation: `Ha Kelet (jobbra) felé nézel, a bal kezed felé eső irány felfelé, azaz **Észak (É)** felé mutat.`,
      questionTypeBadge: 'Irányváltás',
      figure: (
        <CompassDisplacementFigure
          mode="compass"
          fromDir="K"
          turnText="90° balra fordulás"
          hideTarget
          ariaLabel="Iránytű Kelet irányából balra fordulással"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'nh4-m-3',
      question: `A **$B4$** mezőből indulva merre kell lépned, hogy a legrövidebb úton az **$E1$** mezőre juss?`,
      options: [
        '$3$ balra, $3$ fel',
        '$3$ jobbra, $3$ le',
        '$4$ jobbra, $3$ le',
        '$3$ jobbra, $4$ le',
      ],
      correctAnswer: 1,
      explanation: `A $B$ oszlopból az $E$ oszlopba $3$ lépés **jobbra** kell ($B \\to C \\to D \\to E$). A $4$. sorból az $1$. sorba $4 - 1 = 3$ lépés **le** kell.`,
      questionTypeBadge: 'Útvonal megadása',
    },
    {
      id: 'nh4-m-4',
      question: `Ha $S$-ből $C$-be az útvonal: *„$2$ fel, $3$ jobbra, $1$ le”*, akkor mi az útvonal **pontos fordítottja** (visszafelé $C$-ből $S$-be)?`,
      options: [
        '$1$ le, $3$ balra, $2$ fel',
        '$1$ fel, $3$ balra, $2$ le',
        '$2$ le, $3$ jobbra, $1$ fel',
        '$1$ fel, $3$ jobbra, $2$ le',
      ],
      correctAnswer: 1,
      explanation: `Visszafelé megfordítjuk a sorrendet és minden irányt az ellentétére cserélünk: $1$ le $\\to$ **$1$ fel**, $3$ jobbra $\\to$ **$3$ balra**, $2$ fel $\\to$ **$2$ le**.`,
      questionTypeBadge: 'Visszafelé vezető út',
    },
    {
      id: 'nh4-m-5',
      question: `Egy $5 \\times 5$-ös táblán a **$C3$** mezőből indulsz, majd előbb **$2$-t balra**, aztán **$4$-et jobbra**, végül **$2$-t le** lépsz. Hány lépést tettél meg **összesen**, és hol állsz?`,
      options: [
        '$8$ lépés, $E1$ mező',
        '$4$ lépés, $E1$ mező',
        '$8$ lépés, $D1$ mező',
        '$6$ lépés, $E2$ mező',
      ],
      correctAnswer: 0,
      explanation: `Összes lépés: $2 + 4 + 2 = \\mathbf{8}$ lépés. A hely: $C$-ből $2$ balra ($A$), onnan $4$ jobbra ($E$); $3$-ból $2$ le ($1$). Tehát az **$E1$** mezőn állsz.`,
      questionTypeBadge: 'Összetett útvonal',
    },
    {
      id: 'nh4-m-6',
      question: `Lili **Dél (le)** felé néz. Kétszer egymás után **jobbra** fordul ($90^\\circ + 90^\\circ$). Melyik irányba néz most?`,
      options: ['Kelet (jobbra)', 'Észak (fel)', 'Nyugat (balra)', 'Dél (le)'],
      correctAnswer: 1,
      explanation: `Két $90^\\circ$-os fordulás egy irányba összesen $180^\\circ$ („hátra arc”), így Dél ellentétébe, **Észak (fel)** felé néz.`,
      questionTypeBadge: 'Irányváltás',
    },
    {
      id: 'nh4-m-7',
      question: `Egy sakktáblán melyik két mező van **ugyanabban a sorban**?`,
      options: ['$B3$ és $B5$', '$A4$ és $E4$', '$C2$ és $D3$', '$D1$ és $A5$'],
      correctAnswer: 1,
      explanation: `Az azonos sorban lévő mezők **száma egyezik meg**. Az $A4$ és az $E4$ egyaránt a $4$. sorban található.`,
      questionTypeBadge: 'Sakktábla-jelölés',
    },
    {
      id: 'nh4-m-8',
      question: `Az ábrán egy $5 \\times 5$-ös négyzethálón az $S$ ($A1$) mezőről szeretnél eljutni a $D2$ mezőre (csak szomszédos mezőre jobbra, balra, fel vagy le léphetsz), de a szürke $\\times$-szel jelölt mezők ($B1, B2, C2$) le vannak zárva. Legalább hány lépés szükséges?`,
      options: ['$4$ lépés', '$5$ lépés', '$6$ lépés', '$7$ lépés'],
      correctAnswer: 2,
      explanation: `Mivel $B1$ és $B2$ le van zárva, $A1$-ből fel kell menni a $3$. sorba ($A1 \\to A2 \\to A3$), onnan jobbra a $D$ oszlopba ($B3 \\to C3 \\to D3$), végül le $D2$-re ($D3 \\to D2$). Ez pontosan **$6$ lépés**.`,
      questionTypeBadge: 'Akadály kikerülése',
      figure: (
        <ChessGridFigure
          colLabels={['A', 'B', 'C', 'D', 'E']}
          rowLabels={['1', '2', '3', '4', '5']}
          cells={[{ col: 0, row: 0, label: 'S', tone: 'emerald' }]}
          blocked={[
            { col: 1, row: 0 },
            { col: 1, row: 1 },
            { col: 2, row: 1 },
          ]}
          ariaLabel="5x5-ös négyzetháló A1 kezdőmezővel és három lezárt mezővel"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'nh4-m-9',
      question: `Melyik lépéssorozat visz vissza pontosan a **kiinduló mezőre**?`,
      options: [
        '$3$ jobbra, $2$ fel, $3$ balra, $1$ le',
        '$2$ jobbra, $4$ fel, $2$ balra, $4$ le',
        '$4$ jobbra, $1$ fel, $3$ balra, $1$ le',
        '$1$ jobbra, $3$ fel, $2$ balra, $3$ le',
      ],
      correctAnswer: 1,
      explanation: `Akkor érünk vissza a kezdőhelyre, ha a jobbra és balra lépések száma megegyezik ($2 = 2$), és a fel és le lépések száma is megegyezik ($4 = 4$).`,
      questionTypeBadge: 'Zárt útvonal',
    },
    {
      id: 'nh4-m-10',
      question: `Egy hangya a **$D4$** mezőről előbb **$2$-t fel**, majd **$3$-at balra**, végül **$5$-öt le** lép egy $6 \\times 6$-os négyzethálón. Melyik mezőre ér?`,
      options: ['$A1$', '$B1$', '$A2$', '$B2$'],
      correctAnswer: 0,
      explanation: `Oszlop: $D$-ből $3$-at balra ($C \\to B \\to A$) $= A$. Sor: $4 + 2 - 5 = 1$. Tehát az **$A1$** mezőre ér.`,
      questionTypeBadge: 'Lépéssorozat',
    },
  ],
  hard: [
    {
      id: 'nh4-h-1',
      question: `Egy robot a **$B1$** mezőn áll, és **Észak (fel)** felé néz. Először **$4$ lépést** megy előre, majd **jobbra fordul** ($90^\\circ$) és **$3$ lépést** megy előre, végül ismét **jobbra fordul** ($90^\\circ$) és **$2$ lépést** megy előre. Melyik mezőn áll a végén?`,
      options: ['$E3$', '$D3$', '$E2$', '$F3$'],
      correctAnswer: 0,
      explanation: `1) $B1$-ből $4$ fel $\\to B5$. 2) Jobbra fordul (Kelet felé néz), $3$ jobbra $\\to E5$. 3) Újra jobbra fordul (Dél felé néz), $2$ le $\\to \\mathbf{E3}$.`,
      questionTypeBadge: 'Irányváltásos útvonal',
    },
    {
      id: 'nh4-h-2',
      question: `Egy $6 \\times 6$-os táblán a **piros** bábu az **$A2$** mezőről lép **$4$-et jobbra** és **$3$-at fel**, a **kék** bábu pedig az **$F6$** mezőről lép **$1$-et balra** és **$1$-et le**. Hol állnak a lépések végén?`,
      options: [
        'Mindkettő az $E5$ mezőn találkozik',
        'A piros az $E5$-ön, a kék az $E4$-en áll',
        'A piros a $D5$-ön, a kék az $E5$-ön áll',
        'Mindkettő a $D5$ mezőn találkozik',
      ],
      correctAnswer: 0,
      explanation: `Piros: $A2$-ből $4$ jobbra ($E$) és $3$ fel ($5$) $\\to E5$. Kék: $F6$-ból $1$ balra ($E$) és $1$ le ($5$) $\\to E5$. Mindkettő az **$E5$** mezőn találkozik!`,
      questionTypeBadge: 'Két bábu találkozása',
    },
    {
      id: 'nh4-h-3',
      question: `Az ábrán látható táblán a csillagtól ($\\bigstar$) a teli körig ($\\bullet$) szeretnél eljutni úgy, hogy minden lépésben csak **jobbra, balra, fel vagy le** léphetsz szomszédos mezőre. Legalább hány lépés szükséges?`,
      options: ['$4$ lépés', '$5$ lépés', '$6$ lépés', '$7$ lépés'],
      correctAnswer: 1,
      explanation: `A csillag a $B4$-en, a kör az $E2$-n van. A $B$ oszlopból az $E$-be $3$ lépés jobbra, a $4$. sorból a $2$. sorba $2$ lépés le vezet: $3 + 2 = \\mathbf{5}$ lépés.`,
      questionTypeBadge: 'Legrövidebb út',
      figure: (
        <ChessGridFigure
          colLabels={['A', 'B', 'C', 'D', 'E']}
          rowLabels={['1', '2', '3', '4', '5']}
          cells={[
            { col: 1, row: 3, label: '★', tone: 'indigo' },
            { col: 4, row: 1, label: '●', tone: 'purple' },
          ]}
          ariaLabel="5x5-ös négyzetháló két kijelölt jellel"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'nh4-h-4',
      question: `Egy bábu a **$C2$** mezőről indul, és lép **$2$-t jobbra, $3$-at fel, $1$-et balra, $1$-et le, $2$-t balra**. Melyik mezőn áll a végén?`,
      options: ['$B4$', '$C4$', '$B3$', '$A4$'],
      correctAnswer: 0,
      explanation: `Oszlop: $C + 2 \\to E$, $-1 \\to D$, $-2 \\to B$. Sor: $2 + 3 \\to 5$, $-1 \\to 4$. Így a **$B4$** mezőn áll.`,
      questionTypeBadge: 'Lépéssorozat',
    },
    {
      id: 'nh4-h-5',
      question: `Gergő **Nyugat (balra)** felé néz. Először **balra** fordul ($90^\\circ$), majd még **kétszer balra** fordul ($90^\\circ + 90^\\circ$). Melyik égtáj felé néz a végén?`,
      options: ['Észak (fel)', 'Dél (le)', 'Kelet (jobbra)', 'Nyugat (balra)'],
      correctAnswer: 0,
      explanation: `Nyugatról az 1. balra fordulás Délre, a 2. Keletre, a 3. balra fordulás pedig **Északra (fel)** visz.`,
      questionTypeBadge: 'Többszörös fordulás',
    },
    {
      id: 'nh4-h-6',
      question: `Egy titkos kódfejtésnél indulj a **$D3$** mezőről: lépj **$2$-t balra** és **$2$-t fel** (1. mező), majd onnan lépj **$3$-at jobbra** és **$4$-et le** (2. mező). Melyik két mezőt kaptad sorrendben?`,
      options: ['$B5$ és $E1$', '$B5$ és $D1$', '$C5$ és $E1$', '$B4$ és $E2$'],
      correctAnswer: 0,
      explanation: `1. mező: $D3$-ból $2$ balra ($B$) és $2$ fel ($5$) $\\to \\mathbf{B5}$. 2. mező: $B5$-ből $3$ jobbra ($E$) és $4$ le ($1$) $\\to \\mathbf{E1}$.`,
      questionTypeBadge: 'Kétlépcsős keresés',
    },
    {
      id: 'nh4-h-7',
      question: `Egy $5 \\times 5$-ös táblán az **$A1$** mezőből indulunk. Minden lépésben **$1$-et jobbra és $1$-et fel** egyszerre (átlósan) haladunk, amíg el nem érjük a tábla szélét. Hány ilyen átlós lépést teszünk meg, és melyik mezőn állunk meg?`,
      options: [
        '$4$ lépés, $E5$ mező',
        '$5$ lépés, $E5$ mező',
        '$4$ lépés, $D4$ mező',
        '$3$ lépés, $D4$ mező',
      ],
      correctAnswer: 0,
      explanation: `A lépések sorban: $A1 \\to B2$ ($1$.), $B2 \\to C3$ ($2$.), $C3 \\to D4$ ($3$.), $D4 \\to E5$ ($4$.). Összesen **$4$ lépés**, a végállomás az **$E5$** mező.`,
      questionTypeBadge: 'Átlós haladás',
    },
    {
      id: 'nh4-h-8',
      question: `Zoli **$5$ lépést** ment Észak felé, majd **jobbra** fordult és ment **$3$-at**, végül ismét **jobbra** fordult és ment még **$5$-öt**. Merre és hány lépésre van most a kiindulópontjától?`,
      options: [
        'Keletre $3$ lépésre',
        'Nyugatra $3$ lépésre',
        'Északra $5$ lépésre',
        'Délre $3$ lépésre',
      ],
      correctAnswer: 0,
      explanation: `Az $5$ északi és az utolsó $5$ déli lépés kiegyenlíti egymást, így Zoli pontosan **Keletre $3$ lépésre** van a kiindulóponttól.`,
      questionTypeBadge: 'Irányváltásos séta',
    },
    {
      id: 'nh4-h-9',
      question: `Egy $6 \\times 6$-os négyzethálón egy ugráló bábu minden **jobbra** ugrásával **$2$ oszlopot**, minden **fel** ugrásával **$1$ sort** halad előre. Az **$A1$** mezőről indulva tesz **$2$ jobbra-ugrást** és **$3$ fel-ugrást**. Melyik mezőre ér?`,
      options: ['$C4$', '$E4$', '$D4$', '$E3$'],
      correctAnswer: 1,
      explanation: `$2$ jobbra-ugrás $= 2 \\cdot 2 = 4$ oszlop ($A \\to E$). $3$ fel-ugrás $= 3 \\cdot 1 = 3$ sor ($1 + 3 = 4$). A cél az **$E4$** mező.`,
      questionTypeBadge: 'Szabályos ugrások',
    },
    {
      id: 'nh4-h-10',
      question: `Legalább hány lépéssel juthatsz el az **$F2$** mezőből a **$B5$** mezőre (csak jobbra, balra, fel vagy le lépve), és milyen irányokban kell haladnod?`,
      options: [
        '$7$ lépéssel ($4$ balra és $3$ fel)',
        '$7$ lépéssel ($4$ jobbra és $3$ fel)',
        '$6$ lépéssel ($3$ balra és $3$ fel)',
        '$8$ lépéssel ($5$ balra és $3$ fel)',
      ],
      correctAnswer: 0,
      explanation: `Az $F$ oszlopból a $B$ oszlopba $4$ lépés **balra**, a $2$. sorból az $5$. sorba $3$ lépés **fel** kell. Összesen $4 + 3 = \\mathbf{7}$ lépés.`,
      questionTypeBadge: 'Legrövidebb út',
    },
  ],
  cheatSheets: [
    {
      title: 'Sakktábla-jelölés: oszlop, majd sor',
      items: [
        'Mindig az oszlop (betű: $A, B, C\\dots$) az első, és a sor (szám: $1, 2, 3\\dots$) a második — pl. $B3$.',
        'A kiinduló mező még $0$ lépés; csak az átlépés számít $1$ lépésnek.',
      ],
    },
    {
      title: 'Égtájak és fordulások',
      items: [
        'Észak (É) = fel, Kelet (K) = jobbra, Dél (D) = le, Nyugat (Ny) = balra.',
        'É $\\xrightarrow{\\text{jobbra}}$ K $\\xrightarrow{\\text{jobbra}}$ D $\\xrightarrow{\\text{jobbra}}$ Ny $\\xrightarrow{\\text{jobbra}}$ É.',
        'Kétszer $90^\\circ$-os fordulás ugyanarra = ellentétes irány ($180^\\circ$).',
      ],
    },
    {
      title: 'Visszaút és ellentétes lépések',
      items: [
        'Visszafelé minden irányt cserélj az ellentétére (jobbra $\\leftrightarrow$ balra, fel $\\leftrightarrow$ le), fordított sorrendben!',
        'Ellentétes lépések csökkentik egymást (pl. $4$ jobbra $+ 1$ balra $= 3$ jobbra).',
      ],
    },
  ],
};
