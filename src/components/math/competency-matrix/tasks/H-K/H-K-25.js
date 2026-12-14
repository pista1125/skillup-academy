export default {
  id: 'H-K-25',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.2.1',
      thinkingSub: '3.2',
      title: 'Málnaszörp keverése',
      difficulty: 6,
      scenario: 'Egy kancsó málnaszörphöz **1 dl szörpöt** és **4 dl vizet** keverünk össze. Az osztálykirándulásra **3 liter** (30 dl) kész italt szeretnénk keverni pontosan ugyanezzel az aránnyal.',
      question: 'Hány **deciliter szörp** kell a 3 liter kész italhoz?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '1 adag recept',
            formula: '1 dl szörp + 4 dl víz'
          },
          {
            label: 'Cél',
            formula: '30 dl kész ital'
          }
        ]
      },
      options: ['5 dl', '6 dl', '8 dl', '24 dl'],
      answer: '6 dl',
      keywords: ['arány', 'keverés', 'mértékegység'],
      solution: `Először nézzük meg, mennyi **kész ital** lesz 1 adagból!
1 dl szörp + 4 dl víz = **5 dl kész ital**.

Hány adag kell a 30 dl kész italhoz?
30 : 5 = **6 adag**.

Mivel minden adaghoz 1 dl szörp kell:
6 · 1 dl = **6 dl szörp** (és 6 · 4 = 24 dl víz).

*Vigyázz: a 30 dl-t ne 4-gyel oszd el, mert a kész italban a szörp és a víz együtt 5 rész, nem 4!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Keveréktan — gyümölcslé',
      difficulty: 6,
      scenario: 'Egy italt úgy készítenek, hogy **2 rész** sűrítményt **5 rész** vízzel kevernek. Mennyi **sűrítmény** kell **3,5 L** italhoz?',
      question: 'Hány **liter** sűrítmény szükséges?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Sűrítmény : Víz',
            formula: '2 : 5',
            result: ''
          },
          {
            label: 'Össz. rész',
            formula: '7',
            result: ''
          },
          {
            label: 'Teljes ital',
            formula: '3,5 L',
            result: '?'
          }
        ]
      },
      options: ['0,5 L', '0,8 L', '1 L', '1,4 L'],
      answer: '1 L',
      keywords: ['arány', 'keverés'],
      solution: '$\\dfrac{2}{7} \\cdot 3{,}5 = \\mathbf{1}$ L.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '3.6',
      title: 'Gyümölcslé-keverék töménysége',
      difficulty: 7,
      scenario: 'Egy üdítőüzemben **12 liter 20%-os** gyümölcstartalmú almaléhez **50%-os** gyümölcstartalmú almasűrítményt kevernek úgy, hogy a kapott ital pontosan **32%-os** gyümölcstartalmú legyen.',
      question: 'Hány liter 50%-os sűrítményt kell hozzákeverni?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Kiinduló almalé',
            formula: '12 L · 20%'
          },
          {
            label: 'Sűrítmény',
            formula: 'x L · 50%'
          },
          {
            label: 'Kész keverék',
            formula: '(12 + x) L · 32%'
          }
        ]
      },
      options: ['6 liter', '8 liter', '10 liter', '12 liter'],
      answer: '8 liter',
      keywords: ['keverési egyenlet', 'százalék', 'elsőfokú egyenlet'],
      solution: `Jelölje $x$ a hozzákevert 50%-os sűrítmény mennyiségét literben. A tiszta gyümölcstartalom megmarad:

$$12 \\cdot 0{,}20 + x \\cdot 0{,}50 = (12 + x) \\cdot 0{,}32$$
$$2{,}4 + 0{,}5x = 3{,}84 + 0{,}32x$$
$$0{,}18x = 1{,}44$$
$$x = \\frac{1{,}44}{0{,}18} = \\mathbf{8\\text{ liter}}.$$

Ellenőrzés: $2{,}4 + 4{,}0 = 6{,}4\\text{ L}$ gyümölcs $12 + 8 = 20\\text{ L}$ italban, és $\\frac{6{,}4}{20} = 0{,}32 = 32\\%$.

*A 12 liter akkor lenne jó, ha a két töménység számtani közepét ($35\\%$-ot) szeretnénk elérni — de a $32\\%$ közelebb van a $20\\%$-hoz, ezért kevesebb sűrítmény kell.*`
    }
  }
};
