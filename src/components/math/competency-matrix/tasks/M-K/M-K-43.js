export default {
  id: 'M-K-43',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '3.2',
      title: 'Délutáni programtervezés',
      difficulty: 4,
      scenario: 'Barnabás **14:15-kor** indul el otthonról. A séta a zeneteremig **20 perc**, a zongoraóra **45 perc**, utána **15 percet** sétál a könyvtárba, ahol **35 percet** olvas.',
      question: 'Hány órakor lép ki a könyvtárból?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Indulás otthonról',
            h: 14,
            m: 15
          }
        ]
      },
      options: ['15:50-kor', '16:00-kor', '16:10-kor', '16:20-kor'],
      answer: '16:10-kor',
      keywords: ['időszámítás', 'menetrend', 'óra'],
      solution: `Adjuk össze az összes időtartamot:
20 + 45 + 15 + 35 = **115 perc**.

Váltsuk át órára és percre (1 óra = 60 perc):
115 perc = **1 óra 55 perc**.

Adjuk hozzá a 14:15-höz:
- 14:15 + 1 óra = 15:15
- 15:15 + 45 perc = 16:00
- 16:00 + 10 perc = **16:10**

*Vigyázz: egy óra 60 perc, nem 100 perc — ezért 15:15 + 55 perc nem 15:70, hanem 16:10!*`
    },
    6: {
      contentSub: '1.1.4',
      thinkingSub: '3.3',
      title: 'Valószínűség — dobókocka',
      difficulty: 6,
      scenario: 'Két szabályos dobókockával dobunk egyszerre.',
      question: 'Mekkora a valószínűsége, hogy az összeg **pontosan 7**?',
      visual: {
        type: 'table',
        caption: 'Kedvező esetek (7 összeg)',
        headers: ['1. kocka', '2. kocka'],
        rows: [
          ['1', '6'],
          ['2', '5'],
          ['3', '4'],
          ['4', '3'],
          ['5', '2'],
          ['6', '1']
        ]
      },
      options: ['1/12', '1/6', '1/4', '1/2'],
      answer: '1/6',
      keywords: ['valószínűség', 'dobókocka'],
      solution: `Összes eset: $6 \\cdot 6 = 36$. Kedvező: 6 eset.

$P = 6/36 = \\mathbf{1/6}$.`
    },
    8: {
      contentSub: '1.4.2',
      thinkingSub: '3.6',
      title: 'Könyvek dobozolása maradékkal',
      difficulty: 7,
      scenario: 'Egy iskolai könyvtárba **100 és 200 közötti** számú új könyv érkezett. A könyvtáros kipróbált háromféle csomagolást, és a táblázatban feljegyezte, hány könyv maradt ki.',
      question: 'Hány új könyv érkezett a könyvtárba?',
      visual: {
        type: 'table',
        caption: 'Csomagolási próbák eredménye',
        headers: ['Csoportméret', 'Kimaradó könyvek száma'],
        rows: [
          ['6-osával', '4 könyv marad ki'],
          ['8-asával', '6 könyv marad ki'],
          ['5-ösével', '0 könyv marad ki']
        ]
      },
      options: ['130', '160', '170', '190'],
      answer: '190',
      keywords: ['maradékos osztás', 'közös többszörös', 'esetvizsgálat'],
      solution: `Vegyük észre, hogy 6-osával csomagolva 4 marad ki (vagyis **2 hiányzik** a következő teljes 6-oshoz), és 8-asával csomagolva 6 marad ki (itt is **2 hiányzik** a következő 8-ashoz)!

Ezért $N + 2$ osztható 6-tal és 8-cal is, tehát osztható a legkisebb közös többszörösükkel:
$$\\text{lkkt}(6; 8) = 24 \\implies N = 24k - 2.$$

A 100 és 200 közötti ilyen számok:
- $24 \\cdot 5 - 2 = 118$,
- $24 \\cdot 6 - 2 = 142$,
- $24 \\cdot 7 - 2 = 166$,
- $24 \\cdot 8 - 2 = \\mathbf{190}$.

Ezek közül egyedül a **190** osztható 5-tel ($190 = 5 \\cdot 38$). Ellenőrzés: $190 = 6 \\cdot 31 + 4$ és $190 = 8 \\cdot 23 + 6$.`
    }
  }
};
