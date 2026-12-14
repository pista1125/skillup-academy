export default {
  id: 'H-A-08',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '2.4',
      title: 'Hol olcsóbb az alma?',
      difficulty: 5,
      scenario: 'A piacon **3 kg alma 900 Ft**, a sarki zöldségesnél pedig **2 kg alma 640 Ft**. Nagypapa **5 kg almát** szeretne venni.',
      question: 'Mennyivel olcsóbb az **5 kg alma** a piacon, mint a zöldségesnél?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Piac',
            formula: '3 kg → 900 Ft'
          },
          {
            label: 'Zöldséges',
            formula: '2 kg → 640 Ft'
          }
        ]
      },
      options: ['20 Ft-tal', '80 Ft-tal', '100 Ft-tal', '260 Ft-tal'],
      answer: '100 Ft-tal',
      keywords: ['arányosság', 'egységár', 'összehasonlítás'],
      solution: `Számoljuk ki mindkét helyen **1 kg alma** árát!

- Piac: 900 : 3 = **300 Ft/kg**
- Zöldséges: 640 : 2 = **320 Ft/kg**

1 kg alma 320 − 300 = **20 Ft-tal** olcsóbb a piacon.
5 kg almánál a különbség: 5 · 20 = **100 Ft**.

*Vigyázz: a 20 Ft csak 1 kilogrammra vonatkozik, nem 5 kilogrammra!*`
    },
    6: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Gyümölcskosár',
      difficulty: 4,
      scenario: 'Egy gyümölcskosárban az alma és a körte aránya **3 : 2**. Összesen **30 gyümölcs** van a kosárban.',
      question: 'Hány darab **alma** van a kosárban?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Alma : Körte',
            formula: '3 : 2',
            result: ''
          },
          {
            label: 'Összesen',
            formula: 'A + K = 30',
            result: 'A = ?'
          }
        ]
      },
      options: ['12', '15', '18', '20'],
      answer: '18',
      keywords: ['arány', 'arányos osztás'],
      solution: `**Arányos osztás:**

$3 + 2 = 5$ rész, ez összesen 30 gyümölcs.

1 rész $= 30 / 5 = 6$ gyümölcs.

Alma: $3 \\cdot 6 = \\mathbf{18}$.

Körte: $2 \\cdot 6 = 12$. Ellenőrzés: $18 + 12 = 30$ ✓`
    },
    8: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Gyümölcsturmix — tápértéktáblázat',
      difficulty: 3,
      scenario: 'Egy mangós gyümölcsturmix palackján a tápértékadatok **100 ml** italra vonatkoznak. A palack nettó űrtartalma **360 ml**.',
      question: 'Hány gramm szénhidrátot tartalmaz egy teljes palack gyümölcsturmix?',
      visual: {
        type: 'table',
        caption: 'Tápérték 100 ml termékben',
        headers: ['Tápanyag', 'Mennyiség / 100 ml'],
        rows: [
          ['Energia', '56 kcal'],
          ['Szénhidrát', '11,5 g'],
          ['Fehérje', '1,8 g'],
          ['Rost', '0,9 g']
        ]
      },
      options: ['34,5 g', '40,2 g', '41,4 g', '46,0 g'],
      answer: '41,4 g',
      keywords: ['arányszámítás', 'táblázat', 'egyenes arányosság'],
      solution: `A 360 ml a 100 ml-nek $\\dfrac{360}{100} = 3{,}6$-szorosa.

A szénhidráttartalom egy teljes palackban:
$$11{,}5 \\cdot 3{,}6 = 11{,}5 \\cdot 3 + 11{,}5 \\cdot 0{,}6 = 34{,}5 + 6{,}9 = \\mathbf{41{,}4}\\text{ g}.$$

*A 34,5 g csak 300 ml-re vonatkozik — lemaradt a maradék 60 ml szénhidráttartalma.*`
    }
  }
};
