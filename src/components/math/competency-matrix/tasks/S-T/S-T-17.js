export default {
  id: 'S-T-17',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.2',
      thinkingSub: '1.6',
      title: 'Fák a városi parkban',
      difficulty: 3,
      scenario: 'A kertészek megszámolták a városi park fáit. A piktogramon **1 fa jel = 50 fát** jelent.',
      question: 'Hány **fenyőfa** áll a parkban?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Tölgy',
            count: '🌳🌳🌳🌳',
            unit: '4 jel',
            color: '#dcfce7'
          },
          {
            label: 'Bükk',
            count: '🌳🌳🌳',
            unit: '3 jel',
            color: '#d1fae5'
          },
          {
            label: 'Fenyő',
            count: '🌲🌲🌲🌲🌲',
            unit: '5 jel',
            color: '#bbf7d0'
          },
          {
            label: 'Nyír',
            count: '🌿🌿',
            unit: '2 jel',
            color: '#ecfccb'
          }
        ]
      },
      options: ['5 fenyőfa', '150 fenyőfa', '200 fenyőfa', '250 fenyőfa'],
      answer: '250 fenyőfa',
      keywords: ['piktogram', 'szorzás', 'adatábrázolás'],
      solution: `A fenyőnél **5 jel** szerepel, és 1 jel 50 fát jelent:
5 · 50 = **250 fenyőfa** áll a parkban.`
    },
    6: {
      contentSub: '4.2',
      thinkingSub: '1.6',
      title: 'Kedvenc állat — piktogram',
      difficulty: 1,
      scenario: 'Az alsósok körében felmérték, melyik háziállatot szeretik jobban. A piktogramon 1 jel = 1 tanuló.',
      question: 'Hányan választották a **macskát**?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Kutya',
            count: 10,
            unit: 'fő',
            color: '#a16207'
          },
          {
            label: 'Macska',
            count: 7,
            unit: 'fő',
            color: '#6b7280'
          },
          {
            label: 'Nyúl',
            count: 4,
            unit: 'fő',
            color: '#f9a8d4'
          },
          {
            label: 'Papagáj',
            count: 3,
            unit: 'fő',
            color: '#10b981'
          }
        ]
      },
      options: ['3', '4', '7', '10'],
      answer: '7',
      keywords: ['piktogram', 'adatleolvasás'],
      solution: `**A Macska sorában 7 jel van** → **7 fő**.

**A helyes válasz: 7.**`
    },
    8: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Futóverseny időeredményei — hisztogram',
      difficulty: 2,
      scenario: 'Egy iskolai 2000 méteres futóverseny résztvevőinek időeredményeit (perc) hisztogram mutatja.',
      question: 'Hány versenyző ért célba **9 perc alatt**?',
      visual: {
        type: 'histogram',
        bins: [
          {
            range: '7–8',
            count: 4,
            color: '#2563eb'
          },
          {
            range: '8–9',
            count: 11,
            color: '#2563eb'
          },
          {
            range: '9–10',
            count: 15,
            color: '#2563eb'
          },
          {
            range: '10–11',
            count: 8,
            color: '#2563eb'
          },
          {
            range: '11–12',
            count: 2,
            color: '#2563eb'
          }
        ],
        xLabel: 'Időeredmény (perc)',
        yLabel: 'Versenyzők száma (fő)'
      },
      options: ['4 fő', '11 fő', '15 fő', '30 fő'],
      answer: '15 fő',
      keywords: ['hisztogram', 'intervallum', 'adatleolvasás'],
      solution: `A 9 perc alatti eredmények a **7–8** és a **8–9** perces intervallumokba tartoznak:

$$4 + 11 = \\mathbf{15}\\text{ fő}.$$

*A 11 fő csak a 8–9 perces oszlopot veszi figyelembe, a 30 fő pedig a 9–10 perces oszlopot is hozzáadja.*`
    }
  }
};
