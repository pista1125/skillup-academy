export default {
  id: 'M-K-02',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.2',
      thinkingSub: '3.5',
      title: 'Füzetcsomag két papírboltban',
      difficulty: 5,
      scenario: 'Lilinek **12 füzetre** van szüksége az új tanévhez. Két papírbolt ajánlatát nézi meg, és mindkét helyen a csomagokat választja.',
      question: 'Melyik állítás **igaz** a két ajánlatról?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Suli Bolt',
            formula: '4-es csomag: 920 Ft',
            result: '3 csomag kell'
          },
          {
            label: 'Ceruza Bolt',
            formula: '3-as csomag: 750 Ft',
            result: '4. csomag féláron!'
          }
        ]
      },
      options: [
        'A Ceruza Bolt 135 Ft-tal olcsóbb.',
        'A Suli Bolt 240 Ft-tal olcsóbb.',
        'A két boltban pontosan ugyanannyiba kerül.',
        'A Suli Bolt 135 Ft-tal olcsóbb.'
      ],
      answer: 'A Ceruza Bolt 135 Ft-tal olcsóbb.',
      keywords: ['összehasonlítás', 'ajánlat', 'indoklás'],
      solution: `Számoljuk ki 12 füzet árát mindkét boltban!
- **Suli Bolt:** 12 : 4 = 3 csomag kell. Áruk: 3 · 920 = **2 760 Ft**.
- **Ceruza Bolt:** 12 : 3 = 4 csomag kell. Az első 3 csomag ára: 3 · 750 = 2 250 Ft. A 4. csomag féláron: 750 : 2 = 375 Ft. Összesen: 2 250 + 375 = **2 625 Ft**.

Különbség: 2 760 − 2 625 = **135 Ft**. Tehát a **Ceruza Bolt 135 Ft-tal olcsóbb**.

*Vigyázz: ha elfelejted a 4. csomag félárát, a Ceruza Bolt 3 000 Ft-nak tűnik, és tévesen a Suli Bolt jön ki 240 Ft-tal olcsóbbnak!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '3.5',
      title: 'Árengedmény – két bolt',
      difficulty: 7,
      scenario: `Két bolt ugyanazt a kerékpárt árulja. Az eredeti ár mindkét helyen **80 000 Ft**.

- **A bolt:** 10% kedvezmény, majd a maradékból még 10% kedvezmény.
- **B bolt:** egyszerű **20% kedvezmény**.`,
      question: 'Melyik bolt az olcsóbb, és mennyivel?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A bolt',
            formula: '80 000 × 0,9 × 0,9',
            result: '64 800 Ft'
          },
          {
            label: 'B bolt',
            formula: '80 000 × 0,8',
            result: '64 000 Ft'
          }
        ]
      },
      answer: 'B bolt olcsóbb 800 Ft-tal',
      keywords: ['százalékszámítás', 'érvelés'],
      solution: `**A bolt kettős kedvezménye:**

- Első kedvezmény után: $80\\,000 \\cdot 0{,}9 = 72\\,000$ Ft.
- Második kedvezmény után: $72\\,000 \\cdot 0{,}9 = 64\\,800$ Ft.

**B bolt egyszerű kedvezménye:**

$80\\,000 \\cdot 0{,}8 = 64\\,000$ Ft.

**Különbség:** $64\\,800 - 64\\,000 = 800$ Ft.

⚠️ **Fontos megfigyelés:** Két 10%-os kedvezmény **NEM ugyanaz**, mint egy 20%-os! A kettős kedvezmény valójában $1 - 0{,}9 \\cdot 0{,}9 = 0{,}19$, azaz csak **19%** kedvezményt ad.

**A B bolt 800 Ft-tal olcsóbb.**`
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '3.5',
      title: 'Két sportbolt akciója',
      difficulty: 6,
      scenario: `Egy **36 000 Ft**-os görkorcsolyát két sportbolt különböző akcióval kínál (lásd az ábrát). Két diák összehasonlítja az ajánlatokat:
- **Anna** azt állítja: az Alpok Sportban összesen 35% a kedvezmény, ezért ott olcsóbb.
- **Bence** azt állítja: a Völgy Sportban pontosan **1 100 Ft-tal** olcsóbb a görkorcsolya.`,
      question: 'Kinek van igaza?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Alpok Sport',
            formula: '−25%, majd a csökkentett árból még −10%'
          },
          {
            label: 'Völgy Sport',
            formula: '−30%, majd −2 000 Ft kupon'
          }
        ]
      },
      options: ['Csak Annának', 'Csak Bencének', 'Mindkettőjüknek', 'Egyiküknek sem'],
      answer: 'Csak Bencének',
      keywords: ['százalékszámítás', 'többlépcsős kedvezmény', 'állítás értékelése'],
      solution: `Számítsuk ki mindkét bolt végső árát:

- **Alpok Sport:** $36\\,000 \\cdot 0{,}75 = 27\\,000$ Ft, majd ebből $-10\\%$:
  $27\\,000 \\cdot 0{,}90 = 24\\,300$ Ft.
  (Ez összesen csak $1 - 0{,}75 \\cdot 0{,}90 = 0{,}325 = 32{,}5\\%$ kedvezmény, nem $35\\%$!)
- **Völgy Sport:** $36\\,000 \\cdot 0{,}70 = 25\\,200$ Ft, majd a kupon levonása:
  $25\\,200 - 2000 = 23\\,200$ Ft.

Különbség: $24\\,300 - 23\\,200 = 1100$ Ft a Völgy Sport javára.

Tehát **csak Bencének van igaza**.

*A leggyakoribb csapda a két egymás utáni százalék egyszerű összeadása ($25\\% + 10\\% = 35\\%$), ami 23 400 Ft-ot adna.*`
    }
  }
};
