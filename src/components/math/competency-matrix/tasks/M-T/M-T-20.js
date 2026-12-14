export default {
  id: 'M-T-20',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.1.1',
      thinkingSub: '1.2',
      title: 'Számegyenes 1000-ig',
      difficulty: 3,
      scenario: 'A számegyenesen 0 és 1000 között **5 egyenlő részre** osztottuk a szakaszt.',
      question: 'Melyik pont jelöli a **600**-at?',
      visual: {
        type: 'numberLine',
        min: 0,
        max: 1000,
        divisions: 5,
        labelEvery: 5,
        points: [
          {
            x: 200,
            label: 'A'
          },
          {
            x: 400,
            label: 'B'
          },
          {
            x: 600,
            label: 'C'
          },
          {
            x: 800,
            label: 'D'
          }
        ]
      },
      options: ['A', 'B', 'C', 'D'],
      answer: 'C',
      keywords: ['számegyenes', 'ezres számkör', 'beosztás'],
      solution: `Egy beosztás értéke: 1000 : 5 = **200**.

A pontok sorban: A = 200, B = 400, **C = 600**, D = 800.`
    },
    6: {
      contentSub: '1.1.1',
      thinkingSub: '1.2',
      title: 'Számegyenes — 2/5',
      difficulty: 2,
      scenario: 'A számegyenesen 0 és 1 között 5 egyenlő részre osztottuk a szakaszt.',
      question: 'Melyik pont jelöli a(z) $\\tfrac{2}{5}$-ot?',
      visual: {
        type: 'numberLine',
        min: 0,
        max: 1,
        divisions: 5,
        points: [
          {
            x: 0.2,
            label: 'A'
          },
          {
            x: 0.4,
            label: 'B'
          },
          {
            x: 0.6,
            label: 'C'
          }
        ]
      },
      options: ['A', 'B', 'C'],
      answer: 'B',
      keywords: ['számegyenes', 'tört'],
      solution: `Az $\\tfrac{2/5}$ = 0,40 — a **2.** osztáspont.

**B pont.**`
    },
    8: {
      contentSub: '1.2.5',
      thinkingSub: '1.4',
      title: 'Henger alakú esővízgyűjtő',
      difficulty: 3,
      scenario: 'Egy henger alakú esővízgyűjtő hordó alapkörének sugara **r = 5 dm**, magassága **m = 10 dm**. Számolj $\\pi \\approx 3{,}14$ értékkel!',
      question: 'Hány liter víz fér a hordóba, ha színültig megtelik?',
      visual: {
        type: 'cylinder',
        rLabel: 'r = 5 dm',
        hLabel: 'm = 10 dm',
        label: 'Esővízgyűjtő hordó'
      },
      options: ['785 liter', '314 liter', '157 liter', '1 570 liter'],
      answer: '785 liter',
      keywords: ['henger', 'térfogat', 'liter'],
      solution: `A henger térfogata $V = r^2 \\cdot \\pi \\cdot m$:

$V = 5^2 \\cdot 3{,}14 \\cdot 10 = 25 \\cdot 31{,}4 = \\mathbf{785}\\text{ dm}^3$.

Mivel $1\\text{ dm}^3 = 1\\text{ liter}$, a hordóba **785 liter** víz fér.

*A 314 liter akkor jönne ki, ha $r^2$ helyett $2r$-rel szoroznánk (kerületképlet).*`
    }
  }
};
