export default {
  id: 'M-T-35',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Mikor indult az erdei séta?',
      difficulty: 3,
      scenario: 'Bogiék erdei sétája **1 óra 30 percig** tartott, és **16:00-kor** értek vissza a parkolóba.',
      question: 'Mikor indultak el sétálni?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Visszaérkezés',
            h: 16,
            m: 0
          }
        ]
      },
      options: ['14:00-kor', '14:30-kor', '15:00-kor', '15:30-kor'],
      answer: '14:30-kor',
      keywords: ['időszámítás', 'visszaszámolás', 'óra'],
      solution: `Számoljunk vissza 16:00-tól!

1 órával korábban 15:00 volt. Innen még 30 perccel korábban: **14:30-kor** indultak.`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Időtartam — 14:10 → ?',
      difficulty: 2,
      scenario: 'Egy esemény **14:10-kor** kezdődik és **2 óra 30 perc** hosszú.',
      question: 'Hánykor ér véget?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Kezdés',
            h: 14,
            m: 10
          },
          {
            label: 'Befejezés',
            h: 16,
            m: 40
          }
        ]
      },
      options: ['15:40', '16:40', '17:40', '16:10'],
      answer: '16:40',
      keywords: ['idő', 'időtartam'],
      solution: '14:10 + 2 óra 30 perc = **16:40**.'
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Szavatossági idő — naptári számolás',
      difficulty: 2,
      scenario: 'Egy doboz friss tej május 19-én készült, és a gyártástól számított **16 napig** fogyasztható. (Május 31 napos.)',
      question: 'Melyik napon jár le a tej szavatossága?',
      options: ['június 3.', 'június 4.', 'június 5.', 'június 6.'],
      answer: 'június 4.',
      keywords: ['naptár', 'számolás idővel', 'hónapváltás'],
      solution: `Május 31 napos, ezért május 19-től a hónap végéig $31 - 19 = 12$ nap telik el.

A 16 napból még $16 - 12 = 4$ nap marad júniusra, így a szavatosság **június 4-én** jár le.

*A június 5. akkor adódna, ha májust tévesen 30 naposnak vennénk.*`
    }
  }
};
