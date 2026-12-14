export default {
  id: 'A-K-43',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '3.2',
      title: 'Kockaháló kerülete',
      difficulty: 6,
      scenario: 'Egy **3 cm élű** kockának lerajzoltuk a kereszt alakú hálóját, amely 6 egyforma négyzetből áll.',
      question: 'Hány **cm** ennek a kiterített hálónak a **kerülete** (a külső körvonala)?',
      visual: {
        type: 'figure',
        width: 5,
        height: 6,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2, 4],
              [3, 4],
              [3, 5],
              [2, 5]
            ],
            fill: '#fef3c7'
          },
          {
            kind: 'polygon',
            points: [
              [1, 3],
              [2, 3],
              [2, 4],
              [1, 4]
            ],
            fill: '#fef3c7'
          },
          {
            kind: 'polygon',
            points: [
              [2, 3],
              [3, 3],
              [3, 4],
              [2, 4]
            ],
            fill: '#fef3c7'
          },
          {
            kind: 'polygon',
            points: [
              [3, 3],
              [4, 3],
              [4, 4],
              [3, 4]
            ],
            fill: '#fef3c7'
          },
          {
            kind: 'polygon',
            points: [
              [2, 2],
              [3, 2],
              [3, 3],
              [2, 3]
            ],
            fill: '#fef3c7'
          },
          {
            kind: 'polygon',
            points: [
              [2, 1],
              [3, 1],
              [3, 2],
              [2, 2]
            ],
            fill: '#fef3c7'
          },
          {
            kind: 'dim',
            from: [2, 5],
            to: [3, 5],
            text: '3 cm',
            offset: 0.4
          }
        ]
      },
      options: ['36 cm', '42 cm', '48 cm', '54 cm'],
      answer: '42 cm',
      keywords: ['kockaháló', 'kerület', 'négyzet'],
      solution: `Számoljuk meg, hány darab **3 cm-es** szakasz alkotja a háló külső határát!

Körbehaladva a külső körvonalon pontosan **14 négyzetoldalt** számolhatunk meg (a belső közös vonalak nem számítanak bele a kerületbe).

A háló kerülete: 14 · 3 = **42 cm**.

*Vigyázz: a 36 cm a kocka 12 élének az összege, az 54 cm² pedig a háló területe lenne!*`
    },
    6: {
      contentSub: '3.2.1',
      thinkingSub: '3.3',
      title: 'Háló területe → felszín',
      difficulty: 6,
      scenario: 'Egy kocka hálóját lerajzoltuk, területe **54 cm²**.',
      question: 'Mekkora a kocka **éle**?',
      visual: {
        type: 'cubeNets'
      },
      options: ['2 cm', '3 cm', '6 cm', '9 cm'],
      answer: '3 cm',
      keywords: ['felszín', 'háló'],
      solution: `Háló területe = felszín: $6a^2 = 54$.

$a^2 = 9 \\Rightarrow a = \\mathbf{3}$ cm.`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Kockahálóból térfogat',
      difficulty: 4,
      scenario: 'Egy kartonlapból kivágták egy zárt kocka teljes kiterített hálóját, amelynek területe **294 cm²**. A hálóból összehajtott, vízhatlan kockát színültig töltik vízzel.',
      question: 'Hány **milliliter** víz fér a kockába? ($1\\text{ cm}^3 = 1\\text{ ml}$)',
      visual: {
        type: 'figure',
        width: 7,
        height: 5.5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [2.5, 4],
              [3.5, 4],
              [3.5, 5],
              [2.5, 5]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'polygon',
            points: [
              [1.5, 3],
              [2.5, 3],
              [2.5, 4],
              [1.5, 4]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'polygon',
            points: [
              [2.5, 3],
              [3.5, 3],
              [3.5, 4],
              [2.5, 4]
            ],
            fill: '#bfdbfe',
            stroke: '#1e40af'
          },
          {
            kind: 'polygon',
            points: [
              [3.5, 3],
              [4.5, 3],
              [4.5, 4],
              [3.5, 4]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'polygon',
            points: [
              [2.5, 2],
              [3.5, 2],
              [3.5, 3],
              [2.5, 3]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'polygon',
            points: [
              [2.5, 1],
              [3.5, 1],
              [3.5, 2],
              [2.5, 2]
            ],
            fill: '#dbeafe',
            stroke: '#1e40af'
          },
          {
            kind: 'text',
            at: [3.5, 0.4],
            text: 'Teljes háló területe: A = 294 cm²',
            size: 12,
            color: '#334155'
          }
        ]
      },
      options: ['34,3 ml', '49 ml', '294 ml', '343 ml'],
      answer: '343 ml',
      keywords: ['kocka', 'felszín', 'térfogat', 'háló'],
      solution: `**1. Egy lap területe:** a kocka hálója 6 egybevágó négyzetből áll:
$a^2 = 294 : 6 = 49\\text{ cm}^2$.

**2. A kocka élhossza:**
$a = \\sqrt{49} = 7\\text{ cm}$.

**3. A kocka térfogata (űrtartalma):**
$V = a^3 = 7^3 = 343\\text{ cm}^3 = \\mathbf{343\\text{ ml}}$.

*A 49 ml csak egyetlen lap területe, a 34,3 ml pedig 10-es váltószám-tévesztésből származik.*`
    }
  }
};
