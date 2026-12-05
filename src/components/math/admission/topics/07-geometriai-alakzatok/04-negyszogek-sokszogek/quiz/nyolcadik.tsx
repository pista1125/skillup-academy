import type { PracticeQuizSet } from '../../../../types';
import { PolygonDiagonalsFigure, QuadAnglePuzzleFigure, RegularPolygonAnglesFigure } from '../figures';

/**
 * 7.4 Négyszögek és sokszögek – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * Négyszögek családfája (halmazkapcsolatok), konvex n-szög belső/külső szögei és átlószáma,
 * szabályos sokszögek.
 */
export const negyszogekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'nsz8-e-1',
      question: `Hány fok egy **konvex hatszög** belső szögeinek összege?`,
      options: ['$540^\\circ$', '$720^\\circ$', '$900^\\circ$', '$1080^\\circ$'],
      correctAnswer: 1,
      explanation: `A konvex $n$-szög belső szögeinek összege $(n - 2) \\cdot 180^\\circ = (6 - 2) \\cdot 180^\\circ = 4 \\cdot 180^\\circ = \\mathbf{720^\\circ}$.`,
      questionTypeBadge: 'Belső szögösszeg',
    },
    {
      id: 'nsz8-e-2',
      question: `Hány átlója van összesen egy konvex **hatszögnek**?`,
      options: ['$6$', '$9$', '$12$', '$15$'],
      correctAnswer: 1,
      explanation: `Az átlók száma: $\\dfrac{n(n - 3)}{2} = \\dfrac{6 \\cdot (6 - 3)}{2} = \\dfrac{6 \\cdot 3}{2} = \\mathbf{9}$.`,
      questionTypeBadge: 'Átlók száma',
    },
    {
      id: 'nsz8-e-3',
      question: `Melyik állítás **IGAZ** a négyszögek családfájában?`,
      options: [
        'Minden trapéz paralelogramma',
        'Minden deltoid rombusz',
        'Minden rombusz paralelogramma',
        'Minden téglalap négyzet',
      ],
      correctAnswer: 2,
      explanation: `A rombusz szemközti oldalai párhuzamosak (mivel mind a négy oldala egyenlő), ezért **minden rombusz paralelogramma** is egyben.`,
      questionTypeBadge: 'Halmazkapcsolat',
    },
    {
      id: 'nsz8-e-4',
      question: `Hány fokos egy **szabályos ötszög** egy belső szöge?`,
      options: ['$72^\\circ$', '$108^\\circ$', '$120^\\circ$', '$135^\\circ$'],
      correctAnswer: 1,
      explanation: `Egy külső szög $\\dfrac{360^\\circ}{5} = 72^\\circ$, így egy belső szög $180^\\circ - 72^\\circ = \\mathbf{108^\\circ}$.`,
      questionTypeBadge: 'Szabályos sokszög',
    },
    {
      id: 'nsz8-e-5',
      question: `Hány fok bármely konvex sokszög **külső szögeinek** összege?`,
      options: ['$(n - 2) \\cdot 180^\\circ$', '$180^\\circ$', '$360^\\circ$', '$n \\cdot 90^\\circ$'],
      correctAnswer: 2,
      explanation: `Minden konvex sokszög külső szögeinek összege az oldalszámtól függetlenül mindig **$360^\\circ$**.`,
      questionTypeBadge: 'Külső szögek összege',
    },
    {
      id: 'nsz8-e-6',
      question: `Az ábrán látható sokszög egyik csúcsából behúztuk az összes átlót, amelyek háromszögekre bontják az alakzatot. Hány fok ennek a sokszögnek a belső szögösszege?`,
      options: ['$360^\\circ$', '$540^\\circ$', '$720^\\circ$', '$900^\\circ$'],
      correctAnswer: 1,
      explanation: `Az ötszöget egy csúcsából $2$ átló **$3$ háromszögre** bontja, ezért belső szögösszege $3 \\cdot 180^\\circ = \\mathbf{540^\\circ}$.`,
      questionTypeBadge: 'Háromszögekre bontás',
      figure: (
        <PolygonDiagonalsFigure
          n={5}
          mode="one-vertex"
          showLabels={false}
          ariaText="Sokszög egy csúcsából húzott átlókkal háromszögekre bontva"
          maxWidth={290}
        />
      ),
    },
    {
      id: 'nsz8-e-7',
      question: `Hány fokos egy **szabályos hatszög** egy külső szöge?`,
      options: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$120^\\circ$'],
      correctAnswer: 1,
      explanation: `A szabályos $6$-szög egy külső szöge $\\dfrac{360^\\circ}{6} = \\mathbf{60^\\circ}$.`,
      questionTypeBadge: 'Szabályos sokszög',
    },
    {
      id: 'nsz8-e-8',
      question: `Melyik az az egyetlen négyszög-típus, amelyik **egyszerre téglalap és rombusz** is?`,
      options: ['Paralelogramma', 'Deltoid', 'Négyzet', 'Húrtrapéz'],
      correctAnswer: 2,
      explanation: `A **négyzet** egyesíti a téglalap ($4$ derékszög) és a rombusz ($4$ egyenlő oldal) minden tulajdonságát.`,
      questionTypeBadge: 'Négyszögek családfája',
    },
    {
      id: 'nsz8-e-9',
      question: `Egy konvex $10$-szög (tízszög) egyetlen csúcsából hány átló húzható?`,
      options: ['$7$', '$8$', '$9$', '$35$'],
      correctAnswer: 0,
      explanation: `Egy csúcsból $n - 3 = 10 - 3 = \\mathbf{7}$ átló húzható.`,
      questionTypeBadge: 'Átlók egy csúcsból',
    },
    {
      id: 'nsz8-e-10',
      question: `Hány fokos a **szabályos nyolcszög** egy belső szöge?`,
      options: ['$120^\\circ$', '$135^\\circ$', '$140^\\circ$', '$144^\\circ$'],
      correctAnswer: 1,
      explanation: `Egy külső szög $\\dfrac{360^\\circ}{8} = 45^\\circ$, ezért egy belső szög $180^\\circ - 45^\\circ = \\mathbf{135^\\circ}$.`,
      questionTypeBadge: 'Szabályos sokszög',
    },
  ],
  medium: [
    {
      id: 'nsz8-m-1',
      question: `Egy szabályos sokszög egy belső szöge $144^\\circ$. Hány oldalú ez a sokszög?`,
      options: ['$8$', '$9$', '$10$', '$12$'],
      correctAnswer: 2,
      explanation: `A külső szög $180^\\circ - 144^\\circ = 36^\\circ$. Az oldalak száma $n = \\dfrac{360^\\circ}{36^\\circ} = \\mathbf{10}$.`,
      questionTypeBadge: 'Szabályos sokszög',
    },
    {
      id: 'nsz8-m-2',
      question: `Hány átlója van egy konvex **nyolcszögnek** összesen?`,
      options: ['$16$', '$20$', '$24$', '$28$'],
      correctAnswer: 1,
      explanation: `$d = \\dfrac{8 \\cdot (8 - 3)}{2} = \\dfrac{8 \\cdot 5}{2} = \\mathbf{20}$ átló.`,
      questionTypeBadge: 'Átlók száma',
    },
    {
      id: 'nsz8-m-3',
      question: `Melyik állítás **HAMIS** a négyszögek halmazkapcsolataira nézve?`,
      options: [
        'Minden négyzet deltoid is',
        'Minden paralelogramma trapéz is',
        'Minden deltoid paralelogramma is',
        'Minden téglalap trapéz is',
      ],
      correctAnswer: 2,
      explanation: `Egy általános deltoidnak nincs párhuzamos oldalpárja (csak $2$-$2$ szomszédos oldala egyenlő), ezért **nem** minden deltoid paralelogramma.`,
      questionTypeBadge: 'Halmazkapcsolat',
    },
    {
      id: 'nsz8-m-4',
      question: `Egy konvex sokszög belső szögeinek összege $1260^\\circ$. Hány oldala van a sokszögnek?`,
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 2,
      explanation: `$(n - 2) \\cdot 180^\\circ = 1260^\\circ \\Rightarrow n - 2 = 7 \\Rightarrow n = \\mathbf{9}$.`,
      questionTypeBadge: 'Belső szögösszeg',
    },
    {
      id: 'nsz8-m-5',
      question: `Az ábrán egy **szabályos sokszög** egyik csúcsánál látható az $\\alpha$ belső és a $\\beta$ külső szög. Hány fokos az ábrázolt alakzat **belső szöge** ($\\alpha$)?`,
      options: ['$108^\\circ$', '$120^\\circ$', '$135^\\circ$', '$144^\\circ$'],
      correctAnswer: 0,
      explanation: `Számoljuk meg az ábrázolt szabályos sokszög oldalait: $5$ oldalú (szabályos ötszög). Külső szöge $360^\\circ : 5 = 72^\\circ$, belső szöge $180^\\circ - 72^\\circ = \\mathbf{108^\\circ}$.`,
      questionTypeBadge: 'Szabályos sokszög ábrán',
      figure: (
        <RegularPolygonAnglesFigure
          n={5}
          interiorLabel="α"
          exteriorLabel="β"
          ariaText="Szabályos sokszög belső α és külső β szögével"
          maxWidth={300}
        />
      ),
    },
    {
      id: 'nsz8-m-6',
      question: `Hány átlója van összesen egy konvex **tízszögnek**?`,
      options: ['$25$', '$35$', '$40$', '$45$'],
      correctAnswer: 1,
      explanation: `$d = \\dfrac{10 \\cdot (10 - 3)}{2} = \\dfrac{10 \\cdot 7}{2} = \\mathbf{35}$ átló.`,
      questionTypeBadge: 'Átlók száma',
    },
    {
      id: 'nsz8-m-7',
      question: `Egy szabályos sokszög egy külső szöge $24^\\circ$. Hány oldalú a sokszög?`,
      options: ['$12$', '$15$', '$16$', '$18$'],
      correctAnswer: 1,
      explanation: `$n = \\dfrac{360^\\circ}{24^\\circ} = \\mathbf{15}$ oldalú a sokszög.`,
      questionTypeBadge: 'Szabályos sokszög',
    },
    {
      id: 'nsz8-m-8',
      question: `Melyik tulajdonság **elégséges** ahhoz, hogy egy **paralelogramma** biztosan **rombusz** legyen?`,
      options: [
        'Szemközti oldalai egyenlő hosszúak',
        'Átlói felezik egymást',
        'Átlói merőlegesek egymásra',
        'Szemközti szögei egyenlők',
      ],
      correctAnswer: 2,
      explanation: `Minden paralelogrammában a szemközti oldalak és szögek egyenlők, és az átlók felezik egymást — ez még nem teszi rombusszá. Ha viszont a paralelogramma **átlói merőlegesek egymásra**, akkor biztosan **rombusz**!`,
      questionTypeBadge: 'Szükséges és elégséges',
    },
    {
      id: 'nsz8-m-9',
      question: `Egy konvex hatszög öt belső szöge egyaránt $115^\\circ$. Hány fokos a hatodik belső szöge?`,
      options: ['$125^\\circ$', '$135^\\circ$', '$145^\\circ$', '$155^\\circ$'],
      correctAnswer: 2,
      explanation: `A hatszög belső szögeinek összege $(6 - 2) \\cdot 180^\\circ = 720^\\circ$. Az öt szög összege $5 \\cdot 115^\\circ = 575^\\circ$, így a hatodik szög $720^\\circ - 575^\\circ = \\mathbf{145^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás',
    },
    {
      id: 'nsz8-m-10',
      question: `Az ábrán egy konvex ötszög látható, amelynek négy szöge ismert: $90^\\circ$, $115^\\circ$, $105^\\circ$ és $130^\\circ$. Hány fokos az ötödik, kérdőjellel jelölt szög?`,
      options: ['$95^\\circ$', '$100^\\circ$', '$110^\\circ$', '$120^\\circ$'],
      correctAnswer: 1,
      explanation: `Az ötszög belső szögeinek összege $(5 - 2) \\cdot 180^\\circ = 540^\\circ$. A négy ismert szög összege $90^\\circ + 115^\\circ + 105^\\circ + 130^\\circ = 440^\\circ$, tehát a hiányzó szög $540^\\circ - 440^\\circ = \\mathbf{100^\\circ}$.`,
      questionTypeBadge: 'Szögszámítás ábrán',
      figure: (
        <QuadAnglePuzzleFigure
          vertices={[
            { name: 'A', x: 75, y: 185, isRightAngle: true },
            { name: 'B', x: 255, y: 185, label: '115°' },
            { name: 'C', x: 280, y: 95, label: '105°' },
            { name: 'D', x: 175, y: 40, label: '130°' },
            { name: 'E', x: 75, y: 95, label: '?', isUnknown: true },
          ]}
          ariaText="Konvex ötszög négy ismert és egy kérdőjellel jelölt szögével"
        />
      ),
    },
  ],
  hard: [
    {
      id: 'nsz8-h-1',
      question: `Egy konvex sokszög átlóinak száma pontosan **$20$**. Hány fok a sokszög belső szögeinek összege?`,
      options: ['$720^\\circ$', '$900^\\circ$', '$1080^\\circ$', '$1260^\\circ$'],
      correctAnswer: 2,
      explanation: `$\\dfrac{n(n - 3)}{2} = 20 \\Rightarrow n(n - 3) = 40 \\Rightarrow 8 \\cdot 5 = 40 \\Rightarrow n = 8$ (nyolcszög). A nyolcszög belső szögeinek összege $(8 - 2) \\cdot 180^\\circ = 6 \\cdot 180^\\circ = \\mathbf{1080^\\circ}$.`,
      questionTypeBadge: 'Összetett sokszög',
    },
    {
      id: 'nsz8-h-2',
      question: `Egy szabályos sokszög egy belső szöge pontosan **négyszerese** a külső szögének. Hány oldalú ez a szabályos sokszög?`,
      options: ['$8$', '$10$', '$12$', '$15$'],
      correctAnswer: 1,
      explanation: `Legyen a külső szög $x$, ekkor a belső szög $4x$. Összegük $x + 4x = 180^\\circ \\Rightarrow 5x = 180^\\circ \\Rightarrow x = 36^\\circ$. Oldalszám: $n = \\dfrac{360^\\circ}{36^\\circ} = \\mathbf{10}$.`,
      questionTypeBadge: 'Szabályos sokszög egyenlettel',
    },
    {
      id: 'nsz8-h-3',
      question: `Egy konvex sokszögben pontosan **kétszer annyi átló** van, mint ahány **oldala** van. Hány oldalú a sokszög?`,
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 2,
      explanation: `$\\dfrac{n(n - 3)}{2} = 2n$. Mivel $n > 0$, oszthatunk $n$-nel: $\\dfrac{n - 3}{2} = 2 \\Rightarrow n - 3 = 4 \\Rightarrow n = \\mathbf{7}$ (hétszög; $7$ oldal, $\\frac{7 \\cdot 4}{2} = 14$ átló).`,
      questionTypeBadge: 'Egyenlet átlókkal',
    },
    {
      id: 'nsz8-h-4',
      question: `Hány átlója van annak a szabályos sokszögnek, amelynek egy belső szöge $150^\\circ$?`,
      options: ['$35$', '$44$', '$54$', '$65$'],
      correctAnswer: 2,
      explanation: `Külső szög: $180^\\circ - 150^\\circ = 30^\\circ$, tehát $n = \\dfrac{360^\\circ}{30^\\circ} = 12$. A $12$-szög átlóinak száma: $d = \\dfrac{12 \\cdot (12 - 3)}{2} = \\dfrac{12 \\cdot 9}{2} = \\mathbf{54}$.`,
      questionTypeBadge: 'Összetett sokszög',
    },
    {
      id: 'nsz8-h-5',
      question: `Melyik állítás **IGAZ** biztosan egy olyan négyszögre, amelynek átlói **egyenlő hosszúak** és **merőlegesen felezik egymást**?`,
      options: [
        'Lehet olyan rombusz, amelynek van $60^\\circ$-os szöge',
        'Csak téglalap lehet, de nem biztos, hogy négyzet',
        'Csak négyzet lehet',
        'Lehet általános húrtrapéz is',
      ],
      correctAnswer: 2,
      explanation: `Az átlók felezik egymást $\\to$ paralelogramma. Egyenlő hosszúak $\\to$ téglalap. Merőlegesek is egymásra $\\to$ rombusz. Ami egyszerre téglalap és rombusz, az kizárólag a **négyzet** lehet!`,
      questionTypeBadge: 'Négyszögek azonosítása',
    },
    {
      id: 'nsz8-h-6',
      question: `Egy szabályos sokszög egyik csúcsából pontosan **$9$ átló** húzható. Hány fokos ennek a szabályos sokszögnek egy belső szöge?`,
      options: ['$135^\\circ$', '$144^\\circ$', '$150^\\circ$', '$156^\\circ$'],
      correctAnswer: 2,
      explanation: `Ha egy csúcsból $9$ átló húzható, akkor $n - 3 = 9 \\Rightarrow n = 12$ (tizenkétszög). Egy külső szög $\\dfrac{360^\\circ}{12} = 30^\\circ$, tehát egy belső szög $180^\\circ - 30^\\circ = \\mathbf{150^\\circ}$.`,
      questionTypeBadge: 'Szabályos sokszög',
    },
    {
      id: 'nsz8-h-7',
      question: `Egy konvex négyszög négy belső szöge fokban mérve négy egymást követő **páratlan** egész szám. Hány fokos a **legnagyobb** szöge?`,
      options: ['$87^\\circ$', '$89^\\circ$', '$91^\\circ$', '$93^\\circ$'],
      correctAnswer: 3,
      explanation: `Legyen a négy szög $x$, $x + 2$, $x + 4$, $x + 6$. Összegük $4x + 12 = 360 \\Rightarrow 4x = 348 \\Rightarrow x = 87$. A négy szög $87^\\circ, 89^\\circ, 91^\\circ, \\mathbf{93^\\circ}$, így a legnagyobb $93^\\circ$.`,
      questionTypeBadge: 'Szögszámítás egyenlettel',
    },
    {
      id: 'nsz8-h-8',
      question: `Mennyi egy **szabályos hatszög** egy külső szögének és egy **négyzet** egy külső szögének az összege?`,
      options: ['$120^\\circ$', '$135^\\circ$', '$150^\\circ$', '$180^\\circ$'],
      correctAnswer: 2,
      explanation: `A szabályos hatszög egy külső szöge $\\dfrac{360^\\circ}{6} = 60^\\circ$, a négyzeté $\\dfrac{360^\\circ}{4} = 90^\\circ$. Összegük $60^\\circ + 90^\\circ = \\mathbf{150^\\circ}$.`,
      questionTypeBadge: 'Külső szögek',
    },
    {
      id: 'nsz8-h-9',
      question: `Ha egy konvex sokszög oldalainak számát $3$-mal növeljük, mennyivel nő meg a **belső szögeinek összege**?`,
      options: ['$180^\\circ$-kal', '$360^\\circ$-kal', '$540^\\circ$-kal', '$720^\\circ$-kal'],
      correctAnswer: 2,
      explanation: `Minden $1$-gyel nagyobb oldalszám eggyel több háromszögre bontást, azaz $+180^\\circ$-ot jelent: $((n + 3) - 2)\\cdot 180^\\circ - (n - 2)\\cdot 180^\\circ = 3 \\cdot 180^\\circ = \\mathbf{540^\\circ}$-kal nő.`,
      questionTypeBadge: 'Általános összefüggés',
    },
    {
      id: 'nsz8-h-10',
      question: `Egy konvex sokszög belső szögei közül kettő $100^\\circ$-os, a többi belső szöge pedig egyaránt $140^\\circ$-os. Hány oldalú a sokszög?`,
      options: ['$6$', '$7$', '$8$', '$9$'],
      correctAnswer: 1,
      explanation: `Számoljunk a **külső szögekkel**! A két $100^\\circ$-os belső szöghöz $80^\\circ$-os külső szög, a többi $(n - 2)$ darab $140^\\circ$-os szöghöz $40^\\circ$-os külső szög tartozik. Összegük $360^\\circ$: $2 \\cdot 80^\\circ + (n - 2) \\cdot 40^\\circ = 360^\\circ \\Rightarrow 80 + 40n = 360 \\Rightarrow 40n = 280 \\Rightarrow n = \\mathbf{7}$.`,
      questionTypeBadge: 'Külső szöges trükk',
    },
  ],
  cheatSheets: [
    {
      title: 'Négyszögek családfája',
      items: [
        'Minden paralelogramma, téglalap, rombusz és négyzet **trapéz** is.',
        'Minden téglalap és rombusz **paralelogramma** is; minden rombusz **deltoid** is.',
        'A **négyzet** egyszerre téglalap, rombusz, paralelogramma, deltoid és trapéz.',
      ],
    },
    {
      title: 'Konvex n-szög képletei',
      items: [
        'Egy csúcsból húzható átlók: $n - 3$; keletkező háromszögek: $n - 2$.',
        'Belső szögek összege: $(n - 2) \\cdot 180^\\circ$.',
        'Összes átló száma: $\\dfrac{n(n - 3)}{2}$.',
        'Külső szögek összege: mindig $360^\\circ$.',
      ],
    },
    {
      title: 'Szabályos n-szög szögei',
      items: [
        'Egy külső szög: $\\dfrac{360^\\circ}{n}$.',
        'Egy belső szög: $180^\\circ - \\dfrac{360^\\circ}{n} = \\dfrac{(n - 2) \\cdot 180^\\circ}{n}$.',
        'Ha egy belső szög adott: előbb számold a külső szöget ($180^\\circ - \\alpha$), majd $n = \\dfrac{360^\\circ}{\\beta}$!',
      ],
    },
  ],
};
