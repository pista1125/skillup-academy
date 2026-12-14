export default {
  id: 'S-A-46',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '2.2',
      title: 'Pontszámok a kvízen',
      difficulty: 2,
      scenario: 'A pontdiagram azt mutatja, hány pontot szereztek a gyerekek egy 10 pontos természetismeret-kvízen. Minden kék pötty 1 tanulót jelöl.',
      question: 'Melyik volt a **leggyakoribb** pontszám, és hány tanuló érte el?',
      visual: {
        type: 'dotPlot',
        dots: [
          {
            x: 5,
            count: 1
          },
          {
            x: 6,
            count: 2
          },
          {
            x: 7,
            count: 3
          },
          {
            x: 8,
            count: 5
          },
          {
            x: 9,
            count: 3
          },
          {
            x: 10,
            count: 2
          }
        ],
        xMin: 5,
        xMax: 10,
        label: 'Kvíz pontszámok'
      },
      options: ['7 pont (3 tanuló)', '8 pont (5 tanuló)', '9 pont (3 tanuló)', '10 pont (5 tanuló)'],
      answer: '8 pont (5 tanuló)',
      keywords: ['pontdiagram', 'gyakoriság', 'módusz'],
      solution: `Keressük meg azt a számot, amelyik fölött a legmagasabb a pöttyök oszlopa!

A **8** fölött **5 pötty** van, a többi pontszámnál kevesebb (1, 2 vagy 3).

Tehát a leggyakoribb eredmény a **8 pont (5 tanuló)**.`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Napi rekordhőmérséklet — módusz',
      difficulty: 4,
      scenario: 'Egy héten át feljegyezték a napi maximum-hőmérsékleteket Celsius-fokban: $24, 27, 24, 26, 28, 24, 27$.',
      question: 'Mennyi a hőmérsékletek **módusza**?',
      options: ['24 °C', '26 °C', '27 °C', '28 °C'],
      answer: '24 °C',
      keywords: ['módusz', 'gyakoriság'],
      solution: `**Gyakoriságok:**

- $24$ → **3-szor** (a legtöbbször!)
- $26$ → 1-szer
- $27$ → 2-szer
- $28$ → 1-szer

A **módusz** a leggyakrabban előforduló érték: $\\mathbf{24}$ °C.

**A helyes válasz: 24 °C.**`
    },
    8: {
      contentSub: '4.2',
      thinkingSub: '2.2',
      title: '1000 méteres futás — medián hisztogramról',
      difficulty: 5,
      scenario: 'A 8. évfolyam 40 diákjának 1000 méteres futóeredményeit (perc:másodperc) a hisztogram mutatja. A 40 időeredményt növekvő sorrendbe állítjuk.',
      question: 'Melyik időintervallumba esik az adatsor mediánja?',
      visual: {
        type: 'histogram',
        bins: [
          {
            range: '3:30–3:59',
            count: 4,
            color: '#2563eb'
          },
          {
            range: '4:00–4:29',
            count: 15,
            color: '#2563eb'
          },
          {
            range: '4:30–4:59',
            count: 11,
            color: '#2563eb'
          },
          {
            range: '5:00–5:29',
            count: 7,
            color: '#2563eb'
          },
          {
            range: '5:30–5:59',
            count: 3,
            color: '#2563eb'
          }
        ],
        xLabel: 'Időeredmény (perc:mp)',
        yLabel: 'Tanulók száma (fő)'
      },
      options: ['3:30–3:59', '4:00–4:29', '4:30–4:59', '5:00–5:29'],
      answer: '4:30–4:59',
      keywords: ['hisztogram', 'medián', 'halmozott gyakoriság'],
      solution: `Összesen $4 + 15 + 11 + 7 + 3 = 40$ adat van, ezért a medián a növekvő sorrendben a **20. és 21.** adat átlaga.

Számoljuk a halmozott gyakoriságokat:
- **3:30–3:59:** az 1–4. futó (összesen 4)
- **4:00–4:29:** az 5–19. futó (összesen $4 + 15 = 19$)
- **4:30–4:59:** a 20–30. futó (összesen $19 + 11 = 30$)

A 20. és a 21. adat is a **4:30–4:59** intervallumba esik.

*A 4:00–4:29 a legmagasabb oszlop (módusz sávja), de ott csak a 19. adatig jutunk el!*`
    }
  }
};
