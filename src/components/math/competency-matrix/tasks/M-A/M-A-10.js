export default {
  id: 'M-A-10',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.1.1',
      thinkingSub: '2.1',
      title: 'Távolság a számegyenesen',
      difficulty: 3,
      scenario: 'A számegyenesen a **0** és a **200** közötti szakaszt **10 egyenlő részre** osztottuk.',
      question: 'Mennyivel nagyobb a **B** pontnál lévő szám az **A** pontnál lévő számnál?',
      visual: {
        type: 'numberLine',
        min: 0,
        max: 200,
        divisions: 10,
        labelEvery: 2,
        points: [
          {
            x: 60,
            label: 'A'
          },
          {
            x: 160,
            label: 'B'
          }
        ]
      },
      options: ['80 egységgel', '90 egységgel', '100 egységgel', '120 egységgel'],
      answer: '100 egységgel',
      keywords: ['számegyenes', 'beosztás', 'különbség'],
      solution: `Először nézzük meg, mennyit ér egy kis osztás:
200 : 10 = **20**.

- Az **A** pont a 3. osztásnál van: 3 · 20 = **60**.
- A **B** pont a 8. osztásnál van: 8 · 20 = **160**.

A különbségük: 160 − 60 = **100** (vagy 5 osztás · 20 = 100).`
    },
    6: {
      contentSub: '1.1.4',
      thinkingSub: '2.3',
      title: 'Tört számegyenesen',
      difficulty: 4,
      scenario: 'A számegyenesen 0 és 3 között 12 egyenlő részre van osztva.',
      question: 'Melyik pont jelöli a $\\tfrac{7}{4}$ tört értékét?',
      visual: {
        type: 'numberLine',
        min: 0,
        max: 3,
        divisions: 12,
        points: [
          {
            x: 1.25,
            label: 'P'
          },
          {
            x: 1.5,
            label: 'Q'
          },
          {
            x: 1.75,
            label: 'R'
          },
          {
            x: 2.25,
            label: 'S'
          }
        ]
      },
      options: ['P', 'Q', 'R', 'S'],
      answer: 'R',
      keywords: ['tört', 'számegyenes', 'egyenlő nevező'],
      solution: `**Tört elhelyezése:**

1. Közös nevezőre: $\\tfrac{7}{4} = \\tfrac{21}{12}$.
2. A 0-tól számított **21.** osztáspont, ami $\\tfrac{21}{12} = 1{,}75$.
3. Az **R pont** van $1{,}75$-nél → **R**.`
    },
    8: {
      contentSub: '1.1.1',
      thinkingSub: '2.2',
      title: 'Pontok a számegyenesen',
      difficulty: 4,
      scenario: 'A számegyenesen a **−2** és **2** közötti szakaszt **16** egyenlő részre osztották. Az $A$ és $B$ pontok a megjelölt osztáspontokon állnak.',
      question: 'Mennyi az $A$ és $B$ pontok számértékének **összege**?',
      visual: {
        type: 'numberLine',
        min: -2,
        max: 2,
        divisions: 16,
        labelEvery: 4,
        points: [
          {
            x: -1.25,
            label: 'A'
          },
          {
            x: 0.75,
            label: 'B'
          }
        ]
      },
      options: ['−2', '−0,5', '0,5', '2'],
      answer: '−0,5',
      keywords: ['számegyenes', 'racionális számok', 'negatív számok'],
      solution: `A teljes szakasz hossza $2 - (-2) = 4$ egység, ezt 16 részre osztották, tehát **1 osztás** $= 4 : 16 = 0{,}25$.

Leolvasás:
- $A$ a $-1$-től 1 osztással balra van: $A = -1{,}25$,
- $B$ a $0$-tól 3 osztással jobbra van: $B = 0{,}75$.

**Összeg:** $-1{,}25 + 0{,}75 = \\mathbf{-0{,}5}$.

*A 2 a két pont közötti távolság ($0{,}75 - (-1{,}25) = 2$), a −2 pedig a kivonásuk ($-1{,}25 - 0{,}75$).*`
    }
  }
};
