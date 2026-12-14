export default {
  id: 'S-K-49',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Hangya útja a négyzethálón',
      difficulty: 6,
      scenario: 'Egy hangya a kék téglalap **A** sarkából szeretne eljutni a **B** sarokba a rácsvonalakon haladva. Minden lépésben csak **jobbra** vagy **felfelé** mehet.',
      question: 'Hány különböző útvonalon juthat el a hangya A-ból B-be?',
      visual: {
        type: 'figure',
        width: 5,
        height: 4,
        grid: true,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [4, 1],
              [4, 3],
              [1, 3]
            ],
            fill: '#eff6ff',
            stroke: '#1e40af'
          },
          {
            kind: 'point',
            at: [1, 1],
            label: 'A',
            color: '#16a34a'
          },
          {
            kind: 'point',
            at: [4, 3],
            label: 'B',
            color: '#ef4444'
          }
        ]
      },
      options: ['5 útvonal', '6 útvonal', '9 útvonal', '10 útvonal'],
      answer: '10 útvonal',
      keywords: ['útvonalak', 'négyzetháló', 'gráf', 'összeszámlálás'],
      solution: `Írjuk be minden rácspontba, hány úton juthat oda a hangya (a balról és alulról érkező számok összege):
- **Alsó sor** (A-tól jobbra): 1, 1, 1, 1
- **Középső sor:** 1, 1+1 = **2**, 2+1 = **3**, 3+1 = **4**
- **Felső sor:** 1, 1+2 = **3**, 3+3 = **6**, 6+4 = **10** (ez a B pont!)

A hangya **10 útvonalon** juthat el A-ból B-be.

*Vigyázz: az 5 csak az egy úthoz szükséges lépések száma (3 jobbra + 2 fel), nem az útvonalak száma!*`
    },
    6: {
      contentSub: '4.7',
      thinkingSub: '3.2',
      title: 'Kirándulás útvonalterv',
      difficulty: 6,
      scenario: 'Egy kirándulás: Város → Hegy → Tó → Erdő. A szakaszok között **2, 3, 4** lehetőség van.',
      question: 'Hány különböző teljes útvonal létezik?',
      options: ['9', '12', '24', '36'],
      answer: '24',
      keywords: ['szorzási elv', 'utak'],
      solution: `$$2 \\cdot 3 \\cdot 4 = \\mathbf{24}$$

**A helyes válasz: 24.**`
    },
    8: {
      contentSub: '4.8',
      thinkingSub: '3.2',
      title: 'Sport és zene — Venn-diagram és százalék',
      difficulty: 4,
      scenario: 'Egy **40 fős** nyolcadikos évfolyamon **24 fő** sportol (S), **18 fő** jár zenére (Z), és **6 fő** egyikre sem jár (lásd a Venn-diagramot).',
      question: 'Az évfolyam **hány százaléka** jár mindkét foglalkozásra, és hányan járnak **csak sportra**?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Sport (24)',
            color: '#2563eb'
          },
          {
            label: 'Zene (18)',
            color: '#16a34a'
          }
        ],
        regions: {
          onlyA: '?',
          both: '?',
          onlyB: '?',
          neither: 6
        },
        universe: 40
      },
      options: [
        '20% jár mindkettőre, 16 fő csak sportra.',
        '15% jár mindkettőre, 18 fő csak sportra.',
        '20% jár mindkettőre, 24 fő csak sportra.',
        '5% jár mindkettőre, 22 fő csak sportra.'
      ],
      answer: '20% jár mindkettőre, 16 fő csak sportra.',
      keywords: ['Venn-diagram', 'halmazok', 'metszet', 'százalék'],
      solution: `**1. Legalább egyikre járók száma:**
$$40 - 6 = 34 \\text{ fő.}$$

**2. Mindkettőre járók (metszet):**
$$|S \\cap Z| = 24 + 18 - 34 = 8 \\text{ fő.}$$

**3. Százalékos arány és „csak sport”:**
- Mindkettőre járók aránya: $\\frac{8}{40} = 0{,}20 = \\mathbf{20\\%}$.
- Csak sportra járók: $24 - 8 = \\mathbf{16}$ fő.

*Az 5% akkor jön ki, ha elfelejtjük levonni a 6 főt ($24 + 18 - 40 = 2$); a 24 fő pedig nem vonja le a metszetet a sportolók közül.*`
    }
  }
};
