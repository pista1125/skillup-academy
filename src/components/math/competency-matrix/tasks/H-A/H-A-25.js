export default {
  id: 'H-A-25',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Téglalépcső 9. foka',
      difficulty: 6,
      scenario: 'A kőműves egy lépcsőt rak téglákból. Az 1. fokhoz **2 tégla**, a 2. fokhoz **5 tégla**, a 3. fokhoz **8 tégla**, a 4. fokhoz **11 tégla** kell.',
      question: 'Hány téglából áll a **9. lépcsőfok**, ha a szabály változatlan marad?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. fok',
            count: 2
          },
          {
            label: '2. fok',
            count: 5
          },
          {
            label: '3. fok',
            count: 8
          },
          {
            label: '4. fok',
            count: 11
          }
        ]
      },
      options: ['23 db', '26 db', '27 db', '29 db'],
      answer: '26 db',
      keywords: ['sorozat', 'szabálykövetés', 'adott sorszámú elem'],
      solution: `Minden következő lépcsőfokhoz **3-mal több** tégla kell (2, 5, 8, 11).

A 4. foktól a 9. fokig **5 lépés** van (9 − 4 = 5), mindegyiknél +3 tégla:
- 5 · 3 = 15 további tégla
- 11 + 15 = **26 tégla**

*Ellenőrzés felsorolással: 5. fok: 14, 6. fok: 17, 7. fok: 20, 8. fok: 23, 9. fok: **26**.*`
    },
    6: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Sorozat 10. eleme',
      difficulty: 4,
      scenario: 'Egy sorozat első tagja **1**, minden következő **2-vel több**.',
      question: 'Mi a **10.** eleme?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            count: 1,
            label: '1. sor'
          },
          {
            count: 3,
            label: '2. sor'
          },
          {
            count: 5,
            label: '3. sor'
          },
          {
            count: 7,
            label: '4. sor'
          }
        ]
      },
      options: ['17', '19', '21', '23'],
      answer: '19',
      keywords: ['sorozat'],
      solution: '$a_n = 1 + 2(n-1) = 1 + 2 \\cdot 9 = 19$.'
    },
    8: {
      contentSub: '2.1.2',
      thinkingSub: '2.4',
      title: 'Két gyertya égése — mikor lesznek egyformák?',
      difficulty: 7,
      scenario: 'Két különböző gyertyát egyszerre gyújtanak meg. A vonaldiagram az első 3 óra során mutatja a magasságuk csökkenését; mindkét gyertya egyenletesen ég tovább a teljes elégésig.',
      question: 'Hány óra elteltével lesz a két gyertya **pontosan egyforma magas**, és milyen magasak lesznek ekkor?',
      visual: {
        type: 'lineChart',
        xLabel: 'Eltelt idő (óra)',
        yLabel: 'Magasság (cm)',
        yMin: 0,
        yMax: 25,
        series: [
          {
            name: 'A gyertya',
            color: '#2563eb',
            points: [
              {
                x: '0 ó',
                y: 24
              },
              {
                x: '1 ó',
                y: 21
              },
              {
                x: '2 ó',
                y: 18
              },
              {
                x: '3 ó',
                y: 15
              }
            ]
          },
          {
            name: 'B gyertya',
            color: '#f59e0b',
            points: [
              {
                x: '0 ó',
                y: 18
              },
              {
                x: '1 ó',
                y: 16.5
              },
              {
                x: '2 ó',
                y: 15
              },
              {
                x: '3 ó',
                y: 13.5
              }
            ]
          }
        ]
      },
      options: [
        '4 óra múlva, 12 cm magasan',
        '4 óra múlva, 10 cm magasan',
        '5 óra múlva, 9 cm magasan',
        '3,5 óra múlva, 13,5 cm magasan'
      ],
      answer: '4 óra múlva, 12 cm magasan',
      keywords: ['lineáris függvény', 'metszéspont', 'grafikon folytatása', 'egyenlet'],
      solution: `Olvassuk le a grafikonról a két gyertya kezdőmagasságát és óránkénti fogyását:
- **A gyertya:** $24$ cm-ről indul, óránként $3$ cm-t fogy $\\implies h_A(t) = 24 - 3t$.
- **B gyertya:** $18$ cm-ről indul, 2 óra alatt $3$ cm-t, tehát óránként $1{,}5$ cm-t fogy $\\implies h_B(t) = 18 - 1{,}5t$.

Egyenlőségük feltétele:
$$24 - 3t = 18 - 1{,}5t$$
$$6 = 1{,}5t \\implies t = \\mathbf{4}\\text{ óra}.$$

Ekkor a közös magasság:
$$h_A(4) = 24 - 3 \\cdot 4 = \\mathbf{12}\\text{ cm} \\quad (h_B(4) = 18 - 6 = 12\\text{ cm}).$$

*Az 5 óra / 9 cm akkor jön ki, ha a B gyertya fogyását 2 cm/órának olvassuk le.*`
    }
  }
};
