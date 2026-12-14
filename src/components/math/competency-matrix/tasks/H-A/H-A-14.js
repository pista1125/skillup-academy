export default {
  id: 'H-A-14',
  contentArea: 'H',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '2.3',
      title: 'Kétlépéses szabálygép visszafelé',
      difficulty: 5,
      scenario: 'A varázsdoboz a bedobott számból először **kivon 8-at**, majd a kapott eredményt **megszorozza 4-gyel**. A dobozból a **36** jött ki.',
      question: 'Melyik számot dobtuk be a dobozba?',
      visual: {
        type: 'formula',
        formula: '(□ − 8) · 4 = 36'
      },
      options: ['11', '15', '17', '20'],
      answer: '17',
      keywords: ['nyitott mondat', 'zárójel', 'visszafelé számolás'],
      solution: `Haladjunk visszafelé az utolsó művelettől!

1. Utoljára 4-gyel szoroztunk, ezért most osszunk 4-gyel:
   36 : 4 = **9** (ennyi volt a zárójelben: □ − 8)
2. Előtte 8-at vontunk ki, ezért most adjunk hozzá 8-at:
   9 + 8 = **17**

*Ellenőrzés: (17 − 8) · 4 = 9 · 4 = 36. Helyes!*`
    },
    6: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Százalékalap — 40% = 8',
      difficulty: 4,
      scenario: 'Egy osztály **40%-a** 8 tanuló.',
      question: 'Hány tanuló jár az osztályba?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: '40%',
            value: 40,
            color: '#ec4899'
          },
          {
            label: '60%',
            value: 60,
            color: '#2563eb'
          }
        ]
      },
      options: ['15', '20', '25', '30'],
      answer: '20',
      keywords: ['százalékalap'],
      solution: '40% = 8 → 1% = $0.2$. 100% = **20**.'
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '2.3',
      title: 'Könyvesbolt forgalma — százalékláb',
      difficulty: 4,
      scenario: 'Az oszlopdiagram egy kis könyvesbolt négy őszi-téli hónapban eladott könyveinek darabszámát mutatja.',
      question: 'Hány százalékkal nőtt az eladott könyvek száma **októberről decemberre**?',
      visual: {
        type: 'barChart',
        xLabel: 'Hónap',
        yLabel: 'Eladott könyvek (db)',
        yMin: 0,
        yMax: 260,
        bars: [
          {
            label: 'Szept.',
            value: 120,
            color: '#94a3b8'
          },
          {
            label: 'Okt.',
            value: 150,
            color: '#2563eb'
          },
          {
            label: 'Nov.',
            value: 180,
            color: '#94a3b8'
          },
          {
            label: 'Dec.',
            value: 240,
            color: '#16a34a'
          }
        ]
      },
      options: ['37,5%', '60%', '90%', '160%'],
      answer: '60%',
      keywords: ['százalékláb', 'százalékos növekedés', 'oszlopdiagram'],
      solution: `Az októberi eladás $150$ db (ez a $100\\%$, az alap), a decemberi $240$ db.

A növekedés: $240 - 150 = 90$ db.

Százalékban az októberi alapra vetítve:
$$\\frac{90}{150} \\cdot 100\\% = 0{,}6 \\cdot 100\\% = \\mathbf{60\\%}.$$

*A 37,5% akkor jön ki, ha a 90-et a decemberi 240-hez viszonyítjuk ($90 : 240$); a 160% pedig azt jelenti, hány százaléka a decemberi az októberinek (nem a növekedés).*`
    }
  }
};
