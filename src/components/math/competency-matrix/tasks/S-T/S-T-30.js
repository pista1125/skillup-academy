export default {
  id: 'S-T-30',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Könyvek a nyári szünetben',
      difficulty: 2,
      scenario: 'A 4.a osztályosok feljegyezték, hány könyvet olvastak el a nyári szünetben. A pontdiagramon **egy kék pont egy gyereket** jelent.',
      question: 'Hány gyerek olvasott el pontosan **3 könyvet**?',
      visual: {
        type: 'dotPlot',
        dots: [
          {
            x: 1,
            count: 2
          },
          {
            x: 2,
            count: 5
          },
          {
            x: 3,
            count: 6
          },
          {
            x: 4,
            count: 3
          },
          {
            x: 5,
            count: 2
          }
        ],
        xMin: 1,
        xMax: 5,
        label: 'Elolvasott könyvek száma'
      },
      options: ['3 gyerek', '5 gyerek', '6 gyerek', '18 gyerek'],
      answer: '6 gyerek',
      keywords: ['pontdiagram', 'adatleolvasás', 'gyakoriság'],
      solution: `Számoljuk meg a kék pontokat a **3**-as szám fölött: **6 pont** van ott.

Mivel 1 pont 1 gyereket jelent, **6 gyerek** olvasott el pontosan 3 könyvet.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Mit reggelizel? — kördiagram',
      difficulty: 2,
      scenario: 'A 100 megkérdezett diák közül milyen arányban választottak reggelit.',
      question: 'Hányan ettek **müzlit**?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Kenyér (50%)',
            value: 50,
            color: '#a16207'
          },
          {
            label: 'Müzli (25%)',
            value: 25,
            color: '#f59e0b'
          },
          {
            label: 'Tojás (15%)',
            value: 15,
            color: '#fde68a'
          },
          {
            label: 'Semmit (10%)',
            value: 10,
            color: '#e2e8f0'
          }
        ]
      },
      options: ['10', '15', '25', '50'],
      answer: '25',
      keywords: ['kördiagram', 'százalék'],
      solution: `**Ha 100 fő volt összesen, akkor 25% = 25 fő.**

**A helyes válasz: 25.**`
    },
    8: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Iskolába járás — kördiagram',
      difficulty: 2,
      scenario: 'Egy iskola **200** felső tagozatos diákját kérdezték meg arról, hogyan járnak leggyakrabban iskolába. A megoszlást a kördiagram mutatja.',
      question: 'Hány diák jár **kerékpárral** iskolába?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Busz',
            value: 35,
            color: '#2563eb'
          },
          {
            label: 'Kerékpár',
            value: 25,
            color: '#16a34a'
          },
          {
            label: 'Gyalog',
            value: 25,
            color: '#f59e0b'
          },
          {
            label: 'Autó',
            value: 15,
            color: '#ef4444'
          }
        ]
      },
      options: ['25 fő', '40 fő', '50 fő', '70 fő'],
      answer: '50 fő',
      keywords: ['kördiagram', 'százalékérték', 'adatleolvasás'],
      solution: `A kördiagramról leolvasható, hogy a kerékpárral járók aránya **25%**.

A $200$ fő $25\\%$-a:
$$200 \\cdot 0{,}25 = \\mathbf{50}\\text{ fő}$$

*A 25 fő a százalékszámot veszi létszámnak, a 70 fő a busszal járók száma ($35\\%$-a a 200-nak).*`
    }
  }
};
