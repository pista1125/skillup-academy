export default {
  id: 'M-T-34',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Mikor ér véget a bábelőadás?',
      difficulty: 2,
      scenario: 'A bábelőadás **09:15-kor** kezdődik, és pontosan **1 óra 20 percig** tart.',
      question: 'Mikor ér véget az előadás?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Kezdés',
            h: 9,
            m: 15
          }
        ]
      },
      options: ['10:25-kor', '10:35-kor', '10:45-kor', '11:35-kor'],
      answer: '10:35-kor',
      keywords: ['időszámítás', 'óra', 'időtartam'],
      solution: `Adjunk hozzá először 1 órát: 09:15 + 1 óra = 10:15.

Ezután adjunk hozzá 20 percet: 10:15 + 20 perc = **10:35-kor**.`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Időtartam — 08:30 → ?',
      difficulty: 2,
      scenario: 'Egy esemény **08:30-kor** kezdődik és **1 óra 45 perc** hosszú.',
      question: 'Hánykor ér véget?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Kezdés',
            h: 8,
            m: 30
          },
          {
            label: 'Befejezés',
            h: 10,
            m: 15
          }
        ]
      },
      options: ['09:15', '10:15', '11:15', '10:45'],
      answer: '10:15',
      keywords: ['idő', 'időtartam'],
      solution: '08:30 + 1 óra 45 perc = **10:15**.'
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Videóvágás — képkockák száma',
      difficulty: 2,
      scenario: 'Egy természetfilmben 1 másodperc alatt pontosan **30 képkocka** jelenik meg. Zsófi egy **2 perc 15 másodperces** jelenetet vág meg.',
      question: 'Melyik műveletsorral számolható ki a jelenet összes képkockájának száma?',
      options: ['2,15 · 60 · 30', '2 · 15 · 30', '135 · 30', '215 · 30'],
      answer: '135 · 30',
      keywords: ['számolás idővel', 'mértékegység-átváltás', 'műveletsor'],
      solution: `Először váltsuk át az időtartamot másodpercbe ($1\\text{ perc} = 60\\text{ másodperc}$):
$$2\\text{ perc } 15\\text{ mp} = 2 \\cdot 60 + 15 = 120 + 15 = 135\\text{ mp}$$

Mivel másodpercenként 30 képkocka van, a helyes műveletsor: $\\mathbf{135 \\cdot 30}$.

*A 2,15 · 60 hibás: 15 másodperc nem 0,15 perc, hanem negyed perc (0,25 perc).*`
    }
  }
};
