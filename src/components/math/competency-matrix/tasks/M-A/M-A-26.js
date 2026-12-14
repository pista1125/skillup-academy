export default {
  id: 'M-A-26',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.3',
      thinkingSub: '2.3',
      title: 'Biciklitúra a tóhoz',
      difficulty: 3,
      scenario: 'Máté a tópartra biciklizik, amely **12 km**-re van otthonról. Minden **3 km**-t **10 perc** alatt tesz meg, és útközben **5 percet** pihen egy padnál.',
      question: 'Összesen hány perc alatt ér ki Máté a tóhoz?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '0 km',
            label: 'Indulás otthonról',
            color: '#2563eb'
          },
          {
            t: '3 km / 10 p',
            label: 'Egyenletes tekerés',
            color: '#16a34a'
          },
          {
            t: '+5 perc',
            label: 'Pihenő a padnál',
            color: '#f59e0b',
            highlight: true
          },
          {
            t: '12 km',
            label: 'Érkezés a tóhoz',
            color: '#ef4444'
          }
        ]
      },
      options: ['35 perc', '40 perc', '45 perc', '50 perc'],
      answer: '45 perc',
      keywords: ['időszámítás', 'arány', 'távolság'],
      solution: `Nézzük meg, hány 3 km-es szakaszból áll a 12 km-es út:

- szakaszok száma: 12 : 3 = **4 szakasz**
- tekerési idő: 4 · 10 = **40 perc**
- a pihenővel együtt: 40 + 5 = **45 perc**

*Vigyázz: ne felejtsd el hozzáadni az 5 perces pihenőt a 40 perc tekeréshez!*`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '2.4',
      title: 'Átlagsebesség — 75 km, 1,5 óra',
      difficulty: 4,
      scenario: 'Egy autó **75 km**-t tett meg **1,5 óra** alatt.',
      question: 'Mekkora volt az **átlagsebessége**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Út',
            formula: '75 km',
            result: ''
          },
          {
            label: 'Idő',
            formula: '1,5 óra',
            result: ''
          }
        ]
      },
      options: ['40 km/h', '50 km/h', '60 km/h', '70 km/h'],
      answer: '50 km/h',
      keywords: ['átlagsebesség', 'arányszámítás'],
      solution: '$v = \\dfrac{s}{t} = \\dfrac{75}{1{,}5} = 50$ km/h.'
    },
    8: {
      contentSub: '1.3.3',
      thinkingSub: '2.4',
      title: 'Átlagsebesség és átváltás — kerékpártúra',
      difficulty: 5,
      scenario: 'Dóra egy két szakaszból álló kerékpártúrát tesz megállás nélkül. Az első **24 km**-es szakaszt **1 óra 15 perc**, a második **12 km**-es szakaszt **45 perc** alatt teljesíti.',
      question: 'Mekkora Dóra teljes túrára számított átlagsebessége m/s-ban?',
      visual: {
        type: 'table',
        caption: 'A kerékpártúra adatai',
        headers: ['Szakasz', 'Távolság', 'Időtartam'],
        rows: [
          ['1. szakasz', '24 km', '1 óra 15 perc'],
          ['2. szakasz', '12 km', '45 perc']
        ]
      },
      options: ['4,8 m/s', '5 m/s', '6 m/s', '18 m/s'],
      answer: '5 m/s',
      keywords: ['átlagsebesség', 'mértékegység-átváltás', 'km/h', 'm/s'],
      solution: `**Összes megtett út:** $s = 24 + 12 = 36$ km.

**Összes időtartam:** $t = 1\\text{ óra } 15\\text{ perc} + 45\\text{ perc} = 2$ óra.

**Átlagsebesség km/h-ban:** $v = \\dfrac{36}{2} = 18$ km/h.

**Átváltás m/s-ba** ($1\\text{ m/s} = 3{,}6\\text{ km/h}$):
$$v = 18 : 3{,}6 = \\mathbf{5}\\text{ m/s}$$

*A 18 m/s akkor jön ki, ha elmarad a km/h → m/s átváltás.*`
    }
  }
};
