export default {
  id: 'M-T-16',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.1',
      thinkingSub: '1.5',
      title: 'Eper dekagrammban',
      difficulty: 2,
      scenario: 'Anya epret mért le a konyhai mérlegen, amely grammban mutatja a tömeget.',
      question: 'Hány **dekagramm (dkg)** eper van a mérlegen?',
      visual: {
        type: 'scale',
        min: 0,
        max: 1000,
        step: 100,
        unit: 'g',
        value: 600,
        label: 'Eper tömege'
      },
      options: ['6 dkg', '60 dkg', '600 dkg', '6000 dkg'],
      answer: '60 dkg',
      keywords: ['skála', 'gramm', 'dekagramm'],
      solution: `A mérleg **600 g**-ot mutat.

1 dkg = 10 g, ezért 600 : 10 = **60 dkg**.`
    },
    6: {
      contentSub: '1.3.1',
      thinkingSub: '1.5',
      title: 'Skála-leolvasás — cukor',
      difficulty: 2,
      scenario: 'A rajzon egy digitális mérleg kijelzése látható.',
      question: 'Hány g a leolvasott érték?',
      visual: {
        type: 'scale',
        min: 0,
        max: 500,
        step: 50,
        unit: 'g',
        value: 350,
        label: 'Digitális mérleg'
      },
      options: ['300 g', '350 g', '400 g', '450 g'],
      answer: '350 g',
      keywords: ['skála', 'leolvasás'],
      solution: `A mutató **350 g**-nál áll.

**A helyes válasz: 350 g.**`
    },
    8: {
      contentSub: '1.3.1',
      thinkingSub: '1.5',
      title: 'Mérőhenger — milliliter és köbdeciméter',
      difficulty: 2,
      scenario: 'A kísérlethez desztillált vizet töltöttek egy mérőhengerbe. A skála milliliterben ($1\\text{ ml} = 1\\text{ cm}^3$) mutatja a folyadék térfogatát.',
      question: 'Hány $\\text{dm}^3$ (liter) víz van a mérőhengerben?',
      visual: {
        type: 'scale',
        min: 0,
        max: 1000,
        step: 100,
        value: 650,
        unit: 'ml',
        label: 'Mérőhenger térfogata'
      },
      options: ['0,65 dm³', '6,5 dm³', '0,065 dm³', '65 dm³'],
      answer: '0,65 dm³',
      keywords: ['skála', 'űrtartalom', 'mértékegység-átváltás'],
      solution: `A mérőhenger **650 ml** ($= 650\\text{ cm}^3$) vizet mutat.

Mivel $1\\text{ dm}^3 = 1\\text{ liter} = 1000\\text{ ml} = 1000\\text{ cm}^3$:
$650 : 1000 = \\mathbf{0{,}65}\\text{ dm}^3$.`
    }
  }
};
