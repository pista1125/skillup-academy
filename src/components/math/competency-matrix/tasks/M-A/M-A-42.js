export default {
  id: 'M-A-42',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.4.2',
      thinkingSub: '2.3',
      title: 'Muffinok dobozolása',
      difficulty: 3,
      scenario: 'A cukrászdában **50 muffint** sütöttek, és **6 darabos** dobozokba csomagolják őket. A teljesen megtelt dobozokat eladják, a kimaradó muffinokat pedig a cukrászok kóstolják meg.',
      question: 'Hány muffin marad ki a dobozokból?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Összes muffin',
            count: 50,
            unit: 'db',
            color: '#ffedd5'
          },
          {
            label: 'Egy dobozban',
            count: 6,
            unit: 'db',
            color: '#dbeafe'
          }
        ]
      },
      options: ['2 muffin', '4 muffin', '6 muffin', '8 muffin'],
      answer: '2 muffin',
      keywords: ['maradékos osztás', 'csomagolás'],
      solution: `Osszuk el az 50 muffint 6-osával dobozokba:

- 8 dobozba belefér: 8 · 6 = **48 muffin**
- kimarad: 50 − 48 = **2 muffin**

*Vigyázz: a 8 a teli dobozok száma, a kérdés a kimaradó muffinokat kérdezi!*`
    },
    6: {
      contentSub: '1.4.1',
      thinkingSub: '2.3',
      title: 'Legnagyobb közös osztó — 18 és 30',
      difficulty: 5,
      scenario: '18 alma és 30 körte van. Egyforma zsákokba osztjuk úgy, hogy minden zsákba egyforma mennyiség jut, **csak egyfajta gyümölcs** egy zsákba.',
      question: 'Mekkora lehet **legnagyobb** zsákméret?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Alma',
            count: 18,
            unit: 'db',
            color: '#fca5a5'
          },
          {
            label: 'Körte',
            count: 30,
            unit: 'db',
            color: '#a7f3d0'
          }
        ]
      },
      options: ['3', '6', '12', '18'],
      answer: '6',
      keywords: ['legnagyobb közös osztó'],
      solution: 'lnko(18, 30) = **6**.'
    },
    8: {
      contentSub: '1.4.1',
      thinkingSub: '2.4',
      title: 'Padlóburkolás vágás nélkül — legnagyobb négyzetlap',
      difficulty: 6,
      scenario: 'Egy **420 cm × 300 cm** méretű fürdőszoba padlóját a lehető legnagyobb méretű, egyforma **négyzet alakú** járólapokkal szeretnék vágás nélkül (a fuga vastagságát elhanyagolva) lefedni.',
      question: 'Hány darab ilyen járólapra lesz szükség?',
      visual: {
        type: 'rectangle',
        widthM: 420,
        heightM: 300,
        label: 'Négyzet alakú lapokkal vágás nélkül',
        fill: '#e0f2fe',
        unit: 'cm'
      },
      options: ['12 db', '35 db', '60 db', '140 db'],
      answer: '35 db',
      keywords: ['legnagyobb közös osztó', 'lnko', 'lefedés', 'négyzetlap'],
      solution: `A vágás nélküli lefedéshez a négyzetlap oldalhosszának osztania kell a $420$-at és a $300$-at is. A lehető legnagyobb ilyen oldalhossz a két szám **legnagyobb közös osztója**:
$$\\text{lnko}(420;\\ 300) = 60\\text{ cm}$$

**Darabszám irányonként:**
- hosszában: $420 : 60 = 7$ lap,
- szélességben: $300 : 60 = 5$ lap.

**Összesen:** $7 \\cdot 5 = \\mathbf{35}$ db járólap.

*A 60 a lap oldalhossza (cm-ben), a 12 a $7 + 5$ téves összege, a 140 pedig 30 cm-es lapokkal adódna.*`
    }
  }
};
