export default {
  id: 'M-K-47',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.5',
      thinkingSub: '3.2',
      title: 'Padlószőnyeg az L-alakú szobába',
      difficulty: 7,
      scenario: 'A játszószoba L-alakú (lásd az ábrát). A teljes padlót szőnyeggel borítják be, amelynek **1 m²-e 300 Ft**-ba kerül.',
      question: 'Mennyibe kerül a padlószőnyeg az egész szobába?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 6,
          h: 5
        },
        cut: {
          w: 2,
          h: 2
        },
        unit: 'm'
      },
      options: ['6 600 Ft', '7 200 Ft', '7 800 Ft', '9 000 Ft'],
      answer: '7 800 Ft',
      keywords: ['terület', 'L-alak', 'költségszámítás'],
      solution: `Számoljuk ki az L-alakú szoba területét úgy, hogy a nagy téglalapból kivonjuk a hiányzó sarkot:
- Nagy téglalap: 6 · 5 = **30 m²**
- Hiányzó sarok: 2 · 2 = **4 m²**
- A szoba területe: 30 − 4 = **26 m²**

A szőnyeg teljes ára:
26 · 300 = **7 800 Ft**.

*Vigyázz: a 9 000 Ft a teljes 30 m² ára (a kivágott sarok nélkül), a 6 600 Ft pedig a kerületből számolt téves ár!*`
    },
    6: {
      contentSub: '1.2.5',
      thinkingSub: '3.2',
      title: 'Koordináta — háromszög területe',
      difficulty: 6,
      scenario: 'Egy háromszög csúcsai a koordináta-rendszerben: $A(0, 0)$, $B(6, 0)$, $C(0, 4)$.',
      question: 'Mekkora a háromszög **területe**?',
      visual: {
        type: 'coordinateGrid',
        caption: 'Háromszög csúcsai',
        points: [
          {
            x: 0,
            y: 0,
            label: 'A'
          },
          {
            x: 6,
            y: 0,
            label: 'B'
          },
          {
            x: 0,
            y: 4,
            label: 'C'
          }
        ],
        xRange: [-1, 8],
        yRange: [-1, 6]
      },
      options: ['6', '10', '12', '24'],
      answer: '12',
      keywords: ['terület', 'háromszög', 'koordináta'],
      solution: `Derékszögű háromszög, befogói $6$ és $4$.

$T = \\tfrac{1}{2} \\cdot 6 \\cdot 4 = \\mathbf{12}$ területegység.`
    },
    8: {
      contentSub: '1.2.5',
      thinkingSub: '3.2',
      title: 'Fürdőszoba burkolása — dobozok és vágási ráhagyás',
      difficulty: 6,
      scenario: 'Egy L alakú fürdőszoba padlóját (méretei az ábrán) **25 cm × 25 cm**-es járólapokkal burkolják. A vágási veszteség miatt a padló területéhez **10% tartalékot** számolnak hozzá. Egy dobozban **12 darab** járólap van, és csak egész dobozokat lehet vásárolni.',
      question: 'Legalább hány doboz járólapot kell megvásárolni?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 4,
          h: 3
        },
        cut: {
          w: 1,
          h: 1
        },
        unit: 'm'
      },
      options: ['15 doboz', '16 doboz', '17 doboz', '18 doboz'],
      answer: '17 doboz',
      keywords: ['terület', 'százalékszámítás', 'felfelé kerekítés'],
      solution: `**1. Padló területe:**
$$T = 4 \\cdot 3 - 1 \\cdot 1 = 12 - 1 = 11\\text{ m}^2.$$

**2. 10% vágási ráhagyással:**
$$T_{\\text{össz}} = 11 \\cdot 1{,}10 = 12{,}1\\text{ m}^2.$$

**3. Egy járólap területe és a szükséges lapszám:**
$$T_{\\text{lap}} = 0{,}25 \\cdot 0{,}25 = 0{,}0625\\text{ m}^2 \\quad (\\text{azaz } 1\\text{ m}^2\\text{-re } 16\\text{ lap kell}).$$
Szükséges lapok: $12{,}1 \\cdot 16 = 193{,}6 \\to$ legalább 194 lap.

**4. Dobozok száma:**
$$193{,}6 : 12 \\approx 16{,}13 \\to \\mathbf{17\\text{ doboz}}$$
(16 doboz csak $192$ lapot tartalmaz, ami nem elég).

*A 15 doboz a 10%-os ráhagyás kihagyásával ($176 : 12 = 14{,}67 \\to 15$), a 16 doboz lefelé kerekítéssel, a 18 doboz pedig a hiányzó $1 \\times 1$-es sarok figyelmen kívül hagyásával jön ki.*`
    }
  }
};
