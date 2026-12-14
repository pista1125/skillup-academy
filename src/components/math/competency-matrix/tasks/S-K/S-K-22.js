export default {
  id: 'S-K-22',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Arany oklevél az olvasóversenyen',
      difficulty: 4,
      scenario: 'Arany oklevelet az a tanuló kap, aki **legalább 5 könyvet** elolvasott, **írt olvasónaplót**, **és nem késett** a leadással.',
      question: 'Ki kap arany oklevelet a táblázat alapján?',
      visual: {
        type: 'table',
        caption: 'Olvasóverseny adatai',
        headers: ['Tanuló', 'Elolvasott könyv', 'Írt olvasónaplót?', 'Késett?'],
        rows: [
          ['Anna', '6 db', 'Igen', 'Nem'],
          ['Balázs', '8 db', 'Nem', 'Nem'],
          ['Cili', '5 db', 'Igen', 'Igen'],
          ['Dávid', '4 db', 'Igen', 'Nem']
        ]
      },
      options: ['Csak Anna', 'Anna és Cili', 'Anna és Dávid', 'Anna és Balázs'],
      answer: 'Csak Anna',
      keywords: ['logikai feltétel', 'táblázat', 'kizárás'],
      solution: `Ellenőrizzük mindhárom feltételt minden gyereknél!

- **Anna:** 6 könyv (legalább 5 ✓), írt naplót (✓), nem késett (✓) → **kap oklevelet!**
- **Balázs:** 8 könyv (✓), de **nem írt** olvasónaplót (✗).
- **Cili:** 5 könyv (✓), írt naplót (✓), de **késett** (✗).
- **Dávid:** csak 4 könyvet olvasott (kevesebb mint 5 ✗).

Tehát **csak Anna** kap arany oklevelet.

*Vigyázz: mindhárom feltételnek egyszerre kell teljesülnie — ha akár egy is hiányzik, nem jár az oklevél!*`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Ösztöndíj feltételek',
      difficulty: 6,
      scenario: `Az ösztöndíj feltételei (**MIND** teljesüljön):

1. Legalább 4,5-es átlag.
2. Nem hiányzott 10 napnál többet.
3. Részt vett legalább 1 versenyen.

**Dani adatai:** átlag 4,6; hiányzás 12 nap; 2 versenyen indult.`,
      question: 'Megkapja-e Dani az ösztöndíjat?',
      options: [
        'Igen, mert átlaga 4,5 fölött van.',
        'Igen, mert versenyen is indult.',
        'Nem, mert túl sokat hiányzott.',
        'Nem, mert az átlaga túl alacsony.'
      ],
      answer: 'Nem, mert túl sokat hiányzott.',
      keywords: ['logika', 'ÉS', 'feltétel'],
      solution: `Az **ÉS** kapcsolat miatt **mindhárom** feltételnek teljesülnie kell.

1. Átlag: 4,6 ≥ 4,5 ✓
2. Hiányzás: 12 > 10 ✗
3. Verseny: 2 ≥ 1 ✓

A 2. feltétel nem teljesül → **nem kapja meg** az ösztöndíjat.

**A helyes válasz: „Nem, mert túl sokat hiányzott."**`
    },
    8: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Ösztöndíj feltételek vizsgálata',
      difficulty: 4,
      scenario: `Egy alapítvány nyolcadikos ösztöndíjára az a diák jogosult, akire **mindkét** alábbi feltétel teljesül:
1. A tanulmányi átlaga **legalább 4,5**, ÉS egyetlen tantárgyból sincs **3-asnál rosszabb** jegye;
2. **VAGY** van megyei versenyhelyezése, **VAGY** legalább **20 óra** közösségi munkát végzett.`,
      question: 'A táblázat alapján melyik diák jogosult az ösztöndíjra?',
      visual: {
        type: 'table',
        caption: 'Ösztöndíj-pályázók adatai',
        headers: ['Diák', 'Átlag', 'Legrosszabb jegy', 'Megyei verseny', 'Közösségi munka'],
        rows: [
          ['Áron', '4,7', '2', 'Igen', '25 óra'],
          ['Bogi', '4,5', '4', 'Nem', '22 óra'],
          ['Csongor', '4,8', '4', 'Nem', '18 óra'],
          ['Emese', '4,4', '4', 'Igen', '30 óra']
        ]
      },
      options: ['Áron', 'Bogi', 'Csongor', 'Emese'],
      answer: 'Bogi',
      keywords: ['logikai műveletek', 'ÉS/VAGY feltétel', 'táblázat'],
      solution: `Vizsgáljuk meg a négy pályázót mindkét feltételre:

- **Áron:** átlaga jó ($4{,}7 \\ge 4{,}5$), de van 2-ese (3-asnál rosszabb) → 1. feltétel **nem teljesül**.
- **Bogi:** átlaga $4{,}5 \\ge 4{,}5$ és legrosszabb jegye 4 → 1. feltétel **teljesül**; közösségi munkája $22 \\ge 20$ óra → 2. feltétel is **teljesül**!
- **Csongor:** 1. feltétel teljesül, de sem versenyhelyezése nincs, sem 20 órája ($18 < 20$) → 2. feltétel **nem teljesül**.
- **Emese:** átlaga $4{,}4 < 4{,}5$ → 1. feltétel **nem teljesül**.

Tehát egyedül **Bogi** jogosult az ösztöndíjra.`
    }
  }
};
