export default {
  id: 'H-T-23',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.2.2',
      thinkingSub: '1.5',
      title: 'Kirándulótérkép léptéke',
      difficulty: 4,
      scenario: 'Egy kirándulótérképen **2 cm** a valóságban **10 km**-t jelent. A két falu közötti távolság a térképen **6 cm**.',
      question: 'Hány kilométerre van egymástól a két falu a valóságban?',
      visual: {
        type: 'table',
        headers: ['Térképen (cm)', 'Valóságban (km)'],
        rows: [
          ['2 cm', '10 km'],
          ['4 cm', '20 km'],
          ['6 cm', '?']
        ]
      },
      options: ['24 km', '25 km', '30 km', '36 km'],
      answer: '30 km',
      keywords: ['méretarány', 'térkép', 'arányosság'],
      solution: `A 6 cm pontosan háromszor annyi, mint a 2 cm:

3 · 10 = **30 km**.

(A táblázatból is látszik: minden 2 cm-rel 10 km-t nő a távolság, így 20 + 10 = **30 km**.)`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Legnagyobb érték keresése',
      difficulty: 2,
      scenario: 'A táblázat ${s.rows.length} érték.',
      question: 'Melyiknek van a **legnagyobb** értéke?',
      visual: {
        type: 'table',
        caption: 'Adatok',
        headers: ['Jel', 'Érték'],
        rows: [
          ['Piros', '45'],
          ['Kék', '38'],
          ['Zöld', '52'],
          ['Sárga', '41']
        ]
      },
      options: ['Piros', 'Kék', 'Zöld', 'Sárga'],
      answer: 'Zöld',
      keywords: ['összehasonlítás', 'adatleolvasás'],
      solution: 'A legnagyobb: **Zöld** = 52.'
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '1.4',
      title: 'Ötnapos futóedzés össztávja',
      difficulty: 4,
      scenario: 'Dóra ötnapos futóprogramot követ: az első napon 2,5 km-t fut, majd minden további napon 0,5 km-rel többet, a táblázat szerint.',
      question: 'Hány kilométert fut Dóra összesen az **öt nap** alatt?',
      visual: {
        type: 'table',
        caption: 'Napi futótávok',
        headers: ['Nap', '1.', '2.', '3.', '4.', '5.'],
        rows: [
          ['Táv (km)', '2,5', '3,0', '3,5', '4,0', '4,5']
        ]
      },
      options: ['15 km', '17 km', '17,5 km', '20 km'],
      answer: '17,5 km',
      keywords: ['sorozat összege', 'számtani sorozat', 'tizedes törtek'],
      solution: `Adjuk össze az öt nap távját (párba állítva az elsőt és az utolsót):
$$(2{,}5 + 4{,}5) + (3{,}0 + 4{,}0) + 3{,}5 = 7 + 7 + 3{,}5 = \\mathbf{17{,}5\\text{ km}}$$

Számtani sorozat összegképletével is: $S_5 = \\frac{2{,}5 + 4{,}5}{2} \\cdot 5 = 3{,}5 \\cdot 5 = 17{,}5\\text{ km}$.

*A 17 km a tizedesrész (0,5) elhagyásából adódó számolási hiba.*`
    }
  }
};
