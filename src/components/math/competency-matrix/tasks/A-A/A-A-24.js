export default {
  id: 'A-A-24',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '2.3',
      title: 'Negyed fordulat jobbra',
      difficulty: 2,
      scenario: 'Dóri a kilátóban **észak** felé néz. Ezután negyed fordulatot tesz **jobbra**.',
      question: 'Merre néz most Dóri?',
      visual: {
        type: 'compass',
        points: []
      },
      options: ['Észak', 'Kelet', 'Dél', 'Nyugat'],
      answer: 'Kelet',
      keywords: ['égtájak', 'fordulat'],
      solution: `Ha észak felé nézünk, a jobb kezünk **kelet** felé mutat.

Negyed fordulat jobbra: É → **K**.`
    },
    6: {
      contentSub: '3.3.1',
      thinkingSub: '2.3',
      title: 'Égtájak — fordulás',
      difficulty: 3,
      scenario: 'A turista **észak** felé néz, majd **90°-kal jobbra** fordul.',
      question: 'Milyen irányba néz?',
      visual: {
        type: 'compass',
        center: 'T',
        points: [
          {
            label: 'É',
            direction: 'N'
          }
        ]
      },
      options: ['Északra', 'Keletre', 'Délre', 'Nyugatra'],
      answer: 'Keletre',
      keywords: ['égtájak', 'forgatás'],
      solution: 'Északról jobbra 90°: **Kelet**.'
    },
    8: {
      contentSub: '3.3.1',
      thinkingSub: '2.3',
      title: 'Fordulás iránytűvel',
      difficulty: 3,
      scenario: 'Egy túrázó **észak** felé néz, majd az óramutató járásával megegyezően **135°**-ot fordul.',
      question: 'Milyen irányba néz most?',
      visual: {
        type: 'compass',
        points: []
      },
      options: ['északkelet', 'kelet', 'délkelet', 'dél'],
      answer: 'délkelet',
      keywords: ['égtájak', 'szög', 'irány'],
      solution: `Az óramutató járása szerint: észak 0°, északkelet 45°, kelet 90°, **délkelet 135°**, dél 180°.

Tehát **délkelet** felé néz.`
    }
  }
};
