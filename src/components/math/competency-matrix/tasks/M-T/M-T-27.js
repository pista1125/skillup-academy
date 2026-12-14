export default {
  id: 'M-T-27',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.1.4',
      thinkingSub: '1.4',
      title: 'Zsebpénz és képregény',
      difficulty: 2,
      scenario: 'Máté **1 200 Ft** zsebpénzt kapott. Az ábra mutatja, hogy a pénze **negyedét** egy képregényre költötte.',
      question: 'Hány forintba került a képregény?',
      visual: {
        type: 'figure',
        width: 6,
        height: 5.5,
        shapes: [
          {
            kind: 'sector',
            c: [3, 3],
            r: 2,
            start: 0,
            end: 90,
            fill: '#93c5fd',
            stroke: '#1e40af'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2,
            start: 90,
            end: 180,
            fill: '#f1f5f9',
            stroke: '#64748b'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2,
            start: 180,
            end: 270,
            fill: '#f1f5f9',
            stroke: '#64748b'
          },
          {
            kind: 'sector',
            c: [3, 3],
            r: 2,
            start: 270,
            end: 360,
            fill: '#f1f5f9',
            stroke: '#64748b'
          },
          {
            kind: 'text',
            at: [3, 0.45],
            text: 'Kék rész: képregény (1 negyed)',
            size: 12,
            color: '#1e3a8a'
          }
        ]
      },
      options: ['200 Ft', '300 Ft', '400 Ft', '600 Ft'],
      answer: '300 Ft',
      keywords: ['negyed', 'osztás', 'pénz'],
      solution: `Egy mennyiség negyedét úgy kapjuk meg, hogy elosztjuk 4-gyel:

1 200 : 4 = **300 Ft**.`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '1.2',
      title: 'Kördiagram — zsebpénz felhasználása',
      difficulty: 2,
      scenario: 'Márk havi **zsebpénze 6000 Ft**, ezt az alábbi kördiagram szerint költötte el.',
      question: 'Mennyit költött **könyvre**, ha a könyvek részaránya **25%**?',
      visual: {
        type: 'pieChart',
        caption: 'Zsebpénz elosztása',
        slices: [
          {
            label: 'Édesség',
            value: 40
          },
          {
            label: 'Könyv',
            value: 25
          },
          {
            label: 'Mozi',
            value: 20
          },
          {
            label: 'Megtakarítás',
            value: 15
          }
        ]
      },
      options: ['1200 Ft', '1500 Ft', '1800 Ft', '2000 Ft'],
      answer: '1500 Ft',
      keywords: ['kördiagram', 'százalék', 'zsebpénz'],
      solution: '$6000 \\cdot \\tfrac{25}{100} = 1500$ Ft. **Válasz: 1500 Ft.**'
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '1.4',
      title: 'Kördiagram — osztálypénz felhasználása',
      difficulty: 2,
      scenario: 'A 8. b osztály **60 000 Ft**-ot költött a tanév végi kirándulásra. A kördiagram a kiadások százalékos megoszlását mutatja.',
      question: 'Hány forintot költött az osztály **belépőkre**?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Szállás',
            value: 45,
            color: '#2563eb'
          },
          {
            label: 'Belépők',
            value: 35,
            color: '#16a34a'
          },
          {
            label: 'Utazás',
            value: 12,
            color: '#f59e0b'
          },
          {
            label: 'Egyéb',
            value: 8,
            color: '#64748b'
          }
        ]
      },
      options: ['18 000 Ft', '21 000 Ft', '24 000 Ft', '27 000 Ft'],
      answer: '21 000 Ft',
      keywords: ['kördiagram', 'százalékérték', 'adatleolvasás'],
      solution: `A kördiagramról leolvasható, hogy a belépők az összkiadás **35%**-át teszik ki.

Százalékérték számítása:
$$60\\,000 \\cdot 0{,}35 = 600 \\cdot 35 = \\mathbf{21\\,000\\text{ Ft}}$$

*A 27 000 Ft a szállás (45%) költsége lenne.*`
    }
  }
};
