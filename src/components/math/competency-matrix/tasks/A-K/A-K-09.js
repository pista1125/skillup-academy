export default {
  id: 'A-K-09',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '3.2',
      title: 'Erdei túra égtájakkal',
      difficulty: 5,
      scenario: 'Bence a táborból (O) indulva túrázik. Először **400 m**-t megy **északra**, majd **600 m**-t **keletre**, utána **400 m**-t **délre**, végül **250 m**-t **nyugatra**.',
      question: 'Milyen messze és milyen irányban van most Bence a tábortól?',
      visual: {
        type: 'compass',
        center: 'O',
        points: []
      },
      options: ['350 m-re keletre', '350 m-re nyugatra', '850 m-re keletre', '1650 m-re északra'],
      answer: '350 m-re keletre',
      keywords: ['égtájak', 'távolság', 'ellentétes irány'],
      solution: `Vizsgáljuk külön az észak–dél és a kelet–nyugat irányú szakaszokat!

- **Észak–dél:** 400 m északra, majd 400 m délre → pontosan visszajutott ugyanabba a vonalba (0 m eltérés).
- **Kelet–nyugat:** 600 m keletre, majd 250 m nyugatra → 600 − 250 = **350 m keletre**.

Bence tehát **350 m-re keletre** van a tábortól.

*Vigyázz: a 600 m és a 250 m ellentétes irányú, ezért kivonjuk őket egymásból, nem összeadjuk!*`
    },
    6: {
      contentSub: '3.3.1',
      thinkingSub: '3.3',
      title: 'Túraútvonal égtájak szerint',
      difficulty: 7,
      scenario: 'Egy turista a **(0; 0)** pontból indul. Először **3 egységet északra** megy, majd **4 egységet keletre**, utána **2 egységet délre**, végül **1 egységet nyugatra**.',
      question: 'Hol lesz végül, és milyen **irányban** van a kiindulóponthoz képest?',
      visual: {
        type: 'compass',
        center: 'Start',
        points: [
          {
            label: 'Cél',
            direction: 'NE'
          }
        ]
      },
      answer: '(3; 1); északkeletre',
      keywords: ['égtájak', 'koordináta', 'útvonal'],
      solution: `**Lépések:**

1. Start: $(0;\\ 0)$.
2. $+3$ északra: $(0;\\ 3)$.
3. $+4$ keletre: $(4;\\ 3)$.
4. $-2$ délre: $(4;\\ 1)$.
5. $-1$ nyugatra: $(\\mathbf{3;\\ 1})$.

**Irány:** $x > 0$ és $y > 0$ → a kiindulóponttól **északkeletre** található.`
    },
    8: {
      contentSub: '3.3.1',
      thinkingSub: '3.2',
      title: 'Tájfutópálya légvonalban',
      difficulty: 5,
      scenario: `Egy tájfutó a rajtpontból indulva az iránytű szerint az alábbi három egyenes szakaszt futja le:

1. **800 m** északra,
2. **1200 m** keletre,
3. **300 m** délre.`,
      question: 'Milyen messze van légvonalban a célpont a rajtponttól?',
      visual: {
        type: 'compass',
        center: 'Rajt',
        points: [
          {
            direction: 'N',
            label: 'É'
          },
          {
            direction: 'E',
            label: 'K'
          },
          {
            direction: 'S',
            label: 'D'
          }
        ]
      },
      options: ['1300 m', '1630 m', '1700 m', '2300 m'],
      answer: '1300 m',
      keywords: ['égtájak', 'Pitagorasz-tétel', 'elmozdulás'],
      solution: `**Eredő elmozdulás irányonként:**
- Észak–dél: $800 - 300 = 500\\text{ m}$ északra,
- Kelet–nyugat: $1200\\text{ m}$ keletre.

A két irány merőleges egymásra, így a légvonalbeli távolság (Pitagorasz-tétel):
$d = \\sqrt{500^2 + 1200^2} = \\sqrt{250\\,000 + 1\\,440\\,000} = \\sqrt{1\\,690\\,000} = \\mathbf{1300\\text{ m}}$.

*Az 1700 m az eredő szakaszok összege ($500 + 1200$), a 2300 m a teljes lefutott út, az 1630 m pedig akkor jön ki, ha a 300 m-t kivonás helyett hozzáadjuk a 800 m-hez.*`
    }
  }
};
