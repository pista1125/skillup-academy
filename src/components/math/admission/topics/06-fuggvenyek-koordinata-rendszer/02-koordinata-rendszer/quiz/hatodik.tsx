import type { PracticeQuizSet } from '../../../../types';
import { CoordPlaneFigure } from '../figures';

/**
 * 6.2 A derékszögű koordináta-rendszer, pontok ábrázolása – gyakorló kvíz a 6. osztályosoknak ('6-osztaly').
 * Tengelyek, origó, pontok leolvasása és ábrázolása (negatív és feles koordinátákkal is), pontok a tengelyeken, a négy síknegyed.
 */
export const koordinataRendszerQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'kr6-e-1',
      question: `Mi a derékszögű koordináta-rendszer kezdőpontjának (az origónak) a koordinátája?`,
      options: ['$(1; 1)$', '$(0; 0)$', '$(0; 1)$', '$(1; 0)$'],
      correctAnswer: 1,
      explanation: `A két tengely metszéspontja az origó, amelynek mindkét koordinátája nulla: $\\mathbf{(0; 0)}$.`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'kr6-e-2',
      question: `Melyik síknegyedben található a $P(3; -4)$ pont?`,
      options: ['I. síknegyed', 'II. síknegyed', 'III. síknegyed', 'IV. síknegyed'],
      correctAnswer: 3,
      explanation: `Az $x = 3$ pozitív (jobbra), az $y = -4$ negatív (lefelé), így a pont a **IV. síknegyedben** helyezkedik el.`,
      questionTypeBadge: 'Síknegyed felismerése',
    },
    {
      id: 'kr6-e-3',
      question: `Melyik pont fekszik pontosan az **$y$-tengelyen**?`,
      options: ['$(4; 0)$', '$(0; 5)$', '$(3; 3)$', '$(-2; 1)$'],
      correctAnswer: 1,
      explanation: `Az $y$-tengely minden pontjának első ($x$) koordinátája $0$, tehát az $\\mathbf{(0; 5)}$ pont van az $y$-tengelyen.`,
      questionTypeBadge: 'Pont a tengelyen',
    },
    {
      id: 'kr6-e-4',
      question: `Melyik pont fekszik pontosan az **$x$-tengelyen**?`,
      options: ['$(0; -3)$', '$(-5; 0)$', '$(1; 2)$', '$(2; -2)$'],
      correctAnswer: 1,
      explanation: `Az $x$-tengely minden pontjának második ($y$) koordinátája $0$, ezért a $\\mathbf{(-5; 0)}$ pont van az $x$-tengelyen.`,
      questionTypeBadge: 'Pont a tengelyen',
    },
    {
      id: 'kr6-e-5',
      question: `Olvasd le az ábráról a $P$ pont koordinátáit!`,
      options: ['$(2; 3)$', '$(3; 2)$', '$(-3; 2)$', '$(3; -2)$'],
      correctAnswer: 1,
      explanation: `Az origóból $3$ egységet lépünk jobbra ($x = 3$) és $2$ egységet felfelé ($y = 2$), így a pont $\\mathbf{(3; 2)}$.`,
      questionTypeBadge: 'Pont leolvasása ábráról',
      figure: (
        <CoordPlaneFigure
          xMin={-4}
          xMax={4}
          yMin={-3}
          yMax={3}
          points={[{ label: 'P', x: 3, y: 2, color: 'purple', showCoords: false, dx: 8, dy: -8 }]}
          maxWidth={380}
          ariaLabel="Koordináta-rendszer egy ismeretlen koordinátájú P ponttal"
        />
      ),
    },
    {
      id: 'kr6-e-6',
      question: `Melyik síknegyedben vannak **mindkét** koordinátája szerint negatív pontok (például $(-2; -5)$)?`,
      options: ['I. síknegyed', 'II. síknegyed', 'III. síknegyed', 'IV. síknegyed'],
      correctAnswer: 2,
      explanation: `Balra ($x < 0$) és lefelé ($y < 0$) a **III. síknegyed** található.`,
      questionTypeBadge: 'Síknegyed előjelei',
    },
    {
      id: 'kr6-e-7',
      question: `Hogyan jutunk el az origóból az $A(-4; 1)$ pontba?`,
      options: [
        '$4$ egységet balra, majd $1$ egységet felfelé',
        '$4$ egységet jobbra, majd $1$ egységet lefelé',
        '$1$ egységet balra, majd $4$ egységet felfelé',
        '$4$ egységet lefelé, majd $1$ egységet jobbra',
      ],
      correctAnswer: 0,
      explanation: `Az $x = -4$ jelentése $4$ egység balra, az $y = 1$ jelentése $1$ egység felfelé.`,
      questionTypeBadge: 'Lépésirányok',
    },
    {
      id: 'kr6-e-8',
      question: `Melyik pont található a **II. síknegyedben**?`,
      options: ['$(3; 4)$', '$(-3; 4)$', '$(-3; -4)$', '$(3; -4)$'],
      correctAnswer: 1,
      explanation: `A II. síknegyedben az $x$ negatív, az $y$ pozitív (bal felső tartomány), vagyis $\\mathbf{(-3; 4)}$.`,
      questionTypeBadge: 'Síknegyed felismerése',
    },
    {
      id: 'kr6-e-9',
      question: `Mi a neve a derékszögű koordináta-rendszer vízszintes tengelyének?`,
      options: ['$y$-tengely (ordinátatengely)', '$x$-tengely (abszcisszatengely)', 'Origó', 'Síknegyed'],
      correctAnswer: 1,
      explanation: `A vízszintes tengely az **$x$-tengely**, más néven abszcisszatengely.`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'kr6-e-10',
      question: `Melyik szám az $R(-6; 5)$ pont **második** (függőleges) koordinátája?`,
      options: ['$-6$', '$5$', '$-1$', '$11$'],
      correctAnswer: 1,
      explanation: `A $(x; y)$ számpárban az első szám ($-6$) az $x$, a második szám ($\\mathbf{5}$) az $y$ (függőleges) koordináta.`,
      questionTypeBadge: 'Koordinátapár részei',
    },
  ],
  medium: [
    {
      id: 'kr6-m-1',
      question: `Olvasd le az ábráról a $K$ pont koordinátáit!`,
      options: ['$(-2; 3)$', '$(3; -2)$', '$(-3; 2)$', '$(-3; -2)$'],
      correctAnswer: 2,
      explanation: `Az origóból $3$ egységet balra ($x = -3$) és $2$ egységet felfelé ($y = 2$) lépünk, így a pont $\\mathbf{(-3; 2)}$.`,
      questionTypeBadge: 'Pont leolvasása ábráról',
      figure: (
        <CoordPlaneFigure
          xMin={-4}
          xMax={4}
          yMin={-3}
          yMax={3}
          points={[{ label: 'K', x: -3, y: 2, color: 'indigo', showCoords: false, dx: -16, dy: -8 }]}
          maxWidth={380}
          ariaLabel="Koordináta-rendszer egy megjelölt K ponttal"
        />
      ),
    },
    {
      id: 'kr6-m-2',
      question: `Olvasd le az ábrán a feles segédrács segítségével jelölt $M$ pont koordinátáit!`,
      options: ['$(1{,}5; -2)$', '$(-2; 1{,}5)$', '$(2{,}5; -2)$', '$(1{,}5; -1{,}5)$'],
      correctAnswer: 0,
      explanation: `Vízszintesen az $1$ és a $2$ között félúton áll ($x = 1{,}5$), függőlegesen $-2$-nél ($y = -2$), tehát $\\mathbf{(1{,}5; -2)}$.`,
      questionTypeBadge: 'Feles koordináta',
      figure: (
        <CoordPlaneFigure
          xMin={-3}
          xMax={4}
          yMin={-3}
          yMax={3}
          halfGrid
          points={[{ label: 'M', x: 1.5, y: -2, color: 'amber', showCoords: false, dx: 8, dy: 14 }]}
          maxWidth={380}
          ariaLabel="Koordináta-rendszer feles segédráccsal és egy megjelölt M ponttal"
        />
      ),
    },
    {
      id: 'kr6-m-3',
      question: `Ha a $P(-2; 3)$ pontból elindulva $5$ egységet lépünk **jobbra** és $4$ egységet **lefelé**, melyik pontba érkezünk?`,
      options: ['$(3; -1)$', '$(-7; 7)$', '$(3; 7)$', '$(2; -2)$'],
      correctAnswer: 0,
      explanation: `Az új koordináták: $x = -2 + 5 = 3$, $y = 3 - 4 = -1$. A célpont tehát $\\mathbf{(3; -1)}$.`,
      questionTypeBadge: 'Lépkedés a rácson',
    },
    {
      id: 'kr6-m-4',
      question: `Az alábbi négy pont közül **hány** található az **I. síknegyedben**? $A(2; 5)$, $B(0; 4)$, $C(-1; 3)$, $D(6; 1)$`,
      options: ['$1$ pont', '$2$ pont', '$3$ pont', '$4$ pont'],
      correctAnswer: 1,
      explanation: `Az I. síknegyedben mindkét koordináta szigorúan pozitív: $A(2; 5)$ és $D(6; 1)$ tartozik ide ($\\mathbf{2}$ pont). A $B(0; 4)$ az $y$-tengelyen van, nem síknegyedben!`,
      questionTypeBadge: 'Síknegyedek számlálása',
    },
    {
      id: 'kr6-m-5',
      question: `Melyik pont fekszik a **legközelebb** az origóhoz az alábbiak közül?`,
      options: ['$(0; 3)$', '$(-2; 0)$', '$(1; 0)$', '$(0; -4)$'],
      correctAnswer: 2,
      explanation: `Az $(1; 0)$ pont mindössze $1$ egységre van az origótól, míg a többiek $2$, $3$, illetve $4$ egységre.`,
      questionTypeBadge: 'Távolság a tengelyen',
    },
    {
      id: 'kr6-m-6',
      question: `Az ábrán jelölt **?** pont az $x$-tengely alatt van, a $-2$ és a $-3$ között félúton balra. Mik a koordinátái?`,
      options: ['$(-2{,}5; -1{,}5)$', '$(-1{,}5; -2{,}5)$', '$(-2{,}5; -2)$', '$(-2; -1{,}5)$'],
      correctAnswer: 0,
      explanation: `Vízszintesen $-2$ és $-3$ között félúton ($x = -2{,}5$), függőlegesen $-1$ és $-2$ között félúton ($y = -1{,}5$) található, így $\\mathbf{(-2{,}5; -1{,}5)}$.`,
      questionTypeBadge: 'Feles koordináta',
      figure: (
        <CoordPlaneFigure
          xMin={-4}
          xMax={3}
          yMin={-3}
          yMax={2}
          halfGrid
          points={[{ label: '?', x: -2.5, y: -1.5, color: 'rose', isMystery: true, showCoords: false, dx: 8, dy: 14 }]}
          maxWidth={380}
          ariaLabel="Koordináta-rendszer feles segédráccsal és egy kérdőjeles ponttal a III. síknegyedben"
        />
      ),
    },
    {
      id: 'kr6-m-7',
      question: `Egy pont $x$ koordinátája $-4$, és pontosan az **$x$-tengelyen** fekszik. Mi a pont koordinátapárja?`,
      options: ['$(0; -4)$', '$(-4; 0)$', '$(-4; -4)$', '$(4; 0)$'],
      correctAnswer: 1,
      explanation: `Az $x$-tengely minden pontjában $y = 0$, az adott első koordináta pedig $-4$, tehát $\\mathbf{(-4; 0)}$.`,
      questionTypeBadge: 'Pont a tengelyen',
    },
    {
      id: 'kr6-m-8',
      question: `A $T(4; -2)$ pontból hogyan jutunk el az **origóba**?`,
      options: [
        '$4$ egységet balra és $2$ egységet felfelé',
        '$4$ egységet jobbra és $2$ egységet lefelé',
        '$2$ egységet balra és $4$ egységet felfelé',
        '$4$ egységet balra és $2$ egységet lefelé',
      ],
      correctAnswer: 0,
      explanation: `A $4$-ből $0$-ba $4$ egység **balra** ($-4$), a $-2$-ből $0$-ba $2$ egység **felfelé** ($+2$) kell lépni.`,
      questionTypeBadge: 'Visszatérés az origóba',
    },
    {
      id: 'kr6-m-9',
      question: `Melyik állítás **IGAZ** a $(-5; 0)$ és a $(0; -5)$ pontokra?`,
      options: [
        'Mindkettő a III. síknegyedben van.',
        'Mindkettő ugyanaz a pont.',
        'Az egyik az $x$-tengelyen, a másik az $y$-tengelyen van.',
        'Mindkettő az $x$-tengelyen van.',
      ],
      correctAnswer: 2,
      explanation: `A $(-5; 0)$ az $x$-tengelyen (mert $y = 0$), míg a $(0; -5)$ az $y$-tengelyen (mert $x = 0$) fekszik.`,
      questionTypeBadge: 'Tengelyek összehasonlítása',
    },
    {
      id: 'kr6-m-10',
      question: `Ha egy pont a **III. síknegyedben** van, és $4$ egységet lépünk belőle jobbra, $0$-t felfelé, melyik síknegyedbe **kerülhet**?`,
      options: ['Csak a II. síknegyedbe', 'A III. vagy a IV. síknegyedbe (vagy az y-tengelyre)', 'Csak az I. síknegyedbe', 'Az x-tengelyre'],
      correctAnswer: 1,
      explanation: `A III. síknegyedben $y < 0$ marad változatlan. Az $x$ nő $4$-gyel, így maradhat negatív (**III.**), válhat $0$-vá (**$y$-tengely**), vagy lehet pozitív (**IV.**).`,
      questionTypeBadge: 'Síknegyed-logika',
    },
  ],
  hard: [
    {
      id: 'kr6-h-1',
      question: `A $K$ pontból elindulva $3$ egységet léptünk **balra** és $5$ egységet **felfelé**, így az $L(-1; 2)$ pontba érkeztünk. Mik voltak a $K$ pont koordinátái?`,
      options: ['$(2; -3)$', '$(-4; 7)$', '$(2; 7)$', '$(-4; -3)$'],
      correctAnswer: 0,
      explanation: `Visszafelé fordítjuk a lépéseket: $x_K = -1 + 3 = 2$ (jobbra) és $y_K = 2 - 5 = -3$ (lefelé). Ellenőrzés: $(2 - 3; -3 + 5) = (-1; 2)$. ✓ Tehát $\\mathbf{(2; -3)}$.`,
      questionTypeBadge: 'Visszafele lépkedés',
    },
    {
      id: 'kr6-h-2',
      question: `Egy pont mindkét koordinátája egész szám, a koordináták összege $0$, az első koordinátája pedig $-3$. Melyik síknegyedben van ez a pont?`,
      options: ['I. síknegyed', 'II. síknegyed', 'III. síknegyed', 'IV. síknegyed'],
      correctAnswer: 1,
      explanation: `Ha $x = -3$ és $x + y = 0$, akkor $y = 3$. A $(-3; 3)$ pontban $x < 0$ és $y > 0$, tehát a **II. síknegyedben** található.`,
      questionTypeBadge: 'Feltételes pontkeresés',
    },
    {
      id: 'kr6-h-3',
      question: `Egy $B$ pont az $x$-tengelytől $3$ egységre **alatta**, az $y$-tengelytől pedig $2{,}5$ egységre **balra** fekszik. Mi a $B$ pont koordinátája?`,
      options: ['$(-3; -2{,}5)$', '$(-2{,}5; -3)$', '$(2{,}5; -3)$', '$(-2{,}5; 3)$'],
      correctAnswer: 1,
      explanation: `Az $y$-tengelytől $2{,}5$ egységre balra azt jelenti, hogy $x = -2{,}5$; az $x$-tengelytől $3$ egységre alatta azt jelenti, hogy $y = -3$. Tehát $\\mathbf{(-2{,}5; -3)}$.`,
      questionTypeBadge: 'Tengelytávolságból pont',
    },
    {
      id: 'kr6-h-4',
      question: `Az ábrán az $A$ és $B$ pontok láthatók. Ha az $A$ pontból egyenesen a $B$ pontba akarunk lépni rácsvonalak mentén, mennyit kell lépnünk?`,
      options: [
        '$5$ egységet jobbra és $4$ egységet lefelé',
        '$4$ egységet jobbra és $5$ egységet lefelé',
        '$5$ egységet balra és $4$ egységet felfelé',
        '$1$ egységet jobbra és $2$ egységet lefelé',
      ],
      correctAnswer: 0,
      explanation: `Az $A(-2; 3)$ pontból a $B(3; -1)$ pontba $x$-ben $3 - (-2) = 5$ egységet **jobbra**, $y$-ban $-1 - 3 = -4$, azaz $4$ egységet **lefelé** kell lépni.`,
      questionTypeBadge: 'Elmozdulás két pont között',
      figure: (
        <CoordPlaneFigure
          xMin={-3}
          xMax={4}
          yMin={-2}
          yMax={4}
          points={[
            { label: 'A', x: -2, y: 3, color: 'purple', showCoords: false, dx: -16, dy: -6 },
            { label: 'B', x: 3, y: -1, color: 'emerald', showCoords: false, dx: 8, dy: 12 },
          ]}
          maxWidth={380}
          ariaLabel="Koordináta-rendszer két ponttal, A a II. síknegyedben, B a IV. síknegyedben"
        />
      ),
    },
    {
      id: 'kr6-h-5',
      question: `Hány olyan pont van a koordináta-rendszerben, amelynek mindkét koordinátája egész szám, a $-2$-nél nagyobb, de a $2$-nél kisebb, és pontosan a **II. síknegyedben** fekszik?`,
      options: ['$1$ pont', '$2$ pont', '$4$ pont', '$9$ pont'],
      correctAnswer: 0,
      explanation: `A $-2$-nél nagyobb és $2$-nél kisebb egészek: $-1, 0, 1$. A II. síknegyedben $x < 0$ (csak $-1$) és $y > 0$ (csak $1$), így egyetlen ilyen pont létezik: $(-1; 1)$, azaz $\\mathbf{1}$ pont.`,
      questionTypeBadge: 'Rácspontok számlálása',
    },
    {
      id: 'kr6-h-6',
      question: `A $P(1{,}5; -2{,}5)$ pontból elindulva lépünk $4$ egységet balra, majd $4{,}5$ egységet felfelé, végül $1$ egységet jobbra. Melyik pontba érkezünk?`,
      options: ['$(-1{,}5; 2)$', '$(-2{,}5; 2)$', '$(-1{,}5; 1{,}5)$', '$(2{,}5; 2)$'],
      correctAnswer: 0,
      explanation: `$x = 1{,}5 - 4 + 1 = -1{,}5$, $y = -2{,}5 + 4{,}5 = 2$. Az érkezési pont $\\mathbf{(-1{,}5; 2)}$.`,
      questionTypeBadge: 'Többlépéses útvonal',
    },
    {
      id: 'kr6-h-7',
      question: `Egy számegyenesen jelölt $A(-5; 2)$ és $B(3; 2)$ pontok között félúton áll a $C$ pont. Mi a $C$ pont koordinátája?`,
      options: ['$(-1; 2)$', '$(1; 2)$', '$(-2; 2)$', '$(4; 2)$'],
      correctAnswer: 0,
      explanation: `Mindkét pont $y = 2$ magasságban van. A $-5$ és a $3$ közötti távolság $8$ egység, ennek fele $4$ egység. $-5 + 4 = -1$, így $\\mathbf{(-1; 2)}$.`,
      questionTypeBadge: 'Középső pont rácson',
    },
    {
      id: 'kr6-h-8',
      question: `Egy $M$ pont az origótól $4$ egységre van, és pontosan az egyik tengelyen fekszik. Ha **nem** a pozitív irányban van és $x = 0$, mi a koordinátája?`,
      options: ['$(-4; 0)$', '$(0; -4)$', '$(0; 4)$', '$(4; 0)$'],
      correctAnswer: 1,
      explanation: `Mivel $x = 0$, a pont az $y$-tengelyen van; mivel nem pozitív irányban és $4$ egységre van az origótól, az csak a $\\mathbf{(0; -4)}$ lehet.`,
      questionTypeBadge: 'Tengelypont meghatározása',
    },
    {
      id: 'kr6-h-9',
      question: `Melyik az egyetlen olyan pont, amely **mindkét** koordináta-tengelyen rajta van?`,
      options: ['$(1; 1)$', '$(0; 1)$', '$(0; 0)$', 'Nincs ilyen pont'],
      correctAnswer: 2,
      explanation: `Az $x$-tengelyen $y = 0$, az $y$-tengelyen $x = 0$; mindkettő egyszerre csak az origóban, a $\\mathbf{(0; 0)}$ pontban teljesül.`,
      questionTypeBadge: 'Tengelyek metszéspontja',
    },
    {
      id: 'kr6-h-10',
      question: `Egy a **IV. síknegyedben** fekvő pont az $y$-tengelytől $4$ egységre, az $x$-tengelytől $2{,}5$ egységre található. Mi a pont koordinátája?`,
      options: ['$(2{,}5; -4)$', '$(4; -2{,}5)$', '$(-4; 2{,}5)$', '$(4; 2{,}5)$'],
      correctAnswer: 1,
      explanation: `A IV. síknegyedben $x > 0$ és $y < 0$. Az $y$-tengelytől mért távolság adja az $x$-et ($4$), az $x$-tengelytől mért távolság az $y$-t ($-2{,}5$), tehát $\\mathbf{(4; -2{,}5)}$.`,
      questionTypeBadge: 'Tengelytávolság és síknegyed',
    },
  ],
  cheatSheets: [
    {
      title: 'Tengelyek és az origó',
      items: [
        'Az $x$-tengely (abszcissza) vízszintes, jobbra nő; az $y$-tengely (ordináta) függőleges, felfelé nő.',
        'A két tengely metszéspontja az origó: $O(0; 0)$.',
        'A $(x; y)$ párban ELŐBB jobbra/balra ($x$), AZTÁN fel/le ($y$) lépünk!',
      ],
    },
    {
      title: 'Pontok a tengelyeken',
      items: [
        'Az $x$-tengely minden pontjában $y = 0$: például $(4; 0)$ vagy $(-3; 0)$.',
        'Az $y$-tengely minden pontjában $x = 0$: például $(0; 5)$ vagy $(0; -2)$.',
        'A tengelyeken lévő pontok egyik síknegyedhez sem tartoznak!',
      ],
    },
    {
      title: 'A négy síknegyed',
      items: [
        'I. síknegyed (jobb felső): $x > 0$, $y > 0$ — pl. $(3; 2)$.',
        'II. síknegyed (bal felső): $x < 0$, $y > 0$ — pl. $(-3; 2)$.',
        'III. síknegyed (bal alsó): $x < 0$, $y < 0$ — pl. $(-3; -2)$.',
        'IV. síknegyed (jobb alsó): $x > 0$, $y < 0$ — pl. $(3; -2)$.',
      ],
    },
    {
      title: 'Feles koordináták és lépegetés',
      items: [
        'A $0{,}5$-re végződő értékek (pl. $1{,}5$ vagy $-2{,}5$) két szomszédos egész rácsvonal között félúton vannak.',
        'Jobbra lépés: $x$ nő; balra lépés: $x$ csökken.',
        'Felfelé lépés: $y$ nő; lefelé lépés: $y$ csökken.',
      ],
    },
  ],
};
