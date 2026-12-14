export default {
  id: 'S-K-44',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.8',
      thinkingSub: '3.2',
      title: 'Szakkörök a 4.b osztályban',
      difficulty: 6,
      scenario: 'A 4.b osztályba **28 tanuló** jár. **16-an** járnak úszásra, **13-an** járnak rajzszakkörre, és **5-en** egyikre sem járnak.',
      question: 'Hány tanuló jár **mindkét** szakkörre?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Úszás (16)',
            color: '#3b82f6'
          },
          {
            label: 'Rajz (13)',
            color: '#f59e0b'
          }
        ],
        regions: {
          onlyA: '',
          onlyB: '',
          both: '?',
          neither: 5
        },
        universe: 28
      },
      options: ['4 tanuló', '6 tanuló', '7 tanuló', '10 tanuló'],
      answer: '6 tanuló',
      keywords: ['Venn-diagram', 'halmazok', 'metszet'],
      solution: `Először számoljuk ki, hányan járnak **legalább az egyik** szakkörre:
28 − 5 = **23 tanuló**.

Ha összeadjuk az úszók és a rajzosok számát:
16 + 13 = **29 fő**.

Ez azért több 23-nál, mert a mindkét szakkörre járókat kétszer számoltuk:
29 − 23 = **6 tanuló** jár mindkettőre.

*Vigyázz: ha elfelejted levonni az 5 kívülit, 29 − 28 = 1-et kapsz, ami hibás!*`
    },
    6: {
      contentSub: '4.8',
      thinkingSub: '3.1',
      title: 'Könyv-film-zene — csak egyben',
      difficulty: 6,
      scenario: 'Egy diáknak az kérdezték, melyik kultúrális élményt élvezte. 80 fő közül: **Könyv 40**, **Film 50**, **Zene 35**; **K∩F = 20**, **K∩Z = 15**, **F∩Z = 18**, **mindhárom 8**.',
      question: 'Hányan **csak könyvet** szeretnek?',
      options: ['8', '13', '15', '20'],
      answer: '13',
      keywords: ['Venn', '3-halmaz'],
      solution: `**Csak könyv:** $|K| - |K \\cap F| - |K \\cap Z| + |K \\cap F \\cap Z|$

$= 40 - 20 - 15 + 8 = \\mathbf{13}$.

**A helyes válasz: 13.**`
    },
    8: {
      contentSub: '4.8',
      thinkingSub: '3.2',
      title: 'Nyári tábor — három foglalkozás',
      difficulty: 6,
      scenario: `Egy **45 fős** nyári táborban a táborozók sport (S), zene (Z) és programozás (P) foglalkozásokra jelentkezhettek. **5 fő** egyikre sem jár. A többiekről tudjuk:
- **S:** 22 fő, **Z:** 20 fő, **P:** 18 fő;
- **S és Z:** 9 fő, **S és P:** 8 fő, **Z és P:** 7 fő.`,
      question: 'Hány táborozó jár **mindhárom** foglalkozásra?',
      options: ['2 fő', '4 fő', '6 fő', '9 fő'],
      answer: '4 fő',
      keywords: ['halmazok', 'logikai szita', 'három halmaz'],
      solution: `Először határozzuk meg, hányan járnak a három foglalkozás közül **legalább egyre**:
$$|S \\cup Z \\cup P| = 45 - 5 = 40 \\text{ fő.}$$

Alkalmazzuk a három halmazra vonatkozó **logikai szita** formulát (jelölje $x$ a mindháromra járók számát):
$$|S \\cup Z \\cup P| = |S| + |Z| + |P| - |S \\cap Z| - |S \\cap P| - |Z \\cap P| + x$$
$$40 = 22 + 20 + 18 - (9 + 8 + 7) + x$$
$$40 = 60 - 24 + x = 36 + x \\implies x = \\mathbf{4} \\text{ fő.}$$

*A 9 fő akkor jön ki, ha elfelejtjük levonni az 5 főt, aki egyik foglalkozásra sem jár ($45 - 36 = 9$).*`
    }
  }
};
