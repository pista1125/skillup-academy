export default {
  id: 'S-A-49',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '2.4',
      title: 'Iskolai tombola',
      difficulty: 4,
      scenario: 'Az iskolai farsangon négyféle színű tombolajegyet adtak el. Az eladott darabszámokat az oszlopdiagram mutatja. Egy tombolajegy ára **50 Ft**.',
      question: 'Mennyi pénz gyűlt össze **összesen** a tombolajegyekből?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Piros',
            value: 25,
            color: '#ef4444'
          },
          {
            label: 'Kék',
            value: 40,
            color: '#2563eb'
          },
          {
            label: 'Zöld',
            value: 15,
            color: '#16a34a'
          },
          {
            label: 'Sárga',
            value: 20,
            color: '#eab308'
          }
        ],
        xLabel: 'Sorsjegy színe',
        yLabel: 'Eladott darab',
        yMax: 45
      },
      options: ['500 Ft', '4000 Ft', '5000 Ft', '5500 Ft'],
      answer: '5000 Ft',
      keywords: ['oszlopdiagram', 'összegzés', 'szorzás'],
      solution: `1. Először adjuk össze az eladott tombolajegyeket:
25 + 40 + 15 + 20 = 100 darab.

2. Mivel 1 jegy 50 Ft-ba kerül:
100 · 50 = **5000 Ft**.`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Sorsolásos tombola',
      difficulty: 4,
      scenario: 'Egy tombolasorsoláson a nyeremények a diagramon láthatók. Összesen 50 szelvényt adtak el.',
      question: 'Mennyi a valószínűsége, hogy **főnyereményt** húzunk?',
      visual: {
        type: 'barChart',
        xLabel: 'Nyeremény',
        yLabel: 'Darab',
        yMin: 0,
        yMax: 50,
        bars: [
          {
            label: 'Főnyer.',
            value: 1,
            color: '#facc15'
          },
          {
            label: 'Nagy',
            value: 3,
            color: '#22c55e'
          },
          {
            label: 'Kis',
            value: 10,
            color: '#0ea5e9'
          },
          {
            label: 'Vigasz',
            value: 20,
            color: '#a855f7'
          },
          {
            label: 'Nincs',
            value: 16,
            color: '#94a3b8'
          }
        ]
      },
      options: ['$\\tfrac{1}{50}$', '$\\tfrac{1}{25}$', '$\\tfrac{1}{10}$', '$\\tfrac{1}{5}$'],
      answer: '$\\tfrac{1}{50}$',
      keywords: ['valószínűség', 'klasszikus'],
      solution: `**1 főnyeremény** az **50 szelvényből**:

$$P = \\dfrac{1}{50}$$

**A helyes válasz: $\\tfrac{1}{50}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '2.4',
      title: 'Tombola — legalább egy nyerő jegy',
      difficulty: 7,
      scenario: 'Az iskolai tombola dobozában lévő 15 sorsjegy szín szerinti eloszlását az oszlopdiagram mutatja. Csak a piros sorsjegyek nyernek. Egyszerre (visszatevés nélkül) kihúzunk 2 sorsjegyet.',
      question: 'Mi a valószínűsége, hogy legalább az egyik kihúzott sorsjegy nyerő?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Piros (nyerő)',
            value: 5,
            color: '#ef4444'
          },
          {
            label: 'Kék',
            value: 6,
            color: '#2563eb'
          },
          {
            label: 'Zöld',
            value: 4,
            color: '#16a34a'
          }
        ],
        yMax: 8,
        yLabel: 'Sorsjegyek száma (db)'
      },
      options: ['3/7', '4/7', '5/9', '2/3'],
      answer: '4/7',
      keywords: ['valószínűség', 'komplementer esemény', 'visszatevés nélkül', 'oszlopdiagram'],
      solution: `Összesen $5 + 6 + 4 = 15$ sorsjegy van, ebből $5$ nyerő (piros) és $10$ nem nyerő.

Számítsuk ki a komplementer esemény (egyik sem nyer, azaz mindkettő nem-piros) valószínűségét:

$$P(\\text{egyik sem nyer}) = \\frac{10}{15} \\cdot \\frac{9}{14} = \\frac{90}{210} = \\frac{3}{7}$$

Így a legalább egy nyerő jegy valószínűsége:

$$P(\\text{legalább egy nyer}) = 1 - \\frac{3}{7} = \\mathbf{\\frac{4}{7}}$$

*A 3/7 a komplementer esemény (semmit sem nyerünk), az 5/9 a visszatevéses húzás eredménye ($1 - (\\frac{2}{3})^2$), a 2/3 pedig a téves összeadás ($\\frac{5}{15} + \\frac{5}{15}$).*`
    }
  }
};
