export default {
  id: 'M-T-18',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.1.3',
      thinkingSub: '1.4',
      title: 'Hiányzó szám a felbontásban',
      difficulty: 2,
      scenario: 'Ádám helyi értékek szerint bontotta fel a **4638** számot, de egy szám kimaradt.',
      question: 'Melyik szám hiányzik a négyzet helyéről?',
      visual: {
        type: 'formula',
        formula: '4000 + □ + 30 + 8 = 4638'
      },
      options: ['a 6', 'a 60', 'a 600', 'a 6000'],
      answer: 'a 600',
      keywords: ['számfelbontás', 'helyi érték'],
      solution: `A 4638-ban a 6-os a százasok helyén áll, tehát **600**-at ér:

4000 + **600** + 30 + 8 = 4638.`
    },
    6: {
      contentSub: '1.3.1',
      thinkingSub: '1.5',
      title: 'Skála-leolvasás — sebesség',
      difficulty: 2,
      scenario: 'A rajzon egy sebességmérő kijelzése látható.',
      question: 'Hány km/h a leolvasott érték?',
      visual: {
        type: 'scale',
        min: 0,
        max: 100,
        step: 10,
        unit: 'km/h',
        value: 65,
        label: 'Sebességmérő'
      },
      options: ['55 km/h', '65 km/h', '75 km/h', '85 km/h'],
      answer: '65 km/h',
      keywords: ['skála', 'leolvasás'],
      solution: `A mutató **65 km/h**-nál áll.

**A helyes válasz: 65 km/h.**`
    },
    8: {
      contentSub: '1.2.3',
      thinkingSub: '1.4',
      title: 'Sajtos tészta receptje',
      difficulty: 1,
      scenario: 'A receptkártyán a hozzávalók **1 főre** vannak megadva. A hétvégi ebédre **6 főre** főznek.',
      question: 'Hány gramm sajtra lesz szükség 6 főre?',
      visual: {
        type: 'recipe',
        servingsOriginal: 1,
        servingsTarget: 6,
        ingredients: [
          {
            name: 'Tészta',
            amount: 120,
            unit: 'g'
          },
          {
            name: 'Sajt',
            amount: 45,
            unit: 'g'
          },
          {
            name: 'Tejföl',
            amount: 35,
            unit: 'g'
          }
        ],
        highlight: 'Sajt'
      },
      options: ['270 g', '240 g', '720 g', '210 g'],
      answer: '270 g',
      keywords: ['arányszámítás', 'recept', 'szorzás'],
      solution: `1 főre $45\\text{ g}$ sajt kell, ezért $6$ főre ennek hatszorosa:

$45 \\cdot 6 = \\mathbf{270}\\text{ g}$.

*A 720 g a tészta, a 210 g pedig a tejföl mennyisége 6 főre.*`
    }
  }
};
