export default {
  id: 'M-A-22',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.3',
      thinkingSub: '2.3',
      title: 'Kerékpártúra a tóparthoz',
      difficulty: 3,
      scenario: 'Gergő egyenletes tempóban biciklizik a **10 km**-re lévő tóparthoz. Minden **2 km**-t **8 perc** alatt tesz meg.',
      question: 'Hány perc alatt ér el a tóparthoz?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '0 km',
            label: 'Indulás otthonról',
            color: '#2563eb'
          },
          {
            t: '2 km',
            label: '8 perc elteltével',
            color: '#16a34a'
          },
          {
            t: '10 km',
            label: 'Tópart — hány perc?',
            highlight: true,
            color: '#ef4444'
          }
        ]
      },
      options: ['32 perc', '40 perc', '48 perc', '80 perc'],
      answer: '40 perc',
      keywords: ['arányosítás', 'út', 'idő'],
      solution: `Nézzük meg, hány 2 km-es szakaszból áll a 10 km-es út:
10 : 2 = **5 szakasz**.

Minden szakasz 8 percig tart:
5 · 8 = **40 perc**.

*Vigyázz: ne szorozd meg 10-zel a 8-at (80 perc), mert 8 perc alatt nem 1 km-t, hanem 2 km-t tesz meg!*`
    },
    6: {
      contentSub: '1.2.4',
      thinkingSub: '2.3',
      title: 'Edzés — futás tempó',
      difficulty: 4,
      scenario: 'Réka **8 km**-t fut **40 perc** alatt, egyenletes tempóban.',
      question: 'Mennyi az **1 km megtételéhez** szükséges idő?',
      visual: {
        type: 'timeline',
        label: 'Futás ideje',
        events: [
          {
            t: '0 km',
            label: 'Start'
          },
          {
            t: '8 km',
            label: 'Cél (40 perc)'
          }
        ]
      },
      options: ['4 perc', '5 perc', '6 perc', '8 perc'],
      answer: '5 perc',
      keywords: ['arány', 'edzés', 'tempó'],
      solution: '$40 / 8 = \\mathbf{5}$ perc/km.'
    },
    8: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Reakcióidő alatt megtett út',
      difficulty: 5,
      scenario: 'Egy személyautó **72 km/h** egyenletes sebességgel halad az országúton. A sofőr egy akadályt észlel, és a fékezés megkezdéséig **0,8 másodperc** reakcióidő telik el, amely alatt az autó változatlan sebességgel gurul tovább.',
      question: 'Hány métert tesz meg az autó a reakcióidő alatt?',
      visual: {
        type: 'formula',
        formula: 's = v · t',
        variables: [
          {
            name: 'v',
            desc: '72 km/h (átváltandó m/s-ra)'
          },
          {
            name: 't',
            desc: '0,8 s (reakcióidő)'
          }
        ]
      },
      options: ['16 m', '20 m', '25 m', '57,6 m'],
      answer: '16 m',
      keywords: ['sebesség átváltás', 'km/h', 'm/s', 'útszámítás'],
      solution: `**Sebesség átváltása m/s-ra** (osztás $3{,}6$-tel):
$72\\text{ km/h} = 72 : 3{,}6 = 20\\text{ m/s}$.

**Reakcióidő alatt megtett út:**
$s = v \\cdot t = 20 \\cdot 0{,}8 = \\mathbf{16}$ m.

*Az 57,6 m akkor jönne ki, ha átváltás nélkül szoroznánk ($72 \\cdot 0{,}8$), a 25 m pedig szorzás helyett osztásból ($20 : 0{,}8$).*`
    }
  }
};
