export default {
  id: 'A-A-10',
  contentArea: 'A',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Csempézés félúton',
      difficulty: 4,
      scenario: 'A fürdőszoba falát egyforma, négyzet alakú csempékkel burkolják. A falra **6** csempe fér egy sorban, és **4** sor kell. A színes rész már kész.',
      question: 'Hány csempe **hiányzik** még?',
      visual: {
        type: 'figure',
        width: 6,
        height: 4,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [6, 0],
              [6, 2],
              [2, 2],
              [2, 3],
              [0, 3]
            ],
            fill: '#93c5fd',
            stroke: '#1e40af'
          },
          {
            kind: 'polygon',
            points: [
              [0, 0],
              [6, 0],
              [6, 4],
              [0, 4]
            ],
            fill: 'none',
            stroke: '#334155'
          }
        ]
      },
      options: ['8', '10', '12', '14'],
      answer: '10',
      keywords: ['lefedés', 'terület', 'csempe'],
      solution: `Az egész fal: 6 · 4 = **24 csempe**.

Kész: az alsó két sor 6 · 2 = 12, a harmadik sorban még 2, vagyis 12 + 2 = **14 csempe**.

Hiányzik: 24 − 14 = **10 csempe**.`
    },
    6: {
      contentSub: '3.1.3',
      thinkingSub: '2.3',
      title: 'Csempézés a konyhában',
      difficulty: 4,
      scenario: 'Egy **3 m × 2 m** méretű konyhafalat **20 cm × 20 cm**-es négyzet alakú csempékkel csempézünk.',
      question: 'Hány csempe kell a fal teljes lefedéséhez?',
      visual: {
        type: 'rectangle',
        widthM: 3,
        heightM: 2,
        label: 'fal',
        fill: '#b0d8ff',
        unit: 'm'
      },
      options: ['60', '120', '150', '300'],
      answer: '150',
      keywords: ['terület', 'átváltás', 'csempézés'],
      solution: `**Lépések:**

1. Fal területe: $3 \\cdot 2 = 6$ m² $= 60000$ cm².
2. Egy csempe: $20 \\cdot 20 = 400$ cm².
3. Szükséges csempe: $60000 \\div 400 = \\mathbf{150}$ darab.`
    },
    8: {
      contentSub: '3.1.3',
      thinkingSub: '2.4',
      title: 'Csempe a fürdőszobába',
      difficulty: 6,
      scenario: 'A fürdőszoba egyik falának **2,4 m × 1,8 m**-es részét csempézik **30 cm × 20 cm**-es csempékkel. A törések és vágások miatt **10%**-kal több csempét vesznek a szükségesnél. A csempét **15 darabos** dobozokban árulják.',
      question: 'Hány dobozzal kell venni?',
      visual: {
        type: 'rectangle',
        widthM: 2.4,
        heightM: 1.8,
        label: 'csempézendő falrész',
        fill: '#e0f2fe'
      },
      options: ['5 doboz', '6 doboz', '7 doboz', '8 doboz'],
      answer: '6 doboz',
      keywords: ['lefedés', 'százalék', 'felfelé kerekítés'],
      solution: `**Csempék száma:** $240 : 30 = 8$ oszlop, $180 : 20 = 9$ sor → $8 \\cdot 9 = 72$ csempe.
(Ellenőrzés területtel: $43\\,200 : 600 = 72$.)

**+10%:** $72 \\cdot 1{,}1 = 79{,}2$ → **80** csempe.

**Dobozok:** $80 : 15 = 5{,}33$ → **6 doboz**.

*5 doboz (75 csempe) a ráhagyás nélkül még elég lenne, de 10%-kal már nem.*`
    }
  }
};
