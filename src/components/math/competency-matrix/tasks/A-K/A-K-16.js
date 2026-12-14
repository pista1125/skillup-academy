export default {
  id: 'A-K-16',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '3.6',
      title: 'Melyik hajó ér hamarabb a kincshez?',
      difficulty: 6,
      scenario: 'Két hajó indul egyszerre a **K** kincses szigetre: az **A** hajó (piros pont) és a **B** szigetnél várakozó hajó. Mindkettő csak a rácsvonalakon haladhat, és 1 rácsnyi út **10 perc** hajózás.',
      question: 'Hány perccel **hamarabb** ér a K szigetre a közelebbi hajó?',
      visual: {
        type: 'treasureMap',
        gridW: 10,
        gridH: 7,
        start: {
          label: 'A',
          x: 1,
          y: 1
        },
        islands: [
          {
            label: 'B',
            x: 4,
            y: 6
          },
          {
            label: 'K',
            x: 9,
            y: 4
          }
        ]
      },
      options: ['30 perccel', '40 perccel', '50 perccel', '70 perccel'],
      answer: '40 perccel',
      keywords: ['térkép', 'útvonal', 'időszámítás'],
      solution: `Számoljuk ki mindkét hajó legrövidebb útját a K(9; 4) szigetig!

- **A hajó** az (1; 1) pontról: keletre 9 − 1 = 8, északra 4 − 1 = 3 → összesen 8 + 3 = **11 rács** → 11 · 10 = **110 perc**.
- **B hajó** a (4; 6) pontról: keletre 9 − 4 = 5, délre 6 − 4 = 2 → összesen 5 + 2 = **7 rács** → 7 · 10 = **70 perc**.

A különbség: 110 − 70 = **40 perc**.

*Vigyázz: a 70 perc a B hajó teljes menetideje, nem az időbeli előnye!*`
    },
    6: {
      contentSub: '3.3.3',
      thinkingSub: '3.3',
      title: 'Kincskeresés — rövidebb út',
      difficulty: 6,
      scenario: 'A hajó **(1;1)** pontból indul. Két sziget van: $A(5;1)$ és $B(1;6)$. Csak egyikhez juthat el (vízszintes vagy függőleges lépésekkel).',
      question: 'Melyik sziget **közelebb** és **mennyire**?',
      visual: {
        type: 'treasureMap',
        gridW: 8,
        gridH: 8,
        start: {
          x: 1,
          y: 1,
          label: 'H'
        },
        islands: [
          {
            x: 5,
            y: 1,
            label: 'A'
          },
          {
            x: 1,
            y: 6,
            label: 'B'
          }
        ]
      },
      answer: 'A, 4 egység',
      keywords: ['távolság', 'optimalizálás'],
      solution: `$HA = |5-1| = 4$.

$HB = |6-1| = 5$.

$A$ **közelebb**, távolsága **4 egység**.`
    },
    8: {
      contentSub: '3.3.3',
      thinkingSub: '3.2',
      title: 'Drón és kerékpáros a kilátók között',
      difficulty: 6,
      scenario: 'Egy **1 : 50 000** méretarányú turistatérképen két kilátó közötti légvonalbeli távolság **6 cm**, a kanyargós kerékpárút hossza pedig **9 cm**. Péter és a drónja egyszerre indul el az első kilátótól a táblázatban megadott sebességekkel.',
      question: 'Hány perccel hamarabb ér oda a drón a második kilátóhoz, mint Péter?',
      visual: {
        type: 'table',
        caption: 'Adatok az 1 : 50 000 méretarányú térképről',
        headers: ['Útvonal', 'Térképi hossz', 'Átlagsebesség'],
        rows: [
          ['Légvonal (drón)', '6 cm', '30 km/h'],
          ['Kerékpárút (Péter)', '9 cm', '15 km/h']
        ]
      },
      options: ['6 perc', '12 perc', '18 perc', '24 perc'],
      answer: '12 perc',
      keywords: ['méretarány', 'térkép', 'sebesség', 'időkülönbség'],
      solution: `**Méretarány átváltása:**
$1\\text{ cm}$ a térképen $50\\,000\\text{ cm} = 500\\text{ m} = 0{,}5\\text{ km}$ a valóságban.

**Valódi távolságok és menetidők:**
- **Drón:** $6 \\cdot 0{,}5 = 3\\text{ km} \\Rightarrow t_1 = \\dfrac{3}{30} = 0{,}1\\text{ óra} = 6\\text{ perc}$.
- **Péter:** $9 \\cdot 0{,}5 = 4{,}5\\text{ km} \\Rightarrow t_2 = \\dfrac{4{,}5}{15} = 0{,}3\\text{ óra} = 18\\text{ perc}$.

**Időkülönbség:** $18 - 6 = \\mathbf{12\\text{ perc}}$.

*A 6 perc a drón, a 18 perc Péter menetideje; a 24 perc a két idő összege.*`
    }
  }
};
