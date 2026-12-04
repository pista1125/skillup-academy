import type { PracticeQuizSet } from '../../../../types';
import { BalanceScaleEquation, EquationStepsFlow } from '../figures';

/**
 * 4.4 Elsőfokú egyenletek – gyakorló kvíz a 6. osztályosoknak (6 évfolyamos gimnáziumi felvételi, '6-osztaly').
 * Egyenlet és gyök jelentése, lebontogatás, mérlegelv, kétoldali egyenletek, egyszerű zárójelek és ellenőrzés.
 */
export const egyenletekQuizHatodik: PracticeQuizSet = {
  easy: [
    {
      id: 'egy6-e-1',
      question: `Mennyi az $x + 9 = 17$ egyenlet megoldása?`,
      options: ['$x = 7$', '$x = 8$', '$x = 9$', '$x = 26$'],
      correctAnswer: 1,
      explanation: `Mindkét oldalból kivonunk $9$-et ($/ - 9$): $x = 17 - 9 = \\mathbf{8}$. Ellenőrzés: $8 + 9 = 17$. ✓`,
      questionTypeBadge: 'Egylépéses egyenlet',
    },
    {
      id: 'egy6-e-2',
      question: `Mennyi a $4x = 28$ egyenlet gyöke?`,
      options: ['$x = 6$', '$x = 7$', '$x = 24$', '$x = 112$'],
      correctAnswer: 1,
      explanation: `Mindkét oldalt elosztjuk $4$-gyel ($/ : 4$): $x = 28 : 4 = \\mathbf{7}$. Ellenőrzés: $4 \\cdot 7 = 28$. ✓`,
      questionTypeBadge: 'Egylépéses egyenlet',
    },
    {
      id: 'egy6-e-3',
      question: `Oldd meg az egyenletet: $35 - x = 19$!`,
      options: ['$x = 54$', '$x = 14$', '$x = 16$', '$x = 17$'],
      correctAnswer: 2,
      explanation: `A kivonandót keressük: $x = 35 - 19 = \\mathbf{16}$. (Vigyázat: nem összeadni kell!) Ellenőrzés: $35 - 16 = 19$. ✓`,
      questionTypeBadge: 'Lebontogatás',
    },
    {
      id: 'egy6-e-4',
      question: `Mennyi az $\\frac{x}{5} = 7$ egyenlet megoldása?`,
      options: ['$x = 12$', '$x = 2$', '$x = 35$', '$x = 30$'],
      correctAnswer: 2,
      explanation: `Az osztás ellentéte a szorzás, ezért mindkét oldalt megszorozzuk $5$-tel ($/ \\cdot 5$): $x = 7 \\cdot 5 = \\mathbf{35}$.`,
      questionTypeBadge: 'Lebontogatás',
    },
    {
      id: 'egy6-e-5',
      question: `Melyik egyenletnek megoldása (gyöke) az $x = 3$?`,
      options: ['$2x + 5 = 11$', '$3x - 2 = 10$', '$4x + 1 = 15$', '$15 - x = 10$'],
      correctAnswer: 0,
      explanation: `Behelyettesítve $x = 3$-at: $2 \\cdot 3 + 5 = 6 + 5 = 11$ ($\\text{B.o.} = \\text{J.o.}$). A többi egyenletben a két oldal nem egyezik meg.`,
      questionTypeBadge: 'Gyök ellenőrzése',
    },
    {
      id: 'egy6-e-6',
      question: `A kétkarú mérleg egyensúlyban van. Hány kg egy $x$ jelű doboz tömege?`,
      options: ['4 kg', '5 kg', '6 kg', '13 kg'],
      correctAnswer: 1,
      explanation: `A mérleg egyenlete: $2x + 4 = x + 9$. Mindkét serpenyőből elveszünk egy $x$-et ($x + 4 = 9$), majd $4$-et: $x = \\mathbf{5}\\text{ kg}$.`,
      questionTypeBadge: 'Mérlegelv',
      figure: (
        <BalanceScaleEquation
          leftUnknownCount={2}
          leftConstant={4}
          rightUnknownCount={1}
          rightConstant={9}
          unknownLabel="x"
          footerText="2x + 4 = x + 9  →  x = ?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'egy6-e-7',
      question: `Oldd meg lebontogatással: $2x + 5 = 19$!`,
      options: ['$x = 6$', '$x = 7$', '$x = 12$', '$x = 14$'],
      correctAnswer: 1,
      explanation: `Először kivonunk $5$-öt ($2x = 14$), majd osztunk $2$-vel: $x = \\mathbf{7}$. Ellenőrzés: $2 \\cdot 7 + 5 = 19$. ✓`,
      questionTypeBadge: 'Kétlépéses egyenlet',
    },
    {
      id: 'egy6-e-8',
      question: `Mennyi a $48 : x = 6$ egyenlet megoldása?`,
      options: ['$x = 288$', '$x = 42$', '$x = 8$', '$x = 6$'],
      correctAnswer: 2,
      explanation: `Az osztót keressük: $x = 48 : 6 = \\mathbf{8}$. Ellenőrzés: $48 : 8 = 6$. ✓`,
      questionTypeBadge: 'Lebontogatás',
    },
    {
      id: 'egy6-e-9',
      question: `Mennyi a $3x - 4 = 17$ egyenlet gyöke?`,
      options: ['$x = 7$', '$x = 5$', '$x = 13$', '$x = 21$'],
      correctAnswer: 0,
      explanation: `Mindkét oldalhoz hozzáadunk $4$-et ($3x = 21$), majd osztunk $3$-mal: $x = \\mathbf{7}$.`,
      questionTypeBadge: 'Kétlépéses egyenlet',
    },
    {
      id: 'egy6-e-10',
      question: `Mennyi az $x + 12 = 3x$ egyenlet megoldása?`,
      options: ['$x = 3$', '$x = 4$', '$x = 6$', '$x = 12$'],
      correctAnswer: 2,
      explanation: `Vonjunk ki $x$-et mindkét oldalból ($/ - x$): $12 = 2x$, majd osszunk $2$-vel: $x = \\mathbf{6}$. Ellenőrzés: $6 + 12 = 18$ és $3 \\cdot 6 = 18$. ✓`,
      questionTypeBadge: 'Mérlegelv',
    },
  ],
  medium: [
    {
      id: 'egy6-m-1',
      question: `Oldd meg a mérlegelvvel: $5x - 3 = 2x + 12$!`,
      options: ['$x = 3$', '$x = 5$', '$x = 9$', '$x = 15$'],
      correctAnswer: 1,
      explanation: `Kivonunk $2x$-et: $3x - 3 = 12$. Hozzáadunk $3$-at: $3x = 15$. Osztunk $3$-mal: $x = \\mathbf{5}$. Ellenőrzés: $25 - 3 = 22$ és $10 + 12 = 22$. ✓`,
      questionTypeBadge: 'Kétoldali egyenlet',
    },
    {
      id: 'egy6-m-2',
      question: `Kövesd az ábra mérlegelv-lépéseit! Mi kerül a kérdőjel helyére?`,
      options: ['4', '5', '6', '12'],
      correctAnswer: 2,
      explanation: `A $2x = 12$ egyenlet mindkét oldalát elosztva $2$-vel kapjuk, hogy $x = \\mathbf{6}$. Ellenőrzés: $4 \\cdot 6 + 7 = 31$ és $2 \\cdot 6 + 19 = 31$. ✓`,
      questionTypeBadge: 'Mérlegelv lépései',
      figure: (
        <EquationStepsFlow
          steps={[
            { equation: '4x + 7 = 2x + 19', op: '− 2x' },
            { equation: '2x + 7 = 19', op: '− 7' },
            { equation: '2x = 12', op: ': 2' },
            { equation: 'x = ?', note: 'Mi a gyök?', highlight: 'result' },
          ]}
          maxWidth={380}
        />
      ),
    },
    {
      id: 'egy6-m-3',
      question: `Mennyi a $3 \\cdot (x + 2) = 24$ egyenlet megoldása?`,
      options: ['$x = 6$', '$x = 8$', '$x = 7$', '$x = 22$'],
      correctAnswer: 0,
      explanation: `Lebontogatással (vagy zárójelfelbontással): előbb osztunk $3$-mal ($x + 2 = 8$), majd kivonunk $2$-t: $x = \\mathbf{6}$.`,
      questionTypeBadge: 'Zárójeles egyenlet',
    },
    {
      id: 'egy6-m-4',
      question: `Oldd meg az egyenletet: $7x + 4 = 3x + 28$!`,
      options: ['$x = 4$', '$x = 6$', '$x = 8$', '$x = 32$'],
      correctAnswer: 1,
      explanation: `Kivonunk $3x$-et: $4x + 4 = 28$. Kivonunk $4$-et: $4x = 24$. Osztunk $4$-gyel: $x = \\mathbf{6}$.`,
      questionTypeBadge: 'Kétoldali egyenlet',
    },
    {
      id: 'egy6-m-5',
      question: `Mennyi a $2x + 15 = 5x - 6$ egyenlet megoldása?`,
      options: ['$x = 3$', '$x = 5$', '$x = 7$', '$x = 9$'],
      correctAnswer: 2,
      explanation: `Kivonunk $2x$-et: $15 = 3x - 6$. Hozzáadunk $6$-ot: $21 = 3x$. Osztunk $3$-mal: $x = \\mathbf{7}$. Ellenőrzés: $14 + 15 = 29$ és $35 - 6 = 29$. ✓`,
      questionTypeBadge: 'Kétoldali egyenlet',
    },
    {
      id: 'egy6-m-6',
      question: `Oldd meg az egyenletet: $\\frac{x}{3} + 4 = 9$!`,
      options: ['$x = 5$', '$x = 15$', '$x = 27$', '$x = 39$'],
      correctAnswer: 1,
      explanation: `Kivonunk $4$-et: $\\frac{x}{3} = 5$. Megszorozzuk mindkét oldalt $3$-mal: $x = \\mathbf{15}$.`,
      questionTypeBadge: 'Lebontogatás',
    },
    {
      id: 'egy6-m-7',
      question: `A mérleg egyensúlyban van. Hány kg egy $x$ jelű doboz tömege?`,
      options: ['5 kg', '6 kg', '11 kg', '12 kg'],
      correctAnswer: 1,
      explanation: `A mérleg egyenlete: $3x + 5 = x + 17$. Mindkét oldalról elveszünk egy $x$-et ($2x + 5 = 17$), majd $5$-öt ($2x = 12$), végül felezünk: $x = \\mathbf{6}\\text{ kg}$.`,
      questionTypeBadge: 'Mérlegelv',
      figure: (
        <BalanceScaleEquation
          leftUnknownCount={3}
          leftConstant={5}
          rightUnknownCount={1}
          rightConstant={17}
          unknownLabel="x"
          footerText="3x + 5 = x + 17  →  x = ?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'egy6-m-8',
      question: `Mennyi a $4 \\cdot (x - 3) = 20$ egyenlet gyöke?`,
      options: ['$x = 2$', '$x = 5$', '$x = 8$', '$x = 23$'],
      correctAnswer: 2,
      explanation: `Osztunk $4$-gyel: $x - 3 = 5$, majd hozzáadunk $3$-at: $x = \\mathbf{8}$. Ellenőrzés: $4 \\cdot (8 - 3) = 4 \\cdot 5 = 20$. ✓`,
      questionTypeBadge: 'Zárójeles egyenlet',
    },
    {
      id: 'egy6-m-9',
      question: `Ha az $5x - 4 = 3x + 6$ egyenletbe $x = 4$-et helyettesítünk be, mennyi lesz a bal oldal (**B.o.**) és a jobb oldal (**J.o.**) értéke?`,
      options: [
        'B.o. = 16, J.o. = 18 (nem megoldás)',
        'B.o. = 18, J.o. = 16 (nem megoldás)',
        'B.o. = 16, J.o. = 16 (megoldás)',
        'B.o. = 20, J.o. = 18 (nem megoldás)',
      ],
      correctAnswer: 0,
      explanation: `$\\text{B.o.} = 5 \\cdot 4 - 4 = 16$, $\\text{J.o.} = 3 \\cdot 4 + 6 = 18$. Mivel $16 \\neq 18$, a $4$ nem megoldása az egyenletnek (az igazi gyök $x = 5$).`,
      questionTypeBadge: 'Ellenőrzés',
    },
    {
      id: 'egy6-m-10',
      question: `Oldd meg az egyenletet: $45 - 3x = 18$!`,
      options: ['$x = 9$', '$x = 21$', '$x = 6$', '$x = 27$'],
      correctAnswer: 0,
      explanation: `A $3x$ kivonandó: $3x = 45 - 18 = 27$, innen $x = 27 : 3 = \\mathbf{9}$. Ellenőrzés: $45 - 3 \\cdot 9 = 45 - 27 = 18$. ✓`,
      questionTypeBadge: 'Lebontogatás',
    },
  ],
  hard: [
    {
      id: 'egy6-h-1',
      question: `Oldd meg az egyenletet: $4 \\cdot (x - 2) + 7 = 2x + 15$!`,
      options: ['$x = 6$', '$x = 7$', '$x = 8$', '$x = 9$'],
      correctAnswer: 2,
      explanation: `Zárójelfelbontás: $4x - 8 + 7 = 2x + 15 \\implies 4x - 1 = 2x + 15$. Kivonunk $2x$-et: $2x - 1 = 15$. Hozzáadunk $1$-et: $2x = 16 \\implies x = \\mathbf{8}$.`,
      questionTypeBadge: 'Zárójeles kétoldali egyenlet',
    },
    {
      id: 'egy6-h-2',
      question: `Mennyi az $5 \\cdot (x + 1) - 8 = 3 \\cdot (x + 3) + 2$ egyenlet megoldása?`,
      options: ['$x = 5$', '$x = 7$', '$x = 8$', '$x = 11$'],
      correctAnswer: 1,
      explanation: `Bal oldal: $5x + 5 - 8 = 5x - 3$. Jobb oldal: $3x + 9 + 2 = 3x + 11$. Így $5x - 3 = 3x + 11 \\implies 2x = 14 \\implies x = \\mathbf{7}$.`,
      questionTypeBadge: 'Zárójeles kétoldali egyenlet',
    },
    {
      id: 'egy6-h-3',
      question: `Oldd meg az egyenletet: $\\frac{3x + 5}{2} = 10$!`,
      options: ['$x = 3$', '$x = 5$', '$x = 15$', '$x = 25$'],
      correctAnswer: 1,
      explanation: `Szorozzunk $2$-vel ($/ \\cdot 2$): $3x + 5 = 20$. Vonjunk ki $5$-öt: $3x = 15$. Osszunk $3$-mal: $x = \\mathbf{5}$.`,
      questionTypeBadge: 'Törtes lebontogatás',
    },
    {
      id: 'egy6-h-4',
      question: `A mérleg egyensúlyban van. Mennyi **egy $x$ jelű doboz és egy $5\\text{ kg}$-os súly együttes tömege** ($x + 5$)?`,
      options: ['8 kg', '11 kg', '13 kg', '16 kg'],
      correctAnswer: 2,
      explanation: `A mérleg egyenlete: $4x + 3 = 2x + 19 \\implies 2x = 16 \\implies x = 8\\text{ kg}$. Vigyázat, a kérdés $x + 5$-öt kérdez: $8 + 5 = \\mathbf{13}\\text{ kg}$!`,
      questionTypeBadge: 'Mérlegelv + kérdésfókusz',
      figure: (
        <BalanceScaleEquation
          leftUnknownCount={4}
          leftConstant={3}
          rightUnknownCount={2}
          rightConstant={19}
          unknownLabel="x"
          footerText="Mennyi x + 5?"
          maxWidth={380}
        />
      ),
    },
    {
      id: 'egy6-h-5',
      question: `Ha $6x - 11 = 2x + 9$, mennyi a $3x - 4$ kifejezés értéke?`,
      options: ['$5$', '$9$', '$11$', '$15$'],
      correctAnswer: 2,
      explanation: `Előbb megoldjuk az egyenletet: $4x = 20 \\implies x = 5$. Ezután behelyettesítjük a $3x - 4$-be: $3 \\cdot 5 - 4 = \\mathbf{11}$.`,
      questionTypeBadge: 'Egyenlet + helyettesítés',
    },
    {
      id: 'egy6-h-6',
      question: `Tudjuk, hogy az $a \\cdot x + 3 = 38$ egyenlet megoldása $x = 5$. Mennyi az $a$ szám értéke?`,
      options: ['$5$', '$6$', '$7$', '$8$'],
      correctAnswer: 2,
      explanation: `Helyettesítsük be $x = 5$-öt: $5a + 3 = 38 \\implies 5a = 35 \\implies a = \\mathbf{7}$.`,
      questionTypeBadge: 'Paraméteres egyenlet',
    },
    {
      id: 'egy6-h-7',
      question: `Oldd meg az egyenletet: $2 \\cdot (3x - 4) = 4 \\cdot (x + 1)$!`,
      options: ['$x = 2$', '$x = 4$', '$x = 6$', '$x = 8$'],
      correctAnswer: 2,
      explanation: `Zárójelfelbontás: $6x - 8 = 4x + 4$. Kivonunk $4x$-et: $2x - 8 = 4$. Hozzáadunk $8$-at: $2x = 12 \\implies x = \\mathbf{6}$.`,
      questionTypeBadge: 'Zárójeles kétoldali egyenlet',
    },
    {
      id: 'egy6-h-8',
      question: `Mennyi a $80 - (2x + 10) = 3x + 20$ egyenlet megoldása?`,
      options: ['$x = 10$', '$x = 12$', '$x = 18$', '$x = 50$'],
      correctAnswer: 0,
      explanation: `A zárójel előtti mínusz miatt mindkét belső tag előjele megfordul: $80 - 2x - 10 = 3x + 20 \\implies 70 - 2x = 3x + 20$. Hozzáadunk $2x$-et: $70 = 5x + 20 \\implies 50 = 5x \\implies x = \\mathbf{10}$.`,
      questionTypeBadge: 'Mínusz a zárójel előtt',
    },
    {
      id: 'egy6-h-9',
      question: `Oldd meg lebontogatással: $\\frac{x - 2}{3} + 5 = 9$!`,
      options: ['$x = 10$', '$x = 12$', '$x = 14$', '$x = 29$'],
      correctAnswer: 2,
      explanation: `Előbb kivonunk $5$-öt: $\\frac{x - 2}{3} = 4$. Szorzunk $3$-mal: $x - 2 = 12$. Hozzáadunk $2$-t: $x = \\mathbf{14}$.`,
      questionTypeBadge: 'Többlépcsős lebontogatás',
    },
    {
      id: 'egy6-h-10',
      question: `Kövesd az ábra lépéseit! Melyik szám a kiindulási egyenlet gyöke?`,
      options: ['6', '7', '8', '9'],
      correctAnswer: 3,
      explanation: `Összevonva $5x - 2 = 3x + 16$, kivonva $3x$-et $2x - 2 = 16$, hozzáadva $2$-t $2x = 18$, osztva $2$-vel $x = \\mathbf{9}$.`,
      questionTypeBadge: 'Mérlegelv lépései',
      figure: (
        <EquationStepsFlow
          steps={[
            { equation: '3x + 2(x − 1) = 3x + 16', op: 'összevonás' },
            { equation: '5x − 2 = 3x + 16', op: '− 3x' },
            { equation: '2x − 2 = 16', op: '+ 2' },
            { equation: '2x = 18', op: ': 2' },
            { equation: 'x = ?', note: 'Mi a megoldás?', highlight: 'result' },
          ]}
          maxWidth={400}
        />
      ),
    },
  ],
  cheatSheets: [
    {
      title: 'Egyenlet, gyök, ellenőrzés',
      items: [
        'Az egyenlet két oldalát az = jel választja el: bal oldal (B.o.) és jobb oldal (J.o.).',
        'A megoldás (gyök) az a szám, amelyet behelyettesítve B.o. = J.o.',
        'Mindig az eredeti, legelső egyenletbe helyettesíts vissza ellenőrzéskor!',
      ],
    },
    {
      title: 'Lebontogatás és a két csapda',
      items: [
        'A műveleteket az utolsótól visszafelé bontjuk le az ellentétes művelettel.',
        'Vigyázz: a − x = b esetén x = a − b (NEM a + b)!',
        'Vigyázz: a : x = b esetén x = a : b (NEM a · b)!',
      ],
    },
    {
      title: 'A mérlegelv lépései',
      items: [
        'Mindkét oldalhoz ugyanazt hozzáadhatjuk / kivonhatjuk (/ + a, / − a, / − 2x).',
        'Mindkét oldalt ugyanazzal a nem nulla számmal szorozhatjuk / oszthatjuk (/ · a, / : a).',
        'Mindig oda gyűjtsd az x-eket, ahol nagyobb az együttható, így elkerülöd a mínuszokat!',
      ],
    },
    {
      title: 'Zárójeles egyenlet 6. osztályban',
      items: [
        'Szorzásnál a külső tényezővel minden belső tagot szorozz meg: 3(x + 4) = 3x + 12.',
        'Ha a zárójel előtt − áll, minden belső tag előjele megfordul: −(2x + 5) = −2x − 5.',
        'Olvasd el pontosan a kérdést: x-et kérdeznek, vagy pl. x + 5-öt?',
      ],
    },
  ],
};
