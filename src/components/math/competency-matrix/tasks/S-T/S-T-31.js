export default {
  id: 'S-T-31',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Születésnapok évszakonként',
      difficulty: 1,
      scenario: 'Az oszlopdiagram megmutatja, hány negyedikes született az egyes évszakokban.',
      question: 'Melyik évszakban született a **legtöbb** tanuló?',
      visual: {
        type: 'barChart',
        bars: [
          {
            label: 'Tavasz',
            value: 7,
            color: '#22c55e'
          },
          {
            label: 'Nyár',
            value: 9,
            color: '#f59e0b'
          },
          {
            label: 'Ősz',
            value: 6,
            color: '#ea580c'
          },
          {
            label: 'Tél',
            value: 4,
            color: '#3b82f6'
          }
        ],
        yMax: 10,
        yLabel: 'Tanulók (fő)'
      },
      options: ['Tavasz', 'Nyár', 'Ősz', 'Tél'],
      answer: 'Nyár',
      keywords: ['oszlopdiagram', 'legnagyobb érték', 'módusz'],
      solution: `A legmagasabb oszlop a **Nyár** oszlopa (**9 tanuló**).

Tehát **nyáron** született a legtöbb tanuló.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Havi születésnapok',
      difficulty: 2,
      scenario: 'Egy osztályban feljegyezték, melyik hónapban hány tanuló ünnepli születésnapját.',
      question: 'Melyik hónapban született a **legtöbb** tanuló?',
      visual: {
        type: 'barChart',
        xLabel: 'Hónap',
        yLabel: 'Tanulók',
        yMin: 0,
        yMax: 6,
        bars: [
          {
            label: 'Jan',
            value: 2,
            color: '#2563eb'
          },
          {
            label: 'Feb',
            value: 1,
            color: '#0ea5e9'
          },
          {
            label: 'Már',
            value: 3,
            color: '#84cc16'
          },
          {
            label: 'Ápr',
            value: 5,
            color: '#22c55e'
          },
          {
            label: 'Máj',
            value: 4,
            color: '#f59e0b'
          },
          {
            label: 'Jún',
            value: 2,
            color: '#f97316'
          }
        ]
      },
      options: ['Január', 'Március', 'Április', 'Június'],
      answer: 'Április',
      keywords: ['oszlopdiagram', 'maximum'],
      solution: `**A legmagasabb oszlop (5) az áprilishoz tartozik.**

**A helyes válasz: Április.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '1.2',
      title: 'Fizikajegyek — módusz',
      difficulty: 2,
      scenario: 'A pontdiagram a 8.a osztály egyik csoportjának 15 tanulója által kapott fizikadolgozat-jegyeket mutatja.',
      question: 'Mennyi a jegyek **módusza**?',
      visual: {
        type: 'dotPlot',
        values: [1, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5],
        xMin: 1,
        xMax: 5,
        label: 'Fizikadolgozat jegyei'
      },
      options: ['3', '4', '5', '6'],
      answer: '4',
      keywords: ['módusz', 'pontdiagram', 'statisztika'],
      solution: `A **módusz** a leggyakrabban előforduló adat.

A pontdiagramon a **4-es** jegy fölött van a legtöbb pont ($6$ darab), tehát a módusz: **4**.

*A 6 a leggyakoribb jegy előfordulási száma (gyakorisága), nem maga a módusz!*`
    }
  }
};
