import type { PracticeQuizSet } from '../../../../types';
import {
  LikeTermsGrouping,
  ShapePerimeterModel,
  SubstitutionFlowBox,
} from '../figures';

/**
 * 4.2 Betűs kifejezések, helyettesítési érték, összevonás – gyakorló kvíz a 8. osztályosoknak ('9-osztaly').
 * Többváltozós és magasabb fokú kifejezések, negatív számok és törtek hatványozása behelyettesítéskor,
 * egynemű vs. különnemű tagok (3x vs. 3x², 2xy vs. 5yx), helyiértékes és geometriai kifejezések.
 */

export const kifejezesekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'kif8-e-1',
      question: `Az alábbiak közül melyik kifejezés **egynemű** a $4x^2$ taggal?`,
      options: [`$4x$`, `$4x^3$`, `$-7x^2$`, `$4y^2$`],
      correctAnswer: 2,
      explanation: `Két tag akkor egynemű, ha betűrészük minden betűjében és annak kitevőjében is megegyezik. A **$-7x^2$** betűrésze pontosan $x^2$, így egynemű a $4x^2$-tel.`,
      questionTypeBadge: 'Egynemű tagok',
    },
    {
      id: 'kif8-e-2',
      question: `Mennyi az $x^2 + 2x$ kifejezés helyettesítési értéke, ha $x = -3$?`,
      options: [`$-15$`, `$3$`, `$-3$`, `$15$`],
      correctAnswer: 1,
      explanation: `Zárójellel helyettesítünk: $(-3)^2 + 2 \\cdot (-3) = 9 - 6 = 3$.`,
      questionTypeBadge: 'Helyettesítés',
    },
    {
      id: 'kif8-e-3',
      question: `Melyik betűs kifejezés jelenti ezt: *„az $a$ és a $b$ számok négyzetének összege”*?`,
      options: [`$a^2 + b^2$`, `$(a + b)^2$`, `$2a + 2b$`, `$a^2 \\cdot b^2$`],
      correctAnswer: 0,
      explanation: `Először mindkét szám négyzetét vesszük ($a^2$ és $b^2$), majd ezeket összeadjuk: **$a^2 + b^2$**. (A $(a+b)^2$ az összeg négyzete lenne!)`,
      questionTypeBadge: 'Szövegfordítás',
    },
    {
      id: 'kif8-e-4',
      question: `Vond össze az egynemű tagokat: $5x^2 + 3x - 2x^2 - 7x$!`,
      options: [`$-x^2$`, `$3x^2 + 10x$`, `$7x^2 - 4x$`, `$3x^2 - 4x$`],
      correctAnswer: 3,
      explanation: `Az $x^2$-es tagok: $5x^2 - 2x^2 = 3x^2$. Az $x$-es tagok: $3x - 7x = -4x$. Ezek különneműek, tehát a végeredmény **$3x^2 - 4x$**.`,
      questionTypeBadge: 'Összevonás',
    },
    {
      id: 'kif8-e-5',
      question: `Mennyi az $x$ elsőfokú tag **együtthatója** a $4x^2 - x + 7$ kifejezésben?`,
      options: [`$1$`, `$-1$`, `$4$`, `$0$`],
      correctAnswer: 1,
      explanation: `A $-x$ tag valójában $-1 \\cdot x$-et jelent, tehát az együtthatója **$-1$**.`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'kif8-e-6',
      question: `Az ábra lépéseit követve mennyi a $3x^2 - 4x + 1$ kifejezés értéke $x = -2$ esetén?`,
      options: [`$21$`, `$-3$`, `$5$`, `$17$`],
      correctAnswer: 0,
      explanation: `$3 \\cdot (-2)^2 - 4 \\cdot (-2) + 1 = 3 \\cdot 4 + 8 + 1 = 12 + 8 + 1 = 21$.`,
      questionTypeBadge: 'Negatív helyettesítés',
      figure: (
        <SubstitutionFlowBox
          title="Számold ki az értéket!"
          inputLabel="x = −2"
          templateLabel="3 · (   )² − 4 · (   ) + 1"
          substitutedLabel="3 · (−2)² − 4 · (−2) + 1"
          breakdownLabel="3 · 4 + 8 + 1"
          resultLabel="?"
          warningNote="Ne feledd: (−2)² = +4!"
        />
      ),
    },
    {
      id: 'kif8-e-7',
      question: `Vond össze az egynemű tagokat: $3xy - 7yx + 2x$!`,
      options: [`$-4xy + 2x^2$`, `$10xy + 2x$`, `$-4xy + 2x$`, `$-2x^2y$`],
      correctAnswer: 2,
      explanation: `Mivel a szorzás felcserélhető, $7yx = 7xy$, tehát $3xy$ és $-7yx$ egyneműek: $3xy - 7xy = -4xy$. A $+2x$ különnemű, így marad: **$-4xy + 2x$**.`,
      questionTypeBadge: 'Összevonás',
    },
    {
      id: 'kif8-e-8',
      question: `Egy kétjegyű szám tízesek helyén az $a$, egyesek helyén a $b$ számjegy áll. Melyik kifejezés adja meg a szám értékét?`,
      options: [`$ab$`, `$10a + b$`, `$a + b$`, `$10b + a$`],
      correctAnswer: 1,
      explanation: `A tízesek helyén álló $a$ értéke $10a$, az egyeseké $b$, tehát a kétjegyű szám értéke **$10a + b$**.`,
      questionTypeBadge: 'Helyiérték',
    },
    {
      id: 'kif8-e-9',
      question: `Mennyi a $6a - 4b$ kifejezés értéke, ha $a = \\frac{1}{2}$ és $b = -\\frac{3}{4}$?`,
      options: [`$0$`, `$-6$`, `$3$`, `$6$`],
      correctAnswer: 3,
      explanation: `$6 \\cdot \\frac{1}{2} - 4 \\cdot \\left(-\\frac{3}{4}\\right) = 3 - (-3) = 3 + 3 = 6$.`,
      questionTypeBadge: 'Törtes helyettesítés',
    },
    {
      id: 'kif8-e-10',
      question: `Melyik kifejezés jelenti ezt: *„az $x$ háromszorosának és az $y$ felének a különbsége”*?`,
      options: [`$3x - \\frac{y}{2}$`, `$\\frac{3x - y}{2}$`, `$3\\left(x - \\frac{y}{2}\\right)$`, `$\\frac{x}{3} - 2y$`],
      correctAnswer: 0,
      explanation: `Az $x$ háromszorosa $3x$, az $y$ fele $\\frac{y}{2}$, a különbségük pedig **$3x - \\frac{y}{2}$**.`,
      questionTypeBadge: 'Szövegfordítás',
    },
  ],
  medium: [
    {
      id: 'kif8-m-1',
      question: `Mennyi a $-x^2 + 5x - 3$ kifejezés helyettesítési értéke, ha $x = -2$?`,
      options: [`$-9$`, `$1$`, `$-17$`, `$11$`],
      correctAnswer: 2,
      explanation: `Nagyon figyelj a $-x^2$ tagra! Ha $x = -2$, akkor $-x^2 = -(-2)^2 = -4$. Ezután $5 \\cdot (-2) = -10$, végül $-4 - 10 - 3 = -17$.`,
      questionTypeBadge: 'Előjelcsapda',
    },
    {
      id: 'kif8-m-2',
      question: `Vond össze a $4x^2 - 3xy + 5y^2 - x^2 + 6yx - 7y^2$ kifejezést!`,
      options: [
        `$3x^2 - 9xy - 2y^2$`,
        `$3x^2 + 3xy - 2y^2$`,
        `$5x^2 + 3xy + 12y^2$`,
        `$4x^2 + 3xy - 2y^2$`,
      ],
      correctAnswer: 1,
      explanation: `Csoportosítva: $4x^2 - x^2 = 3x^2$; $-3xy + 6xy = +3xy$; $5y^2 - 7y^2 = -2y^2$. Így **$3x^2 + 3xy - 2y^2$**.`,
      questionTypeBadge: 'Többváltozós összevonás',
      figure: (
        <LikeTermsGrouping
          title="Vond össze az egynemű csempéket!"
          sourceExpr="4x² − 3xy + 5y² − x² + 6yx − 7y²"
          groups={[
            { groupTitle: 'x²-esek', terms: ['+4x²', '−x²'], sumLabel: '?', tone: 'purple' },
            { groupTitle: 'xy / yx-esek', terms: ['−3xy', '+6yx'], sumLabel: '?', tone: 'indigo' },
            { groupTitle: 'y²-esek', terms: ['+5y²', '−7y²'], sumLabel: '?', tone: 'emerald' },
          ]}
          resultExpr="?"
        />
      ),
    },
    {
      id: 'kif8-m-3',
      question: `Mennyi a $\\frac{2a + 3b}{a - b}$ tört értéke, ha $a = 5$ és $b = -1$?`,
      options: [`$\\frac{7}{6}$`, `$\\frac{7}{4}$`, `$\\frac{13}{4}$`, `$\\frac{13}{6}$`],
      correctAnswer: 0,
      explanation: `Számláló: $2 \\cdot 5 + 3 \\cdot (-1) = 10 - 3 = 7$. Nevező: $5 - (-1) = 5 + 1 = 6$. A tört értéke **$\\frac{7}{6}$**.`,
      questionTypeBadge: 'Törtes helyettesítés',
    },
    {
      id: 'kif8-m-4',
      question: `Egy téglalap két szomszédos oldala $3x - 2$ és $x + 5$ hosszúságú. Mennyi a téglalap **kerülete** összevont alakban?`,
      options: [`$4x + 3$`, `$4x + 6$`, `$8x + 3$`, `$8x + 6$`],
      correctAnswer: 3,
      explanation: `A félkerület $(3x - 2) + (x + 5) = 4x + 3$. Ennek a kétszerese a kerület: **$8x + 6$**.`,
      questionTypeBadge: 'Kerület betűkkel',
      figure: <ShapePerimeterModel mode="rectangle" topLabel="3x − 2" sideLabel="x + 5" />,
    },
    {
      id: 'kif8-m-5',
      question: `Mennyi az $5a^2b - 3ab^2 + 2ba^2 - 7a^2b + 4ab^2$ kifejezés helyettesítési értéke $a = 2$, $b = -3$ esetén?`,
      options: [`$-18$`, `$18$`, `$-12$`, `$36$`],
      correctAnswer: 1,
      explanation: `Előbb vonjuk össze! Az $a^2b$-s tagok ($2ba^2 = 2a^2b$): $5 + 2 - 7 = 0$, így az $a^2b$ teljesen kiesik! Az $ab^2$-es tagok: $-3ab^2 + 4ab^2 = ab^2$. Behelyettesítve: $2 \\cdot (-3)^2 = 2 \\cdot 9 = 18$.`,
      questionTypeBadge: 'Egyszerűsítés előbb',
    },
    {
      id: 'kif8-m-6',
      question: `Ha $k$ tetszőleges egész szám, az alábbi kifejezések közül melyik ad **mindig páratlan** számot?`,
      options: [`$2k + 2$`, `$k + 3$`, `$2k + 3$`, `$4k$`],
      correctAnswer: 2,
      explanation: `A $2k$ minden egész $k$-ra páros, ehhez $3$-at (páratlan számot) adva az eredmény **$2k + 3$** mindig páratlan lesz.`,
      questionTypeBadge: 'Paritás betűkkel',
    },
    {
      id: 'kif8-m-7',
      question: `Mennyi az $x^3 - x^2$ kifejezés értéke, ha $x = -2$?`,
      options: [`$-12$`, `$-4$`, `$4$`, `$-2$`],
      correctAnswer: 0,
      explanation: `$(-2)^3 - (-2)^2 = (-8) - 4 = -12$.`,
      questionTypeBadge: 'Hatványok',
    },
    {
      id: 'kif8-m-8',
      question: `Egy kétjegyű szám tízes számjegye $a$, egyes számjegye $b$. Mennyi a szám és a számjegyek felcserélésével kapott szám **különbsége**: $(10a + b) - (10b + a)$?`,
      options: [`$11a - 11b$`, `$9a + 9b$`, `$10a - 10b$`, `$9a - 9b$`],
      correctAnswer: 3,
      explanation: `$(10a + b) - (10b + a) = 10a + b - 10b - a = 9a - 9b$.`,
      questionTypeBadge: 'Helyiérték',
    },
    {
      id: 'kif8-m-9',
      question: `Mennyi az $\\frac{a}{2} + \\frac{b}{3}$ kifejezés értéke, ha $a = -\\frac{3}{2}$ és $b = \\frac{3}{4}$?`,
      options: [`$-1$`, `$-\\frac{1}{2}$`, `$\\frac{1}{2}$`, `$-\\frac{3}{4}$`],
      correctAnswer: 1,
      explanation: `$\\frac{a}{2} = \\left(-\\frac{3}{2}\\right) : 2 = -\\frac{3}{4}$, és $\\frac{b}{3} = \\frac{3}{4} : 3 = \\frac{1}{4}$. Összegük: $-\\frac{3}{4} + \\frac{1}{4} = -\\frac{2}{4} = -\\frac{1}{2}$.`,
      questionTypeBadge: 'Törtes helyettesítés',
    },
    {
      id: 'kif8-m-10',
      question: `Melyik kifejezéspár tagjai **nem** egyneműek?`,
      options: [
        `$4ab$ és $-9ba$`,
        `$x^2y$ és $5yx^2$`,
        `$3x^2y$ és $3xy^2$`,
        `$-2$ és $17$`,
      ],
      correctAnswer: 2,
      explanation: `A $3x^2y$-ban az $x$ van másodikon és az $y$ az elsőn, míg a $3xy^2$-ben fordítva! Ezért ezek **különneműek**.`,
      questionTypeBadge: 'Egynemű vs. különnemű',
    },
  ],
  hard: [
    {
      id: 'kif8-h-1',
      question: `Az ábrán látható L-alakú síkidom minden szöge derékszög. Az oldalak: $2x + 1$, $x + 3$, $x$ és $x + 1$. Mennyi a síkidom **kerülete** összevont alakban?`,
      options: [`$7x + 6$`, `$8x + 8$`, `$6x + 8$`, `$8x + 6$`],
      correctAnswer: 1,
      explanation: `A befoglaló téglalap szélessége $(2x + 1) + x = 3x + 1$, magassága $x + 3$. Az L-alakzat kerülete megegyezik a befoglaló téglalap kerületével: $2 \\cdot ((3x + 1) + (x + 3)) = 2 \\cdot (4x + 4) = 8x + 8$.`,
      questionTypeBadge: 'Összetett alakzat',
      figure: (
        <ShapePerimeterModel
          mode="l-shape"
          topLabel="2x + 1"
          sideLabel="x + 3"
          notchTopLabel="x"
          notchSideLabel="x + 1"
        />
      ),
    },
    {
      id: 'kif8-h-2',
      question: `Milyen $a$ és $b$ számok esetén lesz az $ax^2 + 4x - 3x^2 - bx + 7$ kifejezés értéke **minden $x$-re pontosan $7$**? Mennyi ekkor $a + b$?`,
      options: [`$1$`, `$-1$`, `$7$`, `$11$`],
      correctAnswer: 2,
      explanation: `Vonjuk össze az egyneműeket: $(a - 3)x^2 + (4 - b)x + 7$. Ahhoz, hogy ez minden $x$-re $7$ legyen, az $x^2$-es és az $x$-es tag együtthatójának $0$-nak kell lennie: $a - 3 = 0 \\implies a = 3$, és $4 - b = 0 \\implies b = 4$. Tehát $a + b = 3 + 4 = 7$.`,
      questionTypeBadge: 'Paraméteres kifejezés',
    },
    {
      id: 'kif8-h-3',
      question: `Mennyi a $\\frac{4a^2 - 2b}{a + b}$ kifejezés helyettesítési értéke, ha $a = -\\frac{1}{2}$ és $b = 3$?`,
      options: [`$-2$`, `$2$`, `$-\\frac{5}{2}$`, `$-1$`],
      correctAnswer: 0,
      explanation: `Számláló: $4 \\cdot \\left(-\\frac{1}{2}\\right)^2 - 2 \\cdot 3 = 4 \\cdot \\frac{1}{4} - 6 = 1 - 6 = -5$. Nevező: $-\\frac{1}{2} + 3 = \\frac{5}{2}$. Hányadosuk: $\\frac{-5}{\\frac{5}{2}} = -5 \\cdot \\frac{2}{5} = -2$.`,
      questionTypeBadge: 'Törtes helyettesítés',
    },
    {
      id: 'kif8-h-4',
      question: `Tudjuk, hogy $2x - 3y = 5$. Mennyi ekkor a $6x - 9y + 4$ kifejezés értéke?`,
      options: [`$14$`, `$9$`, `$15$`, `$19$`],
      correctAnswer: 3,
      explanation: `Vegyük észre, hogy a $6x - 9y$ pontosan a háromszorosa a $2x - 3y$-nak: $6x - 9y = 3 \\cdot (2x - 3y) = 3 \\cdot 5 = 15$. Így $6x - 9y + 4 = 15 + 4 = 19$.`,
      questionTypeBadge: 'Blokkos helyettesítés',
    },
    {
      id: 'kif8-h-5',
      question: `Ha $x - 2y = 7$, mennyi a $10 - 3x + 6y$ kifejezés értéke?`,
      options: [`$31$`, `$-11$`, `$-21$`, `$11$`],
      correctAnswer: 1,
      explanation: `A $-3x + 6y$ éppen a $-3$-szorosa az $x - 2y$-nak, vagyis $-3 \\cdot (x - 2y) = -3 \\cdot 7 = -21$. Ezért $10 - 3x + 6y = 10 - 21 = -11$.`,
      questionTypeBadge: 'Blokkos helyettesítés',
    },
    {
      id: 'kif8-h-6',
      question: `Egy összetett padló két téglalapból áll: az egyik oldalai $3$ m és $(2x + 1)$ m, a másiké $2$ m és $(x + 4)$ m. Mennyi a két téglalap **együttes területe** összevont alakban?`,
      options: [`$8x + 5\\text{ m}^2$`, `$6x + 11\\text{ m}^2$`, `$8x + 11\\text{ m}^2$`, `$5x + 5\\text{ m}^2$`],
      correctAnswer: 2,
      explanation: `Az első téglalap területe $3(2x + 1) = 6x + 3$, a másodiké $2(x + 4) = 2x + 8$. Összevonva: $(6x + 2x) + (3 + 8) = 8x + 11\\text{ m}^2$.`,
      questionTypeBadge: 'Terület betűkkel',
    },
    {
      id: 'kif8-h-7',
      question: `Adott a $3x^2 + 4xy - 5x + 6$ kifejezés. Ha $x = -2$, milyen $y$ értékre lesz a kifejezés értéke pontosan **$0$**?`,
      options: [`$y = 2$`, `$y = -3{,}5$`, `$y = 1{,}5$`, `$y = 3{,}5$`],
      correctAnswer: 3,
      explanation: `Helyettesítsük be az $x = -2$-t: $3 \\cdot (-2)^2 + 4 \\cdot (-2)y - 5 \\cdot (-2) + 6 = 12 - 8y + 10 + 6 = 28 - 8y$. Ennek kell $0$-nak lennie: $28 = 8y \\implies y = \\frac{28}{8} = 3{,}5$.`,
      questionTypeBadge: 'Ismeretlen keresése',
    },
    {
      id: 'kif8-h-8',
      question: `Négy egymást követő egész szám ($n, n+1, n+2, n+3$) összegére ($4n + 6$) melyik állítás igaz **minden** egész $n$ esetén?`,
      options: [
        `Mindig $2$ maradékot ad $4$-gyel osztva.`,
        `Mindig osztható $4$-gyel.`,
        `Mindig páratlan szám.`,
        `Mindig osztható $3$-mal.`,
      ],
      correctAnswer: 0,
      explanation: `A $4n + 6 = 4n + 4 + 2 = 4(n + 1) + 2$, tehát $4$-gyel osztva **mindig $2$ a maradéka** (páros, de nem osztható $4$-gyel).`,
      questionTypeBadge: 'Oszthatóság betűkkel',
    },
    {
      id: 'kif8-h-9',
      question: `Egy háromjegyű szám számjegyei $a, b, c$ ($a > c$). Ha megfordítjuk a számjegyek sorrendjét, majd kivonjuk a kisebbet a nagyobból: $(100a + 10b + c) - (100c + 10b + a)$. Melyik számmal osztható **biztosan** mindig a különbség?`,
      options: [`$10$-zel`, `$99$-cel`, `$5$-tel`, `$100$-zal`],
      correctAnswer: 1,
      explanation: `Összevonva a különbséget: $100a - a + 10b - 10b + c - 100c = 99a - 99c = 99(a - c)$. Tehát a különbség mindig osztható **$99$**-cel!`,
      questionTypeBadge: 'Helyiérték',
    },
    {
      id: 'kif8-h-10',
      question: `Mennyi a $(-x)^3 - (-x)^2 + x$ kifejezés helyettesítési értéke, ha $x = -2$?`,
      options: [`$-14$`, `$-6$`, `$2$`, `$10$`],
      correctAnswer: 2,
      explanation: `Ha $x = -2$, akkor $-x = -(-2) = +2$. Beírva: $2^3 - 2^2 + (-2) = 8 - 4 - 2 = 2$.`,
      questionTypeBadge: 'Előjelcsapda',
    },
  ],
  cheatSheets: [
    {
      title: 'Helyettesítés negatív számokkal és hatványokkal',
      items: [
        'Készíts üres zárójeleket minden betű helyére, és abba írd a negatív számot!',
        'Különbség: ha x = −2, akkor x² = (−2)² = +4, de −x² = −(−2)² = −4!',
        'Kivonás és negatív előjel: −4 · (−2) = +8.',
        'Törtes kifejezésben előbb a számlálót és a nevezőt külön számold ki.',
      ],
    },
    {
      title: 'Egynemű vs. különnemű kifejezések',
      items: [
        'Csak az azonos betűrészes tagok egyneműek (változók és kitevők is egyezzenek!).',
        '3x és 3x² KÜLÖNNEMŰ (eltér a kitevő); 3x²y és 3xy² is KÜLÖNNEMŰ.',
        '2xy és −5yx EGYNEMŰEK, mert xy = yx (a szorzás felcserélhető).',
        'Összevonáskor az együtthatókat adjuk össze, a betűrész változatlan.',
      ],
    },
    {
      title: 'Szöveges és helyiértékes kifejezések',
      items: [
        'Páros szám: 2k; páratlan szám: 2k + 1 (k egész).',
        'Kétjegyű szám: 10a + b; fordítottja: 10b + a (összegük 11-gyel, különbségük 9-cel osztható).',
        'Háromjegyű szám és fordítottja különbsége: 99(a − c), mindig osztható 99-cel.',
      ],
    },
    {
      title: 'Geometriai kifejezések és ellenőrzés',
      items: [
        'L-alakú síkidom kerülete megegyezik a befoglaló téglalap kerületével.',
        'Összevonás ellenőrzése: helyettesíts be x = 2, y = 3 számokat az eredeti és a végső alakba is!',
        'Helyettesítés előtt mindig vond össze az egynemű tagokat — sok tag kieshet!',
      ],
    },
  ],
};
