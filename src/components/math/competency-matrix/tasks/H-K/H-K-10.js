export default {
  id: 'H-K-10',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.4',
      thinkingSub: '3.5',
      title: 'Napijegy vagy heti bérlet?',
      difficulty: 5,
      scenario: 'Az uszodában egy **napijegy 800 Ft**, a **heti bérlet pedig 3 500 Ft** (amivel egy héten bármennyiszer be lehet menni).',
      question: 'Melyik állítás **IGAZ**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Napijegy',
            formula: '800 Ft / alkalom'
          },
          {
            label: 'Heti bérlet',
            formula: '3 500 Ft / hét'
          }
        ]
      },
      options: [
        '4 alkalomra már olcsóbb a heti bérlet.',
        '5 alkalomra a heti bérlettel 500 Ft-ot spórolunk.',
        '3 alkalomra a napijegyek többe kerülnek 3 000 Ft-nál.',
        'Pontosan 5 napijegy kerül annyiba, mint a heti bérlet.'
      ],
      answer: '5 alkalomra a heti bérlettel 500 Ft-ot spórolunk.',
      keywords: ['díjszabás', 'összehasonlítás', 'állítás értékelése'],
      solution: `Számoljuk ki a napijegyek árát különböző alkalomszámokra!

- 3 alkalom: 3 · 800 = 2 400 Ft (ez kevesebb 3 000 Ft-nál → a 3. állítás hamis).
- 4 alkalom: 4 · 800 = 3 200 Ft (ez még olcsóbb, mint a 3 500 Ft-os bérlet → az 1. állítás hamis).
- 5 alkalom: 5 · 800 = 4 000 Ft (nem egyenlő 3 500 Ft-tal → a 4. állítás hamis).

5 alkalomra a különbség: 4 000 − 3 500 = **500 Ft**, tehát a heti bérlettel valóban **500 Ft-ot spórolunk**.

*Vigyázz: mindig számold ki pontosan mind a négy állítást, mielőtt választasz!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Összefüggés — Edzés/hét (óra) × 100m idő (mp)',
      difficulty: 6,
      scenario: 'A pontdiagram edzés/hét (óra) és 100m idő (mp) kapcsolatát mutatja.',
      question: 'Milyen az összefüggés?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Edzés/hét (óra)',
        yLabel: '100m idő (mp)',
        xMin: 0,
        xMax: 10,
        yMin: 12,
        yMax: 18,
        points: [
          {
            x: 1,
            y: 17.5
          },
          {
            x: 2,
            y: 16.8
          },
          {
            x: 3,
            y: 15.8
          },
          {
            x: 4,
            y: 15.2
          },
          {
            x: 5,
            y: 14.9
          },
          {
            x: 6,
            y: 14.2
          },
          {
            x: 7,
            y: 13.8
          },
          {
            x: 8,
            y: 13.5
          },
          {
            x: 9,
            y: 13
          }
        ]
      },
      options: [
        'Több edzés → gyorsabb idő',
        'Edzés/hét nő → 100m csökken',
        'Nincs kapcsolat',
        'Fordított arány'
      ],
      answer: 'Több edzés → gyorsabb idő',
      keywords: ['pontdiagram', 'összefüggés'],
      solution: 'A pontok trendje: **Több edzés → gyorsabb idő**.'
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '3.1',
      title: 'Ételfutár délelőtti kiszállításai',
      difficulty: 7,
      scenario: 'Egy kerékpáros ételfutár négy délelőtti kiszállításának adatait rögzítette a rendszer az alábbi táblázatban. Az átlagsebességet a tényleges kiszállítási idő (indulástól érkezésig) alapján számolják.',
      question: 'Melyik állítás **HAMIS** a táblázat adatai alapján?',
      visual: {
        type: 'table',
        caption: 'Délelőtti kiszállítások adatai',
        headers: ['Fuvar', 'Rendelés', 'Indulás', 'Érkezés', 'Távolság (km)'],
        rows: [
          ['I.', '10:05', '10:12', '10:27', '4,5'],
          ['II.', '10:35', '10:40', '10:52', '3,0'],
          ['III.', '11:02', '11:10', '11:30', '6,4'],
          ['IV.', '11:38', '11:44', '11:56', '3,6']
        ]
      },
      options: [
        'A II. fuvarnál volt a legkisebb a futár átlagsebessége.',
        'A leghosszabb távolságú fuvarnál telt el a legtöbb idő a rendelés és az indulás között.',
        'A futár összesen 17,5 km-t tett meg a négy kiszállítás alatt.',
        'A IV. fuvar átlagsebessége nagyobb volt, mint az I. fuvaré.'
      ],
      answer: 'A IV. fuvar átlagsebessége nagyobb volt, mint az I. fuvaré.',
      keywords: ['táblázat', 'időszámítás', 'átlagsebesség', 'állítások értékelése'],
      solution: `Számítsuk ki fuvaronként a várakozási időt, a menetidőt és az átlagsebességet:
- **I. fuvar:** várakozás $7$ perc; menetidő $15\\text{ perc} = 0{,}25\\text{ h}$; $v = \\frac{4{,}5}{0{,}25} = 18\\text{ km/h}$.
- **II. fuvar:** várakozás $5$ perc; menetidő $12\\text{ perc} = 0{,}2\\text{ h}$; $v = \\frac{3{,}0}{0{,}2} = 15\\text{ km/h}$.
- **III. fuvar:** várakozás $8$ perc; menetidő $20\\text{ perc} = \\frac{1}{3}\\text{ h}$; $v = \\frac{6{,}4}{1/3} = 19{,}2\\text{ km/h}$.
- **IV. fuvar:** várakozás $6$ perc; menetidő $12\\text{ perc} = 0{,}2\\text{ h}$; $v = \\frac{3{,}6}{0{,}2} = 18\\text{ km/h}$.

Összes megtett út: $4{,}5 + 3{,}0 + 6{,}4 + 3{,}6 = 17{,}5\\text{ km}$.

Az I. és a IV. fuvar átlagsebessége **egyenlő** ($18\\text{ km/h}$), ezért a negyedik állítás **HAMIS**.

*Sokan azért hiszik gyorsabbnak a IV. fuvart, mert kevesebb percig tartott ($12 < 15$), de a megtett út is arányosan rövidebb volt.*`
    }
  }
};
