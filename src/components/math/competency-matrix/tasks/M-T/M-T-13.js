export default {
  id: 'M-T-13',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.1.2',
      thinkingSub: '1.2',
      title: 'Pontszámok 300 és 400 között',
      difficulty: 2,
      scenario: 'Egy társasjátékban **300 és 400 pont közötti** eredményért jár ezüstérem.',
      question: 'Melyik pontszám ér ezüstérmet?',
      visual: {
        type: 'numberLine',
        min: 200,
        max: 500,
        divisions: 3,
        labelEvery: 1,
        points: [
          {
            x: 350,
            label: 'Ezüst'
          }
        ]
      },
      options: ['298 pont', '345 pont', '402 pont', '435 pont'],
      answer: '345 pont',
      keywords: ['intervallum', 'számegyenes', 'összehasonlítás'],
      solution: `A 300-nál nagyobb és 400-nál kisebb számot keressük.

300 < **345** < 400, tehát a **345 pont** ér ezüstérmet.`
    },
    6: {
      contentSub: '1.1.2',
      thinkingSub: '1.2',
      title: 'Intervallumba eső szám',
      difficulty: 2,
      scenario: 'A számegyenesen bejelöltük a **2 és 5 közötti zárt intervallumot**.',
      question: 'Melyik szám esik a bejelölt **$[2;\\,5]$** intervallumba?',
      visual: {
        type: 'numberLine',
        min: 0,
        max: 8,
        divisions: 8,
        points: [
          {
            x: 2,
            label: 'bal'
          },
          {
            x: 5,
            label: 'jobb'
          },
          {
            x: 3.5,
            label: '?'
          }
        ]
      },
      options: ['1,5', '3,5', '5,5', '6,0'],
      answer: '3,5',
      keywords: ['intervallum', 'számegyenes'],
      solution: `**Intervallum-ellenőrzés:**

A $[2;\\,5]$ zárt intervallum azt jelenti, hogy $2 \\le x \\le 5$.

- $1{,}5 < 2$ → nem benne.
- $3{,}5$ → $2 \\le 3{,}5 \\le 5$ ✓
- $5{,}5 > 5$ → nem benne.
- $6{,}0 > 5$ → nem benne.

**A helyes válasz: 3,5.**`
    },
    8: {
      contentSub: '1.1.2',
      thinkingSub: '1.2',
      title: 'Intervallumba eső racionális szám',
      difficulty: 2,
      scenario: 'A −1,5 és a −0,8 közötti nyílt intervallumba eső számokat vizsgáljuk a számegyenesen.',
      question: 'Az alábbiak közül melyik szám esik a **−1,5** és **−0,8** közé?',
      visual: {
        type: 'numberLine',
        min: -2,
        max: 0,
        divisions: 10,
        labelEvery: 5,
        points: []
      },
      options: ['−1,25', '−1,6', '−0,75', '−0,5'],
      answer: '−1,25',
      keywords: ['intervallum', 'negatív számok', 'összehasonlítás'],
      solution: `A keresett számra igaznak kell lennie, hogy $-1{,}5 < x < -0{,}8$.

Negatív számoknál a nagyobb abszolút értékű szám a kisebb:
- $-1{,}6 < -1{,}5$ (balra esik),
- $-0{,}75 > -0{,}8$ és $-0{,}5 > -0{,}8$ (jobbra esnek),
- $-1{,}5 < \\mathbf{-1{,}25} < -0{,}8$ (az intervallumba esik).`
    }
  }
};
