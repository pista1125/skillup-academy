export default {
  id: 'H-A-43',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Kerítés festése',
      difficulty: 4,
      scenario: 'Apukával lefestjük a kerti kerítést. **2 doboz** festék pontosan **6 méter** kerítésre elég. A kerítésünk **18 méter** hosszú.',
      question: 'Hány doboz festék kell a teljes **18 méteres** kerítéshez?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '2 doboz festék',
            formula: '6 méter kerítésre elég'
          },
          {
            label: 'Teljes kerítés',
            formula: '18 méter hosszú',
            result: '? doboz'
          }
        ]
      },
      options: ['4 doboz', '6 doboz', '9 doboz', '12 doboz'],
      answer: '6 doboz',
      keywords: ['arányosság', 'egységre bontás', 'osztás'],
      solution: `Kétféleképpen is kiszámolhatjuk:
- 18 méter pontosan 3-szor annyi, mint 6 méter (18 : 6 = 3), így 3 · 2 = **6 doboz** festék kell.
- Vagy: 1 doboz 6 : 2 = 3 méterre elég, ezért 18 : 3 = **6 doboz** kell.

*Vigyázz: a 9 doboz akkor jön ki, ha 18 : 2-t számolsz!*`
    },
    6: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Festék — gipszkarton',
      difficulty: 4,
      scenario: 'Egy 3 literes festékkel **24 m²** falfelület festhető.',
      question: 'Hány **liter** festék kell egy **40 m²**-es falhoz?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '3 L',
            formula: '24 m²',
            result: ''
          },
          {
            label: '? L',
            formula: '40 m²',
            result: ''
          }
        ]
      },
      options: ['4 L', '5 L', '6 L', '8 L'],
      answer: '5 L',
      keywords: ['arány', 'egyenes arányosság'],
      solution: '$3 \\div 24 \\cdot 40 = 0{,}125 \\cdot 40 = \\mathbf{5}$ L.'
    },
    8: {
      contentSub: '2.2.1',
      thinkingSub: '2.3',
      title: 'Festékkeverés adott arányban',
      difficulty: 4,
      scenario: 'Egy különleges zöld árnyalat kikeveréséhez sárga és kék alapszínt **3 : 5** arányban kevernek össze.',
      question: 'Hány deciliter **kék** festékre van szükség ahhoz, hogy összesen **4 liter** (40 dl) zöld festéket kapjanak?',
      visual: {
        type: 'table',
        caption: 'Festékkeverési recept',
        headers: ['Alapszín', 'Arányrész'],
        rows: [
          ['Sárga', '3 rész'],
          ['Kék', '5 rész'],
          ['Kész zöld festék', '40 dl']
        ]
      },
      options: ['15 dl', '24 dl', '25 dl', '28 dl'],
      answer: '25 dl',
      keywords: ['arányos osztás', 'arány nem 1-hez', 'keverék'],
      solution: `A teljes keverék $3 + 5 = 8$ egyenlő részből áll.

Egy rész mennyisége:
$$40 : 8 = 5\\text{ dl}.$$

A kék festék 5 rész, tehát:
$$5 \\cdot 5 = \\mathbf{25}\\text{ dl}.$$

*A 15 dl a sárga festék mennyisége ($3 \\cdot 5$), a 24 dl pedig akkor adódna, ha tévesen a $3/5$ arányt vennénk a 40 dl-nek.*`
    }
  }
};
