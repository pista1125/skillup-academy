export default {
  id: 'H-K-41',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '3.2',
      title: 'Kétlépéses szabálygép visszafelé',
      difficulty: 6,
      scenario: 'Egy szabálygép minden beadott számot először **megszoroz 3-mal**, majd az eredményhez **hozzáad 5-öt**. Nyitott mondattal: **□ · 3 + 5 = 32**.',
      question: 'Melyik számot adtuk be a gépbe, ha **32** jött ki belőle?',
      visual: {
        type: 'formula',
        formula: '□  →  · 3  →  + 5  →  32',
        example: {
          Bemenet: '4',
          Kimenet: '4 · 3 + 5 = 17'
        }
      },
      options: ['7', '9', '11', '12'],
      answer: '9',
      keywords: ['szabálygép', 'visszafelé számolás', 'nyitott mondat'],
      solution: `Haladjunk **visszafelé** a gépben, minden lépés ellentettjével:

1. Az utolsó lépés a „+ 5” volt, ezért vonjunk ki 5-öt:
   32 − 5 = **27**
2. Az első lépés a „· 3” volt, ezért osszunk 3-mal:
   27 : 3 = **9**

Ellenőrzés: 9 · 3 + 5 = 27 + 5 = 32.

*Vigyázz: visszafelé a műveletek sorrendje is megfordul — először az 5-öt kell kivonni, nem 3-mal osztani!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Összefüggés — Magasság × Tüdőkapacitás',
      difficulty: 6,
      scenario: 'A pontdiagram felnőttek testmagasságát (cm) és tüdőkapacitását (L) mutatja.',
      question: 'Milyen **összefüggés** figyelhető meg?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Magasság (cm)',
        yLabel: 'Tüdő (L)',
        xMin: 155,
        xMax: 195,
        yMin: 3,
        yMax: 7,
        points: [
          {
            x: 158,
            y: 3.6
          },
          {
            x: 162,
            y: 3.9
          },
          {
            x: 168,
            y: 4.4
          },
          {
            x: 172,
            y: 4.8
          },
          {
            x: 178,
            y: 5.2
          },
          {
            x: 184,
            y: 5.8
          },
          {
            x: 190,
            y: 6.4
          }
        ]
      },
      options: [
        'Magasabb → nagyobb tüdő',
        'Magasság nő → Tüdő csökken',
        'Nincs kapcsolat',
        'Fordított arány'
      ],
      answer: 'Magasabb → nagyobb tüdő',
      keywords: ['pontdiagram', 'egyenes'],
      solution: 'A pontok trendje: **Magasabb → nagyobb tüdő**.'
    },
    8: {
      contentSub: '2.3.1',
      thinkingSub: '3.2',
      title: 'Fékút és sebesség — négyzetes képlet',
      difficulty: 6,
      scenario: 'Száraz aszfalton egy személyautó fékútját (méterben) jó közelítéssel a $d = \\frac{v^2}{160}$ képlet adja meg, ahol $v$ a fékezés előtti sebesség km/h-ban. Egy vészfékezésnél az első autó fékútja **40 méter**, egy másiké pedig **22,5 méter** volt.',
      question: 'Mennyivel haladt gyorsabban az első autó a másiknál a fékezés pillanatában?',
      visual: {
        type: 'formula',
        formula: 'd = v² : 160',
        variables: [
          {
            name: 'd',
            desc: 'fékút hossza (m)'
          },
          {
            name: 'v',
            desc: 'az autó sebessége (km/h)'
          }
        ]
      },
      options: ['17,5 km/h-val', '20 km/h-val', '40 km/h-val', '52,9 km/h-val'],
      answer: '20 km/h-val',
      keywords: ['képletátrendezés', 'négyzetgyök', 'négyzetes összefüggés'],
      solution: `Rendezzük át a képletet $v$-re: $v^2 = 160 \\cdot d \\implies v = \\sqrt{160 \\cdot d}$.

**1. Első autó sebessége ($d_1 = 40\\text{ m}$):**
$$v_1 = \\sqrt{160 \\cdot 40} = \\sqrt{6400} = 80\\text{ km/h}.$$

**2. Második autó sebessége ($d_2 = 22{,}5\\text{ m}$):**
$$v_2 = \\sqrt{160 \\cdot 22{,}5} = \\sqrt{3600} = 60\\text{ km/h}.$$

**3. Sebességkülönbség:**
$$80 - 60 = \\mathbf{20\\text{ km/h}}.$$

*A 52,9 km/h akkor jön ki, ha előbb kivonjuk a fékutakat ($40 - 22{,}5 = 17{,}5$), és abból számolunk sebességet ($\\sqrt{2800} \\approx 52{,}9$) — a gyökvonás azonban nem cserélhető fel a kivonással!*`
    }
  }
};
