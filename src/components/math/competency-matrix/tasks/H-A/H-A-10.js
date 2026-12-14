export default {
  id: 'H-A-10',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '2.2',
      title: 'Tavirózsák a kerti tóban',
      difficulty: 4,
      scenario: 'A kerti tóban a tavirózsák száma **minden héten megduplázódik**. Az 1. héten 3, a 2. héten 6, a 3. héten 12, a 4. héten 24 tavirózsa nyílt.',
      question: 'Hány tavirózsa lesz a **6. héten**?',
      visual: {
        type: 'sequence',
        elements: [3, 6, 12, 24, '?', '?']
      },
      options: ['48 db', '72 db', '96 db', '108 db'],
      answer: '96 db',
      keywords: ['sorozat', 'duplázás', 'szabálykövetés'],
      solution: `Minden héten 2-vel szorozzuk az előző heti számot:

- 4. hét: 24 db
- 5. hét: 24 · 2 = **48 db**
- 6. hét: 48 · 2 = **96 db**

*Vigyázz: a 48 db az 5. hétre vonatkozik, a kérdés a 6. hétre kérdez rá!*`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '2.2',
      title: 'Baktériumszaporodás',
      difficulty: 5,
      scenario: 'Egy laborban a baktériumok **óránként megduplázódnak**. Kezdetben 3 baktérium van.',
      question: 'Hány baktérium lesz **5 óra** múlva?',
      visual: {
        type: 'sequence',
        elements: ['3', '6', '12', '24', '48', '?']
      },
      options: ['60', '72', '96', '120'],
      answer: '96',
      keywords: ['mértani sorozat', 'szabály'],
      solution: `**Megduplázódás (mértani sorozat):**

- 0 h: 3
- 1 h: 6
- 2 h: 12
- 3 h: 24
- 4 h: 48
- **5 h: $48 \\cdot 2 = \\mathbf{96}$**.`
    },
    8: {
      contentSub: '2.4.1',
      thinkingSub: '2.2',
      title: 'Élesztőtenyészet — növekedési szabály',
      difficulty: 4,
      scenario: 'Egy laboratóriumban óránként feljegyzik egy élesztőtenyészet sejtszámát. A sejtszám minden órában **megkétszereződik**, majd az óra végén **100 sejtet** kivesznek vizsgálatra. Az első négy mérés eredménye látható az ábrán.',
      question: 'Mennyi lesz a következő (5.) mérés eredménye?',
      visual: {
        type: 'sequence',
        elements: [300, 500, 900, 1700, '?']
      },
      options: ['2500', '3300', '3400', '3500'],
      answer: '3300',
      keywords: ['sorozat', 'rekurzív szabály', 'szabálykövetés'],
      solution: `A képzési szabály: minden következő elem $a_{n+1} = 2 \\cdot a_n - 100$.

Ellenőrzés: $2 \\cdot 300 - 100 = 500$, $2 \\cdot 500 - 100 = 900$, $2 \\cdot 900 - 100 = 1700$.

Az 5. elem:
$$a_5 = 2 \\cdot 1700 - 100 = 3400 - 100 = \\mathbf{3300}.$$

*A 3400-nál elfelejtettük levonni a 100 kivett sejtet; a 2500 pedig akkor jön ki, ha az előző növekményt (+800) adjuk hozzá megduplázás helyett.*`
    }
  }
};
