export default {
  id: 'M-K-27',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Társasjáték ára kétszer változik',
      difficulty: 4,
      scenario: 'Zsombor **5 000 Ft**-ot gyűjtött egy társasjátékra, amely eredetileg **4 800 Ft**-ba került. Hétfőn **650 Ft**-tal megemelték az árát, majd pénteken **900 Ft**-tal olcsóbb lett.',
      question: 'Mennyi pénze marad Zsombornak, ha pénteken megveszi a játékot?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Eredeti ár',
            formula: '4 800 Ft'
          },
          {
            label: 'Hétfői változás',
            formula: '+ 650 Ft'
          },
          {
            label: 'Pénteki akció',
            formula: '− 900 Ft'
          }
        ]
      },
      options: ['200 Ft', '250 Ft', '450 Ft', '700 Ft'],
      answer: '450 Ft',
      keywords: ['árváltozás', 'összeadás', 'kivonás'],
      solution: `Számoljuk ki a játék pénteki árát lépésenként:
- Hétfőn: 4 800 + 650 = **5 450 Ft**
- Pénteken: 5 450 − 900 = **4 550 Ft**

Zsombor 5 000 Ft-ból fizet, így marad:
5 000 − 4 550 = **450 Ft**.

*Vigyázz: a 250 Ft csak az emelés és az akció különbsége (900 − 650), de Zsombornak eleve 200 Ft-tal több pénze volt az eredeti árnál!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '3.2',
      title: 'Áremelés-csökkentés',
      difficulty: 7,
      scenario: 'Egy termék ára **80 Ft**. Először **25%-kal emelik**, majd az új árból **30%-ot levonnak**.',
      question: 'Mennyi a végső ár?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kiinduló ár',
            formula: '80 Ft'
          },
          {
            label: '1. lépés',
            formula: 'emelés: + 25%'
          },
          {
            label: '2. lépés',
            formula: 'az új árból: − 30%'
          }
        ]
      },
      options: ['60 Ft', '70 Ft', '76 Ft', '80 Ft'],
      answer: '70 Ft',
      keywords: ['százalékszámítás', 'több lépés'],
      solution: `1. lépés: a 25%-os emelés után az ár $80 \\cdot 1{,}25 = 100$ Ft.
2. lépés: a 30%-os csökkentés után $100 \\cdot 0{,}70 =$ **70 Ft**.

