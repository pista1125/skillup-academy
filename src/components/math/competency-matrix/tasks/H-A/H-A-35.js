export default {
  id: 'H-A-35',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '2.1',
      title: 'Babcsíra növekedése',
      difficulty: 3,
      scenario: 'A negyedikesek minden nap megmérték az osztály ablakában növekvő babcsíra magasságát, és vonaldiagramon ábrázolták. A növény minden nap ugyanannyit nőtt.',
      question: 'Ha a növény továbbra is ugyanolyan ütemben nő, milyen magas lesz a **6. napon**?',
      visual: {
        type: 'lineChart',
        xLabel: 'Nap',
        yLabel: 'Magasság (cm)',
        yMin: 0,
        yMax: 20,
        series: [
          {
            name: 'Babcsíra',
            color: '#16a34a',
            points: [
              {
                x: '1. nap',
                y: 3
              },
              {
                x: '2. nap',
                y: 6
              },
              {
                x: '3. nap',
                y: 9
              },
              {
                x: '4. nap',
                y: 12
              }
            ]
          }
        ]
      },
      options: ['15 cm', '16 cm', '18 cm', '21 cm'],
      answer: '18 cm',
      keywords: ['vonaldiagram', 'leolvasás', 'folytatás'],
      solution: `Olvassuk le a grafikonról a magasságokat: 3 cm, 6 cm, 9 cm, 12 cm.
A babcsíra naponta **3 cm-t** nő.

Folytassuk a 6. napig:
- 5. nap: 12 + 3 = 15 cm
- 6. nap: 15 + 3 = **18 cm**

*Vigyázz: a 15 cm az 5. napi magasság!*`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Baktériumszaporodás — arány',
      difficulty: 5,
      scenario: 'Egy baktériumtenyészet **18%-kal** nőtt naponta. A kezdő szám **5000**.',
      question: 'Hány baktérium lesz **1 nap múlva**?',
      visual: {
        type: 'formula',
        formula: 'N\' = N · 1,18',
        variables: [
          {
            name: 'N',
            desc: '5000'
          }
        ],
        example: {
          'növekedés': '18%'
        }
      },
      options: ['5600', '5800', '5900', '6100'],
      answer: '5900',
      keywords: ['százalék', 'növekedés'],
      solution: '$5000 \\cdot 1{,}18 = \\mathbf{5900}$.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '2.4',
      title: 'Webshop látogatottsága',
      difficulty: 5,
      scenario: 'Egy új webshopnak az első hónapban átlagosan napi **800** látogatója volt. A második hónapban ez **25%-kal** nőtt, a harmadik hónapban pedig a második hónaphoz képest további **20%-kal** emelkedett.',
      question: 'Hány százalékkal lett nagyobb a harmadik hónap látogatószáma az első hónapénál?',
      visual: {
        type: 'table',
        caption: 'Havi látogatottsági adatok',
        headers: ['Hónap', '1. hónap', '2. hónap', '3. hónap'],
        rows: [
          ['Látogatószám / változás', '800 fő', '+25% (az 1.-höz képest)', '+20% (a 2.-hoz képest)']
        ]
      },
      options: ['45%', '48%', '50%', '55%'],
      answer: '50%',
      keywords: ['egymást követő százalékos változás', 'százalékláb'],
      solution: `Számoljuk ki hónapról hónapra a napi látogatószámot:
- 2. hónap: $800 \\cdot 1{,}25 = 1000$ fő,
- 3. hónap: $1000 \\cdot 1{,}20 = 1200$ fő.

A teljes növekedés az első hónaphoz képest:
$$\\frac{1200 - 800}{800} = \\frac{400}{800} = 0{,}5 = \\mathbf{50\\%}.$$

Szorzótényezőkkel még gyorsabban: $1{,}25 \\cdot 1{,}20 = 1{,}50 \\to +50\\%$.

*A 45% a leggyakoribb tévedés ($25\\% + 20\\%$), mert a második emelés már a megnövelt (1000 fős) alapra vonatkozik.*`
    }
  }
};
