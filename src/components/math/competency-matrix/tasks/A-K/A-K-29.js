export default {
  id: 'A-K-29',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'Fényképkeret területe',
      difficulty: 5,
      scenario: 'Egy téglalap alakú fényképkeret külső mérete **10 cm × 8 cm**. A közepén egy **6 cm × 4 cm**-es nyílás van a fényképnek.',
      question: 'Hány **cm²** a keret fa részének a területe?',
      visual: {
        type: 'figure',
        width: 12,
        height: 10,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [11, 1],
              [11, 9],
              [1, 9]
            ],
            fill: '#fde68a',
            stroke: '#92400e'
          },
          {
            kind: 'polygon',
            points: [
              [3, 3],
              [9, 3],
              [9, 7],
              [3, 7]
            ],
            fill: '#ffffff',
            stroke: '#92400e',
            label: 'fénykép'
          },
          {
            kind: 'dim',
            from: [1, 9],
            to: [11, 9],
            text: '10 cm',
            offset: 0.5
          },
          {
            kind: 'dim',
            from: [1, 1],
            to: [1, 9],
            text: '8 cm',
            offset: 0.7
          },
          {
            kind: 'dim',
            from: [3, 7],
            to: [9, 7],
            text: '6 cm',
            offset: 0.45
          },
          {
            kind: 'dim',
            from: [9, 3],
            to: [9, 7],
            text: '4 cm',
            offset: -0.65
          }
        ]
      },
      options: ['24 cm²', '48 cm²', '56 cm²', '80 cm²'],
      answer: '56 cm²',
      keywords: ['terület', 'téglalap', 'kivonás'],
      solution: `Számoljuk ki először a teljes külső téglalap, majd a belső nyílás területét!

- Külső téglalap: 10 · 8 = **80 cm²**
- Fénykép helye: 6 · 4 = **24 cm²**

A keret fa részének területe: 80 − 24 = **56 cm²**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '3.3',
      title: 'Képkeret — belső négyzettel',
      difficulty: 6,
      scenario: 'Egy **20 cm × 16 cm** képkeretben egy **14 cm × 10 cm** méretű kép található. A kép körüli keret területe?',
      question: 'Mekkora a keret területe?',
      visual: {
        type: 'rectangle',
        widthM: 20,
        heightM: 16,
        label: 'keret',
        fill: '#e0c8ff',
        unit: 'cm'
      },
      options: ['60 cm²', '120 cm²', '180 cm²', '240 cm²'],
      answer: '180 cm²',
      keywords: ['terület', 'különbség'],
      solution: '$T = 20 \\cdot 16 - 14 \\cdot 10 = 320 - 140 = \\mathbf{180}$ cm².'
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'Fa képkeret lakkozása',
      difficulty: 6,
      scenario: 'Egy **50 cm × 40 cm** külső méretű fa képkeret minden oldalon egyenletesen **5 cm** széles (a közepe üres téglalap). A keret **elejét és hátulját** is **két rétegben** lakkozzák. **1 dl** lakk **0,25 m²** felületre elegendő.',
      question: 'Hány **deciliter** lakk fogy el pontosan?',
      visual: {
        type: 'figure',
        width: 10,
        height: 7.5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [9, 1],
              [9, 6.6],
              [1, 6.6]
            ],
            fill: '#fde68a',
            stroke: '#92400e'
          },
          {
            kind: 'polygon',
            points: [
              [1.8, 1.8],
              [8.2, 1.8],
              [8.2, 5.8],
              [1.8, 5.8]
            ],
            fill: '#ffffff',
            stroke: '#92400e'
          },
          {
            kind: 'dim',
            from: [1, 6.6],
            to: [9, 6.6],
            text: '50 cm',
            offset: 0.45
          },
          {
            kind: 'dim',
            from: [1, 1],
            to: [1, 6.6],
            text: '40 cm',
            offset: 0.65
          },
          {
            kind: 'line',
            from: [8.2, 3.8],
            to: [9, 3.8],
            color: '#b91c1c',
            width: 2
          },
          {
            kind: 'text',
            at: [9.5, 3.8],
            text: '5 cm',
            size: 12,
            color: '#b91c1c'
          }
        ]
      },
      options: ['0,64 dl', '1,28 dl', '1,92 dl', '3,2 dl'],
      answer: '1,28 dl',
      keywords: ['téglalap', 'keretterület', 'mértékegység-átváltás'],
      solution: `**1. A belső nyílás méretei:** mindkét oldalból **kétszer** $5\\text{ cm}$-t kell levonni:
$(50 - 10) \\times (40 - 10) = 40\\text{ cm} \\times 30\\text{ cm}$.

**2. Egy oldal keretterülete:**
$T_1 = 50 \\cdot 40 - 40 \\cdot 30 = 2000 - 1200 = 800\\text{ cm}^2$.

**3. Eleje + hátulja, két rétegben:**
$T_{\\text{össz}} = 800 \\cdot 2 \\cdot 2 = 3200\\text{ cm}^2 = 0{,}32\\text{ m}^2$.

**4. Szükséges lakk:** $0{,}32 : 0{,}25 = \\mathbf{1{,}28\\text{ dl}}$.

*A 0,64 dl csak egy oldalra (vagy egy rétegre) elég, a 3,2 dl a teljes külső téglalapra számol, az 1,92 dl pedig a belső nyílás területével jön ki.*`
    }
  }
};
