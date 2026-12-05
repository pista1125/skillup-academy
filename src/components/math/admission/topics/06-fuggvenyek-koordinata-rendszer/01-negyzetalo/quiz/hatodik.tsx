import type { PracticeQuizSet } from '../../../../types';
import { ChessGridFigure, GridPathFigure } from '../figures';

/**
 * 6.1 Tájékozódás négyzethálón, helymeghatározás – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Számozott és sakktáblás helymeghatározás, útvonalak összehasonlítása, legrövidebb út (Manhattan-távolság), akadályok, átvezetés a koordináta-rendszerhez.
 */
export const negyzetaloQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'nh6-e-1',
      question: `Egy számozott négyzethálón (első szám: oszlop, második szám: sor) a **$(2; 3)$** mezőről **$4$-et jobbra** és **$2$-t fel** lépünk. Melyik mezőre érkezünk?`,
      options: ['$(6; 5)$', '$(4; 7)$', '$(5; 6)$', '$(6; 4)$'],
      correctAnswer: 0,
      explanation: `Az oszlop: $2 + 4 = 6$. A sor: $3 + 2 = 5$. Tehát a **$(6; 5)$** mezőre érkezünk.`,
      questionTypeBadge: 'Számozott négyzetháló',
    },
    {
      id: 'nh6-e-2',
      question: `A négyzetháló rácsvonalain az **$(1; 2)$** pontból a **$(6; 5)$** pontba szeretnénk eljutni (csak jobbra, balra, fel vagy le lépve). Hány lépés a **legrövidebb** út?`,
      options: ['$7$ lépés', '$8$ lépés', '$9$ lépés', '$11$ lépés'],
      correctAnswer: 1,
      explanation: `Vízszintesen $6 - 1 = 5$ lépés jobbra, függőlegesen $5 - 2 = 3$ lépés fel szükséges. A legrövidebb út hossza: $5 + 3 = \\mathbf{8}$ lépés.`,
      questionTypeBadge: 'Legrövidebb út',
    },
    {
      id: 'nh6-e-3',
      question: `Az ábrán látható számozott négyzethálón (első szám: oszlop, második szám: sor) melyik számpár jelöli a lila kör ($\\bullet$) helyét?`,
      options: ['$(4; 2)$', '$(2; 4)$', '$(3; 4)$', '$(2; 3)$'],
      correctAnswer: 1,
      explanation: `A lila kör a **$2$. oszlopban** (alulról leolvasva) és a **$4$. sorban** (balról leolvasva) van, így a helye **$(2; 4)$**.`,
      questionTypeBadge: 'Helymeghatározás',
      figure: (
        <ChessGridFigure
          colLabels={['1', '2', '3', '4', '5']}
          rowLabels={['1', '2', '3', '4', '5']}
          checkerboard={false}
          cells={[{ col: 1, row: 3, label: '●', tone: 'purple' }]}
          ariaLabel="Számozott 5x5-ös négyzetháló egy kijelölt lila körrel"
          maxWidth={360}
        />
      ),
    },
    {
      id: 'nh6-e-4',
      question: `Ha a sakktáblán a **$C1$** mezőről a **$G4$** mezőre lépsz csak jobbra és felfelé, hány lépésből áll a legrövidebb út?`,
      options: ['$6$ lépés', '$7$ lépés', '$8$ lépés', '$5$ lépés'],
      correctAnswer: 1,
      explanation: `A $C$ oszlopból a $G$ oszlopba $4$ lépés jobbra ($C \\to D \\to E \\to F \\to G$), az $1$. sorból a $4$. sorba $3$ lépés fel kell. Összesen $4 + 3 = \\mathbf{7}$ lépés.`,
      questionTypeBadge: 'Manhattan-távolság',
    },
    {
      id: 'nh6-e-5',
      question: `Két útvonal vezet $S$-ből $C$-be. Az első: *$3$ jobbra, $2$ fel*. A második: *$1$ fel, $3$ jobbra, $1$ fel*. Melyik állítás igaz?`,
      options: [
        'Az első út rövidebb',
        'A második út rövidebb',
        'Mindkettő pontosan $5$ lépés, és ugyanoda érnek',
        'A második út más pontba érkezik',
      ],
      correctAnswer: 2,
      explanation: `Mindkét útvonalban pontosan $3$ jobbra és $1 + 1 = 2$ fel lépés szerepel, csak más sorrendben — ezért mindkettő **$5$ lépés** hosszú, és ugyanoda visz.`,
      questionTypeBadge: 'Útvonalak összehasonlítása',
    },
    {
      id: 'nh6-e-6',
      question: `Egy bábu a **$(7; 6)$** pontból indulva **$4$-et balra**, majd **$3$-at le** lép. Hova érkezik?`,
      options: ['$(3; 3)$', '$(4; 3)$', '$(3; 4)$', '$(11; 9)$'],
      correctAnswer: 0,
      explanation: `Az oszlopszám: $7 - 4 = 3$. A sorszám: $6 - 3 = 3$. A célpont a **$(3; 3)$**.`,
      questionTypeBadge: 'Számozott négyzetháló',
    },
    {
      id: 'nh6-e-7',
      question: `Miért **nem lehet** a négyzetháló rácsvonalain $5$ lépésnél rövidebb úton eljutni a $(2; 1)$ pontból a $(4; 4)$ pontba?`,
      options: [
        'Mert átlósan csak páratlan számú lépés van',
        'Mert legalább $2$ lépést jobbra és $3$ lépést fel kötelező megtenni',
        'Mert a $(4; 4)$ pont a $(2; 1)$ alatt van',
        'Mert minden rácsút páros hosszúságú',
      ],
      correctAnswer: 1,
      explanation: `A vízszintes különbség $4 - 2 = 2$, a függőleges $4 - 1 = 3$, így legalább $2 + 3 = 5$ rácslépés mindenképp szükséges.`,
      questionTypeBadge: 'Legrövidebb út elve',
    },
    {
      id: 'nh6-e-8',
      question: `Egy robot a $(3; 2)$ pontból a $(3; 7)$ pontba mozog. Melyik irányba és hány lépést tett meg a legrövidebb úton?`,
      options: [
        '$5$ lépést jobbra',
        '$5$ lépést felfelé',
        '$4$ lépést felfelé',
        '$5$ lépést lefelé',
      ],
      correctAnswer: 1,
      explanation: `Az oszlop változatlan ($3 = 3$), a sor $2$-ről $7$-re nő ($7 - 2 = 5$), tehát **$5$ lépést felfelé** tett meg.`,
      questionTypeBadge: 'Elmozdulás leolvasása',
    },
    {
      id: 'nh6-e-9',
      question: `Ha egy pont helyét a négyzethálón az **$(5; 2)$** számpár adja meg, mit jelent az **$5$** és mit a **$2$**?`,
      options: [
        '$5$. sor és $2$. oszlop',
        '$5$. oszlop és $2$. sor',
        'Összesen $5 + 2 = 7$ lépés a jobb széltől',
        'A mező szélessége $5$ és magassága $2$',
      ],
      correctAnswer: 1,
      explanation: `Az oszlop–sor sorrend szerint az első szám (**$5$**) az oszlop, a második szám (**$2$**) a sor.`,
      questionTypeBadge: 'Számpáros jelölés',
    },
    {
      id: 'nh6-e-10',
      question: `Rácslépésekkel mérve melyik mező van a **legközelebb** az **$A1$** mezőhöz?`,
      options: ['$C2$', '$B3$', '$D1$', '$B2$'],
      correctAnswer: 3,
      explanation: `Távolságok az $A1$-től: $C2 \\to 2 + 1 = 3$; $B3 \\to 1 + 2 = 3$; $D1 \\to 3 + 0 = 3$; **$B2 \\to 1 + 1 = 2$** lépés (ez a legkisebb).`,
      questionTypeBadge: 'Manhattan-távolság',
    },
  ],
  medium: [
    {
      id: 'nh6-m-1',
      question: `Az ábrán az $S(0; 0)$ pontból a $C(5; 3)$ pontba szeretnél eljutni csak rácsvonalakon. A piros $\\times$-szel jelölt $(2; 1)$ és $(3; 2)$ csomópontok le vannak zárva. Hány lépés a **legrövidebb** szabad út hossza?`,
      options: ['$8$ lépés', '$9$ lépés', '$10$ lépés', '$7$ lépés'],
      correctAnswer: 0,
      explanation: `Akadály nélkül $5 + 3 = 8$ lépés lenne. Mivel a két akadály kikerülhető úgy is, hogy csak jobbra és felfelé lépünk (pl. fel $(0; 3)$-ra, majd végig jobbra $(5; 3)$-ra), a legrövidebb út továbbra is **$8$ lépés**.`,
      questionTypeBadge: 'Akadály kikerülése',
      figure: (
        <GridPathFigure
          cols={5}
          rows={3}
          colLabels={['0', '1', '2', '3', '4', '5']}
          rowLabels={['0', '1', '2', '3']}
          start={{ c: 0, r: 0, label: 'S' }}
          end={{ c: 5, r: 3, label: 'C' }}
          blockedNodes={[
            [2, 1],
            [3, 2],
          ]}
          ariaLabel="5x3-as rács S és C ponttal és két lezárt csomóponttal"
          maxWidth={410}
        />
      ),
    },
    {
      id: 'nh6-m-2',
      question: `Peti a $(1; 1)$ pontból a $(4; 5)$ pontba ment. Útközben **tévedésből lépett $1$-et balra**, majd ezt korrigálva elért $(4; 5)$-be (más felesleges lépése nem volt). Hány lépést tett meg összesen?`,
      options: ['$7$ lépést', '$8$ lépést', '$9$ lépést', '$10$ lépést'],
      correctAnswer: 2,
      explanation: `A legrövidebb út $(4 - 1) + (5 - 1) = 3 + 4 = 7$ lépés. Az $1$ rossz irányú lépést $1$ plusz lépéssel vissza kell hozni, így $+2$ lépés adódik: $7 + 2 = \\mathbf{9}$ lépés.`,
      questionTypeBadge: 'Kerülő hatása',
    },
    {
      id: 'nh6-m-3',
      question: `A **$B2$**, **$E2$** és **$E6$** mezők egy tengelypárhuzamos téglalap három sarka a négyzethálón. Melyik mező a téglalap **negyedik** sarka?`,
      options: ['$B5$', '$B6$', '$C6$', '$E5$'],
      correctAnswer: 1,
      explanation: `A $B2$ és az $E2$ a $2$. sorban van; az $E2$ és az $E6$ az $E$ oszlopban. A hiányzó saroknak a $B$ oszlopban és a $6$. sorban kell lennie: **$B6$**.`,
      questionTypeBadge: 'Téglalap csúcsa',
    },
    {
      id: 'nh6-m-4',
      question: `A $(2; 3)$ pontból két tanuló indul el. Tomi lépései: *$4$ jobbra, $2$ fel, $1$ balra*. Kata lépései: *$3$ jobbra, $3$ fel, $1$ le*. Melyik állítás igaz?`,
      options: [
        'Tomi kevesebb lépést tett, és más pontba értek',
        'Kata kevesebb lépést tett, de mindketten az $(5; 5)$ pontba értek',
        'Mindketten $7$ lépést tettek, és mindketten az $(5; 5)$ pontba értek',
        'Mindketten $5$ lépést tettek, és a $(6; 5)$ pontba értek',
      ],
      correctAnswer: 2,
      explanation: `Tomi: $4 + 2 + 1 = 7$ lépés, helye $(2 + 4 - 1; 3 + 2) = (5; 5)$. Kata: $3 + 3 + 1 = 7$ lépés, helye $(2 + 3; 3 + 3 - 1) = (5; 5)$. Tehát mindketten **$7$ lépést** tettek, és az **$(5; 5)$** pontba értek.`,
      questionTypeBadge: 'Útvonalak összehasonlítása',
    },
    {
      id: 'nh6-m-5',
      question: `Az ábrán két különböző útvonal látható az $S$ pontból a $C$ pontba. Mennyivel **hosszabb** a piros szaggatott útvonal a zöld útvonalnál?`,
      options: ['$1$ lépéssel', '$2$ lépéssel', '$3$ lépéssel', '$4$ lépéssel'],
      correctAnswer: 1,
      explanation: `A zöld út $4$ jobbra $+$ $2$ fel $= 6$ lépés. A piros szaggatott út $3$ fel $+$ $4$ jobbra $+$ $1$ le $= 8$ lépés. A különbség $8 - 6 = \\mathbf{2}$ lépés.`,
      questionTypeBadge: 'Úthossz különbsége',
      figure: (
        <GridPathFigure
          cols={4}
          rows={3}
          start={{ c: 0, r: 0, label: 'S' }}
          end={{ c: 4, r: 2, label: 'C' }}
          paths={[
            {
              nodes: [
                [0, 0],
                [4, 0],
                [4, 2],
              ],
              tone: 'emerald',
              showArrows: true,
            },
            {
              nodes: [
                [0, 0],
                [0, 3],
                [4, 3],
                [4, 2],
              ],
              tone: 'rose',
              dashed: true,
              showArrows: true,
            },
          ]}
          ariaLabel="Két különböző hosszú útvonal az S és C pont között"
          maxWidth={390}
        />
      ),
    },
    {
      id: 'nh6-m-6',
      question: `Mekkora a legrövidebb rácstávolság az $A(1; 4)$ és a $B(6; 1)$ pontok között?`,
      options: ['$7$ egység', '$8$ egység', '$9$ egység', '$10$ egység'],
      correctAnswer: 1,
      explanation: `Vízszintesen $6 - 1 = 5$, függőlegesen $4 - 1 = 3$ lépés a különbség, így a legrövidebb rácstávolság $5 + 3 = \\mathbf{8}$ egység.`,
      questionTypeBadge: 'Manhattan-távolság',
    },
    {
      id: 'nh6-m-7',
      question: `Egy futár a $(4; 4)$ pontból elvisz egy csomagot a $(7; 4)$ pontba, onnan a $(7; 1)$ pontba, majd visszatér a $(4; 4)$ pontba (mindig a legrövidebb rácsutakon). Hány lépést tett meg összesen?`,
      options: ['$9$ lépést', '$10$ lépést', '$12$ lépést', '$14$ lépést'],
      correctAnswer: 2,
      explanation: `1. szakasz $(4; 4) \\to (7; 4)$: $3$ lépés. 2. szakasz $(7; 4) \\to (7; 1)$: $3$ lépés. 3. szakasz $(7; 1) \\to (4; 4)$: $3 + 3 = 6$ lépés. Összesen $3 + 3 + 6 = \\mathbf{12}$ lépés.`,
      questionTypeBadge: 'Körút hossza',
    },
    {
      id: 'nh6-m-8',
      question: `Egy $5 \\times 5$-ös négyzethálón a **$C3$** mezőtől pontosan **$2$ lépés** távolságra (csak jobbra, balra, fel vagy le lépve) hány különböző mező található?`,
      options: ['$4$ mező', '$6$ mező', '$8$ mező', '$12$ mező'],
      correctAnswer: 2,
      explanation: `Egyenesen $2$ lépésre $4$ mező van ($A3, E3, C5, C1$), és $1$-et oldalra + $1$-et fel/le lépve még $4$ mező ($B4, D4, B2, D2$). Összesen $4 + 4 = \\mathbf{8}$ mező.`,
      questionTypeBadge: 'Elérhető mezők',
    },
    {
      id: 'nh6-m-9',
      question: `Ha egy kiinduló pontból **$3$-at jobbra** és **$2$-t le** lépve a **$(7; 4)$** pontba jutunk, melyik volt a kiindulópont?`,
      options: ['$(4; 6)$', '$(4; 2)$', '$(10; 2)$', '$(10; 6)$'],
      correctAnswer: 0,
      explanation: `Visszafelé lépve ($3$ balra, $2$ fel): $7 - 3 = 4$ és $4 + 2 = 6$, tehát a kiindulópont a **$(4; 6)$**.`,
      questionTypeBadge: 'Visszafelé keresés',
    },
    {
      id: 'nh6-m-10',
      question: `Melyik mező érhető el a $(2; 2)$ mezőről pontosan **$3$ rácslépéssel** (lépés csak jobbra, balra, fel vagy le)?`,
      options: ['$(4; 3)$', '$(4; 4)$', '$(5; 3)$', '$(3; 3)$'],
      correctAnswer: 0,
      explanation: `Számoljuk ki a távolságot $(2; 2)$-től: $(4; 3)$-ig $|4-2| + |3-2| = 2 + 1 = \\mathbf{3}$ lépés (a többi opció $4$, $4$ illetve $2$ lépésre van).`,
      questionTypeBadge: 'Távolság ellenőrzése',
    },
  ],
  hard: [
    {
      id: 'nh6-h-1',
      question: `Az ábrán a $4 \\times 3$-as rácson az $S(1; 1)$ pontból a $C(3; 2)$ pontba kell eljutni, de a **$(2; 1)$** és az **$(1; 2)$** csomópontok le vannak zárva. Legalább hány lépésből áll a szabad útvonal?`,
      options: ['$3$ lépés', '$4$ lépés', '$5$ lépés', '$7$ lépés'],
      correctAnswer: 2,
      explanation: `$S(1; 1)$-ből sem jobbra $(2; 1)$, sem felfelé $(1; 2)$ nem mehetünk, ezért lefelé kell kerülni $(1; 0)$-ra: $(1; 1) \\to (1; 0) \\to (2; 0) \\to (3; 0) \\to (3; 1) \\to (3; 2)$, ami **$5$ lépés**.`,
      questionTypeBadge: 'Kötelező kerülő',
      figure: (
        <GridPathFigure
          cols={4}
          rows={3}
          colLabels={['0', '1', '2', '3', '4']}
          rowLabels={['0', '1', '2', '3']}
          start={{ c: 1, r: 1, label: 'S' }}
          end={{ c: 3, r: 2, label: 'C' }}
          blockedNodes={[
            [2, 1],
            [1, 2],
          ]}
          ariaLabel="4x3-as rács S és C ponttal és két blokkoló akadállyal"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'nh6-h-2',
      question: `Egy postás a $(1; 1)$ pontból indulva sorban meglátogatja az $A(3; 4)$, a $B(5; 2)$ és a $C(1; 5)$ pontokat, mindig a legrövidebb rácsutakon. Hány lépést tesz meg összesen?`,
      options: ['$14$ lépést', '$15$ lépést', '$16$ lépést', '$18$ lépést'],
      correctAnswer: 2,
      explanation: `$(1; 1) \\to (3; 4)$: $2 + 3 = 5$ lépés; $(3; 4) \\to (5; 2)$: $2 + 2 = 4$ lépés; $(5; 2) \\to (1; 5)$: $4 + 3 = 7$ lépés. Összesen $5 + 4 + 7 = \\mathbf{16}$ lépés.`,
      questionTypeBadge: 'Több állomásos út',
    },
    {
      id: 'nh6-h-3',
      question: `A $(2; 2)$ és a $(6; 2)$ mezők között pontosan félúton lévő $F$ mező milyen távolságra van rácslépésben a $(4; 5)$ mezőtől, és melyik ez az $F$ mező?`,
      options: [
        '$F(4; 2)$, távolsága $3$ lépés',
        '$F(3; 2)$, távolsága $4$ lépés',
        '$F(4; 2)$, távolsága $4$ lépés',
        '$F(5; 2)$, távolsága $3$ lépés',
      ],
      correctAnswer: 0,
      explanation: `A $2$ és $6$ középső oszlopa a $4$, így $F(4; 2)$. Innen a $(4; 5)$ mező $5 - 2 = \\mathbf{3}$ lépésre van felfelé.`,
      questionTypeBadge: 'Félút és távolság',
    },
    {
      id: 'nh6-h-4',
      question: `Az ábrán látható $5 \\times 5$-ös négyzethálón az $S$ ($1$; $1$) mezőről a $C$ ($5$; $5$) mezőre szeretnénk eljutni, a $3$. oszlop első négy mezője azonban le van zárva. Mennyi a legrövidebb szabad út hossza?`,
      options: ['$8$ lépés', '$9$ lépés', '$10$ lépés', '$12$ lépés'],
      correctAnswer: 0,
      explanation: `Ha az $1$. oszlopon felmegyünk az $5$. sorba ($(1; 1) \\to (1; 5)$: $4$ lépés fel), majd az $5$. sorban átmegyünk jobbra ($(1; 5) \\to (5; 5)$: $4$ lépés jobbra), elkerüljük az akadályt visszalépés nélkül, így az út **$8$ lépés**.`,
      questionTypeBadge: 'Akadály kikerülése',
      figure: (
        <ChessGridFigure
          colLabels={['1', '2', '3', '4', '5']}
          rowLabels={['1', '2', '3', '4', '5']}
          checkerboard={false}
          cells={[
            { col: 0, row: 0, label: 'S', tone: 'emerald' },
            { col: 4, row: 4, label: 'C', tone: 'purple' },
          ]}
          blocked={[
            { col: 2, row: 0 },
            { col: 2, row: 1 },
            { col: 2, row: 2 },
            { col: 2, row: 3 },
          ]}
          ariaLabel="5x5-ös négyzetháló S és C mezővel és négy lezárt mezővel a 3. oszlopban"
          maxWidth={370}
        />
      ),
    },
    {
      id: 'nh6-h-5',
      question: `Egy $4 \\times 4$-es négyzethálón (oszlopok $1$–$4$, sorok $1$–$4$) a $(2; 3)$ mezőről indulsz, és egy **$6$ lépésből álló zárt körsétával** vissza kell térned a $(2; 3)$ mezőre (a tábláról nem léphetsz le). **Legfeljebb hány** lépést tehetsz **jobbra** ebben a sétában?`,
      options: ['$1$ lépést', '$2$ lépést', '$3$ lépést', '$4$ lépést'],
      correctAnswer: 1,
      explanation: `A $2$. oszlopból a $4$. oszlop széléig csak $4 - 2 = 2$ lépés fér el jobbra, különben lelépnél a tábláról! (Például $2$ jobbra, $1$ fel, $2$ balra, $1$ le $= 6$ lépés.) Tehát legfeljebb **$2$ lépést** tehetsz jobbra.`,
      questionTypeBadge: 'Korlátos körséta',
    },
    {
      id: 'nh6-h-6',
      question: `Melyik pont fekszik rajta valamilyen **legrövidebb** úton az $(1; 1)$ és az $(5; 4)$ pont között (vagyis elérhető $(1; 1)$-ből csak jobbra és felfelé lépve úgy, hogy onnan tovább is csak jobbra és felfelé lépve jutunk $(5; 4)$-be)?`,
      options: ['$(3; 5)$', '$(6; 2)$', '$(3; 2)$', '$(0; 3)$'],
      correctAnswer: 2,
      explanation: `Csak jobbra és felfelé lépve az oszlopnak $1$ és $5$ között, a sornak $1$ és $4$ között kell lennie. Ezt kizárólag a **$(3; 2)$** teljesíti.`,
      questionTypeBadge: 'Legrövidebb út mezői',
    },
    {
      id: 'nh6-h-7',
      question: `Egy bábu az $A1$ mezőről csak jobbra és felfelé lépve pontosan **$9$ lépés** hosszú utat tesz meg egy $8 \\times 8$-as sakktáblán. Melyik mezőre **NEM** érkezhetett?`,
      options: ['$E6$', '$G4$', '$C8$', '$F4$'],
      correctAnswer: 3,
      explanation: `Számoljuk ki a lépésszámot $A1$-ből: $E6 \\to 4 + 5 = 9$; $G4 \\to 6 + 3 = 9$; $C8 \\to 2 + 7 = 9$; viszont **$F4 \\to 5 + 3 = 8$** lépés, tehát az $F4$-re nem érkezhetett $9$ lépéssel.`,
      questionTypeBadge: 'Lépésszám ellenőrzése',
    },
    {
      id: 'nh6-h-8',
      question: `Egy $3 \\times 2$-es rácson ($0$-tól $3$-ig oszlopok, $0$-tól $2$-ig sorok) az $(1; 1)$ csomópont le van zárva. Hány különböző legrövidebb útvonal vezet $(0; 0)$-ból $(3; 2)$-be csak **jobbra és felfelé** lépve?`,
      options: [
        '$3$ különböző út',
        '$4$ különböző út',
        '$5$ különböző út',
        '$6$ különböző út',
      ],
      correctAnswer: 1,
      explanation: `Ha először felfelé indulunk, $(1; 1)$ tiltása miatt végig fel kell menni $(0; 2)$-ig, innen $1$ út vezet $(3; 2)$-be ($\\text{FFJJJ}$). Ha először jobbra indulunk $(1; 0)$-ra, $(1; 1)$ tiltása miatt tovább kell lépni $(2; 0)$-ra, ahonnan $3$ út vezet $(3; 2)$-be ($\\text{JJFFJ}, \\text{JJFJF}, \\text{JJJFF}$). Összesen $1 + 3 = \\mathbf{4}$ különböző út.`,
      questionTypeBadge: 'Utak összeszámolása',
    },
    {
      id: 'nh6-h-9',
      question: `Dóra a $(2; 1)$ pontból indulva megteszi a *„$3$ jobbra, $2$ fel”* utat, majd az érkezési pontból **még egyszer** megteszi pontosan ugyanezt a *„$3$ jobbra, $2$ fel”* utat. Hol áll most?`,
      options: ['$(5; 3)$', '$(6; 4)$', '$(8; 5)$', '$(9; 5)$'],
      correctAnswer: 2,
      explanation: `Az 1. szakasz után $(2+3; 1+2) = (5; 3)$-ra ér, a 2. szakasz után $(5+3; 3+2) = \\mathbf{(8; 5)}$-re érkezik.`,
      questionTypeBadge: 'Ismételt elmozdulás',
    },
    {
      id: 'nh6-h-10',
      question: `Egy $5 \\times 5$-ös parkban ($0$-tól $5$-ig minden irányban) Peti $(0; 0)$-ból $(5; 5)$-be megy a legrövidebb úton úgy, hogy útközben **érinti a $(2; 4)$ pavilont** is. Hány lépésből áll az útja?`,
      options: ['$10$ lépésből', '$11$ lépésből', '$12$ lépésből', '$14$ lépésből'],
      correctAnswer: 0,
      explanation: `Mivel $(2; 4)$ teljesíti a $0 \\le 2 \\le 5$ és $0 \\le 4 \\le 5$ feltételt, a pavilon rajta van egy legrövidebb úton! $(0; 0) \\to (2; 4)$ pontosan $2 + 4 = 6$ lépés, onnan $(5; 5)$-be $3 + 1 = 4$ lépés; összesen $6 + 4 = \\mathbf{10}$ lépés.`,
      questionTypeBadge: 'Köztes érintési pont',
    },
  ],
  cheatSheets: [
    {
      title: 'Számozott négyzetháló (oszlop; sor)',
      items: [
        'Az első szám mindig a vízszintes oszlop, a második a függőleges sor — pl. $(3; 2)$ jelentése: $3$. oszlop, $2$. sor.',
        'Ez a rendezett számpár készíti elő a következő lecke koordináta-rendszerét!',
      ],
    },
    {
      title: 'Legrövidebb út (Manhattan-távolság)',
      items: [
        'Rácsvonalakon $(c_1; r_1)$-ből $(c_2; r_2)$-be a legrövidebb út hossza: vízszintes lépések $+$ függőleges lépések.',
        'Minden olyan út egyformán legrövidebb, amelyben **nincs visszalépés** (ellenkező irányú lépés).',
      ],
    },
    {
      title: 'Akadályok és kerülők',
      items: [
        'Ha az akadály kikerülhető csak jó irányú (pl. jobbra és fel) lépésekkel, a legrövidebb út hossza **nem nő**.',
        'Ha az akadály miatt $1$ lépést ellentétes irányba kell lépni, az legalább **$+2$ többletlépést** jelent.',
      ],
    },
  ],
};
