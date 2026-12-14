export default {
  id: 'S-A-14',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.2',
      thinkingSub: '2.1',
      title: 'Faültetés az iskolakertben',
      difficulty: 3,
      scenario: 'A negyedik évfolyam három osztálya facsemetéket ültetett. Az ábra mutatja, hány **csomag** csemetét ültetett el mindegyik osztály. Egy csomagban **20 facsemete** van.',
      question: 'Hány facsemetét ültetett el a három osztály **összesen**?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: '4.a osztály',
            count: 4,
            unit: 'csomag',
            color: '#bbf7d0'
          },
          {
            label: '4.b osztály',
            count: 6,
            unit: 'csomag',
            color: '#86efac'
          },
          {
            label: '4.c osztály',
            count: 5,
            unit: 'csomag',
            color: '#dcfce7'
          }
        ]
      },
      options: ['150 facsemetét', '260 facsemetét', '300 facsemetét', '320 facsemetét'],
      answer: '300 facsemetét',
      keywords: ['piktogram', 'szorzás', 'összegzés'],
      solution: `1. Számoljuk össze a csomagokat:
4 + 6 + 5 = **15 csomag**.

2. Minden csomagban 20 facsemete van:
15 · 20 = **300 facsemete**.

*Vigyázz: 15 csak a csomagok száma, még meg kell szorozni 20-szal!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Medián — páratlan elemszám',
      difficulty: 4,
      scenario: 'Egy tanuló 5 mérési eredménye centiméterben: $145, 152, 148, 156, 150$.',
      question: 'Mennyi a **medián**?',
      options: ['145', '148', '150', '152'],
      answer: '150',
      keywords: ['medián', 'középső érték'],
      solution: `**Rendezés:** $145,\\,148,\\,150,\\,152,\\,156$.

A **középső** (3.) érték: $\\mathbf{150}$.

**A helyes válasz: 150.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.2',
      title: 'Téli reggelek medián hőmérséklete',
      difficulty: 3,
      scenario: 'Egy januári héten reggel 7 órakor a következő hőmérsékleteket mérték egy meteorológiai állomáson: **−4,5 °C; 1,2 °C; −7,0 °C; −2,8 °C; 0,5 °C; −5,1 °C; −1,4 °C**.',
      question: 'Mennyi volt a hét reggeli hőmérsékleteinek **mediánja**?',
      visual: null,
      options: ['−4,5 °C', '−2,8 °C', '−2,7 °C', '−1,4 °C'],
      answer: '−2,8 °C',
      keywords: ['medián', 'negatív számok', 'sorba rendezés'],
      solution: `A 7 mért hőmérsékletet növekvő sorrendbe rendezzük (a negatív számoknál a nagyobb abszolút értékű a kisebb!):
$$-7{,}0;\\quad -5{,}1;\\quad -4{,}5;\\quad \\mathbf{-2{,}8};\\quad -1{,}4;\\quad 0{,}5;\\quad 1{,}2$$

7 adatnál a középső a 4. elem, tehát a medián **−2,8 °C**.

*A −2,7 °C az adatok számtani átlaga ($-19{,}1 : 7 \\approx -2{,}73$), nem a medián!*`
    }
  }
};
