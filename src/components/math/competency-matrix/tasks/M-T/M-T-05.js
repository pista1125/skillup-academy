export default {
  id: 'M-T-05',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Kirándulóvonat menetideje',
      difficulty: 3,
      scenario: 'Az osztálykiránduláson a vonat **8:30**-kor indult és **10:15**-kor érkezett meg.',
      question: 'Mennyi ideig tartott a vonatút?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Indulás',
            h: 8,
            m: 30
          },
          {
            label: 'Érkezés',
            h: 10,
            m: 15
          }
        ]
      },
      options: ['1 óra 15 perc', '1 óra 45 perc', '2 óra 15 perc', '2 óra 45 perc'],
      answer: '1 óra 45 perc',
      keywords: ['időszámítás', 'menetidő', 'óra'],
      solution: `Számoljunk lépésenként:

- 8:30-tól 9:30-ig: **1 óra**
- 9:30-tól 10:00-ig: **30 perc**
- 10:00-tól 10:15-ig: **15 perc**

Összesen **1 óra 45 perc** telt el.`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Menetidő',
      difficulty: 2,
      scenario: 'Egy vonat 8:45-kor indul Budapestről és 11:20-kor érkezik Debrecenbe.',
      question: 'Mennyi ideig tart az utazás?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Indulás',
            h: 8,
            m: 45
          },
          {
            label: 'Érkezés',
            h: 11,
            m: 20
          }
        ]
      },
      options: ['2 óra 25 perc', '2 óra 35 perc', '2 óra 45 perc', '3 óra 25 perc'],
      answer: '2 óra 35 perc',
      keywords: ['idő', 'időtartam'],
      solution: `**Időtartam számítása:**

- 8:45-től 11:45-ig pontosan **3 óra** telne el.
- Ha 11:20-kor érkezünk, az **25 perccel korábban** van.
- Tehát: $3\\ \\text{óra} - 25\\ \\text{perc} = 2\\ \\text{óra}\\ 35\\ \\text{perc}$.

**A helyes válasz: 2 óra 35 perc.**`
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Repülőút és időzóna',
      difficulty: 3,
      scenario: 'Egy repülőgép budapesti helyi idő szerint **09:40**-kor indul Londonba, és londoni helyi idő szerint **11:15**-kor száll le. Budapesten az órák **1 órával előrébb** járnak a londoni időnél.',
      question: 'Mennyi ideig tartott a repülőút?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Indulás (Budapest)',
            h: 9,
            m: 40
          },
          {
            label: 'Érkezés (London)',
            h: 11,
            m: 15
          }
        ]
      },
      options: ['2 óra 35 perc', '1 óra 35 perc', '35 perc', '2 óra 25 perc'],
      answer: '2 óra 35 perc',
      keywords: ['időszámítás', 'időzóna', 'menetidő'],
      solution: `Váltsuk át a leszállás idejét budapesti időre (1 órával több):
$11\\text{:15} + 1\\text{ óra} = 12\\text{:15}$.

A menetidő $09\\text{:40}$-től $12\\text{:15}$-ig:
- $09\\text{:40} \\to 11\\text{:40}$: $2$ óra,
- $11\\text{:40} \\to 12\\text{:15}$: $35$ perc.

Összesen **2 óra 35 perc**.

*Az 1 óra 35 perc az időzóna-különbség figyelembevétele nélkül jön ki.*`
    }
  }
};
