export default {
  id: 'H-K-09',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '3.2',
      title: 'Szabálygép visszafelé',
      difficulty: 6,
      scenario: 'Bori szabálygépe a bedobott számkártya számát először **megszorozza 3-mal**, majd az eredményből **kivon 4-et**. A gépből a **23** jött ki.',
      question: 'Melyik számkártyát dobta be Bori a gépbe?',
      visual: {
        type: 'formula',
        formula: '□ · 3 − 4 = 23',
        variables: [
          {
            name: '□',
            desc: 'a bedobott számkártya száma'
          }
        ]
      },
      options: ['7-es kártya', '9-es kártya', '11-es kártya', '65-ös kártya'],
      answer: '9-es kártya',
      keywords: ['szabálygép', 'visszafelé számolás', 'nyitott mondat'],
      solution: `Haladjunk **visszafelé** a gép lépésein, minden művelet ellentettjét elvégezve!

1. A kivonás ellentettje az összeadás: 23 + 4 = **27**.
2. A 3-mal való szorzás ellentettje a 3-mal való osztás: 27 : 3 = **9**.

Ellenőrzés előrefelé: 9 · 3 = 27, majd 27 − 4 = 23. Pontosan jó!

*Vigyázz: ne a kivonást végezd el újra (23 − 4), és ne 23-at szorozz 3-mal — visszafelé haladva mindig az ellentétes műveletet használjuk!*`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '3.2',
      title: 'Kétlépcsős áremelés',
      difficulty: 7,
      scenario: 'Egy könyv ára először **10%-kal nőtt**, majd a már megemelt ár **további 20%-kal** csökkent. A jelenlegi ára **3 960 Ft**.',
      question: 'Mennyi volt a könyv **eredeti ára**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Eredeti ár',
            formula: 'x',
            result: ''
          },
          {
            label: '1. lépés: +10%',
            formula: '1,10 · x',
            result: ''
          },
          {
            label: '2. lépés: -20%',
            formula: '0,80 · 1,10 · x = 0,88 · x',
            result: '= 3960'
          }
        ]
      },
      options: ['4 200 Ft', '4 400 Ft', '4 500 Ft', '4 800 Ft'],
      answer: '4 500 Ft',
      keywords: ['százalékszámítás', 'összetett', 'egyenlet'],
      solution: `**Áralakulás levezetése:**

Legyen az eredeti ár $x$.

- Emelés után: $1{,}10 \\cdot x$
- Csökkenés után: $0{,}80 \\cdot 1{,}10 \\cdot x = 0{,}88 \\cdot x$

Ez egyenlő $3\\,960$ Ft-tal.

$0{,}88 x = 3960 \\Rightarrow x = \\dfrac{3960}{0{,}88} = \\mathbf{4\\,500}$ Ft.

Ellenőrzés: $4500 \\cdot 1{,}1 = 4950$, majd $4950 \\cdot 0{,}8 = 3960$ ✓`
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '3.2',
      title: 'Áremelés, leárazás és kupon',
      difficulty: 7,
      scenario: 'Egy kerékpár árát tavasszal **25%-kal megemelték**, majd ősszel a megemelt árat **20%-kal csökkentették**. Végül egy vásárló a csökkentett árból még **10%** kuponkedvezményt kapott, így **81 000 Ft**-ot fizetett.',
      question: 'Mennyi volt a kerékpár eredeti (tavaszi emelés előtti) ára?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '1. lépés',
            formula: '+25% emelés'
          },
          {
            label: '2. lépés',
            formula: '−20% akció'
          },
          {
            label: '3. lépés',
            formula: '−10% kupon → 81 000 Ft'
          }
        ]
      },
      options: ['85 263 Ft', '89 100 Ft', '90 000 Ft', '95 000 Ft'],
      answer: '90 000 Ft',
      keywords: ['százalékalap', 'többlépcsős százalék', 'láncolt szorzó'],
      solution: `Jelölje $x$ az eredeti árat. Az egymást követő százalékos változások szorzói:
- $+25\\%$ emelés: $\\cdot 1{,}25$,
- $-20\\%$ csökkentés: $\\cdot 0{,}8$,
- $-10\\%$ kupon: $\\cdot 0{,}9$.

Az együttes szorzó:
$$1{,}25 \\cdot 0{,}8 \\cdot 0{,}9 = 1 \\cdot 0{,}9 = 0{,}9.$$

Tehát a végső ár az eredeti ár $90\\%$-a:
$$0{,}9 \\cdot x = 81\\,000 \\Rightarrow x = \\frac{81\\,000}{0{,}9} = \\mathbf{90\\,000\\text{ Ft}}.$$

*A 85 263 Ft a százalékok puszta összeadásából ($+25 - 20 - 10 = -5\\%$), a 89 100 Ft pedig a hibás $81\\,000 \\cdot 1{,}1$ szorzásból adódik.*`
    }
  }
};
