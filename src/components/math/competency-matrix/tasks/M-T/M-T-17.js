export default {
  id: 'M-T-17',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.1',
      thinkingSub: '1.5',
      title: 'Tej a mérőpohárban',
      difficulty: 2,
      scenario: 'A mérőpohárban lévő tej mennyiségét a skála milliliterben mutatja. Egy bögrébe **200 ml** tej fér.',
      question: 'Hány bögrét lehet teleönteni a mérőpohárban lévő tejjel?',
      visual: {
        type: 'scale',
        min: 0,
        max: 1000,
        step: 100,
        unit: 'ml',
        value: 800,
        label: 'Mérőpohár'
      },
      options: ['2 bögrét', '3 bögrét', '4 bögrét', '5 bögrét'],
      answer: '4 bögrét',
      keywords: ['űrtartalom', 'skála', 'osztás'],
      solution: `A mérőpohárban **800 ml** tej van.

800 : 200 = **4 bögrét** lehet teleönteni.`
    },
    6: {
      contentSub: '1.3.1',
      thinkingSub: '1.5',
      title: 'Skála-leolvasás — liszt',
      difficulty: 2,
      scenario: 'A rajzon egy konyhai mérleg kijelzése látható.',
      question: 'Hány g a leolvasott érték?',
      visual: {
        type: 'scale',
        min: 0,
        max: 2000,
        step: 200,
        unit: 'g',
        value: 1400,
        label: 'Konyhai mérleg'
      },
      options: ['1200 g', '1400 g', '1600 g', '1800 g'],
      answer: '1400 g',
      keywords: ['skála', 'leolvasás'],
      solution: `A mutató **1400 g**-nál áll.

**A helyes válasz: 1400 g.**`
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '1.4',
      title: 'Akciós kerékpársisak',
      difficulty: 2,
      scenario: 'Egy sportboltban szezonvégi leárazást tartanak. A kerékpársisak árcédulájának adatai a képen láthatók.',
      question: 'Hány forinttal lett olcsóbb a sisak az akcióban?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Eredeti ár',
            price: '16 000 Ft'
          },
          {
            label: 'Kedvezmény',
            price: '15%'
          }
        ]
      },
      options: ['2 400 Ft', '13 600 Ft', '1 600 Ft', '3 200 Ft'],
      answer: '2 400 Ft',
      keywords: ['százalékérték', 'kedvezmény', 'akció'],
      solution: `A $16\\,000\\text{ Ft}$ $15\\%$-a a kedvezmény összege:
- $10\\% = 1\\,600\\text{ Ft}$,
- $5\\% = 800\\text{ Ft}$,
- $15\\% = 1\\,600 + 800 = \\mathbf{2\\,400}\\text{ Ft}$.

*(Vagy egy lépésben: $16\\,000 \\cdot 0{,}15 = 2\\,400\\text{ Ft}$.) A 13 600 Ft már a csökkentett ár, nem a kedvezmény!*`
    }
  }
};
