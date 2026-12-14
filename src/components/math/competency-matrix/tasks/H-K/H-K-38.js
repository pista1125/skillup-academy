export default {
  id: 'H-K-38',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Napi új angol szavak',
      difficulty: 5,
      scenario: 'Lilla angolul tanul. Az 1. napon **4 új szót** tanul meg, és minden következő napon **2-vel többet**, mint az előző napon.',
      question: 'Hány új szót tanul meg Lilla összesen **1 hét (7 nap)** alatt?',
      visual: {
        type: 'table',
        caption: 'Megtanult új szavak naponta',
        headers: ['Nap', '1.', '2.', '3.', '4.', '5.', '6.', '7.'],
        rows: [
          ['Szavak', '4', '6', '8', '?', '?', '?', '?']
        ]
      },
      options: ['56 szó', '64 szó', '70 szó', '78 szó'],
      answer: '70 szó',
      keywords: ['sorozat összege', 'táblázat', 'szabálykövetés'],
      solution: `A 7 nap alatt megtanult szavak száma:
4, 6, 8, 10, 12, 14 és 16.

Párosítsuk a két végétől befelé:
- 4 + 16 = 20
- 6 + 14 = 20
- 8 + 12 = 20
- középen marad a 10.

Összesen: 20 + 20 + 20 + 10 = **70 szó**.

*Vigyázz: ne hagyd ki a középső, 4. napi 10 szót, amikor párokba rendezed a számokat!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Gyakorlás — napi szavak',
      difficulty: 6,
      scenario: 'A nyelvtanuló első nap **5 új szót** tanul, minden következő nap **2-vel többet**. Összesen **21 napig** tanul.',
      question: 'Összesen hány **új szót** tanul meg?',
      visual: {
        type: 'sequence',
        elements: ['5', '7', '9', '...', '45']
      },
      options: ['500', '525', '550', '630'],
      answer: '525',
      keywords: ['sorozat', 'összeg'],
      solution: '$a_{21} = 5 + 20 \\cdot 2 = 45$. $S = \\dfrac{(5+45) \\cdot 21}{2} = \\mathbf{525}$.'
    },
    8: {
      contentSub: '2.4.2',
      thinkingSub: '3.2',
      title: 'Angol szavak — ismétlőnapokkal',
      difficulty: 5,
      scenario: 'Bence angol szavakat tanul: az 1. napon **10 új szót**, majd minden tanulónapon **2 szóval többet**, mint az előző tanulónapon. Minden **5. napon** azonban csak ismétel (0 új szót tanul), a következő napon pedig onnan folytatja a növelést, ahol abbahagyta (tehát a 6. napon 18 új szót tanul).',
      question: 'Hányadik napon lépi át a megtanult új szavak összszáma először a **150-et**?',
      visual: {
        type: 'sequence',
        elements: ['10', '12', '14', '16', '0', '18']
      },
      options: ['9. napon', '10. napon', '11. napon', '12. napon'],
      answer: '11. napon',
      keywords: ['szabálykövetés', 'összegzés', 'ismétlődő ciklus'],
      solution: `Követjük az új szavak napi mennyiségét és az eddigi összeget:
- **1–4. nap:** $10 + 12 + 14 + 16 = 52$ szó.
- **5. nap (ismétlés):** $+0 \\implies$ összesen $52$ szó.
- **6–9. nap:** $18 + 20 + 22 + 24 = 84$ szó $\\implies$ összesen $52 + 84 = 136$ szó.
- **10. nap (ismétlés):** $+0 \\implies$ összesen $136$ szó.
- **11. nap:** $+26$ szó $\\implies$ összesen $136 + 26 = 162 > 150$.

Bence tehát a **11. napon** lépi át először a 150 szót.

*A 9. nap az ismétlőnapok kihagyásából, a 10. nap pedig a második ismétlőnap elfelejtéséből adódik.*`
    }
  }
};
