import type { PracticeQuizSet } from '../../../../types';
import {
  ExpressionTranslationCards,
  LikeTermsGrouping,
  ShapePerimeterModel,
  SubstitutionFlowBox,
} from '../figures';

/**
 * 4.2 Betűs kifejezések, helyettesítési érték, összevonás – gyakorló kvíz a 6. osztályosoknak ('6-osztaly').
 * Rövidített írásmód, szövegből betűs kifejezés felírása, helyettesítési érték (pozitív, egyszerű negatív/tizedes),
 * egynemű kifejezések összevonása, egyszerű kerületkifejezések.
 */

export const kifejezesekQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'kif6-e-1',
      question: `Hogyan írjuk fel a lehető legrövidebben a $3 \\cdot a + 1 \\cdot b - 0 \\cdot c$ kifejezést?`,
      options: [`$3a + 1b$`, `$3a + b$`, `$3ab$`, `$3a + b - c$`],
      correctAnswer: 1,
      explanation: `A szorzásjel elhagyható ($3 \\cdot a = 3a$), az $1$-es együtthatót nem írjuk ki ($1 \\cdot b = b$), a $0 \\cdot c = 0$ tag pedig eltűnik. Így a helyes alak **$3a + b$**.`,
      questionTypeBadge: 'Rövidített írásmód',
    },
    {
      id: 'kif6-e-2',
      question: `Melyik betűs kifejezés jelenti ezt: *„az $a$ számnál $6$-tal kisebb szám”*?`,
      options: [`$a - 6$`, `$6 - a$`, `$a + 6$`, `$\\frac{a}{6}$`],
      correctAnswer: 0,
      explanation: `Ha egy számnál $6$-tal kisebbet keresünk, akkor abból a számból vonunk ki $6$-ot: **$a - 6$**. (A $6 - a$ fordított sorrend lenne!)`,
      questionTypeBadge: 'Szövegfordítás',
    },
    {
      id: 'kif6-e-3',
      question: `Mennyi a $2x + 5$ kifejezés helyettesítési értéke, ha $x = 4$?`,
      options: [`$11$`, `$29$`, `$13$`, `$18$`],
      correctAnswer: 2,
      explanation: `A $2x$ jelentése $2 \\cdot x$. Behelyettesítve: $2 \\cdot 4 + 5 = 8 + 5 = 13$.`,
      questionTypeBadge: 'Helyettesítés',
    },
    {
      id: 'kif6-e-4',
      question: `Vond össze az egynemű tagokat: $4a + 3a$!`,
      options: [`$7a^2$`, `$7a$`, `$12a$`, `$7$`],
      correctAnswer: 1,
      explanation: `Az együtthatókat összeadjuk, a betűrész marad: $(4 + 3)a = 7a$.`,
      questionTypeBadge: 'Összevonás',
    },
    {
      id: 'kif6-e-5',
      question: `Melyik kifejezés illik az alsó kártya kérdőjele helyére: *„Az $x$ szám háromszorosa és még $2$”*?`,
      options: [`$3x + 2$`, `$3(x + 2)$`, `$x^3 + 2$`, `$\\frac{x}{3} + 2$`],
      correctAnswer: 0,
      explanation: `Először az $x$ háromszorosát vesszük ($3x$), majd hozzáadunk $2$-t: **$3x + 2$**.`,
      questionTypeBadge: 'Szövegfordítás',
      figure: (
        <ExpressionTranslationCards
          title="Melyik kifejezés kerül a ? helyére?"
          rows={[
            { phrase: 'Az a-nál 5-tel több', expr: 'a + 5', tone: 'purple' },
            { phrase: 'Az x háromszorosa és még 2', expr: '?', tone: 'amber' },
          ]}
        />
      ),
    },
    {
      id: 'kif6-e-6',
      question: `Melyik kifejezés egyenlő az $a + a + a$ összeggel minden $a$ számra?`,
      options: [`$a^3$`, `$a + 3$`, `$3a$`, `$3 + a^3$`],
      correctAnswer: 2,
      explanation: `Három egyforma tagot adunk össze: $1a + 1a + 1a = 3a$. (Az $a^3$ az $a \\cdot a \\cdot a$ szorzat lenne!)`,
      questionTypeBadge: 'Alapfogalom',
    },
    {
      id: 'kif6-e-7',
      question: `Mennyi a $3a + 2b$ kifejezés értéke, ha $a = 2$ és $b = 5$?`,
      options: [`$19$`, `$12$`, `$13$`, `$16$`],
      correctAnswer: 3,
      explanation: `$3 \\cdot 2 + 2 \\cdot 5 = 6 + 10 = 16$.`,
      questionTypeBadge: 'Helyettesítés',
    },
    {
      id: 'kif6-e-8',
      question: `Mennyi a $9x - x$ kifejezés összevont alakja?`,
      options: [`$9$`, `$8x$`, `$8$`, `$10x$`],
      correctAnswer: 1,
      explanation: `A $-x$ együtthatója $-1$, tehát $9x - 1x = (9 - 1)x = 8x$.`,
      questionTypeBadge: 'Összevonás',
    },
    {
      id: 'kif6-e-9',
      question: `Az alábbiak közül melyik kifejezés **nem** vonható össze tovább?`,
      options: [`$4x + x$`, `$7y - 3y$`, `$3a + 2b$`, `$5m + 2m - m$`],
      correctAnswer: 2,
      explanation: `A $3a$ és a $2b$ **különnemű** tagok (más betű szerepel bennük), ezért a $3a + 2b$ már nem vonható össze tovább. A többiek: $5x$, $4y$ és $6m$.`,
      questionTypeBadge: 'Egyneműek',
    },
    {
      id: 'kif6-e-10',
      question: `Három egymást követő egész szám közül a legkisebb az $n$. Hogyan írható fel a **legnagyobb** közülük?`,
      options: [`$n + 2$`, `$n + 3$`, `$3n$`, `$n + 1$`],
      correctAnswer: 0,
      explanation: `Három egymást követő egész szám: $n$, $n + 1$ és **$n + 2$**. Tehát a legnagyobb az $n + 2$.`,
      questionTypeBadge: 'Számsorozat',
    },
  ],
  medium: [
    {
      id: 'kif6-m-1',
      question: `Melyik betűs kifejezés jelenti ezt: *„az $x$ és a $4$ összegének a háromszorosa”*?`,
      options: [`$3x + 4$`, `$3(x + 4)$`, `$x + 12$`, `$\\frac{x + 4}{3}$`],
      correctAnswer: 1,
      explanation: `Először az összeget kell venni ($x + 4$), és utána szorozzuk meg az egészet $3$-mal, ezért kell a zárójel: **$3(x + 4)$**.`,
      questionTypeBadge: 'Zárójeles fordítás',
    },
    {
      id: 'kif6-m-2',
      question: `Az ábra alapján mennyi az $5a - 2b + 1$ kifejezés helyettesítési értéke, ha $a = 4$ és $b = 3$?`,
      options: [`$13$`, `$27$`, `$15$`, `$19$`],
      correctAnswer: 2,
      explanation: `$5 \\cdot 4 - 2 \\cdot 3 + 1 = 20 - 6 + 1 = 15$.`,
      questionTypeBadge: 'Helyettesítés',
      figure: (
        <SubstitutionFlowBox
          title="Számold ki az értéket!"
          inputLabel="a = 4, b = 3"
          templateLabel="5 · (   ) − 2 · (   ) + 1"
          substitutedLabel="5 · (4) − 2 · (3) + 1"
          breakdownLabel="20 − 6 + 1"
          resultLabel="?"
          warningNote=""
        />
      ),
    },
    {
      id: 'kif6-m-3',
      question: `Milyen összevont kifejezés kerül az ábra alján lévő kérdőjel helyére: $5a + 3b - 2a + 4b + 6$?`,
      options: [`$3a + 7b + 6$`, `$7a + 7b + 6$`, `$3a - b + 6$`, `$10ab + 6$`],
      correctAnswer: 0,
      explanation: `Az $a$-s tagok: $5a - 2a = 3a$. A $b$-s tagok: $3b + 4b = 7b$. A konstans: $+6$. Így az összevont alak **$3a + 7b + 6$**.`,
      questionTypeBadge: 'Összevonás',
      figure: (
        <LikeTermsGrouping
          title="Vond össze a csoportokat!"
          sourceExpr="5a + 3b − 2a + 4b + 6"
          groups={[
            { groupTitle: 'a-s tagok', terms: ['+5a', '−2a'], sumLabel: '?', tone: 'purple' },
            { groupTitle: 'b-s tagok', terms: ['+3b', '+4b'], sumLabel: '?', tone: 'indigo' },
            { groupTitle: 'Számok', terms: ['+6'], sumLabel: '+6', tone: 'emerald' },
          ]}
          resultExpr="?"
        />
      ),
    },
    {
      id: 'kif6-m-4',
      question: `Egy téglalap oldalai $a$ és $a + 5$ hosszúságúak. Mennyi a téglalap **kerülete** összevont alakban?`,
      options: [`$2a + 5$`, `$2a + 10$`, `$4a + 5$`, `$4a + 10$`],
      correctAnswer: 3,
      explanation: `Összeadjuk a négy oldalt: $K = a + (a + 5) + a + (a + 5) = 4a + 10$.`,
      questionTypeBadge: 'Kerület betűkkel',
      figure: <ShapePerimeterModel mode="rectangle" topLabel="a + 5" sideLabel="a" />,
    },
    {
      id: 'kif6-m-5',
      question: `Mennyi a $2x + 7$ kifejezés értéke, ha $x = -3$?`,
      options: [`$13$`, `$1$`, `$-1$`, `$2$`],
      correctAnswer: 1,
      explanation: `$2 \\cdot (-3) + 7 = -6 + 7 = 1$.`,
      questionTypeBadge: 'Negatív helyettesítés',
    },
    {
      id: 'kif6-m-6',
      question: `Mennyi a $\\frac{x + 10}{3}$ kifejezés helyettesítési értéke, ha $x = 5$?`,
      options: [`$5$`, `$15$`, `$8$`, `$3$`],
      correctAnswer: 0,
      explanation: `Előbb a számlálót számoljuk ki: $5 + 10 = 15$, majd osztjuk $3$-mal: $\\frac{15}{3} = 5$.`,
      questionTypeBadge: 'Törtes helyettesítés',
    },
    {
      id: 'kif6-m-7',
      question: `Annának $x$ Ft-ja van, Bélának pedig $200$ Ft-tal kevesebb, mint Anna pénzének a kétszerese. Hány forintjuk van **összesen**?`,
      options: [`$2x - 200$`, `$3x + 200$`, `$3x - 200$`, `$2x + 200$`],
      correctAnswer: 2,
      explanation: `Anna pénze $x$, Béláé $2x - 200$. Együtt: $x + (2x - 200) = 3x - 200$ Ft.`,
      questionTypeBadge: 'Szöveges feladat',
    },
    {
      id: 'kif6-m-8',
      question: `Vond össze az egynemű tagokat: $6x + 4y - 6x + y$!`,
      options: [`$4y$`, `$12x + 5y$`, `$5xy$`, `$5y$`],
      correctAnswer: 3,
      explanation: `Az $x$-es tagok kiesnek: $6x - 6x = 0$. A $y$-os tagok: $4y + 1y = 5y$.`,
      questionTypeBadge: 'Összevonás',
    },
    {
      id: 'kif6-m-9',
      question: `Egy négyzet oldalhossza $2a + 1$ cm. Mennyi a négyzet **kerülete**, ha $a = 3$?`,
      options: [`$14$ cm`, `$28$ cm`, `$25$ cm`, `$49$ cm`],
      correctAnswer: 1,
      explanation: `Ha $a = 3$, a négyzet oldala $2 \\cdot 3 + 1 = 7$ cm. A négyzet kerülete $4 \\cdot 7 = 28$ cm. (Betűsen is: $4(2a + 1) = 8a + 4 \\to 8 \\cdot 3 + 4 = 28$ cm.)`,
      questionTypeBadge: 'Geometria és helyettesítés',
    },
    {
      id: 'kif6-m-10',
      question: `Melyik kifejezés jelenti ezt: *„az $a$ számból kivonjuk a $b$ kétszeresét”*?`,
      options: [`$a - 2b$`, `$2b - a$`, `$2(a - b)$`, `$a - b^2$`],
      correctAnswer: 0,
      explanation: `Amiből kivonunk ($a$), az áll elöl; amit kivonunk ($b$ kétszerese, azaz $2b$), az áll hátul: **$a - 2b$**.`,
      questionTypeBadge: 'Szövegfordítás',
    },
  ],
  hard: [
    {
      id: 'kif6-h-1',
      question: `Mennyi a $8a + 5b - 3a - 5b - 5a + 19$ kifejezés értéke, ha $a = 247$ és $b = 89$?`,
      options: [`$336$`, `$266$`, `$19$`, `$0$`],
      correctAnswer: 2,
      explanation: `Először vonjunk össze! $8a - 3a - 5a = 0$, és $5b - 5b = 0$. Mindkét betű kiesik, csak a $+19$ marad! Így a kifejezés értéke $a$-tól és $b$-től függetlenül **$19$**.`,
      questionTypeBadge: 'Egyszerűsítés előbb',
    },
    {
      id: 'kif6-h-2',
      question: `Három egymást követő **páros** szám közül a legkisebb a $p$. Mennyi a három szám összege összevont alakban?`,
      options: [`$3p + 6$`, `$3p + 3$`, `$3p + 4$`, `$p + 6$`],
      correctAnswer: 0,
      explanation: `A három egymást követő páros szám: $p$, $p + 2$ és $p + 4$. Összegük: $p + (p + 2) + (p + 4) = 3p + 6$.`,
      questionTypeBadge: 'Számsorozat',
    },
    {
      id: 'kif6-h-3',
      question: `Mennyi az $x^2 + 3x$ kifejezés értéke, ha $x = -2$?`,
      options: [`$-10$`, `$10$`, `$2$`, `$-2$`],
      correctAnswer: 3,
      explanation: `Zárójellel helyettesítünk: $(-2)^2 + 3 \\cdot (-2) = 4 + (-6) = -2$.`,
      questionTypeBadge: 'Hatvány és negatív szám',
    },
    {
      id: 'kif6-h-4',
      question: `Milyen szám kerülhet a $\\square$ helyére, hogy az egyenlőség minden $a$-ra igaz legyen: $5a + \\square \\cdot a - 2a = 9a$?`,
      options: [`$4$`, `$6$`, `$2$`, `$12$`],
      correctAnswer: 1,
      explanation: `Az $a$-k együtthatóinak összege: $5 + \\square - 2 = 9$, vagyis $3 + \\square = 9$, innen $\\square = 6$.`,
      questionTypeBadge: 'Hiányzó együttható',
    },
    {
      id: 'kif6-h-5',
      question: `Egy háromszög oldalai $a$, $a + 3$ és $2a - 1$ centiméteresek. Mennyi a háromszög kerülete, ha $a = 5$?`,
      options: [`$19$ cm`, `$20$ cm`, `$22$ cm`, `$24$ cm`],
      correctAnswer: 2,
      explanation: `Összevonva a kerület: $a + (a + 3) + (2a - 1) = 4a + 2$. Ha $a = 5$, akkor $4 \\cdot 5 + 2 = 22$ cm. (Az oldalak $5$, $8$ és $9$ cm; $5 + 8 + 9 = 22$ cm.)`,
      questionTypeBadge: 'Geometria',
    },
    {
      id: 'kif6-h-6',
      question: `Kata most $k$ éves, édesanyja pedig $4$ évvel idősebb Kata életkorának a háromszorosánál. Mennyi lesz a **kettőjük életkorának összege $5$ év múlva** (összevont alakban)?`,
      options: [`$4k + 9$`, `$4k + 14$`, `$4k + 19$`, `$3k + 14$`],
      correctAnswer: 1,
      explanation: `Most Kata $k$, édesanyja $3k + 4$ éves. $5$ év múlva **mindketten** $5$-tel idősebbek lesznek: $(k + 5) + (3k + 4 + 5) = 4k + 14$.`,
      questionTypeBadge: 'Életkor betűkkel',
    },
    {
      id: 'kif6-h-7',
      question: `Melyik kifejezés ad **minden** $x$ számra pontosan ugyanannyi értéket, mint a $3x + 6$?`,
      options: [`$5x + 8 - 2x - 2$`, `$3x + 3 + 3x$`, `$6x + 3$`, `$4x + 6 - x + 1$`],
      correctAnswer: 0,
      explanation: `Összevonva az első opciót: $(5x - 2x) + (8 - 2) = 3x + 6$. A többi összevont alakja: $6x + 3$, $6x + 3$, illetve $3x + 7$.`,
      questionTypeBadge: 'Egyenértékű alakok',
    },
    {
      id: 'kif6-h-8',
      question: `Mennyi a $4x - 1{,}5$ kifejezés helyettesítési értéke, ha $x = 2{,}5$?`,
      options: [`$7{,}5$`, `$9{,}5$`, `$11{,}5$`, `$8{,}5$`],
      correctAnswer: 3,
      explanation: `$4 \\cdot 2{,}5 - 1{,}5 = 10 - 1{,}5 = 8{,}5$.`,
      questionTypeBadge: 'Tizedes törtes helyettesítés',
    },
    {
      id: 'kif6-h-9',
      question: `Egy téglalap kerülete $6a + 8$ cm, az egyik oldala pedig $a + 3$ cm. Mennyi a téglalap **másik oldala**?`,
      options: [`$5a + 5$ cm`, `$3a + 4$ cm`, `$2a + 1$ cm`, `$4a + 2$ cm`],
      correctAnswer: 2,
      explanation: `A félkerület a két különböző oldal összege: $(6a + 8) : 2 = 3a + 4$. Ebből kivonjuk az ismert oldalt: $(3a + 4) - (a + 3) = 2a + 1$ cm.`,
      questionTypeBadge: 'Visszafelé következtetés',
    },
    {
      id: 'kif6-h-10',
      question: `Melyik állítás **igaz** minden szám esetén?`,
      options: [
        `Ha $x = 0$, akkor $5x + 3$ értéke $8$.`,
        `Bármely $x$ számra $0 \\cdot x = 0$.`,
        `Minden $a$ és $b$ számra $3a + 2b = 5ab$.`,
        `Minden $x$ számra $x + x = x^2$.`,
      ],
      correctAnswer: 1,
      explanation: `Bármely számot $0$-val szorozva $0$-t kapunk, így $0 \\cdot x = 0$ mindig igaz. Az elsőben $5 \\cdot 0 + 3 = 3$; a $3a + 2b$ különnemű; az $x + x = 2x$.`,
      questionTypeBadge: 'Igaz-hamis',
    },
  ],
  cheatSheets: [
    {
      title: 'Rövidített írásmód az algebrában',
      items: [
        '3 · a = 3a (a szám áll elöl, a szorzásjel elmarad).',
        '1 · x = x, −1 · x = −x, 0 · x = 0.',
        'x + x = 2x (összeadás), míg x · x = x² (szorzás).',
        'a : 2 helyett gyakran a / 2 törtalakot használjuk.',
      ],
    },
    {
      title: 'Szövegből betűs kifejezés',
      items: [
        'a-nál 5-tel több → a + 5; a-nál 5-tel kevesebb → a − 5.',
        'b-ből kivonunk a-t → b − a (a sorrend számít!).',
        'x kétszerese és még 3 → 2x + 3; x és 3 összegének kétszerese → 2(x + 3).',
        'Egymást követő egészek: n, n + 1, n + 2; párosak/páratlanok: n, n + 2, n + 4.',
      ],
    },
    {
      title: 'Helyettesítési érték',
      items: [
        'Írd ki a rejtett szorzásjeleket (pl. 3a = 3 · a).',
        'Negatív számnál mindig tegyél zárójelet (pl. 2 · (−3) = −6).',
        'Műveleti sorrend: zárójel → hatványozás → szorzás/osztás → összeadás/kivonás.',
      ],
    },
    {
      title: 'Egynemű kifejezések összevonása',
      items: [
        'Csak az azonos betűs tagok vonhatók össze (pl. 4a − a = 3a).',
        'A betű nélküli számok külön csoportot alkotnak.',
        'Különböző betűk (3a + 2b) NEM vonhatók össze!',
        'Tipp: helyettesítés előtt mindig vond össze a kifejezést!',
      ],
    },
  ],
};
