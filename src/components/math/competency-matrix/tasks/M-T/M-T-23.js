export default {
  id: 'M-T-23',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.4.2',
      thinkingSub: '1.4',
      title: 'Matricaosztás maradékkal',
      difficulty: 3,
      scenario: 'Bence **38** matricát oszt szét egyenlően **5** barátja között. Mindenki a lehető legtöbbet kapja.',
      question: 'Hány matrica **marad** ki a szétosztás után?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Matricák',
            count: 38,
            unit: 'db',
            color: '#dbeafe'
          },
          {
            label: 'Barátok',
            count: 5,
            unit: 'fő',
            color: '#dcfce7'
          }
        ]
      },
      options: ['2 db', '3 db', '4 db', '7 db'],
      answer: '3 db',
      keywords: ['maradékos osztás', 'maradék'],
      solution: `Minden barát **7** matricát kap, mert 5 · 7 = **35**.

A maradék: 38 − 35 = **3 db** matrica.`
    },
    6: {
      contentSub: '1.1.4',
      thinkingSub: '1.2',
      title: 'Vonaldiagram — nyaralás hőmérséklete',
      difficulty: 2,
      scenario: 'Egy nyaralás során minden délben leolvasták a hőmérsékletet.',
      question: 'Melyik napon volt **a legalacsonyabb** hőmérséklet?',
      visual: {
        type: 'lineChart',
        caption: 'Déli hőmérséklet a nyaraláson',
        xLabels: ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'],
        values: [28, 31, 27, 24, 26, 30, 32],
        yLabel: '°C'
      },
      options: ['Hétfő', 'Szerda', 'Csütörtök', 'Péntek'],
      answer: 'Csütörtök',
      keywords: ['vonaldiagram', 'leolvasás', 'nyaralás'],
      solution: 'A legalacsonyabb érték **24 °C**, ami **csütörtökön** volt. **Válasz: Csütörtök.**'
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Hűségbónusz a cégnél',
      difficulty: 1,
      scenario: 'Egy vállalatnál a dolgozók a munkaviszonyuk hossza alapján kapnak egyszeri hűségbónuszt az alábbi táblázat szerint.',
      question: 'Mennyi bónuszt kap Eszter, ha a havi fizetése **240 zed**, és idén **15 éve** dolgozik a cégnél?',
      visual: {
        type: 'table',
        caption: 'Hűségbónusz táblázat',
        headers: ['Ledolgozott évek', 'Bónusz összege'],
        rows: [
          ['5 év után', '0,5 havi fizetés'],
          ['10 év után', '1,5 havi fizetés'],
          ['15 év után', '2,5 havi fizetés'],
          ['20 év után', '4 havi fizetés']
        ]
      },
      options: ['600 zed', '360 zed', '480 zed', '960 zed'],
      answer: '600 zed',
      keywords: ['táblázat', 'szorzás', 'tizedes tört'],
      solution: `A táblázatból leolvasható, hogy **15 év** munkaviszony után **2,5 havi fizetés** jár:

$240 \\cdot 2{,}5 = 240 \\cdot 2 + 240 \\cdot 0{,}5 = 480 + 120 = \\mathbf{600}\\text{ zed}$.`
    }
  }
};
