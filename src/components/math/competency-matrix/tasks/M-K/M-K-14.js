export default {
  id: 'M-K-14',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.3',
      thinkingSub: '3.5',
      title: 'Akácméz két méhésztől',
      difficulty: 6,
      scenario: 'Anya **3 kg** akácmézet szeretne venni a piacon. Két méhész kínálatát hasonlítja össze.',
      question: 'Mennyivel olcsóbb **3 kg** méz Ilona néninél, mint Péter bácsinál?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Péter bácsi',
            formula: '500 g-os üveg',
            result: '1 450 Ft'
          },
          {
            label: 'Ilona néni',
            formula: '1 kg-os üveg',
            result: '2 750 Ft'
          }
        ]
      },
      options: ['150 Ft-tal', '300 Ft-tal', '450 Ft-tal', '1 300 Ft-tal'],
      answer: '450 Ft-tal',
      keywords: ['tömeg', 'átváltás', 'árösszehasonlítás'],
      solution: `Tudjuk, hogy 1 kg = 1 000 g, tehát 1 kg mézhez **2 darab** 500 g-os üveg kell.
- **Péter bácsinál** 3 kg méz = 3 · 2 = **6 üveg**. Ára: 6 · 1 450 = **8 700 Ft**.
- **Ilona néninél** 3 kg méz = **3 üveg**. Ára: 3 · 2 750 = **8 250 Ft**.

Különbség: 8 700 − 8 250 = **450 Ft**.

*Vigyázz: a 150 Ft csak 1 kg méz árkülönbsége (2 900 − 2 750), de anya 3 kg-ot vesz!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '3.5',
      title: 'Két bolt — melyik olcsóbb?',
      difficulty: 7,
      scenario: 'Eredeti ár mindkét boltban 20 000 Ft. **A bolt:** 15% kedvezmény, aztán a maradékból még 10%. **B bolt:** egyszerű 20% kedvezmény.',
      question: 'Melyik bolt olcsóbb, és mennyivel?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A bolt',
            formula: '20000 × 0.85 × 0.90',
            result: '15 300 Ft'
          },
          {
            label: 'B bolt',
            formula: '20000 × 0.80',
            result: '16 000 Ft'
          }
        ]
      },
      options: ['A bolt, 700 Ft', 'B bolt, 700 Ft', 'Ugyanannyi', 'A bolt, 1400 Ft'],
      answer: 'A bolt, 700 Ft',
      keywords: ['százalékszámítás', 'érvelés'],
      solution: '**A:** 15 300 Ft, **B:** 16 000 Ft. Különbség: 700 Ft. **A bolt** az olcsóbb.'
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '3.1',
      title: 'Könyvesbolti klubkártya — mikor térül meg?',
      difficulty: 6,
      scenario: `Egy könyvesboltban kétféle kedvezmény közül választhatunk egy évre (a kettő nem vonható össze):
- **Klubkártya:** éves díja **3 600 Ft**, és **15% kedvezményt** ad minden könyv listaárából.
- **Diákigazolvány:** ingyenes, és **6% kedvezményt** ad minden könyv listaárából.`,
      question: 'Mekkora éves listaáras könyvvásárlásnál lesz a két megoldás teljes éves költsége (a kártyadíjat is beleszámítva) pontosan egyenlő?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Klubkártya',
            formula: '3 600 Ft + 85% listaár'
          },
          {
            label: 'Diákigazolvány',
            formula: '0 Ft + 94% listaár'
          }
        ]
      },
      options: ['24 000 Ft', '36 000 Ft', '40 000 Ft', '60 000 Ft'],
      answer: '40 000 Ft',
      keywords: ['százalékalap', 'költségösszehasonlítás', 'küszöbérték'],
      solution: `A klubkártya $15\\% - 6\\% = \\mathbf{9\\%}$-kal nagyobb kedvezményt ad a diákigazolványnál.

Akkor egyenlő a két megoldás összköltsége, ha ez a $9\\%$-os többletkedvezmény pontosan fedezi a $3600$ Ft-os kártyadíjat:
$$0{,}09 \\cdot x = 3600 \\implies x = 3600 : 0{,}09 = \\mathbf{40\\,000 \\text{ Ft.}}$$

Ellenőrzés:
- Klubkártyával: $3600 + 40\\,000 \\cdot 0{,}85 = 3600 + 34\\,000 = 37\\,600$ Ft.
- Diákigazolvánnyal: $40\\,000 \\cdot 0{,}94 = 37\\,600$ Ft.

*A 24 000 Ft ($3600 : 0{,}15$) a 6%-os diákkedvezmény figyelmen kívül hagyása; a 60 000 Ft ($3600 : 0{,}06$) a két százalék összekeverése.*`
    }
  }
};
