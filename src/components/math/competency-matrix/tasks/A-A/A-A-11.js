export default {
  id: 'A-A-11',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.2.2',
      thinkingSub: '2.3',
      title: 'Doboz három kockának',
      difficulty: 4,
      scenario: 'Három egyforma, **2 cm** élű kockát egymás mellé, egy sorba teszünk. Olyan téglatest alakú dobozt keresünk, amelybe így, egy sorban éppen belefér a három kocka.',
      question: 'Mekkora a **legkisebb** ilyen doboz?',
      visual: {
        type: 'cubeStack',
        heights: [
          [1, 1, 1]
        ],
        front: false
      },
      options: ['2 cm × 2 cm × 2 cm', '3 cm × 1 cm × 1 cm', '6 cm × 2 cm × 2 cm', '6 cm × 6 cm × 2 cm'],
      answer: '6 cm × 2 cm × 2 cm',
      keywords: ['befoglaló test', 'téglatest', 'kocka'],
      solution: `A három kocka egymás mellett: hosszúság 2 + 2 + 2 = **6 cm**.

Szélessége és magassága ugyanaz, mint egy kockáé: **2 cm** és **2 cm**.

A legkisebb doboz: **6 cm × 2 cm × 2 cm**.`
    },
    6: {
      contentSub: '3.2.2',
      thinkingSub: '2.4',
      title: 'Befoglaló doboz',
      difficulty: 5,
      scenario: 'Egy **4 cm × 3 cm × 2 cm**-es téglatestet egy **kocka** alakú dobozba szeretnénk tenni.',
      question: 'Mekkora a **legkisebb** kocka éle, amelybe a téglatest belefér?',
      visual: {
        type: 'box3d',
        box: {
          l: 4,
          w: 3,
          h: 2
        },
        cubeEdge: 4,
        unit: 'cm'
      },
      options: ['2 cm', '3 cm', '4 cm', '9 cm'],
      answer: '4 cm',
      keywords: ['befoglaló test', 'térbeli gondolkodás'],
      solution: `**Lépések:**

1. A kocka minden éle egyforma.
2. Legalább a téglatest **legnagyobb** élhossza kell: $\\max(4, 3, 2) = 4$.
3. A legkisebb kocka éle: $\\mathbf{4}$ cm.`
    },
    8: {
      contentSub: '3.2.2',
      thinkingSub: '2.4',
      title: 'Mennyi a levegő a dobozban?',
      difficulty: 7,
      scenario: 'Egy henger alakú gyertya átmérője **8 cm**, magassága **20 cm**. A legkisebb olyan téglatest alakú dobozba csomagolják, amelybe belefér.',
      question: 'A doboz térfogatának hány százalékát tölti ki a **levegő**? ($\\pi \\approx 3{,}14$)',
      visual: {
        type: 'cylinder',
        dLabel: '8 cm',
        hLabel: '20 cm'
      },
      options: ['≈ 21,5%', '≈ 27,4%', '≈ 50%', '≈ 78,5%'],
      answer: '≈ 21,5%',
      keywords: ['befoglaló test', 'henger', 'százalékos arány'],
      solution: `**Doboz:** $8 \\times 8 \\times 20$ cm → $V_d = 1280$ cm³.

**Gyertya:** $V_h = 4^2 \\cdot 3{,}14 \\cdot 20 = 1004{,}8$ cm³.

**Levegő:** $1280 - 1004{,}8 = 275{,}2$ cm³.

**Arány:** $275{,}2 : 1280 \\approx 0{,}215$ → **≈ 21,5%**.

*A 78,5% a gyertya aránya; a 27,4% akkor jön ki, ha a levegőt a gyertya térfogatához viszonyítjuk.*`
    }
  }
};
