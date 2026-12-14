export default {
  id: 'S-T-11',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.7',
      thinkingSub: '1.4',
      title: 'Utak a kilátón át',
      difficulty: 3,
      scenario: 'A táborból a kilátóhoz **2 ösvény** vezet (Patak út, Erdő út). A kilátótól a tóhoz **3 ösvény** vezet (Kék, Sárga, Zöld).',
      question: 'Hány különböző útvonalon juthatunk el a táborból a kilátón át a tóhoz?',
      visual: {
        type: 'treeDiagram',
        root: 'Tábor',
        levels: [
          {
            label: 'Kilátóig',
            branches: ['Patak út', 'Erdő út']
          },
          {
            label: 'Tóig',
            branches: ['Kék', 'Sárga', 'Zöld']
          }
        ]
      },
      options: ['5 útvonalon', '6 útvonalon', '8 útvonalon', '9 útvonalon'],
      answer: '6 útvonalon',
      keywords: ['eseménygráf', 'útvonalak', 'fadiagram'],
      solution: `A kilátóig 2-féleképpen, onnan a tóig mindkét esetben 3-féleképpen mehetünk tovább:
2 · 3 = **6 útvonalon** juthatunk el a tóhoz.`
    },
    6: {
      contentSub: '4.7',
      thinkingSub: '1.4',
      title: 'Eseménygráf — barátok kézfogása',
      difficulty: 2,
      scenario: '**4 barát** találkozik, és mindenki mindenkivel egyszer kezet fog. A gráf csúcsai a barátok, az élek a kézfogásokat jelölik.',
      question: 'Hány **kézfogás** történik összesen?',
      visual: {
        type: 'treeDiagram',
        root: 'Kézfogások',
        levels: [
          {
            label: '1. barát',
            branches: ['2. baráttal', '3. baráttal', '4. baráttal']
          },
          {
            label: 'További párok',
            branches: ['2-3', '2-4', '3-4']
          }
        ]
      },
      options: ['4', '6', '8', '12'],
      answer: '6',
      keywords: ['gráf', 'élek', 'kézfogás', 'kombinatorika'],
      solution: `**Élek összeszámlálása:**

$4$ csúcs között minden pár egy él. A párok száma:

$$\\dfrac{4 \\cdot 3}{2} = \\mathbf{6}$$

A párok: 1-2, 1-3, 1-4, 2-3, 2-4, 3-4 — összesen **6 kézfogás**.

**A helyes válasz: 6.**`
    },
    8: {
      contentSub: '4.7',
      thinkingSub: '1.4',
      title: 'Sakk-körmérkőzés — játszmák száma',
      difficulty: 4,
      scenario: 'Egy iskolai sakkverseny döntőjébe **6 tanuló** jutott be. Körmérkőzést játszanak, vagyis mindenki pontosan egyszer játszik mindegyik másik döntőssel.',
      question: 'Összesen hány sakkjátszmát játszanak a döntőben?',
      options: ['12', '15', '30', '36'],
      answer: '15',
      keywords: ['teljes gráf', 'élek száma', 'kombinatorika'],
      solution: `A 6 versenyző mindegyike $5$ másik játékossal mérkőzik meg, de így minden játszmát kétszer számoltunk (mindkét fél szemszögéből):

$$\\frac{6 \\cdot 5}{2} = \\frac{30}{2} = \\mathbf{15}.$$

*A 30 akkor adódik, ha megfeledkezünk a 2-vel való osztásról (oda-vissza vágó esetén lenne ennyi).*`
    }
  }
};
