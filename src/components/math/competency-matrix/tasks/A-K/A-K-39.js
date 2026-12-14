export default {
  id: 'A-K-39',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Kerti medence csempézése',
      difficulty: 7,
      scenario: 'Egy téglatest alakú kis kerti medence **4 m** hosszú, **3 m** széles és **1 m** mély. Az **alját** és a **négy oldalfalát** belülről 1 m²-es lapokkal burkolják (a teteje nyitott).',
      question: 'Hány **m²** burkolólapra van szükség összesen?',
      visual: {
        type: 'box3d',
        box: {
          l: 4,
          w: 3,
          h: 1
        },
        cubeEdge: null,
        unit: 'm'
      },
      options: ['12 m²', '20 m²', '26 m²', '38 m²'],
      answer: '26 m²',
      keywords: ['felszín', 'téglatest', 'terület'],
      solution: `Számoljuk ki külön az alját és a négy oldalfalat!

- **Alja:** 4 · 3 = **12 m²**
- **Két hosszabb oldalfal:** 2 · (4 · 1) = **8 m²**
- **Két rövidebb oldalfal:** 2 · (3 · 1) = **6 m²**

Összesen: 12 + 8 + 6 = **26 m²**.

*Vigyázz: a 38 m² akkor jönne ki, ha a medence nyitott tetejét is leburkolnánk!*`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '3.3',
      title: 'Medence csempézése — alj és oldalak',
      difficulty: 7,
      scenario: 'Egy téglatest medence **4 m × 3 m** aljú és **2 m** mély. Az **alját és oldalfalait** csempézzük **20 cm × 20 cm**-es lapokkal.',
      question: 'Hány csempe kell?',
      visual: {
        type: 'box3d',
        box: {
          l: 4,
          w: 3,
          h: 2
        },
        cubeEdge: 1,
        unit: 'm'
      },
      answer: '1000 csempe',
      keywords: ['felszín', 'burkolás'],
      solution: `**Felszín (alj + 4 oldalfal, felül nyitott):**

$A = 4 \\cdot 3 + 2(4 \\cdot 2) + 2(3 \\cdot 2) = 12 + 16 + 12 = 40$ m².

$40$ m² $= 400\\,000$ cm². Egy csempe $20 \\cdot 20 = 400$ cm².

$\\dfrac{400000}{400} = \\mathbf{1000}$ db.`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '3.2',
      title: 'Úszómedence csempézése',
      difficulty: 6,
      scenario: 'Egy **8 m × 5 m** alapterületű, **1,6 m** mély téglatest alakú medence alját és négy oldalfalát **20 cm × 20 cm**-es mozaiklapokkal burkolják. A lapokat **25 darabos** dobozokban árulják, és a kiszámolt dobozszámon felül **2 tartalék dobozt** is vesznek a vágások miatt.',
      question: 'Hány doboz mozaiklapot vásárolnak összesen?',
      visual: {
        type: 'box3d',
        box: {
          l: 8,
          w: 5,
          h: 1.6
        },
        cubeEdge: null,
        unit: 'm'
      },
      options: ['82 doboz', '83 doboz', '84 doboz', '124 doboz'],
      answer: '84 doboz',
      keywords: ['téglatest', 'felszín', 'lefedés', 'felfelé kerekítés'],
      solution: `**1. Burkolandó felület (alj + 4 oldalfal, tető nélkül):**
- Alj: $8 \\cdot 5 = 40\\text{ m}^2$.
- Négy oldalfal: $2 \\cdot (8 + 5) \\cdot 1{,}6 = 26 \\cdot 1{,}6 = 41{,}6\\text{ m}^2$.
- Összesen: $40 + 41{,}6 = 81{,}6\\text{ m}^2$.

**2. Egy doboz területe:**
Egy lap $0{,}2 \\cdot 0{,}2 = 0{,}04\\text{ m}^2$, így 1 doboz (25 lap) pontosan $25 \\cdot 0{,}04 = 1\\text{ m}^2$.

**3. Dobozok száma:**
$81{,}6\\text{ m}^2$-hez felfelé kerekítve **82 doboz** kell, plusz 2 tartalék doboz: $82 + 2 = \\mathbf{84\\text{ doboz}}$.

*A 83 doboz lefelé kerekítéssel, a 124 doboz a medence „tetejének” beleszámításával jön ki.*`
    }
  }
};
