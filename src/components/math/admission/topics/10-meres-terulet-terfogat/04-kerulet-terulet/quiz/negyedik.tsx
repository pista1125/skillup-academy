import type { PracticeQuizSet } from '../../../../types';
import {
  GridAreaPerimeterFigure,
  RectangleSquareBasicFigure,
} from '../figures';

/**
 * 10.4 Kerület és terület – 4. osztályos gyakorló kvíz ('8-osztaly').
 */
export const keruletTeruletQuizNegyedik: PracticeQuizSet = {
  easy: [
    {
      id: 'krt4-e-1',
      question: `Az alábbi négyzetrácsos téglalapon egy kis négyzet oldala $1\\text{ cm}$. Mennyi a téglalap **területe** (hány kis négyzetből áll)?`,
      options: ['$12\\text{ cm}^2$', '$15\\text{ cm}^2$', '$16\\text{ cm}^2$', '$18\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `$3$ sorban van egyenként $5$ kis négyzet, így $T = 3 \\cdot 5 = \\mathbf{15\\text{ cm}^2}$.`,
      questionTypeBadge: 'Négyzetrács',
      figure: (
        <GridAreaPerimeterFigure
          variant="rect-compare"
          showSolution={false}
          title="Számold meg a kis négyzeteket és a határszakaszokat!"
          footer="Egy kis négyzet oldala 1 cm."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt4-e-2',
      question: `Mennyi egy $6\\text{ cm}$ oldalú négyzet **kerülete**?`,
      options: ['$12\\text{ cm}$', '$18\\text{ cm}$', '$24\\text{ cm}$', '$36\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A négyzetnek $4$ egyforma oldala van: $K = 4 \\cdot 6 = \\mathbf{24\\text{ cm}}$.`,
      questionTypeBadge: 'Négyzet kerülete',
    },
    {
      id: 'krt4-e-3',
      question: `Mennyi annak a téglalapnak a **kerülete**, amelynek oldalai $8\\text{ cm}$ és $5\\text{ cm}$?`,
      options: ['$13\\text{ cm}$', '$26\\text{ cm}$', '$40\\text{ cm}$', '$21\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$K = 2 \\cdot (8 + 5) = 2 \\cdot 13 = \\mathbf{26\\text{ cm}}$.`,
      questionTypeBadge: 'Téglalap kerülete',
    },
    {
      id: 'krt4-e-4',
      question: `Egy $7\\text{ cm}$ oldalú négyzetet $1\\text{ cm}$ oldalú kis négyzetekkel rakunk ki. Hány kis négyzetre van szükség?`,
      options: ['$14$-re', '$28$-ra', '$49$-re', '$42$-re'],
      correctAnswer: 2,
      explanation: `$7$ sorban $7$ kis négyzet fér el, vagyis $7 \\cdot 7 = \\mathbf{49}$ kis négyzet.`,
      questionTypeBadge: 'Terület rácson',
    },
    {
      id: 'krt4-e-5',
      question: `Mennyi annak a négyzetrácsos L-alakú síkidomnak a **területe**, amely az alábbi ábrán látható ($1$ négyzet oldala $1\\text{ cm}$)?`,
      options: ['$10\\text{ cm}^2$', '$11\\text{ cm}^2$', '$12\\text{ cm}^2$', '$18\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `Felülről lefelé soronként $2 + 2 + 2 + 5 = \\mathbf{11}$ darab kis négyzetből áll.`,
      questionTypeBadge: 'Összetett rácsalakzat',
      figure: (
        <GridAreaPerimeterFigure
          variant="l-shape-grid"
          title="Hány kis négyzetből áll az alakzat?"
          footer="Egy kis négyzet oldala 1 cm."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt4-e-6',
      question: `Egy négyzet kerülete $32\\text{ cm}$. Hány centiméter hosszú egy oldala?`,
      options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$', '$6\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A négyzet $4$ oldala egyforma: $32 : 4 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Oldal keresése',
    },
    {
      id: 'krt4-e-7',
      question: `Egy téglalap oldalai $9\\text{ cm}$ és $4\\text{ cm}$. Hány négyzetcentiméter a területe?`,
      options: ['$13\\text{ cm}^2$', '$26\\text{ cm}^2$', '$36\\text{ cm}^2$', '$18\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `$T = 9 \\cdot 4 = \\mathbf{36\\text{ cm}^2}$.`,
      questionTypeBadge: 'Téglalap területe',
    },
    {
      id: 'krt4-e-8',
      question: `Melyik mértékegység NEM lehet egy kert kerületének mértékegysége?`,
      options: ['méter ($\\text{m}$)', 'centiméter ($\\text{cm}$)', 'négyzetméter ($\\text{m}^2$)', 'kilométer ($\\text{km}$)'],
      correctAnswer: 2,
      explanation: `A kerület hosszúság, így mértékegysége hosszúságegység ($\\text{m}, \\text{cm}, \\text{km}$). A négyzetméter ($\\text{m}^2$) a **terület** mértékegysége.`,
      questionTypeBadge: 'Mértékegység',
    },
    {
      id: 'krt4-e-9',
      question: `Az alábbi lépcsős rácsalakzatnál egy kis négyzet oldala $1\\text{ cm}$. Hány kis négyzetből áll az alakzat?`,
      options: ['$8$', '$10$', '$12$', '$16$'],
      correctAnswer: 1,
      explanation: `Soronként felülről lefelé: $1 + 2 + 3 + 4 = \\mathbf{10}$ kis négyzet.`,
      questionTypeBadge: 'Lépcsős alakzat',
      figure: (
        <GridAreaPerimeterFigure
          variant="quiz-grid-step"
          title="Lépcsős alakzat a négyzetrácson"
          footer="Egy kis négyzet oldala 1 cm."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt4-e-10',
      question: `Egy téglalap alakú rajzlap két oldala $20\\text{ cm}$ és $15\\text{ cm}$. Hány centiméter hosszú a szalag, amely pontosan körbeéri?`,
      options: ['$35\\text{ cm}$', '$55\\text{ cm}$', '$70\\text{ cm}$', '$300\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A körbeérő szalag hossza a téglalap kerülete: $K = 2 \\cdot (20 + 15) = 2 \\cdot 35 = \\mathbf{70\\text{ cm}}$.`,
      questionTypeBadge: 'Szöveges feladat',
    },
  ],
  medium: [
    {
      id: 'krt4-m-1',
      question: `Az alábbi lépcsős rácsalakzat egy kis négyzetének oldala $1\\text{ cm}$. Mennyi az alakzat **kerülete**?`,
      options: ['$10\\text{ cm}$', '$14\\text{ cm}$', '$16\\text{ cm}$', '$20\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Bal szélen $4$, alul $4$, a lépcsős részen pedig $4$ függőleges ($1+1+1+1$) és $4$ vízszintes ($1+1+1+1$) szakasz van: $4 + 4 + 4 + 4 = \\mathbf{16\\text{ cm}}$.`,
      questionTypeBadge: 'Lépcső kerülete',
      figure: (
        <GridAreaPerimeterFigure
          variant="quiz-grid-step"
          title="Mekkora a lépcsős alakzat kerülete?"
          footer="Egy kis négyzet oldala 1 cm."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt4-m-2',
      question: `Egy téglalap kerülete $30\\text{ cm}$, az egyik oldala $9\\text{ cm}$. Mekkora a másik oldala?`,
      options: ['$6\\text{ cm}$', '$12\\text{ cm}$', '$21\\text{ cm}$', '$15\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A félkerület $30 : 2 = 15\\text{ cm}$, ebből a másik oldal $15 - 9 = \\mathbf{6\\text{ cm}}$.`,
      questionTypeBadge: 'Hiányzó oldal',
      figure: (
        <RectangleSquareBasicFigure
          mode="rect-only"
          widthLabel="9 cm"
          heightLabel="?"
          areaLabel="K = 30 cm"
          title="Mekkora a téglalap hiányzó oldala?"
          footer="Számolj az ábrán megadott adatokkal!"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'krt4-m-3',
      question: `Két $4\\text{ cm}$ oldalú négyzetet szorosan egymás mellé teszünk úgy, hogy egy oldaluk pontosan összeér. Mennyi a keletkező téglalap **kerülete**?`,
      options: ['$16\\text{ cm}$', '$24\\text{ cm}$', '$32\\text{ cm}$', '$20\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A kapott téglalap oldalai $8\\text{ cm}$ és $4\\text{ cm}$, így $K = 2 \\cdot (8 + 4) = \\mathbf{24\\text{ cm}}$.`,
      questionTypeBadge: 'Összetett alakzat',
    },
    {
      id: 'krt4-m-4',
      question: `Az alábbi U-alakú rácsalakzatban egy kis négyzet oldala $1\\text{ cm}$. Mennyi az alakzat **területe**?`,
      options: ['$12\\text{ cm}^2$', '$14\\text{ cm}^2$', '$16\\text{ cm}^2$', '$20\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `Alul $2 \\cdot 5 = 10$ kis négyzet van, felül a két oszlopban $2 + 2 = 4$, összesen $10 + 4 = \\mathbf{14\\text{ cm}^2}$.`,
      questionTypeBadge: 'U-alakzat területe',
      figure: (
        <GridAreaPerimeterFigure
          variant="quiz-grid-u"
          title="Mekkora az U alakú alakzat területe?"
          footer="Egy kis négyzet oldala 1 cm."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt4-m-5',
      question: `Egy téglalap területe $40\\text{ cm}^2$, az egyik oldala $5\\text{ cm}$. Mennyi a másik oldala?`,
      options: ['$6\\text{ cm}$', '$8\\text{ cm}$', '$10\\text{ cm}$', '$35\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Mivel $5 \\cdot b = 40$, a másik oldal $40 : 5 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Oldal keresése',
    },
    {
      id: 'krt4-m-6',
      question: `Egy négyzet kerülete $36\\text{ cm}$. Hány négyzetcentiméter a területe?`,
      options: ['$18\\text{ cm}^2$', '$36\\text{ cm}^2$', '$81\\text{ cm}^2$', '$72\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A négyzet oldala $36 : 4 = 9\\text{ cm}$, ezért a területe $9 \\cdot 9 = \\mathbf{81\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kétlépéses feladat',
    },
    {
      id: 'krt4-m-7',
      question: `Egy $12\\text{ m}$ hosszú és $8\\text{ m}$ széles udvarra minden oldalán kerítést húzunk, de egy $3\\text{ m}$-es kapunak helyet hagyunk. Hány méter kerítés kell?`,
      options: ['$37\\text{ m}$', '$40\\text{ m}$', '$43\\text{ m}$', '$93\\text{ m}$'],
      correctAnswer: 0,
      explanation: `Az udvar kerülete $2 \\cdot (12 + 8) = 40\\text{ m}$. A $3\\text{ m}$-es kapu miatt $40 - 3 = \\mathbf{37\\text{ m}}$ kerítés kell.`,
      questionTypeBadge: 'Kert és kerítés',
    },
    {
      id: 'krt4-m-8',
      question: `Hány centiméter annak a rácsos L-alakzatnak a **kerülete**, amely az alábbi ábrán látható ($1$ négyzet oldala $1\\text{ cm}$)?`,
      options: ['$14\\text{ cm}$', '$16\\text{ cm}$', '$18\\text{ cm}$', '$20\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Körbejárva felülről az óramutató járása szerint: $2 + 3 + 3 + 1 + 5 + 4 = \\mathbf{18\\text{ cm}}$.`,
      questionTypeBadge: 'L-alakzat kerülete',
      figure: (
        <GridAreaPerimeterFigure
          variant="l-shape-grid"
          title="Mekkora az L-alakzat kerülete?"
          footer="Egy kis négyzet oldala 1 cm."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt4-m-9',
      question: `Egy téglalap oldalai $12\\text{ cm}$ és $3\\text{ cm}$. Egy négyzet területe pontosan ugyanakkora, mint ennek a téglalapnak a területe. Hány centiméter a négyzet oldala?`,
      options: ['$4\\text{ cm}$', '$6\\text{ cm}$', '$9\\text{ cm}$', '$15\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A téglalap területe $12 \\cdot 3 = 36\\text{ cm}^2$. Mivel $6 \\cdot 6 = 36$, a négyzet oldala **$6\\text{ cm}$**.`,
      questionTypeBadge: 'Összehasonlítás',
    },
    {
      id: 'krt4-m-10',
      question: `Hány darab $2\\text{ cm} \\times 2\\text{ cm}$-es kis négyzet fér el pontosan egy $10\\text{ cm}$ hosszú és $6\\text{ cm}$ széles téglalapban?`,
      options: ['$12$', '$15$', '$20$', '$30$'],
      correctAnswer: 1,
      explanation: `Hosszában $10 : 2 = 5$ kis négyzet fér el, szélességében $6 : 2 = 3$ sor, összesen $5 \\cdot 3 = \\mathbf{15}$ kis négyzet.`,
      questionTypeBadge: 'Parkettázás',
    },
  ],
  hard: [
    {
      id: 'krt4-h-1',
      question: `Három egybevágó, egyenként $16\\text{ cm}$ kerületű négyzetet egy sorban egymás mellé tolunk úgy, hogy egy hosszú téglalap jöjjön létre. Mennyi ennek a nagy téglalapnak a **kerülete**?`,
      options: ['$28\\text{ cm}$', '$32\\text{ cm}$', '$40\\text{ cm}$', '$48\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Egy négyzet oldala $16 : 4 = 4\\text{ cm}$. A $3$ négyzetből kapott téglalap $12\\text{ cm}$ hosszú és $4\\text{ cm}$ széles, így kerülete $2 \\cdot (12 + 4) = \\mathbf{32\\text{ cm}}$.`,
      questionTypeBadge: 'Összetett téglalap',
    },
    {
      id: 'krt4-h-2',
      question: `Az alábbi U-alakú rácsalakzatban egy kis négyzet oldala $1\\text{ cm}$. Mennyi az U-alakzat **kerülete**?`,
      options: ['$18\\text{ cm}$', '$20\\text{ cm}$', '$22\\text{ cm}$', '$24\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Külső körvonal: $4 + 5 + 4 + 1 + 2 + 3 + 2 + 1 = \\mathbf{22\\text{ cm}}$.`,
      questionTypeBadge: 'U-alakzat kerülete',
      figure: (
        <GridAreaPerimeterFigure
          variant="quiz-grid-u"
          title="Számold meg pontosan a külső határszakaszokat!"
          footer="Egy kis négyzet oldala 1 cm."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt4-h-3',
      question: `Egy téglalap területe $18\\text{ cm}^2$, és mindkét oldalhossza egész centiméter. Mekkora a **legkisebb** lehetséges kerülete?`,
      options: ['$16\\text{ cm}$', '$18\\text{ cm}$', '$22\\text{ cm}$', '$38\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A lehetséges egész oldalhosszak ($a \\cdot b = 18$): $1 \\times 18$ ($K = 38\\text{ cm}$), $2 \\times 9$ ($K = 22\\text{ cm}$), $3 \\times 6$ ($K = 18\\text{ cm}$). A legkisebb kerület **$18\\text{ cm}$**.`,
      questionTypeBadge: 'Szélsőérték',
    },
    {
      id: 'krt4-h-4',
      question: `Egy négyzet alakú papírlap területe $64\\text{ cm}^2$. Hány centiméter a papírlap **kerülete**?`,
      options: ['$16\\text{ cm}$', '$24\\text{ cm}$', '$32\\text{ cm}$', '$40\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mivel $8 \\cdot 8 = 64$, a négyzet oldala $8\\text{ cm}$, így a kerülete $4 \\cdot 8 = \\mathbf{32\\text{ cm}}$.`,
      questionTypeBadge: 'Területből kerület',
    },
    {
      id: 'krt4-h-5',
      question: `Négy egybevágó, egyenként $3\\text{ cm}$ oldalú négyzetből összerakunk egy nagy négyzetet ($2 \\times 2$-es elrendezésben). Mennyi a nagy négyzet **kerülete**?`,
      options: ['$12\\text{ cm}$', '$24\\text{ cm}$', '$36\\text{ cm}$', '$48\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `A nagy négyzet oldala $3 + 3 = 6\\text{ cm}$, tehát kerülete $4 \\cdot 6 = \\mathbf{24\\text{ cm}}$.`,
      questionTypeBadge: 'Négyzetek összerakása',
    },
    {
      id: 'krt4-h-6',
      question: `Egy téglalap egyik oldala $3$-szor olyan hosszú, mint a másik, és a kerülete $32\\text{ cm}$. Hány négyzetcentiméter a téglalap területe?`,
      options: ['$24\\text{ cm}^2$', '$36\\text{ cm}^2$', '$48\\text{ cm}^2$', '$64\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A félkerület $32 : 2 = 16\\text{ cm}$. Ez $1 + 3 = 4$ egyenlő részből áll, így a rövidebb oldal $16 : 4 = 4\\text{ cm}$, a hosszabb $3 \\cdot 4 = 12\\text{ cm}$. Területe $4 \\cdot 12 = \\mathbf{48\\text{ cm}^2}$.`,
      questionTypeBadge: 'Arányos oldal',
    },
    {
      id: 'krt4-h-7',
      question: `Egy $7\\text{ cm} \\times 5\\text{ cm}$-es téglalap egyik sarkából kivágunk egy $2\\text{ cm} \\times 2\\text{ cm}$-es négyzetet. Hány centiméter a megmaradt alakzat **kerülete**?`,
      options: ['$16\\text{ cm}$', '$20\\text{ cm}$', '$24\\text{ cm}$', '$28\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A sarokkivágás két új belső éle pontosan pótolja a kivágott sarok két külső élét, így a kerület ugyanannyi marad, mint az eredeti téglalapé: $2 \\cdot (7 + 5) = \\mathbf{24\\text{ cm}}$.`,
      questionTypeBadge: 'Sarokkivágás',
    },
    {
      id: 'krt4-h-8',
      question: `Péternek $24\\text{ cm}$ hosszú madzagja van, amiből egy egész centiméteres oldalú téglalapot (vagy négyzetet) akar kirakni. Mekkora a **legnagyobb** terület, amit így körbe tud keríteni?`,
      options: ['$27\\text{ cm}^2$', '$32\\text{ cm}^2$', '$35\\text{ cm}^2$', '$36\\text{ cm}^2$'],
      correctAnswer: 3,
      explanation: `A félkerület $24 : 2 = 12\\text{ cm}$. A szorzatok ($1\\cdot 11=11$, $2\\cdot 10=20$, ..., $5\\cdot 7=35$, $6\\cdot 6=36$) közül a négyzet adja a legnagyobb területet: $6 \\cdot 6 = \\mathbf{36\\text{ cm}^2}$.`,
      questionTypeBadge: 'Maximum terület',
    },
    {
      id: 'krt4-h-9',
      question: `Hány $1\\text{ cm}$ oldalú kis négyzet kell ahhoz, hogy az alábbi L-alakú síkidomot egy teljes téglalappá egészítsük ki?`,
      options: ['$2$', '$4$', '$6$', '$8$'],
      correctAnswer: 1,
      explanation: `A nagy befoglaló téglalap $4 \\times 4 = 16$ kis négyzetből áll, az L-alakzatban $12$ kis négyzet van (a jobb felső $2 \\times 2$-es sarok hiányzik), így $16 - 12 = \\mathbf{4}$ kis négyzet hiányzik.`,
      questionTypeBadge: 'Kiegészítés',
      figure: (
        <GridAreaPerimeterFigure
          variant="quiz-grid-l"
          title="Hány kis négyzet hiányzik a teljes 4×4-es négyzethez?"
          footer="Egy kis négyzet oldala 1 cm."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt4-h-10',
      question: `Egy $10\\text{ cm} \\times 6\\text{ cm}$-es téglalap alakú kartonból középen kivágunk egy $4\\text{ cm} \\times 2\\text{ cm}$-es kis téglalap alakú ablakot. Hány négyzetcentiméter karton marad?`,
      options: ['$44\\text{ cm}^2$', '$52\\text{ cm}^2$', '$56\\text{ cm}^2$', '$68\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `Az eredeti karton területe $10 \\cdot 6 = 60\\text{ cm}^2$, a kivágott ablak $4 \\cdot 2 = 8\\text{ cm}^2$, így $60 - 8 = \\mathbf{52\\text{ cm}^2}$ marad.`,
      questionTypeBadge: 'Kivágás',
    },
  ],
  cheatSheets: [
    {
      title: 'Kerület és terület jelentése',
      items: [
        '**Kerület ($K$):** az alakzat külső határa (kerítés). Négyzetrácson a külső **egységszakaszokat** számoljuk.',
        '**Terület ($T$):** az alakzat belseje (fű). Négyzetrácson a belső **egységnégyzeteket** számoljuk.',
      ],
    },
    {
      title: 'Téglalap és négyzet alapjai',
      items: [
        '**Téglalap:** $K = 2 \\cdot (a + b)$, $T = a \\cdot b$. Félkerület: $a + b = K : 2$.',
        '**Négyzet:** $K = 4 \\cdot a$, $T = a \\cdot a$. Oldal kerületből: $a = K : 4$.',
      ],
    },
    {
      title: 'Összetett alakzatok trükkjei',
      items: [
        '**Összetoláskor** a területek összeadódnak, de az összeérő belső élek **eltűnnek** a kerületből.',
        '**Sarokkivágáskor** a terület csökken, de a kerület ugyanakkora marad, mint a nagy téglalapé!',
      ],
    },
  ],
};
