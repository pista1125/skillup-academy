export default {
  id: 'H-T-12',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Kirándulóvonat menetrendje',
      difficulty: 2,
      scenario: 'A táblázat az erdei kisvasút megállóit és indulási idejét mutatja.',
      question: 'Mikor indul a kisvasút a **Kilátó** megállóból?',
      visual: {
        type: 'table',
        headers: ['Megálló', 'Indulás'],
        rows: [
          ['Állomás', '9:00'],
          ['Tópart', '9:15'],
          ['Kilátó', '9:35'],
          ['Vadaspark', '9:50']
        ]
      },
      options: ['9:00-kor', '9:15-kor', '9:35-kor', '9:50-kor'],
      answer: '9:35-kor',
      keywords: ['menetrend', 'táblázat', 'leolvasás'],
      solution: `Keressük meg a táblázatban a **Kilátó** sort!

Mellette az indulási idő: **9:35-kor**.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Vonat menetrend',
      difficulty: 2,
      scenario: 'A táblázat egy vonat megállóhelyeit és érkezési időit mutatja.',
      question: 'Mennyi **ideig** tart az út **Budapest és Szeged** között?',
      visual: {
        type: 'table',
        caption: 'Menetrend',
        headers: ['Állomás', 'Érkezés'],
        rows: [
          ['Budapest', '08:10'],
          ['Kecskemét', '09:25'],
          ['Kiskunfélegyháza', '09:55'],
          ['Szeged', '10:40']
        ]
      },
      options: ['1 óra 30 perc', '2 óra', '2 óra 30 perc', '3 óra'],
      answer: '2 óra 30 perc',
      keywords: ['táblázat', 'idő', 'menetrend'],
      solution: `**Időszámítás:**

Budapestről 08:10-kor indul, Szegedre 10:40-kor érkezik.

$10{:}40 - 08{:}10 = \\mathbf{2}$ óra $\\mathbf{30}$ perc.`
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '1.4',
      title: 'Sikeres büntetődobások',
      difficulty: 2,
      scenario: 'Bence kosárlabdaedzésen **40** büntetődobást hajtott végre, és ezek közül **34** ment be a kosárba.',
      question: 'A dobásai hány százaléka volt sikeres?',
      visual: {
        type: 'table',
        caption: 'Bence dobásstatisztikája',
        headers: ['Összes dobás', 'Sikeres dobás', 'Kihagyott dobás'],
        rows: [
          ['40 db', '34 db', '6 db']
        ]
      },
      options: ['75%', '80%', '85%', '90%'],
      answer: '85%',
      keywords: ['százalékláb', 'százalékszámítás', 'arány'],
      solution: `A százalékláb a sikeres és az összes dobás hányadosa 100%-kal szorozva:
$$\\frac{34}{40} \\cdot 100\\% = \\frac{17}{20} \\cdot 100\\% = 17 \\cdot 5\\% = \\mathbf{85\\%}$$

*Ha csak $34$-ből vonjuk ki a $6$-ot, nem a helyes arányt kapjuk; mindig az összes dobáshoz (40) kell viszonyítani.*`
    }
  }
};
