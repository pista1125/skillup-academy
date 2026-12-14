export default {
  id: 'H-K-01',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Edzésidő és távolugrás',
      difficulty: 4,
      scenario: 'Egy sportnapon 8 negyedikes gyereknél feljegyezték, hány órát edzenek hetente, és hány centimétert ugrottak távolba.',
      question: 'Mit mutat a pontdiagram az edzésidő és a távolugrás eredménye közötti kapcsolatról?',
      visual: {
        type: 'scatterPlot',
        xMin: 0,
        xMax: 5,
        yMin: 100,
        yMax: 250,
        xLabel: 'Heti edzésidő (óra)',
        yLabel: 'Távolugrás (cm)',
        points: [
          {
            x: 1,
            y: 125
          },
          {
            x: 1,
            y: 140
          },
          {
            x: 2,
            y: 155
          },
          {
            x: 2,
            y: 165
          },
          {
            x: 3,
            y: 180
          },
          {
            x: 3,
            y: 195
          },
          {
            x: 4,
            y: 210
          },
          {
            x: 5,
            y: 230
          }
        ]
      },
      options: [
        'Minél többet edzenek, általában annál nagyobbat ugranak.',
        'Minél többet edzenek, általában annál kisebbet ugranak.',
        'Minden gyerek pontosan ugyanannyit ugrott.',
        'Nincs semmilyen kapcsolat az edzésidő és az ugrás hossza között.'
      ],
      answer: 'Minél többet edzenek, általában annál nagyobbat ugranak.',
      keywords: ['pontdiagram', 'összefüggés', 'változók kapcsolata'],
      solution: `Nézzük meg a pontok elhelyezkedését balról jobbra haladva!

- Aki hetente **1 órát** edz, 125–140 cm-t ugrott.
- Aki **3 órát** edz, már 180–195 cm-t ugrott.
- Aki **5 órát** edz, 230 cm-t ugrott.

A pontok balról jobbra haladva egyre magasabbra kerülnek, tehát **minél többet edzenek, általában annál nagyobbat ugranak**.

*Vigyázz: ne csak egyetlen pontot nézz meg, hanem az összes pont közös irányát!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Pontdiagram értelmezése',
      difficulty: 7,
      scenario: 'Egy kutatásban megmérték 10 tanuló **heti edzésidejét (óra)** és a **100 m-es futóeredményét (mp)**.',
      question: 'Mit mondhatunk az edzésidő és a futóidő kapcsolatáról?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Heti edzés (óra)',
        yLabel: '100 m idő (mp)',
        xMin: 0,
        xMax: 10,
        yMin: 12,
        yMax: 18,
        points: [
          {
            x: 1,
            y: 17.5
          },
          {
            x: 2,
            y: 16.8
          },
          {
            x: 2,
            y: 17.1
          },
          {
            x: 3,
            y: 15.8
          },
          {
            x: 4,
            y: 15.2
          },
          {
            x: 5,
            y: 14.9
          },
          {
            x: 6,
            y: 14.2
          },
          {
            x: 7,
            y: 13.8
          },
          {
            x: 8,
            y: 13.5
          },
          {
            x: 9,
            y: 13
          }
        ]
      },
      options: [
        'Több edzés → gyorsabb (rövidebb) futóidő',
        'Több edzés → lassabb (hosszabb) futóidő',
        'Nincs kapcsolat az edzés és a futóidő között',
        'Csak a lassabb futók edzenek sokat'
      ],
      answer: 'Több edzés → gyorsabb (rövidebb) futóidő',
      keywords: ['pontdiagram', 'összefüggés', 'változók kapcsolata'],
      solution: `**Trend leolvasása a pontdiagramról:**

- Kevés edzés (1-2 óra): **~17 mp** körüli idők.
- Sok edzés (8-9 óra): **~13 mp** körüli idők.

A pontok **csökkenő trendet** mutatnak: ha $x$ (edzés) nő, $y$ (idő) csökken → **fordított (negatív) kapcsolat**.

**A helyes válasz:** Több edzés → gyorsabb (rövidebb) futóidő.`
    },
    8: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Edzésterhelés és nyugalmi pulzus',
      difficulty: 6,
      scenario: 'Egy sportorvos 8 amatőr futó heti edzésidejét (óra) és nyugalmi pulzusát (ütés/perc) ábrázolta pontdiagramon. A mérésekre illesztett közelítő egyenes szabálya: $p = 74 - 2{,}5 \\cdot h$, ahol $h$ a heti edzésidő órában, $p$ pedig a várható nyugalmi pulzus. Egy 9. futó heti **6 órát** edz, de a mért nyugalmi pulzusa **65 ütés/perc**.',
      question: 'Mennyivel tér el a 9. futó mért pulzusa a modell által jósolt értéktől?',
      visual: {
        type: 'scatterPlot',
        points: [
          {
            x: 2,
            y: 69
          },
          {
            x: 3,
            y: 66
          },
          {
            x: 4,
            y: 65
          },
          {
            x: 5,
            y: 61
          },
          {
            x: 6,
            y: 59
          },
          {
            x: 7,
            y: 57
          },
          {
            x: 8,
            y: 54
          },
          {
            x: 9,
            y: 51
          }
        ],
        xMin: 0,
        xMax: 10,
        yMin: 45,
        yMax: 75,
        xLabel: 'Heti edzésidő (óra)',
        yLabel: 'Nyugalmi pulzus (ütés/perc)'
      },
      options: [
        '6 ütés/perccel több',
        '6 ütés/perccel kevesebb',
        '4 ütés/perccel több',
        '9 ütés/perccel több'
      ],
      answer: '6 ütés/perccel több',
      keywords: ['pontdiagram', 'lineáris modell', 'eltérés', 'behelyettesítés'],
      solution: `**1. A modell által jósolt pulzus $h = 6$ órára:**
$$p = 74 - 2{,}5 \\cdot 6 = 74 - 15 = 59\\text{ ütés/perc}.$$

**2. A mért és a jósolt érték összehasonlítása:**
$$65 - 59 = \\mathbf{6}\\text{ ütés/perc}.$$

A 9. futó mért pulzusa **6 ütés/perccel több** a várhatónál.

*A „9 ütés/perccel több” akkor jön ki, ha a kezdőértékből ($74$) vonjuk ki a $65$-öt, a „6 ütés/perccel kevesebb” pedig felcserélt kivonás eredménye.*`
    }
  }
};
