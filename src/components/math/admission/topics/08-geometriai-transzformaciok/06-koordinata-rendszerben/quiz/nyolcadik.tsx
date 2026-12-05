import type { PracticeQuizSet } from '../../../../types';
import {
  CoordAxesReflectionFigure,
  CoordMirrorLineFigure,
  CoordPolygonTransformFigure,
  CoordRotationFigure,
  CoordTranslationFigure,
} from '../figures';

/**
 * 8.6 Transzformációk a koordináta-rendszerben – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * Prefix: ktr8- (10 easy + 10 medium + 10 hard = 30 kérdés).
 */
export const koordinataTranszfQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'ktr8-e-1',
      question: `Mi a $P(2; 3)$ pont **$x$-tengelyre** vonatkozó tükörképének koordinátája?`,
      options: ['$(2; -3)$', '$(-2; 3)$', '$(-2; -3)$', '$(3; 2)$'],
      correctAnswer: 0,
      explanation: `Az $x$-tengelyre tükrözéskor az $x$-koordináta változatlan marad, az $y$ előjelet vált: $(2; 3) \\mapsto \\mathbf{(2; -3)}$.`,
      questionTypeBadge: 'Tükrözés x-tengelyre',
      figure: (
        <CoordAxesReflectionFigure
          px={2}
          py={3}
          mode="x"
          hideImage
          xMax={4}
          yMax={4}
          maxWidth={370}
          ariaLabel="A P(2; 3) pont és az x-tengelyre tükrözött ismeretlen képe"
        />
      ),
    },
    {
      id: 'ktr8-e-2',
      question: `Mi a $P(-3; 4)$ pont **$y$-tengelyre** vonatkozó tükörképének koordinátája?`,
      options: ['$(-3; -4)$', '$(3; 4)$', '$(3; -4)$', '$(4; -3)$'],
      correctAnswer: 1,
      explanation: `Az $y$-tengelyre tükrözéskor az $y$-koordináta marad, az $x$ előjelet vált: $(-3; 4) \\mapsto \\mathbf{(3; 4)}$.`,
      questionTypeBadge: 'Tükrözés y-tengelyre',
      figure: (
        <CoordAxesReflectionFigure
          px={-3}
          py={4}
          mode="y"
          hideImage
          xMax={4}
          yMax={5}
          maxWidth={370}
          ariaLabel="A P(-3; 4) pont és az y-tengelyre tükrözött ismeretlen képe"
        />
      ),
    },
    {
      id: 'ktr8-e-3',
      question: `Tükrözzük az $A(5; -2)$ pontot az **origóra**! Melyik pontot kapjuk?`,
      options: ['$(-5; -2)$', '$(5; 2)$', '$(-5; 2)$', '$(-2; 5)$'],
      correctAnswer: 2,
      explanation: `Origóra tükrözéskor **mindkét** koordináta előjelet vált: $(5; -2) \\mapsto \\mathbf{(-5; 2)}$.`,
      questionTypeBadge: 'Tükrözés origóra',
    },
    {
      id: 'ktr8-e-4',
      question: `Told el a $P(-2; 1)$ pontot a $\\vec{v}(5; -3)$ vektorral! Mi lesz a kapott $P'$ pont koordinátája?`,
      options: ['$(-7; 4)$', '$(3; 4)$', '$(3; -2)$', '$(-3; 2)$'],
      correctAnswer: 2,
      explanation: `Hozzáadjuk a vektor komponenseit: $P'(-2 + 5;\\ 1 + (-3)) = \\mathbf{(3; -2)}$.`,
      questionTypeBadge: 'Eltolás vektorral',
      figure: (
        <CoordTranslationFigure
          points={[{ label: 'P', x: -2, y: 1, dx: -12, dy: -10 }]}
          vx={5}
          vy={-3}
          xMin={-3}
          xMax={5}
          yMin={-3}
          yMax={3}
          hideImage
          maxWidth={370}
          ariaLabel="A P(-2; 1) pont eltolása a v(+5; -3) vektorral"
        />
      ),
    },
    {
      id: 'ktr8-e-5',
      question: `Melyik $\\vec{v}$ eltolásvektor viszi el az $A(-2; 1)$ pontot az $A'(3; -2)$ pontba?`,
      options: ['$\\vec{v}(1; -1)$', '$\\vec{v}(5; -3)$', '$\\vec{v}(-5; 3)$', '$\\vec{v}(5; 3)$'],
      correctAnswer: 1,
      explanation: `A vektor a kép mínusz eredeti különbség: $v_x = 3 - (-2) = 5$ és $v_y = -2 - 1 = -3$, tehát $\\mathbf{\\vec{v}(5; -3)}$.`,
      questionTypeBadge: 'Eltolásvektor leolvasása',
      figure: (
        <CoordTranslationFigure
          points={[{ label: 'A', x: -2, y: 1, dx: -12, dy: -10 }]}
          vx={5}
          vy={-3}
          xMin={-3}
          xMax={4}
          yMin={-3}
          yMax={3}
          showComponentSteps={false}
          hideVectorLabel
          maxWidth={370}
          ariaLabel="Az A(-2; 1) pontot az A'(3; -2) pontba vivő ismeretlen vektor"
        />
      ),
    },
    {
      id: 'ktr8-e-6',
      question: `Melyik pont marad **helyben** (fixpont), ha az $y$-tengelyre tükrözzük?`,
      options: ['$(-4; 0)$', '$(0; -4)$', '$(4; 4)$', '$(-2; 2)$'],
      correctAnswer: 1,
      explanation: `Az $y$-tengelyre tükrözésnél a tükörtengely pontjai maradnak helyben, vagyis ahol $x = 0$: $\\mathbf{(0; -4)}$.`,
      questionTypeBadge: 'Fixpont felismerése',
    },
    {
      id: 'ktr8-e-7',
      question: `Forgasd el a $P(3; 1)$ pontot az origó körül $+90^\\circ$-kal (óramutató járásával ellentétesen)! Mi lesz a kép koordinátája?`,
      options: ['$(1; -3)$', '$(-3; -1)$', '$(-1; 3)$', '$(3; -1)$'],
      correctAnswer: 2,
      explanation: `A $+90^\\circ$-os origó körüli forgatás szabálya $(x; y) \\mapsto (-y; x)$, így $(3; 1) \\mapsto \\mathbf{(-1; 3)}$ (II. síknegyed).`,
      questionTypeBadge: 'Forgatás +90°',
      figure: (
        <CoordRotationFigure
          px={3}
          py={1}
          angleDeg={90}
          xMax={4}
          yMax={4}
          hideImage
          maxWidth={370}
          ariaLabel="A P(3; 1) pont +90 fokos elforgatása az origó körül ismeretlen helyre"
        />
      ),
    },
    {
      id: 'ktr8-e-8',
      question: `Forgasd el a $K(-4; 2)$ pontot az origó körül $-90^\\circ$-kal (óramutató járásával megegyezően)! Melyik pontba jut?`,
      options: ['$(2; 4)$', '$(-2; -4)$', '$(4; -2)$', '$(-2; 4)$'],
      correctAnswer: 0,
      explanation: `A $-90^\\circ$-os origó körüli forgatás szabálya $(x; y) \\mapsto (y; -x)$, így $(-4; 2) \\mapsto \\mathbf{(2; 4)}$ (I. síknegyed).`,
      questionTypeBadge: 'Forgatás -90°',
    },
    {
      id: 'ktr8-e-9',
      question: `Az $M(-3; -5)$ pontot tükrözzük az $x$-tengelyre. Melyik síknegyedbe kerül a tükörképe?`,
      options: ['I. síknegyed', 'II. síknegyed', 'III. síknegyed', 'IV. síknegyed'],
      correctAnswer: 1,
      explanation: `Az $x$-tengelyre tükrözve $M'(-3; 5)$ lesz. Itt $x < 0$ és $y > 0$, tehát a **II. síknegyedbe** kerül.`,
      questionTypeBadge: 'Síknegyed tükrözés után',
    },
    {
      id: 'ktr8-e-10',
      question: `Mi a $B(4; -1)$ pont képe, ha az origó körül $180^\\circ$-kal elforgatjuk?`,
      options: ['$(4; 1)$', '$(-1; 4)$', '$(-4; -1)$', '$(-4; 1)$'],
      correctAnswer: 3,
      explanation: `A $180^\\circ$-os origó körüli forgatás megegyezik az origóra tükrözéssel: $(x; y) \\mapsto (-x; -y)$, tehát $(4; -1) \\mapsto \\mathbf{(-4; 1)}$.`,
      questionTypeBadge: 'Forgatás 180°',
    },
  ],
  medium: [
    {
      id: 'ktr8-m-1',
      question: `Tükrözd a $P(-1; 3)$ pontot az $x = 2$ függőleges egyenesre! Mi lesz a tükörkép koordinátája?`,
      options: ['$(1; 3)$', '$(3; 3)$', '$(5; 3)$', '$(-5; 3)$'],
      correctAnswer: 2,
      explanation: `A $P(-1; 3)$ pont $3$ egységre van balra az $x = 2$ tengelytől, ezért a tükörkép jobbra $3$ egységre van, $y = 3$ marad: $x' = 2 + 3 = 5 \\implies \\mathbf{(5; 3)}$.`,
      questionTypeBadge: 'Tükrözés x = a egyenesre',
      figure: (
        <CoordMirrorLineFigure
          px={-1}
          py={3}
          mirrorKind="vertical"
          mirrorValue={2}
          xMin={-3}
          xMax={6}
          yMin={-1}
          yMax={4}
          hideImage
          maxWidth={380}
          ariaLabel="A P(-1; 3) pont tükrözése a t: x = 2 egyenesre"
        />
      ),
    },
    {
      id: 'ktr8-m-2',
      question: `Az $A$ pontot eltoltuk a $\\vec{v}(4; -3)$ vektorral, így az $A'(2; -5)$ pontot kaptuk. Mik voltak az eredeti $A$ pont koordinátái?`,
      options: ['$(6; -8)$', '$(-2; -2)$', '$(-2; -8)$', '$(2; -2)$'],
      correctAnswer: 1,
      explanation: `Visszafelé a $-\\vec{v}(-4; +3)$ vektorral lépünk: $A(2 - 4;\\ -5 - (-3)) = \\mathbf{(-2; -2)}$.`,
      questionTypeBadge: 'Eredeti pont visszakeresése',
    },
    {
      id: 'ktr8-m-3',
      question: `Az ábrán az $A(1; 1)$, $B(4; 1)$, $C(2; 4)$ háromszöget tükröztük az $y$-tengelyre. Mik a $C'$ csúcs koordinátái?`,
      options: ['$(2; -4)$', '$(-2; 4)$', '$(-2; -4)$', '$(-4; 2)$'],
      correctAnswer: 1,
      explanation: `Az $y$-tengelyre tükrözéskor csak az $x$-koordináta vált előjelet: $C(2; 4) \\mapsto \\mathbf{C'(-2; 4)}$.`,
      questionTypeBadge: 'Háromszög tükrözése',
      figure: (
        <CoordPolygonTransformFigure
          vertices={[
            { label: 'A', x: 1, y: 1, dx: 12, dy: 15 },
            { label: 'B', x: 4, y: 1, dx: 12, dy: 15 },
            { label: 'C', x: 2, y: 4, dx: 10, dy: -9 },
          ]}
          transform="y-axis"
          mysteryVertexIndex={2}
          xMin={-5}
          xMax={5}
          yMin={-1}
          yMax={5}
          maxWidth={380}
          ariaLabel="Az ABC háromszög és y-tengelyre tükrözött képe, ismeretlen C' csúccsal"
        />
      ),
    },
    {
      id: 'ktr8-m-4',
      question: `Egy pontot először eltolunk a $\\vec{v}_1(3; -2)$ vektorral, majd a $\\vec{v}_2(-5; 6)$ vektorral. Melyik egyetlen eltolásvektorral helyettesíthető a két lépés?`,
      options: ['$\\vec{v}(-2; 4)$', '$\\vec{v}(8; -8)$', '$\\vec{v}(2; -4)$', '$\\vec{v}(-2; -4)$'],
      correctAnswer: 0,
      explanation: `A két egymás utáni eltolás összeadódik: $\\vec{v} = (3 + (-5);\\ -2 + 6) = \\mathbf{(-2; 4)}$.`,
      questionTypeBadge: 'Egymás utáni eltolások',
    },
    {
      id: 'ktr8-m-5',
      question: `Forgasd el a $P(-2; 3)$ pontot az origó körül $-90^\\circ$-kal (óramutató járásával megegyezően)! Melyik pontot kapod?`,
      options: ['$(-3; -2)$', '$(3; -2)$', '$(3; 2)$', '$(2; 3)$'],
      correctAnswer: 2,
      explanation: `A $-90^\\circ$-os forgatás szabálya $(x; y) \\mapsto (y; -x)$, így $(-2; 3) \\mapsto (3; -(-2)) = \\mathbf{(3; 2)}$ (I. síknegyed).`,
      questionTypeBadge: 'Forgatás -90°',
      figure: (
        <CoordRotationFigure
          px={-2}
          py={3}
          angleDeg={-90}
          xMax={4}
          yMax={4}
          hideImage
          maxWidth={370}
          ariaLabel="A P(-2; 3) pont -90 fokos elforgatása az origó körül"
        />
      ),
    },
    {
      id: 'ktr8-m-6',
      question: `A $P(-3; 4)$ pont tengelyes tükörképe a $P'(5; 4)$ pont. Melyik egyenes a tükörtengely?`,
      options: ['Az $y$-tengely', 'Az $x = 1$ egyenes', 'Az $x = 2$ egyenes', 'Az $y = 4$ egyenes'],
      correctAnswer: 1,
      explanation: `Mindkét pont $y = 4$ magasságban van, így a tükörtengely függőleges és a $PP'$ szakasz felezőpontján megy át: $x = \\frac{-3 + 5}{2} = \\mathbf{1}$, vagyis az $x = 1$ egyenes.`,
      questionTypeBadge: 'Tükörtengely meghatározása',
    },
    {
      id: 'ktr8-m-7',
      question: `Tükrözd a $P(2; 3)$ pontot az $y = -1$ vízszintes egyenesre! Melyik pontot kapod?`,
      options: ['$(2; -3)$', '$(-4; 3)$', '$(2; -5)$', '$(2; 1)$'],
      correctAnswer: 2,
      explanation: `A $P(2; 3)$ pont az $y = -1$ egyenes felett $3 - (-1) = 4$ egységgel van, így a tükörképe alatta $4$ egységgel lesz: $y' = -1 - 4 = -5$, tehát $\\mathbf{(2; -5)}$.`,
      questionTypeBadge: 'Tükrözés y = b egyenesre',
      figure: (
        <CoordMirrorLineFigure
          px={2}
          py={3}
          mirrorKind="horizontal"
          mirrorValue={-1}
          xMin={-2}
          xMax={5}
          yMin={-6}
          yMax={4}
          hideImage
          maxWidth={370}
          ariaLabel="A P(2; 3) pont tükrözése a t: y = -1 vízszintes egyenesre"
        />
      ),
    },
    {
      id: 'ktr8-m-8',
      question: `Az $ABCD$ téglalap csúcsai $A(1; 1)$, $B(5; 1)$, $C(5; 4)$, $D(1; 4)$. A téglalapot az origóra tükrözzük, így kapjuk az $A'B'C'D'$ téglalapot. Mennyi az $A'B'C'D'$ téglalap kerülete?`,
      options: ['$7\\text{ egység}$', '$12\\text{ egység}$', '$14\\text{ egység}$', '$24\\text{ egység}$'],
      correctAnswer: 2,
      explanation: `A középpontos tükrözés távolságtartó, így a kerület változatlan. A téglalap oldalai $5 - 1 = 4$ és $4 - 1 = 3$ egység hosszúak, tehát $K = 2 \\cdot (4 + 3) = \\mathbf{14\\text{ egység}}$.`,
      questionTypeBadge: 'Egybevágóság, kerület',
    },
    {
      id: 'ktr8-m-9',
      question: `Az ábrán az $A(1; 1)$, $B(5; 1)$, $C(3; 4)$ háromszöget tükröztük az $x$-tengelyre ($A'B'C'$). Hány területegység az $A'B'C'$ háromszög területe?`,
      options: ['$6\\text{ területegység}$', '$8\\text{ területegység}$', '$10\\text{ területegység}$', '$12\\text{ területegység}$'],
      correctAnswer: 0,
      explanation: `A tükrözés egybevágósági transzformáció, így a terület ugyanannyi, mint az $ABC$ háromszögé: $a = 5 - 1 = 4$, $m = 4 - 1 = 3$, tehát $T = \\frac{4 \\cdot 3}{2} = \\mathbf{6\\text{ területegység}}$.`,
      questionTypeBadge: 'Sokszög területe tükrözés után',
      figure: (
        <CoordPolygonTransformFigure
          vertices={[
            { label: 'A', x: 1, y: 1, dx: -10, dy: -8 },
            { label: 'B', x: 5, y: 1, dx: 12, dy: -8 },
            { label: 'C', x: 3, y: 4, dx: 0, dy: -10 },
          ]}
          transform="x-axis"
          xMin={-1}
          xMax={6}
          yMin={-5}
          yMax={5}
          maxWidth={380}
          ariaLabel="Az ABC háromszög és x-tengelyre tükrözött A'B'C' képe"
        />
      ),
    },
    {
      id: 'ktr8-m-10',
      question: `A $P(-3; 2)$ pontot először tükrözzük az $y$-tengelyre, majd az így kapott pontot eltoljuk a $\\vec{v}(-1; -5)$ vektorral. Melyik pontba jutunk?`,
      options: ['$(-4; -3)$', '$(2; -3)$', '$(-2; 7)$', '$(4; -3)$'],
      correctAnswer: 1,
      explanation: `$1.$ $y$-tengelyre tükrözés: $(-3; 2) \\mapsto (3; 2)$. $2.$ Eltolás $(-1; -5)$-tel: $(3 - 1;\\ 2 - 5) = \\mathbf{(2; -3)}$.`,
      questionTypeBadge: 'Összetett transzformáció',
    },
  ],
  hard: [
    {
      id: 'ktr8-h-1',
      question: `Tükrözd a $P(4; 5)$ pontot a $C(1; 2)$ pontra mint középpontra! Mi lesz a $P'$ tükörkép koordinátája?`,
      options: ['$(-2; -1)$', '$(-1; -2)$', '$(2; 3)$', '$(-3; -3)$'],
      correctAnswer: 0,
      explanation: `A $C(1; 2)$ pont felezi a $PP'$ szakaszt: $x' = 2 \\cdot 1 - 4 = -2$ és $y' = 2 \\cdot 2 - 5 = -1$, tehát $\\mathbf{(-2; -1)}$.`,
      questionTypeBadge: 'Középpontos tükrözés C(a; b)-re',
      figure: (
        <CoordMirrorLineFigure
          px={4}
          py={5}
          mirrorKind="center"
          centerPoint={{ x: 1, y: 2, label: 'C' }}
          xMin={-3}
          xMax={5}
          yMin={-2}
          yMax={6}
          hideImage
          maxWidth={370}
          ariaLabel="A P(4; 5) pont középpontos tükrözése a C(1; 2) pontra"
        />
      ),
    },
    {
      id: 'ktr8-h-2',
      question: `A $P(-2; 4)$ pontot először tükrözzük az $x = 1$ egyenesre ($P_1$), majd a $P_1$ pontot az $x = 5$ egyenesre ($P_2$). Melyik egyetlen eltolás viszi át közvetlenül a $P$ pontot a $P_2$ pontba?`,
      options: ['$\\vec{v}(4; 0)$', '$\\vec{v}(8; 0)$', '$\\vec{v}(6; 0)$', '$\\vec{v}(-8; 0)$'],
      correctAnswer: 1,
      explanation: `Előbb $x = 1$-re tükrözve: $P_1(2\\cdot 1 - (-2); 4) = (4; 4)$. Majd $x = 5$-re tükrözve: $P_2(2\\cdot 5 - 4; 4) = (6; 4)$. A $P(-2; 4) \\to P_2(6; 4)$ elmozdulás $\\mathbf{\\vec{v}(8; 0)}$ (a két párhuzamos tengely $4$ egységnyi távolságának kétszerese!).`,
      questionTypeBadge: 'Két párhuzamos tengelyre tükrözés',
    },
    {
      id: 'ktr8-h-3',
      question: `Az I. és III. síknegyed szögfelezőjére ($y = x$ egyenesre) való tükrözés felcseréli a pont koordinátáit: $(x; y) \\mapsto (y; x)$. Mi az $A(-2; 5)$ pont tükörképe az $y = x$ egyenesre?`,
      options: ['$(2; -5)$', '$(-5; 2)$', '$(5; -2)$', '$(-5; -2)$'],
      correctAnswer: 2,
      explanation: `A szabály alapján az $x$ és $y$ koordináták helyet cserélnek: $(-2; 5) \\mapsto \\mathbf{(5; -2)}$.`,
      questionTypeBadge: 'Tükrözés az y = x egyenesre',
    },
    {
      id: 'ktr8-h-4',
      question: `A $P(1; -2)$ pontra kétféle sorrendben hajtjuk végre az alábbiakat: $Q_1$-et úgy kapjuk, hogy előbb $\\vec{v}(2; 5)$-tel toljuk el, majd az $x$-tengelyre tükrözzük; $Q_2$-t úgy kapjuk, hogy előbb az $x$-tengelyre tükrözzük, majd $\\vec{v}(2; 5)$-tel toljuk el. Hány egység a $Q_1$ és $Q_2$ pont távolsága?`,
      options: ['$4\\text{ egység}$', '$5\\text{ egység}$', '$8\\text{ egység}$', '$10\\text{ egység}$'],
      correctAnswer: 3,
      explanation: `$Q_1$: $(1; -2) \\xrightarrow{\\vec{v}} (3; 3) \\xrightarrow{x\\text{-tengely}} (3; -3)$. $Q_2$: $(1; -2) \\xrightarrow{x\\text{-tengely}} (1; 2) \\xrightarrow{\\vec{v}} (3; 7)$. A távolságuk függőlegesen $\\lvert 7 - (-3) \\rvert = \\mathbf{10\\text{ egység}}$.`,
      questionTypeBadge: 'Transzformációk sorrendje',
    },
    {
      id: 'ktr8-h-5',
      question: `Forgasd el a $P(1; 4)$ pontot a $C(1; 1)$ pont körül $+90^\\circ$-kal (óramutató járásával ellentétesen)! Mi lesz a kapott $P'$ pont koordinátája?`,
      options: ['$(-2; 1)$', '$(4; 1)$', '$(1; -2)$', '$(-3; 1)$'],
      correctAnswer: 0,
      explanation: `A $C$-ből $P$-be mutató relatív vektor $(1 - 1;\\ 4 - 1) = (0; 3)$. Ezt $+90^\\circ$-kal elforgatva $(-3; 0)$ adódik, így $P' = (1 - 3;\\ 1 + 0) = \\mathbf{(-2; 1)}$.`,
      questionTypeBadge: 'Forgatás C(a; b) körül',
      figure: (
        <CoordRotationFigure
          px={1}
          py={4}
          cx={1}
          cy={1}
          angleDeg={90}
          xMax={4}
          yMax={5}
          hideImage
          maxWidth={370}
          ariaLabel="A P(1; 4) pont +90 fokos elforgatása a C(1; 1) pont körül"
        />
      ),
    },
    {
      id: 'ktr8-h-6',
      question: `Az $ABCD$ deltoid három csúcsa $A(2; 5)$, $B(0; 2)$ és $C(2; -3)$, szimmetriatengelye az $AC$ átló. Mik a negyedik $D$ csúcs koordinátái?`,
      options: ['$(4; 2)$', '$(2; 2)$', '$(-4; 2)$', '$(4; -2)$'],
      correctAnswer: 0,
      explanation: `Mivel $A(2; 5)$ és $C(2; -3)$ is az $x = 2$ egyenesen fekszik, a szimmetriatengely az $x = 2$ egyenes. A $D$ csúcs a $B(0; 2)$ tükörképe az $x = 2$ egyenesre: $x_D = 2 \\cdot 2 - 0 = 4$, $y_D = 2$, tehát $\\mathbf{D(4; 2)}$.`,
      questionTypeBadge: 'Deltoid hiányzó csúcsa tükrözéssel',
    },
    {
      id: 'ktr8-h-7',
      question: `Melyik $k$ valós szám esetén marad **helyben** (fixpont) a $P(k - 3;\\ 2k + 1)$ pont az $y$-tengelyre való tükrözéskor?`,
      options: ['$k = -3$', '$k = 0$', '$k = 3$', '$k = -\\frac{1}{2}$'],
      correctAnswer: 2,
      explanation: `Az $y$-tengelyre való tükrözés fixpontjainak $x$-koordinátája $0$: $k - 3 = 0 \\implies \\mathbf{k = 3}$ (ekkor $P(0; 7)$).`,
      questionTypeBadge: 'Paraméteres fixpont',
    },
    {
      id: 'ktr8-h-8',
      question: `Ha egy síkbeli pontot először az $x$-tengelyre, majd az eredményt az $y$-tengelyre tükrözünk, melyik egyetlen origó körüli transzformációval helyettesíthető mindig ez a két lépés?`,
      options: [
        '$+90^\\circ$-os forgatás az origó körül',
        '$-90^\\circ$-os forgatás az origó körül',
        '$180^\\circ$-os forgatás az origó körül',
        'Eltolás a $\\vec{v}(-2; -2)$ vektorral',
      ],
      correctAnswer: 2,
      explanation: `$(x; y) \\xrightarrow{x\\text{-tengely}} (x; -y) \\xrightarrow{y\\text{-tengely}} (-x; -y)$, ami minden pontra az origóra való tükrözés, vagyis az origó körüli **$180^\\circ$-os forgatás**.`,
      questionTypeBadge: 'Két merőleges tengelyre tükrözés',
    },
    {
      id: 'ktr8-h-9',
      question: `Az $ABCD$ paralelogramma három csúcsa $A(-1; 1)$, $B(3; 1)$, $C(4; 4)$. Határozd meg a $D$ csúcsot, majd tükrözd a $D$ pontot az **origóra**! Melyik pontot kapod?`,
      options: ['$(0; -4)$', '$(0; 4)$', '$(-4; 0)$', '$(4; -4)$'],
      correctAnswer: 0,
      explanation: `A $B \\to A$ eltolás $\\vec{v}(-4; 0)$, így $D = C + \\vec{v} = (4 - 4;\\ 4 + 0) = (0; 4)$. Ezt az origóra tükrözve $\\mathbf{D'(0; -4)}$ adódik.`,
      questionTypeBadge: 'Paralelogramma + tükrözés',
    },
    {
      id: 'ktr8-h-10',
      question: `A $P(a; b)$ pont a **III. síknegyedben** helyezkedik el ($a < 0$, $b < 0$). Először tükrözzük az $x$-tengelyre ($P_1$), majd $P_1$-et elforgatjuk az origó körül $-90^\\circ$-kal ($P_2$). Melyik síknegyedbe kerül a $P_2$ pont?`,
      options: ['I. síknegyed', 'II. síknegyed', 'III. síknegyed', 'IV. síknegyed'],
      correctAnswer: 0,
      explanation: `$P(a; b) \\xrightarrow{x\\text{-tengely}} P_1(a; -b)$. Ezután $-90^\\circ$-kal forgatva $(u; v) \\mapsto (v; -u)$ alapján $P_2(-b; -a)$. Mivel $a < 0$ és $b < 0$, ezért $-b > 0$ és $-a > 0$, így $P_2$ az **I. síknegyedbe** kerül.`,
      questionTypeBadge: 'Általános pont transzformálása',
    },
  ],
  cheatSheets: [
    {
      title: 'Tükrözések koordinátaszabályai',
      items: [
        '**$x$-tengelyre:** $(x; y) \\mapsto (x; -y)$ — az $x$ marad, az $y$ vált előjelet.',
        '**$y$-tengelyre:** $(x; y) \\mapsto (-x; y)$ — az $y$ marad, az $x$ vált előjelet.',
        '**Origóra $(0; 0)$:** $(x; y) \\mapsto (-x; -y)$ — mindkét koordináta előjelet vált.',
        '**$x = a$ függőleges egyenesre:** $(x; y) \\mapsto (2a - x;\\ y)$.',
        '**$y = b$ vízszintes egyenesre:** $(x; y) \\mapsto (x;\\ 2b - y)$.',
        '**$C(a; b)$ középpontra:** $(x; y) \\mapsto (2a - x;\\ 2b - y)$.',
      ],
    },
    {
      title: 'Eltolás vektorral',
      items: [
        '**Eltolás $\\vec{v}(v_x; v_y)$ vektorral:** $P(x; y) \\mapsto P\'(x + v_x;\\ y + v_y)$.',
        '**Vektor meghatározása $A$-ból $A\'$-be:** $\\vec{v} = (x_{A\'} - x_A;\\ y_{A\'} - y_A)$ (**kép mínusz eredeti**!).',
        '**Visszafelé keresés:** $P = P\' - \\vec{v} = (x\' - v_x;\\ y\' - v_y)$.',
        '**Egymás utáni eltolások:** $\\vec{v} = \\vec{v}_1 + \\vec{v}_2$.',
      ],
    },
    {
      title: 'Forgatás az origó körül',
      items: [
        '**$+90^\\circ$ (óramutatóval ellentétes):** $(x; y) \\mapsto (-y; x)$.',
        '**$-90^\\circ$ (óramutatóval megegyező):** $(x; y) \\mapsto (y; -x)$.',
        '**$180^\\circ$ (félfordulat):** $(x; y) \\mapsto (-x; -y)$ — megegyezik az origóra tükrözéssel.',
        '**$C(a; b)$ körüli forgatás:** számold ki a $\\vec{CP} = (x-a; y-b)$ vektort, forgasd el, majd add vissza $C$-hez!',
      ],
    },
    {
      title: 'Sokszögek és ellenőrző trükkök',
      items: [
        '**Csúcsonként számolj:** transzformáld az $A, B, C, \\dots$ csúcsokat, majd kösd össze őket sorrendben!',
        '**Egybevágóság:** a tükrözés, eltolás és forgatás megtartja az oldalhosszakat, a szögeket, a kerületet és a területet.',
        '**Síknegyed-teszt:** forgatásnál mindig ellenőrizd fejben, hogy a pont a következő síknegyedbe lépett-e át!',
        '**Sorrend számít:** két különböző transzformáció sorrendje általában **nem** cserélhető fel!',
      ],
    },
  ],
};