*Vigyázz: a két változás nem „oltja ki” egymást (+25% − 30% nem −5%), mert a második százalék már az új, 100 Ft-os árra vonatkozik. Ezért nem 76 Ft a válasz.*`
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Kerti kőpillérek — hány raklap tégla kell?',
      difficulty: 6,
      scenario: 'Gáborék kertkapujához **két** egyforma, **2,4 m** magas, belül üreges téglapillért építenek. Az ábra mutatja egy sor felülnézetét (**6 darab** azonos dísztégla) és az első négy sor oldalnézetét. Egy tégla **7,5 cm** magas (a habarcs vastagságát elhanyagoljuk). Egy raklapon **120 darab** tégla van, és a raklapok nem bonthatók meg.',
      question: 'Legalább hány raklap dísztéglát kell megvásárolni a két pillérhez együtt?',
      visual: {
        type: 'figure',
        width: 11,
        height: 5.4,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0.8, 3.6],
              [2.3, 3.6],
              [2.3, 4.3],
              [0.8, 4.3]
            ],
            fill: '#fed7aa',
            stroke: '#9a3412'
          },
          {
            kind: 'polygon',
            points: [
              [2.3, 3.6],
              [3.8, 3.6],
              [3.8, 4.3],
              [2.3, 4.3]
            ],
            fill: '#fed7aa',
            stroke: '#9a3412'
          },
          {
            kind: 'polygon',
            points: [
              [0.8, 1.4],
              [2.3, 1.4],
              [2.3, 2.1],
              [0.8, 2.1]
            ],
            fill: '#fed7aa',
            stroke: '#9a3412'
          },
          {
            kind: 'polygon',
            points: [
              [2.3, 1.4],
              [3.8, 1.4],
              [3.8, 2.1],
              [2.3, 2.1]
            ],
            fill: '#fed7aa',
            stroke: '#9a3412'
          },
          {
            kind: 'polygon',
            points: [
              [0.8, 2.1],
              [1.5, 2.1],
              [1.5, 3.6],
              [0.8, 3.6]
            ],
            fill: '#fdba74',
            stroke: '#9a3412'
          },
          {
            kind: 'polygon',
            points: [
              [3.1, 2.1],
              [3.8, 2.1],
              [3.8, 3.6],
              [3.1, 3.6]
            ],
            fill: '#fdba74',
            stroke: '#9a3412'
          },
          {
            kind: 'text',
            at: [2.3, 0.7],
            text: 'Egy sor felülnézete (6 db)',
            size: 12
          },
          {
            kind: 'polygon',
            points: [
              [6.2, 1.4],
              [8.8, 1.4],
              [8.8, 2.1],
              [6.2, 2.1]
            ],
            fill: '#fed7aa',
            stroke: '#9a3412'
          },
          {
            kind: 'polygon',
            points: [
              [6.2, 2.1],
              [8.8, 2.1],
              [8.8, 2.8],
              [6.2, 2.8]
            ],
            fill: '#fdba74',
            stroke: '#9a3412'
          },
          {
            kind: 'polygon',
            points: [
              [6.2, 2.8],
              [8.8, 2.8],
              [8.8, 3.5],
              [6.2, 3.5]
            ],
            fill: '#fed7aa',
            stroke: '#9a3412'
          },
          {
            kind: 'polygon',
            points: [
              [6.2, 3.5],
              [8.8, 3.5],
              [8.8, 4.2],
              [6.2, 4.2]
            ],
            fill: '#fdba74',
            stroke: '#9a3412'
          },
          {
            kind: 'line',
            from: [7.5, 1.4],
            to: [7.5, 2.1],
            color: '#9a3412',
            width: 1.5
          },
          {
            kind: 'line',
            from: [7.5, 2.8],
            to: [7.5, 3.5],
            color: '#9a3412',
            width: 1.5
          },
          {
            kind: 'dim',
            from: [8.8, 1.4],
            to: [8.8, 2.1],
            text: '7,5 cm',
            offset: -0.9
          },
          {
            kind: 'text',
            at: [7.5, 4.7],
            text: 'Teljes magasság: 2,4 m',
            size: 12,
            color: '#1e40af'
          },
          {
            kind: 'text',
            at: [7.5, 0.7],
            text: 'Első 4 sor oldalnézete',
            size: 12
          }
        ]
      },
      options: ['2 raklap', '3 raklap', '4 raklap', '5 raklap'],
      answer: '4 raklap',
      keywords: ['raklap', 'felfelé kerekítés', 'mértékegység-átváltás'],
      solution: `**Mértékegység-átváltás:** $2{,}4\\text{ m} = 240\\text{ cm}$.

**Sorok száma egy pillérben:** $240 : 7{,}5 = 32\\text{ sor}$.

**Szükséges téglák száma:**
- egy pillérhez: $32 \\cdot 6 = 192\\text{ db}$,
- két pillérhez: $2 \\cdot 192 = 384\\text{ db}$.

**Raklapok száma:** $384 : 120 = 3{,}2$. Mivel a raklap nem bontható meg, felfelé kell kerekíteni: **4 raklap** szükséges.

*A 3 raklap lefelé kerekítés (csak 360 tégla lenne, ami nem elég); a 2 raklap akkor adódik, ha csak egyetlen pillérrel számolunk ($192 : 120 = 1{,}6 \\to 2$).*`
    }
  }
};
