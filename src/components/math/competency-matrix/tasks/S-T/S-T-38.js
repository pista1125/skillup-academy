export default {
  id: 'S-T-38',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '1.4',
      title: 'Tízórai választás',
      difficulty: 3,
      scenario: 'A büfében **3-féle szendvics** (sajtos, sonkás, vajas) és **4-féle gyümölcslé** (alma, narancs, barack, körte) kapható. Anna egy szendvicset és egy gyümölcslevet kér.',
      question: 'Hány különböző tízórait állíthat össze Anna?',
      options: [
        '7 különböző tízórait',
        '10 különböző tízórait',
        '12 különböző tízórait',
        '16 különböző tízórait'
      ],
      answer: '12 különböző tízórait',
      keywords: ['kombinatorika', 'összeszámlálás', 'szorzási elv'],
      solution: `Mind a 3 szendvicshez 4-féle gyümölcslevet választhat:

3 · 4 = **12 különböző tízórai** állítható össze.`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '1.6',
      title: 'Menüválasztás',
      difficulty: 2,
      scenario: 'Az étteremben **3 féle** előétel, **4 féle** főétel és **2 féle** desszert közül választhatsz.',
      question: 'Hány különböző teljes menü állítható össze?',
      options: ['9', '14', '20', '24'],
      answer: '24',
      keywords: ['kombinatorika', 'szorzási elv'],
      solution: `**Szorzási elv:**

$$3 \\cdot 4 \\cdot 2 = \\mathbf{24}$$

**A helyes válasz: 24.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '1.4',
      title: 'Diákönkormányzat — elnök és helyettes',
      difficulty: 3,
      scenario: 'A 8.c osztályból **6** tanuló jelöltette magát a diákönkormányzatba. Közülük egy **elnököt** és egy **helyettest** választanak (ugyanaz a személy nem töltheti be mindkét tisztséget).',
      question: 'Hányféleképpen választható ki az elnök és a helyettes?',
      options: ['11', '15', '30', '36'],
      answer: '30',
      keywords: ['kombinatorika', 'szorzási szabály', 'ismétlés nélküli'],
      solution: `Az elnököt $6$-féleképpen választhatjuk ki. Miután őt megválasztották, a helyettes szerepére már csak $5$ jelölt marad:

$$6 \\cdot 5 = \\mathbf{30}$$

*A 36 megengedné, hogy ugyanaz legyen az elnök és a helyettes is ($6 \\cdot 6$); a 15 akkor lenne jó, ha a két tisztség egyforma lenne (nem számítana a sorrend).*`
    }
  }
};
