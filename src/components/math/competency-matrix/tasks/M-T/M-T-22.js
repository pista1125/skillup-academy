export default {
  id: 'M-T-22',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.2',
      thinkingSub: '1.6',
      title: 'Könyvtári kölcsönzések',
      difficulty: 1,
      scenario: 'Az oszlopdiagram azt mutatja, hány mesekönyvet kölcsönöztek ki a gyerekek a hét napjain.',
      question: 'Melyik napon kölcsönözték ki **a legtöbb** könyvet?',
      visual: {
        type: 'barChart',
        xLabel: 'Nap',
        yLabel: 'Könyvek (db)',
        yMax: 30,
        bars: [
          {
            label: 'Hétfő',
            value: 14
          },
          {
            label: 'Kedd',
            value: 22
          },
          {
            label: 'Szerda',
            value: 18
          },
          {
            label: 'Csütörtök',
            value: 27
          },
          {
            label: 'Péntek',
            value: 20
          }
        ]
      },
      options: ['Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
      answer: 'Csütörtök',
      keywords: ['oszlopdiagram', 'leolvasás', 'legnagyobb'],
      solution: 'A legmagasabb oszlop a **Csütörtök** (27 könyv), tehát azon a napon kölcsönözték ki a legtöbbet.'
    },
    6: {
      contentSub: '1.1.4',
      thinkingSub: '1.2',
      title: 'Oszlopdiagram — könyvtári kölcsönzések',
      difficulty: 2,
      scenario: 'Az iskolai könyvtárban egy hét alatt kölcsönzött könyvek darabszámát mutatja az oszlopdiagram.',
      question: 'Melyik napon kölcsönöztek **a legtöbb** könyvet?',
      visual: {
        type: 'barChart',
        caption: 'Heti kölcsönzések',
        categories: ['Hétfő', 'Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
        values: [12, 18, 9, 22, 15],
        yLabel: 'db'
      },
      options: ['Kedd', 'Szerda', 'Csütörtök', 'Péntek'],
      answer: 'Csütörtök',
      keywords: ['oszlopdiagram', 'leolvasás', 'könyvtár'],
      solution: 'A legmagasabb oszlop a **Csütörtök** (22 db). **Válasz: Csütörtök.**'
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Animációs film képkockái',
      difficulty: 2,
      scenario: 'Egy digitális animációban másodpercenként **30 képkocka** pereg le. A diákok egy **2 perc 15 másodperces** rövidfilmet készítenek.',
      question: 'Melyik műveletsorral számolható ki, hogy összesen hány képkockából áll a film?',
      options: ['135 · 30', '2,15 · 60 · 30', '215 · 30', '120 · 15 · 30'],
      answer: '135 · 30',
      keywords: ['műveletsor', 'időátváltás', 'szorzás'],
      solution: `Először váltsuk át a film hosszát másodpercbe:
$2\\text{ perc } 15\\text{ másodperc} = 2 \\cdot 60 + 15 = 120 + 15 = 135\\text{ másodperc}$.

Mivel minden másodpercben $30$ képkocka van, az összes képkocka száma:
$\\mathbf{135 \\cdot 30}$.

*Csapda: 2 perc 15 másodperc NEM 2,15 perc, hanem $2{,}25$ perc!*`
    }
  }
};
