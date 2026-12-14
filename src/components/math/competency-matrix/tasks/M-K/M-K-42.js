export default {
  id: 'M-K-42',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.4.2',
      thinkingSub: '3.2',
      title: 'Kisbuszok az osztálykirándulásra',
      difficulty: 5,
      scenario: 'Az osztálykirándulásra a 4.a-ból **26 gyerek**, a 4.b-ből **24 gyerek** és **4 tanár** utazik. Egy kisbuszban legfeljebb **16 utas** fér el.',
      question: 'Legalább hány kisbuszt kell bérelni, és hány **üres hely** marad összesen?',
      visual: {
        type: 'table',
        caption: 'Kirándulás résztvevői',
        headers: ['Csoport', 'Létszám'],
        rows: [
          ['4.a osztály', '26 fő'],
          ['4.b osztály', '24 fő'],
          ['Kísérő tanárok', '4 fő']
        ]
      },
      options: [
        '3 kisbusz, 6 üres hely',
        '4 kisbusz, 6 üres hely',
        '4 kisbusz, 10 üres hely',
        '4 kisbusz, 14 üres hely'
      ],
      answer: '4 kisbusz, 10 üres hely',
      keywords: ['maradékos osztás', 'felfelé kerekítés', 'kirándulás'],
      solution: `Összes utas száma:
26 + 24 + 4 = **54 fő**.

Osszuk el 16-tal:
3 · 16 = 48, és 54 − 48 = 6 fő marad.
Mivel a maradék 6 utasnak is kell busz, legalább **4 kisbuszt** kell bérelni.

A 4 kisbuszban összesen 4 · 16 = **64 hely** van, így ennyi hely marad üresen:
64 − 54 = **10 üres hely**.

*Vigyázz: a 6 a maradék utasok száma az utolsó buszban, nem az üres helyeké!*`
    },
    6: {
      contentSub: '1.2.5',
      thinkingSub: '3.2',
      title: 'Pitagorasz — létra a fal mellett',
      difficulty: 6,
      scenario: 'Egy **5 m hosszú létra** a faltól **3 m**-re áll a talajon.',
      question: 'Milyen **magasan** éri el a falat a létra teteje?',
      visual: {
        type: 'formula',
        formula: 'a² + b² = c²',
        variables: [
          {
            name: 'a',
            desc: 'fal felőli szár'
          },
          {
            name: 'b',
            desc: '3 m talaj'
          },
          {
            name: 'c',
            desc: '5 m létra'
          }
        ]
      },
      options: ['3 m', '4 m', '4,5 m', '5 m'],
      answer: '4 m',
      keywords: ['Pitagorasz', 'derékszögű háromszög'],
      solution: `$a^2 + 3^2 = 5^2$

$a^2 = 25 - 9 = 16 \\Rightarrow a = \\mathbf{4}$ m.`
    },
    8: {
      contentSub: '1.2.4',
      thinkingSub: '3.2',
      title: 'Tájfutó útvonal méretarányos térképen',
      difficulty: 6,
      scenario: 'Egy **1 : 25 000** méretarányú tájfutó-térképen az $A$ ponttól a $B$ pontig **6 cm** keletre, majd $B$-től $C$-ig **8 cm** északra vezet a kijelölt turistaút. Egy tájfutó választhat: a turistaúton **12 km/h** átlagsebességgel tud futni, míg a nehezebb terepen, $A$-ból $C$-be toronyiránt csak **10 km/h** sebességgel halad.',
      question: 'Hogyan alakul a toronyiránt megtett út ideje a kijelölt turistaúthoz képest?',
      visual: {
        type: 'figure',
        width: 10,
        height: 6.4,
        shapes: [
          {
            kind: 'line',
            from: [2.4, 1],
            to: [6, 1],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'line',
            from: [6, 1],
            to: [6, 5.8],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'line',
            from: [2.4, 1],
            to: [6, 5.8],
            color: '#ef4444',
            dashed: true,
            width: 2.2
          },
          {
            kind: 'rightAngle',
            at: [6, 1],
            d1: [-1, 0],
            d2: [0, 1]
          },
          {
            kind: 'point',
            at: [2.4, 1],
            label: 'A',
            color: '#0f172a'
          },
          {
            kind: 'point',
            at: [6, 1],
            label: 'B',
            color: '#0f172a'
          },
          {
            kind: 'point',
            at: [6, 5.8],
            label: 'C',
            color: '#0f172a'
          },
          {
            kind: 'dim',
            from: [2.4, 1],
            to: [6, 1],
            text: '6 cm',
            offset: -0.5
          },
          {
            kind: 'dim',
            from: [6, 1],
            to: [6, 5.8],
            text: '8 cm',
            offset: -0.7
          },
          {
            kind: 'text',
            at: [8.4, 5.4],
            text: '1 : 25 000',
            size: 13,
            color: '#475569'
          }
        ]
      },
      options: [
        '2,5 perccel gyorsabb toronyiránt',
        '5 perccel gyorsabb toronyiránt',
        '2,5 perccel lassabb toronyiránt',
        'Pontosan ugyanannyi idő'
      ],
      answer: '2,5 perccel gyorsabb toronyiránt',
      keywords: ['méretarány', 'Pitagorasz-tétel', 'sebesség'],
      solution: `**1. Méretarány:** $1\\text{ cm}$ a térképen $25\\,000\\text{ cm} = 250\\text{ m} = 0{,}25\\text{ km}$ a valóságban.

**2. Kijelölt turistaút ($A \\to B \\to C$):**
- Térképen: $6 + 8 = 14\\text{ cm}$, valóságban: $14 \\cdot 0{,}25 = 3{,}5\\text{ km}$.
- Menetidő 12 km/h-val: $\\dfrac{3{,}5}{12}\\text{ óra} = \\dfrac{3{,}5}{12} \\cdot 60 = 17{,}5\\text{ perc}$.

**3. Toronyiránt ($A \\to C$):**
- Pitagorasz-tétellel: $\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ cm}$, valóságban: $10 \\cdot 0{,}25 = 2{,}5\\text{ km}$.
- Menetidő 10 km/h-val: $\\dfrac{2{,}5}{10}\\text{ óra} = 0{,}25\\text{ óra} = 15\\text{ perc}$.

**Különbség:** $17{,}5 - 15 = \\mathbf{2{,}5\\text{ perccel gyorsabb}}$ toronyiránt.

*Az 5 perc akkor adódik, ha mindkét úton 12 km/h sebességgel számolunk ($1\\text{ km} : 12\\text{ km/h} = 5\\text{ perc}$).*`
    }
  }
};
