export default {
  id: 'S-A-12',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '2.4',
      title: 'Ki a legfiatalabb?',
      difficulty: 4,
      scenario: `Négy unokatestvér életkoráról a következőket tudjuk:
- Anna idősebb Csabánál.
- Bálint fiatalabb Dórinál.
- Csaba idősebb Dórinál.`,
      question: 'Ki a **legfiatalabb** a négy gyerek közül?',
      options: ['Anna', 'Bálint', 'Csaba', 'Dóri'],
      answer: 'Bálint',
      keywords: ['logika', 'sorba rendezés', 'reláció'],
      solution: `Rakjuk sorba a négy gyereket a legidősebbtől a legfiatalabbig!

1. Anna idősebb Csabánál → Anna > Csaba
2. Csaba idősebb Dórinál → Anna > Csaba > Dóri
3. Bálint fiatalabb Dórinál → Anna > Csaba > Dóri > **Bálint**

A legfiatalabb tehát **Bálint**.`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '2.4',
      title: 'Logika — ÉS/VAGY műveletek',
      difficulty: 3,
      scenario: `Tekintsd az alábbi állításokat egy **12-es** számról:

- $p$: "12 páros szám."
- $q$: "12 prímszám."`,
      question: 'Melyik **összetett állítás IGAZ**?',
      visual: {
        type: 'table',
        caption: 'Logikai értékek',
        headers: ['Állítás', 'Érték'],
        rows: [
          ['p: 12 páros', 'igaz'],
          ['q: 12 prím', 'hamis']
        ]
      },
      options: ['$p \\text{ ÉS } q$', '$p \\text{ VAGY } q$', 'NEM $p$', '$q \\text{ ÉS NEM } p$'],
      answer: '$p \\text{ VAGY } q$',
      keywords: ['logikai műveletek', 'konjunkció', 'diszjunkció', 'negáció'],
      solution: `**Logikai műveletek:**

Mivel $p =$ **igaz**, $q =$ **hamis**:

- $p \\text{ ÉS } q$ → igaz ÉS hamis = **hamis**
- $p \\text{ VAGY } q$ → igaz VAGY hamis = **igaz** ✓
- NEM $p$ → **hamis**
- $q \\text{ ÉS NEM } p$ → hamis ÉS hamis = **hamis**

**A helyes válasz: $p \\text{ VAGY } q$.**`
    },
    8: {
      contentSub: '4.9',
      thinkingSub: '2.2',
      title: 'Iskolai ösztöndíj feltételei',
      difficulty: 4,
      scenario: 'A tanulmányi ösztöndíjat az a diák kapja meg, akire igaz az alábbi szabály: **tanulmányi átlaga legalább 4,5 ÉS (van versenyhelyezése VAGY legfeljebb 10 óra hiányzása van) ÉS NEM volt szaktanári figyelmeztetése**. A jelöltek adatait a táblázat mutatja.',
      question: 'Hány tanuló kapja meg az ösztöndíjat a hat jelölt közül?',
      visual: {
        type: 'table',
        caption: 'Ösztöndíjra jelentkezők',
        headers: ['Név', 'Átlag', 'Versenyhelyezés', 'Hiányzás (óra)', 'Figyelmeztetés'],
        rows: [
          ['Ádám', '4,7', 'Igen', '18', 'Nem'],
          ['Bogi', '4,5', 'Nem', '8', 'Nem'],
          ['Csaba', '4,9', 'Igen', '4', 'Igen'],
          ['Dia', '4,4', 'Igen', '2', 'Nem'],
          ['Emil', '4,6', 'Nem', '12', 'Nem'],
          ['Fanni', '4,8', 'Nem', '10', 'Nem']
        ]
      },
      options: ['2', '3', '4', '5'],
      answer: '3',
      keywords: ['logikai műveletek', 'ÉS', 'VAGY', 'NEM'],
      solution: `Vizsgáljuk meg sorban mind a hat tanulót a három ÉS-feltételre:

1. **Ádám:** átlag $4{,}7 \\ge 4{,}5$ ✓, versenyhelyezés Igen ✓ (VAGY teljesül!), figyelmeztetés Nem ✓ → **megkapja**.
2. **Bogi:** átlag $4{,}5 \\ge 4{,}5$ ✓, hiányzás $8 \\le 10$ ✓, figyelmeztetés Nem ✓ → **megkapja**.
3. **Csaba:** figyelmeztetés Igen ✗ → nem kapja meg.
4. **Dia:** átlag $4{,}4 < 4{,}5$ ✗ → nem kapja meg.
5. **Emil:** nincs versenyhelyezése ÉS hiányzása $12 > 10$ ✗ → nem kapja meg.
6. **Fanni:** átlag $4{,}8 \\ge 4{,}5$ ✓, hiányzás $10 \\le 10$ ✓, figyelmeztetés Nem ✓ → **megkapja**.

Összesen **3** tanuló (Ádám, Bogi, Fanni) kapja meg az ösztöndíjat.

*A 2 akkor jön ki, ha a „legalább 4,5” vagy „legfeljebb 10” határértékeket szigorúan értelmezzük.*`
    }
  }
};
