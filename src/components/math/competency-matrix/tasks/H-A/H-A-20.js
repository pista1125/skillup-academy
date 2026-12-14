export default {
  id: 'H-A-20',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '2.4',
      title: 'Olvasási verseny pontjai',
      difficulty: 6,
      scenario: 'Anna és Bálint olvasási pontokat gyűjt. A grafikon az első 4 hét eredményét mutatja: Anna minden héten **10 pontot**, Bálint minden héten **5 pontot** szerez.',
      question: 'Ha ugyanígy folytatják, melyik héten lesz Annának **10 ponttal többje**, mint Bálintnak?',
      visual: {
        type: 'lineChart',
        xLabel: 'Hét',
        yLabel: 'Összes pont',
        yMin: 0,
        yMax: 50,
        series: [
          {
            name: 'Anna',
            color: '#2563eb',
            points: [
              {
                x: '1. hét',
                y: 10
              },
              {
                x: '2. hét',
                y: 20
              },
              {
                x: '3. hét',
                y: 30
              },
              {
                x: '4. hét',
                y: 40
              }
            ]
          },
          {
            name: 'Bálint',
            color: '#16a34a',
            points: [
              {
                x: '1. hét',
                y: 25
              },
              {
                x: '2. hét',
                y: 30
              },
              {
                x: '3. hét',
                y: 35
              },
              {
                x: '4. hét',
                y: 40
              }
            ]
          }
        ]
      },
      options: ['5. héten', '6. héten', '7. héten', '8. héten'],
      answer: '6. héten',
      keywords: ['vonaldiagram', 'összehasonlítás', 'folytatás'],
      solution: `A 4. héten mindkettőjüknek **40 pontja** van, vagyis ekkor egyenlőek.

Folytassuk hétről hétre:
- **5. hét:** Anna 40 + 10 = 50 pont, Bálint 40 + 5 = 45 pont → különbség 5 pont.
- **6. hét:** Anna 50 + 10 = 60 pont, Bálint 45 + 5 = 50 pont → különbség **10 pont**.

Tehát a **6. héten** lesz Annának 10 ponttal többje.`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Szavazás — eredmény',
      difficulty: 4,
      scenario: 'Egy szavazáson **45 szavazat** érkezett, ez a választók **25%-a**.',
      question: 'Hány választó volt **összesen**?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Szavazott',
            value: 25,
            color: '#22c55e'
          },
          {
            label: 'Nem szavazott',
            value: 75,
            color: '#9ca3af'
          }
        ]
      },
      options: ['120', '150', '160', '180'],
      answer: '180',
      keywords: ['százalékalap', 'szavazás'],
      solution: '$25\\% = 45$ → $1\\% = 1{,}8$. $100\\% = \\mathbf{180}$.'
    },
    8: {
      contentSub: '2.2.1',
      thinkingSub: '2.4',
      title: 'Nyereség arányos szétosztása',
      difficulty: 6,
      scenario: 'Három barát — Bence, Csaba és Dóra — egy kis grafikai projektbe **2 : 3 : 5** arányban fektetett munkát, ezért a nyereséget is ebben az arányban osztják el. Az elszámoláskor kiderült, hogy **Dóra 180 000 Ft-tal többet kapott, mint Bence**.',
      question: 'Mennyi volt a teljes szétosztott nyereség?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Bence (2 rész)',
            value: 2,
            color: '#2563eb'
          },
          {
            label: 'Csaba (3 rész)',
            value: 3,
            color: '#f59e0b'
          },
          {
            label: 'Dóra (5 rész)',
            value: 5,
            color: '#16a34a'
          }
        ]
      },
      options: ['360 000 Ft', '540 000 Ft', '600 000 Ft', '900 000 Ft'],
      answer: '600 000 Ft',
      keywords: ['arányos osztás', 'arányszámítás', 'különbség'],
      solution: `Dóra 5 részt, Bence 2 részt kapott, a különbségük $5 - 2 = 3$ rész.

Ez a 3 rész felel meg $180\\,000$ Ft-nak, így 1 rész értéke:
$$180\\,000 : 3 = 60\\,000\\text{ Ft}.$$

Az összes nyereség $2 + 3 + 5 = 10$ rész:
$$10 \\cdot 60\\,000 = \\mathbf{600\\,000}\\text{ Ft}.$$

*A 360 000 Ft akkor jön ki, ha a 180 000 Ft-ot Dóra teljes részének (5 rész = 50%) hisszük, nem a különbségnek.*`
    }
  }
};
