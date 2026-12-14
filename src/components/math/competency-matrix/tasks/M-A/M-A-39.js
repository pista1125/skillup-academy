export default {
  id: 'M-A-39',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.4',
      thinkingSub: '2.3',
      title: 'Térkép a faluról',
      difficulty: 3,
      scenario: 'Egy falutérkép egyenes útján a számegyenes beosztásai centimétereket mutatnak. A térképen **1 cm** a valóságban **200 m**-t jelent.',
      question: 'Hány méter a távolság a valóságban az iskola és a könyvtár között?',
      visual: {
        type: 'numberLine',
        min: 0,
        max: 8,
        divisions: 8,
        labelEvery: 1,
        points: [
          {
            x: 1,
            label: 'Iskola'
          },
          {
            x: 7,
            label: 'Könyvtár'
          }
        ]
      },
      options: ['800 m', '1200 m', '1400 m', '1600 m'],
      answer: '1200 m',
      keywords: ['méretarány', 'számegyenes', 'távolság'],
      solution: `Olvassuk le a két pont közötti távolságot a számegyenesről:

- Iskola az 1-nél, Könyvtár a 7-nél van
- távolság a térképen: 7 − 1 = **6 cm**
- a valóságban: 6 · 200 = **1200 m**

*Vigyázz: az iskola nem a 0-nál, hanem az 1-nél van, ezért 7 − 1 = 6 cm a távolság!*`
    },
    6: {
      contentSub: '1.2.3',
      thinkingSub: '2.3',
      title: 'Térkép méretaránya',
      difficulty: 4,
      scenario: 'Egy térkép **méretaránya 1 : 50 000**. A térképen két település közti távolság **6 cm**.',
      question: 'Mekkora a **valós távolság** km-ben?',
      visual: {
        type: 'formula',
        formula: '6 cm × 50 000 = ?',
        variables: []
      },
      options: ['0,3 km', '3 km', '30 km', '300 km'],
      answer: '3 km',
      keywords: ['arány', 'térkép', 'mértékegység'],
      solution: 'Valós: $6 \\cdot 50000 = 300000$ cm = $3000$ m = $\\mathbf{3}$ km.'
    },
    8: {
      contentSub: '1.2.4',
      thinkingSub: '2.4',
      title: 'Turistatérkép méretaránya és gyaloglási idő',
      difficulty: 4,
      scenario: 'Egy **1 : 25 000** méretarányú turistatérképen két kilátó közötti túraútvonal hossza **24 cm**. Egy 8. osztály **4,5 km/h** átlagsebességgel gyalogol ezen a szakaszon.',
      question: 'Hány perc alatt teszi meg az osztály a két kilátó közötti utat?',
      visual: {
        type: 'formula',
        formula: 'M = 1 : 25 000',
        variables: [
          {
            name: 'Térképi távolság',
            desc: '24 cm'
          },
          {
            name: 'Átlagsebesség',
            desc: '4,5 km/h'
          }
        ]
      },
      options: ['60 perc', '80 perc', '93 perc', '120 perc'],
      answer: '80 perc',
      keywords: ['méretarány', 'térkép', 'sebesség', 'időszámítás'],
      solution: `**Valódi távolság:**
$$s = 24 \\cdot 25\\,000 = 600\\,000\\text{ cm} = 6000\\text{ m} = 6\\text{ km}$$

**Menetidő órában:**
$$t = \\dfrac{6}{4{,}5} = \\dfrac{4}{3}\\text{ óra} = 1\\dfrac{1}{3}\\text{ óra}$$

**Átváltás percre:**
$$\\dfrac{4}{3} \\cdot 60 = \\mathbf{80}\\text{ perc}$$

*A 93 perc a tipikus tizedes-óra csapda: $1{,}33$ órát sokan 1 óra 33 percnek ($60 + 33 = 93$ perc) olvasnak le.*`
    }
  }
};
