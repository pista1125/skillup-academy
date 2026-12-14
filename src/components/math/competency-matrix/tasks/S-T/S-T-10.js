export default {
  id: 'S-T-10',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '1.1',
      title: 'Testmagasságok — igaz állítás',
      difficulty: 2,
      scenario: 'Négy negyedikes gyerek testmagasságát megmérték, és táblázatba írták.',
      question: 'Melyik állítás **igaz** a táblázat alapján?',
      visual: {
        type: 'table',
        caption: 'Testmagasságok',
        headers: ['Név', 'Magasság'],
        rows: [
          ['Bence', '138 cm'],
          ['Dóra', '142 cm'],
          ['Gergő', '135 cm'],
          ['Lili', '140 cm']
        ]
      },
      options: [
        'Bence a legmagasabb a négy gyerek közül.',
        'Gergő magasabb, mint Bence.',
        'Lili magasabb Bencénél, de alacsonyabb Dóránál.',
        'Dóra és Lili egyforma magasak.'
      ],
      answer: 'Lili magasabb Bencénél, de alacsonyabb Dóránál.',
      keywords: ['logika', 'igaz állítás', 'összehasonlítás'],
      solution: `Ellenőrizzük a számokat:
- Bence: 138 cm, Lili: 140 cm, Dóra: 142 cm.

Mivel 138 < 140 < 142, **Lili magasabb Bencénél, de alacsonyabb Dóránál**.`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '1.1',
      title: 'Logikai értékek — állítás igazságtartalma',
      difficulty: 2,
      scenario: 'Vizsgáld meg az alábbi négy állítást, és döntsd el, melyik **HAMIS**.',
      question: 'Melyik állítás **HAMIS**?',
      visual: {
        type: 'table',
        caption: 'Állítások',
        headers: ['Sorszám', 'Állítás'],
        rows: [
          ['A', 'Minden négyzet téglalap.'],
          ['B', 'A 10 páros szám.'],
          ['C', 'Minden prímszám páratlan.'],
          ['D', 'A háromszögnek három szöge van.']
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'C',
      keywords: ['logikai érték', 'igaz-hamis', 'állítás'],
      solution: `**Állítások vizsgálata:**

- A: Minden négyzet egyben téglalap is (4 derékszög). **IGAZ.**
- B: $10 = 2 \\cdot 5$, páros. **IGAZ.**
- C: A **2 prímszám és páros**, tehát nem minden prím páratlan. **HAMIS.**
- D: Definíció szerint a háromszögnek 3 szöge van. **IGAZ.**

**A helyes válasz: C.**`
    },
    8: {
      contentSub: '4.9',
      thinkingSub: '1.1',
      title: 'Logikai állítás tagadása',
      difficulty: 4,
      scenario: 'Tekintsük az alábbi kijelentést egy iskola nyolcadik évfolyamáról: *„Minden nyolcadikos szeret úszni.”*',
      question: 'Melyik állítás a fenti kijelentés pontos logikai tagadása?',
      options: [
        'Egyetlen nyolcadikos sem szeret úszni.',
        'Van olyan nyolcadikos, aki nem szeret úszni.',
        'Minden nyolcadikos utál úszni.',
        'A nyolcadikosok többsége nem szeret úszni.'
      ],
      answer: 'Van olyan nyolcadikos, aki nem szeret úszni.',
      keywords: ['logikai állítás', 'tagadás', 'kvantor'],
      solution: `A *„Minden $x$-re igaz $P(x)$”* típusú állítás akkor hamis, ha **létezik legalább egy** olyan $x$, amelyre $P(x)$ nem igaz.

Tehát a helyes tagadás: **„Van olyan nyolcadikos, aki nem szeret úszni.”**

*Gyakori tévedés az „Egyetlen sem…” válasz: ahhoz, hogy a „mindenki” állítás megdőljön, már egyetlen ellenpélda is elég.*`
    }
  }
};
