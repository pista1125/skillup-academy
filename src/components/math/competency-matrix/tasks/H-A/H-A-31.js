export default {
  id: 'H-A-31',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Kézműves szakkör — visszafelé',
      difficulty: 5,
      scenario: 'Egy kézműves foglalkozáson a részvételi díj **400 Ft** alapdíjból és minden elkészített karkötő után **300 Ft** anyagárból áll.',
      question: 'Lili összesen **1 900 Ft**-ot fizetett. Hány karkötőt készített?',
      visual: {
        type: 'formula',
        formula: 'Összesen = 400 + 300 · darabszám',
        variables: [
          {
            name: 'darabszám',
            desc: 'elkészített karkötők száma'
          }
        ]
      },
      options: ['4 karkötő', '5 karkötő', '6 karkötő', '7 karkötő'],
      answer: '5 karkötő',
      keywords: ['hozzárendelés visszafelé', 'alapdíj', 'osztás'],
      solution: `Számoljunk visszafelé!
1. Vonjuk le az alapdíjat a teljes összegből: 1 900 − 400 = 1 500 Ft.
2. Ennyit fizetett a karkötők anyagáért. Egy karkötő 300 Ft, ezért: 1 500 : 300 = **5 karkötő**.

Ellenőrzés: 400 + 5 · 300 = 400 + 1 500 = 1 900 Ft.`
    },
    6: {
      contentSub: '2.1.3',
      thinkingSub: '2.4',
      title: 'Telefondíj — 80 perc',
      difficulty: 4,
      scenario: 'Havi alapdíj: **1500 Ft**, perc: **15 Ft**.',
      question: 'Mennyi a **80 perces** hónap havidíja?',
      visual: {
        type: 'formula',
        formula: 'havidíj = 1500 + 15 · p',
        variables: [
          {
            name: 'p',
            desc: 'percek'
          }
        ],
        example: {
          p: 80
        }
      },
      options: ['2600', '2700', '2800', '3200'],
      answer: '2700',
      keywords: ['hozzárendelés', 'behelyettesítés'],
      solution: '$1500 + 15 \\cdot 80 = 1500 + 1200 = 2700$ Ft.'
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '2.2',
      title: 'Biciklis és robogós találkozása',
      difficulty: 5,
      scenario: 'Egy kerékpáros állandó **15 km/h** sebességgel indul el egy egyenes úton. Fél órával később ugyaninnen egy robogós indul utána állandó **25 km/h** sebességgel. A grafikon a megtett távolságot mutatja az indulástól eltelt idő függvényében.',
      question: 'A rajttól hány kilométerre éri utol a robogós a kerékpárost?',
      visual: {
        type: 'lineChart',
        xLabel: 'Idő (óra)',
        yLabel: 'Távolság (km)',
        yMin: 0,
        yMax: 40,
        series: [
          {
            name: 'Kerékpáros',
            color: '#2563eb',
            points: [
              {
                x: '0',
                y: 0
              },
              {
                x: '0,5',
                y: 7.5
              },
              {
                x: '1',
                y: 15
              },
              {
                x: '1,5',
                y: 22.5
              },
              {
                x: '2',
                y: 30
              }
            ]
          },
          {
            name: 'Robogós',
            color: '#ef4444',
            points: [
              {
                x: '0',
                y: 0
              },
              {
                x: '0,5',
                y: 0
              },
              {
                x: '1',
                y: 12.5
              },
              {
                x: '1,5',
                y: 25
              },
              {
                x: '2',
                y: 37.5
              }
            ]
          }
        ]
      },
      options: ['15 km', '18,75 km', '20 km', '22,5 km'],
      answer: '18,75 km',
      keywords: ['grafikon', 'metszéspont', 'egyenletes mozgás'],
      solution: `A grafikonról látszik, hogy a két vonal **1 és 1,5 óra között** metszi egymást.

Számoljuk ki pontosan a találkozás $t$ időpontját (a kerékpáros indulásától mérve):
$$15 \\cdot t = 25 \\cdot (t - 0{,}5)$$
$$15t = 25t - 12{,}5 \\implies 10t = 12{,}5 \\implies t = 1{,}25\\text{ óra}.$$

A megtett távolság ekkor:
$$s = 15 \\cdot 1{,}25 = \\mathbf{18{,}75}\\text{ km}.$$

*A 20 km csak szemmértékkel becsült érték, a 15 km és a 22,5 km pedig az 1 és 1,5 órai értékek a kerékpáros görbéjén.*`
    }
  }
};
