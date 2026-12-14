export default {
  id: 'M-K-50',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.2',
      thinkingSub: '3.4',
      title: 'Könyvolvasási terv',
      difficulty: 6,
      scenario: 'Zsófi egy **150 oldalas** könyvet olvas. A diagram mutatja, hány oldalt olvasott el hétfőtől csütörtökig. A maradék oldalakat **pénteken és szombaton egyenlően** elosztva akarja elolvasni.',
      question: 'Hány oldalt kell elolvasnia **pénteken**?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Hétfő',
            value: 24,
            color: '#2563eb'
          },
          {
            label: 'Kedd',
            value: 18,
            color: '#2563eb'
          },
          {
            label: 'Szerda',
            value: 30,
            color: '#2563eb'
          },
          {
            label: 'Csütörtök',
            value: 22,
            color: '#2563eb'
          }
        ],
        xLabel: 'Nap',
        yLabel: 'Oldalak száma',
        yMax: 35
      },
      options: ['24 oldal', '28 oldal', '47 oldal', '56 oldal'],
      answer: '28 oldal',
      keywords: ['oszlopdiagram', 'összeadás', 'felezés'],
      solution: `Adjuk össze a hétfőtől csütörtökig elolvasott oldalakat:
24 + 18 + 30 + 22 = **94 oldal**.

Ennyi oldal maradt még hátra a 150-ből:
150 − 94 = **56 oldal**.

Mivel két napra egyenlően osztja el:
56 : 2 = **28 oldal** jut péntekre (és 28 oldal szombatra).

*Vigyázz: az 56 oldal a két napra maradó összes oldal, ezt még felezni kell!*`
    },
    6: {
      contentSub: '1.1.4',
      thinkingSub: '3.3',
      title: 'Statisztika — medián és átlag',
      difficulty: 7,
      scenario: 'Egy osztály **9 tanulójának** tollaslabda eredményei (pont): $12, 15, 14, 10, 20, 11, 14, 18, 14$.',
      question: 'Mennyi az adatsor **mediánja**?',
      visual: {
        type: 'dotPlot',
        caption: 'Eredmények (pont)',
        categories: ['10', '11', '12', '14', '15', '18', '20'],
        counts: [1, 1, 1, 3, 1, 1, 1]
      },
      options: ['12', '14', '14,25', '15'],
      answer: '14',
      keywords: ['medián', 'statisztika', 'sport'],
      solution: `Rendezve: $10, 11, 12, 14, 14, 14, 15, 18, 20$.

9 elem középsője az 5. → **14**.`
    },
    8: {
      contentSub: '1.1.3',
      thinkingSub: '3.5',
      title: 'Adatközpont mentése — belefér-e az éjszakai ablakba?',
      difficulty: 7,
      scenario: 'Egy iskola szerveréről **1,8 TB** (terabájt) adatot kell biztonsági mentésként feltölteni a felhőbe egy **6 órás** éjszakai karbantartási ablak alatt. A hálózat állandó feltöltési sebessége **80 MB/s** (megabájt/másodperc). Az informatikai tízes váltószámmal számolunk: $1\\text{ TB} = 10^6\\text{ MB}$.',
      question: 'Hogyan alakul a biztonsági mentés a 6 órás karbantartási ablakhoz képest?',
      visual: {
        type: 'table',
        caption: 'Szervermentési adatok',
        headers: ['Paraméter', 'Érték'],
        rows: [
          ['Mentendő adatmennyiség', '1,8 TB (1 TB = 10⁶ MB)'],
          ['Feltöltési sebesség', '80 MB/s'],
          ['Karbantartási ablak', '6 óra']
        ]
      },
      options: [
        'Belefér, 15 perccel hamarabb végez',
        'Belefér, pontosan 6 óra alatt végez',
        'Nem fér bele, 15 perccel tovább tart',
        'Nem fér bele, 25 perccel tovább tart'
      ],
      answer: 'Nem fér bele, 15 perccel tovább tart',
      keywords: ['normálalak', 'mértékegység-átváltás', 'időszámítás', 'értékelés'],
      solution: `**1. Adatmennyiség MB-ban:**
$$1{,}8\\text{ TB} = 1{,}8 \\cdot 10^6\\text{ MB} = 1\\,800\\,000\\text{ MB}.$$

**2. Szükséges idő másodpercben:**
$$t = \\dfrac{1\\,800\\,000}{80} = 22\\,500\\text{ s}.$$

**3. Átváltás órára és percre** ($1\\text{ óra} = 3\\,600\\text{ s}$):
$$22\\,500 : 3\\,600 = 6{,}25\\text{ óra} = 6\\text{ óra } 15\\text{ perc}$$
(mert $0{,}25\\text{ óra} = 0{,}25 \\cdot 60 = 15\\text{ perc}$).

A mentés tehát **nem fér bele**, **15 perccel tovább tart** a 6 órás ablaknál.

*A „25 perccel tovább tart” a klasszikus csapda: a $6{,}25\\text{ óra}$ tizedes részét ($0{,}25$) tévesen 25 percnek olvassuk 15 perc helyett.*`
    }
  }
};
