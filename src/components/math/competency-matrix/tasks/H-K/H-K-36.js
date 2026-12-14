export default {
  id: 'H-K-36',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '3.2',
      title: 'Mikor éri utol a napraforgó a babot?',
      difficulty: 6,
      scenario: 'Két palánta magasságát minden héten megmérték. A napraforgó **10 cm-ről** indult és hetente **6 cm-t** nő, a bab **22 cm-ről** indult és hetente **3 cm-t** nő.',
      question: 'Hányadik hét végén lesz a két növény **egyforma magas**, és mekkora lesz akkor a magasságuk?',
      visual: {
        type: 'lineChart',
        xLabel: 'Hét',
        yLabel: 'Magasság (cm)',
        yMin: 0,
        yMax: 40,
        series: [
          {
            name: 'Napraforgó',
            color: '#f59e0b',
            points: [
              {
                x: '0.',
                y: 10
              },
              {
                x: '1.',
                y: 16
              },
              {
                x: '2.',
                y: 22
              }
            ]
          },
          {
            name: 'Bab',
            color: '#16a34a',
            points: [
              {
                x: '0.',
                y: 22
              },
              {
                x: '1.',
                y: 25
              },
              {
                x: '2.',
                y: 28
              }
            ]
          }
        ]
      },
      options: ['3. héten, 28 cm', '4. héten, 34 cm', '5. héten, 40 cm', '4. héten, 31 cm'],
      answer: '4. héten, 34 cm',
      keywords: ['vonaldiagram', 'utolérés', 'növekedés'],
      solution: `Folytassuk mindkét növény növekedését hétről hétre:

- 2. hét: napraforgó 22 cm, bab 28 cm
- 3. hét: napraforgó 22 + 6 = 28 cm, bab 28 + 3 = 31 cm
- 4. hét: napraforgó 28 + 6 = **34 cm**, bab 31 + 3 = **34 cm**

Másképp: az induláskor 22 − 10 = 12 cm a lemaradás, és hetente 6 − 3 = 3 cm-t hoz be a napraforgó, tehát 12 : 3 = **4 hét** múlva éri utol **34 cm** magasságnál.

*Vigyázz: a 3. héten a napraforgó 28 cm, de addigra a bab is nőtt 31 cm-re!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Edzésterv — futás',
      difficulty: 6,
      scenario: 'Az első napon **2 km-t** futottál, majd minden nap **0,5 km-rel** többet. A terv **14 napos**.',
      question: 'Hány **km-t** futsz összesen?',
      visual: {
        type: 'sequence',
        elements: ['2', '2,5', '3', '...', '8,5']
      },
      options: ['66 km', '70 km', '73,5 km', '80 km'],
      answer: '73,5 km',
      keywords: ['sorozat', 'összeg'],
      solution: '$a_{14} = 2 + 13 \\cdot 0{,}5 = 8{,}5$. $S = \\dfrac{(2+8{,}5) \\cdot 14}{2} = \\mathbf{73{,}5}$ km.'
    },
    8: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Félmaraton-edzésterv össztávja',
      difficulty: 4,
      scenario: 'Réka egy **8 hetes** futóedzéstervet követ. Az 1. héten **12,5 km-t** fut, majd minden következő héten **2,5 km-rel többet**, mint az előző héten.',
      question: 'Összesen hány kilométert fut Réka a 8 hét alatt?',
      visual: {
        type: 'sequence',
        elements: ['12,5', '15', '17,5', '20', '…', '8. hét']
      },
      options: ['140 km', '160 km', '170 km', '180 km'],
      answer: '170 km',
      keywords: ['számtani sorozat', 'összeg', 'tizedes törtek'],
      solution: `A heti távok számtani sorozatot alkotnak: $a_1 = 12{,}5$, $d = 2{,}5$, $n = 8$.

**A 8. hét távja:**
$$a_8 = 12{,}5 + 7 \\cdot 2{,}5 = 12{,}5 + 17{,}5 = 30\\text{ km}.$$

**A 8 hét össztávja:**
$$S_8 = \\frac{(a_1 + a_8) \\cdot 8}{2} = (12{,}5 + 30) \\cdot 4 = 42{,}5 \\cdot 4 = \\mathbf{170\\text{ km}}.$$

*A 180 km abból a tipikus hibából adódik, hogy a 8. hétre 7 helyett 8 lépést adunk hozzá ($12{,}5 + 8 \\cdot 2{,}5 = 32{,}5$).*`
    }
  }
};
