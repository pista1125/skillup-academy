export default {
  id: 'S-T-26',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '1.1',
      title: 'Életkorok sorrendje',
      difficulty: 2,
      scenario: 'Három testvér közül **Bori** idősebb **Ákosnál**, és **Ákos** idősebb **Csabánál**.',
      question: 'Melyik állítás biztosan **IGAZ**?',
      options: ['Bori idősebb Csabánál', 'Csaba a legidősebb', 'Ákos idősebb Borinál', 'Bori a legfiatalabb'],
      answer: 'Bori idősebb Csabánál',
      keywords: ['logika', 'rendezés', 'igaz állítás'],
      solution: `Tegyük sorba a testvéreket a legidősebbtől a legfiatalabbig:

**Bori → Ákos → Csaba**.

Ebből látszik, hogy **Bori idősebb Csabánál**.`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '1.6',
      title: 'Kvízverseny — igaz állítás',
      difficulty: 2,
      scenario: 'Az osztálybeli kvízversenyen Anna $8$, Béla $12$, Cili $10$ és Dani $6$ pontot ért el.',
      question: 'Melyik állítás **IGAZ**?',
      options: [
        'Mindenki legalább 10 pontot kapott.',
        'Béla érte el a legtöbb pontot.',
        'Cili kevesebb pontot szerzett, mint Anna.',
        'Dani többet ért el Bélánál.'
      ],
      answer: 'Béla érte el a legtöbb pontot.',
      keywords: ['logika', 'igaz állítás', 'összehasonlítás'],
      solution: `Pontok rendezve: $6 < 8 < 10 < 12$ → **Béla** a maximum.

- „Mindenki $\\geq 10$" → HAMIS (Anna 8, Dani 6).
- „Béla a legtöbb" → **IGAZ** ($12$).
- „Cili < Anna" → HAMIS ($10 > 8$).
- „Dani > Béla" → HAMIS ($6 < 12$).

**A helyes válasz: Béla érte el a legtöbb pontot.**`
    },
    8: {
      contentSub: '4.9',
      thinkingSub: '1.1',
      title: 'Állítás tagadása — kvízdöntő',
      difficulty: 2,
      scenario: 'Egy iskolai kvízverseny után a zsűri elnöke ezt mondta: **„Minden döntős legalább 18 pontot szerzett.”** Később kiderült, hogy ez az állítás **hamis**.',
      question: 'Melyik állítás az eredeti kijelentés pontos **tagadása** (vagyis biztosan igaz)?',
      options: [
        'Egyetlen döntős sem szerzett 18 pontot.',
        'Van olyan döntős, aki 18 pontnál kevesebbet szerzett.',
        'Minden döntős 18 pontnál kevesebbet szerzett.',
        'Van olyan döntős, aki pontosan 18 pontot szerzett.'
      ],
      answer: 'Van olyan döntős, aki 18 pontnál kevesebbet szerzett.',
      keywords: ['logika', 'állítás tagadása', 'kvantor'],
      solution: `A **„Minden $x$-re teljesül $P$”** alakú állítás tagadása: **„Van olyan $x$, amelyre nem teljesül $P$”**.

A „legalább $18$” ($\\ge 18$) tagadása a „$18$-nál kevesebb” ($< 18$).

Így a helyes tagadás: **„Van olyan döntős, aki 18 pontnál kevesebbet szerzett.”**

*A „Minden döntős 18 pontnál kevesebbet szerzett” túl erős: már egyetlen 18 pont alatti döntős is cáfolja az eredeti állítást.*`
    }
  }
};
