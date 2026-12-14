export default {
  id: 'S-K-17',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.8',
      thinkingSub: '3.2',
      title: 'Kutyák és macskák a 4.c-ben',
      difficulty: 6,
      scenario: 'A 4.c osztály **28 tanulóját** megkérdezték, kinek van otthon kutyája vagy macskája. A diagramról hiányzik a „csak macskája van” szám.',
      question: 'Hány gyereknek van **pontosan egyféle** háziállata (vagy csak kutyája, vagy csak macskája)?',
      visual: {
        type: 'venn',
        universe: 28,
        sets: [
          {
            label: 'Kutya',
            color: '#b45309'
          },
          {
            label: 'Macska',
            color: '#7c3aed'
          }
        ],
        regions: {
          onlyA: 7,
          both: 4,
          onlyB: '?',
          neither: 6
        }
      },
      options: ['11 gyereknek', '15 gyereknek', '18 gyereknek', '22 gyereknek'],
      answer: '18 gyereknek',
      keywords: ['Venn-diagram', 'halmaz', 'hiányzó adat'],
      solution: `Először számoljuk ki a hiányzó „csak macska” részt!
A három ismert rész összege: 7 + 4 + 6 = 17 gyerek.
Csak macskája van: 28 − 17 = **11 gyereknek**.

Most adjuk össze a „csak kutya” és a „csak macska” részt:
7 + 11 = **18 gyereknek** van pontosan egyféle háziállata.

*Vigyázz: a 11 csak a macskások száma, a 22-ben pedig benne van a 4 „mindkettő” is!*`
    },
    6: {
      contentSub: '4.8',
      thinkingSub: '3.1',
      title: 'Három sportág — hány csak egyet űz?',
      difficulty: 7,
      scenario: `Az 50 fős osztályban sportolásra vonatkozó adatok:

- **Foci:** 18 fő
- **Kosár:** 15 fő
- **Úszás:** 12 fő
- **Foci ÉS kosár:** 6 fő
- **Foci ÉS úszás:** 5 fő
- **Kosár ÉS úszás:** 4 fő
- **Mindhárom:** 2 fő`,
      question: 'Hányan űznek **pontosan egy** sportágat?',
      options: ['17', '21', '25', '29'],
      answer: '21',
      keywords: ['3-halmaz', 'Venn', 'pontosan egy'],
      solution: `**Képlet a „csak X" régiókra:** $|X| - |X \\cap Y| - |X \\cap Z| + |X \\cap Y \\cap Z|$.

- **Csak foci:** $18 - 6 - 5 + 2 = 9$
- **Csak kosár:** $15 - 6 - 4 + 2 = 7$
- **Csak úszás:** $12 - 5 - 4 + 2 = 5$

**Összeg (pontosan egy):** $9 + 7 + 5 = \\mathbf{21}$.

**A helyes válasz: 21.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Két dobókocka összege',
      difficulty: 6,
      scenario: 'Két szabályos, hatoldalú dobókockával (egy pirossal és egy kékkel) egyszerre dobunk, és összeadjuk a két dobott számot.',
      question: 'Mennyi a valószínűsége annak, hogy a két dobott szám összege **legalább 9**?',
      options: ['1/6', '1/4', '5/18', '1/3'],
      answer: '5/18',
      keywords: ['két dobókocka', 'valószínűség', 'eseménytér'],
      solution: `Két kockával dobva $6 \\cdot 6 = 36$ egyenlő esélyű rendezett pár van.

Írjuk fel a legalább 9-es összeget adó párokat (piros; kék):
- **Összeg 9:** $(3;6),\\ (4;5),\\ (5;4),\\ (6;3)$ → 4 eset
- **Összeg 10:** $(4;6),\\ (5;5),\\ (6;4)$ → 3 eset
- **Összeg 11:** $(5;6),\\ (6;5)$ → 2 eset
- **Összeg 12:** $(6;6)$ → 1 eset

Kedvező esetek száma: $4 + 3 + 2 + 1 = 10$.
$$P = \\frac{10}{36} = \\mathbf{\\frac{5}{18}}$$

*Az 1/6 ($6/36$) akkor jönne ki, ha nem különböztetnénk meg a két kocka sorrendjét (pl. a $(3;6)$-ot és $(6;3)$-at egynek számolnánk).*`
    }
  }
};
