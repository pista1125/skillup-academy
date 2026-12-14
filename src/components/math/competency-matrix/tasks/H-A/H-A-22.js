export default {
  id: 'H-A-22',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Gyöngykarkötő aránya',
      difficulty: 4,
      scenario: 'Dóra úgy fűz karkötőt, hogy minden **3 kék gyöngy** mellé **5 piros gyöngyöt** tesz. A karkötőre összesen **15 kék gyöngy** került.',
      question: 'Hány **piros gyöngy** van Dóra karkötőjén?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kék gyöngy',
            formula: '3 db / minta'
          },
          {
            label: 'Piros gyöngy',
            formula: '5 db / minta'
          }
        ]
      },
      options: ['20 db', '25 db', '30 db', '40 db'],
      answer: '25 db',
      keywords: ['arányosság', 'csoportosítás', 'szorzás'],
      solution: `Nézzük meg, hányszor ismétlődött a 3 kék gyöngyből álló minta!
- 15 : 3 = **5-ször**

Mivel minden mintában 5 piros gyöngy is van:
- 5 · 5 = **25 piros gyöngy**`
    },
    6: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Arányosság — 3:5',
      difficulty: 4,
      scenario: 'A arány **3 : 5**. Ha A mennyiség 120...',
      question: 'Mennyi B?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A',
            formula: '3 egység = 120',
            result: ''
          },
          {
            label: 'B',
            formula: '5 egység = ?',
            result: ''
          }
        ]
      },
      options: ['150', '200', '250', '400'],
      answer: '200',
      keywords: ['arányosság'],
      solution: '1 egység = $40$. 5 egység = **200**.'
    },
    8: {
      contentSub: '2.2.2',
      thinkingSub: '2.3',
      title: 'Két turistatérkép méretaránya',
      difficulty: 4,
      scenario: 'Egy **1 : 25 000** méretarányú turistatérképen két kilátó távolsága légvonalban **12 cm**. Ugyanezt a területet egy **1 : 60 000** méretarányú, áttekintőbb térképen is megnézzük.',
      question: 'Hány centiméterre van egymástól a két kilátó az **1 : 60 000** méretarányú térképen?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Részletes térkép',
            formula: '1 : 25 000',
            result: '12 cm'
          },
          {
            label: 'Áttekintő térkép',
            formula: '1 : 60 000',
            result: '? cm'
          }
        ]
      },
      options: ['4,8 cm', '5 cm', '6 cm', '28,8 cm'],
      answer: '5 cm',
      keywords: ['méretarány', 'fordított arányosság', 'térkép'],
      solution: `Először számoljuk ki a két kilátó valódi távolságát:
$$12 \\cdot 25\\,000 = 300\\,000\\text{ cm} = 3\\text{ km}.$$

Az $1 : 60\\,000$-es térképen ez:
$$300\\,000 : 60\\,000 = \\mathbf{5}\\text{ cm}.$$

*A 28,8 cm akkor jön ki, ha egyenes arányossággal számolunk ($12 \\cdot 60\\,000 : 25\\,000$), pedig a nagyobb nevezőjű méretarány kisebb rajzot jelent.*`
    }
  }
};
