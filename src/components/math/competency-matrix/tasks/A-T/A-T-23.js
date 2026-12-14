export default {
  id: 'A-T-23',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '1.4',
      title: 'Négyzet alakú fénykép területe',
      difficulty: 1,
      scenario: 'Egy négyzet alakú fénykép minden oldala **7 cm** hosszú.',
      question: 'Mekkora a fénykép **területe**?',
      visual: {
        type: 'rectangle',
        widthM: 7,
        heightM: 7,
        unit: 'cm',
        label: 'fénykép',
        fill: '#e0e7ff'
      },
      options: ['14 cm²', '28 cm²', '42 cm²', '49 cm²'],
      answer: '49 cm²',
      keywords: ['terület', 'négyzet'],
      solution: `A négyzet területéhez összeszorozzuk két oldalát:

7 · 7 = **49 cm²**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '1.1',
      title: 'Négyzet területe — fénykép',
      difficulty: 1,
      scenario: 'Egy négyzet alakú fénykép oldala **12 cm**.',
      question: 'Mekkora a fénykép **területe**?',
      visual: {
        type: 'rectangle',
        widthM: 12,
        heightM: 12,
        label: 'foto',
        fill: '#e0c8ff',
        unit: 'cm'
      },
      options: ['24 cm²', '48 cm²', '120 cm²', '144 cm²'],
      answer: '144 cm²',
      keywords: ['terület', 'négyzet'],
      solution: '$T = a^2 = 12^2 = \\mathbf{144}$ cm².'
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '1.4',
      title: 'Háromszög alapú sátor térfogata',
      difficulty: 4,
      scenario: 'Egy háromszög alapú hasáb alakú sátor elülső háromszögének alapja **4 m**, magassága **2,5 m**. A sátor hossza **3 m**.',
      question: 'Mekkora a sátor belső térfogata?',
      visual: {
        type: 'triPrism',
        baseLabel: '4 m',
        heightLabel: '2,5 m',
        lengthLabel: '3 m'
      },
      options: ['12 m³', '15 m³', '20 m³', '30 m³'],
      answer: '15 m³',
      keywords: ['háromszög alapú hasáb', 'térfogat'],
      solution: `Először kiszámítjuk a háromszög alaplap területét:
$T_{\\text{alap}} = \\dfrac{4 \\cdot 2{,}5}{2} = \\dfrac{10}{2} = 5$ m².

A hasáb térfogata:
$V = T_{\\text{alap}} \\cdot h = 5 \\cdot 3 = \\mathbf{15}$ m³.

*A 30 m³ akkor jön ki, ha a háromszög területénél elfelejtjük a 2-vel való osztást.*`
    }
  }
};
