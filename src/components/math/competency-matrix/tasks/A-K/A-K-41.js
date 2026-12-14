export default {
  id: 'A-K-41',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.2',
      thinkingSub: '3.6',
      title: 'Nagyobb kockák a dobozban',
      difficulty: 7,
      scenario: 'Egy doboz belseje **7 cm** hosszú, **4 cm** széles és **4 cm** magas. **2 cm élű** fakockákat pakolunk bele úgy, hogy a doboz tetejét le tudjuk zárni.',
      question: '**Legfeljebb hány** 2 cm élű fakocka fér a dobozba?',
      visual: {
        type: 'box3d',
        box: {
          l: 7,
          w: 4,
          h: 4
        },
        cubeEdge: 2,
        unit: 'cm'
      },
      options: ['10', '12', '14', '16'],
      answer: '12',
      keywords: ['pakolás', 'kocka', 'maradék', 'térfogat'],
      solution: `Nézzük meg külön-külön, hány **2 cm élű** kocka fér el az egyes irányokban!

- **Hosszában (7 cm):** 3 kocka fér el (3 · 2 = 6 cm), a maradék 1 cm-be nem fér új kocka.
- **Szélességében (4 cm):** 4 : 2 = **2 kocka**.
- **Magasságában (4 cm):** 4 : 2 = **2 réteg**.

Összesen: 3 · 2 · 2 = **12 fakocka**.

*Vigyázz: ha a térfogatokat osztanád el (112 : 8 = 14), az becsapna, mert a megmaradó 1 cm-es résbe nem lehet kettévágni egy fakockát!*`
    },
    6: {
      contentSub: '3.2.2',
      thinkingSub: '3.3',
      title: 'Raktár — dobozok',
      difficulty: 7,
      scenario: 'Egy **6 m × 4 m × 3 m** raktárba **1 m × 1 m × 1 m**-es kockákat pakolunk. Egy sor 1 m magas, sorokat egymás fölé is tehetünk.',
      question: 'Hány kocka fér be (**maximum**)?',
      visual: {
        type: 'box3d',
        box: {
          l: 6,
          w: 4,
          h: 3
        },
        cubeEdge: 1,
        unit: 'm'
      },
      answer: '72',
      keywords: ['térfogat', 'raktár'],
      solution: '$6 \\cdot 4 \\cdot 3 = \\mathbf{72}$ kocka.'
    },
    8: {
      contentSub: '3.2.2',
      thinkingSub: '3.2',
      title: 'Kéménytéglák raklapon',
      difficulty: 7,
      scenario: 'Egy kerti kemence kéményét **25 cm × 12 cm × 6,5 cm** méretű téglákból építik. Minden sorba pontosan **4 tégla** kerül (vízszintesen fektetve, így egy sor **6,5 cm** magas; a habarcs vastagságát elhanyagoljuk). A kéményt **3,9 m** magasra tervezik. A téglákat csak bontatlan, **90 darabos** raklapokon lehet megvenni.',
      question: 'Hány **raklap** téglát kell megvásárolni?',
      visual: {
        type: 'box3d',
        box: {
          l: 25,
          w: 12,
          h: 6.5
        },
        cubeEdge: null,
        unit: 'cm'
      },
      options: ['1 raklap', '2 raklap', '3 raklap', '4 raklap'],
      answer: '3 raklap',
      keywords: ['felfelé kerekítés', 'mértékegység-átváltás', 'valós helyzet'],
      solution: `**1. A kémény magassága cm-ben:** $3{,}9\\text{ m} = 390\\text{ cm}$.

**2. Hány sor tégla kell?**
$390 : 6{,}5 = 60$ sor.

**3. Összes szükséges tégla:**
$60 \\cdot 4 = 240$ tégla.

**4. Raklapok száma:**
$240 : 90 = 2{,}66\\dots$ — mivel a raklap nem bontható meg, 2 raklap ($180$ tégla) kevés lenne, ezért **3 raklapot** kell venni.

*Az 1 raklap a soronkénti 4 tégla elfelejtésével ($60 : 90$), a 2 raklap pedig lefelé kerekítéssel adódik.*`
    }
  }
};
