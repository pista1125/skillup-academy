export default {
  id: 'H-T-42',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Úszóbérletek ára',
      difficulty: 1,
      scenario: 'Négy különböző havi úszóbérlet árát látod az árlistán.',
      question: 'Melyik bérlet a **legolcsóbb**?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Kezdő',
            price: '4 800 Ft'
          },
          {
            label: 'Haladó',
            price: '6 200 Ft'
          },
          {
            label: 'Családi',
            price: '8 500 Ft'
          },
          {
            label: 'Diák',
            price: '3 900 Ft'
          }
        ],
        currency: 'Ft'
      },
      options: ['Kezdő', 'Haladó', 'Családi', 'Diák'],
      answer: 'Diák',
      keywords: ['árlista', 'összehasonlítás', 'leolvasás'],
      solution: 'A legkisebb összeg **3 900 Ft**, amely a **Diák** bérlet ára.'
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Internetcsomagok — díjak',
      difficulty: 3,
      scenario: 'Négy szolgáltató havi internet-előfizetési díját összehasonlítjuk.',
      question: 'Melyik csomag a **legolcsóbb**?',
      visual: {
        type: 'priceTag',
        items: [
          {
            name: 'Start',
            price: '4990 Ft'
          },
          {
            name: 'Family',
            price: '6490 Ft'
          },
          {
            name: 'Basic',
            price: '3990 Ft'
          },
          {
            name: 'Pro',
            price: '7990 Ft'
          }
        ]
      },
      options: ['Start', 'Family', 'Basic', 'Pro'],
      answer: 'Basic',
      keywords: ['összehasonlítás', 'ár'],
      solution: 'A legalacsonyabb díj: **Basic — 3990 Ft**.'
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Mobilnet-csomag választása',
      difficulty: 4,
      scenario: `Kristóf új mobil-előfizetést választ a táblázat négy csomagja közül. Mindhárom alábbi feltételének teljesülnie kell:
- a havidíj legfeljebb **4 500 Ft** legyen,
- legalább **15 GB** adatforgalmat tartalmazzon,
- a lebeszélhető idő legalább **100 perc** legyen.`,
      question: 'Melyik díjcsomag felel meg Kristóf mindhárom feltételének?',
      visual: {
        type: 'table',
        caption: 'Mobil-előfizetési csomagok',
        headers: ['Jellemző', 'Start', 'Plusz', 'NetMax', 'Komfort'],
        rows: [
          ['Havidíj (Ft)', '3 900', '4 800', '4 300', '4 400'],
          ['Adatforgalom', '12 GB', '20 GB', '25 GB', '18 GB'],
          ['Beszédidő', '150 perc', '120 perc', '80 perc', '100 perc'],
          ['SMS', '50 db', '100 db', '20 db', '40 db']
        ]
      },
      options: ['Start', 'Plusz', 'NetMax', 'Komfort'],
      answer: 'Komfort',
      keywords: ['táblázat', 'adatleolvasás', 'több feltétel'],
      solution: `Ellenőrizzük sorban a csomagokat:
- **Start:** adatforgalma $12 < 15$ GB — kiesik.
- **Plusz:** havidíja $4800 > 4500$ Ft — kiesik.
- **NetMax:** beszédideje $80 < 100$ perc — kiesik.
- **Komfort:** $4400 \\le 4500$ Ft, $18 \\ge 15$ GB, $100 \\ge 100$ perc — **mindhárom feltétel teljesül**.

*A „legalább 100 perc” feltételnek a pontosan 100 perc is megfelel.*`
    }
  }
};
