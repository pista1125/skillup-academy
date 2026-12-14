export default {
  id: 'A-T-07',
  contentArea: 'A',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '1.3',
      title: 'Ellentétes égtáj',
      difficulty: 1,
      scenario: 'Marci a kiránduláson pontosan **észak** felé néz, majd megfordul az ellenkező irányba.',
      question: 'Melyik égtáj felé néz most Marci?',
      visual: {
        type: 'compass',
        center: '•',
        points: []
      },
      options: ['Észak', 'Dél', 'Kelet', 'Nyugat'],
      answer: 'Dél',
      keywords: ['égtájak', 'irányok', 'tájékozódás'],
      solution: `Az iránytűn **északkal** (É) szemben pontosan **dél** (D) található.

Marci tehát **dél** felé néz.`
    },
    6: {
      contentSub: '3.3.1',
      thinkingSub: '1.3',
      title: 'Kerékpárút — égtáj',
      difficulty: 1,
      scenario: 'Egy kerékpárút elágazásától a **pihenőhely (P)** **keletre**, a **forrás (F)** **északkeletre** található.',
      question: 'Milyen irányba indulj, ha a **forráshoz** akarsz jutni?',
      visual: {
        type: 'compass',
        center: 'E',
        points: [
          {
            label: 'P',
            direction: 'E'
          },
          {
            label: 'F',
            direction: 'NE'
          }
        ]
      },
      options: ['Északra', 'Északkeletre', 'Keletre', 'Délre'],
      answer: 'Északkeletre',
      keywords: ['égtájak', 'tájékozódás'],
      solution: 'A szöveg szerint a forrás (F) **északkeleti** irányban van az elágazástól. **A helyes válasz: Északkeletre.**'
    },
    8: {
      contentSub: '3.3.1',
      thinkingSub: '1.6',
      title: 'Menedékház — iránytű',
      difficulty: 1,
      scenario: 'A turistatérképen a menedékházból ($M$) négy nevezetesség irányát jelölték be az iránytűn.',
      question: 'Melyik égtáj felé kell elindulni a **B** jelű barlanghoz?',
      visual: {
        type: 'compass',
        center: 'M',
        points: [
          {
            direction: 'NW',
            label: 'A'
          },
          {
            direction: 'SW',
            label: 'B'
          },
          {
            direction: 'SE',
            label: 'C'
          },
          {
            direction: 'NE',
            label: 'D'
          }
        ]
      },
      options: ['Északnyugat (ÉNy)', 'Délnyugat (DNy)', 'Délkelet (DK)', 'Északkelet (ÉK)'],
      answer: 'Délnyugat (DNy)',
      keywords: ['égtájak', 'mellékégtáj', 'iránytű'],
      solution: 'A **B** pont Dél (D) és Nyugat (Ny) között félúton található, vagyis **délnyugat (DNy)** irányban van a menedékháztól.'
    }
  }
};
