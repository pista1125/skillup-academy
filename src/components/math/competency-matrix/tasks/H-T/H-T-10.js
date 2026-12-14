export default {
  id: 'H-T-10',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Pékség reggeli eladása',
      difficulty: 2,
      scenario: 'A piktogram azt mutatja, hány darabot adtak el reggel a pékségben az egyes péksüteményekből.',
      question: 'Hány **pogácsát** adtak el reggel?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Kifli',
            count: 45,
            unit: 'db',
            color: '#fef3c7'
          },
          {
            label: 'Zsemle',
            count: 60,
            unit: 'db',
            color: '#dbeafe'
          },
          {
            label: 'Kakaós csiga',
            count: 30,
            unit: 'db',
            color: '#fce7f3'
          },
          {
            label: 'Pogácsa',
            count: 55,
            unit: 'db',
            color: '#dcfce7'
          }
        ]
      },
      options: ['30 db', '45 db', '55 db', '60 db'],
      answer: '55 db',
      keywords: ['piktogram', 'leolvasás', 'darabszám'],
      solution: 'A zöld **Pogácsa** kártyán lévő szám: **55 db**.'
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Virágárus pultja',
      difficulty: 2,
      scenario: 'Egy virágárusnál az egyes virágokból a napi eladásokat piktogrammal ábrázolták. 1 szimbólum = 5 szál virág.',
      question: 'Hány szál **tulipán** fogyott?',
      visual: {
        type: 'pictogram',
        unit: 5,
        unitLabel: 'szál',
        rows: [
          {
            label: 'Rózsa',
            count: 6
          },
          {
            label: 'Tulipán',
            count: 8
          },
          {
            label: 'Szegfű',
            count: 4
          },
          {
            label: 'Liliom',
            count: 3
          }
        ]
      },
      options: ['30', '35', '40', '45'],
      answer: '40',
      keywords: ['piktogram', 'adatleolvasás'],
      solution: `**Számolás:**

A tulipán sorban **8** szimbólum szerepel, 1 szimbólum = 5 szál.

$8 \\cdot 5 = \\mathbf{40}$ szál.`
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '1.4',
      title: 'Elsőfokú egyenlet megoldása',
      difficulty: 1,
      scenario: 'Oldd meg az ábrán látható elsőfokú egyenletet a valós számok halmazán!',
      question: 'Mennyi $x$ értéke?',
      visual: {
        type: 'formula',
        formula: '4 · x − 6 = 18'
      },
      options: ['3', '6', '8', '24'],
      answer: '6',
      keywords: ['elsőfokú egyenlet', 'egyenletmegoldás'],
      solution: `Adjunk hozzá mindkét oldalhoz 6-ot:
$$4x = 18 + 6 = 24$$

Osszuk el mindkét oldalt 4-gyel:
$$x = 24 : 4 = \\mathbf{6}$$

Ellenőrzés: $4 \\cdot 6 - 6 = 24 - 6 = 18$.

*A 3 akkor jön ki, ha 6-ot tévesen kivonjuk 18-ból ($12 : 4 = 3$).*`
    }
  }
};
