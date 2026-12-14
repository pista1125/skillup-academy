export default {
  id: 'H-K-16',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.2',
      thinkingSub: '3.2',
      title: 'Lépcsőzetes csempeminta',
      difficulty: 6,
      scenario: 'Máté sárga csempékből épít egyre hosszabb sorokat a rajz szerint: az 1. sorban 3, a 2. sorban 5, a 3. sorban 7, a 4. sorban 9 csempe van.',
      question: 'Hány csempe lesz a **10. sorban**?',
      visual: {
        type: 'tileRows',
        rows: [
          {
            label: '1. sor',
            count: 3
          },
          {
            label: '2. sor',
            count: 5
          },
          {
            label: '3. sor',
            count: 7
          },
          {
            label: '4. sor',
            count: 9
          }
        ]
      },
      options: ['19 csempe', '20 csempe', '21 csempe', '23 csempe'],
      answer: '21 csempe',
      keywords: ['csempesor', 'adott sorszámú elem', 'szabálykövetés'],
      solution: `Keressük meg a kapcsolatot a sor sorszáma és a csempék száma között!

- 1. sor: 2 · 1 + 1 = 3
- 2. sor: 2 · 2 + 1 = 5
- 3. sor: 2 · 3 + 1 = 7
- 4. sor: 2 · 4 + 1 = 9

Minden sorban a sorszám kétszeresénél 1-gyel több csempe van.
A 10. sorban tehát: 2 · 10 + 1 = **21 csempe**.

(Ellenőrizhetjük kettesével lépkedve is: 5. sor: 11, 6.: 13, 7.: 15, 8.: 17, 9.: 19, 10.: 21.)

*Vigyázz: ha egyszerűen megduplázod a 10-et (20), lemarad az első sorban lévő plusz 1 csempe!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Sorozat összege',
      difficulty: 7,
      scenario: 'Valaki az első hónapban 500 Ft-ot tesz félre, és minden hónapban 200 Ft-tal többet, mint az előzőben.',
      question: 'Mennyit gyűjt **12 hónap** alatt?',
      visual: {
        type: 'table',
        caption: 'Befizetések',
        headers: ['Hónap', '1', '2', '3', '...', '12'],
        rows: [
          ['Összeg', '500 Ft', '700 Ft', '900 Ft', '...', '2700 Ft']
        ]
      },
      options: ['18 700 Ft', '19 200 Ft', '19 700 Ft', '38 400 Ft'],
      answer: '19 200 Ft',
      keywords: ['sorozat', 'összeg'],
      solution: `$a_{12} = 500 + 11 \\cdot 200 = 2700$.

$S = \\dfrac{(500+2700) \\cdot 12}{2} = 19200$.

**19 200 Ft.**`
    },
    8: {
      contentSub: '2.4.2',
      thinkingSub: '3.2',
      title: 'Gyufaszál-háromszögek egy dobozból',
      difficulty: 6,
      scenario: 'Gyufaszálakból egymáshoz csatlakozó szabályos háromszögek sorát építjük: 1 háromszöghöz **3**, 2 háromszöghöz **5**, 3 háromszöghöz **7**, 4 háromszöghöz **9** gyufaszál szükséges. Egy dobozban pontosan **86 gyufaszál** van.',
      question: 'Legfeljebb hány teljes háromszögből álló sort tudunk kirakni, és hány gyufaszál marad ki?',
      visual: {
        type: 'sequence',
        elements: ['3', '5', '7', '9', '…', '≤ 86']
      },
      options: [
        '28 háromszög, 2 szál marad',
        '41 háromszög, 3 szál marad',
        '42 háromszög, 1 szál marad',
        '43 háromszög, 0 szál marad'
      ],
      answer: '42 háromszög, 1 szál marad',
      keywords: ['szabálykövetés', 'általános tag', 'egyenlőtlenség', 'maradék'],
      solution: `Az első háromszöghöz $3$ szál kell, majd minden újabb háromszöghöz csak $2$ további szál. Így $n$ háromszöghöz:
$$a_n = 2n + 1\\text{ gyufaszál szükséges.}$$

**Feltétel:**
$$2n + 1 \\le 86$$
$$2n \\le 85 \\Rightarrow n \\le 42{,}5.$$

Legfeljebb **42 teljes háromszög** rakható ki, ehhez $2 \\cdot 42 + 1 = 85$ gyufaszál kell, tehát **1 szál marad** ki.

*A 43 háromszög ($86 : 2$) elfelejti a kezdő $+1$ szálat; a 28 háromszög ($86 : 3$) pedig különálló háromszögekkel számol a közös oldalak nélkül.*`
    }
  }
};
