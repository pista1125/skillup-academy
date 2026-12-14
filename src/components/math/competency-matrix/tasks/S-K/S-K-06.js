export default {
  id: 'S-K-06',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Uzsonna a büféből',
      difficulty: 5,
      scenario: 'A büfében 3-féle szendvics (sajtos, sonkás, vajas) és 3-féle ital (tea, kakaó, almalé) közül választhatunk egy-egy darabot. Peti azonban **a sonkás szendvics mellé nem kér kakaót**, a többi párosítás mind jó neki.',
      question: 'Hányféle uzsonnát állíthat össze Peti?',
      visual: {
        type: 'treeDiagram',
        root: 'Uzsonna',
        levels: [
          {
            label: 'Szendvics',
            branches: ['Sajtos', 'Sonkás', 'Vajas']
          },
          {
            label: 'Ital',
            branches: ['Tea', 'Kakaó', 'Almalé']
          }
        ]
      },
      options: ['6-féle', '7-féle', '8-féle', '9-féle'],
      answer: '8-féle',
      keywords: ['kombinatorika', 'fadiagram', 'feltétel'],
      solution: `Feltétel nélkül mind a 3 szendvicshez 3-féle italt választhatna:
3 · 3 = **9-féle** uzsonna.

Ebből pontosan **1** párosítás (sonkás szendvics + kakaó) esik ki:
9 − 1 = **8-féle** uzsonna marad.

*Vigyázz: a többi szendvics mellé továbbra is kérhet kakaót, és a sonkás mellé is kérhet teát vagy almalevet!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Menü összeállítása',
      difficulty: 6,
      scenario: 'Az étteremben **3 leves**, **4 főétel** és **2 desszert** közül lehet választani. Egy **teljes menü** mindhárom fogást tartalmaz.',
      question: 'Hányféle **különböző** teljes menüt lehet összeállítani?',
      visual: {
        type: 'treeDiagram',
        root: 'Menü',
        levels: [
          {
            label: 'Leves',
            branches: ['húsleves', 'paradicsom', 'gulyás']
          },
          {
            label: 'Főétel',
            branches: ['rántott hús', 'pörkölt', 'hal', 'tészta']
          },
          {
            label: 'Desszert',
            branches: ['palacsinta', 'fagylalt']
          }
        ]
      },
      options: ['9', '14', '18', '24'],
      answer: '24',
      keywords: ['szorzási elv', 'kombinatorika', 'háromszintű fa'],
      solution: `**Három egymás utáni választás — szorzási szabály:**

$$3 \\cdot 4 \\cdot 2 = \\mathbf{24}$$

A fa **3 ágra**, majd minden ág **4-4 ágra**, végül minden ág **2-2 ágra** bomlik, összesen $3 \\cdot 4 \\cdot 2 = 24$ levél.

**A helyes válasz: 24 menü.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Ebédmenü feltétellel',
      difficulty: 5,
      scenario: 'Egy étterem ebédmenüjében egy főételt, egy köretet és egy italt választhatunk a táblázatból. A **bolognai tészta** azonban önálló egytálétel, ezért ahhoz **nem jár köret**; a többi három főétel mellé mindhárom köret választható.',
      question: 'Hány különböző ebédmenü állítható össze?',
      visual: {
        type: 'table',
        caption: 'Ebédmenü kínálat',
        headers: ['Főétel (4)', 'Köret (3)', 'Ital (3)'],
        rows: [
          ['Rántott csirke', 'Rizs', 'Ásványvíz'],
          ['Grillezett hal', 'Sült burgonya', 'Limonádé'],
          ['Cézár-saláta', 'Párolt zöldség', 'Jeges tea'],
          ['Bolognai tészta (köret nélkül)', '—', '—']
        ]
      },
      options: ['19', '27', '30', '36'],
      answer: '30',
      keywords: ['kombinatorika', 'szorzási szabály', 'esetszétválasztás'],
      solution: `Válasszuk szét két esetre a főétel szerint:

- **Körettel választható főételek (3 db):** $3 \\text{ főétel} \\cdot 3 \\text{ köret} \\cdot 3 \\text{ ital} = 27$ menü.
- **Bolognai tészta (köret nélkül):** $1 \\text{ főétel} \\cdot 3 \\text{ ital} = 3$ menü.

Összesen: $27 + 3 = \\mathbf{30}$ különböző menü.

*A 36 a feltétel figyelmen kívül hagyása ($4 \\cdot 3 \\cdot 3$), a 27 pedig a bolognai tészta teljes kihagyása.*`
    }
  }
};
