export default {
  id: 'S-A-50',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '2.4',
      title: 'Ülésrend a kirándulóbuszon',
      difficulty: 6,
      scenario: 'Fanni, Gábor, Hanna és Imre négy egymás melletti ülésen ül a buszban (1., 2., 3., 4. szék balról jobbra). Tudjuk, hogy Imre a 4. széken ül, Fanni nem ül a szélén, Hanna közvetlenül Fanni bal oldalán ül, és Gábor nem ül Imre mellett.',
      question: 'Melyik széken ül **Gábor**?',
      options: ['Az 1. széken', 'A 2. széken', 'A 3. széken', 'A 4. széken'],
      answer: 'Az 1. széken',
      keywords: ['logika', 'kizárás', 'ülésrend'],
      solution: `Haladjunk lépésről lépésre a feltételekkel!

1. **Imre** a **4.** széken ül.
2. **Gábor** nem ül Imre mellett, tehát a 3. széken sem ülhet (csak az 1. vagy a 2. széken).
3. **Fanni** nem ül a szélén (sem az 1., sem a 4. széken), tehát a 2. vagy a 3. széken ül, **Hanna** pedig közvetlenül tőle balra:
   - Ha Hanna az 1., Fanni a 2. széken ülne, akkor Gábornak csak a 3. szék maradna — de ő nem ülhet Imre mellett!
   - Ezért **Hanna** a **2.**, **Fanni** pedig a **3.** széken ül.

Így a sorrend: 1. Gábor, 2. Hanna, 3. Fanni, 4. Imre. Gábor tehát **az 1. széken** ül.`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Osztálykirándulás — buszülésrend',
      difficulty: 5,
      scenario: 'Egy osztálykiránduláson a buszon **4 különböző** barát egy négyüléses sorban ül egymás mellett. Bármelyikük bármelyik helyre ülhet.',
      question: 'Hányféle **különböző sorrendben** ülhetnek a helyekre?',
      options: ['12', '16', '24', '48'],
      answer: '24',
      keywords: ['kombinatorika', 'permutáció'],
      solution: `**4 különböző ember permutációja:**

$$4! = 4 \\cdot 3 \\cdot 2 \\cdot 1 = \\mathbf{24}$$

**A helyes válasz: 24.**`
    },
    8: {
      contentSub: '4.7',
      thinkingSub: '2.4',
      title: 'Túraösvények a kilátótól a táborig',
      difficulty: 7,
      scenario: 'Az osztálykiránduláson a Kilátótól a Táborig kijelölt, egyirányú (lefelé vezető) túraösvényeken lehet lejutni. Az egyes pontok közötti ösvények számát a táblázat mutatja.',
      question: 'Hány különböző útvonalon juthat el a csapat a Kilátótól a Táborig?',
      visual: {
        type: 'table',
        caption: 'Egyirányú túraösvények száma',
        headers: ['Szakasz', 'Ösvények száma'],
        rows: [
          ['Kilátó → Forrás', '3'],
          ['Forrás → Tábor', '4'],
          ['Kilátó → Barlang', '2'],
          ['Barlang → Tábor', '5'],
          ['Forrás → Barlang', '2']
        ]
      },
      options: ['16', '22', '42', '52'],
      answer: '52',
      keywords: ['eseménygráf', 'utak összeszámlálása', 'szorzási és összeadási szabály'],
      solution: `A Kilátótól a Táborig háromféle csomópont-sorrendben juthatunk el:

1. **Kilátó → Forrás → Tábor:** $3 \\cdot 4 = 12$ útvonal
2. **Kilátó → Barlang → Tábor:** $2 \\cdot 5 = 10$ útvonal
3. **Kilátó → Forrás → Barlang → Tábor:** $3 \\cdot 2 \\cdot 5 = 30$ útvonal

A három kizáró eset összege:

$$12 + 10 + 30 = \\mathbf{52} \\text{ útvonal}$$

*A 22 akkor jön ki, ha elfelejtjük a Forrás → Barlang összekötő ágat, a 16 pedig a számok téves összeadásából ($3+4+2+5+2$).*`
    }
  }
};
