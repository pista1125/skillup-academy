export default {
  id: 'M-A-27',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.5',
      thinkingSub: '2.3',
      title: 'L-alakú játszótér kerülete',
      difficulty: 4,
      scenario: 'Egy L-alakú játszótér hosszabb oldalait megmérték, és ráírták az ábrára. A két beugró oldal hossza kiszámolható a megadott méretekből.',
      question: 'Hány méter hosszú a játszótér **kerülete**?',
      visual: {
        type: 'figure',
        width: 10,
        height: 7,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1, 1],
              [9, 1],
              [9, 4],
              [5, 4],
              [5, 6],
              [1, 6]
            ],
            fill: '#dcfce7',
            stroke: '#166534'
          },
          {
            kind: 'dim',
            from: [9, 1],
            to: [1, 1],
            text: '8 m',
            offset: 0.5
          },
          {
            kind: 'dim',
            from: [1, 1],
            to: [1, 6],
            text: '5 m',
            offset: 0.6
          },
          {
            kind: 'dim',
            from: [1, 6],
            to: [5, 6],
            text: '4 m',
            offset: 0.45
          },
          {
            kind: 'dim',
            from: [9, 4],
            to: [9, 1],
            text: '3 m',
            offset: 0.6
          }
        ]
      },
      options: ['20 m', '24 m', '26 m', '32 m'],
      answer: '26 m',
      keywords: ['kerület', 'L-alakzat', 'összeadás'],
      solution: `Először számoljuk ki a két hiányzó oldalt:

- a vízszintes beugró: 8 − 4 = **4 m**
- a függőleges beugró: 5 − 3 = **2 m**

Most adjuk össze mind a 6 oldal hosszát:
8 + 5 + 4 + 2 + 4 + 3 = **26 m**.

*Vigyázz: a 20 m csak a négy megadott szám összege, a két beugró oldal is a kerület része!*`
    },
    6: {
      contentSub: '1.3.2',
      thinkingSub: '2.4',
      title: 'L-alakú udvar kerülete',
      difficulty: 4,
      scenario: 'Egy L-alakú iskolaudvar méretei az ábrán láthatók.',
      question: 'Mekkora a **kerülete**?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 12,
          h: 8
        },
        cut: {
          w: 5,
          h: 3
        },
        unit: 'm',
        label: 'Iskolaudvar'
      },
      options: ['32 m', '36 m', '40 m', '44 m'],
      answer: '40 m',
      keywords: ['kerület', 'L-alak'],
      solution: 'L-alak kerülete = külső téglalap kerülete (a belevágás nem változtatja): $2(12+8) = \\mathbf{40}$ m.'
    },
    8: {
      contentSub: '1.2.5',
      thinkingSub: '2.4',
      title: 'L alakú terasz burkolása és szegélyezése',
      difficulty: 5,
      scenario: 'Egy L alakú kerti terasz külső méretei **10 m × 7 m**, a kivágott sarok mérete **4 m × 3 m** (lásd az ábrát). A járólappal való burkolás **8 500 Ft/m²**, a terasz teljes külső kerülete mentén körbefutó szegélykő pedig **1 200 Ft/m**.',
      question: 'Mennyibe kerül összesen a burkolás és a szegélykő?',
      visual: {
        type: 'polygonL',
        outer: {
          w: 10,
          h: 7
        },
        cut: {
          w: 4,
          h: 3
        },
        unit: 'm'
      },
      options: ['493 000 Ft', '525 400 Ft', '533 800 Ft', '635 800 Ft'],
      answer: '533 800 Ft',
      keywords: ['L alak', 'terület', 'kerület', 'költségszámítás'],
      solution: `**Terület (burkolás):** a teljes téglalapból levonjuk a kivágott sarkot:
$$T = 10 \\cdot 7 - 4 \\cdot 3 = 70 - 12 = 58\\text{ m}^2$$
Burkolás költsége: $58 \\cdot 8500 = 493\\,000$ Ft.

**Kerület (szegélykő):** a kivágott sarok két oldala „kitolható” a téglalap oldalaihoz, így a kerület megegyezik a $10 \\times 7$ m-es téglalap kerületével:
$$K = 2 \\cdot (10 + 7) = 34\\text{ m}$$
Szegélykő költsége: $34 \\cdot 1200 = 40\\,800$ Ft.

**Összesen:** $493\\,000 + 40\\,800 = \\mathbf{533\\,800}$ Ft.

*A 635 800 Ft akkor jön ki, ha a kivágott sarkot elfelejtjük levonni a területből; a 493 000 Ft-ból pedig hiányzik a szegélykő.*`
    }
  }
};
