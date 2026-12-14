export default {
  id: 'A-K-47',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Félig megtöltött doboz',
      difficulty: 5,
      scenario: 'Egy téglatest alakú doboz **6 cm** hosszú, **5 cm** széles és **4 cm** magas. A doboznak pontosan a **felét** töltöttük meg **1 cm élű** cukorkockákkal.',
      question: 'Hány cukorkocka van most a dobozban?',
      visual: {
        type: 'box3d',
        box: {
          l: 6,
          w: 5,
          h: 4
        },
        cubeEdge: 1,
        unit: 'cm'
      },
      options: ['30 db', '48 db', '60 db', '120 db'],
      answer: '60 db',
      keywords: ['térfogat', 'felezés', 'egységkocka'],
      solution: `Számoljuk ki, hány kocka férne a teljes dobozba!

- Egy rétegben: 6 · 5 = **30 kocka**.
- A 4 rétegben összesen: 30 · 4 = **120 kocka**.

Mivel a doboz csak **félig** van tele: 120 : 2 = **60 cukorkocka** van benne.`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '3.3',
      title: 'Fél akvárium',
      difficulty: 6,
      scenario: 'Egy téglatest akvárium **50 cm × 30 cm × 40 cm**. **Félig** van töltve vízzel.',
      question: 'Hány **liter** víz van benne?',
      visual: {
        type: 'box3d',
        box: {
          l: 50,
          w: 30,
          h: 40
        },
        cubeEdge: 10,
        unit: 'cm'
      },
      options: ['15 l', '30 l', '60 l', '120 l'],
      answer: '30 l',
      keywords: ['térfogat', 'átváltás'],
      solution: `$V = 50 \\cdot 30 \\cdot 40 = 60\\,000$ cm³ $= 60$ l.

Fele: $\\mathbf{30}$ l.`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '3.6',
      title: 'Emelkedő vízszint az akváriumban',
      difficulty: 7,
      scenario: 'Egy **60 cm** hosszú, **40 cm** széles és **50 cm** magas téglatest alakú akváriumban **30 cm** magasan áll a víz. Beletesznek egy **20 cm** élű tömör díszkockát, amely teljesen elmerül a vízben.',
      question: 'Hány centiméter magasan fog állni a víz a kocka behelyezése után? (Egy tizedesjegyre kerekítve.)',
      visual: {
        type: 'box3d',
        box: {
          l: 60,
          w: 40,
          h: 50
        },
        cubeEdge: 20,
        unit: 'cm'
      },
      options: ['3,3 cm', '32,7 cm', '33,3 cm', '50,0 cm'],
      answer: '33,3 cm',
      keywords: ['térfogat', 'kiszorított víz', 'téglatest', 'kocka'],
      solution: `**1. Az akvárium alapterülete:**
$T = 60 \\cdot 40 = 2400\\text{ cm}^2$.

**2. A díszkocka térfogata (ennyi vizet szorít ki):**
$V_k = 20^3 = 8000\\text{ cm}^3$.

**3. A vízszint emelkedése:**
$\\Delta h = \\frac{V_k}{T} = \\frac{8000}{2400} = \\frac{10}{3} \\approx 3{,}33\\text{ cm}$.

**4. Az új vízszint:**
$30 + 3{,}33 \\approx \\mathbf{33{,}3\\text{ cm}}$ (mivel $33{,}3 > 20$ és $33{,}3 < 50$, a kocka valóban teljesen elmerül, és a víz nem folyik ki).

*A 3,3 cm csak az emelkedés; a 32,7 cm az oldallap ($60 \\cdot 50$) területével osztva jön ki; az 50,0 cm pedig egyszerűen hozzáadja a kocka élhosszát.*`
    }
  }
};
