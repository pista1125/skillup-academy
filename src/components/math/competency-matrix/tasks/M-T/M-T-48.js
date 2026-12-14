export default {
  id: 'M-T-48',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.1.3',
      thinkingSub: '1.2',
      title: 'Hiányzó tag a számfelbontásban',
      difficulty: 3,
      scenario: 'Nóri helyi értékek szerint bontott fel egy négyjegyű számot, de az egyik tag lemaradt.',
      question: 'Melyik szám hiányzik a kérdőjel helyéről?',
      visual: {
        type: 'formula',
        formula: '3 000 + ? + 40 + 6 = 3 846'
      },
      options: ['a 8', 'a 80', 'a 800', 'a 8 000'],
      answer: 'a 800',
      keywords: ['számfelbontás', 'helyi érték'],
      solution: `A 3 846 számban 3 ezres (3 000), **8 százas (800)**, 4 tízes (40) és 6 egyes (6) van.

Így a kérdőjel helyére a **800** kerül.`
    },
    6: {
      contentSub: '1.1.3',
      thinkingSub: '1.1',
      title: 'Helyi érték — 25701',
      difficulty: 2,
      scenario: 'Figyeld meg a **25701** szám jegyeit.',
      question: 'Melyik helyi értéken áll a **7**-as?',
      visual: {
        type: 'table',
        caption: 'Helyi értékek',
        headers: ['TezrEk', 'Ezrek', 'Százasok', 'Tízesek', 'Egyesek'],
        rows: [
          ['2', '5', '7', '0', '1']
        ]
      },
      options: ['egyesek', 'tízesek', 'százasok', 'ezrek'],
      answer: 'ezrek',
      keywords: ['helyi érték'],
      solution: 'A **7** a **ezrek** helyén áll.'
    },
    8: {
      contentSub: '1.1.3',
      thinkingSub: '1.2',
      title: 'Negatív kitevős normálalak',
      difficulty: 4,
      scenario: 'Egy esőcsepp tömege normálalakban $4{,}5 \\cdot 10^{-2}\\text{ g}$.',
      question: 'Mennyi ez hagyományos tizedestört alakban?',
      options: ['0,45 g', '0,045 g', '0,0045 g', '450 g'],
      answer: '0,045 g',
      keywords: ['normálalak', 'negatív kitevő', 'tizedestört'],
      solution: `A $10^{-2} = \\frac{1}{100} = 0{,}01$, vagyis a tizedesvesszőt 2 helyi értékkel balra toljuk:
$$4{,}5 \\cdot 10^{-2} = 4{,}5 : 100 = \\mathbf{0{,}045\\text{ g}}$$

*A 0,0045 g a $4{,}5 \\cdot 10^{-3}$ értéke lenne (a kitevő nem a tizedesvessző utáni nullák számát, hanem az eltolás lépésszámát adja meg).*`
    }
  }
};
