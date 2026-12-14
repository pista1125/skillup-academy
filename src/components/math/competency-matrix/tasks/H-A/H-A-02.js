export default {
  id: 'H-A-02',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Paradicsomszósz befőzése',
      difficulty: 4,
      scenario: 'Anya házi paradicsomszószt főz. **5 nagy paradicsomból** pontosan **fél liter** szósz lesz.',
      question: 'Hány ilyen paradicsom kell **3 liter** szószhoz?',
      visual: {
        type: 'table',
        caption: 'Paradicsomszósz készítése',
        headers: ['Szósz mennyisége', 'Paradicsomok száma'],
        rows: [
          ['fél liter', '5 db'],
          ['1 liter', '10 db'],
          ['3 liter', '?']
        ]
      },
      options: ['15 db', '25 db', '30 db', '35 db'],
      answer: '30 db',
      keywords: ['arányosság', 'táblázat', 'liter'],
      solution: `Ha fél literhez 5 paradicsom kell, akkor **1 literhez** kétszer annyi:
- 2 · 5 = **10 paradicsom**

3 literhez háromszor annyi kell, mint 1 literhez:
- 3 · 10 = **30 paradicsom**

*Vigyázz: a 15 db a 3 · 5 szorzat, de az csak 3 fél literhez, vagyis másfél literhez elég!*`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Százalékalap',
      difficulty: 5,
      scenario: 'Egy osztályban a tanulók **60%-a** lány, és összesen **15 lány** jár az osztályba.',
      question: 'Hány tanuló jár ebbe az osztályba?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Lányok (60%)',
            value: 60,
            color: '#ec4899'
          },
          {
            label: 'Fiúk (40%)',
            value: 40,
            color: '#2563eb'
          }
        ]
      },
      options: ['20', '24', '25', '30'],
      answer: '25',
      keywords: ['százalékalap', 'arányszámítás'],
      solution: `**Százalékalap keresése:**

Ha a 60% = 15 fő, akkor 1% = $15/60 = 0{,}25$ fő.

**100%:** $0{,}25 \\cdot 100 = \\mathbf{25}$ fő.

Ellenőrzés: $25 \\cdot 0{,}6 = 15$ lány. ✓`
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Sportnapi szavazás — százalékalap',
      difficulty: 4,
      scenario: 'Egy iskola felső tagozatosai a sportnapi főverseny sportágáról szavaztak (mindenki pontosan egy sportágat jelölt meg). A kördiagram a szavazatok megoszlását mutatja. A **kosárlabdára** és a **tollaslabdára** összesen **54 diák** szavazott.',
      question: 'Hány diák szavazott a futásra?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Futás',
            value: 35,
            color: '#2563eb'
          },
          {
            label: 'Kosárlabda',
            value: 25,
            color: '#f59e0b'
          },
          {
            label: 'Röplabda',
            value: 20,
            color: '#16a34a'
          },
          {
            label: 'Tollaslabda',
            value: 20,
            color: '#ec4899'
          }
        ]
      },
      options: ['35 fő', '42 fő', '48 fő', '120 fő'],
      answer: '42 fő',
      keywords: ['százalékalap', 'százalékérték', 'kördiagram'],
      solution: `A kosárlabda és a tollaslabda együtt $25\\% + 20\\% = 45\\%$, ami 54 diáknak felel meg.

Az összes szavazó (100%):
$$54 : 0{,}45 = 120\\text{ fő}.$$

A futásra szavazók száma (35%):
$$120 \\cdot 0{,}35 = \\mathbf{42}\\text{ fő}.$$

*A 120 fő az összes szavazó száma, a 35 fő pedig csak a százalékérték száma a 120-szoros arányosítás nélkül.*`
    }
  }
};
