export default {
  id: 'M-A-08',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.5',
      thinkingSub: '2.3',
      title: 'L alakú udvar füvesítése',
      difficulty: 5,
      scenario: 'Az ábrán egy L alakú iskolaudvar méretei láthatók. Szeretnénk kiszámolni, mekkora a **területe**.',
      question: 'Hány négyzetméter az udvar területe?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 10,
          h: 8
        },
        cut: {
          w: 4,
          h: 3
        },
        unit: 'm'
      },
      options: ['56 m²', '60 m²', '68 m²', '80 m²'],
      answer: '68 m²',
      keywords: ['terület', 'L alak', 'darabolás'],
      solution: `Egészítsük ki az udvart egy nagy téglalappá, majd vonjuk ki a hiányzó sarkot!

- A nagy téglalap területe: 10 · 8 = **80 m²**.
- A kivágott sarok szélessége 4 m, magassága pedig 8 − 5 = **3 m**.
- A kivágott rész területe: 4 · 3 = **12 m²**.

Az udvar területe: 80 − 12 = **68 m²**.

*Vigyázz: a 80 m² a teljes téglalap, abból még le kell vonni a hiányzó részt!*`
    },
    6: {
      contentSub: '1.2.5',
      thinkingSub: '2.3',
      title: 'L-alakú kert',
      difficulty: 5,
      scenario: 'A kertész egy **L-alakú** virágágyást szeretne kialakítani az ábra szerinti méretekkel.',
      question: 'Mekkora a virágágyás területe?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 8,
          h: 6
        },
        cut: {
          w: 3,
          h: 3
        },
        unit: 'm'
      },
      options: ['30 m²', '39 m²', '42 m²', '48 m²'],
      answer: '39 m²',
      keywords: ['terület', 'összetett alakzat'],
      solution: `**Terület számítása kivágással:**

1. A **befoglaló téglalap** területe: $8 \\cdot 6 = 48$ m².
2. A **kivágott** rész területe: $3 \\cdot 3 = 9$ m².
3. L-alak területe: $48 - 9 = \\mathbf{39}$ m².`
    },
    8: {
      contentSub: '1.2.5',
      thinkingSub: '2.4',
      title: 'L alakú terasz burkolása',
      difficulty: 6,
      scenario: 'Egy L alakú teraszt (méretei az ábrán) **40 cm × 40 cm**-es térkövekkel burkolnak. A vágások miatt a pontos területhez képest **10%-kal több** térkövet rendelnek (szükség esetén felfelé kerekítve egész darabra).',
      question: 'Hány darab térkövet kell rendelni?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 10,
          h: 6
        },
        cut: {
          w: 4,
          h: 2
        },
        unit: 'm'
      },
      options: ['325 db', '357 db', '358 db', '413 db'],
      answer: '358 db',
      keywords: ['L alakú terület', 'százalékos növelés', 'felfelé kerekítés'],
      solution: `**Terasz területe:**
$T = 10 \\cdot 6 - 4 \\cdot 2 = 60 - 8 = 52\\text{ m}^2$.

**Egy térkő területe:** $0{,}4 \\cdot 0{,}4 = 0{,}16\\text{ m}^2$.

**Pontos darabszám:** $52 : 0{,}16 = 325$ db.

**10% vágási ráhagyással:** $325 \\cdot 1{,}1 = 357{,}5 \\to \\mathbf{358}$ db (felfelé kerekítve).

*A 325 db a ráhagyás nélküli darabszám, a 357 db lefelé kerekítés, a 413 db pedig akkor adódik, ha elfelejtjük levonni a kivágott 4 × 2 m-es részt.*`
    }
  }
};
