export default {
  id: 'M-K-13',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Rollerre gyűjtött 500 Ft-osok',
      difficulty: 5,
      scenario: 'Ádám egy **9 500 Ft-os** rollerre gyűjt. Az oszlopdiagram mutatja, hány darab **500 Ft-ost** tett félre 4 hónap alatt. A nagypapája megígérte, hogy még **1 000 Ft**-ot ad hozzá.',
      question: 'Hány **500 Ft-os** hiányzik még Ádámnak a rollerhez?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Január',
            value: 3,
            color: '#3b82f6'
          },
          {
            label: 'Február',
            value: 4,
            color: '#3b82f6'
          },
          {
            label: 'Március',
            value: 2,
            color: '#3b82f6'
          },
          {
            label: 'Április',
            value: 5,
            color: '#3b82f6'
          }
        ],
        yMax: 6,
        yLabel: '500 Ft-os (db)'
      },
      options: ['2 db 500 Ft-os', '3 db 500 Ft-os', '5 db 500 Ft-os', '14 db 500 Ft-os'],
      answer: '3 db 500 Ft-os',
      keywords: ['oszlopdiagram', 'pénz', 'hiányzó összeg'],
      solution: `1. Összegyűjtött 500 Ft-osok: 3 + 4 + 2 + 5 = **14 db**.
2. Ez forintban: 14 · 500 = **7 000 Ft**.
3. A nagypapa pénzével együtt: 7 000 + 1 000 = **8 000 Ft**.
4. Még hiányzik: 9 500 − 8 000 = **1 500 Ft**, ami 1 500 : 500 = **3 db 500 Ft-os**.

*Vigyázz: az 5 db 500 Ft-os akkor jön ki, ha elfelejted hozzáadni a nagypapa 1 000 Ft-ját!*`
    },
    6: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Családi költségvetés — havi mérleg',
      difficulty: 6,
      scenario: 'Egy család havi **bevétele 580 000 Ft**. Kiadások: lakbér 180 000, rezsi 45 000, élelmiszer 120 000, egyéb 90 000 Ft.',
      question: 'Mennyi a havi **megtakarítás**?',
      visual: {
        type: 'pieChart',
        caption: 'Havi kiadások arányai',
        slices: [
          {
            label: 'Lakbér',
            value: 180000
          },
          {
            label: 'Rezsi',
            value: 45000
          },
          {
            label: 'Élelmiszer',
            value: 120000
          },
          {
            label: 'Egyéb',
            value: 90000
          },
          {
            label: 'Megtakarítás',
            value: 145000
          }
        ]
      },
      options: ['125 000 Ft', '145 000 Ft', '155 000 Ft', '175 000 Ft'],
      answer: '145 000 Ft',
      keywords: ['összeadás', 'kivonás', 'család'],
      solution: `Kiadás: $180000 + 45000 + 120000 + 90000 = 435\\,000$ Ft.

Megtakarítás: $580000 - 435000 = \\mathbf{145\\,000}$ Ft.`
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '3.2',
      title: 'Családi költségvetés — drágulás hatása',
      difficulty: 5,
      scenario: 'A Kovács család havi nettó bevétele **600 000 Ft**, amelynek elosztását a kördiagram mutatja. A következő hónaptól a **Lakhatás és rezsi** kiadása **15%-kal**, az **Élelmiszer** kiadása **10%-kal** emelkedik, míg a bevétel és a többi kiadás változatlan marad. A többletköltséget a megtakarításból fedezik.',
      question: 'Hány forint marad havonta megtakarításra az emelkedés után?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Lakhatás, rezsi (35%)',
            value: 35,
            color: '#2563eb'
          },
          {
            label: 'Élelmiszer (30%)',
            value: 30,
            color: '#16a34a'
          },
          {
            label: 'Közlekedés (15%)',
            value: 15,
            color: '#f59e0b'
          },
          {
            label: 'Egyéb (10%)',
            value: 10,
            color: '#8b5cf6'
          },
          {
            label: 'Megtakarítás (10%)',
            value: 10,
            color: '#06b6d4'
          }
        ]
      },
      options: ['10 500 Ft', '28 500 Ft', '42 000 Ft', '45 000 Ft'],
      answer: '10 500 Ft',
      keywords: ['kördiagram', 'százalékszámítás', 'költségvetés'],
      solution: `Számítsuk ki az érintett tételeket forintban:
- **Lakhatás és rezsi:** $600\\,000 \\cdot 0{,}35 = 210\\,000$ Ft.
  Ennek $+15\\%$-os növekedése: $210\\,000 \\cdot 0{,}15 = 31\\,500$ Ft.
- **Élelmiszer:** $600\\,000 \\cdot 0{,}30 = 180\\,000$ Ft.
  Ennek $+10\\%$-os növekedése: $180\\,000 \\cdot 0{,}10 = 18\\,000$ Ft.
- **Eredeti megtakarítás:** $600\\,000 \\cdot 0{,}10 = 60\\,000$ Ft.

Az összes többletköltség $31\\,500 + 18\\,000 = 49\\,500$ Ft, így a megmaradó megtakarítás:
$$60\\,000 - 49\\,500 = \\mathbf{10\\,500 \\text{ Ft.}}$$

*A 45 000 Ft akkor jönne ki, ha a megtakarítást csökkentenénk $15\\% + 10\\% = 25\\%$-kal ($60\\,000 \\cdot 0{,}75$).*`
    }
  }
};
