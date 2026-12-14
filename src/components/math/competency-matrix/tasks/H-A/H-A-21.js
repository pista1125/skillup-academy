export default {
  id: 'H-A-21',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Málnaszörp keverése',
      difficulty: 3,
      scenario: 'A születésnapi bulira málnaszörpöt kevernek: minden **1 pohár szörphöz 4 pohár vizet** öntenek. Összesen **3 pohár szörpöt** használnak fel.',
      question: 'Hány pohár **kész ital** lesz belőle összesen?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Szörp',
            formula: '1 rész'
          },
          {
            label: 'Víz',
            formula: '4 rész'
          }
        ]
      },
      options: ['12 pohár', '15 pohár', '16 pohár', '18 pohár'],
      answer: '15 pohár',
      keywords: ['arány', 'keverés', 'összes mennyiség'],
      solution: `1 pohár szörpből és 4 pohár vízből együtt 1 + 4 = **5 pohár** kész ital lesz.

Ha 3 pohár szörpöt használnak fel:
- Víz: 3 · 4 = 12 pohár
- Kész ital összesen: 12 + 3 = **15 pohár** (vagy 3 · 5 = 15 pohár)

*Vigyázz: a 12 pohár csak a víz mennyisége, a 3 pohár szörpöt is bele kell számolni!*`
    },
    6: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Arányosság — 4:6',
      difficulty: 4,
      scenario: 'A arány **4 : 6**. Ha A mennyiség 300...',
      question: 'Mennyi B?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A',
            formula: '4 egység = 300',
            result: ''
          },
          {
            label: 'B',
            formula: '6 egység = ?',
            result: ''
          }
        ]
      },
      options: ['400', '450', '500', '900'],
      answer: '450',
      keywords: ['arányosság'],
      solution: '1 egység = $75$. 6 egység = **450**.'
    },
    8: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Festékkeverés — teljes mennyiség',
      difficulty: 3,
      scenario: 'Egy szobafestő világoskék falfestéket kever úgy, hogy **3 rész kék** festékhez **5 rész fehér** festéket önt. A munkához **4,2 liter** kék festéket használ fel.',
      question: 'Hány liter **világoskék** festéket kap összesen?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kék festék',
            formula: '3 rész',
            result: '4,2 L'
          },
          {
            label: 'Fehér festék',
            formula: '5 rész',
            result: '? L'
          }
        ]
      },
      options: ['7 liter', '8,4 liter', '11,2 liter', '12,6 liter'],
      answer: '11,2 liter',
      keywords: ['arányszámítás', 'keverési arány'],
      solution: `A 3 rész kék festék $4{,}2$ liter, tehát 1 rész:
$$4{,}2 : 3 = 1{,}4\\text{ liter}.$$

A kész világoskék festék összesen $3 + 5 = 8$ részből áll:
$$8 \\cdot 1{,}4 = \\mathbf{11{,}2}\\text{ liter}.$$

*A 7 liter csak a hozzáöntött fehér festék mennyisége ($5 \\cdot 1{,}4 = 7$ L), de a kérdés a teljes keverék mennyiségére irányult.*`
    }
  }
};
