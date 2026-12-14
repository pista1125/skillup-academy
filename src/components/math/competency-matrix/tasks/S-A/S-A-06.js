export default {
  id: 'S-A-06',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '2.3',
      title: 'A színes szerencsekerék',
      difficulty: 3,
      scenario: 'A szerencsekerék 8 egyenlő cikkre van osztva: **5 kék (K)**, **2 sárga (S)** és **1 piros (P)** cikkre.',
      question: 'Hány kék cikket kellene **pirosra** átszínezni ahhoz, hogy a kéknek és a pirosnak **ugyanakkora** legyen az esélye?',
      visual: {
        type: 'figure',
        width: 8,
        height: 6,
        shapes: [
          {
            kind: 'sector',
            c: [4, 3],
            r: 2.4,
            start: 0,
            end: 45,
            fill: '#93c5fd',
            stroke: '#1e3a8a'
          },
          {
            kind: 'sector',
            c: [4, 3],
            r: 2.4,
            start: 45,
            end: 90,
            fill: '#93c5fd',
            stroke: '#1e3a8a'
          },
          {
            kind: 'sector',
            c: [4, 3],
            r: 2.4,
            start: 90,
            end: 135,
            fill: '#93c5fd',
            stroke: '#1e3a8a'
          },
          {
            kind: 'sector',
            c: [4, 3],
            r: 2.4,
            start: 135,
            end: 180,
            fill: '#93c5fd',
            stroke: '#1e3a8a'
          },
          {
            kind: 'sector',
            c: [4, 3],
            r: 2.4,
            start: 180,
            end: 225,
            fill: '#93c5fd',
            stroke: '#1e3a8a'
          },
          {
            kind: 'sector',
            c: [4, 3],
            r: 2.4,
            start: 225,
            end: 270,
            fill: '#fef08a',
            stroke: '#1e3a8a'
          },
          {
            kind: 'sector',
            c: [4, 3],
            r: 2.4,
            start: 270,
            end: 315,
            fill: '#fef08a',
            stroke: '#1e3a8a'
          },
          {
            kind: 'sector',
            c: [4, 3],
            r: 2.4,
            start: 315,
            end: 360,
            fill: '#fca5a5',
            stroke: '#1e3a8a'
          },
          {
            kind: 'text',
            at: [5.4, 3.58],
            text: 'K',
            size: 13
          },
          {
            kind: 'text',
            at: [4.58, 4.4],
            text: 'K',
            size: 13
          },
          {
            kind: 'text',
            at: [3.42, 4.4],
            text: 'K',
            size: 13
          },
          {
            kind: 'text',
            at: [2.6, 3.58],
            text: 'K',
            size: 13
          },
          {
            kind: 'text',
            at: [2.6, 2.42],
            text: 'K',
            size: 13
          },
          {
            kind: 'text',
            at: [3.42, 1.6],
            text: 'S',
            size: 13
          },
          {
            kind: 'text',
            at: [4.58, 1.6],
            text: 'S',
            size: 13
          },
          {
            kind: 'text',
            at: [5.4, 2.42],
            text: 'P',
            size: 13
          }
        ]
      },
      options: ['1 cikket', '2 cikket', '3 cikket', '4 cikket'],
      answer: '2 cikket',
      keywords: ['esély', 'pörgettyű', 'egyenlő esély'],
      solution: `A kék és a piros cikkek száma együtt: 5 + 1 = **6 cikk**.

Ahhoz, hogy egyenlő legyen az esélyük, ugyanannyi cikknek kell lenniük: 6 : 2 = **3 kék** és **3 piros**.

Mivel most 5 kék van, 5 − 3 = **2 cikket** kell pirosra átszínezni (ekkor 3 kék és 1 + 2 = 3 piros lesz).

*Vigyázz: ha 4 cikket színeznél át, akkor 1 kék és 5 piros lenne — csak felcserélődne a két szín!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '2.3',
      title: 'Dobókocka — páros szám valószínűsége',
      difficulty: 3,
      scenario: 'Egy **szabályos dobókockát** dobunk fel. A kockán az $1, 2, 3, 4, 5, 6$ számok szerepelnek.',
      question: 'Mennyi a valószínűsége, hogy **páros** számot dobunk?',
      visual: {
        type: 'frequencyTable',
        caption: 'Kockadobás lehetséges kimenetei',
        headers: ['Dobott szám', 'Páros-e?'],
        rows: [
          ['1', 'nem'],
          ['2', 'igen'],
          ['3', 'nem'],
          ['4', 'igen'],
          ['5', 'nem'],
          ['6', 'igen']
        ]
      },
      options: ['$\\tfrac{1}{6}$', '$\\tfrac{1}{3}$', '$\\tfrac{1}{2}$', '$\\tfrac{2}{3}$'],
      answer: '$\\tfrac{1}{2}$',
      keywords: ['klasszikus valószínűség', 'dobókocka'],
      solution: `**Klasszikus valószínűség:**

Kedvező esetek: $2, 4, 6$ → **3** darab. Összes eset: $6$.

$$P(\\text{páros}) = \\dfrac{3}{6} = \\dfrac{1}{2}$$

**A helyes válasz: $\\tfrac{1}{2}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '2.3',
      title: 'Dobókocka-kísérlet és várható eredmény',
      difficulty: 3,
      scenario: 'Egy osztály **80-szor** dobott egy különleges dobókockával, és a kapott számok gyakoriságát táblázatba gyűjtötte.',
      question: 'A kísérlet relatív gyakorisága alapján hány **páros** dobás várható, ha ezzel a kockával **200-szor** dobunk?',
      visual: {
        type: 'frequencyTable',
        caption: '80 dobás eredménye',
        headers: ['Dobott szám', 'Gyakoriság (db)'],
        rows: [
          ['1', 12],
          ['2', 15],
          ['3', 11],
          ['4', 18],
          ['5', 13],
          ['6', 11]
        ]
      },
      options: ['100', '105', '110', '120'],
      answer: '110',
      keywords: ['relatív gyakoriság', 'gyakorisági táblázat', 'dobókocka'],
      solution: `A páros számok (2, 4, 6) együttes gyakorisága a 80 dobásból:
$$15 + 18 + 11 = 44$$

A páros dobások relatív gyakorisága:
$$\\frac{44}{80} = \\frac{11}{20} = 0{,}55 = 55\\%$$

200 dobásból várhatóan:
$$200 \\cdot 0{,}55 = \\mathbf{110}$$

*A 100 a szabályos kocka elméleti 50%-a — itt azonban a feladat kifejezetten a kísérleti relatív gyakoriságot kérdezte.*`
    }
  }
};
