export default {
  id: 'H-K-46',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Kockapiramis építése',
      difficulty: 5,
      scenario: 'Dani építőkockákból piramist épít. A legalsó sorba **12 kockát** tesz, és minden felsőbb sorba **2-vel kevesebbet** rak, egészen addig, amíg a legfelső sorban már csak **2 kocka** van.',
      question: 'Hány építőkockából áll a teljes piramis?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 12
          },
          {
            label: '2. sor',
            count: 10
          },
          {
            label: '3. sor',
            count: 8
          },
          {
            label: '4. sor',
            count: 6
          }
        ]
      },
      options: ['36 kocka', '40 kocka', '42 kocka', '48 kocka'],
      answer: '42 kocka',
      keywords: ['sorozat összege', 'mintázat', 'építőkocka'],
      solution: `Az ábra az első 4 sort mutatja, de a piramis még 2 sorral folytatódik (4 kocka és 2 kocka).

Mind a 6 sor együtt:
12 + 10 + 8 + 6 + 4 + 2.

Párosítva:
- 12 + 2 = 14
- 10 + 4 = 14
- 8 + 6 = 14

3 · 14 = **42 kocka**.

*Vigyázz: a 36 kocka csak az ábrán látható 4 sor összege — a hiányzó 4-es és 2-es sort is hozzá kell adni!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Építkezés — kőrakás',
      difficulty: 6,
      scenario: 'Egy falnak az alsó sorába **28 kő** fér, minden felsőbb sorba **2-vel kevesebb**. A fal **12 sor** magas.',
      question: 'Hány **kő** kell összesen?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            count: 28,
            label: '1. sor'
          },
          {
            count: 26,
            label: '2. sor'
          },
          {
            count: 24,
            label: '3. sor'
          },
          {
            count: 22,
            label: '...'
          }
        ]
      },
      options: ['192', '198', '204', '210'],
      answer: '204',
      keywords: ['sorozat', 'összeg'],
      solution: '$a_{12} = 28 - 11 \\cdot 2 = 6$. $S = \\dfrac{(28+6) \\cdot 12}{2} = \\mathbf{204}$.'
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '3.6',
      title: 'Díszfal téglapiramisa — hány teljes sor?',
      difficulty: 6,
      scenario: 'Egy kerti díszfalhoz trapéz alakban raknak ki téglákat: a legfelső sorban **5 tégla** van, a 2. sorban **7**, a 3. sorban **9**, és minden lejjebb lévő sorban **2 téglával több**, mint a felette lévőben. Összesen **115 darab** tégla áll rendelkezésre.',
      question: 'Legfeljebb hány teljes sort tudnak kirakni, és hány tégla marad ki?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 5
          },
          {
            label: '2. sor',
            count: 7
          },
          {
            label: '3. sor',
            count: 9
          },
          {
            label: '4. sor',
            count: 11
          }
        ]
      },
      options: [
        '7 teljes sor, 38 tégla marad',
        '8 teljes sor, 17 tégla marad',
        '8 teljes sor, 19 tégla marad',
        '9 teljes sor, 2 tégla marad'
      ],
      answer: '8 teljes sor, 19 tégla marad',
      keywords: ['számtani sorozat', 'összeg', 'maradék'],
      solution: `A sorok téglaszáma: $a_k = 5 + 2(k - 1) = 2k + 3$.

Az első $n$ sorhoz szükséges téglák száma:
$$S_n = \\frac{(5 + 2n + 3) \\cdot n}{2} = n(n + 4).$$

Próbáljuk ki a sorok számát:
- $n = 7$: $7 \\cdot 11 = 77$ tégla,
- $n = 8$: $8 \\cdot 12 = 96$ tégla ($\\le 115$),
- $n = 9$: $9 \\cdot 13 = 117$ tégla ($> 115$, a 9. sorhoz 2 tégla hiányzik!).

Így legfeljebb **8 teljes sor** rakható ki, és $115 - 96 = \\mathbf{19}$ tégla marad ki.

*A 9. sor nem fejezhető be, mert a 117-hez 2 tégla hiányzik — nem marad ki 2 tégla!*`
    }
  }
};
