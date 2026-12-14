export default {
  id: 'H-T-40',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '1.4',
      title: 'Hiányzó tényező',
      difficulty: 2,
      scenario: 'A kártyán látható egyenlőségből egy számot eltakart egy négyzet.',
      question: 'Melyik szám áll a **□** helyén?',
      visual: {
        type: 'formula',
        formula: '□ · 6 = 42',
        variables: [
          {
            name: '□',
            desc: 'a hiányzó szám'
          }
        ]
      },
      options: ['6', '7', '8', '9'],
      answer: '7',
      keywords: ['nyitott mondat', 'szorzás', 'osztás'],
      solution: `Azt a számot keressük, amelyet 6-tal megszorozva 42-t kapunk:

42 : 6 = **7**. Ellenőrzés: 7 · 6 = 42.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Taxidíj — összehasonlítás',
      difficulty: 3,
      scenario: 'A diagram 5 km-es taxiút díjának alakulását mutatja különböző társaságoknál.',
      question: 'Melyik taxitársaság a **legolcsóbb**?',
      visual: {
        type: 'barChart',
        xLabel: 'Társaság',
        yLabel: 'Ft',
        bars: [
          {
            label: 'A',
            value: 2400
          },
          {
            label: 'B',
            value: 2100
          },
          {
            label: 'C',
            value: 2800
          },
          {
            label: 'D',
            value: 1950
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'D',
      keywords: ['oszlopdiagram', 'minimum'],
      solution: 'A legalacsonyabb oszlop: **D — 1950 Ft**.'
    },
    8: {
      contentSub: '2.1.3',
      thinkingSub: '1.4',
      title: 'Taxidíj kiszámítása',
      difficulty: 2,
      scenario: 'Egy városi taxitársaság az alapdíjból és a kilométerdíjból az alábbi képlettel számítja a viteldíjat:',
      question: 'Mennyibe kerül egy **7 km**-es taxiút?',
      visual: {
        type: 'formula',
        formula: 'D = 1100 + 440 · x',
        variables: [
          {
            name: 'D',
            desc: 'fizetendő viteldíj (Ft)'
          },
          {
            name: 'x',
            desc: 'megtett távolság (km)'
          }
        ]
      },
      options: ['3 080 Ft', '4 180 Ft', '4 540 Ft', '10 780 Ft'],
      answer: '4 180 Ft',
      keywords: ['hozzárendelési szabály', 'lineáris függvény', 'behelyettesítés'],
      solution: `Helyettesítsük be az $x = 7$ értéket a képletbe (előbb szorzás, majd összeadás):
$$D = 1100 + 440 \\cdot 7 = 1100 + 3080 = \\mathbf{4180}\\text{ Ft.}$$

*A 3 080 Ft-ból hiányzik az alapdíj; a 10 780 Ft pedig a hibás $(1100 + 440) \\cdot 7$ sorrend eredménye.*`
    }
  }
};
