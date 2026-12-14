export default {
  id: 'M-A-25',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '2.4',
      title: 'Ki ér előbb a célba?',
      difficulty: 6,
      scenario: 'Anna és Peti egyszerre indulnak el egy **12 km**-es biciklitúrára. Anna **3 km**-t tesz meg **12 perc** alatt, Peti **2 km**-t tesz meg **7 perc** alatt.',
      question: 'Hány perccel **hamarabb** ér célba Peti, mint Anna?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Anna',
            formula: '3 km / 12 perc',
            result: '12 km-es út'
          },
          {
            label: 'Peti',
            formula: '2 km / 7 perc',
            result: '12 km-es út'
          }
        ]
      },
      options: ['4 perccel', '5 perccel', '6 perccel', '8 perccel'],
      answer: '6 perccel',
      keywords: ['időszámítás', 'arányosítás', 'összehasonlítás'],
      solution: `Számoljuk ki mindkettőjük teljes menetidejét!

- Anna: 12 : 3 = 4 szakasz, tehát 4 · 12 = **48 perc**.
- Peti: 12 : 2 = 6 szakasz, tehát 6 · 7 = **42 perc**.

Peti ennyivel hamarabb ér célba:
48 − 42 = **6 perccel**.`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '2.4',
      title: 'Átlagsebesség — 120 km, 2 óra',
      difficulty: 4,
      scenario: 'Egy autó **120 km**-t tett meg **2 óra** alatt.',
      question: 'Mekkora volt az **átlagsebessége**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Út',
            formula: '120 km',
            result: ''
          },
          {
            label: 'Idő',
            formula: '2 óra',
            result: ''
          }
        ]
      },
      options: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'],
      answer: '60 km/h',
      keywords: ['átlagsebesség', 'arányszámítás'],
      solution: '$v = \\dfrac{s}{t} = \\dfrac{120}{2} = 60$ km/h.'
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '2.4',
      title: 'Kétszakaszos kerékpártúra átlagsebessége',
      difficulty: 7,
      scenario: 'Levente két város között oda-vissza kerékpározott. A **30 km**-es odafelé tartó, emelkedős szakaszon **15 km/h** átlagsebességgel haladt, a **30 km**-es visszafelé úton pedig **30 km/h** átlagsebességgel tekert.',
      question: 'Mennyi volt Levente átlagsebessége a **teljes 60 km-es útra**?',
      visual: {
        type: 'table',
        caption: 'Kerékpártúra szakaszai',
        headers: ['Szakasz', 'Távolság', 'Átlagsebesség'],
        rows: [
          ['Odafelé (emelkedő)', '30 km', '15 km/h'],
          ['Visszafelé (lejtő)', '30 km', '30 km/h']
        ]
      },
      options: ['18 km/h', '20 km/h', '22,5 km/h', '25 km/h'],
      answer: '20 km/h',
      keywords: ['átlagsebesség', 'útszámítás', 'időszámítás'],
      solution: `Az átlagsebesség mindig az **összes út** és az **összes idő** hányadosa:
- **Odafelé idő:** $t_1 = 30 : 15 = 2$ óra.
- **Visszafelé idő:** $t_2 = 30 : 30 = 1$ óra.
- **Összesen:** $s = 30 + 30 = 60$ km, $t = 2 + 1 = 3$ óra.

**Átlagsebesség:** $v_{\\text{átlag}} = 60 : 3 = \\mathbf{20}$ km/h.

*A 22,5 km/h a két sebesség számtani átlaga ($(15 + 30) : 2$), de az emelkedőn kétszer annyi ideig tekert, mint a lejtőn, ezért az átlag közelebb van a 15 km/h-hoz.*`
    }
  }
};
