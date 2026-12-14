export default {
  id: 'S-K-16',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Új játékos a kosárcsapatban',
      difficulty: 6,
      scenario: 'Egy kosárlabdacsapat **5 játékosának** átlagos magassága **140 cm**. Csatlakozik hozzájuk egy 6. játékos, aki **152 cm** magas.',
      question: 'Mennyi lett a 6 játékos **új átlagmagassága**?',
      options: ['141 cm', '142 cm', '144 cm', '146 cm'],
      answer: '142 cm',
      keywords: ['átlag', 'új elem', 'osztás'],
      solution: `Számoljuk ki az 5 játékos összmagasságát:
5 · 140 = **700 cm**.

Adjuk hozzá a 6. játékos magasságát:
700 + 152 = **852 cm**.

Osszuk el a 6 játékos között egyenlően:
852 : 6 = **142 cm**.

*Vigyázz: nem a 140 és a 152 felét (146 cm) kell venni, mert a 140 cm öt gyerek átlaga, a 152 cm pedig csak egy gyereké!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Év végi átlag súlyokkal',
      difficulty: 6,
      scenario: 'Egy tanuló jegyeinek eloszlása matekból: **2** db **2-es**, **5** db **3-as**, **8** db **4-es**, **5** db **5-ös**.',
      question: 'Mennyi az **évi átlaga** (kerekítve 2 tizedesre)?',
      options: ['3,50', '3,80', '3,92', '4,05'],
      answer: '3,80',
      keywords: ['súlyozott átlag'],
      solution: `Összes jegy: $2+5+8+5 = 20$. Összeg:

$$2 \\cdot 2 + 3 \\cdot 5 + 4 \\cdot 8 + 5 \\cdot 5 = 4 + 15 + 32 + 25 = 76$$

$$\\bar{x} = \\dfrac{76}{20} = \\mathbf{3{,}80}$$

**A helyes válasz: 3,80.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '3.2',
      title: 'Súlyozott év végi eredmény',
      difficulty: 5,
      scenario: 'Fizikából az év végi százalékos eredményt három összetevő súlyozott átlagából számítják a táblázat szerint. Nóra már teljesítette a kísérleteket és a röpdolgozatokat.',
      question: 'Legalább hány százalékos átlagot kell elérnie Nórának a **témazárókon**, hogy az összesített eredménye elérje a **80%-ot**?',
      visual: {
        type: 'table',
        caption: 'Fizika értékelési rendszer',
        headers: ['Összetevő', 'Súly', 'Nóra eredménye'],
        rows: [
          ['Kísérletek', '20%', '85%'],
          ['Röpdolgozatok', '30%', '70%'],
          ['Témazárók', '50%', '?']
        ]
      },
      options: ['80%', '82%', '84%', '85%'],
      answer: '84%',
      keywords: ['súlyozott átlag', 'egyenlet', 'százalék'],
      solution: `Jelölje $x$ a témazárók szükséges százalékos átlagát! A súlyozott átlag egyenlete:
$$0{,}20 \\cdot 85 + 0{,}30 \\cdot 70 + 0{,}50 \\cdot x = 80$$

Számoljuk ki az ismert tagokat:
$$17 + 21 + 0{,}5x = 80$$
$$38 + 0{,}5x = 80$$
$$0{,}5x = 42 \\implies x = \\mathbf{84\\%}$$

*A 85% a súlyozatlan átlag csapdája ($\\frac{85 + 70 + x}{3} = 80 \\implies x = 85\\%$).*`
    }
  }
};
