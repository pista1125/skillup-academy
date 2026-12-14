export default {
  id: 'H-K-15',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.3.1',
      thinkingSub: '3.2',
      title: 'Társasjáték pontszáma',
      difficulty: 5,
      scenario: 'Egy társasjátékban minden **arany tallér 50 pontot**, minden **ezüst tallér 20 pontot** ér. Ádám **6 arany tallért** szerzett, és összesen **420 pontja** lett.',
      question: 'Hány **ezüst tallért** szerzett Ádám?',
      visual: {
        type: 'formula',
        formula: 'Összpont = arany · 50 + ezüst · 20',
        variables: [
          {
            name: 'arany',
            desc: '6 db'
          },
          {
            name: 'Összpont',
            desc: '420 pont'
          }
        ]
      },
      options: ['4 ezüst tallér', '6 ezüst tallér', '8 ezüst tallér', '12 ezüst tallér'],
      answer: '6 ezüst tallér',
      keywords: ['képlet', 'visszafelé számolás', 'pontrendszer'],
      solution: `Számoljuk ki először, hány pontot ért a 6 arany tallér!
6 · 50 = **300 pont**.

A maradék pontot az ezüst tallérok adták:
420 − 300 = **120 pont**.

Mivel egy ezüst tallér 20 pontot ér:
120 : 20 = **6 ezüst tallér**.

*Vigyázz: a 120 még a pontszám, nem a tallérok száma — el kell osztani 20-szal!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Testvérek kora',
      difficulty: 7,
      scenario: 'Anna most **5×** idősebb, mint öccse. **8 év múlva** csak 3× annyi idős lesz.',
      question: 'Hány évesek most?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Most',
            formula: 'A = 5P',
            result: ''
          },
          {
            label: '8 év múlva',
            formula: 'A + 8 = 3(P + 8)',
            result: ''
          }
        ]
      },
      options: ['P=4, A=20', 'P=5, A=21', 'P=6, A=22', 'P=3, A=19'],
      answer: 'P=4, A=20',
      keywords: ['egyenlet'],
      solution: '$5x + 8 = 3(x + 8)$ → $x = 4$. **Anna: 20, öcs: 4**.'
    },
    8: {
      contentSub: '2.3.1',
      thinkingSub: '3.2',
      title: 'Celsius és Fahrenheit találkozása',
      difficulty: 5,
      scenario: 'A Celsius ($C$) és a Fahrenheit ($F$) hőmérsékleti skála közötti átszámítási képlet: $F = 1{,}8 \\cdot C + 32$. Van egyetlen olyan különleges hőmérséklet, amelynél a két hőmérő pontosan ugyanazt a számot mutatja ($F = C$).',
      question: 'Melyik hőmérsékletnél egyezik meg a két skála számértéke?',
      visual: {
        type: 'formula',
        formula: 'F = 1,8 · C + 32',
        variables: [
          {
            name: 'C',
            desc: 'hőmérséklet Celsius-fokban'
          },
          {
            name: 'F',
            desc: 'hőmérséklet Fahrenheit-fokban'
          }
        ],
        example: {
          C: 0,
          F: 32
        }
      },
      options: ['−40 foknál', '−32 foknál', '−18 foknál', '0 foknál'],
      answer: '−40 foknál',
      keywords: ['képletátrendezés', 'egyenlet', 'negatív számok'],
      solution: `A feltétel szerint $F = C$, ezért helyettesítsünk $F$ helyére $C$-t:
$$C = 1{,}8 \\cdot C + 32$$
$$C - 1{,}8 \\cdot C = 32$$
$$-0{,}8 \\cdot C = 32$$
$$C = \\frac{32}{-0{,}8} = \\mathbf{-40}.$$

Ellenőrzés: $1{,}8 \\cdot (-40) + 32 = -72 + 32 = -40$.

*A −32 fok azért gyakori tévesztés, mert sokan a $+32$ ellentettjét veszik az $1{,}8$-cal való szorzás figyelembevétele nélkül.*`
    }
  }
};
