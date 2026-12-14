export default {
  id: 'M-K-40',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.2',
      thinkingSub: '3.2',
      title: 'Almalé — nagy vagy kis doboz?',
      difficulty: 6,
      scenario: 'A kirándulásra **4 liter** almalét kell venni. A **fél literes** doboz **240 Ft**, a **2 literes** doboz **880 Ft**.',
      question: 'Mennyit spórolunk, ha **2 literes** dobozokat veszünk a fél literesek helyett?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kis doboz (fél liter)',
            formula: '240 Ft / db'
          },
          {
            label: 'Nagy doboz (2 liter)',
            formula: '880 Ft / db'
          }
        ]
      },
      options: ['80 Ft', '160 Ft', '320 Ft', '640 Ft'],
      answer: '160 Ft',
      keywords: ['egységár', 'űrtartalom', 'megtakarítás'],
      solution: `Először nézzük meg, hány doboz kell 4 literhez:
- Fél literesből 1 literhez 2 db kell, így 4 literhez 4 · 2 = **8 doboz**.
  Ára: 8 · 240 = **1 920 Ft**.
- 2 literesből 4 : 2 = **2 doboz** kell.
  Ára: 2 · 880 = **1 760 Ft**.

A megtakarítás: 1 920 − 1 760 = **160 Ft**.

*Vigyázz: a 80 Ft csak 2 liter almalénél a különbség, nekünk viszont 4 literre van szükségünk!*`
    },
    6: {
      contentSub: '1.2.4',
      thinkingSub: '3.5',
      title: 'Benzinár — két kút összehasonlítása',
      difficulty: 7,
      scenario: 'Egy autós **50 liter** benzint tankol. **A kút:** 612 Ft/L, klubkártyával 4% kedvezmény. **B kút:** 599 Ft/L, de a tankolás fix 500 Ft szervizdíjjal jár.',
      question: 'Melyik **olcsóbb**, és mennyivel?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'A kút',
            formula: '50 × 612 × 0.96',
            result: '29 376 Ft'
          },
          {
            label: 'B kút',
            formula: '50 × 599 + 500',
            result: '30 450 Ft'
          }
        ]
      },
      options: ['A, 1074 Ft', 'B, 1074 Ft', 'Ugyanannyi', 'A, 574 Ft'],
      answer: 'A, 1074 Ft',
      keywords: ['érvelés', 'több lépés', 'bolt'],
      solution: `A: $50 \\cdot 612 \\cdot 0{,}96 = 29\\,376$ Ft.

B: $50 \\cdot 599 + 500 = 30\\,450$ Ft.

**A** olcsóbb, különbség **1074 Ft**.`
    },
    8: {
      contentSub: '1.3.2',
      thinkingSub: '3.5',
      title: 'Megéri-e a távolabbi benzinkúthoz elmenni?',
      difficulty: 6,
      scenario: 'Tamás autójába pontosan **45 liter** benzinre van szüksége, az autó fogyasztása **6 liter / 100 km**. A lakóhelyéhez közeli kúton **640 Ft/liter** a benzin. Egy másik kút **25 km-rel** távolabb van (oda-vissza **50 km** kitérő), ahol **620 Ft/liter** az ár. Ha oda megy, a kitérő alatt elfogyasztott benzint is meg kell vennie ottani áron, hogy ugyanannyi üzemanyaggal érjen haza.',
      question: 'Melyik állítás igaz a két tankolási lehetőség összehasonlításáról?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Közeli kút',
            formula: '45 L × 640 Ft/L (0 km kitérő)'
          },
          {
            label: 'Távolabbi kút',
            formula: '620 Ft/L, de 2×25 km kitérő (6 L/100 km)'
          }
        ]
      },
      options: [
        'A közeli kút 960 Ft-tal olcsóbb',
        'A távolabbi kút 900 Ft-tal olcsóbb',
        'A közeli kút 30 Ft-tal olcsóbb',
        'A két lehetőség pontosan ugyanannyiba kerül'
      ],
      answer: 'A közeli kút 960 Ft-tal olcsóbb',
      keywords: ['üzemanyag', 'összehasonlítás', 'érvelés'],
      solution: `**Közeli kút költsége:**
$$45 \\cdot 640 = 28\\,800\\text{ Ft}.$$

**Távolabbi kút költsége:**
Az oda-vissza $50\\text{ km}$-es kitérő fogyasztása:
$$\\dfrac{50}{100} \\cdot 6 = 3\\text{ liter}.$$
Összesen tehát $45 + 3 = 48\\text{ liter}$ benzint kell vásárolnia:
$$48 \\cdot 620 = 29\\,760\\text{ Ft}.$$

**Összehasonlítás:** $29\\,760 - 28\\,800 = \\mathbf{960\\text{ Ft}}$-tal olcsóbb a **közeli kút**.

*A „távolabbi kút 900 Ft-tal olcsóbb” akkor jön ki, ha megfeledkezünk a kitérő üzemanyagáról ($45 \\cdot 20\\text{ Ft}$); a 30 Ft-os különbség pedig csak az odaút (1,5 liter) fogyasztásával számol.*`
    }
  }
};
