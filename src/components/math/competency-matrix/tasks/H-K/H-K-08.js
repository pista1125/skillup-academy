export default {
  id: 'H-K-08',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Bábszínházi nézőtér',
      difficulty: 6,
      scenario: 'Egy bábszínház nézőterén az első sorban **12 szék** van. Minden hátrébb lévő sorban **3 székkel több** áll, mint az előtte lévőben.',
      question: 'Hány szék van összesen az **első 6 sorban**?',
      visual: {
        type: 'table',
        caption: 'Székek száma soronként',
        headers: ['Sor', '1.', '2.', '3.', '4.', '5.', '6.'],
        rows: [
          ['Székek', '12', '15', '18', '?', '?', '?']
        ]
      },
      options: ['27 szék', '90 szék', '117 szék', '120 szék'],
      answer: '117 szék',
      keywords: ['sorozat összege', 'szabálykövetés', 'táblázat'],
      solution: `Számoljuk ki a hiányzó sorok székszámát (+3 minden sorban):

- 1. sor: 12
- 2. sor: 15
- 3. sor: 18
- 4. sor: 21
- 5. sor: 24
- 6. sor: 27

Adjuk össze ügyesen, párosítva a szélekről befelé:
(12 + 27) + (15 + 24) + (18 + 21) = 39 + 39 + 39 = 3 · 39 = **117 szék**.

*Vigyázz: a 27 csak a 6. sor székeinek száma, a 90 pedig az első 5 sor összege!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Színházlátogatók',
      difficulty: 6,
      scenario: 'Egy színház az első napon **80 nézőt** fogadott. Minden nap **15 nézővel többet**, mint az előző napon.',
      question: 'Hány nézőt fogadtak összesen az **első 10 nap** alatt?',
      visual: {
        type: 'table',
        caption: 'Napi látogatószám',
        headers: ['Nap', '1.', '2.', '3.', '...', '10.'],
        rows: [
          ['Nézők', '80', '95', '110', '...', '?']
        ]
      },
      options: ['1 400', '1 475', '1 550', '1 625'],
      answer: '1 475',
      keywords: ['számtani sorozat', 'összeg'],
      solution: `**Számtani sorozat:**

$a_1 = 80, d = 15$.

$a_{10} = 80 + 9 \\cdot 15 = 80 + 135 = 215$.

**Összeg:** $S_{10} = \\dfrac{(a_1 + a_{10}) \\cdot 10}{2} = \\dfrac{(80 + 215) \\cdot 10}{2} = \\dfrac{295 \\cdot 10}{2} = \\mathbf{1\\,475}$.`
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Szabadtéri színpad bevétele',
      difficulty: 6,
      scenario: 'Egy szabadtéri színpad nézőterén **12 sor** van. Az 1. sorban **14 szék** áll, és minden hátrébb lévő sorban **3-mal több** szék van, mint az előtte lévőben. Az első 4 sorba **4 000 Ft**, a hátsó 8 sorba **2 500 Ft** a belépőjegy.',
      question: 'Mennyi a maximális jegybevétel telt ház esetén?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 14
          },
          {
            label: '2. sor',
            count: 17
          },
          {
            label: '3. sor',
            count: 20
          },
          {
            label: '4. sor',
            count: 23
          }
        ]
      },
      options: ['915 000 Ft', '996 000 Ft', '1 026 000 Ft', '1 116 000 Ft'],
      answer: '1 026 000 Ft',
      keywords: ['számtani sorozat', 'összeg', 'többlépéses számítás'],
      solution: `**1. Első 4 sor székei és bevétele:**
$14 + 17 + 20 + 23 = 74$ szék.
Bevétel: $74 \\cdot 4000 = 296\\,000\\text{ Ft}$.

**2. Összes szék a 12 sorban:**
A 12. sorban: $a_{12} = 14 + 11 \\cdot 3 = 47$ szék.
$$S_{12} = \\frac{12 \\cdot (14 + 47)}{2} = 6 \\cdot 61 = 366\\text{ szék}.$$

**3. Hátsó 8 sor székei és bevétele:**
$366 - 74 = 292$ szék.
Bevétel: $292 \\cdot 2500 = 730\\,000\\text{ Ft}$.

**4. Teljes bevétel:**
$$296\\,000 + 730\\,000 = \\mathbf{1\\,026\\,000\\text{ Ft}}.$$

*A 915 000 Ft akkor adódik, ha az összes 366 székre az olcsóbb, 2 500 Ft-os jegyárral számolunk.*`
    }
  }
};
