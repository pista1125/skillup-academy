export default {
  id: 'S-A-05',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Gesztenyegyűjtés a parkban',
      difficulty: 4,
      scenario: 'Négy barát gesztenyét gyűjtött a parkban. Az oszlopdiagram mutatja, ki hány darabot talált.',
      question: 'Ha összeöntik a gesztenyéket, és **egyenlően** elosztják egymás között, hány gesztenye jut mindenkinek?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Bence',
            value: 18,
            color: '#2563eb'
          },
          {
            label: 'Dóra',
            value: 26,
            color: '#16a34a'
          },
          {
            label: 'Gergő',
            value: 14,
            color: '#f59e0b'
          },
          {
            label: 'Sára',
            value: 22,
            color: '#ec4899'
          }
        ],
        yLabel: 'darab',
        yMax: 30
      },
      options: ['18 gesztenye', '20 gesztenye', '22 gesztenye', '24 gesztenye'],
      answer: '20 gesztenye',
      keywords: ['átlag', 'oszlopdiagram', 'egyenlő elosztás'],
      solution: `1. Adjuk össze a négy gyerek gesztenyéit:
18 + 26 + 14 + 22 = **80 gesztenye**.

2. Osszuk el egyenlően a 4 gyerek között:
80 : 4 = **20 gesztenye** jut mindenkinek.

*Tipp: párosítsd ügyesen a számokat: (18 + 22) + (26 + 14) = 40 + 40 = 80!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Havi zsebpénz — átlag',
      difficulty: 3,
      scenario: 'Öt barát havi zsebpénzét az oszlopdiagram mutatja.',
      question: 'Mennyi a zsebpénzek **átlaga** forintban?',
      visual: {
        type: 'barChart',
        xLabel: 'Név',
        yLabel: 'Ft',
        yMin: 0,
        yMax: 5000,
        bars: [
          {
            label: 'Anna',
            value: 3000,
            color: '#2563eb'
          },
          {
            label: 'Béla',
            value: 2000,
            color: '#22c55e'
          },
          {
            label: 'Cili',
            value: 4000,
            color: '#f59e0b'
          },
          {
            label: 'Dani',
            value: 2500,
            color: '#ef4444'
          },
          {
            label: 'Eszter',
            value: 3500,
            color: '#a855f7'
          }
        ]
      },
      options: ['2800 Ft', '3000 Ft', '3200 Ft', '3500 Ft'],
      answer: '3000 Ft',
      keywords: ['átlag', 'számtani közép'],
      solution: `**Számtani átlag:**

$$\\bar{x} = \\dfrac{3000+2000+4000+2500+3500}{5} = \\dfrac{15000}{5} = \\mathbf{3000}$$

**A helyes válasz: 3000 Ft.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.4',
      title: 'Havi diákmunka-kereset — célátlag',
      difficulty: 4,
      scenario: 'Bence fél éven át feljegyezte, hány ezer forintot keresett hétvégi kutyasétáltatással. A havi bevételeket az oszlopdiagram mutatja.',
      question: 'Hány ezer forintot kellene keresnie a 7. hónapban (júliusban), hogy a **hét hónap átlaga** pontosan **24 ezer Ft** legyen?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Jan',
            value: 18,
            color: '#2563eb'
          },
          {
            label: 'Feb',
            value: 22,
            color: '#2563eb'
          },
          {
            label: 'Már',
            value: 16,
            color: '#2563eb'
          },
          {
            label: 'Ápr',
            value: 26,
            color: '#2563eb'
          },
          {
            label: 'Máj',
            value: 24,
            color: '#2563eb'
          },
          {
            label: 'Jún',
            value: 30,
            color: '#2563eb'
          }
        ],
        xLabel: 'Hónap',
        yLabel: 'Bevétel (ezer Ft)',
        yMax: 35
      },
      options: ['28 ezer Ft', '30 ezer Ft', '32 ezer Ft', '36 ezer Ft'],
      answer: '32 ezer Ft',
      keywords: ['átlag', 'oszlopdiagram', 'hiányzó adat'],
      solution: `Az első 6 hónap összbevétele:
$$18 + 22 + 16 + 26 + 24 + 30 = 136 \\text{ ezer Ft}$$

Ha 7 hónap átlaga $24$ ezer Ft, akkor a 7 hónap összbevételének ennyinek kell lennie:
$$7 \\cdot 24 = 168 \\text{ ezer Ft}$$

A 7. hónapban szükséges bevétel:
$$168 - 136 = \\mathbf{32} \\text{ ezer Ft}$$

*A 28 ezer Ft abból a hibából jön, ha valaki csak 6 hónapra szoroz, majd a júniusi adattal keveri össze a hiányzó részt.*`
    }
  }
};
