export default {
  id: 'H-T-43',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '1.4',
      title: 'Palacsintatészta 8 főre',
      difficulty: 3,
      scenario: 'A recept **4 főre** szól, de a hétvégi vendégségre **8 főre** sütünk palacsintát.',
      question: 'Hány **tojás** kell 8 főre?',
      visual: {
        type: 'recipe',
        servingsOriginal: 4,
        servingsTarget: 8,
        highlight: 'Tojás',
        ingredients: [
          {
            name: 'Liszt',
            amount: 250,
            unit: 'g'
          },
          {
            name: 'Tej',
            amount: 4,
            unit: 'dl'
          },
          {
            name: 'Tojás',
            amount: 3,
            unit: 'db'
          }
        ]
      },
      options: ['3 db', '5 db', '6 db', '9 db'],
      answer: '6 db',
      keywords: ['arányosság', 'recept', 'duplázás'],
      solution: `A 8 fő pontosan a **kétszerese** a 4 főnek (8 : 4 = 2), ezért minden hozzávalóból kétszer annyi kell.

Tojásból: 3 · 2 = **6 db**.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Kördiagram — kedvenc gyümölcs',
      difficulty: 2,
      scenario: 'Az osztály kedvenc gyümölcsét kördiagramon mutatjuk be.',
      question: 'Melyik gyümölcsöt **legtöbben** választották?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Alma',
            value: 35,
            color: '#ef4444'
          },
          {
            label: 'Banán',
            value: 25,
            color: '#f59e0b'
          },
          {
            label: 'Szőlő',
            value: 20,
            color: '#a855f7'
          },
          {
            label: 'Körte',
            value: 20,
            color: '#22c55e'
          }
        ]
      },
      options: ['Alma', 'Banán', 'Szőlő', 'Körte'],
      answer: 'Alma',
      keywords: ['kördiagram', 'leolvasás'],
      solution: 'A legnagyobb cikk: **Alma — 35%**.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '1.4',
      title: 'Kördiagram — összes válaszadó',
      difficulty: 2,
      scenario: 'Egy iskolai felmérésben megkérdezték a diákokat, mivel járnak iskolába. A kördiagram a megoszlást mutatja. A **kerékpárral** érkezők száma pontosan **27 fő**.',
      question: 'Összesen hány diák vett részt a felmérésben?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Busz',
            value: 40,
            color: '#2563eb'
          },
          {
            label: 'Gyalog',
            value: 30,
            color: '#10b981'
          },
          {
            label: 'Kerékpár',
            value: 15,
            color: '#f59e0b'
          },
          {
            label: 'Autó',
            value: 15,
            color: '#ef4444'
          }
        ]
      },
      options: ['120 fő', '150 fő', '180 fő', '200 fő'],
      answer: '180 fő',
      keywords: ['százalékalap', 'kördiagram'],
      solution: `A kördiagramról leolvasható, hogy a kerékpárral érkezők aránya **15%**, ez felel meg **27 főnek**.
$$1\\% = \\frac{27}{15} = 1{,}8\\text{ fő} \\implies 100\\% = 1{,}8 \\cdot 100 = \\mathbf{180}\\text{ fő.}$$

*Ellenőrzés: $180 \\cdot 0{,}15 = 27$ fő.*`
    }
  }
};
