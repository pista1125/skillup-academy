export default {
  id: 'M-A-30',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '2.4',
      title: 'Érkezés a kirándulásra',
      difficulty: 3,
      scenario: 'Az osztály busza reggel **8:15-kor** indul az iskolától. A menetidő **1 óra 35 perc**, és útközben megállnak **20 percre** tízóraizni.',
      question: 'Hány órakor érkezik meg a busz a kirándulás helyszínére?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '08:15',
            label: 'Indulás az iskolától',
            color: '#2563eb'
          },
          {
            t: '+1 ó 35 p',
            label: 'Utazás busszal',
            color: '#16a34a'
          },
          {
            t: '+20 perc',
            label: 'Tízórai pihenő',
            color: '#f59e0b',
            highlight: true
          },
          {
            t: '?',
            label: 'Érkezés',
            color: '#ef4444'
          }
        ]
      },
      options: ['9:50', '10:00', '10:10', '10:20'],
      answer: '10:10',
      keywords: ['időszámítás', 'menetrend', 'óra'],
      solution: `Adjunk hozzá lépésenként az indulási időhöz:

- 8:15 + 1 óra 35 perc = **9:50**
- 9:50-hez még 10 perc: **10:00**
- a maradék 10 perc hozzáadásával: **10:10**

*Vigyázz: 1 óra 60 perc, ezért 9:50 + 20 perc nem 9:70, hanem 10:10!*`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '2.4',
      title: 'Kirándulás — várható érkezés',
      difficulty: 4,
      scenario: 'Egy busz **08:30-kor** indul, **60 km/h** átlagsebességgel halad, a távolság **150 km**. Útközben **25 perc pihenőt** tart.',
      question: 'Hánykor **érkezik** meg?',
      visual: {
        type: 'timeline',
        label: 'Kirándulás időrend',
        events: [
          {
            t: '08:30',
            label: 'Indulás'
          },
          {
            t: '?',
            label: 'Érkezés'
          }
        ]
      },
      options: ['10:55', '11:25', '11:30', '11:55'],
      answer: '11:25',
      keywords: ['átlagsebesség', 'időszámítás', 'kirándulás'],
      solution: `Út ideje: $150 / 60 = 2{,}5$ óra = 2 óra 30 perc.

Plus pihenő: $25$ perc. Összesen: $2$ óra $55$ perc.

$08:30 + 2:55 = \\mathbf{11:25}$.`
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '2.3',
      title: 'Tájfutóverseny — egyéni rajtidő és futásidő',
      difficulty: 4,
      scenario: 'Egy iskolai tájfutóversenyen a 8. osztályos kategóriában az első versenyző **9:10**-kor rajtol, és minden további versenyző pontosan **3 perccel** az előtte induló után rajtolhat. Bence **7.-ként** indult, és **10:42**-kor ért célba.',
      question: 'Mennyi idő alatt teljesítette Bence a távot?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '09:10',
            label: '1. versenyző rajtja',
            color: '#2563eb'
          },
          {
            t: '09:13',
            label: '2. versenyző rajtja (+3 perc)',
            color: '#64748b'
          },
          {
            t: '?',
            label: '7. versenyző (Bence) rajtja',
            color: '#f59e0b',
            highlight: true
          },
          {
            t: '10:42',
            label: 'Bence célba érkezése',
            color: '#16a34a'
          }
        ]
      },
      options: ['71 perc', '74 perc', '77 perc', '92 perc'],
      answer: '74 perc',
      keywords: ['időszámítás', 'tájfutás', 'közök száma'],
      solution: `A 7. versenyző előtt **6 db** 3 perces időköz telik el (nem 7!):
$$6 \\cdot 3 = 18\\text{ perc}$$

**Bence rajtideje:** $9:10 + 18\\text{ perc} = 9:28$.

**Futásidő** $9:28$-tól $10:42$-ig:
- $9:28$-tól $10:00$-ig: $32$ perc,
- $10:00$-tól $10:42$-ig: $42$ perc.

Összesen: $32 + 42 = \\mathbf{74}$ perc.

*A 71 perc a klasszikus „+1 hiba” eredménye, ha $7 \\cdot 3 = 21$ percet adunk a 9:10-hez.*`
    }
  }
};
