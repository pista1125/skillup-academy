export default {
  id: 'A-K-26',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    6: {
      contentSub: '3.1.2',
      thinkingSub: '3.2',
      title: 'Forgásszimmetria',
      difficulty: 6,
      scenario: 'Egy **szabályos ötágú csillag** középpontja körül forgatva mikor kerül először önmagára (0°-tól különböző szög)?',
      question: 'Mekkora a legkisebb szög, amivel forgatva önmagára kerül?',
      visual: {
        type: 'formula',
        text: 'szabályos 5-ágú csillag'
      },
      options: ['36°', '60°', '72°', '90°'],
      answer: '72°',
      keywords: ['forgásszimmetria'],
      solution: '5-ágú → $\\dfrac{360°}{5} = \\mathbf{72°}$.'
    }
  }
};
