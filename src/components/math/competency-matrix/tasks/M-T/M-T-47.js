export default {
  id: 'M-T-47',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.1.3',
      thinkingSub: '1.1',
      title: 'Helyi érték — 4 725',
      difficulty: 2,
      scenario: 'Nézd meg a **4 725** számot a helyiérték-táblázatban!',
      question: 'Mennyi a **7-es** számjegy értéke ebben a számban?',
      visual: {
        type: 'table',
        caption: 'Helyiérték-táblázat',
        headers: ['Ezres (E)', 'Százas (Sz)', 'Tízes (T)', 'Egyes (e)'],
        rows: [
          ['4', '7', '2', '5']
        ]
      },
      options: ['a 7', 'a 70', 'a 700', 'a 7 000'],
      answer: 'a 700',
      keywords: ['helyi érték', 'százas'],
      solution: `A 7-es számjegy a **százasok** helyén áll, ezért 7 százast ér:

7 · 100 = **700**.`
    },
    6: {
      contentSub: '1.1.3',
      thinkingSub: '1.1',
      title: 'Helyi érték — 3482',
      difficulty: 2,
      scenario: 'Figyeld meg a **3482** szám jegyeit.',
      question: 'Melyik helyi értéken áll a **4**-as?',
      visual: {
        type: 'table',
        caption: 'Helyi értékek',
        headers: ['TezrEk', 'Ezrek', 'Százasok', 'Tízesek', 'Egyesek'],
        rows: [
          ['0', '3', '4', '8', '2']
        ]
      },
      options: ['egyesek', 'tízesek', 'százasok', 'századok'],
      answer: 'századok',
      keywords: ['helyi érték'],
      solution: 'A **4** a **századok** helyén áll.'
    },
    8: {
      contentSub: '1.1.3',
      thinkingSub: '1.2',
      title: 'Föld–Hold távolság normálalakban',
      difficulty: 2,
      scenario: 'A Föld és a Hold átlagos távolsága körülbelül **384 000 km**.',
      question: 'Melyik ennek a számnak a helyes **normálalakja**?',
      options: ['38,4 · 10⁴', '3,84 · 10⁵', '3,84 · 10⁶', '0,384 · 10⁶'],
      answer: '3,84 · 10⁵',
      keywords: ['normálalak', 'hatvány', 'helyi érték'],
      solution: `Normálalakban a számot $a \\cdot 10^n$ alakba írjuk, ahol $1 \\le a < 10$.

A $384\\,000$-ben a tizedesvesszőt 5 helyi értékkel balra toljuk:
$$384\\,000 = \\mathbf{3{,}84 \\cdot 10^5}$$

*A $38{,}4 \\cdot 10^4$ és a $0{,}384 \\cdot 10^6$ értéke ugyanakkora, de nem normálalak, mert az első tényező nem 1 és 10 közé esik.*`
    }
  }
};
