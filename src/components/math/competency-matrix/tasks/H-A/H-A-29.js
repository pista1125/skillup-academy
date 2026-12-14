export default {
  id: 'H-A-29',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Biciklikölcsönzés díja',
      difficulty: 3,
      scenario: 'A tóparti kölcsönzőben egy bicikli elviteléért **500 Ft** alapdíjat kell fizetni, és minden megkezdett óráért még **400 Ft**-ot.',
      question: 'Mennyit fizet Zalán, ha **5 órára** kölcsönöz biciklit?',
      visual: {
        type: 'table',
        caption: 'Biciklikölcsönzés díjszabása',
        headers: ['Idő', 'Fizetendő összeg'],
        rows: [
          ['1 óra', '900 Ft'],
          ['2 óra', '1 300 Ft'],
          ['3 óra', '1 700 Ft'],
          ['5 óra', '?']
        ]
      },
      options: ['2 000 Ft', '2 100 Ft', '2 500 Ft', '2 900 Ft'],
      answer: '2 500 Ft',
      keywords: ['hozzárendelési szabály', 'táblázat', 'alapdíj'],
      solution: `Számoljuk ki először az 5 óra óradíját:
- 5 · 400 = 2 000 Ft

Ehhez jön még az egyszeri alapdíj:
- 2 000 + 500 = **2 500 Ft**

*Vigyázz: az 500 Ft alapdíjat csak egyszer kell kifizetni, nem óránként!*`
    },
    6: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Telefondíj — 45 perc',
      difficulty: 4,
      scenario: 'Havi alapdíj: **2500 Ft**, perc: **12 Ft**.',
      question: 'Mennyi a **45 perces** hónap havidíja?',
      visual: {
        type: 'formula',
        formula: 'havidíj = 2500 + 12 · p',
        variables: [
          {
            name: 'p',
            desc: 'percek'
          }
        ],
        example: {
          p: 45
        }
      },
      options: ['2940', '3040', '3140', '3540'],
      answer: '3040',
      keywords: ['hozzárendelés', 'behelyettesítés'],
      solution: '$2500 + 12 \\cdot 45 = 2500 + 540 = 3040$ Ft.'
    },
    8: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Két mobil díjcsomag összehasonlítása',
      difficulty: 5,
      scenario: 'Egy mobilszolgáltató két havi díjcsomagot kínál: az **Alap** csomag havi alapdíja **2400 Ft**, a hívásdíj **18 Ft/perc**; a **Prémium** csomag havi alapdíja **3900 Ft**, a hívásdíj pedig **12 Ft/perc**.',
      question: 'Hány perc beszélgetés esetén kerül pontosan ugyanannyiba a két díjcsomag egy hónapban?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Alap csomag',
            formula: '2400 + 18 · p'
          },
          {
            label: 'Prémium csomag',
            formula: '3900 + 12 · p'
          }
        ]
      },
      options: ['150 perc', '200 perc', '250 perc', '300 perc'],
      answer: '250 perc',
      keywords: ['lineáris függvény', 'metszéspont', 'egyenlet'],
      solution: `Jelölje $p$ a lebeszélt percek számát! A két csomag költsége akkor egyenlő, ha:
$$2400 + 18 \\cdot p = 3900 + 12 \\cdot p$$

Rendezzük az egyenletet:
$$18p - 12p = 3900 - 2400$$
$$6p = 1500 \\implies p = 1500 : 6 = \\mathbf{250}\\text{ perc}.$$

Ellenőrzés: $2400 + 18 \\cdot 250 = 6900$ Ft, és $3900 + 12 \\cdot 250 = 6900$ Ft.

*A 200 perc vagy 300 perc becslésből eredő hiba; az alapdíjak különbségét (1500 Ft) kell elosztani a percdíjak különbségével (6 Ft/perc).*`
    }
  }
};
