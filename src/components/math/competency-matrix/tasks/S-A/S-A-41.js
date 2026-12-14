export default {
  id: 'S-A-41',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.2',
      thinkingSub: '2.4',
      title: 'Nyáron olvasott könyvek',
      difficulty: 4,
      scenario: 'Négy barát felírta, hány könyvjelet szerzett a nyári olvasóversenyen. Egy jel **2 elolvasott könyvet** jelent.',
      question: 'Átlagosan hány **könyvet** olvasott el egy gyerek?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Bori',
            count: 4,
            unit: 'jel',
            color: '#dbeafe'
          },
          {
            label: 'Máté',
            count: 3,
            unit: 'jel',
            color: '#dcfce7'
          },
          {
            label: 'Nóra',
            count: 5,
            unit: 'jel',
            color: '#fef3c7'
          },
          {
            label: 'Peti',
            count: 4,
            unit: 'jel',
            color: '#fce7f3'
          }
        ]
      },
      options: ['4 könyvet', '6 könyvet', '8 könyvet', '16 könyvet'],
      answer: '8 könyvet',
      keywords: ['piktogram', 'átlag', 'adatábrázolás'],
      solution: `1. Számoljuk össze a jeleket:
4 + 3 + 5 + 4 = 16 jel.

2. Mivel 1 jel 2 könyvet ér, összesen:
16 · 2 = 32 könyvet olvastak el.

3. Négy gyerek átlaga:
32 : 4 = **8 könyvet**.

*Vigyázz: a 4 a jelek átlaga, nem a könyvek száma!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Olvasott könyvek — átlag',
      difficulty: 4,
      scenario: 'A piktogramon 4 tanuló nyár alatt olvasott könyveinek száma (1 jel = 1 könyv).',
      question: 'Mennyi az **átlag** könyvszám?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Bori',
            count: 5,
            unit: 'könyv',
            color: '#a855f7'
          },
          {
            label: 'Csaba',
            count: 3,
            unit: 'könyv',
            color: '#2563eb'
          },
          {
            label: 'Dóra',
            count: 7,
            unit: 'könyv',
            color: '#ec4899'
          },
          {
            label: 'Ervin',
            count: 5,
            unit: 'könyv',
            color: '#16a34a'
          }
        ]
      },
      options: ['4', '4,5', '5', '5,5'],
      answer: '5',
      keywords: ['átlag', 'piktogram'],
      solution: `$$\\bar{x} = \\dfrac{5+3+7+5}{4} = \\dfrac{20}{4} = \\mathbf{5}$$

**A helyes válasz: 5.**`
    },
    8: {
      contentSub: '4.1',
      thinkingSub: '2.1',
      title: 'Papírgyűjtés — osztályok aránya',
      difficulty: 3,
      scenario: 'A nyolcadik évfolyam négy osztálya papírgyűjtési versenyen vett részt. Az egyes osztályok által összegyűjtött mennyiségeket az ábra mutatja.',
      question: 'Az évfolyam teljes összmennyiségének hány százalékát gyűjtötte a 8.b osztály?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: '8.a',
            count: 180,
            unit: 'kg',
            color: '#dbeafe'
          },
          {
            label: '8.b',
            count: 240,
            unit: 'kg',
            color: '#fef3c7'
          },
          {
            label: '8.c',
            count: 150,
            unit: 'kg',
            color: '#dcfce7'
          },
          {
            label: '8.d',
            count: 180,
            unit: 'kg',
            color: '#f3e8ff'
          }
        ]
      },
      options: ['24%', '30%', '32%', '40%'],
      answer: '32%',
      keywords: ['adatgyűjtés', 'relatív gyakoriság', 'százalékszámítás'],
      solution: `Az évfolyam által gyűjtött összes papír:

$$180 + 240 + 150 + 180 = 750 \\text{ kg}$$

A 8.b osztály részesedése:

$$\\frac{240}{750} = \\frac{24}{75} = \\frac{8}{25} = 0{,}32 = \\mathbf{32\\%}$$

*A 24% akkor jön ki, ha a 240 kg-ot tévesen 1000 kg-hoz viszonyítjuk.*`
    }
  }
};
