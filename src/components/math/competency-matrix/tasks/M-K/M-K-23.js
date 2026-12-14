export default {
  id: 'M-K-23',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '3.5',
      title: 'A bábszínházi előadás játékideje',
      difficulty: 4,
      scenario: 'A két óra a bábszínházi előadás kezdetét és végét mutatja. Az előadás közepén volt egy **15 perces** szünet is.',
      question: 'Hány percig tartott **maga az előadás** (a szünet nélkül)?',
      visual: {
        type: 'clockPair',
        times: [
          {
            label: 'Kezdés',
            h: 10,
            m: 15
          },
          {
            label: 'Vége',
            h: 11,
            m: 50
          }
        ]
      },
      options: ['75 perc', '80 perc', '95 perc', '110 perc'],
      answer: '80 perc',
      keywords: ['óra', 'időtartam', 'szünet'],
      solution: `10:15-től 11:50-ig eltelt idő:
- 10:15-től 11:15-ig: 1 óra = 60 perc
- 11:15-től 11:50-ig: 35 perc
- Összesen: 60 + 35 = **95 perc**.

Ebből levonjuk a 15 perces szünetet: 95 − 15 = **80 perc**.

*Vigyázz: a 95 perc a szünettel együtt értendő, a 110 perc pedig akkor jön ki, ha hozzáadod a szünetet kivonás helyett!*`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '3.2',
      title: 'Időzóna — 09:00 → ?',
      difficulty: 6,
      scenario: 'Egy repülő **09:00-kor** indul, 10h 30p alatt ér célba. Cél-városban az idő **-8 óra**.',
      question: 'Hánykor landol helyi idő szerint?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '09:00',
            label: 'Indulás (indulási hely ideje)',
            color: '#2563eb'
          },
          {
            t: '?',
            label: 'Landolás (célváros helyi ideje)',
            color: '#ef4444',
            highlight: true
          }
        ]
      },
      options: ['09:30', '11:30', '12:30', '13:30'],
      answer: '11:30',
      keywords: ['idő', 'időzóna'],
      solution: '**Landolás induló idő:** 19:30. Cél idő = −(8)h = **11:30**.'
    },
    8: {
      contentSub: '1.1.1',
      thinkingSub: '3.5',
      title: 'Hűtőház meghibásodása',
      difficulty: 5,
      scenario: 'Egy hűtőház hőmérséklete reggel **−14 °C**. Műszaki hiba miatt **4 órán át** óránként **2,5 °C-kal** melegszik a terem. Ezután bekapcsolják a tartalék hűtőt, amely **3 órán át** óránként **3,5 °C-kal** hűti vissza. A tárolt áru megromlik, ha a hőmérséklet bármikor **−5 °C fölé** emelkedik.',
      question: 'Melyik állítás **igaz** a folyamatról?',
      visual: {
        type: 'numberLine',
        min: -16,
        max: 0,
        divisions: 16,
        labelEvery: 2,
        points: [
          {
            x: -14,
            label: 'Reggel (−14 °C)'
          },
          {
            x: -5,
            label: 'Határ (−5 °C)'
          }
        ]
      },
      options: [
        'Az áru nem romlott meg, mert a folyamat végén −14,5 °C lett a teremben.',
        'Az áru megromlott, bár a folyamat végén hidegebb lett, mint reggel.',
        'Az áru nem romlott meg, mert a legmagasabb hőmérséklet −4 °C volt, ami kisebb, mint −5 °C.',
        'Az áru megromlott, és a folyamat végén is melegebb maradt, mint reggel.'
      ],
      answer: 'Az áru megromlott, bár a folyamat végén hidegebb lett, mint reggel.',
      keywords: ['negatív számok', 'számegyenes', 'állítás értékelése'],
      solution: `1. **4 óra melegedés után (legmagasabb hőmérséklet):**
   $$-14 + 4 \\cdot 2{,}5 = -14 + 10 = -4 \\text{ °C.}$$
   Mivel $-4 > -5$, a hőmérséklet **−5 °C fölé** emelkedett, tehát az áru **megromlott**.
2. **3 óra visszahűtés után (véghőmérséklet):**
   $$-4 - 3 \\cdot 3{,}5 = -4 - 10{,}5 = -14{,}5 \\text{ °C.}$$
   Mivel $-14{,}5 < -14$, a folyamat végén **hidegebb** lett, mint reggel.

Tehát a második állítás igaz.

*A harmadik opció klasszikus negatív számokkal kapcsolatos csapda: a számegyenesen a $-4$ jobbra van a $-5$-től, tehát $-4 > -5$.*`
    }
  }
};
