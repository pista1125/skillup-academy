export default {
  id: 'S-K-11',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.8',
      thinkingSub: '3.6',
      title: 'Vízfesték és zsírkréta',
      difficulty: 7,
      scenario: 'Egy **24 fős** rajzszakkörön minden gyerek fest vízfestékkel vagy rajzol zsírkrétával (van, aki mindkettővel). **16 gyerek** használ vízfestéket, és **13 gyerek** használ zsírkrétát.',
      question: 'Hány gyerek használ **csak vízfestéket** (zsírkrétát nem)?',
      options: ['5 gyerek', '8 gyerek', '11 gyerek', '16 gyerek'],
      answer: '11 gyerek',
      keywords: ['halmaz', 'metszet', 'logika'],
      solution: `Ha összeadjuk a két csoportot: 16 + 13 = **29**.
Mivel összesen csak 24 gyerek van, a többletet azok adják, akiket mindkét csoportban megszámoltunk:
29 − 24 = **5 gyerek** használ mindkettőt.

A vízfestékes 16 gyerekből vegyük el a mindkettőt használó 5-öt:
16 − 5 = **11 gyerek** használ csak vízfestéket.

*Vigyázz: az 5 a mindkettőt használók száma, de a kérdés a „csak vízfestéket” használókra kérdez rá!*`
    },
    6: {
      contentSub: '4.8',
      thinkingSub: '3.1',
      title: 'Három tantárgy kedvelői',
      difficulty: 7,
      scenario: `Egy 40 fős évfolyamon kérdezték a kedvenc tantárgyat (több is választható).

- **Matek:** 22 fő
- **Magyar:** 20 fő
- **Történelem:** 18 fő
- **Matek ÉS Magyar:** 10 fő
- **Matek ÉS Történelem:** 8 fő
- **Magyar ÉS Történelem:** 7 fő
- **Mindhárom:** 4 fő`,
      question: 'Hányan **nem választották egyik tantárgyat sem**?',
      options: ['0', '1', '2', '3'],
      answer: '1',
      keywords: ['halmaz', '3-halmaz', 'szitaformula'],
      solution: `**Háromhalmazos szitaformula:**

$$|M \\cup MA \\cup T| = 22+20+18-10-8-7+4 = \\mathbf{39}$$

**Egyiket sem:** $40 - 39 = \\mathbf{1}$ fő.

**A helyes válasz: 1.**`
    },
    8: {
      contentSub: '4.8',
      thinkingSub: '3.2',
      title: 'Három nyelv a nyári táborban',
      difficulty: 7,
      scenario: 'Egy nyelviskola **50 fős** nyári táborában **mindenki** tanul legalább egyet az angol, német és spanyol nyelvek közül. A felmérés adatai a táblázatban láthatók.',
      question: 'Hány diák tanul **csak németet** a táborban?',
      visual: {
        type: 'table',
        caption: 'Nyelvtanulók létszáma (50 fő)',
        headers: ['Csoport', 'Létszám (fő)'],
        rows: [
          ['Angol', 32],
          ['Német', 24],
          ['Spanyol', 18],
          ['Angol és német is', 12],
          ['Angol és spanyol is', 8],
          ['Német és spanyol is', 7]
        ]
      },
      options: ['3 fő', '5 fő', '8 fő', '11 fő'],
      answer: '8 fő',
      keywords: ['három halmaz', 'logikai szita', 'halmazműveletek'],
      solution: `**1. Mindhárom nyelvet tanulók száma ($x$) a logikai szita formulával:**
$$|A \\cup N \\cup S| = |A| + |N| + |S| - |A \\cap N| - |A \\cap S| - |N \\cap S| + x$$
$$50 = 32 + 24 + 18 - 12 - 8 - 7 + x$$
$$50 = 47 + x \\implies x = 3\\text{ fő}$$

**2. A németesek felbontása:**
- Csak angol és német: $12 - 3 = 9$ fő
- Csak német és spanyol: $7 - 3 = 4$ fő
- Mindhárom nyelv: $3$ fő

**3. Csak németet tanulók:**
$$24 - (9 + 4 + 3) = \\mathbf{8\\text{ fő}}$$

*Az 5 fő akkor jönne ki ($24 - 12 - 7 = 5$), ha elfelejtenénk visszapótolni a kétszer levont 3 főt, akik mindhárom nyelvet tanulják.*`
    }
  }
};
