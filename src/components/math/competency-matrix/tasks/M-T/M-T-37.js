export default {
  id: 'M-T-37',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.2',
      thinkingSub: '1.2',
      title: 'Ki a legmagasabb?',
      difficulty: 2,
      scenario: 'Négy negyedikes gyerek megmérte a magasságát, és táblázatba írták az adatokat.',
      question: 'Ki a **legmagasabb** a négy gyerek közül?',
      visual: {
        type: 'table',
        caption: 'Gyerekek magassága',
        headers: ['Név', 'Magasság'],
        rows: [
          ['Ádám', '138 cm'],
          ['Bori', '1 m 42 cm'],
          ['Csaba', '145 cm'],
          ['Dóri', '1 m 39 cm']
        ]
      },
      options: ['Ádám', 'Bori', 'Csaba', 'Dóri'],
      answer: 'Csaba',
      keywords: ['összehasonlítás', 'hosszúság', 'centiméter'],
      solution: `Váltsunk át mindent centiméterbe (1 m = 100 cm):

- Ádám: 138 cm
- Bori: 142 cm
- Csaba: **145 cm**
- Dóri: 139 cm

A legnagyobb szám a 145, tehát **Csaba** a legmagasabb.`
    },
    6: {
      contentSub: '1.1.2',
      thinkingSub: '1.1',
      title: 'Tizedestört összehasonlítás',
      difficulty: 2,
      scenario: 'Három fiú magassága: Dávid **1,42 m**, Bence **1,4 m**, Ákos **1,47 m**.',
      question: 'Ki **a legmagasabb**?',
      visual: {
        type: 'table',
        caption: 'Magasságok',
        headers: ['Név', 'Magasság'],
        rows: [
          ['Dávid', '1,42 m'],
          ['Bence', '1,40 m'],
          ['Ákos', '1,47 m']
        ]
      },
      options: ['Dávid', 'Bence', 'Ákos'],
      answer: 'Ákos',
      keywords: ['tizedestört', 'összehasonlítás'],
      solution: '$1,47 > 1,42 > 1,40$. **A legmagasabb Ákos.**'
    },
    8: {
      contentSub: '1.3.2',
      thinkingSub: '1.6',
      title: 'Triatlonváltó összeállítása',
      difficulty: 2,
      scenario: 'Egy sportklub három versenyzője közül választja ki a triatlonváltó tagjait. Az alábbi táblázat a legjobb időeredményeiket mutatja (perc:másodperc,tized). Minden számban a **leggyorsabb** versenyző indul.',
      question: 'Milyen sorrendben induljanak a versenyzők (úszás – kerékpár – futás)?',
      visual: {
        type: 'table',
        caption: 'Legjobb időeredmények (perc:mp,tized)',
        headers: ['Versenyző', 'Úszás', 'Kerékpár', 'Futás'],
        rows: [
          ['Dóra', '12:45,8', '38:12,4', '21:08,5'],
          ['Eszter', '12:49,2', '37:58,9', '21:14,1'],
          ['Fanni', '13:02,0', '38:04,3', '20:59,7']
        ]
      },
      options: [
        'Dóra – Eszter – Fanni',
        'Dóra – Fanni – Eszter',
        'Fanni – Eszter – Dóra',
        'Eszter – Dóra – Fanni'
      ],
      answer: 'Dóra – Eszter – Fanni',
      keywords: ['időeredmény', 'összehasonlítás', 'táblázat'],
      solution: `A leggyorsabb mindig a **legkisebb** időeredmény:
- **Úszás:** 12:45,8 < 12:49,2 < 13:02,0 → **Dóra**
- **Kerékpár:** 37:58,9 < 38:04,3 < 38:12,4 → **Eszter**
- **Futás:** 20:59,7 < 21:08,5 < 21:14,1 → **Fanni**

A helyes sorrend tehát: **Dóra – Eszter – Fanni**.`
    }
  }
};
