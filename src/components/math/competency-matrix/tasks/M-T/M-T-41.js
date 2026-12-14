export default {
  id: 'M-T-41',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '1.6',
      title: 'Délutáni program',
      difficulty: 2,
      scenario: 'Kende **15:00-kor** érkezik haza az iskolából. **45 percig** tanul, majd **30 percig** focizik az udvaron.',
      question: 'Mikor végez a focival?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '15:00',
            label: 'Hazaérkezés',
            color: '#2563eb'
          },
          {
            t: '+45 perc',
            label: 'Tanulás',
            color: '#f59e0b'
          },
          {
            t: '+30 perc',
            label: 'Foci az udvaron',
            color: '#16a34a'
          }
        ]
      },
      options: ['15:45-kor', '16:05-kor', '16:15-kor', '16:25-kor'],
      answer: '16:15-kor',
      keywords: ['idővonal', 'időszámítás', 'perc'],
      solution: `A két program együtt: 45 + 30 = 75 perc, vagyis **1 óra 15 perc**.

15:00 + 1 óra 15 perc = **16:15-kor** végez.`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Repülőút — időszámítás',
      difficulty: 2,
      scenario: 'A repülőgép **13:15-kor** szállt fel, a repülés **2 óra 50 perc** volt.',
      question: 'Hánykor **landolt** a gép?',
      visual: {
        type: 'timeline',
        label: 'Repülőút',
        events: [
          {
            t: '13:15',
            label: 'Felszállás'
          },
          {
            t: '?',
            label: 'Landolás'
          }
        ]
      },
      options: ['15:05', '15:55', '16:05', '16:55'],
      answer: '16:05',
      keywords: ['időtartam', 'repülőút'],
      solution: '13:15 + 2 óra 50 perc = **16:05**.'
    },
    8: {
      contentSub: '1.2.4',
      thinkingSub: '1.4',
      title: 'Turistatérkép méretaránya',
      difficulty: 3,
      scenario: 'Egy turistatérkép méretaránya **1 : 25 000**. Két kilátó távolsága a térképen **6,4 cm**.',
      question: 'Hány **kilométer** a két kilátó légvonalbeli távolsága a valóságban?',
      options: ['0,16 km', '1,6 km', '16 km', '160 km'],
      answer: '1,6 km',
      keywords: ['méretarány', 'térkép', 'mértékegység-átváltás'],
      solution: `A $1 : 25\\,000$ méretarány azt jelenti, hogy $1\\text{ cm}$ a térképen $25\\,000\\text{ cm}$ a valóságban.

$$6{,}4 \\cdot 25\\,000\\text{ cm} = 160\\,000\\text{ cm}$$

Átváltva méterbe, majd kilométerbe ($1\\text{ km} = 100\\,000\\text{ cm}$):
$$160\\,000\\text{ cm} = 1600\\text{ m} = \\mathbf{1{,}6\\text{ km}}$$`
    }
  }
};
