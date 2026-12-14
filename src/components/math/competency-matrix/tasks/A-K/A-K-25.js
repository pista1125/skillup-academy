export default {
  id: 'A-K-25',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.3.1',
      thinkingSub: '3.2',
      title: 'Visszaút a kilátótól a táborba',
      difficulty: 5,
      scenario: 'A cserkészek a táborból (O) indulva elmentek a kilátóhoz: **300 m**-t **nyugatra**, majd **500 m**-t **északra**, végül **100 m**-t **keletre** sétáltak. A kilátótól két egyenes szakaszból álló legrövidebb úton akarnak **visszatérni a táborba**.',
      question: 'Merre és mennyit kell menniük vissza a táborba?',
      visual: {
        type: 'compass',
        center: 'O',
        points: []
      },
      options: [
        '500 m-t délre és 200 m-t keletre',
        '500 m-t délre és 200 m-t nyugatra',
        '500 m-t északra és 200 m-t keletre',
        '500 m-t délre és 400 m-t keletre'
      ],
      answer: '500 m-t délre és 200 m-t keletre',
      keywords: ['égtájak', 'visszaút', 'tájékozódás'],
      solution: `Először nézzük meg, hol van a kilátó a táborhoz képest!

- Nyugat–kelet irányban: 300 m nyugatra, majd 100 m keletre → **200 m-re nyugatra** a tábortól.
- Észak–dél irányban: **500 m-re északra** a tábortól.

A **visszaúthoz** mindkét irányt meg kell fordítani:
- észak helyett **500 m délre**,
- nyugat helyett **200 m keletre**.

A helyes válasz: **500 m-t délre és 200 m-t keletre**.`
    },
    6: {
      contentSub: '3.3.1',
      thinkingSub: '3.3',
      title: 'Navigáció égtájjal — visszaút',
      difficulty: 6,
      scenario: `Egy kiránduló az **iránytűvel** a következő útvonalat járja be:

- **É** 3 km, majd **K** 4 km, majd **D** 1 km, majd **Ny** 2 km.`,
      question: 'Milyen irányban és milyen messze van **a kiindulóponttól** az érkezési pont (légvonalban, Manhattan-távolságban)?',
      visual: {
        type: 'compass',
        center: 'S',
        points: [
          {
            label: 'É3',
            direction: 'N'
          },
          {
            label: 'K4',
            direction: 'E'
          },
          {
            label: 'D1',
            direction: 'S'
          },
          {
            label: 'Ny2',
            direction: 'W'
          }
        ]
      },
      options: ['ÉK, 4 km', 'ÉK, 6 km', 'É, 2 km', 'K, 2 km'],
      answer: 'ÉK, 4 km',
      keywords: ['égtájak', 'navigáció', 'vektor'],
      solution: `**Koordinátákkal** (kelet = +$x$, észak = +$y$): indulás $(0;0)$.

- É 3: $(0;3)$
- K 4: $(4;3)$
- D 1: $(4;2)$
- Ny 2: $(2;2)$

Az érkezési pont az origótól **keletre 2**, **északra 2** — tehát **északkeletre** van.

Manhattan-távolság: $|2| + |2| = \\mathbf{4}$ km.`
    },
    8: {
      contentSub: '3.3.1',
      thinkingSub: '3.2',
      title: 'Rádiókapcsolat két kerékpáros között',
      difficulty: 7,
      scenario: 'Gábor és Hanna egyszerre indul el ugyanabból a kereszteződésből. **Gábor** egyenesen **észak felé** teker **18 km/h**, **Hanna** pedig egyenesen **kelet felé** teker **24 km/h** egyenletes sebességgel. A rádiós adóvevőik **legfeljebb 12 km** légvonalbeli távolságig működnek.',
      question: 'Az indulástól számítva hány perc múlva szakad meg közöttük a rádiókapcsolat?',
      visual: {
        type: 'compass',
        center: 'Start',
        points: [
          {
            direction: 'N',
            label: 'G'
          },
          {
            direction: 'E',
            label: 'H'
          }
        ]
      },
      options: ['17 perc', '24 perc', '30 perc', '40 perc'],
      answer: '24 perc',
      keywords: ['égtájak', 'Pitagorasz-tétel', 'sebesség', 'mozgás'],
      solution: `Az északi és keleti irány merőleges egymásra, így $t$ óra múlva a kereszteződéssel derékszögű háromszöget alkotnak:
- Gábor távolsága: $18t\\text{ km}$,
- Hanna távolsága: $24t\\text{ km}$.

**Légvonalbeli távolságuk $t$ óra múlva (Pitagorasz-tétel):**
$d = \\sqrt{(18t)^2 + (24t)^2} = t \\cdot \\sqrt{324 + 576} = t \\cdot \\sqrt{900} = 30t\\text{ km}$.

A kapcsolat $d = 12\\text{ km}$-nél szakad meg:
$30t = 12 \\Rightarrow t = \\dfrac{12}{30} = 0{,}4\\text{ óra} = 0{,}4 \\cdot 60 = \\mathbf{24\\text{ perc}}$.

*A 17 perc a sebességek puszta összeadásából adódik ($12 / 42\\text{ óra}$), ami csak ellentétes irányú haladásnál lenne igaz; a 30 és 40 perc csak egyikük sebességével számol.*`
    }
  }
};
