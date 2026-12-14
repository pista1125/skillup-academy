export default {
  id: 'S-K-39',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.4',
      thinkingSub: '3.2',
      title: 'Sportnap — évfolyamok összehasonlítása',
      difficulty: 6,
      scenario: 'A csoportosított oszlopdiagram azt mutatja, hány lány és hány fiú vett részt az iskolai sportnapon a 3–6. évfolyamból.',
      question: 'Hány fővel több tanuló vett részt a **legnépesebb** évfolyamból, mint a **legkevesebb** résztvevőt adó évfolyamból?',
      visual: {
        type: 'groupedBar',
        categories: ['3. évf.', '4. évf.', '5. évf.', '6. évf.'],
        series: [
          {
            name: 'Lányok',
            color: '#ec4899',
            values: [16, 22, 18, 24]
          },
          {
            name: 'Fiúk',
            color: '#2563eb',
            values: [20, 18, 24, 14]
          }
        ],
        yMax: 40,
        yLabel: 'Tanulók (fő)'
      },
      options: ['4 fővel', '6 fővel', '8 fővel', '10 fővel'],
      answer: '6 fővel',
      keywords: ['csoportosított oszlopdiagram', 'terjedelem', 'összesítés'],
      solution: `Számoljuk ki minden évfolyam összes résztvevőjét:
- 3. évf.: 16 + 20 = **36 fő** (legkevesebb)
- 4. évf.: 22 + 18 = **40 fő**
- 5. évf.: 18 + 24 = **42 fő** (legtöbb)
- 6. évf.: 24 + 14 = **38 fő**

A különbség a legtöbb és a legkevesebb között:
42 − 36 = **6 fővel** több.

*Vigyázz: a legmagasabb egyes oszlop 24, a legalacsonyabb 14 (különbségük 10), de a kérdés az évfolyamok összlétszámáról szól!*`
    },
    6: {
      contentSub: '4.4',
      thinkingSub: '3.2',
      title: 'Fesztivál-látogatók nemek szerint — elemzés',
      difficulty: 7,
      scenario: 'Egy háromnapos fesztivál látogatóit nemek szerint összesítették. Péntek: 1200 fiú, 800 lány. Szombat: 1500 fiú, 1300 lány. Vasárnap: 900 fiú, 1100 lány.',
      question: 'Melyik állítás **IGAZ** a fesztiválra?',
      visual: {
        type: 'groupedBar',
        categories: ['Péntek', 'Szombat', 'Vasárnap'],
        yMax: 1600,
        yLabel: 'Látogatók',
        series: [
          {
            name: 'Fiúk',
            color: '#2563eb',
            values: [1200, 1500, 900]
          },
          {
            name: 'Lányok',
            color: '#ec4899',
            values: [800, 1300, 1100]
          }
        ]
      },
      options: [
        'A fiúk mindhárom napon többen voltak, mint a lányok.',
        'Vasárnap több lány volt, mint fiú.',
        'A szombati látogatók száma a legkevesebb.',
        'A teljes fesztiválon összesen több lány volt, mint fiú.'
      ],
      answer: 'Vasárnap több lány volt, mint fiú.',
      keywords: ['csoportosított oszlopdiagram', 'összehasonlítás', 'igaz állítás'],
      solution: `**Napi bontás:**

- Péntek: $1200 > 800$ → fiúk többen.
- Szombat: $1500 > 1300$ → fiúk többen.
- Vasárnap: $900 < 1100$ → **lányok többen** ✓

**Összes:** Fiúk $1200+1500+900 = 3600$; Lányok $800+1300+1100 = 3200$ → fiúk vannak többen.

**Szombat** a legnagyobb (összesen $2800$), nem a legkevesebb.

**A helyes válasz: Vasárnap több lány volt, mint fiú.**`
    },
    8: {
      contentSub: '4.4',
      thinkingSub: '3.5',
      title: 'Iskolai felmérés mintavétele',
      difficulty: 5,
      scenario: `Egy 600 fős általános iskola diákönkormányzata meg akarja tudni, a tanulók hány százaléka támogatná, hogy a büfé helyett csendes pihenősarok legyen. Négy mintavételi terv merült fel:
- **A)** Megkérdezik az összes 8. osztályost (75 fő).
- **B)** Megkérdezik a büfé előtt sorban álló első 60 diákot.
- **C)** Minden osztály (1–8. évf.) névsorából véletlenszerűen kisorsolnak 3–3 diákot (72 fő).
- **D)** Kitesznek egy önkéntes szavazást az iskola honlapjára.`,
      question: 'Melyik mintavételi terv adja a **legkevésbé torzított**, leginkább reprezentatív képet a teljes iskoláról?',
      options: [
        'Az A terv, mert 75 fő a legnagyobb létszámú rögzített minta.',
        'A B terv, mert a büfénél találhatók a témában leginkább érintett diákok.',
        'A C terv, mert minden évfolyam arányosan és véletlenszerűen képviselteti magát.',
        'A D terv, mert az online szavazáson elvileg mind a 600 diák részt vehet.'
      ],
      answer: 'A C terv, mert minden évfolyam arányosan és véletlenszerűen képviselteti magát.',
      keywords: ['mintavétel', 'reprezentatív minta', 'torzítás', 'statisztikai módszer'],
      solution: `Egy felmérés akkor **reprezentatív**, ha a minta tükrözi a teljes sokaság összetételét, és minden tagnak ismert, véletlen esélye van bekerülni:

- **A** korosztályosan torzít (az alsósok és a többi felsős véleménye kimarad).
- **B** súlyos kiválasztási torzítást okoz: akik a büfé előtt állnak, nyilvánvalóan használják a büfét, így nagy többségben elleneznék a megszüntetését.
- **D** önkiválasztásos: jellemzően csak a leghangosabb, legerősebb véleményű diákok szavaznak (és többször is szavazhatnak).
- **C** **rétegzett véletlen mintavétel**: minden évfolyamból azonos módon, véletlenszerűen választ, ezért ez a legkevésbé torzított terv.`
    }
  }
};
