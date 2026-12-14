export default {
  id: 'M-A-47',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.3',
      thinkingSub: '2.3',
      title: 'Színes ceruzák ára',
      difficulty: 4,
      scenario: 'A papírboltban **4 egyforma** színes ceruza **600 Ft**-ba kerül. Peti **7 darabot** szeretne venni ugyanebből a ceruzából.',
      question: 'Mennyit kell fizetnie Petinek a 7 ceruzáért?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '4 ceruza',
            formula: 'összesen',
            result: '600 Ft'
          },
          {
            label: '7 ceruza',
            formula: 'ugyanilyen áron',
            result: '? Ft'
          }
        ]
      },
      options: ['900 Ft', '1000 Ft', '1050 Ft', '1200 Ft'],
      answer: '1050 Ft',
      keywords: ['egységár', 'arányszámítás', 'vásárlás'],
      solution: `Először számoljuk ki **1 ceruza** árát:

- 1 ceruza ára: 600 : 4 = **150 Ft**
- 7 ceruza ára: 7 · 150 = **1050 Ft**

*Segítség: 7 · 150 = 7 · 100 + 7 · 50 = 700 + 350 = 1050 Ft.*`
    },
    6: {
      contentSub: '1.2.3',
      thinkingSub: '2.3',
      title: 'Arányosság — 4 → 7 db',
      difficulty: 4,
      scenario: '**4** db ára 3200 Ft. Ugyanolyan egységár mellett...',
      question: 'Mennyibe kerül **7** db?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '4 db',
            formula: '3200 Ft',
            result: ''
          },
          {
            label: '7 db',
            formula: '?',
            result: ''
          }
        ]
      },
      options: ['5400 Ft', '5600 Ft', '5800 Ft', '6600 Ft'],
      answer: '5600 Ft',
      keywords: ['arányosság'],
      solution: 'Egységár: $800$ Ft. 7 db: $800 \\cdot 7 = 5600$ Ft.'
    },
    8: {
      contentSub: '1.2.3',
      thinkingSub: '2.4',
      title: 'Hangszerek hangterjedelme — oktávok száma',
      difficulty: 6,
      scenario: 'A zenében **1 oktáv** terjedelem esetén a magasabb hang frekvenciája pontosan **kétszerese** a mélyebb hangénak (így 2 oktávnál 4-szerese, 3 oktávnál $2^3 = 8$-szorosa). A táblázat négy hangszer legmélyebb és legmagasabb alaphangjának frekvenciáját mutatja.',
      question: 'Melyik hangszer hangterjedelme HALADJA MEG a 3 oktávot?',
      visual: {
        type: 'table',
        caption: 'Hangszerek frekvenciatartománya',
        headers: ['Hangszer', 'Legmélyebb hang', 'Legmagasabb hang'],
        rows: [
          ['Fuvola', '262 Hz', '2 093 Hz'],
          ['Oboa', '233 Hz', '1 568 Hz'],
          ['Klarinét', '147 Hz', '1 568 Hz'],
          ['Trombita', '165 Hz', '988 Hz']
        ]
      },
      options: ['Fuvola', 'Oboa', 'Klarinét', 'Trombita'],
      answer: 'Klarinét',
      keywords: ['arány', 'hatványozás', 'oktáv', 'összehasonlítás'],
      solution: `3 oktávhoz a legmélyebb hang frekvenciájának **8-szorosa** ($2^3 = 8$) szükséges:

- **Fuvola:** $262 \\cdot 8 = 2096\\text{ Hz} > 2093\\text{ Hz}$ (hajszállal 3 oktáv alatt).
- **Oboa:** $233 \\cdot 8 = 1864\\text{ Hz} > 1568\\text{ Hz}$ (kevesebb mint 3 oktáv).
- **Klarinét:** $147 \\cdot 8 = 1176\\text{ Hz} < 1568\\text{ Hz}$ → **meghaladja a 3 oktávot!**
- **Trombita:** $165 \\cdot 8 = 1320\\text{ Hz} > 988\\text{ Hz}$ (kevesebb mint 3 oktáv).

*A fuvola csak 3 Hz-cel marad el a pontosan 3 oktávtól, ezért mindenképpen érdemes pontosan beszorozni 8-cal!*`
    }
  }
};
