export default {
  id: 'M-T-04',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.3',
      thinkingSub: '1.5',
      title: 'Hosszúságok átváltása',
      difficulty: 2,
      scenario: 'Zoli négy hosszúságot próbált átváltani a füzetében.',
      question: 'Melyik átváltás **IGAZ**?',
      visual: {
        type: 'table',
        caption: 'Zoli jegyzetei',
        headers: ['Jel', 'Átváltás'],
        rows: [
          ['A', '2 m = 20 cm'],
          ['B', '3 dm = 30 cm'],
          ['C', '4 cm = 400 mm'],
          ['D', '1 km = 100 m']
        ]
      },
      options: ['2 m = 20 cm', '3 dm = 30 cm', '4 cm = 400 mm', '1 km = 100 m'],
      answer: '3 dm = 30 cm',
      keywords: ['mértékegység-átváltás', 'hosszúság', 'deciméter'],
      solution: `1 dm = 10 cm, ezért **3 dm = 3 · 10 = 30 cm** — ez igaz!

*A többi hibás: 2 m = 200 cm, 4 cm = 40 mm, 1 km = 1000 m.*`
    },
    6: {
      contentSub: '1.3.3',
      thinkingSub: '1.5',
      title: 'Mértékegység-átváltás',
      difficulty: 2,
      scenario: 'Az alábbi táblázat néhány mért értéket tartalmaz különböző mértékegységekben.',
      question: 'Melyik állítás **IGAZ**?',
      visual: {
        type: 'table',
        caption: 'Mennyiségek',
        headers: ['Jel', 'Érték'],
        rows: [
          ['A', '2500 g'],
          ['B', '3 kg'],
          ['C', '0,5 t'],
          ['D', '1500 g']
        ]
      },
      options: ['A > B', 'B < D', 'C = 500 kg', 'A = B'],
      answer: 'C = 500 kg',
      keywords: ['mértékegység-átváltás', 'tömeg'],
      solution: `**Átváltás közös egységre (kg):**

- A: $2500$ g = $2{,}5$ kg
- B: $3$ kg
- C: $0{,}5$ t = $500$ kg
- D: $1500$ g = $1{,}5$ kg

Tehát **C = 500 kg igaz**, a többi állítás hamis.`
    },
    8: {
      contentSub: '1.3.3',
      thinkingSub: '1.5',
      title: 'Sebesség átváltása',
      difficulty: 2,
      scenario: 'A táblázat három közlekedési mód átlagsebességét mutatja km/h-ban. Tudjuk, hogy $1\\text{ m/s} = 3{,}6\\text{ km/h}$.',
      question: 'Hány m/s a kerékpár sebessége?',
      visual: {
        type: 'table',
        caption: 'Átlagsebességek',
        headers: ['Közlekedési mód', 'Sebesség (km/h)'],
        rows: [
          ['Gyaloglás', '5,4'],
          ['Kerékpár', '21,6'],
          ['Elektromos roller', '36,0']
        ]
      },
      options: ['6 m/s', '7,2 m/s', '10 m/s', '77,76 m/s'],
      answer: '6 m/s',
      keywords: ['mértékegység-átváltás', 'sebesség', 'km/h', 'm/s'],
      solution: `A $\\text{km/h}$-ról $\\text{m/s}$-ra való átváltáshoz $3{,}6$-del osztunk:

$21{,}6 : 3{,}6 = 216 : 36 = \\mathbf{6}\\text{ m/s}$.

*A 77,76 m/s akkor jönne ki, ha osztás helyett szoroznánk 3,6-del.*`
    }
  }
};
