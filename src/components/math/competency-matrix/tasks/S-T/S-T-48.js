export default {
  id: 'S-T-48',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Iskolai vásár — sütemények',
      difficulty: 3,
      scenario: 'Az iskolai vásáron feljegyezték, hány darab fogyott az egyes süteményekből.',
      question: 'Mennyivel több **kakaós csiga** fogyott, mint **pogácsa**?',
      visual: {
        type: 'frequencyTable',
        caption: 'Eladott sütemények',
        headers: ['Sütemény', 'Eladott darab'],
        rows: [
          ['Kakaós csiga', 45],
          ['Almás pite', 32],
          ['Pogácsa', 28],
          ['Túróstáska', 35]
        ]
      },
      options: ['13 darabbal', '17 darabbal', '27 darabbal', '73 darabbal'],
      answer: '17 darabbal',
      keywords: ['táblázat', 'különbség', 'terjedelem'],
      solution: `Kakaós csigából **45 darab**, pogácsából **28 darab** fogyott.

45 − 28 = **17 darabbal** fogyott több kakaós csiga.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Fesztivál — étkezési fogyasztás',
      difficulty: 2,
      scenario: 'Egy fesztiválon feljegyezték, mennyi fogyott egyes ételekből.',
      question: 'Hány adag **lángos** fogyott?',
      visual: {
        type: 'frequencyTable',
        caption: 'Fesztiváli fogyasztás',
        headers: ['Étel', 'Adag'],
        rows: [
          ['Lángos', 145],
          ['Hamburger', 98],
          ['Gyros', 112],
          ['Palacsinta', 76]
        ]
      },
      options: ['76', '98', '112', '145'],
      answer: '145',
      keywords: ['táblázat', 'leolvasás'],
      solution: `**A Lángos sorában 145 áll.**

**A helyes válasz: 145.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Célba dobás — átlag gyakorisági táblázatból',
      difficulty: 4,
      scenario: 'A sportnapon **20** tanuló négy-négy kísérlettel dobott célba. Az elért találatok számát a gyakorisági táblázat foglalja össze.',
      question: 'Mennyi a 20 tanuló találatainak **átlaga**?',
      visual: {
        type: 'frequencyTable',
        caption: 'Célba dobás eredményei',
        headers: ['Találatok száma', 'Tanulók száma (fő)'],
        rows: [
          ['0 találat', 1],
          ['1 találat', 4],
          ['2 találat', 7],
          ['3 találat', 6],
          ['4 találat', 2]
        ]
      },
      options: ['2', '2,2', '2,5', '4'],
      answer: '2,2',
      keywords: ['átlag', 'gyakorisági táblázat', 'súlyozott átlag'],
      solution: `Számoljuk össze az összes találatot (minden értéket szorozva a gyakoriságával):

$$0 \\cdot 1 + 1 \\cdot 4 + 2 \\cdot 7 + 3 \\cdot 6 + 4 \\cdot 2 = 0 + 4 + 14 + 18 + 8 = 44$$

Osztva a tanulók számával ($20$):
$$\\text{Átlag} = \\frac{44}{20} = \\mathbf{2{,}2}$$

*A 2 csak a lehetséges találatszámok (0, 1, 2, 3, 4) egyszerű átlaga a gyakoriságok figyelembevétele nélkül; a 4 a gyakoriságok átlaga ($20 : 5$).*`
    }
  }
};
