export default {
  id: 'M-K-18',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.1.1',
      thinkingSub: '3.1',
      title: 'Vízállomás és célkapu a futópályán',
      difficulty: 4,
      scenario: 'A számegyenes egy futópálya métereit mutatja **200 m**-től **600 m**-ig, egyenlő beosztásokkal. Az **A** pontnál vízállomás, a **B** pontnál célkapu van.',
      question: 'Hány métert fut az, aki a vízállomástól elmegy a célkapuig, majd **vissza is fut** a vízállomáshoz?',
      visual: {
        type: 'numberLine',
        min: 200,
        max: 600,
        divisions: 8,
        labelEvery: 2,
        points: [
          {
            x: 350,
            label: 'A'
          },
          {
            x: 550,
            label: 'B'
          }
        ]
      },
      options: ['200 m', '350 m', '400 m', '550 m'],
      answer: '400 m',
      keywords: ['számegyenes', 'beosztás', 'távolság'],
      solution: `A 200 m és 600 m közötti 400 m-es szakasz **8 egyenlő** részre van osztva, tehát 1 beosztás 400 : 8 = **50 m**.
- **A** pont: 200 + 3 · 50 = **350 m**
- **B** pont: 200 + 7 · 50 = **550 m**

A két pont távolsága: 550 − 350 = **200 m**. Oda-vissza ennek a kétszerese: 2 · 200 = **400 m**.

*Vigyázz: a 200 m csak az odaút, de a kérdés az oda-vissza távot kérdezi!*`
    },
    6: {
      contentSub: '1.4.1',
      thinkingSub: '3.2',
      title: 'LKKT — 2, 5, 10 évente',
      difficulty: 6,
      scenario: 'Három ünnep találkozik 2024-ben. Utána A 2, B 5, C 10 évente ismétlődik.',
      question: 'Mikor esnek **legközelebb** egybe?',
      visual: {
        type: 'timelineYears',
        start: 2024,
        end: 2038,
        series: [
          {
            label: 'A',
            step: 2,
            color: '#2563eb'
          },
          {
            label: 'B',
            step: 5,
            color: '#16a34a'
          },
          {
            label: 'C',
            step: 10,
            color: '#ef4444'
          }
        ]
      },
      options: ['2029', '2034', '2039', '2044'],
      answer: '2034',
      keywords: ['legkisebb közös többszörös'],
      solution: 'lkkt(2, 5, 10) = **10**. 2024 + 10 = **2034**.'
    },
    8: {
      contentSub: '1.4.1',
      thinkingSub: '3.2',
      title: 'Jótékonysági ajándékcsomagok',
      difficulty: 5,
      scenario: 'Egy iskolai jótékonysági vásárra **84 db** csokoládét, **126 db** narancsot és **168 db** müzliszeletet adományoztak. A diákok a lehető **legtöbb egyforma** ajándékcsomagot állítják össze úgy, hogy egyetlen darab se maradjon ki. Minden csomagot **1 500 Ft**-ért adnak el, de a díszcsomagolás költsége csomagonként **180 Ft**.',
      question: 'Hány forint tiszta bevétel (haszon) gyűlik össze, ha az összes csomagot eladják?',
      visual: {
        type: 'table',
        caption: 'Adományozott termékek',
        headers: ['Termék', 'Csokoládé', 'Narancs', 'Müzliszelet'],
        rows: [
          ['Darabszám', '84 db', '126 db', '168 db']
        ]
      },
      options: ['18 480 Ft', '27 720 Ft', '55 440 Ft', '63 000 Ft'],
      answer: '55 440 Ft',
      keywords: ['lnko', 'költségszámítás', 'bevétel'],
      solution: `1. **Legtöbb egyforma csomag száma:**
   $$84 = 2 \\cdot 42, \\quad 126 = 3 \\cdot 42, \\quad 168 = 4 \\cdot 42.$$
   Mivel $\\text{lnko}(2, 3, 4) = 1$, ezért $\\text{lnko}(84, 126, 168) = \\mathbf{42}$ csomag készíthető.
2. **Tiszta bevétel csomagonként:**
   $$1500 - 180 = 1320 \\text{ Ft.}$$
3. **Összes tiszta bevétel:**
   $$42 \\cdot 1320 = \\mathbf{55\\,440 \\text{ Ft.}}$$

*A 63 000 Ft a csomagolási költség levonásának elmulasztása ($42 \\cdot 1500$); a 27 720 Ft a 21 csomagos, nem maximális felosztás eredménye.*`
    }
  }
};
