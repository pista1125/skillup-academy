export default {
  id: 'M-K-20',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '3.6',
      title: 'Három testvér életkora',
      difficulty: 7,
      scenario: 'Gergő, Anna és a kisöccsük, Marci életkorának összege **31 év**. Anna **3 évvel idősebb** Marcinál, Gergő pedig **kétszer annyi idős**, mint Marci.',
      question: 'Hány éves **Gergő**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Marci',
            formula: 'legfiatalabb'
          },
          {
            label: 'Anna',
            formula: 'Marcinál 3 évvel idősebb'
          },
          {
            label: 'Gergő',
            formula: 'Marci korának kétszerese'
          }
        ]
      },
      options: ['7 éves', '10 éves', '14 éves', '16 éves'],
      answer: '14 éves',
      keywords: ['életkor', 'rész-egész', 'logikai számolás'],
      solution: `Képzeljük el, hogy Anna is pont annyi idős lenne, mint Marci (3 évvel fiatalabb). Akkor a három kor összege: 31 − 3 = **28 év** lenne.

Így Marci 1 rész, Anna 1 rész, Gergő pedig 2 rész — összesen **4 egyenlő rész** tesz ki 28 évet.
- 1 rész (Marci kora): 28 : 4 = **7 év**.
- Anna kora: 7 + 3 = **10 év**.
- Gergő kora: 2 · 7 = **14 év**.

Ellenőrzés: 7 + 10 + 14 = 31 év!

*Vigyázz: a 7 év Marci kora, a kérdés viszont Gergőt kérdezi!*`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Egyenlet — testvérek kora',
      difficulty: 6,
      scenario: 'Anna most **8 éves**, testvére Bence **4 éves**. Minden évben mindketten 1 évet öregednek.',
      question: 'Hány év múlva lesz Anna kora **Bence korának 1,5-szerese**?',
      visual: {
        type: 'formula',
        formula: '8 + x = 1.5 · (4 + x)',
        variables: [
          {
            name: 'x',
            desc: 'eltelt évek'
          }
        ]
      },
      options: ['2', '4', '6', '8'],
      answer: '4',
      keywords: ['egyenlet', 'életkor'],
      solution: `$8 + x = 1{,}5 \\cdot (4 + x)$

$8 + x = 6 + 1{,}5x$

$2 = 0{,}5x \\Rightarrow x = \\mathbf{4}$ év.`
    },
    8: {
      contentSub: '1.2.3',
      thinkingSub: '3.2',
      title: 'Falfesték keverése két réteghez',
      difficulty: 5,
      scenario: 'Egy szoba falához a világoskék festéket három összetevőből keverik **1 : 3 : 2** arányban (kék pigment : fehér alapozó : víz). Egy liter kész festékkeverék **6 m²** falfelület egyszeri lefestésére elegendő. Egy **54 m²**-es falfelületet **két rétegben** kell lefesteni.',
      question: 'Hány liter fehér alapozóra van szükség a teljes munkához?',
      visual: {
        type: 'recipe',
        servingsOriginal: 1,
        ingredients: [
          {
            name: 'Kék pigment',
            amount: 1,
            unit: 'rész'
          },
          {
            name: 'Fehér alapozó',
            amount: 3,
            unit: 'rész'
          },
          {
            name: 'Víz',
            amount: 2,
            unit: 'rész'
          }
        ],
        highlight: 'Fehér alapozó'
      },
      options: ['4,5 liter', '6 liter', '9 liter', '10,8 liter'],
      answer: '9 liter',
      keywords: ['arányszámítás', 'arányos osztás', 'terület'],
      solution: `1. **Kétszer festendő felület:**
   $$54 \\cdot 2 = 108 \\text{ m}^2.$$
2. **Szükséges festékkeverék:**
   $$108 : 6 = 18 \\text{ liter.}$$
3. **Arányos osztás ($1 : 3 : 2$):**
   Összesen $1 + 3 + 2 = 6$ rész, tehát $1$ rész $= 18 : 6 = 3$ liter.
   A fehér alapozó $3$ rész:
   $$3 \\cdot 3 = \\mathbf{9 \\text{ liter.}}$$

*A 4,5 liter csak egyetlen réteggel számol; a 6 liter a víz mennyisége (2 rész); a 10,8 liter pedig 5 részre osztásból adódik.*`
    }
  }
};
