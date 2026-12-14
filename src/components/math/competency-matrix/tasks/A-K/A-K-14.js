export default {
  id: 'A-K-14',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.2',
      thinkingSub: '3.2',
      title: 'Doboz a kockavárnak',
      difficulty: 6,
      scenario: 'Marci **1 cm** élű kis kockákból építette ezt a várat. Szeretne hozzá egy olyan téglatest alakú dobozt, amelybe a vár **szétszedés nélkül** pontosan belefér.',
      question: 'Mekkora a **legkisebb** ilyen doboz?',
      visual: {
        type: 'cubeStack',
        heights: [
          [2, 1, 0, 1],
          [1, 3, 2, 0]
        ],
        front: true
      },
      options: ['3 cm × 2 cm × 2 cm', '4 cm × 2 cm × 3 cm', '4 cm × 3 cm × 3 cm', '4 cm × 4 cm × 3 cm'],
      answer: '4 cm × 2 cm × 3 cm',
      keywords: ['befoglaló test', 'téglatest', 'kockaépítmény'],
      solution: `Mérjük meg a vár legnagyobb kiterjedését mindhárom irányban!

- **Szélesség (balról jobbra):** 4 oszlop → **4 cm**.
- **Mélység (elölről hátra):** 2 sor → **2 cm**.
- **Magasság (alulról felfelé):** a legmagasabb torony 3 kocka magas → **3 cm**.

A legkisebb doboz tehát **4 cm × 2 cm × 3 cm** méretű.`
    },
    6: {
      contentSub: '3.2.2',
      thinkingSub: '3.3',
      title: 'Legkisebb befoglaló kocka',
      difficulty: 6,
      scenario: 'Egy szobor befoglaló téglatestje **7 cm × 5 cm × 4 cm**. Olyan **kocka** alakú vitrint készítünk, amelyben a szobor elfér, de a kocka éle **egész szám** cm.',
      question: 'Mekkora a **legkisebb** megfelelő kocka éle, és mennyi az üres tér térfogata?',
      visual: {
        type: 'box3d',
        box: {
          l: 7,
          w: 5,
          h: 4
        },
        cubeEdge: 7,
        unit: 'cm'
      },
      options: ['5 cm; 95 cm³', '7 cm; 203 cm³', '7 cm; 343 cm³', '8 cm; 372 cm³'],
      answer: '7 cm; 203 cm³',
      keywords: ['befoglaló test', 'térfogat', 'kocka'],
      solution: `A kockának be kell fogadnia a téglatest **legnagyobb élét**: $\\max(7,5,4) = 7$ cm.

**Kocka térfogata:** $7^3 = 343$ cm³.

**Szobor (téglatest) térfogata:** $7 \\cdot 5 \\cdot 4 = 140$ cm³.

**Üres tér:** $343 - 140 = \\mathbf{203}$ cm³.`
    },
    8: {
      contentSub: '3.2.2',
      thinkingSub: '3.5',
      title: 'Befér-e a fémrúd a szerszámosládába?',
      difficulty: 7,
      scenario: 'Egy téglatest alakú szerszámosláda belső méretei **60 cm × 45 cm × 40 cm**. Szeretnének beletenni egy **82 cm** hosszú, vékony fémrudat úgy, hogy a láda tetejét teljesen le lehessen csukni.',
      question: 'Befér-e a 82 cm-es rúd a ládába, és mekkora a láda leghosszabb belső (test)átlója?',
      visual: {
        type: 'box3d',
        box: {
          l: 60,
          w: 45,
          h: 40
        },
        cubeEdge: null,
        unit: 'cm'
      },
      options: [
        'Nem fér be, mert a leghosszabb él csak 60 cm.',
        'Nem fér be, mert az alaplap átlója csak 75 cm.',
        'Befér, mert a testátló pontosan 85 cm.',
        'Befér, mert a testátló pontosan 100 cm.'
      ],
      answer: 'Befér, mert a testátló pontosan 85 cm.',
      keywords: ['térbeli Pitagorasz-tétel', 'testátló', 'befoglaló test'],
      solution: `Egy téglatestben a leghosszabb egyenes szakasz a **testátló**, amelyet két Pitagorasz-tétellel kapunk meg:

1. **Alaplap átlója:**
$d = \\sqrt{60^2 + 45^2} = \\sqrt{3600 + 2025} = \\sqrt{5625} = 75\\text{ cm}$.

2. **Testátló** (az alaplap átlója és a magasság derékszöget zár be):
$D = \\sqrt{75^2 + 40^2} = \\sqrt{5625 + 1600} = \\sqrt{7225} = \\mathbf{85\\text{ cm}}$.

Mivel $82\\text{ cm} < 85\\text{ cm}$, a fémrúd **befér** átlósan a ládába.

*Gyakori csapda, hogy csak az alaplap 75 cm-es átlóját vizsgáljuk, és elfelejtjük kihasználni a doboz 40 cm-es magasságát.*`
    }
  }
};
