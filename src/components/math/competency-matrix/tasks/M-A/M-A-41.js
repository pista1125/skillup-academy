export default {
  id: 'M-A-41',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.4.1',
      thinkingSub: '2.3',
      title: 'Egyforma gyümölcscsomagok',
      difficulty: 5,
      scenario: 'Zsuzsi néni **12 almát** és **18 körtét** szeretne egyforma csomagokba tenni úgy, hogy egyetlen gyümölcs se maradjon ki, és minden csomagban ugyanannyi alma és ugyanannyi körte legyen.',
      question: 'Legfeljebb hány egyforma csomagot tud készíteni?',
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
      options: ['3 csomagot', '4 csomagot', '6 csomagot', '9 csomagot'],
      answer: '6 csomagot',
      keywords: ['közös osztó', 'osztás', 'csomagolás'],
      solution: `Keressük meg azt a legnagyobb számot, amellyel a 12 is és a 18 is maradék nélkül osztható:

- a 12 osztói: 1, 2, 3, 4, **6**, 12
- a 18 osztói: 1, 2, 3, **6**, 9, 18

A legnagyobb közös osztó a **6**, tehát **6 csomagot** tud készíteni (mindegyikbe 2 alma és 3 körte kerül).

*Vigyázz: 4 csomag nem jó, mert a 18 körte nem osztható 4 felé maradék nélkül!*`
    },
    6: {
      contentSub: '1.4.1',
      thinkingSub: '2.3',
      title: 'Legnagyobb közös osztó — 24 és 36',
      difficulty: 5,
      scenario: '24 alma és 36 körte van. Egyforma zsákokba osztjuk úgy, hogy minden zsákba egyforma mennyiség jut, **csak egyfajta gyümölcs** egy zsákba.',
      question: 'Mekkora lehet **legnagyobb** zsákméret?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Alma',
            count: 24,
            unit: 'db',
            color: '#fca5a5'
          },
          {
            label: 'Körte',
            count: 36,
            unit: 'db',
            color: '#a7f3d0'
          }
        ]
      },
      options: ['6', '12', '24', '36'],
      answer: '12',
      keywords: ['legnagyobb közös osztó'],
      solution: 'lnko(24, 36) = **12**.'
    },
    8: {
      contentSub: '1.4.1',
      thinkingSub: '2.3',
      title: 'Egyforma ajándékcsomagok — legnagyobb közös osztó',
      difficulty: 5,
      scenario: 'Egy iskolai gyűjtésen **72 db** csokoládét, **108 db** müzliszeletet és **144 db** mandarint szeretnének maradék nélkül a lehető legtöbb **egyforma** ajándékcsomagba szétosztani.',
      question: 'Hány darab termék kerül ÖSSZESEN egy ajándékcsomagba?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Csokoládé',
            count: 72,
            unit: 'db',
            color: '#fde68a'
          },
          {
            label: 'Müzliszelet',
            count: 108,
            unit: 'db',
            color: '#fed7aa'
          },
          {
            label: 'Mandarin',
            count: 144,
            unit: 'db',
            color: '#fecaca'
          }
        ]
      },
      options: ['9 db', '12 db', '18 db', '36 db'],
      answer: '9 db',
      keywords: ['legnagyobb közös osztó', 'lnko', 'szétosztás'],
      solution: `A legtöbb egyforma csomag száma a három szám **legnagyobb közös osztója**:
- $72 = 2^3 \\cdot 3^2$,
- $108 = 2^2 \\cdot 3^3$,
- $144 = 2^4 \\cdot 3^2$.

$$\\text{lnko}(72;\\ 108;\\ 144) = 2^2 \\cdot 3^2 = 36\\text{ csomag}$$

**Egy csomag tartalma:**
- csokoládé: $72 : 36 = 2$ db,
- müzliszelet: $108 : 36 = 3$ db,
- mandarin: $144 : 36 = 4$ db.

Összesen egy csomagban: $2 + 3 + 4 = \\mathbf{9}$ db termék.

*A 36 db a csomagok száma, nem az egy csomagba kerülő darabszám.*`
    }
  }
};
