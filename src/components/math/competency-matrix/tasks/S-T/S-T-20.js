export default {
  id: 'S-T-20',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Kilátók magassága',
      difficulty: 3,
      scenario: 'Az oszlopdiagram négy magyarországi kilátó magasságát mutatja méterben.',
      question: 'Mennyivel magasabb a **legmagasabb** kilátó a **legalacsonyabbnál**?',
      visual: {
        type: 'barChart',
        yLabel: 'Magasság (m)',
        yMax: 35,
        bars: [
          {
            label: 'Sas-kő',
            value: 18,
            color: '#64748b'
          },
          {
            label: 'Kék-hegy',
            value: 32,
            color: '#2563eb'
          },
          {
            label: 'Tölgyes',
            value: 24,
            color: '#16a34a'
          },
          {
            label: 'Nap-tető',
            value: 14,
            color: '#f59e0b'
          }
        ]
      },
      options: ['14 m-rel', '18 m-rel', '20 m-rel', '22 m-rel'],
      answer: '18 m-rel',
      keywords: ['terjedelem', 'oszlopdiagram', 'különbség'],
      solution: `Megkeressük a legmagasabb és a legalacsonyabb kilátót:
- Legmagasabb (Kék-hegy): **32 m**
- Legalacsonyabb (Nap-tető): **14 m**

A különbség (terjedelem): 32 − 14 = **18 m-rel** magasabb.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Felhőkarcolók magassága',
      difficulty: 2,
      scenario: 'Egy városban öt felhőkarcoló magasságát méterben mérték le.',
      question: 'Melyik a **legmagasabb** épület?',
      visual: {
        type: 'barChart',
        xLabel: 'Épület',
        yLabel: 'Magasság (m)',
        yMin: 0,
        yMax: 250,
        bars: [
          {
            label: 'Alfa',
            value: 120,
            color: '#2563eb'
          },
          {
            label: 'Béta',
            value: 180,
            color: '#22c55e'
          },
          {
            label: 'Gamma',
            value: 95,
            color: '#f59e0b'
          },
          {
            label: 'Delta',
            value: 210,
            color: '#ef4444'
          },
          {
            label: 'Epszilon',
            value: 155,
            color: '#a855f7'
          }
        ]
      },
      options: ['Alfa', 'Béta', 'Delta', 'Epszilon'],
      answer: 'Delta',
      keywords: ['oszlopdiagram', 'maximum', 'leolvasás'],
      solution: `**A legmagasabb oszlop a Delta (210 m).**

Összehasonlítás: $120 < 95$-nél nagyobb, de $180, 155, 210$ közül **210 a legnagyobb**.

**A helyes válasz: Delta.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Páros elemszámú adatsor mediánja',
      difficulty: 3,
      scenario: 'Egy meteorológiai naplóban nyolc tavaszi nap napi csúcshőmérsékletét (°C) rögzítették az alábbi táblázatban.',
      question: 'Mennyi a nyolc napi csúcshőmérséklet mediánja?',
      visual: {
        type: 'table',
        caption: 'Napi csúcshőmérsékletek (°C)',
        headers: ['1. nap', '2. nap', '3. nap', '4. nap', '5. nap', '6. nap', '7. nap', '8. nap'],
        rows: [
          ['14', '19', '12', '21', '16', '15', '22', '18']
        ]
      },
      options: ['16 °C', '17 °C', '17,5 °C', '18 °C'],
      answer: '17 °C',
      keywords: ['medián', 'páros elemszám', 'sorba rendezés'],
      solution: `Rendezzük az adatokat növekvő sorrendbe:

$$12,\\ 14,\\ 15,\\ \\mathbf{16},\\ \\mathbf{18},\\ 19,\\ 21,\\ 22.$$

Mivel az adatok száma páros ($8$), a medián a két középső (4. és 5.) elem számtani átlaga:

$$\\frac{16 + 18}{2} = \\mathbf{17}\\text{ °C}.$$

*Ha sorba rendezés nélkül vennénk a középső két számot ($21$ és $16$), hibásan $18{,}5$-öt kapnánk.*`
    }
  }
};
