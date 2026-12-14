export default {
  id: 'S-K-27',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Osztálykirándulás — igaz állítás',
      difficulty: 6,
      scenario: 'A két negyedik osztály tanulói szavaztak, hova menjenek kirándulni. Mindenki pontosan egy helyre szavazott, az eredményeket a táblázat mutatja.',
      question: 'Melyik állítás **IGAZ** a táblázat alapján?',
      visual: {
        type: 'frequencyTable',
        caption: 'Kirándulási szavazás',
        headers: ['Helyszín', 'Szavazatok (fő)'],
        rows: [
          ['Állatkert', 14],
          ['Planetárium', 9],
          ['Vár', 11],
          ['Botanikus kert', 6]
        ]
      },
      options: [
        'Az Állatkertet és a Botanikus kertet együtt pontosan a gyerekek fele választotta',
        'A Planetáriumot és a Várat együtt kevesebben választották, mint az Állatkertet',
        'Az Állatkertet több mint kétszer annyian választották, mint a Planetáriumot',
        'A Várra 4-gyel többen szavaztak, mint a Botanikus kertre'
      ],
      answer: 'Az Állatkertet és a Botanikus kertet együtt pontosan a gyerekek fele választotta',
      keywords: ['táblázat', 'állítások értékelése', 'logika'],
      solution: `Összesen 14 + 9 + 11 + 6 = **40 gyerek** szavazott, ennek a fele 40 : 2 = **20 fő**.

Ellenőrizzük az állításokat:
- Állatkert + Botanikus kert: 14 + 6 = **20 fő** → ez pontosan a 40 fele, tehát **IGAZ**!
- Planetárium + Vár: 9 + 11 = 20 fő, ami több, mint 14 (hamis).
- A Planetárium kétszerese: 2 · 9 = 18, az Állatkert csak 14 (hamis).
- Vár és Botanikus kert különbsége: 11 − 6 = 5 fő, nem 4 (hamis).

*Vigyázz: mindig ellenőrizd mind a négy állítást számolással, ne csak ránézésre!*`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Feltételek és halmazok',
      difficulty: 7,
      scenario: 'A táblázat 4 diák adatait mutatja. A „nyertes" feltételei: **(átlag ≥ 4) ÉS (versenyen 1. vagy 2. helyezést ért el)**.',
      question: 'Ki teljesíti a feltételeket?',
      visual: {
        type: 'frequencyTable',
        caption: 'Tanulói adatok',
        headers: ['Név', 'Átlag', 'Helyezés'],
        rows: [
          ['Anna', '4,5', '3.'],
          ['Béla', '3,8', '1.'],
          ['Cili', '4,2', '2.'],
          ['Dani', '4,0', '5.']
        ]
      },
      options: ['Anna', 'Béla', 'Cili', 'Dani'],
      answer: 'Cili',
      keywords: ['logika', 'ÉS', 'feltétel'],
      solution: `**Mindkét feltétel:**

- **Anna:** átlag 4,5 ≥ 4 ✓, de 3. → ✗
- **Béla:** átlag 3,8 < 4 → ✗
- **Cili:** átlag 4,2 ≥ 4 ✓, 2. hely ✓ → **teljesíti**
- **Dani:** 5. hely → ✗

**A helyes válasz: Cili.**`
    },
    8: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Ösztöndíj-pályázat feltételei',
      difficulty: 6,
      scenario: `Egy alapítványi ösztöndíjat az a nyolcadikos kap meg, akire igaz az alábbi két feltétel **legalább egyike**:
- **(átlag ≥ 4,5 ÉS hiányzás ≤ 15 óra)**, VAGY
- **(versenyen 1–3. helyezett ÉS átlag ≥ 4,2 ÉS közösségi munka ≥ 20 óra)**.`,
      question: 'A táblázat alapján hány diák jogosult az ösztöndíjra?',
      visual: {
        type: 'table',
        caption: 'Jelentkezők adatai',
        headers: ['Diák', 'Átlag', 'Hiányzás (óra)', 'Versenyhelyezés', 'Közösségi (óra)'],
        rows: [
          ['Anna', '4,6', '12', '4. hely', '15'],
          ['Bence', '4,5', '16', '2. hely', '22'],
          ['Csilla', '4,4', '8', '3. hely', '18'],
          ['Dávid', '4,2', '20', '1. hely', '20'],
          ['Eszter', '4,8', '15', 'nincs', '10'],
          ['Feri', '4,1', '5', '1. hely', '30']
        ]
      },
      options: ['2 diák', '3 diák', '4 diák', '5 diák'],
      answer: '4 diák',
      keywords: ['logikai feltétel', 'ÉS', 'VAGY', 'táblázat elemzése'],
      solution: `Vizsgáljuk meg sorban az 1. ágat ($\\text{átlag} \\ge 4{,}5$ és $\\text{hiányzás} \\le 15$) és a 2. ágat ($\\text{1–3. hely}$, $\\text{átlag} \\ge 4{,}2$, $\\text{közösségi} \\ge 20$):

- **Anna:** 1. ág IGAZ ($4{,}6 \\ge 4{,}5$ és $12 \\le 15$) → **kap**.
- **Bence:** 1. ág HAMIS ($16 > 15$), de 2. ág IGAZ (2. hely, $4{,}5 \\ge 4{,}2$, $22 \\ge 20$) → **kap**.
- **Csilla:** 1. ág HAMIS ($4{,}4 < 4{,}5$), 2. ág HAMIS ($18 < 20$) → nem kap.
- **Dávid:** 1. ág HAMIS, de 2. ág IGAZ (1. hely, $4{,}2 \\ge 4{,}2$, $20 \\ge 20$) → **kap**.
- **Eszter:** 1. ág IGAZ ($4{,}8 \\ge 4{,}5$ és $15 \\le 15$) → **kap**.
- **Feri:** 1. ág HAMIS, 2. ág HAMIS ($4{,}1 < 4{,}2$) → nem kap.

Összesen **4 diák** (Anna, Bence, Dávid, Eszter) jogosult az ösztöndíjra.

*Tipikus hiba a peremértékek ($\\ge 4{,}2$, $\\le 15$, $\\ge 20$) kizárása — Dávid és Eszter pontosan a határon teljesíti a feltételt.*`
    }
  }
};
