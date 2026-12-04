import type { PracticeQuizSet } from '../../../../types';
import { DivisionLadder, DivisorCountMatrix, FactorTreeDiagram, PrimePowerBoxes } from '../figures';

/**
 * 3.7 Prímtényezős felbontás – gyakorló kvíz a 8. osztályosoknak (4 évfolyamos gimnáziumi felvételi, '9-osztaly').
 * Kanonikus hatványalak, osztók száma, oszthatóság és hányados kanonikus alakból, négyzet- és köbszámok, szorzat végi nullák.
 */

export const felbontasQuizNyolcadik: PracticeQuizSet = {
  easy: [
    {
      id: 'felb8-e-1',
      question: `Melyik a $72$ helyes **kanonikus hatványalakja**?`,
      options: ['$2^3 \\cdot 3^2$', '$2^2 \\cdot 3^3$', '$8 \\cdot 3^2$', '$2^3 \\cdot 9$'],
      correctAnswer: 0,
      explanation: `$72 = 8 \\cdot 9 = 2^3 \\cdot 3^2$. A $8$ és a $9$ nem prímszám, ezért azok nem állhatnak alapul a kanonikus alakban.`,
      questionTypeBadge: 'Kanonikus alak',
    },
    {
      id: 'felb8-e-2',
      question: `Melyik számot adja meg a $2^2 \\cdot 3 \\cdot 5^2$ felbontás?`,
      options: ['$150$', '$300$', '$600$', '$250$'],
      correctAnswer: 1,
      explanation: `$2^2 \\cdot 5^2 = 4 \\cdot 25 = 100$, és $100 \\cdot 3 = 300$.`,
      questionTypeBadge: 'Számérték',
    },
    {
      id: 'felb8-e-3',
      question: `Az osztólétra a $120$ felbontását mutatja. Melyik prímszám hiányzik a kérdőjel helyéről?`,
      options: ['$2$', '$5$', '$3$', '$15$'],
      correctAnswer: 2,
      explanation: `Mivel $15 : 3 = 5$, a kérdőjel helyére a $3$ prímszám kerül ($120 = 2^3 \\cdot 3 \\cdot 5$).`,
      questionTypeBadge: 'Osztólétra',
      figure: (
        <DivisionLadder
          rows={[
            { left: '120', right: '2' },
            { left: '60', right: '2' },
            { left: '30', right: '2' },
            { left: '15', right: '?' },
            { left: '5', right: '5' },
          ]}
        />
      ),
    },
    {
      id: 'felb8-e-4',
      question: `Hány pozitív osztója van a $2^3 \\cdot 5^1$ számnak?`,
      options: ['$3$', '$4$', '$6$', '$8$'],
      correctAnswer: 3,
      explanation: `Az osztók száma $(3+1) \\cdot (1+1) = 4 \\cdot 2 = 8$.`,
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'felb8-e-5',
      question: `Melyik a $200$ kanonikus alakja?`,
      options: ['$2^3 \\cdot 5^2$', '$2^2 \\cdot 5^3$', '$2^2 \\cdot 5^2$', '$2^4 \\cdot 5$'],
      correctAnswer: 0,
      explanation: `$200 = 2 \\cdot 100 = 2 \\cdot (2^2 \\cdot 5^2) = 2^3 \\cdot 5^2$. (Ellenőrzés: $8 \\cdot 25 = 200$.)`,
      questionTypeBadge: 'Kanonikus alak',
    },
    {
      id: 'felb8-e-6',
      question: `A $108$ faktorfájáról hiányzik az egyik csúcs értéke. Mi kerül a kérdőjel helyére?`,
      options: ['$18$', '$27$', '$36$', '$54$'],
      correctAnswer: 1,
      explanation: `A $108 = 4 \\cdot 27$, és az alsó ágban $3 \\cdot 9 = 27$ áll, tehát a kérdőjel értéke $27$.`,
      questionTypeBadge: 'Faktorfa',
      figure: (
        <FactorTreeDiagram
          root={{
            label: '108',
            children: [
              {
                label: '4',
                children: [
                  { label: '2', isPrime: true },
                  { label: '2', isPrime: true },
                ],
              },
              {
                label: '?',
                children: [
                  { label: '3', isPrime: true },
                  {
                    label: '9',
                    children: [
                      { label: '3', isPrime: true },
                      { label: '3', isPrime: true },
                    ],
                  },
                ],
              },
            ],
          }}
        />
      ),
    },
    {
      id: 'felb8-e-7',
      question: `Hány pozitív osztója van a $45$-nek?`,
      options: ['$2$', '$4$', '$6$', '$8$'],
      correctAnswer: 2,
      explanation: `$45 = 3^2 \\cdot 5^1$, így az osztók száma $(2+1) \\cdot (1+1) = 3 \\cdot 2 = 6$ (az osztók: $1, 3, 5, 9, 15, 45$).`,
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'felb8-e-8',
      question: `Mi a $(2^2 \\cdot 3^3) \\cdot (2 \\cdot 3^2 \\cdot 5)$ szorzat kanonikus alakja?`,
      options: [
        '$2^2 \\cdot 3^6 \\cdot 5$',
        '$2^3 \\cdot 3^6 \\cdot 5$',
        '$2^4 \\cdot 3^5 \\cdot 5$',
        '$2^3 \\cdot 3^5 \\cdot 5$',
      ],
      correctAnswer: 3,
      explanation: `Azonos alapú hatványok szorzásakor összeadjuk a kitevőket: $2^{2+1} \\cdot 3^{3+2} \\cdot 5 = 2^3 \\cdot 3^5 \\cdot 5$.`,
      questionTypeBadge: 'Szorzás',
    },
    {
      id: 'felb8-e-9',
      question: `Melyik szám **osztója** biztosan a $2^4 \\cdot 3^2 \\cdot 7$ számnak?`,
      options: ['$2^3 \\cdot 3^2$', '$2^5 \\cdot 3$', '$2^2 \\cdot 3^3$', '$2 \\cdot 5 \\cdot 7$'],
      correctAnswer: 0,
      explanation: `Az osztóban minden prímtényező kitevője legfeljebb akkora lehet, mint a $2^4 \\cdot 3^2 \\cdot 7$-ben: $2^3 \\cdot 3^2$ teljesíti ezt ($3 \\le 4$ és $2 \\le 2$).`,
      questionTypeBadge: 'Oszthatóság',
    },
    {
      id: 'felb8-e-10',
      question: `Az alábbiak közül melyik szám **négyzetszám**?`,
      options: [
        '$2^3 \\cdot 3^2$',
        '$2^4 \\cdot 3^2 \\cdot 5^2$',
        '$2^2 \\cdot 3^3 \\cdot 5^2$',
        '$2^4 \\cdot 3^2 \\cdot 5$',
      ],
      correctAnswer: 1,
      explanation: `Négyzetszámnál minden prímtényező kitevője páros. A $2^4 \\cdot 3^2 \\cdot 5^2 = (2^2 \\cdot 3 \\cdot 5)^2 = 60^2$ minden kitevője páros.`,
      questionTypeBadge: 'Négyzetszám',
    },
  ],
  medium: [
    {
      id: 'felb8-m-1',
      question: `Az osztóképző táblázat a $20$ összes pozitív osztóját sorolja fel. Melyik osztó hiányzik a kérdőjel helyéről?`,
      options: ['$8$', '$12$', '$10$', '$15$'],
      correctAnswer: 2,
      explanation: `A kérdőjel a $2^1 = 2$ oszlopában és az $5^1 = 5$ sorában áll, így értéke $2 \\cdot 5 = 10$.`,
      questionTypeBadge: 'Osztótáblázat',
      figure: (
        <DivisorCountMatrix
          cornerLabel="20 osztói"
          colHeaders={['2⁰ = 1', '2¹ = 2', '2² = 4']}
          rowHeaders={['5⁰ = 1', '5¹ = 5']}
          cells={[
            ['1', '2', '4'],
            ['5', '?', '20'],
          ]}
        />
      ),
    },
    {
      id: 'felb8-m-2',
      question: `Hány pozitív osztója van a $240$-nek?`,
      options: ['$12$', '$16$', '$18$', '$20$'],
      correctAnswer: 3,
      explanation: `$240 = 16 \\cdot 15 = 2^4 \\cdot 3^1 \\cdot 5^1$. Az osztók száma $(4+1) \\cdot (1+1) \\cdot (1+1) = 5 \\cdot 2 \\cdot 2 = 20$.`,
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'felb8-m-3',
      question: `Legyen $A = 2^5 \\cdot 3^3 \\cdot 5^2 \\cdot 7$ és $B = 2^2 \\cdot 3^3 \\cdot 5$. Mennyi az $A : B$ hányados kanonikus alakja?`,
      options: [
        '$2^3 \\cdot 5 \\cdot 7$',
        '$2^3 \\cdot 3 \\cdot 5 \\cdot 7$',
        '$2^7 \\cdot 3^6 \\cdot 5^3 \\cdot 7$',
        '$2^2 \\cdot 5^2 \\cdot 7$',
      ],
      correctAnswer: 0,
      explanation: `Osztáskor kivonjuk a kitevőket: $2^{5-2} \\cdot 3^{3-3} \\cdot 5^{2-1} \\cdot 7 = 2^3 \\cdot 5 \\cdot 7$. (A $3^0 = 1$ kiesik!)`,
      questionTypeBadge: 'Hányados',
    },
    {
      id: 'felb8-m-4',
      question: `Melyik a **legkisebb** pozitív egész szám, amellyel a $108$ számot **megszorozva** négyzetszámot kapunk?`,
      options: ['$2$', '$3$', '$6$', '$12$'],
      correctAnswer: 1,
      explanation: `$108 = 2^2 \\cdot 3^3$. A $2$-es kitevője páros, a $3^3$-hoz viszont kell még egy $3$-as, hogy $3^4$ legyen: $108 \\cdot 3 = 324 = 18^2$.`,
      questionTypeBadge: 'Négyzetszám',
    },
    {
      id: 'felb8-m-5',
      question: `Melyik a **legkisebb** pozitív egész szám, amellyel a $2^2 \\cdot 3^2 \\cdot 5$ számot **megszorozva** köbszámot kapunk?`,
      options: ['$30$', '$75$', '$150$', '$300$'],
      correctAnswer: 2,
      explanation: `Köbszámhoz minden kitevőnek $3$-mal oszthatónak kell lennie: a $2^2$-höz kell $2^1$, a $3^2$-hez kell $3^1$, az $5^1$-hez kell $5^2$. Így $2 \\cdot 3 \\cdot 5^2 = 6 \\cdot 25 = 150$.`,
      questionTypeBadge: 'Köbszám',
    },
    {
      id: 'felb8-m-6',
      question: `Melyik a **legkisebb** pozitív egész szám, amellyel az $N = 2^3 \\cdot 3^4 \\cdot 7$ számot **elosztva** négyzetszámot kapunk?`,
      options: ['$2$', '$7$', '$21$', '$14$'],
      correctAnswer: 3,
      explanation: `A $3^4$ kitevője már páros. A $2^3$-ból osztással $2^2$-re csökkentünk ($: 2$), a $7^1$-et pedig kiosztjuk ($: 7$). A legkisebb osztó: $2 \\cdot 7 = 14$ ($N : 14 = 2^2 \\cdot 3^4 = 18^2$).`,
      questionTypeBadge: 'Osztás négyzetszámmá',
      figure: (
        <PrimePowerBoxes
          topLabel="N"
          bottomLabel=": ?"
          columns={[
            { prime: '2', topExp: '2³', bottomExp: '?' },
            { prime: '3', topExp: '3⁴', bottomExp: 'rendben', status: 'ok' },
            { prime: '7', topExp: '7¹', bottomExp: '?' },
          ]}
        />
      ),
    },
    {
      id: 'felb8-m-7',
      question: `Hány darab $0$-ra végződik az $1 \\cdot 2 \\cdot 3 \\cdots 12$ szorzat?`,
      options: ['$2$', '$1$', '$3$', '$4$'],
      correctAnswer: 0,
      explanation: `Az $5$-ös prímtényezőket az $5$ és a $10 = 2 \\cdot 5$ adja ($2$ darab $5$-ös, $2$-es pedig bőven van). Így pontosan $2$ darab $2 \\cdot 5 = 10$ pár keletkezik, vagyis $2$ darab $0$-ra végződik.`,
      questionTypeBadge: 'Záró nullák',
    },
    {
      id: 'felb8-m-8',
      question: `Ha $K = 2^3 \\cdot 3^2 \\cdot 5$, akkor mennyi $K^2$ kanonikus alakja?`,
      options: [
        '$2^5 \\cdot 3^4 \\cdot 5^3$',
        '$2^6 \\cdot 3^4 \\cdot 5^2$',
        '$2^9 \\cdot 3^4 \\cdot 5$',
        '$2^6 \\cdot 3^2 \\cdot 5^2$',
      ],
      correctAnswer: 1,
      explanation: `Négyzetre emeléskor ($K \\cdot K$) minden prímtényező kitevője megduplázódik: $(2^3 \\cdot 3^2 \\cdot 5^1)^2 = 2^6 \\cdot 3^4 \\cdot 5^2$.`,
      questionTypeBadge: 'Hatványozás',
    },
    {
      id: 'felb8-m-9',
      question: `Az alábbiak közül melyik számnak van **pontosan 3** pozitív osztója?`,
      options: ['$6$', '$12$', '$49$', '$27$'],
      correctAnswer: 2,
      explanation: `Pontosan egy prímszám négyzetének ($p^2$) van $2 + 1 = 3$ osztója ($1, p, p^2$). A $49 = 7^2$, osztói: $1, 7, 49$. (A $6$-nak $4$, a $12$-nek $6$, a $27 = 3^3$-nak $4$ osztója van.)`,
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'felb8-m-10',
      question: `Hány darab $0$-ra végződik a $2^7 \\cdot 3^4 \\cdot 5^4$ szám?`,
      options: ['$2$', '$7$', '$11$', '$4$'],
      correctAnswer: 3,
      explanation: `Hét $2$-esből és négy $5$-ösből legfeljebb $4$ darab $2 \\cdot 5 = 10$ pár állítható elő ($10^4$), így a szám pontosan $4$ darab $0$-ra végződik.`,
      questionTypeBadge: 'Záró nullák',
    },
  ],
  hard: [
    {
      id: 'felb8-h-1',
      question: `Melyik a **legkisebb** pozitív egész szám, amelynek pontosan **8** pozitív osztója van?`,
      options: ['$24$', '$30$', '$36$', '$40$'],
      correctAnswer: 0,
      explanation: `A $8$ felbontásai: $8$ ($2^7 = 128$), $4 \\cdot 2$ ($2^3 \\cdot 3 = 24$), és $2 \\cdot 2 \\cdot 2$ ($2 \\cdot 3 \\cdot 5 = 30$). Ezek közül a legkisebb a $24$. (A $36 = 2^2 \\cdot 3^2$-nek $9$, a $40 = 2^3 \\cdot 5$-nek $8$ osztója van, de $24 < 40$.)`,
      questionTypeBadge: 'Osztók száma visszafelé',
    },
    {
      id: 'felb8-h-2',
      question: `Hány $0$-ra végződik az $1 \\cdot 2 \\cdot 3 \\cdots 35$ szorzat?`,
      options: ['$7$', '$8$', '$9$', '$10$'],
      correctAnswer: 1,
      explanation: `Az $5$-tel osztható számok $1$-től $35$-ig: $5, 10, 15, 20, 25, 30, 35$ ($7$ szám). A $25 = 5^2$ azonban **két** $5$-ös prímtényezőt tartalmaz, ezért összesen $7 + 1 = 8$ darab $5$-ös van, és $8$ darab $0$-ra végződik.`,
      questionTypeBadge: 'Záró nullák',
    },
    {
      id: 'felb8-h-3',
      question: `Melyik a **legkisebb** pozitív egész szám, amellyel a $360$-at **elosztva** köbszámot kapunk?`,
      options: ['$15$', '$30$', '$45$', '$90$'],
      correctAnswer: 2,
      explanation: `$360 = 2^3 \\cdot 3^2 \\cdot 5$. A $2^3$ már köb, viszont a $3^2$-t és az $5^1$-et el kell osztani, hogy a kitevők $3$-mal oszthatók ($0$-k) legyenek: $3^2 \\cdot 5 = 45$ ($360 : 45 = 8 = 2^3$).`,
      questionTypeBadge: 'Köbszám',
    },
    {
      id: 'felb8-h-4',
      question: `Ha a $2^a \\cdot 3^2 \\cdot 5$ számnak pontosan **18** pozitív osztója van, mennyi az $a$ kitevő értéke?`,
      options: ['$1$', '$3$', '$4$', '$2$'],
      correctAnswer: 3,
      explanation: `Az osztók száma $(a+1) \\cdot (2+1) \\cdot (1+1) = (a+1) \\cdot 3 \\cdot 2 = 6(a+1) = 18$. Innen $a + 1 = 3$, tehát $a = 2$.`,
      questionTypeBadge: 'Ismeretlen kitevő',
    },
    {
      id: 'felb8-h-5',
      question: `Hány darab $0$-ra végződik a $15^4 \\cdot 16^3 \\cdot 25^2$ szorzat?`,
      options: ['$8$', '$6$', '$10$', '$12$'],
      correctAnswer: 0,
      explanation: `Írjuk fel prímtényezőkkel: $15^4 = 3^4 \\cdot 5^4$, $16^3 = (2^4)^3 = 2^{12}$, $25^2 = (5^2)^2 = 5^4$. Összesen $12$ darab $2$-es és $4 + 4 = 8$ darab $5$-ös van, így $\\min(12, 8) = 8$ darab $0$-ra végződik.`,
      questionTypeBadge: 'Záró nullák',
    },
    {
      id: 'felb8-h-6',
      question: `Melyik a **legkisebb** pozitív egész szám, amely osztható $12$-vel és $18$-cal is, és pontosan **12** pozitív osztója van?`,
      options: ['$36$', '$72$', '$108$', '$144$'],
      correctAnswer: 1,
      explanation: `Mivel osztható $12 = 2^2 \\cdot 3$-mal és $18 = 2 \\cdot 3^2$-nel, a számnak oszthatónak kell lennie $2^2 \\cdot 3^2 = 36$-tal. A $36$-nak viszont csak $(2+1)(2+1) = 9$ osztója van! A következő többszörös a $72 = 2^3 \\cdot 3^2$, amelynek $(3+1)(2+1) = 12$ osztója van.`,
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'felb8-h-7',
      question: `Adott a $P = 2^3 \\cdot 3^2 \\cdot 5 \\cdot 7$ szám. Hány olyan pozitív osztója van $P$-nek, amely **páratlan**?`,
      options: ['$6$', '$24$', '$12$', '$8$'],
      correctAnswer: 2,
      explanation: `Egy osztó akkor páratlan, ha nem szerepel benne $2$-es tényező ($2^0 = 1$). Így csak a $3^2 \\cdot 5^1 \\cdot 7^1$ rész prímtényezőiből válogathatunk: $(2+1) \\cdot (1+1) \\cdot (1+1) = 3 \\cdot 2 \\cdot 2 = 12$ páratlan osztó.`,
      questionTypeBadge: 'Páratlan osztók',
    },
    {
      id: 'felb8-h-8',
      question: `Mennyi a $4200$ kanonikus alakjában szereplő **kitevők összege**? (Az $1$-es kitevőket is számold bele!)`,
      options: ['$4$', '$5$', '$6$', '$7$'],
      correctAnswer: 3,
      explanation: `$4200 = 42 \\cdot 100 = (2 \\cdot 3 \\cdot 7) \\cdot (2^2 \\cdot 5^2) = 2^3 \\cdot 3^1 \\cdot 5^2 \\cdot 7^1$. A kitevők összege $3 + 1 + 2 + 1 = 7$.`,
      questionTypeBadge: 'Kanonikus alak',
    },
    {
      id: 'felb8-h-9',
      question: `Egy háromjegyű számnak pontosan **5** pozitív osztója van. Melyik lehet ez a szám?`,
      options: ['$625$', '$125$', '$243$', '$256$'],
      correctAnswer: 0,
      explanation: `Mivel az $5$ prímszám, $5$ osztója csak egy prím $4$. hatványának ($p^4$) lehet ($4+1 = 5$). A háromjegyű negyedik hatványok közül $5^4 = 625$ megfelelő ($2^4 = 16$, $3^4 = 81$, $7^4 = 2401$).`,
      questionTypeBadge: 'Osztók száma',
    },
    {
      id: 'felb8-h-10',
      question: `Legyen $K$ a **legkisebb** pozitív egész szám, amelyre $K \\cdot 18$ köbszám. Hány pozitív osztója van $K$-nak?`,
      options: ['$4$', '$6$', '$8$', '$12$'],
      correctAnswer: 1,
      explanation: `$18 = 2^1 \\cdot 3^2$. Ahhoz, hogy $K \\cdot 18$ köbszám legyen, a legkisebb $K = 2^2 \\cdot 3^1 = 12$ (ekkor $12 \\cdot 18 = 2^3 \\cdot 3^3 = 6^3$). A $K = 2^2 \\cdot 3^1$ osztóinak száma $(2+1) \\cdot (1+1) = 6$.`,
      questionTypeBadge: 'Összetett feladat',
    },
  ],
  cheatSheets: [
    {
      title: 'Kanonikus alak és műveletek',
      items: [
        'Kanonikus alak: N = p₁^(k₁) · p₂^(k₂) · … (növekvő prímek hatványaiként).',
        'Szorzáskor az azonos prímek kitevőit összeadjuk; négyzetre emeléskor minden kitevő duplázódik.',
        'A | B akkor teljesül, ha A minden prímje megvan B-ben, legalább akkora kitevővel; osztáskor a kitevőket kivonjuk.',
      ],
    },
    {
      title: 'Az osztók száma',
      items: [
        'Képlet: d(N) = (k₁ + 1)(k₂ + 1)… — az 1-es kitevőkről se feledkezz meg!',
        'Pontosabban p²-nek 3, p^(k)-nak (k + 1) osztója van.',
        'Páratlan osztókhoz hagyd ki a 2-hatványokat a szorzatból.',
      ],
    },
    {
      title: 'Négyzet- és köbszámok',
      items: [
        'Négyzetszám: minden prím kitevője osztható 2-vel (páros).',
        'Köbszám: minden prím kitevője osztható 3-mal.',
        'Szorzóval felfelé, osztóval lefelé igazítjuk a kitevőket a legközelebbi jó többszörösre.',
      ],
    },
    {
      title: 'Záró nullák száma',
      items: [
        'Minden záró 0 egy 2 · 5 = 10 párból jön: záró nullák = min(2-esek száma, 5-ösök száma).',
        '1 · 2 · … · n szorzatban az 5-ösök számát számoljuk: minden 5-ös többszörös ad egyet, a 25 (= 5²) még egy extrát!',
      ],
    },
  ],
};
