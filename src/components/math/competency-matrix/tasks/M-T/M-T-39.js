export default {
  id: 'M-T-39',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Vonatút a Balatonra',
      difficulty: 4,
      scenario: 'A kirándulóvonat **08:20-kor** indul, és **10:05-kor** érkezik meg a Balatonra.',
      question: 'Mennyi ideig tartott a vonatút?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Indulás',
            h: 8,
            m: 20
          },
          {
            label: 'Érkezés',
            h: 10,
            m: 5
          }
        ]
      },
      options: ['1 óra 35 perc', '1 óra 45 perc', '2 óra 15 perc', '2 óra 25 perc'],
      answer: '1 óra 45 perc',
      keywords: ['időszámítás', 'időtartam', 'menetrend'],
      solution: `Lépkedjünk előre az órán:

- 08:20-tól 09:20-ig: **1 óra**
- 09:20-tól 10:00-ig: **40 perc**
- 10:00-tól 10:05-ig: **5 perc**

Összesen 1 óra + 40 perc + 5 perc = **1 óra 45 perc**.`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Vasúti menetrend — időtartam',
      difficulty: 2,
      scenario: 'A budapesti vonat **indulás 08:40**, **érkezés 11:05** Szegedre.',
      question: 'Mennyi az út **teljes ideje**?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Indulás',
            h: 8,
            m: 40
          },
          {
            label: 'Érkezés',
            h: 11,
            m: 5
          }
        ]
      },
      options: ['2 óra 15 perc', '2 óra 25 perc', '2 óra 35 perc', '3 óra 25 perc'],
      answer: '2 óra 25 perc',
      keywords: ['idő', 'vasút'],
      solution: '08:40 → 11:05 = **2 óra 25 perc**.'
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '1.6',
      title: 'Nemzetközi videóhívás — időzónák',
      difficulty: 2,
      scenario: 'A táblázat négy város téli időzónáját mutatja a greenwichi időhöz (UTC) képest. Egy online diáktalálkozó **budapesti idő szerint 15:30-kor** kezdődik.',
      question: 'Hány óra van ekkor **New Yorkban**?',
      visual: {
        type: 'table',
        caption: 'Időzónák (téli időszámítás)',
        headers: ['Város', 'Időzóna'],
        rows: [
          ['New York', 'UTC−5'],
          ['London', 'UTC+0'],
          ['Budapest', 'UTC+1'],
          ['Tokió', 'UTC+9']
        ]
      },
      options: ['08:30', '09:30', '10:30', '21:30'],
      answer: '09:30',
      keywords: ['időzóna', 'számolás idővel', 'negatív számok'],
      solution: `Budapest (UTC+1) és New York (UTC−5) között az időeltolódás:
$$1 - (-5) = 6\\text{ óra}$$

New Yorkban 6 órával **kevesebb** van, mint Budapesten:
$$15{:}30 - 6\\text{ óra} = \\mathbf{09{:}30}$$

*A 10:30 akkor jönne ki, ha csak 5 órát vonnánk le; a 21:30 pedig akkor, ha kivonás helyett összeadnánk.*`
    }
  }
};
