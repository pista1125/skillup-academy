export default {
  id: 'H-K-47',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.2',
      thinkingSub: '3.6',
      title: 'Gyufaszál-háromszögek sora',
      difficulty: 6,
      scenario: 'Anna gyufaszálakból egymáshoz kapcsolódó háromszögeket rak ki. Az 1. háromszöghöz **3 gyufaszál** kell, minden további háromszöghöz viszont már csak **2 új gyufaszál** szükséges (2 háromszög: 5 szál; 3 háromszög: 7 szál).',
      question: 'Hány gyufaszál kell **10 egymáshoz kapcsolódó háromszög** kirakásához?',
      visual: {
        type: 'figure',
        width: 8,
        height: 3,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 0.7],
              [3, 0.7],
              [2, 2.3]
            ],
            fill: 'none',
            stroke: '#b45309'
          },
          {
            kind: 'polygon',
            points: [
              [3, 0.7],
              [4, 2.3],
              [2, 2.3]
            ],
            fill: 'none',
            stroke: '#b45309'
          },
          {
            kind: 'polygon',
            points: [
              [3, 0.7],
              [5, 0.7],
              [4, 2.3]
            ],
            fill: 'none',
            stroke: '#b45309'
          },
          {
            kind: 'text',
            at: [6.4, 1.5],
            text: '...',
            size: 20
          }
        ]
      },
      options: ['20 gyufaszál', '21 gyufaszál', '23 gyufaszál', '30 gyufaszál'],
      answer: '21 gyufaszál',
      keywords: ['mintázat', 'gyufaszál', 'adott sorszámú elem'],
      solution: `Az első háromszöghöz **3** gyufaszál kell, a maradék **9** háromszöghöz pedig egyenként **2** új gyufaszál:

3 + 9 · 2 = 3 + 18 = **21 gyufaszál**.

(Másképp: 1 induló gyufaszál, plusz minden háromszöghöz 2 új → 1 + 10 · 2 = 21.)

*Vigyázz: nem 10 · 3 = 30, mert a szomszédos háromszögek közös oldalán nem kell dupla gyufaszál!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Koncertjegyek — sorozat',
      difficulty: 6,
      scenario: 'Egy koncertre az első órában **30 jegy** kelt el, minden következő órában **10-zel több**. A jegypénztár **8 órát** működött.',
      question: 'Hány **jegy** kelt el összesen?',
      visual: {
        type: 'sequence',
        elements: ['30', '40', '50', '...', '100']
      },
      options: ['480', '500', '520', '560'],
      answer: '520',
      keywords: ['sorozat', 'összeg'],
      solution: '$a_8 = 30 + 7 \\cdot 10 = 100$. $S = \\dfrac{(30+100) \\cdot 8}{2} = \\mathbf{520}$.'
    },
    8: {
      contentSub: '2.4.2',
      thinkingSub: '3.2',
      title: 'Csökkenő sorozat első negatív tagja',
      difficulty: 5,
      scenario: 'Egy számtani sorozat első tagja $a_1 = 43$, különbsége $d = -4$, tehát a tagok négyesével csökkennek.',
      question: 'Hányadik tag az **első negatív** szám a sorozatban, és mennyi az értéke?',
      visual: {
        type: 'sequence',
        elements: ['43', '39', '35', '31', '…', '?']
      },
      options: ['11. tag, értéke −1', '12. tag, értéke −1', '12. tag, értéke −5', '13. tag, értéke −5'],
      answer: '12. tag, értéke −1',
      keywords: ['számtani sorozat', 'egyenlőtlenség', 'negatív számok'],
      solution: `A sorozat $n$-edik tagja:
$$a_n = 43 - 4(n - 1) = 47 - 4n.$$

Keressük a legkisebb olyan $n$ egész számot, amelyre $a_n < 0$:
$$47 - 4n < 0 \\implies 4n > 47 \\implies n > 11{,}75.$$

A legkisebb ilyen egész $n = \\mathbf{12}$.
Ekkor a tag értéke:
$$a_{12} = 47 - 4 \\cdot 12 = 47 - 48 = \\mathbf{-1}.$$

*(Ellenőrzés: $a_{11} = 3$, tehát a 11. tag még pozitív. A „11. tag, értéke −1” az $n - 1$ helyett $n$ használatából eredő tipikus hiba.)*`
    }
  }
};
