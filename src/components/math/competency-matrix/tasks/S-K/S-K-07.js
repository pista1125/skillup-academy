export default {
  id: 'S-K-07',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.8',
      thinkingSub: '3.2',
      title: 'Állatkerti kirándulás',
      difficulty: 6,
      scenario: 'Egy **25 fős** osztály állatkertben járt. **14 gyerek** megnézte a zsiráfokat, **14 gyerek** megnézte a pingvineket, és **6 gyerek** mindkettőt látta.',
      question: 'Hány gyerek **nem nézte meg egyiket sem**?',
      visual: {
        type: 'venn',
        universe: 25,
        sets: [
          {
            label: 'Zsiráf',
            color: '#f59e0b'
          },
          {
            label: 'Pingvin',
            color: '#2563eb'
          }
        ],
        regions: {
          onlyA: '?',
          both: 6,
          onlyB: '?',
          neither: '?'
        }
      },
      options: ['2 gyerek', '3 gyerek', '4 gyerek', '6 gyerek'],
      answer: '3 gyerek',
      keywords: ['Venn-diagram', 'két halmaz', 'kívüliek'],
      solution: `Számoljuk ki először, hányan láttak csak egyféle állatot!

- Csak zsiráf: 14 − 6 = **8 gyerek**.
- Csak pingvin: 14 − 6 = **8 gyerek**.

Legalább az egyik állatot megnézte:
8 + 6 + 8 = **22 gyerek**.

Aki egyiket sem nézte meg:
25 − 22 = **3 gyerek**.

*Vigyázz: ne add össze egyszerűen a 14 + 14-et (28), mert a középen lévő 6 gyereket akkor kétszer számolnád!*`
    },
    6: {
      contentSub: '4.8',
      thinkingSub: '3.2',
      title: 'Állatkerti felmérés — két halmaz',
      difficulty: 7,
      scenario: `Egy állatkerti látogatáson 40 diákot kérdeztek meg, ki látta az **elefántot** (E) és/vagy a **zsiráfot** (Z). Az adatok:

- **28** diák látta az elefántot.
- **22** diák látta a zsiráfot.
- **5** diák **egyiket sem** látta.`,
      question: 'Hány diák látta **mindkét** állatot?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Elefánt',
            color: '#6b7280'
          },
          {
            label: 'Zsiráf',
            color: '#eab308'
          }
        ],
        regions: {
          onlyA: 13,
          onlyB: 7,
          both: 15,
          neither: 5
        },
        universe: 40
      },
      options: ['10', '13', '15', '18'],
      answer: '15',
      keywords: ['Venn-diagram', 'szitaformula', 'halmazok'],
      solution: `**Szitaformula:**

A valamelyiket látta: $40 - 5 = 35$ diák.

$$|E \\cup Z| = |E| + |Z| - |E \\cap Z|$$

$$35 = 28 + 22 - |E \\cap Z|$$

$$|E \\cap Z| = 50 - 35 = \\mathbf{15}$$

**Ellenőrzés Venn-diagrammal:**

- Csak elefánt: $28 - 15 = 13$
- Csak zsiráf: $22 - 15 = 7$
- Mindkettő: $15$
- Egyiket sem: $5$
- Összesen: $13 + 7 + 15 + 5 = 40$ ✓

**A helyes válasz: 15 diák.**`
    },
    8: {
      contentSub: '4.8',
      thinkingSub: '3.2',
      title: 'Várrom és barlang — kirándulók',
      difficulty: 7,
      scenario: 'Egy **37 fős** osztálykiránduláson a diákok két program (várrom, barlang) közül választhattak, de **4-en** egyikre sem mentek el, a parkban maradtak. **10 diák** mindkét helyszínen járt. A várromot összesen **kétszer annyian** nézték meg, mint ahányan **csak** a barlangba mentek el.',
      question: 'Hányan látogatták meg a **várromot** összesen?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Várrom',
            color: '#2563eb'
          },
          {
            label: 'Barlang',
            color: '#b45309'
          }
        ],
        regions: {
          onlyA: '?',
          both: 10,
          onlyB: 'x',
          neither: 4
        },
        universe: 37
      },
      options: ['12 fő', '21 fő', '22 fő', '26 fő'],
      answer: '22 fő',
      keywords: ['Venn-diagram', 'halmazok', 'egyenlet'],
      solution: `Jelölje $x$ a **csak barlangba** menők számát!

**1. A két program uniója:**
$$37 - 4 = 33\\text{ fő}$$

**2. A részek kifejezése $x$-szel:**
- A várromot összesen $2x$-en látták (ez magában foglalja a 10 közös látogatót is).
- Tehát az unió = $(\\text{várrom összesen}) + (\\text{csak barlang}) = 2x + x = 3x$.

**3. Egyenlet és megoldás:**
$$3x = 33 \\implies x = 11$$

A várromot látogatók száma: $2x = 2 \\cdot 11 = \\mathbf{22\\text{ fő}}$ *(ebből $22 - 10 = 12$ fő csak a várromnál járt)*.

*A 12 fő csak a várromot megnézők száma, a 21 fő pedig a barlangot látogatóké ($11 + 10$).*`
    }
  }
};
