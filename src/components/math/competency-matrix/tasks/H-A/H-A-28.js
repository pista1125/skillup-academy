export default {
  id: 'H-A-28',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '2.4',
      title: 'Virágcserepek az emeleteken',
      difficulty: 5,
      scenario: 'Egy iskola öt emeletén az ablakpárkányokra virágcserepeket tesznek. Az 1. emeleten 3, a 2. emeleten 5, a 3. emeleten 7 cserép áll, és minden magasabb emeleten 2-vel több van.',
      question: 'Hány virágcserép van **összesen** az első **5 emeleten**?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. emelet',
            count: 3
          },
          {
            label: '2. emelet',
            count: 5
          },
          {
            label: '3. emelet',
            count: 7
          }
        ]
      },
      options: ['25 cserép', '30 cserép', '35 cserép', '40 cserép'],
      answer: '35 cserép',
      keywords: ['sorozat', 'összeg', 'szabálykövetés'],
      solution: `Írjuk fel mind az öt emelet cserepeinek számát:
- 1. emelet: 3
- 2. emelet: 5
- 3. emelet: 7
- 4. emelet: 7 + 2 = 9
- 5. emelet: 9 + 2 = 11

Adjuk össze őket: 3 + 5 + 7 + 9 + 11 = **35 cserép**.

*Vigyázz: a kérdés az összes cserépre vonatkozik, nem csak az 5. emeletre!*`
    },
    6: {
      contentSub: '2.4.2',
      thinkingSub: '2.2',
      title: 'Sorozat 10. eleme',
      difficulty: 4,
      scenario: 'Egy sorozat első tagja **3**, minden következő **5-vel több**.',
      question: 'Mi a **10.** eleme?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            count: 3,
            label: '1. sor'
          },
          {
            count: 8,
            label: '2. sor'
          },
          {
            count: 13,
            label: '3. sor'
          },
          {
            count: 18,
            label: '4. sor'
          }
        ]
      },
      options: ['43', '48', '53', '58'],
      answer: '48',
      keywords: ['sorozat'],
      solution: '$a_n = 3 + 5(n-1) = 3 + 5 \\cdot 9 = 48$.'
    },
    8: {
      contentSub: '2.4.1',
      thinkingSub: '2.2',
      title: 'Pattogó gumilabda',
      difficulty: 4,
      scenario: 'Egy gumilabdát **250 cm** magasságból ejtenek le. A labda minden pattanás után pontosan az előző magasság **60%-ára** pattan vissza.',
      question: 'Milyen magasra pattan a labda a **3. pattanás** után?',
      visual: {
        type: 'table',
        caption: 'A labda pattanási magasságai',
        headers: ['Pattanás', 'Kezdeti', '1. pattanás', '2. pattanás', '3. pattanás'],
        rows: [
          ['Magasság (cm)', '250', '150', '90', '?']
        ]
      },
      options: ['30 cm', '54 cm', '60 cm', '90 cm'],
      answer: '54 cm',
      keywords: ['mértani sorozat', 'szabálykövetés', 'százalék'],
      solution: `Minden pattanásnál $0{,}6$-tal szorozzuk az előző magasságot:
- 1. pattanás után: $250 \\cdot 0{,}6 = 150\\text{ cm}$,
- 2. pattanás után: $150 \\cdot 0{,}6 = 90\\text{ cm}$,
- 3. pattanás után: $90 \\cdot 0{,}6 = \\mathbf{54}\\text{ cm}$.

*A 30 cm akkor adódna, ha a 2. pattanás különbségét ($150 - 90 = 60$) vonnánk ki újra a 90-ből — de itt nem állandó a különbség, hanem az arány.*`
    }
  }
};
