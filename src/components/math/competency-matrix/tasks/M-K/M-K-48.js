export default {
  id: 'M-K-48',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.1',
      thinkingSub: '3.2',
      title: 'Narancsok a konyhai mérlegen',
      difficulty: 5,
      scenario: 'Az üres gyümölcsöstál tömege **250 g**. Miután belekerült **3 egyforma** narancs, a mérleg **850 g**-ot mutat.',
      question: 'Hány grammot mutatna a mérleg, ha az üres tálba **5 ilyen** narancsot tennénk?',
      visual: {
        type: 'scale',
        min: 0,
        max: 1000,
        step: 100,
        value: 850,
        unit: 'g',
        label: 'Tál + 3 egyforma narancs'
      },
      options: ['1 000 g', '1 150 g', '1 250 g', '1 450 g'],
      answer: '1 250 g',
      keywords: ['tömeg', 'skála', 'egységre való következtetés'],
      solution: `Először vonjuk le az üres tál tömegét, hogy megkapjuk a 3 narancs tömegét:
850 − 250 = **600 g**.

Egy narancs tömege:
600 : 3 = **200 g**.

5 narancs tömege:
5 · 200 = **1 000 g**.

A mérleg a tál tömegét is méri, ezért összesen:
1 000 + 250 = **1 250 g**.

*Vigyázz: az 1 000 g csak az 5 narancs tömege — ne felejtsd el hozzáadni a 250 g-os tálat!*`
    },
    6: {
      contentSub: '1.1.4',
      thinkingSub: '3.3',
      title: 'Valószínűség — golyók a zsákban',
      difficulty: 6,
      scenario: 'Egy zsákban **5 piros**, **3 kék** és **2 zöld** golyó van. Véletlenszerűen kihúzunk **egyet**.',
      question: 'Mekkora a **piros vagy kék** golyó húzásának valószínűsége?',
      visual: {
        type: 'pictogram',
        caption: 'Golyók a zsákban',
        items: [
          {
            label: 'Piros',
            count: 5,
            color: '#ef4444'
          },
          {
            label: 'Kék',
            count: 3,
            color: '#2563eb'
          },
          {
            label: 'Zöld',
            count: 2,
            color: '#16a34a'
          }
        ]
      },
      options: ['0,5', '0,7', '0,8', '1,0'],
      answer: '0,8',
      keywords: ['valószínűség'],
      solution: `Kedvező: $5 + 3 = 8$. Összes: $10$.

$P = 8/10 = \\mathbf{0{,}8}$.`
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '3.2',
      title: 'Repülőút időzónákon át',
      difficulty: 5,
      scenario: 'Egy utas **Budapesten (UTC+1)** helyi idő szerint **kedden 9:40-kor** száll fel, és **2 óra 35 perc** repülés után érkezik meg **Londonba (UTC+0)**. Itt **1 óra 50 percet** vár az átszállásra, majd **7 óra 45 perc** repülés után landol **New Yorkban (UTC−5)**.',
      question: 'Helyi idő szerint mikor landol a repülőgép New Yorkban?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '09:40',
            label: 'Felszállás Budapesten (UTC+1)',
            color: '#2563eb'
          },
          {
            t: '+2:35',
            label: 'Repülés Londonba (UTC+0)',
            color: '#64748b'
          },
          {
            t: '+1:50',
            label: 'Átszállási várakozás Londonban',
            color: '#f59e0b'
          },
          {
            t: '+7:45',
            label: 'Repülés New Yorkba (UTC−5)',
            color: '#16a34a',
            highlight: true
          }
        ]
      },
      options: ['Kedd 14:00', 'Kedd 15:50', 'Kedd 16:50', 'Szerda 03:50'],
      answer: 'Kedd 15:50',
      keywords: ['időzóna', 'időszámítás', 'átszállás'],
      solution: `**1. Összes eltelt idő:**
$$2\\text{ ó } 35\\text{ p} + 1\\text{ ó } 50\\text{ p} + 7\\text{ ó } 45\\text{ p} = 10\\text{ ó } 130\\text{ p} = 12\\text{ óra } 10\\text{ perc}.$$

**2. Érkezés budapesti (UTC+1) idő szerint:**
$$\\text{kedd } 9{:}40 + 12\\text{ ó } 10\\text{ p} = \\text{kedd } 21{:}50.$$

**3. Átszámítás New York-i (UTC−5) időre:**
Budapest (UTC+1) és New York (UTC−5) között $1 - (-5) = 6\\text{ óra}$ a különbség, New Yorkban korábban van:
$$21{:}50 - 6\\text{ óra} = \\mathbf{\\text{kedd } 15{:}50}.$$

*A kedd 16:50 csak 5 óra időeltolódással számol (kihagyja Budapest +1 óráját); a szerda 03:50 hozzáadja a 6 órát levonás helyett; a kedd 14:00 pedig elfelejti a londoni átszállást.*`
    }
  }
};
