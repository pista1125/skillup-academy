export default {
  id: 'H-K-42',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '3.2',
      title: 'Napijegy vagy havi uszodabérlet?',
      difficulty: 6,
      scenario: 'Az uszodában egy napijegy **800 Ft**. Aki havi bérletet vesz, egyszer fizet **2 400 Ft-ot**, utána pedig minden belépés csak **400 Ft**.',
      question: 'Legalább hány alkalommal kell egy hónapban úszni menni, hogy a bérlet **olcsóbb** legyen, mint a napijegyek?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Napijegy',
            formula: '800 Ft / alkalom'
          },
          {
            label: 'Havi bérlet',
            formula: '2 400 Ft + 400 Ft / alkalom'
          }
        ]
      },
      options: ['5 alkalommal', '6 alkalommal', '7 alkalommal', '8 alkalommal'],
      answer: '7 alkalommal',
      keywords: ['díjszabás', 'összehasonlítás', 'utolérés'],
      solution: `Minden alkalommal 800 − 400 = **400 Ft-ot** spórolunk a bérlettel, amivel a 2 400 Ft-os alapárat kell behozni:

- 2 400 : 400 = **6 alkalom** — ekkor a két lehetőség **pontosan ugyanannyi**:
  - Napijegy: 6 · 800 = 4 800 Ft
  - Bérlet: 2 400 + 6 · 400 = 4 800 Ft

- A **7. alkalomnál** lesz a bérlet először **olcsóbb**:
  - Napijegy: 7 · 800 = 5 600 Ft
  - Bérlet: 2 400 + 7 · 400 = 5 200 Ft

*Vigyázz: 6 alkalomnál még nem olcsóbb a bérlet, csak egyenlő az áruk!*`
    },
    6: {
      contentSub: '2.1.4',
      thinkingSub: '3.1',
      title: 'Összefüggés — Eső × Kerékpárosok',
      difficulty: 6,
      scenario: 'A pontdiagram egy kerékpárút napi átlag csapadékát (mm) és forgalmát (ezer fő) mutatja.',
      question: 'Milyen az **összefüggés**?',
      visual: {
        type: 'scatterPlot',
        xLabel: 'Csapadék (mm)',
        yLabel: 'Forgalom (ezer fő)',
        xMin: 0,
        xMax: 20,
        yMin: 0,
        yMax: 12,
        points: [
          {
            x: 0,
            y: 10.5
          },
          {
            x: 1,
            y: 9.5
          },
          {
            x: 3,
            y: 7.8
          },
          {
            x: 5,
            y: 6
          },
          {
            x: 8,
            y: 4.2
          },
          {
            x: 12,
            y: 2.5
          },
          {
            x: 16,
            y: 1
          }
        ]
      },
      options: ['Több eső → kevesebb kerékpáros', 'Eső nő → Forgalom nő', 'Nincs kapcsolat', 'Egyenes arány'],
      answer: 'Több eső → kevesebb kerékpáros',
      keywords: ['pontdiagram', 'fordított'],
      solution: 'A pontok trendje: **Több eső → kevesebb kerékpáros**.'
    },
    8: {
      contentSub: '2.1.4',
      thinkingSub: '3.5',
      title: 'Eső hatása a kerékpáros forgalomra',
      difficulty: 5,
      scenario: 'A diagram két kerékpárút (Duna-part és Belváros) napi átlagos forgalmát mutatja száraz és esős napokon.',
      question: 'Melyik útvonalon nagyobb a forgalom **százalékos** visszaesése esős időben, és hány **százalékponttal** nagyobb a másikénál?',
      visual: {
        type: 'groupedBar',
        yMax: 900,
        yLabel: 'Napi forgalom (kerékpáros)',
        categories: ['Duna-part', 'Belváros'],
        series: [
          {
            name: 'Száraz nap',
            color: '#2563eb',
            values: [800, 600]
          },
          {
            name: 'Esős nap',
            color: '#0891b2',
            values: [280, 330]
          }
        ]
      },
      options: [
        'A Duna-parton, 15 százalékponttal',
        'A Duna-parton, 20 százalékponttal',
        'A Belvárosban, 20 százalékponttal',
        'A két útvonalon azonos a százalékos visszaesés'
      ],
      answer: 'A Duna-parton, 20 százalékponttal',
      keywords: ['százalékos változás', 'százalékpont', 'oszlopdiagram'],
      solution: `Számítsuk ki a forgalom visszaesésének arányát a száraz napi forgalomhoz képest!

**1. Duna-part:**
- Csökkenés: $800 - 280 = 520$ fő.
- Százalékos visszaesés: $\\frac{520}{800} = 0{,}65 = 65\\%$.

**2. Belváros:**
- Csökkenés: $600 - 330 = 270$ fő.
- Százalékos visszaesés: $\\frac{270}{600} = 0{,}45 = 45\\%$.

**Különbség:** $65\\% - 45\\% = \\mathbf{20\\text{ százalékponttal}}$ nagyobb a visszaesés a **Duna-parton** (valószínűleg ott több a szabadidős kerékpáros, míg a Belvárosban munkába/iskolába járnak).`
    }
  }
};
