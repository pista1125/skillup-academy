export default {
  id: 'M-K-07',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '3.2',
      title: 'Születésnapi vásárlás',
      difficulty: 5,
      scenario: 'Nóra **5 000 Ft**-ot kapott a születésnapjára. Vesz belőle egy akciós társasjátékot és **2 egyforma kártyacsomagot**.',
      question: 'Mennyi pénze marad Nórának a vásárlás után?',
      visual: {
        type: 'priceTag',
        items: [
          {
            label: 'Társasjáték eredeti ára',
            price: '3 400 Ft'
          },
          {
            label: 'Kedvezmény a játékra',
            price: '650 Ft'
          },
          {
            label: 'Kártyacsomag (1 db)',
            price: '780 Ft'
          }
        ]
      },
      options: ['40 Ft', '690 Ft', '1 470 Ft', '1 690 Ft'],
      answer: '690 Ft',
      keywords: ['vásárlás', 'kedvezmény', 'maradék pénz'],
      solution: `1. A társasjáték akciós ára: 3 400 − 650 = **2 750 Ft**.
2. A 2 kártyacsomag ára: 2 · 780 = **1 560 Ft**.
3. Összesen fizetett: 2 750 + 1 560 = **4 310 Ft**.
4. Maradt neki: 5 000 − 4 310 = **690 Ft**.

*Vigyázz: a 40 Ft akkor jön ki, ha elfelejted levonni a 650 Ft kedvezményt; az 1 470 Ft pedig akkor, ha csak 1 kártyacsomaggal számolsz!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '3.2',
      title: 'Áremelés és kedvezmény',
      difficulty: 6,
      scenario: 'Egy könyv eredeti ára **2 500 Ft**. A könyvesbolt előbb **10%**-kal **emelte** az árat, majd a hétvégén a megemelt árból **10%** **kedvezményt** adott.',
      question: 'Mennyibe kerül most a könyv, és mennyivel **olcsóbb / drágább** az eredeti árhoz képest?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Emelés után',
            formula: '2500 · 1,10',
            result: '2 750 Ft'
          },
          {
            label: 'Kedvezmény után',
            formula: '2750 · 0,90',
            result: '2 475 Ft'
          }
        ]
      },
      answer: {
        ar: 2475,
        kulonbseg: '25 Ft-tal olcsóbb'
      },
      keywords: ['százalékszámítás', 'érvelés'],
      solution: `**Lépésenként:**

1. **Emelés után:** $2500 \\cdot 1{,}10 = 2750$ Ft.
2. **Kedvezmény után:** $2750 \\cdot 0{,}90 = 2475$ Ft.
3. Különbség az eredeti $2500$-hoz: $2500 - 2475 = 25$ Ft-tal **olcsóbb**.

**Megfigyelés:** a $+10\\%$-ot és a $-10\\%$-ot **nem** lehet „kiejteni": $1{,}10 \\cdot 0{,}90 = 0{,}99$, ami $1\\%$ csökkenést jelent.`
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '3.2',
      title: 'Áremelés, majd nyári kiárusítás',
      difficulty: 6,
      scenario: 'Egy műszaki webáruházban egy hordozható hangszóró árát tavasszal **20%-kal megemelték**, majd a nyári kiárusításon a megemelt árból **25% kedvezményt** adtak. Így a hangszóró végül **21 600 Ft**-ba került.',
      question: 'Mennyi volt a hangszóró eredeti ára a tavaszi áremelés előtt?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '1. lépés (tavasz)',
            formula: 'Eredeti ár + 20%'
          },
          {
            label: '2. lépés (nyár)',
            formula: 'Megemelt ár − 25% = 21 600 Ft'
          }
        ]
      },
      options: ['22 680 Ft', '23 040 Ft', '23 760 Ft', '24 000 Ft'],
      answer: '24 000 Ft',
      keywords: ['százalékalap', 'többlépcsős árváltozás'],
      solution: `Jelölje $x$ az eredeti árat:
- Tavaszi emelés után: $1{,}20 \\cdot x$.
- Nyári 25%-os kedvezmény után: $(1{,}20 \\cdot x) \\cdot 0{,}75 = 0{,}90 \\cdot x$.

Ez egyenlő $21\\,600$ Ft-tal:
$$0{,}90 \\cdot x = 21\\,600 \\implies x = 21\\,600 : 0{,}90 = \\mathbf{24\\,000 \\text{ Ft.}}$$

*A 23 760 Ft ($21\\,600 \\cdot 1{,}10$) akkor adódik, ha a 10%-os csökkenést hibásan a végár 10%-ával próbáljuk visszapótolni; a 22 680 Ft pedig a $25\\% - 20\\% = 5\\%$ tévhit eredménye.*`
    }
  }
};
