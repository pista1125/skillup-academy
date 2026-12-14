export default {
  id: 'H-K-31',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '3.1',
      title: 'Hátralévő oldalak a mesekönyvből',
      difficulty: 6,
      scenario: 'Bence minden este ugyanannyi oldalt olvas el a mesekönyvéből. A pontdiagram az egyes napok végén mutatja, hány oldal van még **hátra** a könyvből.',
      question: 'Ha Bence ugyanígy olvas tovább, hány oldal marad hátra a **6. nap** végére, és hány oldalas volt a teljes könyv?',
      visual: {
        type: 'scatterPlot',
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: 100,
        xLabel: 'Eltelt napok',
        yLabel: 'Hátralévő oldalak',
        points: [
          {
            x: 1,
            y: 85
          },
          {
            x: 2,
            y: 70
          },
          {
            x: 3,
            y: 55
          },
          {
            x: 4,
            y: 40
          },
          {
            x: 5,
            y: 25
          }
        ]
      },
      options: [
        '10 oldal marad, 100 oldalas a könyv',
        '15 oldal marad, 100 oldalas a könyv',
        '10 oldal marad, 85 oldalas a könyv',
        '5 oldal marad, 95 oldalas a könyv'
      ],
      answer: '10 oldal marad, 100 oldalas a könyv',
      keywords: ['pontdiagram', 'folytatás', 'visszaszámolás'],
      solution: `Nézzük meg, mennyivel csökken naponta a hátralévő oldalak száma:
85 − 70 = 15, 70 − 55 = 15, tehát Bence minden nap **15 oldalt** olvas.

- A 6. nap végére hátramarad: 25 − 15 = **10 oldal**.
- Az olvasás előtt (0. napon) a teljes könyv: 85 + 15 = **100 oldal** volt.

*Vigyázz: a 85 oldal az 1. nap végén maradt hátra — az első napi 15 oldalt hozzá kell adni a teljes könyvhöz!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Összefüggés — Képernyőidő × Alvásminőség',
      difficulty: 6,
      scenario: 'A pontdiagram diákok esti képernyőidejét (óra) és a bejelentett alvásminőséget (1–10) mutatja.',
      question: 'Milyen **összefüggés** látható?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Képernyő (óra)',
        yLabel: 'Alvásminőség',
        xMin: 0,
        xMax: 6,
        yMin: 1,
        yMax: 10,
        points: [
          {
            x: 0.5,
            y: 9
          },
          {
            x: 1,
            y: 8.5
          },
          {
            x: 2,
            y: 7
          },
          {
            x: 3,
            y: 5.5
          },
          {
            x: 4,
            y: 4
          },
          {
            x: 5,
            y: 3
          },
          {
            x: 5.5,
            y: 2.5
          }
        ]
      },
      options: ['Több képernyőidő → rosszabb alvás', 'Nő → nő', 'Nincs kapcsolat', 'Egyenes arány'],
      answer: 'Több képernyőidő → rosszabb alvás',
      keywords: ['pontdiagram', 'fordított'],
      solution: 'A pontok trendje: **Több képernyőidő → rosszabb alvás**.'
    },
    8: {
      contentSub: '2.1.4',
      thinkingSub: '3.5',
      title: 'Képernyőidő és reakcióidő — modellválasztás',
      difficulty: 6,
      scenario: 'Egy kísérletben 8 diák esti képernyőidejét ($x$, órában) és másnapi átlagos reakcióidejét ($y$, századmásodpercben) rögzítették. A pontdiagram egy lineáris összefüggést sejtet.',
      question: 'Melyik képlet illeszkedik legjobban a pontokra, és mennyi lenne ez alapján a várható reakcióidő **5 óra** képernyőidőnél?',
      visual: {
        type: 'scatterPlot',
        xMin: 0,
        xMax: 5,
        yMin: 15,
        yMax: 40,
        xLabel: 'Esti képernyőidő (óra)',
        yLabel: 'Reakcióidő (századmásodperc)',
        points: [
          {
            x: 0.5,
            y: 22
          },
          {
            x: 1,
            y: 25
          },
          {
            x: 1.5,
            y: 26
          },
          {
            x: 2,
            y: 27
          },
          {
            x: 2.5,
            y: 31
          },
          {
            x: 3,
            y: 32
          },
          {
            x: 3.5,
            y: 33
          },
          {
            x: 4,
            y: 36
          }
        ]
      },
      options: [
        'y = 2x + 20, így 5 óránál 30 századmásodperc',
        'y = 4x + 16, így 5 óránál 36 századmásodperc',
        'y = 4x + 20, így 5 óránál 40 századmásodperc',
        'y = 5x + 18, így 5 óránál 43 századmásodperc'
      ],
      answer: 'y = 4x + 20, így 5 óránál 40 századmásodperc',
      keywords: ['lineáris modell', 'pontdiagram', 'becslés', 'függvény'],
      solution: `Olvassuk le a trend elejét és végét:
- $x = 0{,}5$ óránál $y = 22$,
- $x = 4$ óránál $y = 36$.

**Meredekség:**
$$m = \\frac{36 - 22}{4 - 0{,}5} = \\frac{14}{3{,}5} = 4.$$

**Tengelymetszet ($b$):** $22 = 4 \\cdot 0{,}5 + b \\implies b = 20$.
A legjobban illeszkedő képlet tehát $y = 4x + 20$ (ellenőrzés: $x = 3$-nál $4 \\cdot 3 + 20 = 32$, pontosan ott van a pont!).

**Előrejelzés $x = 5$-re:** $y = 4 \\cdot 5 + 20 = \\mathbf{40}$ századmásodperc.

*A $4x + 16$ minden pontnál 4 egységgel a mért értékek alatt haladna.*`
    }
  }
};
