import type { PracticeQuizSet } from '../../../../types';
import {
  CompositeLShapeFigure,
  RectangleSquareBasicFigure,
  StaircasePerimeterFigure,
} from '../figures';

/**
 * 10.4 Kerület és terület – 6. osztályos gyakorló kvíz ('6-osztaly').
 */
export const keruletTeruletQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'krt6-e-1',
      question: `Egy téglalap oldalai $a = 12\\text{ cm}$ és $b = 7\\text{ cm}$. Mennyi a téglalap **területe**?`,
      options: ['$19\\text{ cm}^2$', '$38\\text{ cm}^2$', '$84\\text{ cm}^2$', '$74\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `$T = a \\cdot b = 12 \\cdot 7 = \\mathbf{84\\text{ cm}^2}$.`,
      questionTypeBadge: 'Alapképlet',
    },
    {
      id: 'krt6-e-2',
      question: `Egy négyzet területe $49\\text{ cm}^2$. Mennyi a négyzet **kerülete**?`,
      options: ['$7\\text{ cm}$', '$14\\text{ cm}$', '$28\\text{ cm}$', '$49\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Mivel $T = a^2 = 49$, az oldal $a = 7\\text{ cm}$, így a kerület $K = 4 \\cdot 7 = \\mathbf{28\\text{ cm}}$.`,
      questionTypeBadge: 'Négyzet',
    },
    {
      id: 'krt6-e-3',
      question: `Egy téglalap területe $96\\text{ cm}^2$, egyik oldala $8\\text{ cm}$. Mennyi a téglalap másik oldala?`,
      options: ['$10\\text{ cm}$', '$12\\text{ cm}$', '$14\\text{ cm}$', '$16\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `$b = \\frac{T}{a} = \\frac{96}{8} = \\mathbf{12\\text{ cm}}$.`,
      questionTypeBadge: 'Hiányzó oldal',
    },
    {
      id: 'krt6-e-4',
      question: `Egy téglalap egyik oldala $3\\text{ dm}$, a másik $15\\text{ cm}$. Hány négyzetcentiméter a területe?`,
      options: ['$45\\text{ cm}^2$', '$90\\text{ cm}^2$', '$450\\text{ cm}^2$', '$315\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Váltsunk centiméterbe: $3\\text{ dm} = 30\\text{ cm}$. Így $T = 30 \\cdot 15 = \\mathbf{450\\text{ cm}^2}$.`,
      questionTypeBadge: 'Mértékegység-csapda',
    },
    {
      id: 'krt6-e-5',
      question: `Egy négyzet kerülete $44\\text{ cm}$. Hány négyzetcentiméter a területe?`,
      options: ['$44\\text{ cm}^2$', '$88\\text{ cm}^2$', '$121\\text{ cm}^2$', '$144\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A négyzet oldala $a = 44 : 4 = 11\\text{ cm}$, ezért a területe $T = 11^2 = \\mathbf{121\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kerületből terület',
    },
    {
      id: 'krt6-e-6',
      question: `Egy téglalap kerülete $42\\text{ cm}$, egyik oldala $13\\text{ cm}$. Mekkora a másik oldala?`,
      options: ['$8\\text{ cm}$', '$16\\text{ cm}$', '$21\\text{ cm}$', '$29\\text{ cm}$'],
      correctAnswer: 0,
      explanation: `A félkerület $\\frac{42}{2} = 21\\text{ cm}$, így a másik oldal $21 - 13 = \\mathbf{8\\text{ cm}}$.`,
      questionTypeBadge: 'Hiányzó oldal',
      figure: (
        <RectangleSquareBasicFigure
          mode="rect-only"
          widthLabel="13 cm"
          heightLabel="?"
          areaLabel="K = 42 cm"
          title="Mennyi a hiányzó oldal?"
          footer="Számolj az ábrán megadott adatokkal!"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'krt6-e-7',
      question: `Két egybevágó, $5\\text{ cm} \\times 3\\text{ cm}$-es téglalapot a hosszabbik oldaluk mentén szorosan egymás mellé teszünk. Mennyi a kapott összetett alakzat **területe**?`,
      options: ['$15\\text{ cm}^2$', '$24\\text{ cm}^2$', '$30\\text{ cm}^2$', '$32\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `Összeillesztéskor a területek összeadódnak: $T = 2 \\cdot (5 \\cdot 3) = \\mathbf{30\\text{ cm}^2}$.`,
      questionTypeBadge: 'Összetett terület',
    },
    {
      id: 'krt6-e-8',
      question: `Egy téglalap oldalai $6\\text{ m}$ és $4\\text{ m}$. Mennyi a kerülete centiméterben?`,
      options: ['$20\\text{ cm}$', '$200\\text{ cm}$', '$2000\\text{ cm}$', '$2400\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `$K = 2 \\cdot (6 + 4) = 20\\text{ m} = \\mathbf{2000\\text{ cm}}$.`,
      questionTypeBadge: 'Átváltás',
    },
    {
      id: 'krt6-e-9',
      question: `Hány négyzetcentiméter egy $25\\text{ cm}$ hosszú és $8\\text{ cm}$ széles könyvborító területe?`,
      options: ['$66\\text{ cm}^2$', '$160\\text{ cm}^2$', '$200\\text{ cm}^2$', '$250\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `$T = 25 \\cdot 8 = \\mathbf{200\\text{ cm}^2}$.`,
      questionTypeBadge: 'Alapképlet',
    },
    {
      id: 'krt6-e-10',
      question: `Egy négyzet oldalát $3\\text{ cm}$-ről $6\\text{ cm}$-re növeljük. Hány négyzetcentiméterrel nő a területe?`,
      options: ['$9\\text{ cm}^2$-rel', '$12\\text{ cm}^2$-rel', '$27\\text{ cm}^2$-rel', '$36\\text{ cm}^2$-rel'],
      correctAnswer: 2,
      explanation: `Az eredeti terület $3^2 = 9\\text{ cm}^2$, az új $6^2 = 36\\text{ cm}^2$. A növekedés $36 - 9 = \\mathbf{27\\text{ cm}^2}$.`,
      questionTypeBadge: 'Különbség',
    },
  ],
  medium: [
    {
      id: 'krt6-m-1',
      question: `Az alábbi L alakú síkidom minden szöge derékszög. Adott oldalai: felül $4\\text{ cm}$, balra $8\\text{ cm}$, alul $10\\text{ cm}$, jobbra $3\\text{ cm}$. Mennyi a síkidom **területe**?`,
      options: ['$46\\text{ cm}^2$', '$50\\text{ cm}^2$', '$56\\text{ cm}^2$', '$80\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `Kiegészítéssel a $10\\text{ cm} \\times 8\\text{ cm}$-es nagy téglalapból kivonjuk a jobb felső $(10-4) \\times (8-3) = 6 \\times 5$-ös kivágást: $80 - 30 = \\mathbf{50\\text{ cm}^2}$.`,
      questionTypeBadge: 'L-alakzat területe',
      figure: (
        <CompositeLShapeFigure
          mode="l-quiz"
          topW="4 cm"
          leftH="8 cm"
          bottomW="10 cm"
          rightH="3 cm"
          title="Számítsd ki az L-alakzat területét!"
          footer="Minden szomszédos oldal merőleges egymásra."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt6-m-2',
      question: `Az alábbi L alakú síkidom minden szöge derékszög; adott oldalai felül $4\\text{ cm}$, balra $8\\text{ cm}$, alul $10\\text{ cm}$, jobbra $3\\text{ cm}$. Mennyi a síkidom **kerülete**?`,
      options: ['$25\\text{ cm}$', '$30\\text{ cm}$', '$36\\text{ cm}$', '$40\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A hiányzó szakaszok $10 - 4 = 6\\text{ cm}$ és $8 - 3 = 5\\text{ cm}$. A kerület $2 \\cdot (10 + 8) = \\mathbf{36\\text{ cm}}$.`,
      questionTypeBadge: 'L-alakzat kerülete',
      figure: (
        <CompositeLShapeFigure
          mode="l-quiz"
          topW="4 cm"
          leftH="8 cm"
          bottomW="10 cm"
          rightH="3 cm"
          title="Számítsd ki az L-alakzat kerületét!"
          footer="Minden szomszédos oldal merőleges egymásra."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt6-m-3',
      question: `Egy téglalap területe $60\\text{ cm}^2$, egyik oldala $5\\text{ cm}$. Mennyi a téglalap **kerülete**?`,
      options: ['$17\\text{ cm}$', '$24\\text{ cm}$', '$34\\text{ cm}$', '$44\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A másik oldal $60 : 5 = 12\\text{ cm}$, így a kerület $2 \\cdot (5 + 12) = \\mathbf{34\\text{ cm}}$.`,
      questionTypeBadge: 'Területből kerület',
    },
    {
      id: 'krt6-m-4',
      question: `Egy $9\\text{ m}$ hosszú és $6\\text{ m}$ széles téglalap alakú medence körül körben $1\\text{ m}$ széles járdát építenek. Hány négyzetméter a járda területe?`,
      options: ['$16\\text{ m}^2$', '$30\\text{ m}^2$', '$34\\text{ m}^2$', '$54\\text{ m}^2$'],
      correctAnswer: 2,
      explanation: `A külső téglalap oldalai $(9+2) = 11\\text{ m}$ és $(6+2) = 8\\text{ m}$. A járda területe $11 \\cdot 8 - 9 \\cdot 6 = 88 - 54 = \\mathbf{34\\text{ m}^2}$.`,
      questionTypeBadge: 'Kerti ösvény',
    },
    {
      id: 'krt6-m-5',
      question: `Egy $14\\text{ cm} \\times 9\\text{ cm}$-es téglalap egyik sarkából kivágunk egy $4\\text{ cm} \\times 3\\text{ cm}$-es téglalapot. Mennyi a megmaradt alakzat **kerülete**?`,
      options: ['$32\\text{ cm}$', '$39\\text{ cm}$', '$46\\text{ cm}$', '$52\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Sarokkivágáskor a kerület nem változik: $K = 2 \\cdot (14 + 9) = \\mathbf{46\\text{ cm}}$.`,
      questionTypeBadge: 'Sarokkivágás',
    },
    {
      id: 'krt6-m-6',
      question: `Egy téglalap és egy négyzet kerülete egyenlő. A téglalap oldalai $14\\text{ cm}$ és $6\\text{ cm}$. Mekkora a négyzet **területe**?`,
      options: ['$64\\text{ cm}^2$', '$84\\text{ cm}^2$', '$100\\text{ cm}^2$', '$144\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A téglalap kerülete $2 \\cdot (14 + 6) = 40\\text{ cm}$, így a négyzet oldala $40 : 4 = 10\\text{ cm}$, területe pedig $10^2 = \\mathbf{100\\text{ cm}^2}$.`,
      questionTypeBadge: 'Kerületek egyenlősége',
    },
    {
      id: 'krt6-m-7',
      question: `Egy $12\\text{ cm} \\times 8\\text{ cm}$-es téglalap egyik oldalának közepéből kivágunk egy $3\\text{ cm}$ mély és $4\\text{ cm}$ széles U-alakú bemélyedést (lásd az ábrát). Mennyi az új alakzat **kerülete**?`,
      options: ['$40\\text{ cm}$', '$43\\text{ cm}$', '$46\\text{ cm}$', '$48\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az eredeti téglalap kerülete $2 \\cdot (12 + 8) = 40\\text{ cm}$. A bemélyedés két $3\\text{ cm}$-es oldalfala növeli a kerületet: $40 + 2 \\cdot 3 = \\mathbf{46\\text{ cm}}$.`,
      questionTypeBadge: 'U-bemélyedés',
      figure: (
        <StaircasePerimeterFigure
          mode="u-indent"
          widthLabel="12 cm"
          heightLabel="8 cm"
          indentLabel="3 cm"
          title="Mekkora az U-bemélyedésű alakzat kerülete?"
          footer="Számolj az ábrán megadott méretekkel!"
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt6-m-8',
      question: `Egy téglalap hossza $4\\text{ cm}$-rel nagyobb a szélességénél, a kerülete pedig $44\\text{ cm}$. Hány négyzetcentiméter a területe?`,
      options: ['$96\\text{ cm}^2$', '$105\\text{ cm}^2$', '$117\\text{ cm}^2$', '$120\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A félkerület $44 : 2 = 22\\text{ cm}$. Ha a két oldal összege $22$ és különbsége $4$, akkor a kisebbik oldal $(22 - 4) : 2 = 9\\text{ cm}$, a nagyobbik $13\\text{ cm}$. Területük: $9 \\cdot 13 = \\mathbf{117\\text{ cm}^2}$.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'krt6-m-9',
      question: `Egy $20\\text{ cm} \\times 12\\text{ cm}$-es kartonlapból hány darab $4\\text{ cm} \\times 3\\text{ cm}$-es kis téglalapot lehet veszteség nélkül kivágni?`,
      options: ['$12$', '$16$', '$20$', '$24$'],
      correctAnswer: 2,
      explanation: `Az egyik irányban $20 : 4 = 5$, a másikban $12 : 3 = 4$ darab fér el, így összesen $5 \\cdot 4 = \\mathbf{20}$ darab vágható ki.`,
      questionTypeBadge: 'Feldarabolás',
    },
    {
      id: 'krt6-m-10',
      question: `Egy négyzet kerülete $24\\text{ cm}$-rel hosszabb, mint az oldala. Mennyi a négyzet területe?`,
      options: ['$36\\text{ cm}^2$', '$49\\text{ cm}^2$', '$64\\text{ cm}^2$', '$81\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A kerület $4a$, az oldal $a$, különbségük $3a = 24\\text{ cm} \\implies a = 8\\text{ cm}$. Így a terület $8^2 = \\mathbf{64\\text{ cm}^2}$.`,
      questionTypeBadge: 'Összefüggés',
    },
  ],
  hard: [
    {
      id: 'krt6-h-1',
      question: `Egy $15\\text{ cm} \\times 10\\text{ cm}$-es téglalap alakú fényképet $2\\text{ cm}$ széles téglalap alakú keretbe teszünk (a keret körben mindenütt $2\\text{ cm}$ széles). Hány négyzetcentiméter a **keret** területe?`,
      options: ['$96\\text{ cm}^2$', '$108\\text{ cm}^2$', '$116\\text{ cm}^2$', '$150\\text{ cm}^2$'],
      correctAnswer: 2,
      explanation: `A keret külső méretei $(15+4) = 19\\text{ cm}$ és $(10+4) = 14\\text{ cm}$. A keret területe $19 \\cdot 14 - 15 \\cdot 10 = 266 - 150 = \\mathbf{116\\text{ cm}^2}$.`,
      questionTypeBadge: 'Képkeret',
    },
    {
      id: 'krt6-h-2',
      question: `Egy szoba padlója $4{,}5\\text{ m}$ hosszú és $3{,}6\\text{ m}$ széles. Hány darab $30\\text{ cm} \\times 30\\text{ cm}$-es járólappal tudjuk pontosan leburkolni?`,
      options: ['$150$', '$180$', '$200$', '$220$'],
      correctAnswer: 1,
      explanation: `Váltsunk centiméterbe: $450\\text{ cm} \\times 360\\text{ cm}$. Egy $30\\text{ cm}$-es járólapból hosszában $450 : 30 = 15$, szélességében $360 : 30 = 12$ darab fér el pontosan. Szükséges lapok: $15 \\cdot 12 = \\mathbf{180}$ darab.`,
      questionTypeBadge: 'Burkolás',
    },
    {
      id: 'krt6-h-3',
      question: `Két egybevágó négyzetet és egy $12\\text{ cm} \\times 6\\text{ cm}$-es téglalapot hézagmentesen összeragasztunk úgy, hogy a téglalap $6\\text{ cm}$-es két rövidebb oldalához egy-egy $6\\text{ cm}$ oldalú négyzet csatlakozik. Mennyi az így kapott hosszú téglalap **kerülete**?`,
      options: ['$48\\text{ cm}$', '$56\\text{ cm}$', '$60\\text{ cm}$', '$72\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A hosszú téglalap teljes hossza $6 + 12 + 6 = 24\\text{ cm}$, szélessége $6\\text{ cm}$. Így $K = 2 \\cdot (24 + 6) = \\mathbf{60\\text{ cm}}$.`,
      questionTypeBadge: 'Összeillesztés',
    },
    {
      id: 'krt6-h-4',
      question: `Egy téglalap oldalai egész centiméterek, területe $36\\text{ cm}^2$, kerülete pedig $26\\text{ cm}$. Mekkorák a téglalap oldalai?`,
      options: ['$2\\text{ cm}$ és $18\\text{ cm}$', '$3\\text{ cm}$ és $12\\text{ cm}$', '$4\\text{ cm}$ és $9\\text{ cm}$', '$6\\text{ cm}$ és $6\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `A félkerület $26 : 2 = 13\\text{ cm}$, vagyis két olyan számot keresünk, amelyek összege $13$, szorzata $36$: ezek a **$4\\text{ cm}$ és $9\\text{ cm}$**.`,
      questionTypeBadge: 'Kerület és terület együtt',
    },
    {
      id: 'krt6-h-5',
      question: `Az ábrán látható L alakú lemezből ($4\\text{ cm}$, $8\\text{ cm}$, $10\\text{ cm}$, $3\\text{ cm}$) egy $2\\text{ cm} \\times 2\\text{ cm}$-es négyzet alakú lyukat fúrunk ki a belsejéből. Hány négyzetcentiméter fémlemez marad?`,
      options: ['$44\\text{ cm}^2$', '$46\\text{ cm}^2$', '$48\\text{ cm}^2$', '$50\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `Az L-alakzat területe $10 \\cdot 8 - 6 \\cdot 5 = 50\\text{ cm}^2$. A lyuk területe $2 \\cdot 2 = 4\\text{ cm}^2$, így $50 - 4 = \\mathbf{46\\text{ cm}^2}$ marad.`,
      questionTypeBadge: 'Kivágás és kiegészítés',
      figure: (
        <CompositeLShapeFigure
          mode="l-quiz"
          topW="4 cm"
          leftH="8 cm"
          bottomW="10 cm"
          rightH="3 cm"
          title="L alakú lemez méretei"
          footer="Minden szomszédos oldal merőleges egymásra."
          maxWidth={400}
        />
      ),
    },
    {
      id: 'krt6-h-6',
      question: `Egy $16\\text{ cm} \\times 10\\text{ cm}$-es téglalap mindkét $16\\text{ cm}$-es oldalának közepéből kivágunk egy-egy $2\\text{ cm}$ mély, $4\\text{ cm}$ széles U-alakú bemélyedést. Mennyi a keletkezett alakzat **kerülete**?`,
      options: ['$52\\text{ cm}$', '$56\\text{ cm}$', '$60\\text{ cm}$', '$64\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Az eredeti kerület $2 \\cdot (16 + 10) = 52\\text{ cm}$. Mindkét bemélyedés $2 \\cdot 2 = 4\\text{ cm}$-rel növeli a kerületet, így $52 + 4 + 4 = \\mathbf{60\\text{ cm}}$.`,
      questionTypeBadge: 'Dupla bemélyedés',
    },
    {
      id: 'krt6-h-7',
      question: `Egy négyzet oldalát $3\\text{ cm}$-rel megnöveltük, így a területe $45\\text{ cm}^2$-rel nagyobb lett. Mekkora volt az eredeti négyzet oldala?`,
      options: ['$5\\text{ cm}$', '$6\\text{ cm}$', '$7\\text{ cm}$', '$9\\text{ cm}$'],
      correctAnswer: 1,
      explanation: `Próbával vagy rajzzal: ha az eredeti oldal $a$, a növekmény két $a \\times 3$-as csíkból és egy $3 \\times 3$-as saroknégyzetből áll: $6a + 9 = 45 \\implies 6a = 36 \\implies a = \\mathbf{6\\text{ cm}}$. (Ellenőrzés: $9^2 - 6^2 = 81 - 36 = 45$.)`,
      questionTypeBadge: 'Négyzet bővítése',
    },
    {
      id: 'krt6-h-8',
      question: `Egy téglalap területe $108\\text{ cm}^2$, a hosszabbik oldala pedig háromszor akkora, mint a rövidebbik. Mennyi a téglalap **kerülete**?`,
      options: ['$36\\text{ cm}$', '$42\\text{ cm}$', '$48\\text{ cm}$', '$54\\text{ cm}$'],
      correctAnswer: 2,
      explanation: `Ha a rövidebb oldal $b$, a hosszabb $3b$, akkor a téglalap $3$ egybevágó $b$ oldalú négyzetre vágható. Egy négyzet területe $108 : 3 = 36\\text{ cm}^2$, így $b = 6\\text{ cm}$, $a = 18\\text{ cm}$, kerülete $2 \\cdot (18 + 6) = \\mathbf{48\\text{ cm}}$.`,
      questionTypeBadge: 'Darabolás négyzetekre',
    },
    {
      id: 'krt6-h-9',
      question: `Egy $24\\text{ m}$ hosszú kerítéssel három oldalon bekerítünk egy téglalap alakú veteményest úgy, hogy a negyedik (hosszabbik) oldalát a ház fala alkotja. Ha a ház falára merőleges két oldal egyenként $5\\text{ m}$ hosszú, mekkora a veteményes területe?`,
      options: ['$60\\text{ m}^2$', '$70\\text{ m}^2$', '$85\\text{ m}^2$', '$95\\text{ m}^2$'],
      correctAnswer: 1,
      explanation: `A két $5\\text{ m}$-es oldal $2 \\cdot 5 = 10\\text{ m}$ kerítést vesz el, a ház falával szemközti oldalra $24 - 10 = 14\\text{ m}$ marad. A terület $14 \\cdot 5 = \\mathbf{70\\text{ m}^2}$.`,
      questionTypeBadge: 'Háromoldalas kerítés',
    },
    {
      id: 'krt6-h-10',
      question: `Hány négyzetcentiméter egy $12\\text{ cm}$ oldalú négyzet és egy ugyanolyan kerületű, $7\\text{ cm}$ széles téglalap területeinek különbsége?`,
      options: ['$12\\text{ cm}^2$', '$25\\text{ cm}^2$', '$36\\text{ cm}^2$', '$49\\text{ cm}^2$'],
      correctAnswer: 1,
      explanation: `A négyzet kerülete $4 \\cdot 12 = 48\\text{ cm}$, területe $144\\text{ cm}^2$. A téglalap félkerülete $24\\text{ cm}$, másik oldala $24 - 7 = 17\\text{ cm}$, területe $7 \\cdot 17 = 119\\text{ cm}^2$. A különbség $144 - 119 = \\mathbf{25\\text{ cm}^2}$.`,
      questionTypeBadge: 'Területkülönbség',
    },
  ],
  cheatSheets: [
    {
      title: 'Alapképletek és visszaszámítás',
      items: [
        '**Téglalap:** $K = 2(a + b)$, $T = a \\cdot b$, $b = \\frac{T}{a} = \\frac{K}{2} - a$.',
        '**Négyzet:** $K = 4a$, $T = a^2$, $a = \\frac{K}{4}$.',
        'Szorzás előtt mindig válts **azonos mértékegységbe**!',
      ],
    },
    {
      title: 'Darabolás és kiegészítés',
      items: [
        '**Darabolás:** vágd részekre ($T = T_1 + T_2$).',
        '**Kiegészítés:** nagy befoglaló téglalap mínusz a kivágott sarok ($T = T_{\\text{nagy}} - T_{\\text{kivágott}}$).',
        '**Sarokkivágáskor** a kerület változatlan marad!',
      ],
    },
    {
      title: 'Képkeret és kerti ösvény',
      items: [
        'Ha egy $a \\times b$ téglalap körül körben $d$ széles szegély van, a külső méretek $(a + 2d) \\times (b + 2d)$.',
        'U-bemélyedésnél a kerülethez hozzáadódik a **két oldalfal** ($+2 \\cdot \\text{mélység}$).',
      ],
    },
  ],
};
