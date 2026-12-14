export default {
  id: 'S-T-46',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.7',
      thinkingSub: '1.6',
      title: 'Fagylalt választása — fadiagram',
      difficulty: 2,
      scenario: 'A fagyizóban kétféle tölcsér (**édes**, **sós**) és négyféle gombóc (**csoki**, **vanília**, **eper**, **citrom**) közül választhatunk egyet-egyet. A fadiagram az összes összeállítást mutatja.',
      question: 'Hány különböző egygombócos fagylalt kérhető?',
      visual: {
        type: 'treeDiagram',
        root: 'Fagyi',
        levels: [
          {
            label: 'Tölcsér',
            branches: ['Édes', 'Sós']
          },
          {
            label: 'Íz',
            branches: ['Csoki', 'Vanília', 'Eper', 'Citrom']
          }
        ]
      },
      options: [
        '4 különböző fagylalt',
        '6 különböző fagylalt',
        '8 különböző fagylalt',
        '10 különböző fagylalt'
      ],
      answer: '8 különböző fagylalt',
      keywords: ['fadiagram', 'kombinatorika', 'összeszámlálás'],
      solution: `A fadiagram alsó sorában 4 ág tartozik az édes tölcsérhez és 4 ág a sós tölcsérhez.

2 · 4 = **8 különböző fagylalt** kérhető.`
    },
    6: {
      contentSub: '4.7',
      thinkingSub: '1.6',
      title: 'Reggeli sorrend — fadiagram',
      difficulty: 2,
      scenario: 'Reggel először italt (tej vagy kakaó), majd pékárut (kenyér vagy kifli) választunk.',
      question: 'Hány különböző **kombináció** van?',
      visual: {
        type: 'treeDiagram',
        root: 'reggeli',
        levels: [
          {
            label: 'Ital',
            branches: ['tej', 'kakaó']
          },
          {
            label: 'Pékáru',
            branches: ['kenyér', 'kifli']
          }
        ]
      },
      options: ['2', '3', '4', '6'],
      answer: '4',
      keywords: ['fadiagram', 'szorzási elv'],
      solution: `**Szorzási elv:** $2 \\cdot 2 = \\mathbf{4}$ kombináció.

A fadiagramon is 4 ág vezet a végpontig.

**A helyes válasz: 4.**`
    },
    8: {
      contentSub: '4.7',
      thinkingSub: '1.6',
      title: 'Uzsonnacsomag — fadiagram',
      difficulty: 2,
      scenario: 'Az iskolai büfében egy uzsonnacsomag egy szendvicsből és egy italból áll. A választható összeállításokat a fadiagram mutatja.',
      question: 'Hány különböző uzsonnacsomag állítható össze a fadiagram alapján?',
      visual: {
        type: 'treeDiagram',
        root: 'Menü',
        levels: [
          {
            label: 'Szendvics',
            branches: ['Sajtos', 'Sonkás']
          },
          {
            label: 'Ital',
            branches: ['Tea', 'Víz', 'Almalé']
          }
        ]
      },
      options: ['5', '6', '8', '9'],
      answer: '6',
      keywords: ['fadiagram', 'kombinatorika', 'összeszámlálás'],
      solution: `A fadiagram alsó szintjén lévő végpontok (levelek) száma adja a lehetőségek számát:

$2$ szendvics $\\times\\ 3$ ital $= 2 \\cdot 3 = \\mathbf{6}$ különböző uzsonnacsomag.

*Az 5 az összeadás téves eredménye ($2 + 3$).*`
    }
  }
};
