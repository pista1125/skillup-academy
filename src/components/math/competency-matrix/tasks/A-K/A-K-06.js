export default {
  id: 'A-K-06',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Színes papír a játékdobozra',
      difficulty: 6,
      scenario: 'Egy felül nyitott, téglatest alakú játékdoboz **5 dm** hosszú, **3 dm** széles és **2 dm** magas. A **négy oldallapját** kívülről színes papírral vonjuk be (az alját és a nyitott tetejét nem).',
      question: 'Hány **dm²** színes papírra van szükség összesen?',
      visual: {
        type: 'box3d',
        box: {
          l: 5,
          w: 3,
          h: 2
        },
        cubeEdge: null,
        unit: 'dm'
      },
      options: ['16 dm²', '30 dm²', '32 dm²', '47 dm²'],
      answer: '32 dm²',
      keywords: ['téglatest', 'felszín', 'oldallap'],
      solution: `Számoljuk ki a négy oldallap területét páronként!

- Elülső és hátsó lap (mindkettő 5 dm × 2 dm): 5 · 2 = 10 dm², kettő együtt: 2 · 10 = **20 dm²**.
- Bal és jobb oldali lap (mindkettő 3 dm × 2 dm): 3 · 2 = 6 dm², kettő együtt: 2 · 6 = **12 dm²**.

Összesen: 20 + 12 = **32 dm²**.

*Vigyázz: a 16 dm² csak két oldal (egy elülső és egy oldalsó), a 47 dm² pedig az alját (5 · 3 = 15 dm²) is beleszámolja!*`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Akvárium felszíne',
      difficulty: 6,
      scenario: 'Egy **nyitott tetejű** akvárium mérete **50 cm × 30 cm × 40 cm** (hossz × szélesség × magasság). Be akarjuk vonni az üveglapokat matricával **kívülről** (a tető nyitott, oda nem kell matrica).',
      question: 'Hány **cm²** matricára lesz szükség?',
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
      answer: '7900 cm²',
      keywords: ['felszín', 'téglatest', 'gyakorlati feladat'],
      solution: `**Lépések (tető nélkül):**

1. Alj: $50 \\cdot 30 = 1500$ cm².
2. Két hosszú oldal: $2 \\cdot (50 \\cdot 40) = 4000$ cm².
3. Két rövid oldal: $2 \\cdot (30 \\cdot 40) = 2400$ cm².
4. Összesen: $1500 + 4000 + 2400 = \\mathbf{7900}$ cm².`
    },
    8: {
      contentSub: '3.2.4',
      thinkingSub: '3.2',
      title: 'Díszkockák az akváriumban',
      difficulty: 6,
      scenario: 'Egy **60 cm** hosszú, **30 cm** széles és **40 cm** magas, felül nyitott akváriumban **30 cm** magasan áll a víz. Óvatosan beleengednek **két egyforma**, **15 cm** élű tömör díszkockát, amelyek teljesen elmerülnek.',
      question: 'Hány centiméterrel emelkedik meg a vízszint, és kifolyik-e a víz az akváriumból?',
      visual: {
        type: 'box3d',
        box: {
          l: 60,
          w: 30,
          h: 40
        },
        cubeEdge: 15,
        unit: 'cm'
      },
      options: [
        '1,875 cm-rel emelkedik, nem folyik ki',
        '3,75 cm-rel emelkedik, nem folyik ki',
        '5,625 cm-rel emelkedik, nem folyik ki',
        '11,25 cm-rel emelkedik, kifolyik a víz'
      ],
      answer: '3,75 cm-rel emelkedik, nem folyik ki',
      keywords: ['téglatest', 'térfogat', 'vízszint-emelkedés'],
      solution: `**Az akvárium alapterülete:** $T = 60 \\cdot 30 = 1800\\text{ cm}^2$.

**A két díszkocka össztérfogata:** $V = 2 \\cdot 15^3 = 2 \\cdot 3375 = 6750\\text{ cm}^3$.

**Vízszint-emelkedés:** $\\Delta h = \\dfrac{V}{T} = \\dfrac{6750}{1800} = \\mathbf{3{,}75\\text{ cm}}$.

**Új vízszint:** $30 + 3{,}75 = 33{,}75\\text{ cm} < 40\\text{ cm}$, tehát **nem folyik ki**.

*Az 1,875 cm csak egyetlen kockával számol; az 5,625 cm akkor adódik, ha az alapterület helyett a $30 \\times 40$-es oldallappal osztunk.*`
    }
  }
};
