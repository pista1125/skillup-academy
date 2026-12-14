export default {
  id: 'S-K-41',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '3.6',
      title: 'Háromszálas virágcsokor',
      difficulty: 6,
      scenario: 'A virágboltban **tulipán, nárcisz** és **rózsa** kapható (mindegyikből sok szál van). Nóri pontosan **3 szálból** álló csokrot kér, és szeretné, ha **legalább két különböző** virágfajta lenne benne.',
      question: 'Hány különböző összetételű csokrot köttethet Nóri?',
      options: ['3 csokor', '6 csokor', '7 csokor', '10 csokor'],
      answer: '7 csokor',
      keywords: ['kombinatorika', 'csoportosítás', 'esetvizsgálat'],
      solution: `Vizsgáljuk meg, hány fajta virág lehet a 3 szálas csokorban!

1. **Mindhárom szál különböző (3 fajta):**
   1 tulipán, 1 nárcisz, 1 rózsa → **1 csokor**.
2. **Pontosan 2 fajta virág (2 egyforma + 1 másik):**
   - 2 tulipán + 1 nárcisz, vagy 2 tulipán + 1 rózsa (2 db)
   - 2 nárcisz + 1 tulipán, vagy 2 nárcisz + 1 rózsa (2 db)
   - 2 rózsa + 1 tulipán, vagy 2 rózsa + 1 nárcisz (2 db)
   Összesen 2 + 2 + 2 = **6 csokor**.

Együtt: 1 + 6 = **7 csokor**.

*Vigyázz: a 3 egyforma szálból álló csokrokat (3 tulipán, 3 nárcisz, 3 rózsa) ki kellett zárni, mert a feltétel szerint legalább két fajta kell!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Színes virágok csokra',
      difficulty: 7,
      scenario: 'Egy virágoshoz **5 piros, 3 fehér, 2 sárga** szál érkezett. **3 szálat** választunk (sorrend nem számít).',
      question: 'Hányféleképpen választhatók, **ha mind különböző színű**?',
      options: ['10', '15', '30', '60'],
      answer: '30',
      keywords: ['kombinatorika', 'szorzási elv'],
      solution: `**Egy-egy-egy szál:** piros 5, fehér 3, sárga 2 közül egy-egy.

$$5 \\cdot 3 \\cdot 2 = \\mathbf{30}$$

**A helyes válasz: 30.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Virágcsokor — legalább 2 piros',
      difficulty: 7,
      scenario: 'Egy virágboltban **4 különböző piros** és **3 különböző fehér** virágból szeretnének **3 szálas** csokrot kötni (a szálak sorrendje nem számít).',
      question: 'Hányféle olyan csokor állítható össze, amelyben **legalább 2 piros** virág van?',
      options: ['12', '18', '22', '35'],
      answer: '22',
      keywords: ['kombinatorika', 'kombináció', 'esetbontás'],
      solution: `A „legalább 2 piros” feltétel két egymást kizáró esetet jelent:

1. **Pontosan 2 piros és 1 fehér:**
   $$\\binom{4}{2} \\cdot \\binom{3}{1} = 6 \\cdot 3 = 18 \\text{ csokor.}$$

2. **Mind a 3 szál piros (0 fehér):**
   $$\\binom{4}{3} = 4 \\text{ csokor.}$$

Összesen: $18 + 4 = \\mathbf{22}$ különböző csokor.

*A 18 csak a „pontosan 2 piros” eset, a 35 pedig az összes lehetséges 3 szálas csokor száma ($\\binom{7}{3} = 35$).*`
    }
  }
};
