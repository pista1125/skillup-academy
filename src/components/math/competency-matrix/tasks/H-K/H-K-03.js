export default {
  id: 'H-K-03',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Perselyben gyűlő zsebpénz',
      difficulty: 6,
      scenario: 'Marci hétfőn **200 Ft**-ot tesz a perselyébe, majd minden következő napon **100 Ft-tal többet**, mint az előző napon.',
      question: 'Mennyi pénz gyűlik össze a perselyben **péntek estére** (5 nap alatt)?',
      visual: {
        type: 'table',
        caption: 'Marci napi befizetései',
        headers: ['Nap', 'Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
        rows: [
          ['Befizetés', '200 Ft', '300 Ft', '?', '?', '?']
        ]
      },
      options: ['600 Ft', '1 400 Ft', '2 000 Ft', '2 500 Ft'],
      answer: '2 000 Ft',
      keywords: ['sorozat összege', 'takarékoskodás', 'szabálykövetés'],
      solution: `Írjuk fel, mennyi pénzt tesz Marci a perselybe az egyes napokon!

- Hétfő: 200 Ft
- Kedd: 300 Ft
- Szerda: 400 Ft
- Csütörtök: 500 Ft
- Péntek: 600 Ft

Adjuk össze az 5 nap befizetéseit:
200 + 300 + 400 + 500 + 600 = **2 000 Ft**.

*Vigyázz: a 600 Ft csak a pénteki befizetés, a kérdés viszont az összes pénzre vonatkozik!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Takarékoskodás',
      difficulty: 7,
      scenario: 'Panni januárban **500 Ft**-tal kezdi gyűjteni a zsebpénzét, és **minden hónapban 200 Ft-tal többet** rak félre, mint az előzőben.',
      question: 'Mennyi pénz lesz összesen a malacperselyben **december végén** (12 hónap)?',
      visual: {
        type: 'table',
        caption: 'Havi befizetések',
        headers: ['Hónap', '1', '2', '3', '4', '...', '12'],
        rows: [
          ['Összeg (Ft)', '500', '700', '900', '1100', '...', '?']
        ]
      },
      options: ['9 600 Ft', '15 600 Ft', '19 200 Ft', '25 800 Ft'],
      answer: '19 200 Ft',
      keywords: ['számtani sorozat', 'összeg'],
      solution: `**Számtani sorozat összege:**

Első tag: $a_1 = 500$. Különbség: $d = 200$.

12. tag: $a_{12} = 500 + 11 \\cdot 200 = 500 + 2200 = 2700$ Ft.

**Összeg:** $S_{12} = \\dfrac{(a_1 + a_{12}) \\cdot 12}{2} = \\dfrac{(500+2700)\\cdot 12}{2} = \\dfrac{3200 \\cdot 12}{2} = \\mathbf{19\\,200}$ Ft.`
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Fokozatos megtakarítás táborra',
      difficulty: 6,
      scenario: 'Lili egy **45 000 Ft**-os nyári táborra gyűjt. Az 1. héten **1 500 Ft**-ot tesz félre, majd minden következő héten **500 Ft-tal többet**, mint az előző héten (a 2. héten 2 000 Ft-ot, a 3. héten 2 500 Ft-ot és így tovább).',
      question: 'Hányadik hét végén gyűlik össze először a legalább 45 000 Ft?',
      visual: {
        type: 'table',
        caption: 'Lili heti befizetései (Ft)',
        headers: ['Hét', '1.', '2.', '3.', '4.', '…'],
        rows: [
          ['Heti összeg (Ft)', '1 500', '2 000', '2 500', '3 000', '…'],
          ['Összesen (Ft)', '1 500', '3 500', '6 000', '9 000', '…']
        ]
      },
      options: ['10. hét', '11. hét', '12. hét', '13. hét'],
      answer: '12. hét',
      keywords: ['számtani sorozat', 'sorozat összege', 'egyenlőtlenség'],
      solution: `Az $n$-edik héten félretett összeg: $a_n = 1500 + (n - 1) \\cdot 500 = 1000 + 500n$.

Az első $n$ hét teljes megtakarítása:
$$S_n = \\frac{n \\cdot (a_1 + a_n)}{2} = \\frac{n \\cdot (2500 + 500n)}{2} = 250n^2 + 1250n.$$

Ellenőrizzük a határ közelében:
- $n = 10$: $S_{10} = 25\\,000 + 12\\,500 = 37\\,500\\text{ Ft}$,
- $n = 11$: $a_{11} = 6\\,500\\text{ Ft} \\Rightarrow S_{11} = 37\\,500 + 6\\,500 = 44\\,000\\text{ Ft}$ (még kevés!),
- $n = 12$: $a_{12} = 7\\,000\\text{ Ft} \\Rightarrow S_{12} = 44\\,000 + 7\\,000 = 51\\,000\\text{ Ft} \\ge 45\\,000\\text{ Ft}$.

Tehát a **12. hét** végén gyűlik össze a szükséges összeg.

*A 11. hét csapda: ekkor 44 000 Ft van meg, ami még 1 000 Ft-tal kevesebb a tábor díjánál.*`
    }
  }
};
