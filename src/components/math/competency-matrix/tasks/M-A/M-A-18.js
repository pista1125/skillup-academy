export default {
  id: 'M-A-18',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '2.4',
      title: 'Kalandregény olvasása',
      difficulty: 4,
      scenario: 'Misi egy **180 oldalas** kalandregényt olvas. Már elolvasott belőle **60 oldalt**, a többit pedig napi **15 oldallal** haladva fejezi be.',
      question: 'Hány nap alatt olvassa el a könyv hátralévő részét?',
      visual: {
        type: 'table',
        caption: 'Misi olvasási naplója',
        headers: ['Könyv hossza', 'Már elolvasva', 'Napi adag'],
        rows: [
          ['180 oldal', '60 oldal', '15 oldal / nap']
        ]
      },
      options: ['6 nap', '8 nap', '10 nap', '12 nap'],
      answer: '8 nap',
      keywords: ['kivonás', 'osztás', 'szöveges feladat'],
      solution: `Először nézzük meg, hány oldal van még hátra:
180 − 60 = **120 oldal**.

Ha naponta 15 oldalt olvas el, akkor ennyi nap kell még:
120 : 15 = **8 nap** (mert 8 · 15 = 120).

*Vigyázz: a 12 nap az egész 180 oldalas könyvre vonatkozna (180 : 15 = 12)!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '2.3',
      title: '10% kedvezmény — 15 000 Ft',
      difficulty: 4,
      scenario: 'Egy termék eredeti ára **15 000 Ft**, most **10% kedvezményt** adnak rá.',
      question: 'Mennyibe kerül a kedvezmény után?',
      visual: {
        type: 'priceTag',
        original: 15000,
        discountPercent: 10,
        currency: 'Ft'
      },
      options: ['13 000 Ft', '13 500 Ft', '14 000 Ft', '14 500 Ft'],
      answer: '13 500 Ft',
      keywords: ['százalékszámítás', 'kedvezmény'],
      solution: `Kedvezmény: $15000 \\cdot \\tfrac{10}{100} = 1500$ Ft.

Fizetendő: $15000 - 1500 = 13500$ Ft.

**A helyes válasz: 13 500 Ft.**`
    },
    8: {
      contentSub: '1.2.3',
      thinkingSub: '2.4',
      title: 'Hangszerek hangterjedelme',
      difficulty: 5,
      scenario: 'A zenében **1 oktáv** ugrás azt jelenti, hogy a hang frekvenciája **megkétszereződik** (2 oktávnál megnégyszereződik, 3 oktávnál nyolcszorosára nő). A táblázat négy hangszer legmélyebb és legmagasabb hangjának frekvenciáját mutatja.',
      question: 'Melyik hangszer hangterjedelme **nagyobb, mint 3 oktáv**?',
      visual: {
        type: 'table',
        caption: 'Hangszerek frekvenciatartománya',
        headers: ['Hangszer', 'Legmélyebb hang', 'Legmagasabb hang'],
        rows: [
          ['Fuvola', '262 Hz', '2 093 Hz'],
          ['Oboa', '233 Hz', '1 568 Hz'],
          ['Klarinét', '147 Hz', '1 568 Hz'],
          ['Trombita', '165 Hz', '988 Hz']
        ]
      },
      options: ['Fuvola', 'Oboa', 'Klarinét', 'Trombita'],
      answer: 'Klarinét',
      keywords: ['arányszámítás', 'hatványozás', 'frekvencia'],
      solution: `3 oktáv terjedelemnél a legmagasabb frekvencia pontosan $2^3 = \\mathbf{8}$-szorosa a legmélyebbnek. Szorozzuk meg minden hangszer alsó frekvenciáját 8-cal:

- **Fuvola:** $262 \\cdot 8 = 2\\,096$ Hz $> 2\\,093$ Hz (hajszállal kevesebb mint 3 oktáv).
- **Oboa:** $233 \\cdot 8 = 1\\,864$ Hz $> 1\\,568$ Hz (kevesebb).
- **Klarinét:** $147 \\cdot 8 = 1\\,176$ Hz $< 1\\,568$ Hz (**több mint 3 oktáv!**).
- **Trombita:** $165 \\cdot 8 = 1\\,320$ Hz $> 988$ Hz (kevesebb).

*A fuvolánál a legnagyobb a két frekvencia különbsége (1 831 Hz), de az oktáv nem különbség, hanem arány (szorzat)!*`
    }
  }
};
