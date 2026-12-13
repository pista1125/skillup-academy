export default {
  id: 'A-A-32',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '2.4',
      title: 'Hátra arc, aztán balra',
      difficulty: 4,
      scenario: 'Gergő **észak** felé néz. Először fél fordulatot tesz (hátra arc), aztán negyed fordulatot **balra**.',
      question: 'Merre néz a végén?',
      visual: {
        type: 'compass',
        points: []
      },
      options: ['Észak', 'Kelet', 'Dél', 'Nyugat'],
      answer: 'Kelet',
      keywords: ['égtájak', 'fordulat'],
      solution: `1. Fél fordulat északról: most **dél** felé néz.
2. Ha dél felé nézünk, a bal kezünk **kelet** felé mutat. Negyed fordulat balra: **kelet**.

*Tipp: ha bizonytalan vagy, állj fel és próbáld ki!*`
    },
    6: {
      contentSub: '3.3.1',
      thinkingSub: '2.3',
      title: 'Forgás 180°',
      difficulty: 3,
      scenario: 'A turista **délkelet** felé néz, majd **180°-kal** elfordul.',
      question: 'Milyen irányba néz?',
      visual: {
        type: 'compass',
        center: 'T',
        points: [
          {
            label: 'T',
            direction: 'SE'
          }
        ]
      },
      options: ['Délkeletre', 'Északnyugatra', 'Északkeletre', 'Délnyugatra'],
      answer: 'Északnyugatra',
      keywords: ['égtájak', 'forgatás'],
      solution: 'Délkelet ellentéte: **északnyugat**.'
    },
    8: {
      contentSub: '3.1.2',
      thinkingSub: '2.3',
      title: 'A nagymutató útja',
      difficulty: 5,
      scenario: 'Egy óra nagymutatója 14:00-tól 16:40-ig forog.',
      question: 'Hány fokot fordul el ezalatt?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'kezdet',
            h: 14,
            m: 0
          },
          {
            label: 'vége',
            h: 16,
            m: 40
          }
        ]
      },
      options: ['240°', '800°', '960°', '1000°'],
      answer: '960°',
      keywords: ['elforgatás', 'szög', 'óra'],
      solution: `A nagymutató 1 óra alatt $360°$-ot, 1 perc alatt $6°$-ot fordul.

2 óra 40 perc: $2 \\cdot 360° + 40 \\cdot 6° = 720° + 240° = \\mathbf{960°}$.

*A 240° csak a 40 percnyi rész.*`
    }
  }
};
