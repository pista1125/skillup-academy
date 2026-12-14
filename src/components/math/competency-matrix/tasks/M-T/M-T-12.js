export default {
  id: 'M-T-12',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.4.1',
      thinkingSub: '1.1',
      title: 'Egyforma gyümölcscsomagok',
      difficulty: 4,
      scenario: 'Noémi **12** almát és **18** körtét szeretne egyforma csomagokba tenni úgy, hogy egyik gyümölcsből se maradjon ki egyetlen darab sem.',
      question: 'Az alábbiak közül **hány** egyforma csomagot tud készíteni?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Alma',
            count: 12,
            unit: 'db',
            color: '#fee2e2'
          },
          {
            label: 'Körte',
            count: 18,
            unit: 'db',
            color: '#fef9c3'
          }
        ]
      },
      options: ['4 csomagot', '5 csomagot', '6 csomagot', '8 csomagot'],
      answer: '6 csomagot',
      keywords: ['közös osztó', 'osztás', 'csomagolás'],
      solution: `Olyan számot keresünk, amellyel a 12 is és a 18 is maradék nélkül osztható:

- 12 : 6 = 2 alma minden csomagba
- 18 : 6 = 3 körte minden csomagba

Tehát **6 csomagot** tud készíteni (a 4, az 5 és a 8 nem osztója mindkét számnak).`
    },
    6: {
      contentSub: '1.4.1',
      thinkingSub: '1.1',
      title: 'Közös osztó',
      difficulty: 2,
      scenario: 'Adott két szám: **18** és **24**.',
      question: 'Melyik szám **közös osztója** mindkét számnak?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: '18 osztói',
            count: '1,2,3,6,9,18',
            color: '#dbeafe'
          },
          {
            label: '24 osztói',
            count: '1,2,3,4,6,8,12,24',
            color: '#fef3c7'
          }
        ]
      },
      options: ['4', '6', '9', '12'],
      answer: '6',
      keywords: ['közös osztó', 'oszthatóság'],
      solution: `**Közös osztó keresése:**

- A $18$ osztói: $1,2,3,6,9,18$.
- A $24$ osztói: $1,2,3,4,6,8,12,24$.
- **Közös:** $1, 2, 3, \\mathbf{6}$.

A megadott válaszok közül a **6** közös osztó.`
    },
    8: {
      contentSub: '1.4.1',
      thinkingSub: '1.1',
      title: 'Kötéldarabok — legnagyobb közös osztó',
      difficulty: 3,
      scenario: 'Egy táborban két kötelet — egy **48 m** és egy **72 m** hosszút — egyforma, a lehető leghosszabb darabokra szeretnének vágni úgy, hogy ne maradjon hulladék.',
      question: 'Milyen hosszú lesz egy-egy kötéldarab?',
      options: ['24 m', '12 m', '16 m', '144 m'],
      answer: '24 m',
      keywords: ['legnagyobb közös osztó', 'lnko', 'oszthatóság'],
      solution: `A két hossz legnagyobb közös osztóját keressük:
- $48 = 2^4 \\cdot 3$,
- $72 = 2^3 \\cdot 3^2$.

A közös prímtényezők legkisebb hatványainak szorzata:
$\\text{lnko}(48; 72) = 2^3 \\cdot 3 = 8 \\cdot 3 = \\mathbf{24}\\text{ m}$.

*A 12 m is közös osztó, de nem a legnagyobb; a 144 m a legkisebb közös többszörös.*`
    }
  }
};
