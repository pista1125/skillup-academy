export default {
  id: 'H-A-49',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Csomagküldés díja',
      difficulty: 2,
      scenario: 'A postán egy doboz feladása **600 Ft** alapdíjba kerül, és ezen felül minden kilogrammért **200 Ft**-ot kell fizetni.',
      question: 'Mennyibe kerül egy **6 kg**-os csomag feladása?',
      visual: {
        type: 'table',
        caption: 'Csomagküldési díjak',
        headers: ['Tömeg', 'Díj'],
        rows: [
          ['1 kg', '800 Ft'],
          ['2 kg', '1 000 Ft'],
          ['3 kg', '1 200 Ft'],
          ['6 kg', '?']
        ]
      },
      options: ['1 200 Ft', '1 600 Ft', '1 800 Ft', '2 000 Ft'],
      answer: '1 800 Ft',
      keywords: ['hozzárendelési szabály', 'táblázat', 'alapdíj'],
      solution: `1. A 6 kg tömegdíja: 6 · 200 = 1 200 Ft.
2. Ehhez hozzáadjuk az alapdíjat: 1 200 + 600 = **1 800 Ft**.

*Vigyázz: nem lehet egyszerűen megduplázni a 3 kg-os csomag 1 200 Ft-os díját, mert akkor az alapdíjat kétszer számolnád!*`
    },
    6: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Taxiviteldíj — 12 km',
      difficulty: 4,
      scenario: 'Egy taxi **alapdíja 900 Ft**, kilométerdíja **320 Ft/km**.',
      question: 'Mennyi a viteldíj **12 km** után?',
      visual: {
        type: 'formula',
        formula: 'díj = 900 + 320 · km',
        variables: [
          {
            name: 'km',
            desc: 'megtett km'
          }
        ],
        example: {
          km: 12
        }
      },
      options: ['3840 Ft', '4200 Ft', '4740 Ft', '5040 Ft'],
      answer: '4740 Ft',
      keywords: ['hozzárendelés', 'behelyettesítés'],
      solution: '$900 + 320 \\cdot 12 = 900 + 3840 = \\mathbf{4740}$ Ft.'
    },
    8: {
      contentSub: '2.3.1',
      thinkingSub: '2.4',
      title: 'Futárcég csomagküldési díja',
      difficulty: 5,
      scenario: 'Egy futárcég a csomagküldés díját a **$D = 850 + 180 \\cdot m + 25 \\cdot k$** képlet alapján számolja, ahol $m$ a csomag tömege (kg), $k$ pedig a szállítási távolság (km). Anna egy **4 kg**-os csomagot adott fel, és összesen **2170 Ft**-ot fizetett.',
      question: 'Hány kilométer távolságra küldte Anna a csomagot?',
      visual: {
        type: 'formula',
        formula: 'D = 850 + 180 · m + 25 · k',
        variables: [
          {
            name: 'D',
            desc: 'teljes szállítási díj (2170 Ft)'
          },
          {
            name: 'm',
            desc: 'csomag tömege (4 kg)'
          },
          {
            name: 'k',
            desc: 'távolság (km)'
          }
        ]
      },
      options: ['20 km', '24 km', '32 km', '52,8 km'],
      answer: '24 km',
      keywords: ['képlet átrendezése', 'behelyettesítés', 'egyenlet'],
      solution: `Helyettesítsük be $D = 2170$-et és $m = 4$-et a képletbe:
$$2170 = 850 + 180 \\cdot 4 + 25 \\cdot k$$
$$2170 = 850 + 720 + 25k$$
$$2170 = 1570 + 25k$$

Vonjunk ki 1570-et, majd osszunk 25-tel:
$$25k = 2170 - 1570 = 600$$
$$k = 600 : 25 = \\mathbf{24}\\text{ km}.$$

*Az 52,8 km akkor adódna, ha elfelejtenénk levonni a tömegdíjat ($180 \\cdot 4 = 720$ Ft), csak a 850 Ft alapdíjat vonnánk le.*`
    }
  }
};
