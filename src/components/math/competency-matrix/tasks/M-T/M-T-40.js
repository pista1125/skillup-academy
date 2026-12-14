export default {
  id: 'M-T-40',
  contentArea: 'M',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Hány éves az iskola?',
      difficulty: 3,
      scenario: 'A Napfény Általános Iskolát **1985**-ben nyitották meg. A jubileumi ünnepséget **2025**-ben tartják.',
      question: 'Hány éves lesz ekkor az iskola?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '1985',
            label: 'Az iskola megnyitása',
            color: '#2563eb'
          },
          {
            t: '2025',
            label: 'Jubileumi ünnepség',
            color: '#16a34a',
            highlight: true
          }
        ]
      },
      options: ['30 éves', '35 éves', '40 éves', '45 éves'],
      answer: '40 éves',
      keywords: ['évszám', 'kivonás', 'időszámítás'],
      solution: `Számoljuk ki a két évszám különbségét!

1985-től 2000-ig 15 év telt el, 2000-től 2025-ig pedig 25 év.
15 + 25 = **40 éves** (2025 − 1985 = 40).`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '1.4',
      title: 'Évszámok — évforduló',
      difficulty: 2,
      scenario: 'Egy könyvtárat **1958**-ban alapítottak, a jubileumi rendezvényt **2023**-ban tartották.',
      question: 'Hány **éves** volt ekkor a könyvtár?',
      visual: {
        type: 'timelineYears',
        start: 1958,
        end: 2023,
        label: 'Könyvtár működése'
      },
      options: ['55', '60', '65', '70'],
      answer: '65',
      keywords: ['kivonás', 'évszám'],
      solution: '$2023 - 1958 = \\mathbf{65}$ év.'
    },
    8: {
      contentSub: '1.2.1',
      thinkingSub: '1.4',
      title: 'Sportegyesületi hűségbónusz',
      difficulty: 2,
      scenario: 'Egy sportegyesület a tagsági évek száma alapján éves hűségbónuszt ad a táblázat szerint. Gábor havi tagdíja **6400 Ft**, és idén **15 éve** tagja az egyesületnek.',
      question: 'Mekkora hűségbónuszt kap Gábor?',
      visual: {
        type: 'table',
        caption: 'Hűségbónusz a tagsági évek után',
        headers: ['Tagsági idő', 'Bónusz mértéke'],
        rows: [
          ['5 év után', '1,5 havi tagdíj'],
          ['10 év után', '2,5 havi tagdíj'],
          ['15 év után', '3,5 havi tagdíj'],
          ['20 év után', '5 havi tagdíj']
        ]
      },
      options: ['16 000 Ft', '22 400 Ft', '32 000 Ft', '96 000 Ft'],
      answer: '22 400 Ft',
      keywords: ['táblázat', 'szorzás', 'tizedestört'],
      solution: `A táblázatból leolvasható, hogy 15 év tagság után **3,5 havi tagdíj** jár:
$$3{,}5 \\cdot 6400 = 3 \\cdot 6400 + 0{,}5 \\cdot 6400 = 19\\,200 + 3200 = \\mathbf{22\\,400\\text{ Ft}}$$

*A 16 000 Ft a 10 éves, a 32 000 Ft a 20 éves bónusz; a 96 000 Ft pedig 15 · 6400 lenne.*`
    }
  }
};
