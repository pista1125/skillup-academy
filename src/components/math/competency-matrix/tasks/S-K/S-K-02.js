export default {
  id: 'S-K-02',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.8',
      thinkingSub: '3.1',
      title: 'Úszás és foci az osztályban',
      difficulty: 5,
      scenario: 'A 4.a osztály **26 tanulója** közül 9 gyerek csak úszni jár, 8 csak focizni, 4 pedig egyik sportra sem. A többiek mindkét sportra járnak.',
      question: 'Hány gyerek jár **összesen úszni**?',
      visual: {
        type: 'venn',
        universe: 26,
        sets: [
          {
            label: 'Úszás',
            color: '#2563eb'
          },
          {
            label: 'Foci',
            color: '#16a34a'
          }
        ],
        regions: {
          onlyA: 9,
          both: '?',
          onlyB: 8,
          neither: 4
        }
      },
      options: ['5 gyerek', '9 gyerek', '14 gyerek', '17 gyerek'],
      answer: '14 gyerek',
      keywords: ['Venn-diagram', 'halmaz', 'metszet'],
      solution: `Először számoljuk ki, hányan járnak mindkét sportra!
A három ismert rész összege: 9 + 8 + 4 = 21 gyerek.
A középső rész (mindkettő): 26 − 21 = **5 gyerek**.

Az úszók köre a „csak úszás” és a „mindkettő” részből áll:
9 + 5 = **14 gyerek**.

*Vigyázz: a 9 csak azokat mutatja, akik kizárólag úsznak — a középen lévő 5 gyereket is hozzá kell adni!*`
    },
    6: {
      contentSub: '4.8',
      thinkingSub: '3.1',
      title: 'Halmazok — sportágak',
      difficulty: 6,
      scenario: `Egy 30 fős osztályban megkérdezték, ki focizik és ki kosarazik rendszeresen.

- **18** tanuló focizik.
- **12** tanuló kosarazik.
- **7** tanuló **mindkettőt** űzi.`,
      question: 'Hány tanuló **nem** sportol rendszeresen egyik felsorolt sportágat sem?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Foci',
            color: '#2563eb'
          },
          {
            label: 'Kosár',
            color: '#f59e0b'
          }
        ],
        regions: {
          onlyA: 11,
          onlyB: 5,
          both: 7,
          neither: '?'
        },
        universe: 30
      },
      options: ['3', '5', '7', '11'],
      answer: '7',
      keywords: ['halmaz', 'Venn-diagram', 'szitaformula'],
      solution: `**Venn-diagram régiói:**

- Csak foci: $18 - 7 = 11$
- Csak kosár: $12 - 7 = 5$
- Mindkettő: $7$

**Valamelyiket űzi:** $11 + 5 + 7 = 23$ tanuló.

**Egyiket sem:** $30 - 23 = \\mathbf{7}$ tanuló.

Ellenőrzés szitaformulával: $|A \\cup B| = 18 + 12 - 7 = 23$ ✓

**A helyes válasz: 7 tanuló.**`
    },
    8: {
      contentSub: '4.8',
      thinkingSub: '3.1',
      title: 'Szakkörök az évfolyamon',
      difficulty: 6,
      scenario: 'Egy iskola 8. évfolyamára **80** diák jár. A diákok **65%-a** jár sportkörre, **45%-a** zeneiskolába, és **15%-a** egyikbe sem.',
      question: 'Hány olyan nyolcadikos van, aki **csak az egyik** foglalkozásra jár (vagy csak sportkörre, vagy csak zeneiskolába)?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Sportkör (65%)',
            color: '#2563eb'
          },
          {
            label: 'Zeneiskola (45%)',
            color: '#16a34a'
          }
        ],
        regions: {
          onlyA: '?',
          both: '?',
          onlyB: '?',
          neither: '15%'
        },
        universe: 80
      },
      options: ['20 fő', '48 fő', '56 fő', '68 fő'],
      answer: '48 fő',
      keywords: ['halmazok', 'Venn-diagram', 'százalék', 'kizáró vagy'],
      solution: `**1. Létszámok kiszámítása 80 főből:**
- Sportkör: $80 \\cdot 0{,}65 = 52$ fő
- Zeneiskola: $80 \\cdot 0{,}45 = 36$ fő
- Egyik sem: $80 \\cdot 0{,}15 = 12$ fő

**2. Legalább az egyikre járók (unió):**
$$80 - 12 = 68\\text{ fő}$$

**3. Mindkettőre járók (metszet):**
$$52 + 36 - 68 = 20\\text{ fő}$$

**4. Csak az egyikre járók:**
$$68 - 20 = \\mathbf{48}\\text{ fő}$$
*(Ellenőrzés: csak sport $52 - 20 = 32$, csak zene $36 - 20 = 16$, együtt $32 + 16 = 48$.)*

*A 20 fő a mindkettőre járók száma, a 68 fő pedig az unió — a kérdés kifejezetten a „csak egyik” részre vonatkozott.*`
    }
  }
};
