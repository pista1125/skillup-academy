export default {
  id: 'S-K-19',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '3.6',
      title: 'Két kártya összege',
      difficulty: 6,
      scenario: 'Az asztalon négy lefordított kártya van: `1`, `2`, `3`, `4`. Dávid csukott szemmel felfordít **két** kártyát, és összeadja a rajtuk lévő számokat.',
      question: 'Melyik eseménynek **nagyobb az esélye**: az összeg páros, vagy az összeg páratlan?',
      visual: {
        type: 'sequence',
        elements: ['1', '2', '3', '4']
      },
      options: [
        'A páros összegnek nagyobb az esélye.',
        'A páratlan összegnek nagyobb az esélye.',
        'Mindkettőnek pontosan ugyanakkora az esélye.',
        'Lehetetlen páros összeget kapni.'
      ],
      answer: 'A páratlan összegnek nagyobb az esélye.',
      keywords: ['valószínűség', 'esetek felsorolása', 'páros és páratlan'],
      solution: `Írjuk fel az összes lehetséges kártyapárt és az összegüket!

- 1 + 2 = 3 (páratlan)
- 1 + 3 = 4 (páros)
- 1 + 4 = 5 (páratlan)
- 2 + 3 = 5 (páratlan)
- 2 + 4 = 6 (páros)
- 3 + 4 = 7 (páratlan)

A 6 lehetséges párból **4 ad páratlan** és csak **2 ad páros** összeget.
Tehát a **páratlan összegnek nagyobb az esélye**.

*Vigyázz: bár 2 páros és 2 páratlan kártya van, két kártyát nem tudsz önmagával párba állítani, ezért több a páratlan összeg!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Két kártya — összeg páros',
      difficulty: 6,
      scenario: 'Egy dobozban 1-től 5-ig sorszámozott kártya van, egy-egy. **Két kártyát húzunk** visszatevés nélkül, és összeadjuk a számokat.',
      question: 'Mennyi a valószínűsége, hogy az **összeg páros**?',
      options: ['$\\tfrac{1}{5}$', '$\\tfrac{2}{5}$', '$\\tfrac{1}{2}$', '$\\tfrac{3}{5}$'],
      answer: '$\\tfrac{2}{5}$',
      keywords: ['valószínűség', 'kombinatorika'],
      solution: `Összes húzás: \${5 \\choose 2} = 10$ pár.

Az összeg páros, ha **mindkettő páros** (2 páros van: 2, 4) vagy **mindkettő páratlan** (3 páratlan: 1, 3, 5).

- Páros-páros: \${2 \\choose 2} = 1$
- Páratlan-páratlan: \${3 \\choose 2} = 3$

Összesen kedvező: $1 + 3 = 4$.

$$P = \\dfrac{4}{10} = \\dfrac{2}{5}$$

**A helyes válasz: $\\tfrac{2}{5}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Két számkártya szorzata',
      difficulty: 7,
      scenario: 'Egy dobozban 1-től 9-ig számozott egyforma kártyák vannak (9 db). Csukott szemmel, **visszatevés nélkül** kihúzunk két kártyát, és összeszorozzuk a rajtuk lévő számokat.',
      question: 'Mennyi a valószínűsége annak, hogy a két szám **szorzata páros**?',
      options: ['5/18', '4/9', '13/18', '56/81'],
      answer: '13/18',
      keywords: ['valószínűség', 'komplementer esemény', 'visszatevés nélkül', 'páros szorzat'],
      solution: `Az 1–9 számok között **5 páratlan** ($1, 3, 5, 7, 9$) és **4 páros** ($2, 4, 6, 8$) van.

Két egész szám szorzata pontosan akkor **páratlan**, ha **mindkét** tényező páratlan. Használjuk a komplementer eseményt!

$$P(\\text{szorzat páratlan}) = P(\\text{mindkettő páratlan}) = \\frac{5}{9} \\cdot \\frac{4}{8} = \\frac{20}{72} = \\frac{5}{18}$$

Ebből a páros szorzat valószínűsége:
$$P(\\text{szorzat páros}) = 1 - \\frac{5}{18} = \\mathbf{\\frac{13}{18}}$$

*Az 5/18 a páratlan szorzat valószínűsége; az 56/81 pedig visszatevéses húzásnál jönne ki ($1 - \\frac{25}{81}$).*`
    }
  }
};
