export default {
  id: 'M-K-32',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.1',
      thinkingSub: '3.1',
      title: 'Duplázódó matricagyűjtemény',
      difficulty: 5,
      scenario: 'Bence matricákat gyűjt: hétfőn **5 matricát** kapott, és utána minden nap **kétszer annyit**, mint az előző napon.',
      question: 'Hány matricája lett **összesen** az első **5 nap** (hétfőtől péntekig) végére?',
      visual: {
        type: 'sequence',
        elements: ['5', '10', '20', '40', '?']
      },
      options: ['80 matrica', '125 matrica', '155 matrica', '160 matrica'],
      answer: '155 matrica',
      keywords: ['duplázás', 'összegzés', 'sorozat'],
      solution: `Írjuk fel, hány matricát kapott az egyes napokon:
- Hétfő: 5
- Kedd: 2 · 5 = 10
- Szerda: 2 · 10 = 20
- Csütörtök: 2 · 20 = 40
- Péntek: 2 · 40 = 80

Adjuk össze mind az öt napot:
5 + 10 + 20 + 40 + 80 = **155 matrica**.

*Vigyázz: a 80 csak a pénteken kapott matricák száma, a kérdés az 5 nap összesített darabszámára vonatkozik!*`
    },
    6: {
      contentSub: '1.4.1',
      thinkingSub: '3.1',
      title: 'Sorozat — mértani képzés',
      difficulty: 6,
      scenario: 'Egy sorozat első tagja **3**, minden következő az előző **kétszerese**.',
      question: 'Mi a **7. tag**?',
      visual: {
        type: 'sequence',
        items: [3, 6, 12, 24, 48, 96, '?'],
        rule: '×2'
      },
      options: ['96', '144', '192', '256'],
      answer: '192',
      keywords: ['mértani sorozat'],
      solution: `$a_n = 3 \\cdot 2^{n-1}$.

$a_7 = 3 \\cdot 2^6 = 3 \\cdot 64 = \\mathbf{192}$.`
    },
    8: {
      contentSub: '1.1.3',
      thinkingSub: '3.2',
      title: 'Baktériumtenyészet normálalakban',
      difficulty: 6,
      scenario: 'Egy laboratóriumi tenyészetben kezdetben $2{,}5 \\cdot 10^5$ baktérium él. A baktériumok száma **40 percenként megduplázódik**. Pontosan **4 óra** elteltével fertőtlenítőszert adnak a mintához, amelynek hatására a baktériumok **80%-a elpusztul**.',
      question: 'Hány baktérium marad életben a fertőtlenítés után, normálalakban felírva?',
      visual: {
        type: 'table',
        caption: 'Kísérleti paraméterek',
        headers: ['Jellemző', 'Érték'],
        rows: [
          ['Kezdeti darabszám', '2,5 · 10⁵ db'],
          ['Duplázódási idő', '40 perc'],
          ['Növekedési időtartam', '4 óra'],
          ['Elpusztult arány', '80%']
        ]
      },
      options: ['3,2 · 10⁵', '1,6 · 10⁶', '3,2 · 10⁶', '1,28 · 10⁷'],
      answer: '3,2 · 10⁶',
      keywords: ['normálalak', 'hatványozás', 'százalékszámítás'],
      solution: `**Duplázódások száma:** $4\\text{ óra} = 240\\text{ perc}$, tehát $240 : 40 = 6$ duplázódás történik.

A baktériumok száma $2^6 = 64$-szeresére nő:
$$2{,}5 \\cdot 10^5 \\cdot 64 = 160 \\cdot 10^5 = 1{,}6 \\cdot 10^7.$$

**Fertőtlenítés után:** ha 80% elpusztul, akkor **20%** ($0{,}2$) marad életben:
$$0{,}2 \\cdot 1{,}6 \\cdot 10^7 = 0{,}32 \\cdot 10^7 = \\mathbf{3{,}2 \\cdot 10^6}.$$

*A $1{,}28 \\cdot 10^7$ az elpusztult 80%-ot adja meg; a $3{,}2 \\cdot 10^5$-nél elcsúszott a 10-es hatvány kitevője; az $1{,}6 \\cdot 10^6$ pedig 5 duplázódás eredménye.*`
    }
  }
};
