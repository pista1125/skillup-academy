export default {
  id: 'H-T-45',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.4',
      thinkingSub: '1.5',
      title: 'Vonat indulása és érkezése',
      difficulty: 2,
      scenario: 'A vonat pontosan **1 óra** alatt teszi meg az utat két város között.',
      question: 'Mikor érkezik meg a vonat?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Indulás',
            formula: '09:25',
            result: ''
          },
          {
            label: 'Érkezés',
            formula: 'Indulás + 1 óra',
            result: '?'
          }
        ]
      },
      options: ['08:25', '10:15', '10:25', '11:25'],
      answer: '10:25',
      keywords: ['időpont', 'összefüggés', 'időtartam'],
      solution: `Az indulás 09:25-kor van, ehhez 1 órát hozzáadva:

9 + 1 = 10 óra, a percek változatlanok → **10:25**.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Óraeltolódás — Budapest-London',
      difficulty: 3,
      scenario: 'Londonban 1 órával korábban van, mint Budapesten. A londoni óra 14:20-at mutat.',
      question: 'Mennyi az idő **Budapesten**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'London',
            formula: '14:20',
            result: ''
          },
          {
            label: 'Budapest',
            formula: 'London + 1 óra',
            result: '?'
          }
        ]
      },
      options: ['13:20', '14:20', '15:20', '16:20'],
      answer: '15:20',
      keywords: ['időzóna', 'összeadás'],
      solution: '$14:20 + 1\\text{ óra} = \\mathbf{15:20}$.'
    },
    8: {
      contentSub: '2.3.1',
      thinkingSub: '1.4',
      title: 'Területképlet átrendezése',
      difficulty: 3,
      scenario: 'A háromszög területét az alábbi képlettel számítjuk ki:',
      question: 'Melyik képlet fejezi ki helyesen az $m$ magasságot?',
      visual: {
        type: 'formula',
        formula: 'T = (a · m) / 2',
        variables: [
          {
            name: 'T',
            desc: 'terület'
          },
          {
            name: 'a',
            desc: 'oldal hossza'
          },
          {
            name: 'm',
            desc: 'az oldalhoz tartozó magasság'
          }
        ]
      },
      options: ['m = (2 · T) / a', 'm = T / (2 · a)', 'm = (2 · a) / T', 'm = 2 · T · a'],
      answer: 'm = (2 · T) / a',
      keywords: ['képlet átrendezése', 'algebrai művelet'],
      solution: `Szorozzuk meg mindkét oldalt 2-vel, majd osszuk el $a$-val:
$$T = \\frac{a \\cdot m}{2} \\implies 2 \\cdot T = a \\cdot m \\implies m = \\mathbf{\\frac{2 \\cdot T}{a}}.$$

*A $T / (2 \\cdot a)$ hiba akkor adódik, ha a 2-vel szorzás helyett elosztjuk a $T$-t 2-vel.*`
    }
  }
};
