export default {
  id: 'S-A-19',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Tízórai a büfében',
      difficulty: 5,
      scenario: 'Az iskolai büfében **2-féle** szendvics (sajtos, sonkás), **2-féle** gyümölcs (alma, körte) és **3-féle** ital (víz, tea, almalé) kapható.',
      question: 'Hányféle különböző tízórait állíthatunk össze, ha mindegyikből **egyet-egyet** választunk?',
      visual: {
        type: 'treeDiagram',
        root: 'Tízórai',
        levels: [
          {
            label: 'Szendvics',
            branches: ['Sajtos', 'Sonkás']
          },
          {
            label: 'Gyümölcs',
            branches: ['Alma', 'Körte']
          },
          {
            label: 'Ital',
            branches: ['Víz', 'Tea', 'Almalé']
          }
        ]
      },
      options: ['7 féle', '10 féle', '12 féle', '18 féle'],
      answer: '12 féle',
      keywords: ['fadiagram', 'kombinatorika', 'többlépéses'],
      solution: `Szorozzuk össze a választási lehetőségek számát:

1. Szendvics és gyümölcs együtt: 2 · 2 = **4 féle** párosítás.
2. Mindegyikhez 3-féle ital választható: 4 · 3 = **12 féle** tízórai.

*Vigyázz: ha összeadod a számokat (2 + 2 + 3 = 7), nem a párosítások számát kapod!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Ruhakombinációk — fadiagram',
      difficulty: 3,
      scenario: 'Ádám a szekrényben **3 féle** ingből, **2 féle** nadrágból és **2 féle** cipőből választhat.',
      question: 'Hány különböző öltözéket rakhat össze?',
      visual: {
        type: 'treeDiagram',
        root: 'öltözet',
        levels: [
          {
            label: 'Ing',
            branches: ['fehér', 'kék', 'piros']
          },
          {
            label: 'Nadrág',
            branches: ['farmer', 'vászon']
          },
          {
            label: 'Cipő',
            branches: ['sport', 'elegáns']
          }
        ]
      },
      options: ['6', '8', '10', '12'],
      answer: '12',
      keywords: ['szorzási elv', 'fadiagram'],
      solution: `$$3 \\cdot 2 \\cdot 2 = \\mathbf{12}$$

**A helyes válasz: 12.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Sakk-kör körmérkőzése hiányzóval',
      difficulty: 6,
      scenario: 'Az iskolai sakk-körnek **10 tagja** van. A féléves bajnokságon eredetileg mindenki mindenkivel **két játszmát** játszana (egyet világossal, egyet sötéttel), azonban az egyik diák betegség miatt egyetlen játszmán sem tudott részt venni.',
      question: 'Hány játszmát játszottak le összesen a bajnokságon?',
      visual: null,
      options: ['36', '72', '81', '90'],
      answer: '72',
      keywords: ['kombinatorika', 'körmérkőzés', 'szorzási szabály'],
      solution: `A betegség miatt $10 - 1 = 9$ játékos vett részt a bajnokságon.

Mivel mindenki mindenkivel **két** játszmát játszott (egy világos és egy sötét partit), minden játékos a másik $8$ társával játszott világossal — vagyis a rendezett párok számát keressük:
$$9 \\cdot 8 = \\mathbf{72}$$

(Másik gondolatmenet: a párok száma $\\frac{9 \\cdot 8}{2} = 36$, és minden pár 2 játszmát játszik, így $36 \\cdot 2 = 72$.)

*A 36 egyfordulós körmérkőzés lenne, a 90 pedig a 10 fős, teljes létszámú bajnokság játszmaszáma ($10 \\cdot 9$).*`
    }
  }
};
