export default {
  id: 'M-A-36',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.5',
      thinkingSub: '2.4',
      title: 'Festék a gyerekszobába',
      difficulty: 5,
      scenario: 'A gyerekszoba egyik fala **5 m** hosszú és **3 m** magas. Egy doboz festék **4 m²** fal befestésére elég.',
      question: 'Legalább hány doboz festéket kell venni, hogy az egész falat befesthessék?',
      visual: {
        type: 'rectangle',
        widthM: 5,
        heightM: 3,
        label: 'gyerekszoba fala',
        fill: '#e0f2fe',
        unit: 'm'
      },
      options: ['3 doboz', '4 doboz', '5 doboz', '6 doboz'],
      answer: '4 doboz',
      keywords: ['terület', 'maradékos osztás', 'téglalap'],
      solution: `Először számoljuk ki a fal területét:

- fal területe: 5 · 3 = **15 m²**
- hány doboz kell: 15 : 4 = **3 doboz**, és még **3 m²** marad befestetlenül

Mivel 3 doboz csak 12 m²-re elég, meg kell venni a 4. dobozt is: **4 doboz** kell.

*Vigyázz: ilyenkor felfelé kell kerekíteni, mert a maradék falrészhez is kell festék!*`
    },
    6: {
      contentSub: '1.2.5',
      thinkingSub: '2.3',
      title: 'Szoba festése — 4×3 m',
      difficulty: 4,
      scenario: 'Egy **4 m × 3 m** mennyezetet festünk. Egy doboz festék **6 m²**-re elég.',
      question: 'Legkevesebb **hány doboz** festékre van szükség?',
      visual: {
        type: 'rectangle',
        widthM: 4,
        heightM: 3,
        label: 'Mennyezet',
        fill: '#fef3c7',
        unit: 'm'
      },
      options: ['1 doboz', '2 doboz', '3 doboz', '4 doboz'],
      answer: '2 doboz',
      keywords: ['terület', 'osztás'],
      solution: 'Terület: $4 \\cdot 3 = 12$ m². Doboz: $\\lceil 12/6 \\rceil = 2$.'
    },
    8: {
      contentSub: '1.2.5',
      thinkingSub: '2.4',
      title: 'Szoba falainak festése — vödrök száma',
      difficulty: 6,
      scenario: 'Egy téglalap alaprajzú szoba **5 m** hosszú, **4 m** széles és **2,8 m** magas. A **négy oldalfalat** (a mennyezetet nem) kifestik. Az ajtó és az ablak együttes felülete **6,4 m²**, ezeket nem festik. Egy vödör festék **12 m²** felületre elegendő, és csak egész vödör vásárolható.',
      question: 'Legalább hány vödör festéket kell vásárolni?',
      visual: {
        type: 'table',
        caption: 'A festendő szoba adatai',
        headers: ['Adat', 'Érték'],
        rows: [
          ['Szoba alapterülete', '5 m × 4 m'],
          ['Belmagasság', '2,8 m'],
          ['Ajtó és ablak (nem festendő)', '6,4 m²'],
          ['1 vödör kiadóssága', '12 m²']
        ]
      },
      options: ['3 vödör', '4 vödör', '5 vödör', '6 vödör'],
      answer: '4 vödör',
      keywords: ['oldalfelület', 'terület', 'felfelé kerekítés', 'valós helyzet'],
      solution: `**A szoba kerülete:** $K = 2 \\cdot (5 + 4) = 18$ m.

**A négy oldalfal teljes felülete:**
$$A_{\\text{fal}} = 18 \\cdot 2{,}8 = 50{,}4\\text{ m}^2$$

**Festendő felület** (nyílászárók levonásával):
$$A = 50{,}4 - 6{,}4 = 44\\text{ m}^2$$

**Szükséges vödrök száma:**
$$44 : 12 = 3{,}67 \\implies \\mathbf{4}\\text{ vödör}$$

*A 3 vödör csak $36\\text{ m}^2$-re lenne elég, ezért a valóság miatt felfelé kell kerekíteni. Az 5 vödör akkor jön ki, ha elfelejtjük levonni a nyílászárókat ($50{,}4 : 12 = 4{,}2 \\to 5$).*`
    }
  }
};
