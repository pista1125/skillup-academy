export default {
  id: 'H-T-31',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '1.4',
      title: 'Duplázódó pontok',
      difficulty: 3,
      scenario: 'Egy kvízjátékban minden helyes válasz után **megduplázódik** a pontszám.',
      question: 'Hány pont jár a következő helyes válasz után?',
      visual: {
        type: 'sequence',
        elements: ['3', '6', '12', '24', '48', '?']
      },
      options: ['60 pont', '72 pont', '84 pont', '96 pont'],
      answer: '96 pont',
      keywords: ['sorozat', 'duplázás', 'szorzás'],
      solution: `Minden szám az előző kétszerese: 3 · 2 = 6, 6 · 2 = 12, ..., 24 · 2 = 48.

A következő pontszám: 48 · 2 = **96 pont**.`
    },
    6: {
      contentSub: '2.4.1',
      thinkingSub: '1.2',
      title: 'Sorozat 8',
      difficulty: 2,
      scenario: 'Figyeld meg a sorozatot.',
      question: 'Mi a **következő** eleme?',
      visual: {
        type: 'sequence',
        elements: ['5', '15', '45', '135', '405', '?']
      },
      options: ['1214', '1215', '1216', '1218'],
      answer: '1215',
      keywords: ['sorozat', 'szabály'],
      solution: 'Szabály: **×3**. Következő: **1215**.'
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '1.4',
      title: 'Edzésterv — sorozat összege',
      difficulty: 3,
      scenario: 'Bence edzésterve szerint az 1. héten **10** percet fut egy edzésen, majd minden következő héten **5** perccel növeli az időtartamot, összesen **6** héten át.',
      question: 'Mennyi a sorozat első hat tagjának összege?',
      visual: {
        type: 'sequence',
        elements: [10, 15, 20, 25, 30, 35]
      },
      options: ['105 perc', '125 perc', '135 perc', '150 perc'],
      answer: '135 perc',
      keywords: ['sorozat összege', 'számtani sorozat'],
      solution: `Az első hat tagot párba állíthatjuk a végektől indulva:
$(10 + 35) + (15 + 30) + (20 + 25) = 3 \\cdot 45 = \\mathbf{135}$ perc.

Képlettel: $S_6 = \\dfrac{(10 + 35) \\cdot 6}{2} = \\mathbf{135}$ perc.

*A 105 perc csak az első öt tag összege lenne.*`
    }
  }
};
