export default {
  id: 'M-K-31',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.4.1',
      thinkingSub: '3.1',
      title: 'Közös edzésnapok a hónapban',
      difficulty: 6,
      scenario: 'Ádám **minden 3. napon** focizik, Eszter **minden 4. napon** úszik. Egy hónap **1-jén** mindketten edzenek.',
      question: 'A hónap **1-je és 30-a között** összesen hány napon edzenek mindketten ugyanazon a napon (1-jét is beleszámítva)?',
      visual: {
        type: 'numberLine',
        min: 1,
        max: 25,
        divisions: 24,
        labelEvery: 3,
        points: [
          {
            x: 1,
            label: 'Közös'
          }
        ]
      },
      options: ['2 napon', '3 napon', '4 napon', '5 napon'],
      answer: '3 napon',
      keywords: ['közös többszörös', 'naptár', 'ismétlődés'],
      solution: `A 3 és a 4 legkisebb közös többszöröse **12**, tehát 12 naponta edzenek ugyanazon a napon.

Soroljuk fel a közös napokat 1-jétől kezdve:
- 1. nap
- 1 + 12 = **13.** nap
- 13 + 12 = **25.** nap

A következő a 37. nap lenne, az már túl van 30-án. Összesen tehát **3 napon** edzenek együtt.

*Vigyázz: ne felejtsd el beleszámolni a hónap 1. napját sem!*`
    },
    6: {
      contentSub: '1.1.2',
      thinkingSub: '3.1',
      title: 'Ismétlődő események — 7. alkalom',
      difficulty: 6,
      scenario: 'Egy busz minden **10 percben** indul, az első **12:30-kor**.',
      question: 'Hánykor indul a **7. busz**?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '12:30',
            label: '1. busz',
            color: '#2563eb'
          },
          {
            t: '12:40',
            label: '2. busz',
            color: '#2563eb'
          },
          {
            t: '…',
            label: '',
            color: '#cbd5e1'
          },
          {
            t: '?',
            label: '7. busz',
            color: '#ef4444',
            highlight: true
          }
        ]
      },
      options: ['13:20', '13:30', '13:40', '13:50'],
      answer: '13:30',
      keywords: ['időintervallum', 'sorozat'],
      solution: 'Az 1. busz után még 6 busz indul, mindegyik 10 perccel később: $6 \\cdot 10 = 60$ perc. A 7. busz tehát **13:30**-kor indul.\n\n*Vigyázz: nem $7 \\cdot 10 = 70$ percet kell hozzáadni, mert az 1. busz már 12:30-kor elindult.*'
    },
    8: {
      contentSub: '1.4.1',
      thinkingSub: '3.2',
      title: 'Három kompjárat közös indulása',
      difficulty: 6,
      scenario: 'Egy kikötőből reggel **7:00-kor** egyszerre indul három kompjárat: az **A** komp **18 percenként**, a **B** komp **24 percenként**, a **C** komp pedig **36 percenként**. Délelőtt **11:00 és 12:30 között** karbantartás miatt minden járat szünetel, majd **12:30-kor** mindhárom komp ismét egyszerre indul újra.',
      question: 'Hány óra hány perckor indul el mindhárom komp utoljára egyszerre 17:00 előtt?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '07:00',
            label: 'A (18 p), B (24 p), C (36 p) közös indulása',
            color: '#2563eb'
          },
          {
            t: '11:00',
            label: 'Karbantartási szünet kezdete',
            color: '#f59e0b',
            highlight: true
          },
          {
            t: '12:30',
            label: 'Közös újraindulás a szünet után',
            color: '#16a34a'
          },
          {
            t: '17:00',
            label: 'Kérdezett időhatár vége',
            color: '#64748b'
          }
        ]
      },
      options: ['16:06', '16:30', '16:36', '16:42'],
      answer: '16:06',
      keywords: ['legkisebb közös többszörös', 'időszámítás', 'periodicitás'],
      solution: `A három komp egyszerre mindig az időközeik legkisebb közös többszöröse múlva indul:
$$18 = 2 \\cdot 3^2, \\quad 24 = 2^3 \\cdot 3, \\quad 36 = 2^2 \\cdot 3^2$$
$$\\text{lkkt}(18; 24; 36) = 2^3 \\cdot 3^2 = 72\\text{ perc} = 1\\text{ óra } 12\\text{ perc}.$$

A karbantartás után **12:30-kor** indulnak újra együtt, így a délutáni közös indulások:
- $12{:}30$,
- $13{:}42$,
- $14{:}54$,
- $\\mathbf{16{:}06}$ (a következő $17{:}18$ már 17:00 után van).

*A 16:36 akkor jön ki, ha figyelmen kívül hagyjuk a szünetet és 7:00-tól számolunk tovább ($7{:}00 + 8 \\cdot 72\\text{ perc}$); a 16:42 pedig akkor, ha tévesen 36 percet veszünk közös többszörösnek.*`
    }
  }
};
