export default {
  id: 'M-A-02',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '2.4',
      title: 'Kirándulóvonat és séta',
      difficulty: 4,
      scenario: 'A 4.b osztály reggel **8:15-kor** indul a kirándulóvonattal. A vonatút **45 percig** tart, majd az állomástól még **20 percet** sétálnak a kilátóig.',
      question: 'Hány órakor érnek fel a kilátóhoz?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '08:15',
            label: 'Indulás az állomásról',
            color: '#2563eb'
          },
          {
            t: '+45 perc',
            label: 'Utazás vonattal',
            color: '#16a34a'
          },
          {
            t: '+20 perc',
            label: 'Séta a kilátóig',
            color: '#f59e0b'
          },
          {
            t: '?',
            label: 'Érkezés a kilátóhoz',
            highlight: true,
            color: '#ef4444'
          }
        ]
      },
      options: ['09:00', '09:10', '09:20', '09:35'],
      answer: '09:20',
      keywords: ['időszámítás', 'óra', 'perc', 'menetrend'],
      solution: `Számoljunk lépésenként az indulástól!

- A vonatút vége: 08:15 + 45 perc = **09:00** (mert 15 + 45 = 60 perc = 1 óra).
- A séta vége: 09:00 + 20 perc = **09:20**.

*Vigyázz: egy óra 60 percből áll, nem 100-ból!*`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '2.4',
      title: 'Repülőjárat – időzóna',
      difficulty: 5,
      scenario: 'Egy repülő Budapestről 14:30-kor indul és 7 óra 15 perc alatt ér New Yorkba. New Yorkban az idő **6 órával kevesebb**, mint Budapesten.',
      question: 'Helyi idő szerint hánykor landol a repülő New Yorkban?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '14:30',
            label: 'Indulás Budapestről (budapesti idő)',
            color: '#2563eb'
          },
          {
            t: '7 ó 15 p',
            label: 'repülési idő',
            color: '#94a3b8'
          },
          {
            t: '?',
            label: 'Landolás New Yorkban (New York-i idő)',
            color: '#ef4444',
            highlight: true
          }
        ]
      },
      options: ['13:45', '15:45', '17:45', '21:45'],
      answer: '15:45',
      keywords: ['idő', 'időzóna', 'műveletsor'],
      solution: `**Két lépéses megoldás:**

1. **Landolás budapesti idő szerint:** $14{:}30 + 7\\ \\text{óra}\\ 15\\ \\text{perc} = 21{:}45$.
2. **Átváltás NY idejére:** $21{:}45 - 6\\ \\text{óra} = 15{:}45$.

**A helyes válasz: 15:45 (helyi idő).**`
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '2.4',
      title: 'Éjszakai repülőjárat időzónán át',
      difficulty: 5,
      scenario: 'Egy közvetlen járat Bécsből **22:35**-kor indul, és helyi idő szerint másnap **06:20**-kor száll le Dubajban. Dubajban az időeltolódás miatt **3 órával többet** mutat az óra, mint Bécsben.',
      question: 'Mennyi a tényleges repülési idő?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '22:35',
            label: 'Indulás (bécsi idő)',
            color: '#2563eb'
          },
          {
            t: '+3 óra',
            label: 'Időeltolódás (Dubaj előrébb jár)',
            color: '#64748b'
          },
          {
            t: '06:20',
            label: 'Érkezés másnap (dubaji helyi idő)',
            color: '#16a34a',
            highlight: true
          }
        ]
      },
      options: ['4 óra 45 perc', '5 óra 15 perc', '7 óra 45 perc', '10 óra 45 perc'],
      answer: '4 óra 45 perc',
      keywords: ['időzóna', 'időtartam', 'repülőjárat'],
      solution: `Először váltsuk át az érkezési időt bécsi időre (3 órával vissza):
$06{:}20 - 3\\text{ óra} = 03{:}20$ (másnap).

Ezután számoljuk ki a $22{:}35$-től $03{:}20$-ig eltelt időt:
- éjfélig ($22{:}35 \\to 24{:}00$): $1\\text{ óra } 25\\text{ perc}$,
- éjféltől ($00{:}00 \\to 03{:}20$): $3\\text{ óra } 20\\text{ perc}$.

Összesen: $\\mathbf{4\\text{ óra } 45\\text{ perc}}$.

*A 7 óra 45 perc az időeltolódás figyelmen kívül hagyása, a 10 óra 45 perc pedig a +3 óra fordított irányú elszámolása.*`
    }
  }
};
