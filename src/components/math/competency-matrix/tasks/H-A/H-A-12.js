export default {
  id: 'H-A-12',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.1.2',
      thinkingSub: '2.1',
      title: 'Matrica-gyűjtemény növekedése',
      difficulty: 3,
      scenario: 'Ádám állatos matricákat gyűjt. Az oszlopdiagram mutatja, hány matricája volt az első 4 hét végén.',
      question: 'Ha minden héten **ugyanannyival** több matricája lesz, hány matricája lesz a **7. hét** végén?',
      visual: {
        type: 'barChart',
        xLabel: 'Hét',
        yLabel: 'Matricák száma (db)',
        yMax: 40,
        bars: [
          {
            label: '1. hét',
            value: 12,
            color: '#2563eb'
          },
          {
            label: '2. hét',
            value: 19,
            color: '#2563eb'
          },
          {
            label: '3. hét',
            value: 26,
            color: '#2563eb'
          },
          {
            label: '4. hét',
            value: 33,
            color: '#2563eb'
          }
        ]
      },
      options: ['47 db', '50 db', '54 db', '61 db'],
      answer: '54 db',
      keywords: ['oszlopdiagram', 'növekedés', 'folytatás'],
      solution: `Nézzük meg, mennyivel nő a matricák száma hetente:
- 19 − 12 = 7
- 26 − 19 = 7
- 33 − 26 = 7

Hetente **7 matricával** lesz több. A 4. héttől a 7. hétig 3 hét telik el:
- 3 · 7 = 21 új matrica
- 33 + 21 = **54 db**`
    },
    6: {
      contentSub: '2.1.2',
      thinkingSub: '2.1',
      title: 'Zsebpénz növekedése',
      difficulty: 4,
      scenario: 'Anna zsebpénze az elmúlt hónapokban egyenletesen nőtt. A diagram alapján fel kell ismerni a szabályt.',
      question: 'Ha a növekedés folytatódik, **mennyi** lesz a zsebpénze **júniusban**?',
      visual: {
        type: 'barChart',
        xLabel: 'Hónap',
        yLabel: 'Zsebpénz (Ft)',
        yMax: 7000,
        bars: [
          {
            label: 'Jan',
            value: 2000
          },
          {
            label: 'Feb',
            value: 2800
          },
          {
            label: 'Már',
            value: 3600
          },
          {
            label: 'Ápr',
            value: 4400
          },
          {
            label: 'Máj',
            value: 5200
          }
        ],
        color: '#10b981'
      },
      options: ['5 800 Ft', '6 000 Ft', '6 200 Ft', '6 400 Ft'],
      answer: '6 000 Ft',
      keywords: ['ábrázolás', 'számtani sorozat', 'folytatás'],
      solution: `**Szabály felismerése:**

Minden hónapban $+800$ Ft a növekedés.

Május: 5 200 Ft. Június: $5\\,200 + 800 = \\mathbf{6\\,000}$ Ft.`
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '2.1',
      title: 'Csillagvizsgáló napórája — időeltérés',
      difficulty: 5,
      scenario: 'Egy csillagvizsgáló udvarán álló napóra által mutatott idő az év során eltér a hivatalos pontos időtől. A vonaldiagram megmutatja, hogy az egyes hónapok közepén hány perccel mutat többet (+) vagy kevesebbet (−) a napóra a pontos időnél.',
      question: 'Melyik állítás **IGAZ** a diagram adatai alapján?',
      visual: {
        type: 'lineChart',
        xLabel: 'Hónap',
        yLabel: 'Eltérés (perc)',
        yMin: -15,
        yMax: 20,
        series: [
          {
            name: 'Eltérés',
            color: '#0891b2',
            points: [
              {
                x: 'jan.',
                y: -8
              },
              {
                x: 'febr.',
                y: -14
              },
              {
                x: 'márc.',
                y: -9
              },
              {
                x: 'ápr.',
                y: 0
              },
              {
                x: 'máj.',
                y: 4
              },
              {
                x: 'jún.',
                y: 0
              },
              {
                x: 'júl.',
                y: -5
              },
              {
                x: 'aug.',
                y: -4
              },
              {
                x: 'szept.',
                y: 5
              },
              {
                x: 'okt.',
                y: 14
              },
              {
                x: 'nov.',
                y: 15
              },
              {
                x: 'dec.',
                y: 4
              }
            ]
          }
        ]
      },
      options: [
        'A napóra az év során egyszer sem mutatja a pontos időt.',
        'Februárban tér el a legkisebb mértékben a pontos időtől.',
        'Novemberben 15 perccel többet mutat a pontos időnél, és ekkor a legnagyobb az eltérés.',
        'Júliusban és augusztusban többet mutat a pontos időnél.'
      ],
      answer: 'Novemberben 15 perccel többet mutat a pontos időnél, és ekkor a legnagyobb az eltérés.',
      keywords: ['vonaldiagram', 'adatértelmezés', 'negatív számok'],
      solution: `Vizsgáljuk meg az egyes állításokat a grafikonról:
- Áprilisban és júniusban az eltérés $0$ perc, tehát mutatja a pontos időt (az 1. állítás hamis).
- Februárban az eltérés $-14$ perc, ami nagy eltérés, nem a legkisebb — a legkisebb érték és a legkisebb eltérés nem ugyanaz! (A 2. állítás hamis.)
- Júliusban ($-5$ perc) és augusztusban ($-4$ perc) a görbe a $0$ alatt van, tehát kevesebbet mutat (a 4. állítás hamis).
- **Novemberben** az eltérés $+15$ perc, amelynek abszolút értéke ($15$) nagyobb a februári $|-14| = 14$-nél is, így **ez az állítás igaz**.`
    }
  }
};
