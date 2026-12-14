export default {
  id: 'M-K-28',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.2',
      thinkingSub: '3.2',
      title: 'Melyik boltban olcsóbb a csomag?',
      difficulty: 5,
      scenario: 'Lili **3 füzetet** és **2 tollat** szeretne venni ugyanabban a boltban. A Napfény Boltban 3 füzet együtt 1 050 Ft, egy toll 260 Ft. A Csillag Boltban egy füzet 380 Ft, két toll együtt 490 Ft.',
      question: 'Mennyivel olcsóbb a kedvezőbb boltban a teljes vásárlás?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Napfény Bolt',
            formula: '3 füzet: 1 050 Ft | 1 toll: 260 Ft'
          },
          {
            label: 'Csillag Bolt',
            formula: '1 füzet: 380 Ft | 2 toll: 490 Ft'
          }
        ]
      },
      options: ['40 Ft', '60 Ft', '90 Ft', '120 Ft'],
      answer: '60 Ft',
      keywords: ['ajánlatok összehasonlítása', 'vásárlás'],
      solution: `Számoljuk ki mindkét boltban a 3 füzet és a 2 toll teljes árát:
- Napfény Bolt: 1 050 + 2 · 260 = 1 050 + 520 = **1 570 Ft**
- Csillag Bolt: 3 · 380 + 490 = 1 140 + 490 = **1 630 Ft**

A két összeg különbsége:
1 630 − 1 570 = **60 Ft**.

*Vigyázz: a Napfény Boltban a 3 füzet ára már együtt van megadva, nem kell újra 3-mal szorozni!*`
    },
    6: {
      contentSub: '1.2.2',
      thinkingSub: '3.2',
      title: 'Áremelés-csökkentés',
      difficulty: 7,
      scenario: 'Egy termék ára **100 Ft**. Először **10%-kal emelik**, majd az új árból **20%-ot levonnak**.',
      question: 'Mennyi a végső ár?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kiinduló ár',
            formula: '100 Ft'
          },
          {
            label: '1. lépés',
            formula: 'emelés: + 10%'
          },
          {
            label: '2. lépés',
            formula: 'az új árból: − 20%'
          }
        ]
      },
      options: ['78 Ft', '88 Ft', '98 Ft', '100 Ft'],
      answer: '88 Ft',
      keywords: ['százalékszámítás', 'több lépés'],
      solution: `1. lépés: a 10%-os emelés után az ár $100 \\cdot 1{,}10 = 110$ Ft.
2. lépés: a 20%-os csökkentés után $110 \\cdot 0{,}80 =$ **88 Ft**.

*Vigyázz: a két változás nem vonható össze egyetlen −10%-os csökkentéssé, mert a 20% már az új, 110 Ft-os árra vonatkozik, nem az eredeti 100 Ft-ra.*`
    },
    8: {
      contentSub: '1.2.2',
      thinkingSub: '3.2',
      title: 'Dupla akció a sportszerboltban',
      difficulty: 6,
      scenario: 'Egy túrakerékpár eredeti ára **180 000 Ft**. Tavasszal **15%-kal megemelték**, majd ősszel a megemelt árból **20% kedvezményt** adtak. A vevő a pénztárnál még egy **5%-os** törzsvásárlói kupont is beválthat a már leárazott árból.',
      question: 'Hány forintot fizet végül a vevő a kerékpárért?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '1. Tavaszi áremelés',
            formula: '180 000 Ft + 15%'
          },
          {
            label: '2. Őszi leárazás',
            formula: 'emelt ár − 20%'
          },
          {
            label: '3. Törzsvásárlói kupon',
            formula: 'leárazott ár − 5%'
          }
        ]
      },
      options: ['155 250 Ft', '157 320 Ft', '162 000 Ft', '165 600 Ft'],
      answer: '157 320 Ft',
      keywords: ['százalékszámítás', 'több lépés', 'árengedmény'],
      solution: `A százalékos változások mindig az előző árra vonatkoznak, ezért a szorzótényezőket összeszorozzuk:

1. Tavaszi ár (+15%): $180\\,000 \\cdot 1{,}15 = 207\\,000\\text{ Ft}$.
2. Őszi ár (−20%): $207\\,000 \\cdot 0{,}80 = 165\\,600\\text{ Ft}$.
3. Kuponnal (−5%): $165\\,600 \\cdot 0{,}95 = \\mathbf{157\\,320\\text{ Ft}}$.

*A 162 000 Ft akkor jön ki, ha egyszerűen összeadjuk a százalékokat ($+15\\% - 20\\% - 5\\% = -10\\%$); a 165 600 Ft-nál kimaradt a kupon; a 155 250 Ft pedig a 20%-ot és az 5%-ot összevonta 25%-nak ($207\\,000 \\cdot 0{,}75$).*`
    }
  }
};
