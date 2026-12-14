export default {
  id: 'S-T-37',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '1.4',
      title: 'Tornaruha összeállítása',
      difficulty: 2,
      scenario: 'Zoli **3 különböző póló** (fehér, kék, zöld) és **2 rövidnadrág** (fekete, szürke) közül választhat tornaórára.',
      question: 'Hányféleképpen öltözhet fel Zoli?',
      options: ['5-féleképpen', '6-féleképpen', '8-féleképpen', '9-féleképpen'],
      answer: '6-féleképpen',
      keywords: ['kombinatorika', 'összeszámlálás', 'szorzás'],
      solution: `Mind a 3 pólóhoz 2 különböző nadrágot vehet fel:

3 · 2 = **6-féleképpen** öltözhet fel.`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '1.6',
      title: 'Öltözködés — szorzási elv',
      difficulty: 2,
      scenario: 'Marinak **2 féle** pólója (piros, kék) és **3 féle** nadrágja (fekete, kék, fehér) van.',
      question: 'Hányféleképpen öltözhet fel?',
      options: ['2', '5', '6', '8'],
      answer: '6',
      keywords: ['kombinatorika', 'szorzási elv'],
      solution: `**Szorzási elv:** Minden pólóhoz 3 nadrág választható.

$$2 \\cdot 3 = \\mathbf{6}$$

**A helyes válasz: 6.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '1.4',
      title: 'Szekrénykód — szorzási szabály',
      difficulty: 2,
      scenario: 'Az uszodai öltözőszekrényhez 3 karakteres kódot kell beállítani: az első helyre 4-féle betű (A, B, C, D), a második helyre 5-féle számjegy (1, 2, 3, 4, 5), a harmadik helyre 2-féle jel (*, #) választható.',
      question: 'Hány különböző szekrénykód állítható be?',
      options: ['11', '20', '32', '40'],
      answer: '40',
      keywords: ['kombinatorika', 'szorzási szabály'],
      solution: `A három választás egymástól független, ezért a lehetőségek számát összeszorozzuk:

$$4 \\cdot 5 \\cdot 2 = \\mathbf{40}$$

*A 11 az összeadás hibája ($4 + 5 + 2$), a 20 pedig csak az első két helyet szorozza össze.*`
    }
  }
};
