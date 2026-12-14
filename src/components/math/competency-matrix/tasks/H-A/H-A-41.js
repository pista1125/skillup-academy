export default {
  id: 'H-A-41',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.2',
      thinkingSub: '2.3',
      title: 'Kirándulótérkép léptéke',
      difficulty: 3,
      scenario: 'Egy kirándulótérképen **1 cm** a valóságban **200 métert** jelent. A térképen a kilátó és a patak közötti ösvény **6 cm** hosszú.',
      question: 'Hány méter hosszú ez az ösvény a valóságban?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Térképen',
            formula: '1 cm → 200 m',
            result: '6 cm'
          },
          {
            label: 'Valóságban',
            formula: '6 · 200 m',
            result: '? m'
          }
        ]
      },
      options: ['600 m', '800 m', '1 200 m', '1 400 m'],
      answer: '1 200 m',
      keywords: ['méretarány', 'térkép', 'lépték'],
      solution: `Mivel 1 cm a térképen 200 m a valóságban, a 6 cm-hez szoroznunk kell:
- 6 · 200 = **1 200 m**.`
    },
    6: {
      contentSub: '2.2.2',
      thinkingSub: '2.3',
      title: 'Térkép — 1:200 000',
      difficulty: 4,
      scenario: 'Egy térkép méretaránya **1 : 200 000**. Két város között a térképen **7 cm** a távolság.',
      question: 'Hány **km** a valós távolság?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Térkép',
            formula: '7 cm',
            result: ''
          },
          {
            label: 'Valóság',
            formula: '7 · 200 000 cm',
            result: '?'
          }
        ]
      },
      options: ['1,4 km', '14 km', '140 km', '1400 km'],
      answer: '14 km',
      keywords: ['méretarány'],
      solution: '$7 \\cdot 200\\,000 = 1\\,400\\,000$ cm $= \\mathbf{14}$ km.'
    },
    8: {
      contentSub: '2.2.2',
      thinkingSub: '2.3',
      title: 'Két turistatérkép méretaránya',
      difficulty: 5,
      scenario: 'Egy **1 : 50 000** méretarányú turistatérképen két kilátó közötti távolság **12 cm**.',
      question: 'Hány centiméterre lesz ugyanaz a két kilátó egy **1 : 75 000** méretarányú térképen?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '1. térkép',
            formula: '1 : 50 000',
            result: '12 cm'
          },
          {
            label: '2. térkép',
            formula: '1 : 75 000',
            result: '? cm'
          }
        ]
      },
      options: ['6 cm', '8 cm', '9 cm', '18 cm'],
      answer: '8 cm',
      keywords: ['méretarány', 'fordított arányosság', 'térkép'],
      solution: `Először számoljuk ki a két kilátó valós távolságát:
$$12 \\cdot 50\\,000 = 600\\,000\\text{ cm}\\ (= 6\\text{ km}).$$

Ezután osszuk el a második térkép méretarányszámával:
$$600\\,000 : 75\\,000 = \\mathbf{8}\\text{ cm}.$$

*A 18 cm a tipikus hiba: $12 \\cdot 75\\,000 : 50\\,000 = 18$, pedig a nagyobb nevezőjű (1 : 75 000) térkép jobban kicsinyít, ezért a távolságnak rövidebbnek kell lennie.*`
    }
  }
};
