export default {
  id: 'M-A-50',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '2.4',
      title: 'Mikor induljunk a moziba?',
      difficulty: 6,
      scenario: 'A rajzfilm **16:00-kor** kezdődik a moziban. A családnak **15 perccel** a kezdés előtt ott kell lennie a jegyek miatt. Az út gyalog **25 perc**, és útközben **10 percet** várnak a nagymamára a parknál.',
      question: 'Legkésőbb hány órakor kell elindulniuk otthonról?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Film kezdése',
            h: 16,
            m: 0
          }
        ]
      },
      options: ['15:00', '15:10', '15:20', '15:25'],
      answer: '15:10',
      keywords: ['időszámítás', 'visszaszámolás', 'óra'],
      solution: `Adjuk össze, mennyi időre van szükség a film kezdése előtt:

- jegyvásárlás + séta + várakozás: 15 + 25 + 10 = **50 perc**
- számoljunk vissza 50 percet 16:00-tól: 16:00 − 50 perc = **15:10**

*Vigyázz: ne hagyd ki egyik részidőt sem, mindhárom beleszámít az indulásba!*`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '2.4',
      title: 'Repülőút — időzóna',
      difficulty: 4,
      scenario: 'Egy repülő **Budapestről 10:20-kor indul** és **Londonba 12:05-kor érkezik** helyi idő szerint. London **1 órával** van Budapest mögött.',
      question: 'Mennyi volt a **tényleges repülési idő**?',
      visual: {
        type: 'timeline',
        label: 'Repülőút időzónákkal',
        events: [
          {
            t: '10:20 BUD',
            label: 'Indulás'
          },
          {
            t: '12:05 LON',
            label: 'Érkezés'
          }
        ]
      },
      options: ['1 óra 45 perc', '2 óra 45 perc', '2 óra 15 perc', '3 óra 45 perc'],
      answer: '2 óra 45 perc',
      keywords: ['időzóna', 'repülőút'],
      solution: `Londoni érkezés BUD idő szerint: $12:05 + 1:00 = 13:05$.

Repülés: $13:05 - 10:20 = \\mathbf{2}$ óra $\\mathbf{45}$ perc.`
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '2.3',
      title: 'Repülőjárat időzónán át — éjféli átlépéssel',
      difficulty: 5,
      scenario: 'Budapest és Dubaj között **+3 óra** az időeltolódás (vagyis Dubajban 3 órával többet mutat az óra, mint Budapesten). Egy közvetlen repülőjárat budapesti idő szerint **22:35**-kor indul, és dubaji helyi idő szerint másnap **06:50**-kor száll le.',
      question: 'Mennyi a járat tényleges repülési ideje?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '22:35',
            label: 'Indulás Budapestről (budapesti idő)',
            color: '#2563eb'
          },
          {
            t: '+3 óra',
            label: 'Időeltolódás Dubaj javára',
            color: '#f59e0b'
          },
          {
            t: '06:50',
            label: 'Érkezés Dubajba (helyi idő, másnap)',
            color: '#16a34a',
            highlight: true
          }
        ]
      },
      options: ['4 óra 45 perc', '5 óra 15 perc', '8 óra 15 perc', '11 óra 15 perc'],
      answer: '5 óra 15 perc',
      keywords: ['időzóna', 'időszámítás', 'repülőjárat'],
      solution: `Számoljuk át mindkét időpontot **budapesti időre**:
- Indulás: $22:35$.
- Érkezés budapesti idő szerint: $06:50 - 3\\text{ óra} = 03:50$ (másnap).

**Repülési idő** $22:35$-től másnap $03:50$-ig:
- $22:35$-től éjfélig ($24:00$): $1\\text{ óra } 25\\text{ perc}$,
- éjféltől $03:50$-ig: $3\\text{ óra } 50\\text{ perc}$.

Összesen: $4\\text{ óra } 75\\text{ perc} = \\mathbf{5\\text{ óra } 15\\text{ perc}}$.

*A 8 óra 15 perc akkor jön ki, ha megfeledkezünk az időeltolódásról; a 11 óra 15 perc pedig, ha rossz irányban (+3 óra) vesszük figyelembe.*`
    }
  }
};
