export default {
  id: 'S-T-47',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '1.4',
      title: 'Ügyességi játék pontjainak átlaga',
      difficulty: 4,
      scenario: 'Három jóbarát pontokat gyűjtött egy ügyességi játékban: **Dóra 10 pontot**, **Gergő 14 pontot**, **Máté 12 pontot** szerzett.',
      question: 'Mennyi a három gyerek pontszámának az **átlaga**?',
      options: ['11 pont', '12 pont', '13 pont', '36 pont'],
      answer: '12 pont',
      keywords: ['átlag', 'statisztikai számítás'],
      solution: `Először adjuk össze a három pontszámot:

10 + 14 + 12 = **36 pont**.

Ezután osszuk el 3 egyenlő részre: 36 : 3 = **12 pont**.`
    },
    6: {
      contentSub: '4.1',
      thinkingSub: '1.6',
      title: 'Kedvenc sorozatok',
      difficulty: 2,
      scenario: 'Az iskolai klub 40 tagja a kedvenc sorozatukra szavazott. A kördiagram az eredményt mutatja.',
      question: 'Mennyien szavaztak **Gyűrűk Urára**, ha az 25%-ot kapott?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Gyűrűk Ura (25%)',
            value: 25,
            color: '#a16207'
          },
          {
            label: 'Harry Potter (40%)',
            value: 40,
            color: '#b91c1c'
          },
          {
            label: 'Star Wars (20%)',
            value: 20,
            color: '#1e3a8a'
          },
          {
            label: 'Egyéb (15%)',
            value: 15,
            color: '#64748b'
          }
        ]
      },
      options: ['8', '10', '15', '25'],
      answer: '10',
      keywords: ['kördiagram', 'százalék'],
      solution: `$40 \\cdot 25\\% = 40 \\cdot 0{,}25 = \\mathbf{10}$ fő.

**A helyes válasz: 10.**`
    },
    8: {
      contentSub: '4.2',
      thinkingSub: '1.4',
      title: 'Könyvtári kölcsönzés — körcikk szöge',
      difficulty: 4,
      scenario: 'Az iskolai könyvtár egy havi kölcsönzéseinek műfaj szerinti megoszlását mutatja a kördiagram.',
      question: 'Hány fokos a **Sci-fi** műfajhoz tartozó körcikk középponti szöge?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Kaland',
            value: 40,
            color: '#2563eb'
          },
          {
            label: 'Sci-fi',
            value: 25,
            color: '#16a34a'
          },
          {
            label: 'Történelem',
            value: 20,
            color: '#f59e0b'
          },
          {
            label: 'Ismeretterj.',
            value: 15,
            color: '#8b5cf6'
          }
        ]
      },
      options: ['25°', '72°', '90°', '144°'],
      answer: '90°',
      keywords: ['kördiagram', 'középponti szög', 'százalék'],
      solution: `A teljes kör középponti szöge $360^\\circ$. A Sci-fi aránya a diagramról leolvasva **25%** (vagyis $\\frac{1}{4}$).

$$360^\\circ \\cdot 0{,}25 = \\mathbf{90^\\circ}$$

*A 25° a százalékszámot veszi foknak; a 72° a 20%-os Történelem, a 144° pedig a 40%-os Kaland körcikk szöge.*`
    }
  }
};
