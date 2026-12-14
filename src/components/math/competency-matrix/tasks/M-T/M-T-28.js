export default {
  id: 'M-T-28',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.3',
      thinkingSub: '1.5',
      title: 'Liszt a palacsintához',
      difficulty: 2,
      scenario: 'Nagymama **2 kg 350 g** lisztet mér ki a palacsintához.',
      question: 'Hány **gramm** lisztet mért ki összesen?',
      visual: {
        type: 'formula',
        formula: '2 kg 350 g = ? g',
        variables: [
          {
            name: '1 kg',
            desc: '1 000 g'
          }
        ]
      },
      options: ['235 g', '2 035 g', '2 350 g', '2 530 g'],
      answer: '2 350 g',
      keywords: ['mértékegység-átváltás', 'tömeg', 'kilogramm', 'gramm'],
      solution: `Mivel 1 kg = 1 000 g, ezért 2 kg = 2 · 1 000 = 2 000 g.

Ehhez jön még 350 g: 2 000 + 350 = **2 350 g**.`
    },
    6: {
      contentSub: '1.3.3',
      thinkingSub: '1.5',
      title: 'Mértékegység: 3,5 kg = ?',
      difficulty: 2,
      scenario: 'Váltsd át a megadott értéket!',
      question: 'Mennyi **3,5 kg** átváltva?',
      visual: {
        type: 'formula',
        formula: '3,5 kg = ?',
        variables: [],
        example: {}
      },
      options: ['350 g', '3500 g', '35 000 g', '0,35 g'],
      answer: '3500 g',
      keywords: ['mértékegység-átváltás'],
      solution: '**3,5 kg = 3500 g.**'
    },
    8: {
      contentSub: '1.3.3',
      thinkingSub: '1.5',
      title: 'Sebesség átváltása',
      difficulty: 2,
      scenario: 'Egy országúti kerékpáros egyenletes **54 km/h** sebességgel gurul le egy lejtőn.',
      question: 'Hány **m/s** ez a sebesség?',
      options: ['5,4 m/s', '15 m/s', '18 m/s', '194,4 m/s'],
      answer: '15 m/s',
      keywords: ['mértékegység-átváltás', 'sebesség', 'km/h', 'm/s'],
      solution: `Mivel $1\\text{ km} = 1000\\text{ m}$ és $1\\text{ óra} = 3600\\text{ s}$, a váltószám $3{,}6$:
$$54\\text{ km/h} = \\frac{54\\,000\\text{ m}}{3600\\text{ s}} = 54 : 3{,}6 = \\mathbf{15\\text{ m/s}}$$

*A 194,4 m/s akkor adódna, ha osztás helyett megszoroznánk 3,6-del.*`
    }
  }
};
