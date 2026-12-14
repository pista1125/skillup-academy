export default {
  id: 'S-A-10',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '2.1',
      title: 'Könyvkölcsönzés két osztályban',
      difficulty: 2,
      scenario: 'A diagram azt mutatja, hány könyvet kölcsönzött ki a 4.a és a 4.b osztály az iskolai könyvtárból három hónap alatt.',
      question: 'Mennyivel **több** könyvet kölcsönzött a 4.b osztály a három hónap alatt együttvéve, mint a 4.a?',
      visual: {
        type: 'groupedBar',
        categories: ['Szeptember', 'Október', 'November'],
        series: [
          {
            name: '4.a osztály',
            values: [14, 18, 12],
            color: '#2563eb'
          },
          {
            name: '4.b osztály',
            values: [16, 15, 21],
            color: '#f59e0b'
          }
        ],
        yMax: 25,
        yLabel: 'könyv (db)'
      },
      options: ['6 könyvvel', '8 könyvvel', '9 könyvvel', '12 könyvvel'],
      answer: '8 könyvvel',
      keywords: ['oszlopdiagram', 'összehasonlítás', 'összeg'],
      solution: `1. A 4.a osztály összes könyve:
14 + 18 + 12 = **44 könyv**.

2. A 4.b osztály összes könyve:
16 + 15 + 21 = **52 könyv**.

3. A különbség: 52 − 44 = **8 könyvvel** kölcsönzött többet a 4.b.`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Születésnapi torta — módusz és terjedelem',
      difficulty: 4,
      scenario: 'Egy születésnapi zsúron 10 gyereket kérdeztek meg, hány szelet tortát ettek. A válaszokat a pontdiagram mutatja.',
      question: 'Mennyi a **módusz** és a **terjedelem**?',
      visual: {
        type: 'dotPlot',
        xLabel: 'Szeletek száma',
        xMin: 0,
        xMax: 5,
        dots: [
          {
            x: 0,
            count: 1
          },
          {
            x: 1,
            count: 2
          },
          {
            x: 2,
            count: 4
          },
          {
            x: 3,
            count: 2
          },
          {
            x: 5,
            count: 1
          }
        ]
      },
      options: [
        'módusz = 2, terjedelem = 5',
        'módusz = 2, terjedelem = 4',
        'módusz = 3, terjedelem = 5',
        'módusz = 4, terjedelem = 5'
      ],
      answer: 'módusz = 2, terjedelem = 5',
      keywords: ['módusz', 'terjedelem', 'pontdiagram'],
      solution: `**Módusz (leggyakoribb érték):**

A **2** szelethez **4** pont tartozik, ez a legtöbb → módusz = **2**.

**Terjedelem:**

$$R = x_{\\max} - x_{\\min} = 5 - 0 = \\mathbf{5}$$

**A helyes válasz: módusz = 2, terjedelem = 5.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Könyvolvasási kihívás — módusz és medián',
      difficulty: 4,
      scenario: 'Egy nyári olvasási kihíváson 15 tanuló vett részt. A pontdiagram azt mutatja, hány könyvet olvastak el fejenként.',
      question: 'Mennyivel nagyobb a **módusz**, mint a **medián**?',
      visual: {
        type: 'dotPlot',
        dots: [
          {
            x: 1,
            count: 2
          },
          {
            x: 2,
            count: 2
          },
          {
            x: 3,
            count: 3
          },
          {
            x: 4,
            count: 2
          },
          {
            x: 5,
            count: 1
          },
          {
            x: 6,
            count: 4
          },
          {
            x: 7,
            count: 1
          }
        ],
        xMin: 1,
        xMax: 7,
        label: 'Elolvasott könyvek száma (db)'
      },
      options: ['1', '2', '3', '4'],
      answer: '2',
      keywords: ['módusz', 'medián', 'pontdiagram'],
      solution: `- **Módusz** (a leggyakrabban előforduló érték): a 6-os oszlop a legmagasabb (4 pont), tehát a módusz **$6$**.
- **Medián** (15 adatnál a középső, azaz a $\\frac{15 + 1}{2} = 8.$ adat sorrendben):
  - 1 könyv: 1–2. adat
  - 2 könyv: 3–4. adat
  - 3 könyv: 5–7. adat
  - 4 könyv: **8**–9. adat → a medián **$4$**.

A különbség: $6 - 4 = \\mathbf{2}$.

*A 3 akkor jön ki, ha a mediánt a skála közepének (3-nak vagy 4-nek) tippeljük összeszámlálás nélkül.*`
    }
  }
};
