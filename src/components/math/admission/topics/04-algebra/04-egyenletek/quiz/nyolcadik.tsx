import type { PracticeQuizSet } from '../../../../types';
import { BalanceScaleEquation, EquationStepsFlow, FractionLcmCancelDiagram } from '../figures';

/**
 * 4.4 Elsőfokú egyenletek – gyakorló kvíz a 8. osztályosoknak (9. évfolyamos felvételi, '9-osztaly').
 * Mérlegelv, zárójeles és törtes egyenletek, mínusz előjel a törtvonal előtt, azonosság és ellentmondás, paraméteres kérdések.
 */
export const egyenletekQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'egy8-e-1',
      question: `Oldd meg az egyenletet: $5x - 7 = 2x + 11$!`,
      options: ['$x = 4$', '$x = 6$', '$x = 9$', '$x = -6$'],
      correctAnswer: 1,
      explanation: `Kivonunk $2x$-et ($3x - 7 = 11$), hozzáadunk $7$-et ($3x = 18$), majd osztunk $3$-mal: $x = \\mathbf{6}$. Ellenőrzés: $30 - 7 = 23$ és $12 + 11 = 23$. ✓`,
      questionTypeBadge: 'Mérlegelv',
    },
    {
      id: 'egy8-e-2',
      question: `Mennyi a $3(x - 4) = 2x + 1$ egyenlet gyöke?`,
      options: ['$x = 5$', '$x = 11$', '$x = 13$', '$x = -11$'],
      correctAnswer: 2,
      explanation: `Zárójelfelbontás után: $3x - 12 = 2x + 1$. Kivonunk $2x$-et ($x - 12 = 1$), hozzáadunk $12$-t: $x = \\mathbf{13}$.`,
      questionTypeBadge: 'Zárójeles egyenlet',
    },
    {
      id: 'egy8-e-3',
      question: `Oldd meg a valós számok halmazán: $4 - 2(x + 3) = 8$!`,
      options: ['$x = -5$', '$x = 5$', '$x = -3$', '$x = 1$'],
      correctAnswer: 0,
      explanation: `Bontsuk fel a zárójelet ($-2$-vel szorozva): $4 - 2x - 6 = 8 \\implies -2x - 2 = 8 \\implies -2x = 10 \\implies x = \\mathbf{-5}$.`,
      questionTypeBadge: 'Negatív szorzó',
    },
    {
      id: 'egy8-e-4',
      question: `Mennyi az $\\frac{x + 1}{3} = 4$ egyenlet megoldása?`,
      options: ['$x = 3$', '$x = 11$', '$x = 12$', '$x = 13$'],
      correctAnswer: 1,
      explanation: `Szorozzunk mindkét oldalt $3$-mal: $x + 1 = 12$, majd vonjunk ki $1$-et: $x = \\mathbf{11}$.`,
      questionTypeBadge: 'Törtes egyenlet',
    },
    {
      id: 'egy8-e-5',
      question: `Mit mondhatunk a $2x + 5 = 2x + 5$ egyenlet megoldásairól a valós számok halmazán?`,
      options: [
        'Nincs megoldás',
        'Csak az $x = 0$ megoldás',
        'Csak az $x = 5$ megoldás',
        'Végtelen sok megoldás (minden valós szám)',
      ],
      correctAnswer: 3,
      explanation: `Kivonva $2x$-et és $5$-öt a $0 = 0$ igaz állítást kapjuk (**azonosság**), amely bármely valós $x$ értékre teljesül.`,
      questionTypeBadge: 'Azonosság',
    },
    {
      id: 'egy8-e-6',
      question: `Hány megoldása van a $3x - 4 = 3x + 2$ egyenletnek?`,
      options: [
        'Nincs megoldás ($\\emptyset$)',
        'Egy megoldása van ($x = 0$)',
        'Egy megoldása van ($x = 6$)',
        'Végtelen sok megoldása van ($\\mathbb{R}$)',
      ],
      correctAnswer: 0,
      explanation: `Vonjunk ki $3x$-et mindkét oldalból: $-4 = 2$. Ez **ellentmondás** (hamis állítás), ezért az egyenletnek **nincs megoldása**.`,
      questionTypeBadge: 'Ellentmondás',
    },
    {
      id: 'egy8-e-7',
      question: `Kövesd az ábra lépéseit! Mi a $3(x + 2) - x = 14$ egyenlet megoldása?`,
      options: ['2', '4', '6', '8'],
      correctAnswer: 1,
      explanation: `A zárójel felbontása és az összevonás után $2x + 6 = 14$, innen $2x = 8$, tehát $x = \\mathbf{4}$.`,
      questionTypeBadge: 'Mérlegelv lépései',
      figure: (
        <EquationStepsFlow
          steps={[
            { equation: '3(x + 2) − x = 14', op: 'zárójel' },
            { equation: '2x + 6 = 14', op: '− 6' },
            { equation: '2x = 8', op: ': 2' },
            { equation: 'x = ?', note: 'Mi a gyök?', highlight: 'result' },
          ]}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'egy8-e-8',
      question: `Oldd meg az egyenletet: $\\frac{x}{2} + \\frac{x}{3} = 5$!`,
      options: ['$x = 1$', '$x = 5$', '$x = 6$', '$x = 10$'],
      correctAnswer: 2,
      explanation: `Szorozzunk az $\\text{LKKT}(2; 3) = 6$-tal ($/ \\cdot 6$): $3x + 2x = 30 \\implies 5x = 30 \\implies x = \\mathbf{6}$.`,
      questionTypeBadge: 'Törtes egyenlet',
    },
    {
      id: 'egy8-e-9',
      question: `Melyik szám gyöke a $2(x - 3) + 1 = 4x + 7$ egyenletnek?`,
      options: ['$x = -6$', '$x = -3$', '$x = 3$', '$x = 6$'],
      correctAnswer: 0,
      explanation: `$2x - 6 + 1 = 4x + 7 \\implies 2x - 5 = 4x + 7 \\implies -12 = 2x \\implies x = \\mathbf{-6}$. Ellenőrzés: $2(-9) + 1 = -17$ és $4(-6) + 7 = -17$. ✓`,
      questionTypeBadge: 'Mérlegelv',
    },
    {
      id: 'egy8-e-10',
      question: `Oldd meg az egyenletet: $7x - (3x - 5) = 21$!`,
      options: ['$x = 4$', '$x = 6,5$', '$x = -4$', '$x = 16$'],
      correctAnswer: 0,
      explanation: `A zárójel előtti mínusz miatt $-(3x - 5) = -3x + 5$: így $7x - 3x + 5 = 21 \\implies 4x = 16 \\implies x = \\mathbf{4}$.`,
      questionTypeBadge: 'Zárójeles egyenlet',
    },
  ],
  medium: [
    {
      id: 'egy8-m-1',
      question: `Oldd meg a valós számok halmazán: $3(2x - 1) - 4(x + 2) = 5$!`,
      options: ['$x = 0$', '$x = 5$', '$x = 8$', '$x = -3$'],
      correctAnswer: 2,
      explanation: `$6x - 3 - 4x - 8 = 5 \\implies 2x - 11 = 5 \\implies 2x = 16 \\implies x = \\mathbf{8}$. Ellenőrzés: $3 \\cdot 15 - 4 \\cdot 10 = 45 - 40 = 5$. ✓`,
      questionTypeBadge: 'Zárójeles egyenlet',
    },
    {
      id: 'egy8-m-2',
      question: `Oldd meg az ábrán látható törtes egyenletet: $\\frac{x + 2}{3} - \\frac{x - 1}{2} = 1$!`,
      options: ['$x = -5$', '$x = -1$', '$x = 1$', '$x = 7$'],
      correctAnswer: 2,
      explanation: `Mindkét oldalt $6$-tal szorozva: $2(x + 2) - 3(x - 1) = 6 \\implies 2x + 4 - 3x + 3 = 6 \\implies -x + 7 = 6 \\implies x = \\mathbf{1}$.`,
      questionTypeBadge: 'Mínusz a tört előtt',
      figure: <FractionLcmCancelDiagram lcm={6} hideExpanded maxWidth={400} />,
    },
    {
      id: 'egy8-m-3',
      question: `Mennyi a $\\frac{2x - 3}{4} + \\frac{x + 1}{2} = 3$ egyenlet megoldása?`,
      options: ['$x = \\frac{13}{4}$', '$x = \\frac{11}{4}$', '$x = \\frac{5}{2}$', '$x = 4$'],
      correctAnswer: 0,
      explanation: `Szorozzunk az $\\text{LKKT}(4; 2) = 4$-gyel ($3 \\cdot 4 = 12$!): $(2x - 3) + 2(x + 1) = 12 \\implies 4x - 1 = 12 \\implies 4x = 13 \\implies x = \\mathbf{\\frac{13}{4}}$.`,
      questionTypeBadge: 'Törtes egyenlet',
    },
    {
      id: 'egy8-m-4',
      question: `Hány megoldása van a $2(3x - 4) + 5 = 6x - 3$ egyenletnek a valós számok halmazán?`,
      options: [
        'Egyetlen megoldása van ($x = 0$)',
        'Egyetlen megoldása van ($x = -3$)',
        'Nincs megoldása ($\\emptyset$)',
        'Végtelen sok megoldása van ($\\mathbb{R}$)',
      ],
      correctAnswer: 3,
      explanation: `Felbontva: $6x - 8 + 5 = 6x - 3 \\implies 6x - 3 = 6x - 3 \\implies 0 = 0$. Ez **azonosság**, így **végtelen sok megoldás** van.`,
      questionTypeBadge: 'Különleges esetek',
    },
    {
      id: 'egy8-m-5',
      question: `Mi a megoldáshalmaza az $5x - 2(3x - 4) = 10 - x$ egyenletnek?`,
      options: [
        'Nincs megoldás ($\\emptyset$)',
        'Minden valós szám ($\\mathbb{R}$)',
        '$x = 1$',
        '$x = 2$',
      ],
      correctAnswer: 0,
      explanation: `$5x - 6x + 8 = 10 - x \\implies -x + 8 = 10 - x$. Hozzáadva $x$-et: $8 = 10$, ami **ellentmondás**, tehát **nincs megoldás**.`,
      questionTypeBadge: 'Különleges esetek',
    },
    {
      id: 'egy8-m-6',
      question: `Oldd meg az egyenletet: $\\frac{x + 4}{2} - \\frac{2x - 1}{3} = 2$!`,
      options: ['$x = -2$', '$x = 0$', '$x = 2$', '$x = 4$'],
      correctAnswer: 2,
      explanation: `Szorozzunk $6$-tal: $3(x + 4) - 2(2x - 1) = 12 \\implies 3x + 12 - 4x + 2 = 12 \\implies -x + 14 = 12 \\implies x = \\mathbf{2}$.`,
      questionTypeBadge: 'Mínusz a tört előtt',
    },
    {
      id: 'egy8-m-7',
      question: `Mennyi a $0{,}5x + 1{,}5 = 2{,}5x - 4{,}5$ egyenlet gyöke?`,
      options: ['$x = 1,5$', '$x = 2$', '$x = 3$', '$x = 6$'],
      correctAnswer: 2,
      explanation: `Vonjunk ki $0{,}5x$-et: $1{,}5 = 2x - 4{,}5$. Adjunk hozzá $4{,}5$-öt: $6 = 2x \\implies x = \\mathbf{3}$. (Vagy szorozhatsz $2$-vel is az elején!)`,
      questionTypeBadge: 'Tizedes törtes egyenlet',
    },
    {
      id: 'egy8-m-8',
      question: `Oldd meg az egymásba ágyazott zárójeles egyenletet: $10 - [2x - (x - 4)] = 3$!`,
      options: ['$x = -3$', '$x = 3$', '$x = 7$', '$x = 11$'],
      correctAnswer: 1,
      explanation: `Belülről kifelé bontunk: $10 - [2x - x + 4] = 3 \\implies 10 - (x + 4) = 3 \\implies 10 - x - 4 = 3 \\implies 6 - x = 3 \\implies x = \\mathbf{3}$.`,
      questionTypeBadge: 'Egymásba ágyazott zárójelek',
    },
    {
      id: 'egy8-m-9',
      question: `Melyik $p$ szám esetén lesz a $3x + p = 2(x - 5)$ egyenlet megoldása $x = -2$?`,
      options: ['$p = -8$', '$p = -4$', '$p = 8$', '$p = -20$'],
      correctAnswer: 0,
      explanation: `Helyettesítsük be $x = -2$-t: $3 \\cdot (-2) + p = 2 \\cdot (-2 - 5) \\implies -6 + p = -14 \\implies p = \\mathbf{-8}$.`,
      questionTypeBadge: 'Paraméteres egyenlet',
    },
    {
      id: 'egy8-m-10',
      question: `A kétkarú mérleg egyensúlyban van. Hány kg egy $x$ jelű doboz tömege?`,
      options: ['3 kg', '4 kg', '5 kg', '7 kg'],
      correctAnswer: 2,
      explanation: `Az egyenlet: $5x + 4 = 2x + 19 \\implies 3x = 15 \\implies x = \\mathbf{5}\\text{ kg}$.`,
      questionTypeBadge: 'Mérlegelv',
      figure: (
        <BalanceScaleEquation
          leftUnknownCount={5}
          leftConstant={4}
          rightUnknownCount={2}
          rightConstant={19}
          unknownLabel="x"
          footerText="5x + 4 = 2x + 19  →  x = ?"
          maxWidth={390}
        />
      ),
    },
  ],
  hard: [
    {
      id: 'egy8-h-1',
      question: `Oldd meg a valós számok halmazán: $\\frac{3x - 2}{5} - \\frac{x - 4}{2} = \\frac{x + 1}{10}$!`,
      options: [
        '$x = 15$',
        '$x = -15$',
        'Minden valós szám ($\\mathbb{R}$)',
        'Nincs megoldás ($\\emptyset$)',
      ],
      correctAnswer: 3,
      explanation: `Szorozzunk $10$-zel: $2(3x - 2) - 5(x - 4) = x + 1 \\implies 6x - 4 - 5x + 20 = x + 1 \\implies x + 16 = x + 1 \\implies 16 = 1$. Ellentmondás, így **nincs megoldás**.`,
      questionTypeBadge: 'Törtes + ellentmondás',
    },
    {
      id: 'egy8-h-2',
      question: `Mit állíthatunk a $\\frac{2x + 3}{3} - \\frac{x - 5}{6} = \\frac{3x + 11}{6}$ egyenlet megoldáshalmazáról?`,
      options: [
        'Egyetlen megoldása van ($x = 0$)',
        'Nincs megoldás ($\\emptyset$)',
        'Minden valós szám megoldás ($\\mathbb{R}$)',
        'Egyetlen megoldása van ($x = 11$)',
      ],
      correctAnswer: 2,
      explanation: `Szorozzunk $6$-tal: $2(2x + 3) - (x - 5) = 3x + 11 \\implies 4x + 6 - x + 5 = 3x + 11 \\implies 3x + 11 = 3x + 11 \\implies 0 = 0$. **Azonosság**: minden valós szám megoldás.`,
      questionTypeBadge: 'Törtes + azonosság',
    },
    {
      id: 'egy8-h-3',
      question: `Oldd meg az egyenletet: $\\frac{4x + 1}{3} - \\frac{x - 2}{2} = \\frac{x + 5}{6}$!`,
      options: [
        '$x = -\\frac{3}{4}$',
        '$x = \\frac{3}{4}$',
        '$x = -\\frac{1}{4}$',
        '$x = -\\frac{7}{4}$',
      ],
      correctAnswer: 0,
      explanation: `Szorozzunk $6$-tal: $2(4x + 1) - 3(x - 2) = x + 5 \\implies 8x + 2 - 3x + 6 = x + 5 \\implies 5x + 8 = x + 5 \\implies 4x = -3 \\implies x = \\mathbf{-\\frac{3}{4}}$.`,
      questionTypeBadge: 'Törtes egyenlet',
    },
    {
      id: 'egy8-h-4',
      question: `Mennyi a $2x - [3 - 2(x + 1)] = 5(x - 1) - 4$ egyenlet megoldása?`,
      options: ['$x = -8$', '$x = 2$', '$x = 8$', '$x = 10$'],
      correctAnswer: 2,
      explanation: `Bal oldal: $2x - [3 - 2x - 2] = 2x - (1 - 2x) = 4x - 1$. Jobb oldal: $5x - 5 - 4 = 5x - 9$. Így $4x - 1 = 5x - 9 \\implies x = \\mathbf{8}$.`,
      questionTypeBadge: 'Egymásba ágyazott zárójelek',
    },
    {
      id: 'egy8-h-5',
      question: `Melyik $a$ érték esetén **nincs megoldása** az $a \\cdot x + 5 = 3x - 2$ egyenletnek?`,
      options: ['$a = 0$', '$a = 3$', '$a = -3$', '$a = -2$'],
      correctAnswer: 1,
      explanation: `Rendezzük $x$-re: $(a - 3)x = -7$. Akkor nincs megoldás, ha az $x$ együtthatója $0$ (mert $0 \\cdot x = -7$ ellentmondás), vagyis $a - 3 = 0 \\implies a = \\mathbf{3}$.`,
      questionTypeBadge: 'Paraméteres ellentmondás',
    },
    {
      id: 'egy8-h-6',
      question: `Melyik $k$ érték esetén van **végtelen sok megoldása** a $2(kx - 3) = 6x - 6$ egyenletnek?`,
      options: ['$k = 0$', '$k = 2$', '$k = 3$', '$k = 6$'],
      correctAnswer: 2,
      explanation: `Felbontva: $2kx - 6 = 6x - 6 \\implies 2kx = 6x$. Akkor teljesül minden $x$-re (azonosság), ha $2k = 6$, azaz $k = \\mathbf{3}$.`,
      questionTypeBadge: 'Paraméteres azonosság',
    },
    {
      id: 'egy8-h-7',
      question: `Oldd meg az egyenletet: $0{,}5(x - 4) + \\frac{x + 2}{3} = \\frac{3x + 2}{6}$!`,
      options: ['$x = 2$', '$x = 3$', '$x = 5$', '$x = 6$'],
      correctAnswer: 2,
      explanation: `Mivel $0{,}5 = \\frac{1}{2}$, a nevezők $2, 3, 6$ LKKT-ja $6$. Szorozzunk $6$-tal: $3(x - 4) + 2(x + 2) = 3x + 2 \\implies 3x - 12 + 2x + 4 = 3x + 2 \\implies 5x - 8 = 3x + 2 \\implies 2x = 10 \\implies x = \\mathbf{5}$.`,
      questionTypeBadge: 'Vegyes (tizedes + tört)',
    },
    {
      id: 'egy8-h-8',
      question: `Oldd meg az egyenletet: $2 - \\frac{x + 1}{4} = \\frac{x - 2}{2} - \\frac{x + 3}{3}$!`,
      options: ['$x = 3$', '$x = 5$', '$x = 9$', '$x = -9$'],
      correctAnswer: 2,
      explanation: `Szorozzunk az $\\text{LKKT}(4; 2; 3) = 12$-vel (a $2$-est is!): $24 - 3(x + 1) = 6(x - 2) - 4(x + 3) \\implies 21 - 3x = 2x - 24 \\implies 45 = 5x \\implies x = \\mathbf{9}$.`,
      questionTypeBadge: 'Törtes egyenlet',
    },
    {
      id: 'egy8-h-9',
      question: `Ha $x_0$ a $\\frac{x + 1}{2} + \\frac{x + 2}{3} = \\frac{x + 3}{6} + 3$ egyenlet megoldása, mennyi $2x_0 - 1$ értéke?`,
      options: ['$3,5$', '$6$', '$7$', '$8$'],
      correctAnswer: 1,
      explanation: `Szorozzunk $6$-tal: $3(x + 1) + 2(x + 2) = (x + 3) + 18 \\implies 5x + 7 = x + 21 \\implies 4x = 14 \\implies x_0 = 3{,}5$. Így $2x_0 - 1 = 2 \\cdot 3{,}5 - 1 = \\mathbf{6}$.`,
      questionTypeBadge: 'Törtes + kifejezésérték',
    },
    {
      id: 'egy8-h-10',
      question: `Kövesd az ábra lépéseit! Mennyi a kiindulási törtes egyenlet megoldása?`,
      options: ['2', '3', '4', '5'],
      correctAnswer: 2,
      explanation: `$5x - 14 = 6 \\implies 5x = 20 \\implies x = \\mathbf{4}$. Ellenőrzés: $\\frac{4(4 - 1)}{3} - \\frac{4 + 2}{2} = 4 - 3 = 1$. ✓`,
      questionTypeBadge: 'Törtes lépések',
      figure: (
        <EquationStepsFlow
          steps={[
            { equation: '4(x − 1)/3 − (x + 2)/2 = 1', op: '· 6' },
            { equation: '8(x − 1) − 3(x + 2) = 6', op: 'zárójel' },
            { equation: '5x − 14 = 6', op: '+ 14, : 5' },
            { equation: 'x = ?', note: 'Mi a megoldás?', highlight: 'result' },
          ]}
          maxWidth={410}
        />
      ),
    },
  ],
  cheatSheets: [
    {
      title: 'Zárójeles egyenletek sorrendje',
      items: [
        '1. Zárójelek felbontása (mínusz előjelnél minden belső tag előjele megfordul!).',
        '2. Egynemű tagok összevonása külön a bal és külön a jobb oldalon.',
        '3. Mérlegelvvel rendezés x-re, majd osztás az együtthatóval és ellenőrzés.',
      ],
    },
    {
      title: 'Törtes egyenletek két aranyszabálya',
      items: [
        'Szorozd meg az egyenlet MINDEN tagját (az egész számokat is!) a nevezők LKKT-jával.',
        'A törtvonal zárójelként hat: mínusz jel előtt mindig írd ki a zárójelet (−3(x − 1) = −3x + 3)!',
        'Egyszerűsítés után bontsd fel a zárójeleket, és vond össze a tagokat.',
      ],
    },
    {
      title: 'Különleges esetek (0 · x)',
      items: [
        'Ha ax = b (a ≠ 0): pontosan 1 megoldás van (x = b/a).',
        'Ha 0 · x = 0 (vagy 0 = 0): AZONOSSÁG → végtelen sok megoldás (minden valós szám, ℝ).',
        'Ha 0 · x = c (c ≠ 0, pl. 0 = 5): ELLENTMONDÁS → nincs megoldás (∅).',
      ],
    },
    {
      title: 'Gyors ellenőrzési tippek',
      items: [
        'Egyetlen megoldásnál mindig az EREDETI egyenletbe helyettesíts vissza (B.o. = J.o.)!',
        'Ha 0 = 0 jön ki, próbálj ki fejben x = 0-t és x = 1-et is az eredeti egyenletben.',
        'Vigyázz: a 3x = 0 egyenlet megoldása x = 0 (1 megoldás), nem azonosság!',
      ],
    },
  ],
};
