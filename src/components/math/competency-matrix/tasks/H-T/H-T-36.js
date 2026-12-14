export default {
  id: 'H-T-36',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Futóverseny eredményei',
      difficulty: 2,
      scenario: 'A táblázat a 60 méteres futóverseny négy legjobb idejét mutatja másodpercben. Aki **kevesebb** idő alatt ér célba, az a gyorsabb.',
      question: 'Ki végzett a **2. helyen**?',
      visual: {
        type: 'table',
        caption: '60 m futás',
        headers: ['Versenyző', 'Idő (másodperc)'],
        rows: [
          ['Gergő', '12'],
          ['Dóra', '10'],
          ['Máté', '11'],
          ['Zsófi', '13']
        ]
      },
      options: ['Gergő', 'Dóra', 'Máté', 'Zsófi'],
      answer: 'Máté',
      keywords: ['táblázat', 'sorrend', 'leolvasás'],
      solution: `Rendezzük az időket növekvő sorrendbe: 10 mp (Dóra), **11 mp (Máté)**, 12 mp (Gergő), 13 mp (Zsófi).

A 2. helyen tehát **Máté** végzett.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Sportesemény — ranglista',
      difficulty: 2,
      scenario: 'A táblázat egy úszóverseny 50 m-es hátúszás végeredményét mutatja.',
      question: 'Ki végzett a **2. helyen**?',
      visual: {
        type: 'table',
        caption: 'Végeredmény',
        headers: ['Hely', 'Név', 'Idő'],
        rows: [
          ['1.', 'Kovács P.', '29.84'],
          ['2.', 'Nagy L.', '30.12'],
          ['3.', 'Szabó R.', '30.47'],
          ['4.', 'Tóth M.', '31.05']
        ]
      },
      options: ['Kovács P.', 'Nagy L.', 'Szabó R.', 'Tóth M.'],
      answer: 'Nagy L.',
      keywords: ['táblázat', 'rangsor'],
      solution: 'A 2. helyen **Nagy L.** áll 30.12 idővel.'
    },
    8: {
      contentSub: '2.1.3',
      thinkingSub: '1.4',
      title: 'Bajnokság pontrendszere',
      difficulty: 2,
      scenario: 'Egy iskolai kosárlabda-bajnokságban a győzelem **3**, a döntetlen **1**, a vereség **0** pontot ér, így a csapat összpontszáma $P = 3g + d$. A táblázat a 8.b osztály mérlegét mutatja.',
      question: 'Hány pontot szerzett a 8.b osztály csapata?',
      visual: {
        type: 'table',
        caption: 'A 8.b osztály mérlege',
        headers: ['Győzelem (g)', 'Döntetlen (d)', 'Vereség (v)'],
        rows: [
          ['7', '4', '3']
        ]
      },
      options: ['21 pont', '25 pont', '28 pont', '30 pont'],
      answer: '25 pont',
      keywords: ['hozzárendelési szabály', 'behelyettesítés', 'táblázat'],
      solution: `Helyettesítsük be a táblázat értékeit ($g = 7$, $d = 4$) a szabályba:
$$P = 3 \\cdot 7 + 4 = 21 + 4 = \\mathbf{25}\\text{ pont.}$$

*A 28 pont akkor jönne ki, ha a 3 vereséget is hozzáadnánk (1-1 ponttal).*`
    }
  }
};
