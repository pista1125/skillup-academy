export default {
  id: 'S-A-30',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Iskolai focimeccsek nézői',
      difficulty: 4,
      scenario: 'Az iskolai focibajnokság négy mérkőzésén megszámolták a nézőket. Az eredményeket a táblázat mutatja.',
      question: 'Hány néző volt **átlagosan** egy mérkőzésen?',
      visual: {
        type: 'table',
        caption: 'Nézőszámok a bajnokságon',
        headers: ['Mérkőzés', 'Nézők száma'],
        rows: [
          ['1. meccs', '35 fő'],
          ['2. meccs', '42 fő'],
          ['3. meccs', '38 fő'],
          ['4. meccs', '45 fő']
        ]
      },
      options: ['38 néző', '40 néző', '42 néző', '160 néző'],
      answer: '40 néző',
      keywords: ['átlag', 'táblázat', 'összegzés'],
      solution: `1. Adjuk össze a négy mérkőzés nézőszámát:
35 + 42 + 38 + 45 = 160 néző.

2. Osszuk el a mérkőzések számával (4-gyel):
160 : 4 = **40 néző**.

*Vigyázz: a 160 a négy meccs összes nézője, az átlaghoz el kell osztani 4-gyel!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Bajnokság — mérkőzések átlagos nézőszáma',
      difficulty: 4,
      scenario: 'Egy kézilabda-bajnokság 5 mérkőzésének nézőszámát a táblázat mutatja.',
      question: 'Mennyi a mérkőzések **átlagos nézőszáma**?',
      visual: {
        type: 'frequencyTable',
        caption: 'Mérkőzések nézőszáma',
        headers: ['Forduló', 'Nézők'],
        rows: [
          ['1.', 420],
          ['2.', 380],
          ['3.', 510],
          ['4.', 290],
          ['5.', 400]
        ]
      },
      options: ['380', '400', '420', '450'],
      answer: '400',
      keywords: ['átlag', 'számtani közép'],
      solution: `**Összeg:** $420 + 380 + 510 + 290 + 400 = 2000$.

**Mérkőzések száma:** $5$.

$$\\bar{x} = \\dfrac{2000}{5} = \\mathbf{400}$$

**A helyes válasz: 400.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Focibajnokság — átlagos gólszám',
      difficulty: 4,
      scenario: 'Az iskolai kispályás focibajnokság 20 mérkőzésén esett gólok számát az alábbi gyakorisági táblázat foglalja össze.',
      question: 'Mennyi a mérkőzésenkénti átlagos gólszám?',
      visual: {
        type: 'frequencyTable',
        caption: 'Gólok száma mérkőzésenként',
        headers: ['Gólok száma', 'Mérkőzések száma'],
        rows: [
          ['0', 2],
          ['1', 5],
          ['2', 6],
          ['3', 4],
          ['4', 2],
          ['5', 1]
        ]
      },
      options: ['2,0', '2,1', '2,5', '3,0'],
      answer: '2,1',
      keywords: ['gyakorisági táblázat', 'súlyozott átlag'],
      solution: `Először összeadjuk az összes rúgott gólt (gólszám $\\cdot$ gyakoriság):

$$0 \\cdot 2 + 1 \\cdot 5 + 2 \\cdot 6 + 3 \\cdot 4 + 4 \\cdot 2 + 5 \\cdot 1 = 0 + 5 + 12 + 12 + 8 + 5 = 42$$

Ezt elosztjuk a mérkőzések számával ($20$):

$$\\text{Átlag} = \\frac{42}{20} = \\mathbf{2{,}1}$$

*A 2,5 a 0–5 számok súlyozatlan átlaga, a 2,0 pedig a módusz és a medián.*`
    }
  }
};
