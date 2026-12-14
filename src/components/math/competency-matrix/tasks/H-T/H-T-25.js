export default {
  id: 'H-T-25',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Duplázódó számkártyák',
      difficulty: 4,
      scenario: 'A sorozatban minden szám az előzőnek a **kétszerese**.',
      question: 'Melyik szám kerül a **kérdőjel** helyére?',
      visual: {
        type: 'sequence',
        elements: [3, 6, 12, 24, '?']
      },
      options: ['36', '42', '48', '54'],
      answer: '48',
      keywords: ['számsorozat', 'duplázás', 'következő elem'],
      solution: `Ellenőrizzük a szabályt: 3 · 2 = 6, 6 · 2 = 12, 12 · 2 = 24.

A következő szám: 24 · 2 = **48**.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 2',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['1', '2', '4', '8', '16', '?']
      },
      options: ['31', '32', '33', '35'],
      answer: '32',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **×2**. Következő: **32**.'
    },
    8: {
      contentSub: '2.4.2',
      thinkingSub: '1.4',
      title: 'Hányadik elem a 64?',
      difficulty: 4,
      scenario: 'Egy számtani sorozat első eleme **4**, és minden következő eleme **3-mal** nagyobb az előzőnél. Az $n$-edik elem képlete: $a_n = 3n + 1$.',
      question: 'Hányadik eleme a sorozatnak a **64**?',
      visual: {
        type: 'sequence',
        elements: [4, 7, 10, 13, '…', 64]
      },
      options: ['20.', '21.', '22.', '24.'],
      answer: '21.',
      keywords: ['számtani sorozat', 'elem sorszáma', 'elsőfokú egyenlet'],
      solution: `Keressük azt az $n$ sorszámot, amelyre $a_n = 64$:
$$3n + 1 = 64$$
$$3n = 63$$
$$n = 63 : 3 = \\mathbf{21}$$

Tehát a 64 a sorozat **21.** eleme.

*A 20. válasz gyakori hiba: $64 - 4 = 60$, $60 : 3 = 20$ — ez a lépések száma, de az első elemet is bele kell számolni ($20 + 1 = 21$).*`
    }
  }
};
