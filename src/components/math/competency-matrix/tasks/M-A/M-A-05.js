export default {
  id: 'M-A-05',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.4.2',
      thinkingSub: '2.3',
      title: 'Alma pakolása ládákba',
      difficulty: 4,
      scenario: 'A gyümölcsösben **52 kg** almát szedtek le. Egy ládába legfeljebb **8 kg** alma fér.',
      question: 'Legalább hány láda kell ahhoz, hogy az összes almát el tudják pakolni?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Leszedett alma',
            count: 52,
            unit: 'kg',
            color: '#fee2e2'
          },
          {
            label: 'Egy láda férőhelye',
            count: 8,
            unit: 'kg',
            color: '#fef3c7'
          }
        ]
      },
      options: ['6 láda', '7 láda', '8 láda', '9 láda'],
      answer: '7 láda',
      keywords: ['maradékos osztás', 'csomagolás', 'felfelé kerekítés'],
      solution: `Osszuk el az 52 kg almát 8 kg-os adagokra:
52 : 8 = **6**, maradék **4 kg** (mert 6 · 8 = 48, és 52 − 48 = 4).

A 6 tele láda után még 4 kg alma maradt, amelynek kell egy újabb láda.
Összesen 6 + 1 = **7 láda** szükséges.

*Vigyázz: ha csak 6 ládát választasz, 4 kg alma kint marad!*`
    },
    6: {
      contentSub: '1.4.1',
      thinkingSub: '2.3',
      title: 'Zsákok pakolása',
      difficulty: 5,
      scenario: 'Egy raktárban **36 kg cukrot** és **48 kg lisztet** kell azonos méretű zsákokba tenni úgy, hogy **egy zsákban csak egyféle** legyen, és **minden zsák ugyanannyi kg**-ot tartalmazzon.',
      question: 'Legfeljebb hány kg lehet egy zsákban?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Cukor',
            count: 36,
            unit: 'kg',
            color: '#e0e7ff'
          },
          {
            label: 'Liszt',
            count: 48,
            unit: 'kg',
            color: '#fde68a'
          }
        ]
      },
      options: ['4 kg', '6 kg', '12 kg', '24 kg'],
      answer: '12 kg',
      keywords: ['legnagyobb közös osztó'],
      solution: `**Legnagyobb közös osztót keresünk:**

- $36 = 2^2 \\cdot 3^2$
- $48 = 2^4 \\cdot 3$
- **lnko(36, 48) = $2^2 \\cdot 3 = 12$**

Tehát 36-ot $36/12=3$, 48-at $48/12=4$ zsákra lehet felosztani.

**A helyes válasz: 12 kg.**`
    },
    8: {
      contentSub: '1.4.1',
      thinkingSub: '2.3',
      title: 'Ajándékcsomagok összeállítása',
      difficulty: 4,
      scenario: 'Egy iskolai jótékonysági vásárra **84** csokoládét, **126** müzliszeletet és **168** gyümölcslevet szeretnének szétosztani egyforma ajándékcsomagokba úgy, hogy mindenből ugyanannyi kerüljön minden csomagba, és semmi ne maradjon ki. A lehető **legtöbb** csomagot akarják elkészíteni.',
      question: 'Hány darab termék kerül összesen egyetlen csomagba?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Csokoládé',
            count: 84,
            unit: 'db',
            color: '#fef3c7'
          },
          {
            label: 'Müzliszelet',
            count: 126,
            unit: 'db',
            color: '#dcfce7'
          },
          {
            label: 'Gyümölcslé',
            count: 168,
            unit: 'db',
            color: '#dbeafe'
          }
        ]
      },
      options: ['6 db', '9 db', '18 db', '42 db'],
      answer: '9 db',
      keywords: ['legnagyobb közös osztó', 'lnko', 'szétosztás'],
      solution: `A csomagok legnagyobb lehetséges száma a három mennyiség legnagyobb közös osztója:
$84 = 2^2 \\cdot 3 \\cdot 7$, $126 = 2 \\cdot 3^2 \\cdot 7$, $168 = 2^3 \\cdot 3 \\cdot 7$.
$\\text{lnko}(84; 126; 168) = 2 \\cdot 3 \\cdot 7 = 42$ csomag.

Egy csomagba kerül:
- $84 : 42 = 2$ csokoládé,
- $126 : 42 = 3$ müzliszelet,
- $168 : 42 = 4$ gyümölcslé.

Összesen $2 + 3 + 4 = \\mathbf{9}$ db termék.

*A 42 db a csomagok száma, nem az egy csomagba kerülő termékek száma!*`
    }
  }
};
