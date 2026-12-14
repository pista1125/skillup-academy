export default {
  id: 'M-K-12',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.2',
      thinkingSub: '3.5',
      title: 'Könyvrendelés — bolt vagy webshop?',
      difficulty: 5,
      scenario: 'Dóri **3 egyforma könyvet** szeretne megvenni. A helyi könyvesboltban és egy webshopban is megnézte az árakat. A webshopban **5 000 Ft alatt** szállítási díjat is kell fizetni.',
      question: 'Hol jár jobban Dóri, és **mennyivel** fizet kevesebbet?',
      visual: {
        type: 'table',
        caption: 'Könyvárak összehasonlítása',
        headers: ['Vásárlás helye', '1 könyv ára', 'Szállítási díj'],
        rows: [
          ['Könyvesbolt', '1 650 Ft', '0 Ft'],
          ['Webshop', '1 390 Ft', '890 Ft (5 000 Ft alatt)']
        ]
      },
      options: [
        'A könyvesboltban, 110 Ft-tal olcsóbb.',
        'A webshopban, 780 Ft-tal olcsóbb.',
        'A webshopban, 110 Ft-tal olcsóbb.',
        'A könyvesboltban, 260 Ft-tal olcsóbb.'
      ],
      answer: 'A könyvesboltban, 110 Ft-tal olcsóbb.',
      keywords: ['árösszehasonlítás', 'szállítási díj', 'döntés'],
      solution: `- **Könyvesbolt:** 3 · 1 650 = **4 950 Ft**.
- **Webshop:** 3 · 1 390 = **4 170 Ft**. Mivel ez kevesebb mint 5 000 Ft, hozzá kell adni a szállítási díjat: 4 170 + 890 = **5 060 Ft**.

Különbség: 5 060 − 4 950 = **110 Ft**. Tehát a **könyvesboltban 110 Ft-tal olcsóbb**.

*Vigyázz: ha elfelejted a 890 Ft szállítási díjat, a webshop tűnik 780 Ft-tal olcsóbbnak!*`
    },
    6: {
      contentSub: '1.2.4',
      thinkingSub: '3.2',
      title: 'Webshop — házhozszállítás',
      difficulty: 6,
      scenario: 'Egy webshopban **3 termék ára** 3200, 4800 és 6400 Ft. A szállítás **1200 Ft**, de **15 000 Ft felett ingyenes**.',
      question: 'Mennyit kell **összesen fizetni**?',
      visual: {
        type: 'table',
        caption: 'Kosár',
        headers: ['Termék', 'Ár'],
        rows: [
          ['Termék 1', '3200 Ft'],
          ['Termék 2', '4800 Ft'],
          ['Termék 3', '6400 Ft'],
          ['Szállítás', '? Ft']
        ]
      },
      options: ['13 200 Ft', '14 400 Ft', '15 600 Ft', '15 000 Ft'],
      answer: '15 600 Ft',
      keywords: ['összeg', 'feltétel', 'webshop'],
      solution: `Termékek: $3200 + 4800 + 6400 = 14\\,400$ Ft.

$14400 < 15000$, így kell szállítás: $+ 1200 = \\mathbf{15\\,600}$ Ft.`
    },
    8: {
      contentSub: '1.2.4',
      thinkingSub: '3.2',
      title: 'Körtúra turistatérképen',
      difficulty: 5,
      scenario: 'Egy **1 : 25 000** méretarányú turistatérképen egy körtúra három egyenes szakaszból áll: $A \\to B$ **10 cm**, $B \\to C$ **6 cm**, $C \\to A$ **10 cm**. A túrázók az $A \\to B \\to C$ emelkedőn átlagosan **4 km/óra**, a $C \\to A$ lejtőn **5 km/óra** sebességgel haladnak, és a $C$ kilátónál **20 percet** pihennek.',
      question: 'Mennyi ideig tart a teljes túra a pihenővel együtt?',
      visual: {
        type: 'figure',
        width: 10,
        height: 5.5,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [1.2, 1],
              [8.8, 1],
              [5.8, 4.6]
            ],
            fill: '#dcfce7',
            stroke: '#15803d'
          },
          {
            kind: 'point',
            at: [1.2, 1],
            label: 'A',
            color: '#1d4ed8'
          },
          {
            kind: 'point',
            at: [8.8, 1],
            label: 'B',
            color: '#1d4ed8'
          },
          {
            kind: 'point',
            at: [5.8, 4.6],
            label: 'C (kilátó)',
            color: '#dc2626'
          },
          {
            kind: 'dim',
            from: [1.2, 1],
            to: [8.8, 1],
            text: '10 cm',
            offset: -0.45
          },
          {
            kind: 'dim',
            from: [8.8, 1],
            to: [5.8, 4.6],
            text: '6 cm',
            offset: -0.6
          },
          {
            kind: 'dim',
            from: [5.8, 4.6],
            to: [1.2, 1],
            text: '10 cm',
            offset: -0.6
          }
        ]
      },
      options: ['1 óra 30 perc', '1 óra 40 perc', '1 óra 50 perc', '2 óra 10 perc'],
      answer: '1 óra 50 perc',
      keywords: ['méretarány', 'sebesség', 'számolás idővel'],
      solution: `1. **Méretarány átváltása:** $1 : 25\\,000$ azt jelenti, hogy $1 \\text{ cm}$ a térképen $25\\,000 \\text{ cm} = 250 \\text{ m} = 0{,}25 \\text{ km}$ a valóságban.
2. **Emelkedő ($A \\to B \\to C$):**
   $(10 + 6) \\cdot 0{,}25 = 16 \\cdot 0{,}25 = 4 \\text{ km}$.
   Menetidő $4 \\text{ km/óra}$ sebességgel: $4 : 4 = 1 \\text{ óra} = 60 \\text{ perc}$.
3. **Lejtő ($C \\to A$):**
   $10 \\cdot 0{,}25 = 2{,}5 \\text{ km}$.
   Menetidő $5 \\text{ km/óra}$ sebességgel: $2{,}5 : 5 = 0{,}5 \\text{ óra} = 30 \\text{ perc}$.
4. **Teljes idő a pihenővel:**
   $60 + 30 + 20 = 110 \\text{ perc} = \\mathbf{1 \\text{ óra } 50 \\text{ perc.}}$

*Az 1 óra 30 perc a pihenőidő kifelejtése.*`
    }
  }
};
