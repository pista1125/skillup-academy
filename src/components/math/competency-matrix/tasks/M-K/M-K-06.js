export default {
  id: 'M-K-06',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.4.1',
      thinkingSub: '3.2',
      title: 'Buszok közös indulása',
      difficulty: 6,
      scenario: 'A városi pályaudvarról reggel **8:00-kor** egyszerre indul a piros, a kék és a zöld busz. Mindegyik járat egyenletes időközönként indul újra.',
      question: 'Mikor indulnak legközelebb **mindhárman egyszerre**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Piros busz',
            formula: '10 percenként'
          },
          {
            label: 'Kék busz',
            formula: '15 percenként'
          },
          {
            label: 'Zöld busz',
            formula: '20 percenként'
          }
        ]
      },
      options: ['8:30-kor', '8:45-kor', '9:00-kor', '9:20-kor'],
      answer: '9:00-kor',
      keywords: ['közös többszörös', 'idő', 'menetrend'],
      solution: `Írjuk fel, hány perc múlva indulnak újra a buszok:
- Piros (10-esével): 10, 20, 30, 40, 50, **60**
- Kék (15-ösével): 15, 30, 45, **60**
- Zöld (20-asával): 20, 40, **60**

A legkisebb közös szám a **60 perc**, vagyis 1 óra. 8:00 + 1 óra = **9:00-kor**.

*Vigyázz: 8:30-kor a piros és a kék valóban egyszerre indul, de a zöld 8:20-kor és 8:40-kor megy!*`
    },
    6: {
      contentSub: '1.4.1',
      thinkingSub: '3.2',
      title: 'Háromféle villamos',
      difficulty: 7,
      scenario: 'Egy megállóban reggel **6:00**-kor egyszerre indul a **4**-es, a **6**-os és a **18**-as villamos. A **4**-es **8 percenként**, a **6**-os **12 percenként**, a **18**-as **20 percenként** jön.',
      question: 'Mikor indul legközelebb **egyszerre mindhárom** villamos?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '4-es',
            formula: '8 percenként',
            result: '8'
          },
          {
            label: '6-os',
            formula: '12 percenként',
            result: '12'
          },
          {
            label: '18-as',
            formula: '20 percenként',
            result: '20'
          }
        ]
      },
      answer: '8:00',
      keywords: ['legkisebb közös többszörös'],
      solution: `**lkkt keresése:**

- $8 = 2^3$
- $12 = 2^2 \\cdot 3$
- $20 = 2^2 \\cdot 5$
- **lkkt(8, 12, 20)** $= 2^3 \\cdot 3 \\cdot 5 = 120$ perc $= 2$ óra.

Tehát legközelebb **6:00 + 2 óra = 8:00**-kor indul egyszerre mindhárom.`
    },
    8: {
      contentSub: '1.1.2',
      thinkingSub: '3.2',
      title: 'Nap és Hold egyszerre az égen',
      difficulty: 6,
      scenario: 'A meteorológiai szolgálat adatai szerint egy tavaszi napon a Nap és a Hold kelési, illetve nyugvási időpontjait a táblázat tartalmazza (a Hold hajnalban nyugodott le, majd délután újra felkelt).',
      question: 'Összesen hány percig volt látható a Nap és a Hold **együtt** az égbolton ezen a napon?',
      visual: {
        type: 'table',
        caption: 'Nap- és holdadatok (adott nap)',
        headers: ['Égitest', 'Látható ettől', 'Látható eddig'],
        rows: [
          ['Nap', '05:47', '19:18'],
          ['Hold (hajnali szakasz)', '00:00', '04:35'],
          ['Hold (esti szakasz)', '17:42', '23:50']
        ]
      },
      options: ['96 perc', '136 perc', '144 perc', '168 perc'],
      answer: '96 perc',
      keywords: ['időintervallum', 'metszet', 'számolás idővel'],
      solution: `Keressük meg a Nap ($05:47$–$19:18$) és a Hold láthatósági időszakai közös részét:

- A hajnali holdidőszak ($00:00$–$04:35$) még napkelte ($05:47$) előtt véget ér, itt nincs átfedés.
- Az esti holdidőszak ($17:42$–$23:50$) átfed a nappallal: a közös intervallum **$17:42$-től $19:18$-ig** tart.

Ennek hossza:
- $17:42$-től $18:00$-ig: $18$ perc,
- $18:00$-tól $19:18$-ig: $1$ óra $18$ perc $= 78$ perc.

Összesen: $18 + 78 = \\mathbf{96 \\text{ perc}}$ (azaz $1$ óra $36$ perc).

*A 144 perc tipikus kivonási hiba ($19 - 17 = 2$ óra, $42 - 18 = 24$ perc $\\to 2$ óra $24$ perc), a 136 perc pedig az 1 óra 36 perc hibás, 100-as alapú átváltása.*`
    }
  }
};
