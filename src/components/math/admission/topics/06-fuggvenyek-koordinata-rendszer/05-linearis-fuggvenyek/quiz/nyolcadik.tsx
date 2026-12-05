import type { PracticeQuizSet } from '../../../../types';
import {
  InterceptTriangleFigure,
  LinearGraphFigure,
  PointOnLineFigure,
  SlopeComparisonFigure,
} from '../figures';

/**
 * 6.5 Lineáris függvények – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Témák: f(x) = ax + b képlet, meredekség (a), y-tengelymetszet (b), zérushely,
 * grafikon leolvasása, pont illeszkedése, párhuzamos egyenesek, metszéspont,
 * tengelyekkel közrezárt háromszög területe.
 */
export const linearisQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'lin8-e-1',
      question: `Mi a meredeksége az $f(x) = -3x + 5$ lineáris függvény grafikonjának?`,
      options: ['$5$', '$-3$', '$3$', '$-5$'],
      correctAnswer: 1,
      explanation: `Az $f(x) = ax + b$ általános alakban a meredekség az $x$ együtthatója, vagyis $a = \\mathbf{-3}$.`,
      questionTypeBadge: 'Meredekség leolvasása',
    },
    {
      id: 'lin8-e-2',
      question: `Az ábrán látható $f$ egyenes áthalad a $(0; 1)$ és az $(1; 3)$ pontokon. Mennyi az egyenes meredeksége?`,
      options: ['$1$', '$3$', '$2$', '$-2$'],
      correctAnswer: 2,
      explanation: `A $(0; 1)$ pontból $1$ egységet jobbra lépve az egyenes $2$ egységet emelkedik a $(1; 3)$ pontba, tehát a meredeksége $a = \\frac{3 - 1}{1 - 0} = \\mathbf{2}$.`,
      questionTypeBadge: 'Grafikon leolvasása',
      figure: (
        <LinearGraphFigure
          title="Határozd meg az f egyenes meredekségét!"
          ariaLabel="Koordináta-rendszer egy f egyenessel, amely áthalad a (0; 1) és (1; 3) pontokon"
          lines={[{ a: 2, b: 1, label: 'f', color: '#4f46e5', labelX: 1.6, labelDy: -10 }]}
          points={[
            { x: 0, y: 1, label: '(0; 1)', color: '#059669', dx: -44, dy: 4 },
            { x: 1, y: 3, label: '(1; 3)', color: '#059669', dx: 8, dy: 4 },
          ]}
          bounds={{ xMin: -2, xMax: 3, yMin: -2, yMax: 5 }}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'lin8-e-3',
      question: `Hol metszi az $f(x) = 2x - 6$ lineáris függvény grafikonja az $y$-tengelyt?`,
      options: ['$(0; -6)$', '$(0; 6)$', '$(3; 0)$', '$(-6; 0)$'],
      correctAnswer: 0,
      explanation: `Az $y$-tengelymetszetben $x = 0$, így $f(0) = 2 \\cdot 0 - 6 = -6$, vagyis a pont koordinátái: **$(0; -6)$**.`,
      questionTypeBadge: 'Tengelymetszet',
    },
    {
      id: 'lin8-e-4',
      question: `Mennyi az $f(x) = 4x - 5$ függvény értéke az $x = -2$ helyen?`,
      options: ['$3$', '$-3$', '$13$', '$-13$'],
      correctAnswer: 3,
      explanation: `Behelyettesítve $x = -2$-t: $f(-2) = 4 \\cdot (-2) - 5 = -8 - 5 = \\mathbf{-13}$.`,
      questionTypeBadge: 'Függvényérték',
    },
    {
      id: 'lin8-e-5',
      question: `Hol van az $f(x) = 3x - 12$ lineáris függvény zérushelye?`,
      options: ['$x = -4$', '$x = 4$', '$x = 12$', '$x = 3$'],
      correctAnswer: 1,
      explanation: `Zérushelyen $f(x) = 0$: $3x - 12 = 0 \\implies 3x = 12 \\implies x = \\mathbf{4}$.`,
      questionTypeBadge: 'Zérushely',
    },
    {
      id: 'lin8-e-6',
      question: `Az alábbi képletek közül melyik ad meg az origón $(0; 0)$ átmenő egyenest?`,
      options: ['$f(x) = 2x$', '$f(x) = 2x + 1$', '$f(x) = x - 3$', '$f(x) = 5$'],
      correctAnswer: 0,
      explanation: `Az $f(x) = ax + b$ egyenes pontosan akkor megy át az origón, ha $b = 0$ ($f(0) = 0$), ez pedig az **$f(x) = 2x$**.`,
      questionTypeBadge: 'Speciális egyenesek',
    },
    {
      id: 'lin8-e-7',
      question: `A bal oldali grafikonon látható $f$, $g$ és $h$ egyenesek közül melyiknek **negatív** a meredeksége?`,
      options: [
        'Csak az $f$ egyenesnek',
        'Csak a $h$ egyenesnek',
        'Csak a $g$ egyenesnek',
        'Mindhárom egyenesnek',
      ],
      correctAnswer: 2,
      explanation: `A negatív meredekségű egyenes balról jobbra haladva **lefelé** süllyed. A bal oldali panelen a $g$ egyenes csökkenő, $f$ növekvő, $h$ pedig vízszintes.`,
      questionTypeBadge: 'Meredekség előjele',
      figure: (
        <SlopeComparisonFigure
          title="Egyenesek iránya a koordináta-rendszerben"
          ariaLabel="Két paneles ábra f, g, h, valamint e1 és e2 egyenesekkel"
          hideSlopes
          maxWidth={400}
        />
      ),
    },
    {
      id: 'lin8-e-8',
      question: `Melyik egyenes párhuzamos az $y = 2x + 1$ egyenessel?`,
      options: ['$y = -2x + 1$', '$y = x + 2$', '$y = 3x + 1$', '$y = 2x - 5$'],
      correctAnswer: 3,
      explanation: `Két egyenes akkor párhuzamos, ha a meredekségük egyenlő ($a_1 = a_2 = 2$) és $b$-jük eltérő. Ez az **$y = 2x - 5$**.`,
      questionTypeBadge: 'Párhuzamos egyenesek',
    },
    {
      id: 'lin8-e-9',
      question: `Melyik pont fekszik rajta az $f(x) = x + 4$ egyenesen?`,
      options: ['$(1; 3)$', '$(2; 6)$', '$(4; 0)$', '$(0; -4)$'],
      correctAnswer: 1,
      explanation: `Ellenőrizzük behelyettesítéssel: $f(2) = 2 + 4 = 6$, tehát a **$(2; 6)$** pont rajta van az egyenesen.`,
      questionTypeBadge: 'Pont illeszkedése',
    },
    {
      id: 'lin8-e-10',
      question: `Milyen egyenes az $f(x) = -4$ lineáris függvény grafikonja?`,
      options: [
        'Az $x$-tengellyel párhuzamos vízszintes egyenes',
        'Az $y$-tengellyel párhuzamos függőleges egyenes',
        'Az origón átmenő csökkenő egyenes',
        'Csak egyetlen pont a $(0; -4)$ helyen',
      ],
      correctAnswer: 0,
      explanation: `Mivel $a = 0$, minden $x$-hez ugyanaz a $-4$ tartozik, ezért a grafikon az **$x$-tengellyel párhuzamos vízszintes egyenes** az $y = -4$ magasságban.`,
      questionTypeBadge: 'Konstans függvény',
    },
  ],

  medium: [
    {
      id: 'lin8-m-1',
      question: `Mi a meredeksége és az $y$-tengelymetszete az $f(x) = 7 - 4x$ egyenesnek?`,
      options: [
        'Meredekség: $7$, $y$-tengelymetszet: $(0; -4)$',
        'Meredekség: $-4$, $y$-tengelymetszet: $(0; 7)$',
        'Meredekség: $4$, $y$-tengelymetszet: $(0; 7)$',
        'Meredekség: $-4$, $y$-tengelymetszet: $(7; 0)$',
      ],
      correctAnswer: 1,
      explanation: `Rendezzük $ax + b$ alakba: $f(x) = -4x + 7$. Az $x$ együtthatója $a = \\mathbf{-4}$ (meredekség), a konstans $b = 7$, így az $y$-tengelymetszet **$(0; 7)$**.`,
      questionTypeBadge: 'Sorrendcsere csapda',
    },
    {
      id: 'lin8-m-2',
      question: `Melyik lineáris függvény grafikonja halad át az ábrán jelölt $(0; -2)$ és $(2; 4)$ pontokon?`,
      options: [
        '$f(x) = 3x - 2$',
        '$f(x) = 2x - 2$',
        '$f(x) = -3x - 2$',
        '$f(x) = 3x + 2$',
      ],
      correctAnswer: 0,
      explanation: `A $(0; -2)$ pontból $b = -2$. A meredekség: $a = \\frac{4 - (-2)}{2 - 0} = \\frac{6}{2} = 3$. A keresett szabály: **$f(x) = 3x - 2$**.`,
      questionTypeBadge: 'Egyenlet két pontból',
      figure: (
        <LinearGraphFigure
          title="Ábrázolt egyenes két megadott ponttal"
          ariaLabel="Koordináta-rendszer egy f egyenessel, amely átmegy a (0; −2) és (2; 4) pontokon"
          lines={[{ a: 3, b: -2, label: 'f', color: '#7c3aed', labelX: 1.5, labelDy: -12 }]}
          points={[
            { x: 0, y: -2, label: '(0; −2)', color: '#4f46e5', dx: -48, dy: 4 },
            { x: 2, y: 4, label: '(2; 4)', color: '#4f46e5', dx: 8, dy: 4 },
          ]}
          bounds={{ xMin: -2, xMax: 4, yMin: -3, yMax: 5 }}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'lin8-m-3',
      question: `Melyik $x$ helyen veszi fel az $f(x) = -\\frac{1}{2}x + 3$ függvény a $7$ értéket?`,
      options: ['$x = 8$', '$x = -4$', '$x = -8$', '$x = -0{,}5$'],
      correctAnswer: 2,
      explanation: `Oldjuk meg az egyenletet: $-\\frac{1}{2}x + 3 = 7 \\implies -\\frac{1}{2}x = 4 \\implies x = \\mathbf{-8}$.`,
      questionTypeBadge: 'Hely keresése',
    },
    {
      id: 'lin8-m-4',
      question: `Hol metszi az $x$-tengelyt az $f(x) = \\frac{2}{3}x - 4$ függvény grafikonja?`,
      options: ['$(0; -4)$', '$(6; 0)$', '$(-6; 0)$', '$(4; 0)$'],
      correctAnswer: 1,
      explanation: `Az $x$-tengelyen $f(x) = 0$: $\\frac{2}{3}x - 4 = 0 \\implies \\frac{2}{3}x = 4 \\implies x = 4 \\cdot \\frac{3}{2} = 6$. A metszéspont: **$(6; 0)$**.`,
      questionTypeBadge: 'Tengelymetszet',
    },
    {
      id: 'lin8-m-5',
      question: `Írd fel annak a lineáris függvénynek a szabályát, amely párhuzamos az $y = 2x - 3$ egyenessel, és áthalad a $P(3; 10)$ ponton!`,
      options: [
        '$g(x) = 2x + 10$',
        '$g(x) = 3x + 1$',
        '$g(x) = 2x + 4$',
        '$g(x) = 2x - 4$',
      ],
      correctAnswer: 2,
      explanation: `Párhuzamosság miatt $a = 2$, így $g(x) = 2x + b$. Behelyettesítve $P(3; 10)$-et: $2 \\cdot 3 + b = 10 \\implies b = 4$, tehát **$g(x) = 2x + 4$**.`,
      questionTypeBadge: 'Párhuzamos egyenes felírása',
    },
    {
      id: 'lin8-m-6',
      question: `Az alábbi pontok közül melyik **NINCS** rajta az ábrán vázolt $f(x) = x + 1$ egyenesen?`,
      options: ['$(-3; -2)$', '$(5; 6)$', '$(0; 1)$', '$(4; 3)$'],
      correctAnswer: 3,
      explanation: `Helyettesítsük be $x = 4$-et: $f(4) = 4 + 1 = 5 \\neq 3$, tehát a **$(4; 3)$** pont nincs rajta az egyenesen. (A másik három pontra teljesül: $-3 + 1 = -2$, $5 + 1 = 6$, $0 + 1 = 1$.)`,
      questionTypeBadge: 'Pont illeszkedése',
      figure: (
        <PointOnLineFigure
          title="Az f(x) = x + 1 egyenes vázlata"
          ariaLabel="Az f egyenes vázlata az y-tengelyen megjelölt (0; 1) ponttal"
          a={1}
          b={1}
          bounds={{ xMin: -3, xMax: 4, yMin: -3, yMax: 5 }}
          candidatePoints={[{ x: 0, y: 1, label: '(0; 1)', color: '#4f46e5', dx: -42, dy: -4 }]}
          hideAnswer
          maxWidth={380}
        />
      ),
    },
    {
      id: 'lin8-m-7',
      question: `Mennyi $k$ értéke, ha a $P(k; 13)$ pont rajta van az $f(x) = 3x - 2$ egyenesen?`,
      options: ['$k = 5$', '$k = 37$', '$k = 4$', '$k = 3$'],
      correctAnswer: 0,
      explanation: `Mivel $P$ rajta van az egyenesen, $f(k) = 13$: $3k - 2 = 13 \\implies 3k = 15 \\implies k = \\mathbf{5}$.`,
      questionTypeBadge: 'Ismeretlen koordináta',
    },
    {
      id: 'lin8-m-8',
      question: `Melyik pontban metszi egymást az $f(x) = 2x - 1$ és a $g(x) = x + 4$ egyenes?`,
      options: ['$(4; 7)$', '$(5; 9)$', '$(3; 5)$', '$(5; 7)$'],
      correctAnswer: 1,
      explanation: `Tegyük egyenlővé a két szabályt: $2x - 1 = x + 4 \\implies x = 5$. Ekkor $g(5) = 5 + 4 = 9$, tehát a metszéspont: **$(5; 9)$**.`,
      questionTypeBadge: 'Metszéspont',
    },
    {
      id: 'lin8-m-9',
      question: `Hány területegység az ábrán látható $f(x) = -2x + 6$ egyenes és a két koordinátatengely által közrezárt háromszög területe?`,
      options: ['$18$', '$6$', '$9$', '$12$'],
      correctAnswer: 2,
      explanation: `Az $y$-tengelymetszet $(0; 6)$ (befogó: $6$), a zérushely $-2x + 6 = 0 \\implies x = 3$, vagyis az $x$-tengelymetszet $(3; 0)$ (befogó: $3$). A terület: $T = \\frac{6 \\cdot 3}{2} = \\mathbf{9}$ területegység.`,
      questionTypeBadge: 'Háromszög területe',
      figure: (
        <InterceptTriangleFigure
          title="Az f(x) = −2x + 6 egyenes és a tengelyek"
          ariaLabel="Az f egyenes és a két koordinátatengely által bezárt satírozott háromszög"
          a={-2}
          b={6}
          bounds={{ xMin: -1, xMax: 5, yMin: -1, yMax: 7 }}
          hideUnknown
          hideIntercepts
          maxWidth={380}
        />
      ),
    },
    {
      id: 'lin8-m-10',
      question: `Egy telefonos díjcsomag havi alapdíja $1500\\text{ Ft}$, emellett minden megkezdett perc díja $20\\text{ Ft}$. Melyik lineáris függvény írja le a havi fizetendő összeget $x$ perc beszélgetés esetén?`,
      options: [
        '$f(x) = 1500x + 20$',
        '$f(x) = 20x - 1500$',
        '$f(x) = 1520x$',
        '$f(x) = 20x + 1500$',
      ],
      correctAnswer: 3,
      explanation: `A percenként változó díj ($20\\text{ Ft}$) a meredekség, az egyszeri havi alapdíj ($1500\\text{ Ft}$) pedig a kezdőérték ($b$): **$f(x) = 20x + 1500$**.`,
      questionTypeBadge: 'Szöveges modell',
    },
  ],

  hard: [
    {
      id: 'lin8-h-1',
      question: `Melyik pontban metszi egymást az $f(x) = -\\frac{1}{2}x + 3$ és a $g(x) = x - 3$ egyenes?`,
      options: ['$(4; 1)$', '$(2; 2)$', '$(6; 0)$', '$(3; 0)$'],
      correctAnswer: 0,
      explanation: `$-\\frac{1}{2}x + 3 = x - 3 \\implies 6 = \\frac{3}{2}x \\implies x = 4$. Behelyettesítve: $g(4) = 4 - 3 = 1$, tehát a metszéspont: **$(4; 1)$**.`,
      questionTypeBadge: 'Metszéspont tört együtthatóval',
    },
    {
      id: 'lin8-h-2',
      question: `Egy lineáris függvény grafikonja áthalad az $A(-2; 7)$ és a $B(4; -5)$ pontokon. Mi a függvény szabálya?`,
      options: [
        '$f(x) = 2x + 3$',
        '$f(x) = -2x + 3$',
        '$f(x) = -2x - 3$',
        '$f(x) = -\\frac{1}{2}x + 6$',
      ],
      correctAnswer: 1,
      explanation: `A meredekség: $a = \\frac{-5 - 7}{4 - (-2)} = \\frac{-12}{6} = -2$. A $B(4; -5)$ pontból: $-2 \\cdot 4 + b = -5 \\implies b = 3$, tehát **$f(x) = -2x + 3$**.`,
      questionTypeBadge: 'Egyenlet két általános pontból',
    },
    {
      id: 'lin8-h-3',
      question: `Hány területegység az $f(x) = \\frac{3}{2}x - 6$ egyenes és a két koordinátatengely által közrezárt háromszög területe?`,
      options: ['$24$', '$6$', '$12$', '$18$'],
      correctAnswer: 2,
      explanation: `Az $y$-tengelymetszet $(0; -6)$, befogó hossza $\\lvert -6 \\rvert = 6$. A zérushely: $\\frac{3}{2}x - 6 = 0 \\implies x = 4$, befogó hossza $4$. A terület: $T = \\frac{4 \\cdot 6}{2} = \\mathbf{12}$ területegység.`,
      questionTypeBadge: 'Terület negatív tengelymetszettel',
      figure: (
        <InterceptTriangleFigure
          title="Az f(x) = 1,5x − 6 egyenes és a tengelyek"
          ariaLabel="Az f egyenes és a két koordinátatengely által közrezárt satírozott háromszög a IV. síknegyedben"
          a={1.5}
          b={-6}
          bounds={{ xMin: -2, xMax: 6, yMin: -7, yMax: 2 }}
          hideUnknown
          hideIntercepts
          maxWidth={380}
        />
      ),
    },
    {
      id: 'lin8-h-4',
      question: `Az $f(x) = 3x + b$ ($b > 0$) egyenes és a két koordinátatengely által bezárt háromszög területe $24\\text{ területegység}$. Mennyi $b$ értéke?`,
      options: ['$b = 6$', '$b = 8$', '$b = 4$', '$b = 12$'],
      correctAnswer: 3,
      explanation: `Az $y$-tengelymetszet $(0; b)$, a zérushely $x_0 = -\\frac{b}{3}$, így a befogók $b$ és $\\frac{b}{3}$. A terület: $\\frac{b \\cdot \\frac{b}{3}}{2} = \\frac{b^2}{6} = 24 \\implies b^2 = 144 \\implies b = \\mathbf{12}$ ($b > 0$).`,
      questionTypeBadge: 'Paraméter keresése területből',
    },
    {
      id: 'lin8-h-5',
      question: `Egy egyenes áthalad a $P(-3; 2)$ és a $Q(3; 5)$ pontokon. Hol metszi ez az egyenes az $x$-tengelyt?`,
      options: ['$(-7; 0)$', '$(0; 3{,}5)$', '$(7; 0)$', '$(-3{,}5; 0)$'],
      correctAnswer: 0,
      explanation: `Meredekség: $a = \\frac{5 - 2}{3 - (-3)} = \\frac{3}{6} = 0{,}5$. A $Q(3; 5)$ pontból: $0{,}5 \\cdot 3 + b = 5 \\implies b = 3{,}5$. Zérushely: $0{,}5x + 3{,}5 = 0 \\implies x = -7$, tehát **$(-7; 0)$**.`,
      questionTypeBadge: 'Zérushely két pontból',
    },
    {
      id: 'lin8-h-6',
      question: `Az ábrán az $e_1$ és $e_2$ egyenesek **párhuzamosak**. Ha $e_1$ szabálya $f(x) = 2x - 1$, mi az $e_2$ egyenes szabálya?`,
      options: [
        '$g(x) = 3x + 2$',
        '$g(x) = 2x + 3$',
        '$g(x) = -2x + 3$',
        '$g(x) = 2x - 3$',
      ],
      correctAnswer: 1,
      explanation: `Párhuzamosság miatt $e_2$ meredeksége is $2$. Az ábráról leolvasható, hogy $e_2$ a $(0; 3)$ pontban metszi az $y$-tengelyt, így $b = 3$, tehát **$g(x) = 2x + 3$**.`,
      questionTypeBadge: 'Párhuzamos egyenes grafikonról',
      figure: (
        <LinearGraphFigure
          title="Párhuzamos egyenesek: e₁ és e₂"
          ariaLabel="Két párhuzamos egyenes a koordináta-rendszerben, az e2 áthalad a (0; 3) ponton"
          lines={[
            { a: 2, b: -1, label: 'e₁', color: '#4f46e5', labelX: 2.1, labelDy: -10 },
            { a: 2, b: 3, label: 'e₂', color: '#059669', labelX: -1.8, labelDy: -12 },
          ]}
          points={[{ x: 0, y: 3, label: '(0; 3)', color: '#059669', dx: -44, dy: -4 }]}
          bounds={{ xMin: -3, xMax: 4, yMin: -3, yMax: 6 }}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'lin8-h-7',
      question: `Milyen $m$ paraméter esetén metszi az $f(x) = mx - 6$ egyenes az $x$-tengelyt a $(2; 0)$ pontban?`,
      options: ['$m = -3$', '$m = 2$', '$m = 3$', '$m = 6$'],
      correctAnswer: 2,
      explanation: `Ha $(2; 0)$ az $x$-tengelymetszet, akkor $f(2) = 0$: $m \\cdot 2 - 6 = 0 \\implies 2m = 6 \\implies m = \\mathbf{3}$.`,
      questionTypeBadge: 'Paraméter zérushelyből',
    },
    {
      id: 'lin8-h-8',
      question: `Az $f(x) = 2x - 4$ és a $g(x) = -x + 5$ egyenesek metszéspontja $M$. Melyik síknegyedben van az $M$ pont?`,
      options: ['II. síknegyed', 'III. síknegyed', 'IV. síknegyed', 'I. síknegyed'],
      correctAnswer: 3,
      explanation: `Metszéspont: $2x - 4 = -x + 5 \\implies 3x = 9 \\implies x = 3$, és $y = 2 \\cdot 3 - 4 = 2$. Mivel $M(3; 2)$-ben $x > 0$ és $y > 0$, az **I. síknegyedben** van.`,
      questionTypeBadge: 'Metszéspont és síknegyed',
    },
    {
      id: 'lin8-h-9',
      question: `Mennyi a távolság a két tengelymetszet között (a zérushelyek $x$-koordinátáinak különbsége) az $f(x) = 2x - 6$ és a $g(x) = -x + 7$ egyeneseknél az $x$-tengelyen?`,
      options: ['$4$ egység', '$10$ egység', '$1$ egység', '$13$ egység'],
      correctAnswer: 0,
      explanation: `$f$ zérushelye: $2x - 6 = 0 \\implies x_1 = 3$, tehát $(3; 0)$. $g$ zérushelye: $-x + 7 = 0 \\implies x_2 = 7$, tehát $(7; 0)$. A két pont távolsága az $x$-tengelyen: $7 - 3 = \\mathbf{4}$ egység.`,
      questionTypeBadge: 'Zérushelyek távolsága',
    },
    {
      id: 'lin8-h-10',
      question: `Egy $A$ tartályban $120\\text{ liter}$ víz van, és percenként $5\\text{ liter}$ folyik ki belőle. Egy üres $B$ tartályba ugyanekkor percenként $3\\text{ liter}$ vizet töltenek. Hány perc múlva lesz a két tartályban pontosan ugyanannyi víz?`,
      options: ['$12\\text{ perc}$', '$15\\text{ perc}$', '$20\\text{ perc}$', '$24\\text{ perc}$'],
      correctAnswer: 1,
      explanation: `A vízmennyiségek $x$ perc múlva: $f_A(x) = 120 - 5x$ és $f_B(x) = 3x$. A metszéspontnál $120 - 5x = 3x \\implies 8x = 120 \\implies x = \\mathbf{15\\text{ perc}}$ (ekkor mindkettőben $45\\text{ liter}$ lesz).`,
      questionTypeBadge: 'Szöveges metszéspont',
    },
  ],

  cheatSheets: [
    {
      title: 'A lineáris függvény képlete és paraméterei',
      items: [
        'Általános alak: $f(x) = ax + b$ (vagy $y = ax + b$).',
        '$b$ az $y$-tengelymetszet: az egyenes a $(0; b)$ pontban metszi az $y$-tengelyt.',
        '$a$ a meredekség: ha $x$ $1$-gyel nő, $y$ értéke $a$-val változik ($a > 0$ növekvő, $a < 0$ csökkenő, $a = 0$ vízszintes).',
        'Két pontból a meredekség: $a = \\frac{y_2 - y_1}{x_2 - x_1}$.',
      ],
    },
    {
      title: 'Zérushely és pont illeszkedése',
      items: [
        'Zérushely: az $ax + b = 0$ egyenlet megoldása ($x_0 = -\\frac{b}{a}$); az $x$-tengelymetszet $(x_0; 0)$.',
        'Pont illeszkedése: $P(x_0; y_0)$ akkor van az egyenesen, ha $f(x_0) = y_0$.',
        'Grafikon rajzolása: jelöld be $(0; b)$-t, majd $a = \\frac{p}{q}$ esetén lépj $q$-t jobbra és $p$-t fel/le.',
      ],
    },
    {
      title: 'Párhuzamosság és metszéspont',
      items: [
        'Párhuzamos egyenesek: meredekségük megegyezik ($a_1 = a_2$), tengelymetszetük eltérő ($b_1 \\neq b_2$).',
        'Metszéspont: tedd egyenlővé a két szabályt ($a_1 x + b_1 = a_2 x + b_2$), oldd meg $x$-re, majd számold ki $y$-t!',
      ],
    },
    {
      title: 'Tengelyekkel bezárt háromszög területe',
      items: [
        'Az egyenes és a két tengely derékszögű háromszöget zár közre az origóval.',
        'Befogók hossza: $\\lvert b \\rvert$ (az $y$-tengelyen) és $\\lvert x_0 \\rvert$ (az $x$-tengelyen).',
        'Terület: $T = \\frac{\\lvert x_0 \\rvert \\cdot \\lvert b \\rvert}{2}$ (mindig pozitív!).',
      ],
    },
  ],
};
