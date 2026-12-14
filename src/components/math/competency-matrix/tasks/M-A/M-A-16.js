export default {
  id: 'M-A-16',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.1.4',
      thinkingSub: '2.4',
      title: 'Féláras könyvesbolti akció',
      difficulty: 4,
      scenario: 'A könyvesboltban szombaton minden termék **féláron** kapható. Kristóf megveszi a mesekönyvet és a társasjátékot is.',
      question: 'Hány forintot fizet összesen az akcióban?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Mesekönyv (eredeti ár)',
            price: '2 400 Ft'
          },
          {
            label: 'Társasjáték (eredeti ár)',
            price: '3 600 Ft'
          }
        ]
      },
      options: ['2 400 Ft', '3 000 Ft', '4 200 Ft', '6 000 Ft'],
      answer: '3 000 Ft',
      keywords: ['felezés', 'törtrész', 'vásárlás'],
      solution: `Felezzük meg mindkét termék árát:

- Mesekönyv féláron: 2 400 : 2 = **1 200 Ft**.
- Társasjáték féláron: 3 600 : 2 = **1 800 Ft**.

Összesen: 1 200 + 1 800 = **3 000 Ft**.

*Másképp is számolhatsz: az eredeti ár összesen 2 400 + 3 600 = 6 000 Ft, ennek a fele 6 000 : 2 = **3 000 Ft**.*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '2.3',
      title: '20% kedvezmény — 8500 Ft',
      difficulty: 4,
      scenario: 'Egy termék eredeti ára **8500 Ft**, most **20% kedvezményt** adnak rá.',
      question: 'Mennyibe kerül a kedvezmény után?',
      visual: {
        type: 'priceTag',
        original: 8500,
        discountPercent: 20,
        currency: 'Ft'
      },
      options: ['6300 Ft', '6800 Ft', '7300 Ft', '7800 Ft'],
      answer: '6800 Ft',
      keywords: ['százalékszámítás', 'kedvezmény'],
      solution: `Kedvezmény: $8500 \\cdot \\tfrac{20}{100} = 1700$ Ft.

Fizetendő: $8500 - 1700 = 6800$ Ft.

**A helyes válasz: 6800 Ft.**`
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '2.3',
      title: 'Futóóra adatai',
      difficulty: 5,
      scenario: 'Egy futó sportórája két adatot rögzített edzés közben: **1 kilométerhez 1 250 lépésre** van szüksége, és **20 perc alatt 3 000 lépést** tett meg egyenletes tempóban.',
      question: 'Melyik műveletsorral számítható ki, hogy hány **kilométert** tenne meg ugyanezzel a tempóval **1 óra** alatt?',
      visual: {
        type: 'table',
        caption: 'Sportóra adatai',
        headers: ['Mért adat', 'Érték'],
        rows: [
          ['Lépések száma 1 km-en', '1 250 lépés'],
          ['Lépések száma 20 perc alatt', '3 000 lépés']
        ]
      },
      options: ['3 000 · 3 : 1 250', '3 000 : 3 : 1 250', '3 000 · 20 : 1 250', '1 250 · 3 : 3 000'],
      answer: '3 000 · 3 : 1 250',
      keywords: ['műveletsor felírása', 'arány', 'idő'],
      solution: `1 óra $= 60$ perc, ami a 20 percnek pontosan a **3-szorosa**.

1. **Lépések száma 1 óra alatt:** $3\\,000 \\cdot 3$ ($= 9\\,000$ lépés).
2. **Kilométerek száma:** mivel 1 km-hez $1\\,250$ lépés kell, elosztjuk $1\\,250$-nel:
$\\mathbf{3\\,000 \\cdot 3 : 1\\,250}$ ($= 7{,}2$ km).

*A 3 000 · 20 : 1 250 akkor adódna, ha a 20 percet szorzóként használnánk a 60 : 20 = 3 helyett.*`
    }
  }
};
