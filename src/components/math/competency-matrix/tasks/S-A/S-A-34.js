export default {
  id: 'S-A-34',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '2.3',
      title: 'Tízórai az iskolai büfében',
      difficulty: 2,
      scenario: 'Az iskolai büfében 3-féle szendvics (sajtos, sonkás, szalámis) és 4-féle üdítő (alma, narancs, barack, víz) kapható.',
      question: 'Hányféle tízórait állíthatsz össze, ha 1 szendvicset és 1 üdítőt választasz?',
      options: ['7-féle tízórai', '9-féle tízórai', '12-féle tízórai', '16-féle tízórai'],
      answer: '12-féle tízórai',
      keywords: ['párosítás', 'szorzás', 'kombinatorika'],
      solution: `Mind a 3 szendvics mellé 4 különböző üdítő választható:

3 · 4 = **12-féle tízórai**.

*Vigyázz: a 3 + 4 = 7 csak akkor lenne jó, ha vagy szendvicset, vagy üdítőt választhatnál, nem pedig mindkettőt!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Menüválasztás — fesztiválon',
      difficulty: 4,
      scenario: 'Egy fesztiválon **3 féle** szendvics, **4 féle** saláta és **2 féle** italcsomag közül választhatsz. Egy menü **1 szendvicsből, 1 salátából és 1 italból** áll.',
      question: 'Hány **különböző menü** állítható össze?',
      options: ['9', '14', '20', '24'],
      answer: '24',
      keywords: ['kombinatorika', 'szorzási elv'],
      solution: `**Szorzási elv:**

$$3 \\cdot 4 \\cdot 2 = \\mathbf{24}$$

**A helyes válasz: 24.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Fesztiválmenü — kizárt párosítás',
      difficulty: 4,
      scenario: 'Egy gasztrofesztiválon egy háromfogásos menü 1 levesből, 1 főételből és 1 desszertből áll. A kínálatot a táblázat mutatja. A séf kérése szerint a gyümölcsleves mellé egyik csokoládés desszert (csokimousse, brownie) sem választható.',
      question: 'Hányféle megengedett háromfogásos menü állítható össze?',
      visual: {
        type: 'table',
        caption: 'Fesztiválmenü kínálata',
        headers: ['Fogás', 'Választható ételek'],
        rows: [
          ['Leves (3)', 'Húsleves, Paradicsomleves, Gyümölcsleves'],
          ['Főétel (4)', 'Rántott sajt, Csirkepaprikás, Lasagne, Lazac'],
          ['Desszert (3)', 'Somlói, Csokimousse, Brownie']
        ]
      },
      options: ['24', '28', '34', '36'],
      answer: '28',
      keywords: ['kombinatorika', 'szorzási szabály', 'kizárás'],
      solution: `Feltétel nélkül az összes lehetséges menü száma:

$$3 \\cdot 4 \\cdot 3 = 36$$

A kizárt kombinációk (gyümölcsleves + bármelyik a 4 főételből + valamelyik a 2 csokoládés desszertből):

$$1 \\cdot 4 \\cdot 2 = 8$$

A megengedett menük száma:

$$36 - 8 = \\mathbf{28}$$

*A 34 akkor adódik, ha csak 2-t vonunk le a 36-ból, megfeledkezve arról, hogy mind a 4 főétellel kizárt az a 2 desszert.*`
    }
  }
};
