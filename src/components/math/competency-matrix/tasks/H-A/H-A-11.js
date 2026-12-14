export default {
  id: 'H-A-11',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '2.3',
      title: 'Gondoltam egy számra',
      difficulty: 3,
      scenario: 'Nóri gondolt egy számra, megszorozta **3-mal**, majd hozzáadott **14-et**, és így **50-et** kapott.',
      question: 'Melyik szám áll a **□** helyén?',
      visual: {
        type: 'formula',
        formula: '3 · □ + 14 = 50'
      },
      options: ['12', '16', '18', '36'],
      answer: '12',
      keywords: ['nyitott mondat', 'visszafelé számolás', 'gondoltam egy számra'],
      solution: `Csináljuk visszafelé a műveleteket!

1. A +14 ellentéte a −14:
   50 − 14 = **36** (ennyi a 3 · □)
2. A ·3 ellentéte a :3:
   36 : 3 = **12**

*Ellenőrzés: 3 · 12 + 14 = 36 + 14 = 50. Igaz!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '2.3',
      title: 'Ismeretlen szám',
      difficulty: 4,
      scenario: 'Gondoltam egy számra. Ha **megszorzom 4-gyel** és **hozzáadok 7-et**, az eredmény **35** lesz.',
      question: 'Melyik számra gondoltam?',
      visual: {
        type: 'formula',
        formula: '4 · x + 7 = 35',
        variables: [
          {
            name: 'x',
            desc: 'a gondolt szám'
          }
        ]
      },
      options: ['5', '7', '8', '10'],
      answer: '7',
      keywords: ['egyenlet', 'megoldás'],
      solution: `**Egyenlet megoldása:**

$4x + 7 = 35$

$4x = 35 - 7 = 28$

$x = 28 / 4 = \\mathbf{7}$.

Ellenőrzés: $4 \\cdot 7 + 7 = 28 + 7 = 35$ ✓`
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '2.3',
      title: 'Gondoltam egy számot — egyenlet',
      difficulty: 4,
      scenario: 'Dávid gondolt egy számra. A szám háromszorosából levont 7-et, majd az eredményt elosztotta 2-vel. Így pontosan ugyanannyit kapott, mintha az eredeti számhoz 4-et adott volna.',
      question: 'Melyik számra gondolt Dávid?',
      visual: {
        type: 'formula',
        formula: '(3x − 7) : 2 = x + 4',
        variables: [
          {
            name: 'x',
            desc: 'a gondolt szám'
          }
        ]
      },
      options: ['11', '15', '17', '19'],
      answer: '15',
      keywords: ['elsőfokú egyenlet', 'egyenletmegoldás'],
      solution: `Szorozzuk meg az egyenlet mindkét oldalát 2-vel:
$$3x - 7 = 2 \\cdot (x + 4)$$
$$3x - 7 = 2x + 8$$
$$x = 8 + 7 = \\mathbf{15}.$$

Ellenőrzés: $(3 \\cdot 15 - 7) : 2 = 38 : 2 = 19$, és $15 + 4 = 19$.

*A 11 akkor jön ki, ha a jobb oldalon csak az $x$-et szorozzuk 2-vel ($2x + 4$), a 4-et pedig elfelejtjük megszorozni.*`
    }
  }
};
