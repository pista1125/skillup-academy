export default {
  id: 'S-A-15',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '2.4',
      title: 'Tejeladás a kisboltban',
      difficulty: 4,
      scenario: 'A vonaldiagram mutatja, hány liter tejet adtak el a sarki kisboltban hétfőtől péntekig.',
      question: 'Hány liter tejet adtak el a hét **első három napján** (hétfőn, kedden és szerdán) összesen?',
      visual: {
        type: 'lineChart',
        series: [
          {
            name: 'Eladott tej',
            color: '#2563eb',
            points: [
              {
                x: 'H',
                y: 25
              },
              {
                x: 'K',
                y: 35
              },
              {
                x: 'Sz',
                y: 30
              },
              {
                x: 'Cs',
                y: 45
              },
              {
                x: 'P',
                y: 40
              }
            ]
          }
        ],
        xLabel: 'Nap',
        yLabel: 'liter',
        yMin: 0,
        yMax: 50
      },
      options: ['85 liter', '90 liter', '95 liter', '100 liter'],
      answer: '90 liter',
      keywords: ['vonaldiagram', 'adatgyűjtés', 'összeadás'],
      solution: `Olvassuk le az első három nap értékeit a grafikonról:

- Hétfő (H): **25 liter**
- Kedd (K): **35 liter**
- Szerda (Sz): **30 liter**

Összesen: 25 + 35 + 30 = **90 liter**.

*Tipp: 25 + 35 = 60, és 60 + 30 = 90.*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Medián — páros elemszám',
      difficulty: 4,
      scenario: 'Egy csoport 6 tagjának életkora: $11, 12, 13, 14, 14, 16$ év.',
      question: 'Mennyi a **medián**?',
      options: ['13', '13,5', '14', '14,5'],
      answer: '13,5',
      keywords: ['medián', 'páros elemszám'],
      solution: `**Páros elemszám:** a két középső (3. és 4.) érték átlaga.

$$\\text{medián} = \\dfrac{13 + 14}{2} = \\mathbf{13{,}5}$$

**A helyes válasz: 13,5.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Távolugrás — medián új ugrás után',
      difficulty: 4,
      scenario: 'Kristóf nyolc távolugró kísérletének eredménye (méterben): **4,60; 4,85; 4,70; 5,10; 4,90; 4,75; 5,05; 4,80**. Egy kilencedik kísérleten **5,20 métert** ugrott.',
      question: 'Mennyivel nőtt a kísérletek **mediánja** a kilencedik ugrás hatására?',
      visual: null,
      options: ['0,025 m-rel', '0,05 m-rel', '0,10 m-rel', 'Nem változott'],
      answer: '0,025 m-rel',
      keywords: ['medián', 'adatbővítés', 'tizedes törtek'],
      solution: `Rendezzük sorba az első 8 ugrást:
$$4{,}60;\\ 4{,}70;\\ 4{,}75;\\ \\mathbf{4{,}80};\\ \\mathbf{4{,}85};\\ 4{,}90;\\ 5{,}05;\\ 5{,}10$$

- **8 ugrás mediánja:** $\\frac{4{,}80 + 4{,}85}{2} = 4{,}825$ m.
- Az új **5,20 m** a sor végére kerül (9 adat lesz), így a középső az 5. elem: **4,85 m**.

A növekedés:
$$4{,}85 - 4{,}825 = \\mathbf{0{,}025} \\text{ m}$$

*A 0,05 m a 4. és az 5. elem különbsége — de az eredeti medián pontosan a kettő félútján volt.*`
    }
  }
};
