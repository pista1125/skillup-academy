export default {
  id: 'M-K-22',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '3.2',
      title: 'Mikor induljunk az edzésre?',
      difficulty: 5,
      scenario: 'Levente úszóedzése **16:30-kor** kezdődik. Az öltözködéshez **15 perc**, a buszúthoz **25 perc**, otthonról a megállóig pedig **10 perc** séta kell.',
      question: 'Legkésőbb mikor kell elindulniuk otthonról?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '?',
            label: 'Indulás otthonról (10 perc séta)',
            color: '#ef4444',
            highlight: true
          },
          {
            t: 'busz',
            label: 'Utazás az uszodáig (25 perc)',
            color: '#2563eb'
          },
          {
            t: 'öltöző',
            label: 'Átöltözés az uszodában (15 perc)',
            color: '#f59e0b'
          },
          {
            t: '16:30',
            label: 'Úszóedzés kezdete',
            color: '#16a34a'
          }
        ]
      },
      options: ['15:30-kor', '15:40-kor', '15:50-kor', '15:55-kor'],
      answer: '15:40-kor',
      keywords: ['időszámítás', 'visszaszámolás', 'napirend'],
      solution: `Adjuk össze a szükséges időket: 10 + 25 + 15 = **50 perc**.

Számoljunk vissza **16:30-tól** 50 percet:
- 30 percet vissza: 16:00
- még 20 percet vissza: **15:40**.

Tehát legkésőbb **15:40-kor** kell elindulniuk.

*Vigyázz: a 15:55-ből kimaradt az öltözködés 15 perce, a 15:50-ből pedig a 10 perc séta!*`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '3.2',
      title: 'Időzóna — 14:30 → ?',
      difficulty: 6,
      scenario: 'Egy repülő **14:30-kor** indul, 7h 15p alatt ér célba. Cél-városban az idő **-6 óra**.',
      question: 'Hánykor landol helyi idő szerint?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '14:30',
            label: 'Indulás (indulási hely ideje)',
            color: '#2563eb'
          },
          {
            t: '?',
            label: 'Landolás (célváros helyi ideje)',
            color: '#ef4444',
            highlight: true
          }
        ]
      },
      options: ['13:45', '15:45', '16:45', '17:45'],
      answer: '15:45',
      keywords: ['idő', 'időzóna'],
      solution: '**Landolás induló idő:** 21:45. Cél idő = −(6)h = **15:45**.'
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '3.2',
      title: 'Repülőút időzónákon át',
      difficulty: 6,
      scenario: 'Egy repülőgép Budapestről (**UTC+1**) helyi idő szerint **10:25-kor** indul Londonba (**UTC+0**), a repülési idő **2 óra 35 perc**. Londonban **1 óra 50 perc** átszállási idő után indul tovább a járat New Yorkba (**UTC−5**), ahová **7 óra 40 perc** repülés után érkezik meg.',
      question: 'Hány óra van **New York-i helyi idő szerint**, amikor a gép leszáll?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '10:25',
            label: 'Indulás Budapest (UTC+1) — repülés 2 ó 35 p',
            color: '#2563eb'
          },
          {
            t: 'London',
            label: 'UTC+0 — átszállás 1 ó 50 p',
            color: '#f59e0b'
          },
          {
            t: 'New York',
            label: 'UTC−5 — repülés 7 ó 40 p',
            color: '#16a34a',
            highlight: true
          }
        ]
      },
      options: ['15:30', '16:30', '17:30', '22:30'],
      answer: '16:30',
      keywords: ['időzóna', 'számolás idővel'],
      solution: `1. **Összes eltelt idő az utazás alatt:**
   $$2 \\text{ ó } 35 \\text{ p} + 1 \\text{ ó } 50 \\text{ p} + 7 \\text{ ó } 40 \\text{ p} = 11 \\text{ ó } 65 \\text{ p} = 12 \\text{ ó } 05 \\text{ p.}$$
2. **Érkezés budapesti (UTC+1) idő szerint:**
   $$10:25 + 12 \\text{ ó } 05 \\text{ p} = 22:30.$$
3. **Átszámítás New York-i (UTC−5) időre:**
   A két város között $(+1) - (-5) = 6$ óra az időeltolódás (New Yorkban 6 órával kevesebb van):
   $$22:30 - 6 \\text{ óra} = \\mathbf{16:30}.$$

*A 17:30 csak 5 órát von le (UTC+0-hoz képest); a 15:30 duplán számolja a londoni 1 órát; a 22:30 pedig az időeltolódás nélküli budapesti idő.*`
    }
  }
};
