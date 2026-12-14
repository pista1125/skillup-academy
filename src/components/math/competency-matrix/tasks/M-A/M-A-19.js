export default {
  id: 'M-A-19',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.5',
      thinkingSub: '2.4',
      title: 'Tábori sátrak alapterülete',
      difficulty: 4,
      scenario: 'A nyári táborban **3 egyforma**, téglalap alakú nagy sátor áll a réten. Egy sátor **5 m** hosszú és **4 m** széles.',
      question: 'Hány négyzetméter a **3 sátor** alapterülete összesen?',
      visual: {
        type: 'rectangle',
        widthM: 5,
        heightM: 4,
        label: 'egy sátor alapja',
        fill: '#fef3c7',
        unit: 'm'
      },
      options: ['20 m²', '45 m²', '54 m²', '60 m²'],
      answer: '60 m²',
      keywords: ['terület', 'téglalap', 'szorzás'],
      solution: `Egy sátor alapterülete:
5 · 4 = **20 m²**.

Mivel 3 egyforma sátor van:
20 · 3 = **60 m²**.

*Vigyázz: a 54 m² a 3 sátor kerületeinek összege (3 · 18 = 54 m), nem a terület!*`
    },
    6: {
      contentSub: '1.2.5',
      thinkingSub: '2.3',
      title: 'Fesztivál — sátor alapterülete',
      difficulty: 4,
      scenario: 'A fesztiválon egy **rendezvénysátort** állítanak fel. A sátor **12 m × 9 m** méretű. A talajra mozaikmintát raknak **3 m²**-es paneloknak.',
      question: 'Legkevesebb **hány panelre** van szükség a teljes lefedéshez?',
      visual: {
        type: 'rectangle',
        widthM: 12,
        heightM: 9,
        label: 'Sátor talaj',
        unit: 'm'
      },
      options: ['24', '30', '36', '40'],
      answer: '36',
      keywords: ['terület', 'osztás', 'fesztivál'],
      solution: 'Terület: $12 \\cdot 9 = 108$ m². Panel: $108 / 3 = \\mathbf{36}$ db.'
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '2.3',
      title: 'Tájfutóverseny rajtidői',
      difficulty: 4,
      scenario: 'Egy tájfutóversenyen a versenyzőket **3 percenként** indítják egymás után. Az első induló **09:20**-kor rajtolt. Márk **hetedikként** indult, és **10:52**-kor ért célba.',
      question: 'Mennyi idő alatt teljesítette Márk a pályát?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '09:20',
            label: '1. versenyző rajtja',
            color: '#2563eb'
          },
          {
            t: '+3 perc',
            label: 'Indítási időköz',
            color: '#64748b'
          },
          {
            t: '10:52',
            label: 'Márk (7. induló) célba érkezése',
            color: '#16a34a',
            highlight: true
          }
        ]
      },
      options: ['71 perc', '74 perc', '77 perc', '92 perc'],
      answer: '74 perc',
      keywords: ['időszámítás', 'sorszám', 'időköz'],
      solution: `Mivel az 1. versenyző 09:20-kor indul, a **7. induló** rajtjáig $7 - 1 = \\mathbf{6}$ időköz telik el:
$6 \\cdot 3 = 18$ perc.

**Márk rajtideje:** $09{:}20 + 18\\text{ perc} = 09{:}38$.

**Futásidő $09{:}38$-tól $10{:}52$-ig:**
- $09{:}38 \\to 10{:}00$: $22$ perc,
- $10{:}00 \\to 10{:}52$: $52$ perc.

Összesen: $22 + 52 = \\mathbf{74}$ perc.

*A 71 perc a klasszikus „kerítésoszlop-hiba”: $7 \\cdot 3 = 21$ perccel számolva a 8. versenyző rajtidejét kapjuk.*`
    }
  }
};
