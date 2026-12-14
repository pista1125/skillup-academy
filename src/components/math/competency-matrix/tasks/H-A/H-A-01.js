export default {
  id: 'H-A-01',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Palacsintarecept nagyobb csapatnak',
      difficulty: 3,
      scenario: 'A szakácskönyvben **4 főre** szól a palacsintarecept. Nagyi azonban **6 főre** szeretne sütni.',
      question: 'Hány gramm **lisztre** lesz szüksége nagyinak 6 főre?',
      visual: {
        type: 'recipe',
        servingsOriginal: 4,
        servingsTarget: 6,
        highlight: 'Liszt',
        ingredients: [
          {
            name: 'Liszt',
            amount: 200,
            unit: 'g'
          },
          {
            name: 'Tej',
            amount: 400,
            unit: 'ml'
          },
          {
            name: 'Tojás',
            amount: 2,
            unit: 'db'
          }
        ]
      },
      options: ['250 g', '300 g', '350 g', '400 g'],
      answer: '300 g',
      keywords: ['arányosság', 'recept', 'egységre bontás'],
      solution: `Először számoljuk ki, mennyi liszt kell **1 főre**!

- 4 főre 200 g liszt kell, tehát 1 főre: 200 : 4 = **50 g**
- 6 főre ennek a hatszorosa kell: 6 · 50 = **300 g**

*Vigyázz: nem 200 g-mal kell többet venni (az 8 főre lenne), hanem csak a felével, 100 g-mal!*`
    },
    6: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Recept arányosítása',
      difficulty: 4,
      scenario: 'Egy palacsintarecept **4 személyre** így szól:',
      question: 'Hány ml tejre van szükség **6 személyre**?',
      visual: {
        type: 'recipe',
        servingsOriginal: 4,
        servingsTarget: 6,
        ingredients: [
          {
            name: 'Liszt',
            amount: 300,
            unit: 'g'
          },
          {
            name: 'Tej',
            amount: 600,
            unit: 'ml'
          },
          {
            name: 'Tojás',
            amount: 3,
            unit: 'db'
          },
          {
            name: 'Cukor',
            amount: 40,
            unit: 'g'
          }
        ],
        highlight: 'Tej'
      },
      options: ['750 ml', '800 ml', '900 ml', '1000 ml'],
      answer: '900 ml',
      keywords: ['egyenes arányosság', 'arány nem 1-hez'],
      solution: `**Arányosság:**

1 főre: $\\dfrac{600}{4} = 150$ ml.

6 főre: $150 \\cdot 6 = \\mathbf{900}$ ml.

Más megoldás: $600 \\cdot \\tfrac{6}{4} = 600 \\cdot 1{,}5 = 900$ ml.`
    },
    8: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Zabpalacsinta recept — arányosítás',
      difficulty: 3,
      scenario: 'A kártyán látható zabpalacsinta-recept **6 adagra** szól. Eszter **15 adagot** szeretne sütni a családi összejövetelre, és a kamrában egy bontatlan, **300 g-os** mézesüveg van.',
      question: 'Hány gramm méz marad az üvegben a 15 adag tészta bekeverése után?',
      visual: {
        type: 'recipe',
        servingsOriginal: 6,
        servingsTarget: 15,
        ingredients: [
          {
            name: 'Zabpehely',
            amount: 240,
            unit: 'g'
          },
          {
            name: 'Tej',
            amount: 450,
            unit: 'ml'
          },
          {
            name: 'Méz',
            amount: 90,
            unit: 'g'
          }
        ],
        highlight: 'Méz'
      },
      options: ['75 g', '120 g', '210 g', '225 g'],
      answer: '75 g',
      keywords: ['arányszámítás', 'recept', 'egyenes arányosság'],
      solution: `A céladag aránya az eredetihez: $\\dfrac{15}{6} = 2{,}5$.

A 15 adaghoz szükséges méz mennyisége:
$$90 \\cdot 2{,}5 = 225\\text{ g}.$$

Az üvegben maradó méz:
$$300 - 225 = \\mathbf{75}\\text{ g}.$$

*A 225 g a felhasznált méz mennyisége — a kérdés azonban a maradékra vonatkozott.*`
    }
  }
};
