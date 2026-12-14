export default {
  id: 'H-K-30',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.4',
      thinkingSub: '3.5',
      title: 'Életkor és testmagasság',
      difficulty: 4,
      scenario: 'A pontdiagram 7 gyerek életkorát és testmagasságát mutatja. Minden pont egy-egy gyereket jelöl.',
      question: 'Melyik állítás **igaz** a diagram alapján?',
      visual: {
        type: 'scatterPlot',
        xMin: 4,
        xMax: 12,
        yMin: 100,
        yMax: 160,
        xLabel: 'Életkor (év)',
        yLabel: 'Magasság (cm)',
        points: [
          {
            x: 5,
            y: 110
          },
          {
            x: 6,
            y: 116
          },
          {
            x: 7,
            y: 122
          },
          {
            x: 8,
            y: 128
          },
          {
            x: 9,
            y: 135
          },
          {
            x: 10,
            y: 140
          },
          {
            x: 11,
            y: 146
          }
        ]
      },
      options: [
        'Minél idősebb egy gyerek, általában annál magasabb.',
        'Minél idősebb egy gyerek, annál alacsonyabb.',
        'Minden gyerek pontosan ugyanakkora.',
        'A 10 éves gyerek alacsonyabb, mint a 6 éves.'
      ],
      answer: 'Minél idősebb egy gyerek, általában annál magasabb.',
      keywords: ['pontdiagram', 'összefüggés', 'állítás értékelése'],
      solution: `Ahogy a vízszintes tengelyen jobbra haladunk (nő az életkor), a pontok egyre magasabbra kerülnek (nő a testmagasság):
- az 5 éves gyerek 110 cm,
- a 11 éves gyerek 146 cm magas.

Ezért igaz az első állítás: **minél idősebb egy gyerek, általában annál magasabb**.

*Vigyázz: mindig ellenőrizd mindkét tengely feliratát, mielőtt irányt mondasz!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Összefüggés — Életkor × Cipőméret',
      difficulty: 6,
      scenario: 'A pontdiagram gyermekek életkorát (év) és cipőméretét mutatja.',
      question: 'Milyen **összefüggés** látható?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Életkor (év)',
        yLabel: 'Cipőméret',
        xMin: 2,
        xMax: 16,
        yMin: 20,
        yMax: 44,
        points: [
          {
            x: 3,
            y: 22
          },
          {
            x: 5,
            y: 27
          },
          {
            x: 7,
            y: 30
          },
          {
            x: 9,
            y: 33
          },
          {
            x: 11,
            y: 36
          },
          {
            x: 13,
            y: 38
          },
          {
            x: 15,
            y: 40
          }
        ]
      },
      options: ['Idősebb → nagyobb cipő', 'Életkor nő → Méret csökken', 'Nincs kapcsolat', 'Fordított arány'],
      answer: 'Idősebb → nagyobb cipő',
      keywords: ['pontdiagram', 'egyenes'],
      solution: 'A pontok trendje: **Idősebb → nagyobb cipő**.'
    },
    8: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Edzésidő és nyugalmi pulzus',
      difficulty: 5,
      scenario: 'Egy sportorvosi vizsgálaton 10 nyolcadikos tanuló heti edzésóráit és nyugalmi pulzusát (ütés/perc) ábrázolták az alábbi pontdiagramon.',
      question: 'Melyik állítás **IGAZ** a pontdiagramon látható összefüggésre?',
      visual: {
        type: 'scatterPlot',
        xMin: 0,
        xMax: 10,
        yMin: 55,
        yMax: 85,
        xLabel: 'Heti edzésidő (óra)',
        yLabel: 'Nyugalmi pulzus (ütés/perc)',
        points: [
          {
            x: 1,
            y: 82
          },
          {
            x: 2,
            y: 79
          },
          {
            x: 3,
            y: 76
          },
          {
            x: 4,
            y: 74
          },
          {
            x: 5,
            y: 71
          },
          {
            x: 6,
            y: 69
          },
          {
            x: 7,
            y: 66
          },
          {
            x: 8,
            y: 64
          },
          {
            x: 9,
            y: 62
          },
          {
            x: 10,
            y: 59
          }
        ]
      },
      options: [
        'A két mennyiség fordítottan arányos, mert a szorzatuk állandó.',
        'A heti edzésidő 2 órás növekedése átlagosan kb. 5 ütés/perccel alacsonyabb pulzussal jár.',
        'Minél többet edz egy tanuló, annál magasabb a nyugalmi pulzusa.',
        'Az adatok alapján 0 óra edzésnél kb. 60 ütés/perc nyugalmi pulzus várható.'
      ],
      answer: 'A heti edzésidő 2 órás növekedése átlagosan kb. 5 ütés/perccel alacsonyabb pulzussal jár.',
      keywords: ['pontdiagram', 'lineáris trend', 'meredekség', 'értékelés'],
      solution: `A pontok közel egy csökkenő egyenesre illeszkednek:
- $x = 1$ óránál $y = 82$, $x = 10$ óránál $y = 59$.
- Az átlagos változás 9 óra alatt $59 - 82 = -23$ ütés/perc, azaz óránként kb. $-2{,}5$ ütés/perc.
- Így **2 órás** növekedés kb. $2 \\cdot (-2{,}5) = \\mathbf{-5}$ ütés/perc változást jelent.

**Miért hamis a többi?**
- Nem fordított arányosság, mert $1 \\cdot 82 = 82 \\neq 10 \\cdot 59 = 590$.
- A trend csökkenő (negatív), nem növekvő.
- $0$ órára visszavezetve kb. $84$–$85$ ütés/perc adódik, nem $60$.`
    }
  }
};
