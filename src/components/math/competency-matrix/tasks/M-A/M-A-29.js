export default {
  id: 'M-A-29',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '2.4',
      title: 'Jegyek a bábszínházba',
      difficulty: 5,
      scenario: 'A bábszínház előadására a teljes árú jegy **1200 Ft**, a gyerekjegy pedig ennek pontosan a **fele**. Egy csoport **4 teljes árú** és **8 gyerekjegyet** vásárolt.',
      question: 'Mennyit fizetett összesen a csoport?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Teljes árú jegy',
            price: '1200 Ft'
          },
          {
            label: 'Gyerekjegy',
            price: 'félár'
          }
        ]
      },
      options: ['7200 Ft', '8400 Ft', '9600 Ft', '9900 Ft'],
      answer: '9600 Ft',
      keywords: ['vásárlás', 'felezés', 'szorzás'],
      solution: `Először számoljuk ki egy gyerekjegy árát:

- 1 gyerekjegy: 1200 : 2 = **600 Ft**
- 4 teljes árú jegy: 4 · 1200 = **4800 Ft**
- 8 gyerekjegy: 8 · 600 = **4800 Ft**

Összesen: 4800 + 4800 = **9600 Ft**.`
    },
    6: {
      contentSub: '1.2.4',
      thinkingSub: '2.3',
      title: 'Mozi — jegybevétel',
      difficulty: 4,
      scenario: 'A moziban egy filmre **180 jegyet** adtak el **1800 Ft** darabáron. A jegyek **40%-a félárú** volt (900 Ft).',
      question: 'Mennyi volt a **teljes bevétel**?',
      visual: {
        type: 'table',
        caption: 'Jegyeladás',
        headers: ['Kategória', 'Db', 'Ár'],
        rows: [
          ['Teljes árú', '108', '1800 Ft'],
          ['Félárú', '72', '900 Ft']
        ]
      },
      options: ['226 800 Ft', '248 400 Ft', '259 200 Ft', '324 000 Ft'],
      answer: '259 200 Ft',
      keywords: ['százalék', 'mozi', 'bevétel'],
      solution: `Félárúak: $180 \\cdot 0{,}4 = 72$ db; teljes árúak: $108$ db.

Bevétel: $108 \\cdot 1800 + 72 \\cdot 900 = 194400 + 64800 = \\mathbf{259\\,200}$ Ft.`
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '2.4',
      title: 'Szobabútorok kiválasztása — falhossz és keret',
      difficulty: 5,
      scenario: 'Peti szobájában egy **360 cm** hosszú fal mellé szeretne új bútorokat állítani egymás mellé, és legfeljebb **620 zed** áll rendelkezésére. A táblázat a választható bútorelemeket mutatja.',
      question: 'Melyik összeállítás fér el a 360 cm-es fal mentén ÉS marad a 620 zedes kereten belül?',
      visual: {
        type: 'table',
        caption: 'Választható bútorelemek',
        headers: ['Bútorelem', 'Hosszúság', 'Ár'],
        rows: [
          ['Íróasztal', '140 cm', '250 zed'],
          ['Könyvespolc', '80 cm', '115 zed'],
          ['Szekrény', '100 cm', '195 zed'],
          ['Komód', '90 cm', '165 zed']
        ]
      },
      options: [
        '1 íróasztal, 1 szekrény, 1 komód',
        '1 íróasztal, 2 szekrény',
        '1 íróasztal, 3 könyvespolc',
        '2 szekrény, 1 komód, 1 könyvespolc'
      ],
      answer: '1 íróasztal, 1 szekrény, 1 komód',
      keywords: ['műveletsor', 'táblázat', 'két feltétel', 'költségkeret'],
      solution: `Ellenőrizzük mindkét feltételt (hossz $\\le 360$ cm, ár $\\le 620$ zed):

- **1 íróasztal, 1 szekrény, 1 komód:**
  $140 + 100 + 90 = 330\\text{ cm} \\le 360\\text{ cm}$,
  $250 + 195 + 165 = 610\\text{ zed} \\le 620\\text{ zed}$ → **mindkét feltétel teljesül!**
- **1 íróasztal, 2 szekrény:** $340$ cm (jó), de $250 + 2 \\cdot 195 = 640$ zed (túl drága).
- **1 íróasztal, 3 könyvespolc:** $250 + 3 \\cdot 115 = 595$ zed (jó), de $140 + 3 \\cdot 80 = 380$ cm (nem fér el).
- **2 szekrény, 1 komód, 1 könyvespolc:** $370$ cm és $670$ zed (egyik sem jó).

*A leggyakoribb hiba, ha csak az árat vagy csak a falhosszt ellenőrizzük.*`
    }
  }
};
