export default {
  id: 'S-T-08',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '1.4',
      title: 'Fagylaltválasztás',
      difficulty: 2,
      scenario: 'A fagyizóban **2-féle tölcsér** (édes, ropogós) és **3-féle íz** (vanília, csoki, eper) közül választhatunk.',
      question: 'Hányféleképpen állíthatunk össze egy **1 gombócos** fagylaltot?',
      visual: {
        type: 'treeDiagram',
        root: 'Fagyi',
        levels: [
          {
            label: 'Tölcsér',
            branches: ['Édes', 'Ropogós']
          },
          {
            label: 'Íz',
            branches: ['Vanília', 'Csoki', 'Eper']
          }
        ]
      },
      options: ['5-féleképpen', '6-féleképpen', '8-féleképpen', '9-féleképpen'],
      answer: '6-féleképpen',
      keywords: ['kombinatorika', 'összeszámlálás', 'fadiagram'],
      solution: `Mindkét tölcsérhez 3-féle ízt választhatunk:
2 · 3 = **6-féleképpen** állíthatunk össze egy 1 gombócos fagylaltot.`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '1.4',
      title: 'Fagylaltgombócok — egyszerű összeszámlálás',
      difficulty: 2,
      scenario: 'A fagylaltozóban **4 féle** gombóc közül választhatsz: csokoládé, vanília, eper és pisztácia. Egy gombócot veszel, és hozzá **2 féle** öntet közül egyet: csoki vagy málna.',
      question: 'Hányféle **különböző** fagylalt-öntet párosítás lehetséges?',
      visual: {
        type: 'treeDiagram',
        root: 'Fagylalt',
        levels: [
          {
            label: 'Gombóc',
            branches: ['csoki', 'vanília', 'eper', 'pisztácia']
          },
          {
            label: 'Öntet',
            branches: ['csoki-öntet', 'málna']
          }
        ]
      },
      options: ['4', '6', '8', '10'],
      answer: '8',
      keywords: ['szorzási elv', 'kombinatorika', 'fadiagram'],
      solution: `**Szorzási szabály:**

$$4 \\cdot 2 = \\mathbf{8}$$

A fa mindegyik 4 ágánál 2-2 alsó ág van, összesen **8 levél**.

**A helyes válasz: 8.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '1.4',
      title: 'Ebédmenü összeállítása — szorzási szabály',
      difficulty: 2,
      scenario: 'Egy étterem ebédmenüjében a vendég egy levest, egy főételt és egy desszertet választhat a táblázatban látható kínálatból.',
      question: 'Hány különböző háromfogásos menü állítható össze?',
      visual: {
        type: 'table',
        caption: 'Napi menükínálat',
        headers: ['Fogás', 'Választható ételek száma'],
        rows: [
          ['Leves', '3-féle'],
          ['Főétel', '4-féle'],
          ['Desszert', '2-féle']
        ]
      },
      options: ['9', '14', '24', '36'],
      answer: '24',
      keywords: ['kombinatorika', 'szorzási szabály', 'összeszámlálás'],
      solution: `A három fogás egymástól függetlenül választható ki, ezért a lehetőségek számát összeszorozzuk:

$$3 \\cdot 4 \\cdot 2 = \\mathbf{24}.$$

*A 9 akkor jönne ki, ha szorzás helyett összeadnánk a számokat ($3 + 4 + 2$).*`
    }
  }
};
