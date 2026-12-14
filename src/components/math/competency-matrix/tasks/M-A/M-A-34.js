export default {
  id: 'M-A-34',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '2.3',
      title: 'Pogácsák a pikniken',
      difficulty: 2,
      scenario: 'A kirándulásra **48 pogácsát** sütöttek. Eredetileg **6 gyerekre** számoltak, de még **2 barátjuk** is csatlakozott hozzájuk. Mindenki egyformán kap.',
      question: 'Hány pogácsa jut így egy gyereknek?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Eredetileg',
            formula: '48 pogácsa, 6 gyerek',
            result: '8 db / fő'
          },
          {
            label: 'Végül',
            formula: '48 pogácsa, 6 + 2 gyerek',
            result: '? db / fő'
          }
        ]
      },
      options: ['4 pogácsa', '6 pogácsa', '8 pogácsa', '10 pogácsa'],
      answer: '6 pogácsa',
      keywords: ['osztás', 'összeadás', 'egyenlő elosztás'],
      solution: `Először számoljuk össze, hányan lettek a pikniken:

- gyerekek száma: 6 + 2 = **8 gyerek**
- egy gyereknek jut: 48 : 8 = **6 pogácsa**

*Vigyázz: ha többen osztoznak ugyanannyi pogácsán, mindenkinek kevesebb jut!*`
    },
    6: {
      contentSub: '1.2.4',
      thinkingSub: '2.3',
      title: 'Piknik — szendvicsek elosztása',
      difficulty: 4,
      scenario: 'A piknik előtt **48 szendvicset** csomagolnak, ez **8 főre**, de még **4 vendég** érkezik.',
      question: 'Mennyivel kevesebb szendvics jut **1 főre**, ha most már **12 fő** között osztják el?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '8 főre',
            formula: '48 / 8',
            result: '6 db/fő'
          },
          {
            label: '12 főre',
            formula: '48 / 12',
            result: '4 db/fő'
          }
        ]
      },
      options: ['1 db', '2 db', '3 db', '4 db'],
      answer: '2 db',
      keywords: ['osztás', 'különbség', 'piknik'],
      solution: '8 főre: 6 db/fő, 12 főre: 4 db/fő. Különbség: $6 - 4 = \\mathbf{2}$ db/fő kevesebb.'
    },
    8: {
      contentSub: '1.2.3',
      thinkingSub: '2.3',
      title: 'Szörp hígítási aránya — melyik az édesebb?',
      difficulty: 3,
      scenario: 'Egy málnaszörp ajánlott hígítási aránya **1 : 6**, vagyis 1 rész szörphöz 6 rész vizet kell önteni. Négy különböző kancsóban az ábrán látható arányban (szörp : víz) keverték be az italt.',
      question: 'Melyik kancsóban lesz az ital ÉDESEBB (töményebb), mint az 1 : 6 ajánlott arányú szörp?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A kancsó',
            formula: '2 : 13'
          },
          {
            label: 'B kancsó',
            formula: '3 : 18'
          },
          {
            label: 'C kancsó',
            formula: '4 : 21'
          },
          {
            label: 'D kancsó',
            formula: '5 : 32'
          }
        ]
      },
      options: ['2 : 13', '3 : 18', '4 : 21', '5 : 32'],
      answer: '4 : 21',
      keywords: ['arány', '1-hez viszonyítás', 'összehasonlítás'],
      solution: `Váltsuk át mindegyik arányt **1 rész szörphöz** viszonyítva (minél kevesebb víz jut 1 rész szörpre, annál édesebb az ital):

- $2 : 13 = 1 : 6{,}5$ → több víz, kevésbé édes.
- $3 : 18 = 1 : 6$ → pontosan ugyanolyan édes.
- **$4 : 21 = 1 : 5{,}25$** → kevesebb víz, tehát **édesebb**!
- $5 : 32 = 1 : 6{,}4$ → több víz, kevésbé édes.

*Vigyázat: a nagyobb második szám (több víz) hígabb, nem édesebb italt jelent.*`
    }
  }
};
