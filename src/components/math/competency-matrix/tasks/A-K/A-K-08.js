export default {
  id: 'A-K-08',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.2.1',
      thinkingSub: '3.2',
      title: 'Mennyi hiányzik a nagy kockához?',
      difficulty: 6,
      scenario: 'Gergő egyforma kis kockákból lépcsős építményt rakott. Szeretné kiegészíteni egy teljes, **3 × 3 × 3-as** nagy kockává.',
      question: 'Hány kis kockát kell még **hozzátennie**?',
      visual: {
        type: 'cubeStack',
        heights: [
          [3, 3, 2],
          [2, 2, 1],
          [1, 1, 0]
        ],
        front: true
      },
      options: ['9', '12', '15', '27'],
      answer: '12',
      keywords: ['egységkocka', 'kiegészítés', 'kocka'],
      solution: `Először számoljuk meg, hány kocka van már az építményben soronként!

- hátsó sor: 3 + 3 + 2 = 8 kocka
- középső sor: 2 + 2 + 1 = 5 kocka
- első sor: 1 + 1 + 0 = 2 kocka

Most összesen: 8 + 5 + 2 = **15 kocka** van kész.

Egy teljes 3 × 3 × 3-as nagy kockában 3 · 3 · 3 = **27 kocka** van.

Hiányzik még: 27 − 15 = **12 kocka**.

*Vigyázz: a 15 a már meglévő kockák száma, a kérdés a hiányzókat kérdezi!*`
    },
    6: {
      contentSub: '3.2.4',
      thinkingSub: '3.3',
      title: 'Lépcsős építmény térfogata',
      difficulty: 7,
      scenario: 'Egy gyerek **1 cm élű kockákból** lépcsős építményt rak. Az alsó sor $3 \\times 3 = 9$ kocka, a középső sor $2 \\times 2 = 4$ kocka, a legfelső sor $1 \\times 1 = 1$ kocka — mindegyik középre igazítva.',
      question: 'Mekkora az építmény **térfogata**, és hány kocka **látszik kívülről** (alja + oldal + teteje)?',
      visual: {
        type: 'bigCube',
        n: 3,
        highlight: 'steps'
      },
      answer: 'V = 14 cm³; minden (14) kocka kívülről látszik',
      keywords: ['térfogat', 'kockaépítmény', 'nézet'],
      solution: `**Térfogat:**

1. $V = 9 + 4 + 1 = \\mathbf{14}$ cm³.

**Látható kockák:**

2. Az építmény lépcsős, így **minden kocka érinti a külső felszínt** — egyik sincs teljesen beágyazva, mert az alsó-középső és középső-felső emelet nem fedi el őket oldalról.
3. Kívülről látható kockák száma: $\\mathbf{14}$ (azaz mind).`
    },
    8: {
      contentSub: '3.2.2',
      thinkingSub: '3.2',
      title: 'Kockatorony kiegészítése téglatestté',
      difficulty: 6,
      scenario: 'Az ábrán látható építményt **2 cm** élű fakockákból ragasztották össze (a rejtett alsó helyeken minden oszlop végig tömör). Az építményt további 2 cm-es fakockákkal szeretnék kiegészíteni a **legkisebb befoglaló téglatestté**.',
      question: 'Hány $\\text{cm}^3$ a kiegészítéshez szükséges (hiányzó) kockák össztérfogata?',
      visual: {
        type: 'cubeStack',
        heights: [
          [3, 2, 1],
          [2, 1, 1],
          [1, 1, 0]
        ],
        front: true,
        label: '1 kis kocka éle: 2 cm'
      },
      options: ['15 cm³', '30 cm³', '96 cm³', '120 cm³'],
      answer: '120 cm³',
      keywords: ['befoglaló test', 'kockaépítmény', 'térfogat'],
      solution: `**Meglévő kockák száma** soronként (hátulról előre):
- hátsó sor: $3 + 2 + 1 = 6$ db,
- középső sor: $2 + 1 + 1 = 4$ db,
- első sor: $1 + 1 + 0 = 2$ db.
Összesen $6 + 4 + 2 = 12$ db kocka.

**Legkisebb befoglaló téglatest:** $3 \\times 3 \\times 3 = 27$ db kocka.

**Hiányzó kockák:** $27 - 12 = 15$ db.

**Egy kis kocka térfogata:** $2^3 = 8\\text{ cm}^3$.

**Hiányzó térfogat:** $15 \\cdot 8 = \\mathbf{120\\text{ cm}^3}$.

*A 15 cm³ a darabszámot tekinti térfogatnak, a 30 cm³ csak 2-vel szoroz 8 helyett, a 96 cm³ pedig a meglévő 12 kocka térfogata.*`
    }
  }
};
