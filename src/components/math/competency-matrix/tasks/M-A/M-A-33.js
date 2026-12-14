export default {
  id: 'M-A-33',
  contentArea: 'M',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '1.2.5',
      thinkingSub: '2.4',
      title: 'Deszkakeret a homokozóhoz',
      difficulty: 4,
      scenario: 'Az óvoda téglalap alakú homokozója **4 m** hosszú és **2 m** széles. A szélét **150 cm** hosszú deszkákkal szeretnék körberakni.',
      question: 'Hány deszkára lesz szükség a teljes kerethez?',
      visual: {
        type: 'rectangle',
        widthM: 4,
        heightM: 2,
        label: 'homokozó',
        fill: '#fef3c7',
        unit: 'm'
      },
      options: ['6 deszka', '8 deszka', '10 deszka', '12 deszka'],
      answer: '8 deszka',
      keywords: ['kerület', 'mértékegység-átváltás', 'téglalap'],
      solution: `Számoljuk ki a homokozó kerületét, majd váltsuk át centiméterbe:

- kerület: 4 + 2 + 4 + 2 = **12 m**
- centiméterben: 12 m = **1200 cm**
- 2 deszka hossza 300 cm (3 m), így 1200 : 150 = **8 deszka**

*Vigyázz: 1 m = 100 cm, ne keverd össze a métert a centiméterrel!*`
    },
    6: {
      contentSub: '1.3.2',
      thinkingSub: '2.4',
      title: 'Strand — homokozó térfogata',
      difficulty: 4,
      scenario: 'A strandon egy **téglalap alakú homokozót** építenek: **4 m hosszú, 3 m széles, 0,3 m mély**.',
      question: 'Hány **m³ homokra** van szükség?',
      visual: {
        type: 'rectangle',
        widthM: 4,
        heightM: 3,
        label: 'Homokozó (mélység: 0,3 m)',
        unit: 'm'
      },
      options: ['2,4 m³', '3,0 m³', '3,6 m³', '4,8 m³'],
      answer: '3,6 m³',
      keywords: ['térfogat', 'strand'],
      solution: '$V = 4 \\cdot 3 \\cdot 0{,}3 = \\mathbf{3{,}6}$ m³.'
    },
    8: {
      contentSub: '1.2.5',
      thinkingSub: '2.4',
      title: 'Kerti kavicságyás — térfogat és tömeg',
      difficulty: 4,
      scenario: 'Egy téglalap alakú kerti pihenőhely **6 m** hosszú és **4,5 m** széles. A területet **10 cm** vastagságban díszkaviccsal töltik fel. **1 m³** díszkavics tömege **1,6 tonna**.',
      question: 'Hány tonna díszkavicsra van szükség a feltöltéshez?',
      visual: {
        type: 'rectangle',
        widthM: 6,
        heightM: 4.5,
        label: 'Feltöltési vastagság: 10 cm',
        fill: '#e2e8f0',
        unit: 'm'
      },
      options: ['2,7 tonna', '3,36 tonna', '4,32 tonna', '43,2 tonna'],
      answer: '4,32 tonna',
      keywords: ['téglatest', 'térfogat', 'mértékegység-átváltás', 'tömeg'],
      solution: `**Mértékegységek egyeztetése:** $10\\text{ cm} = 0{,}1\\text{ m}$.

**Kavics térfogata:**
$$V = 6 \\cdot 4{,}5 \\cdot 0{,}1 = 2{,}7\\text{ m}^3$$

**Tömeg kiszámítása:**
$$m = 2{,}7 \\cdot 1{,}6 = \\mathbf{4{,}32}\\text{ tonna}$$

*A 43,2 tonna akkor adódik, ha a 10 cm-t 1 méternek számoljuk; a 2,7 tonna pedig maga a térfogat, a sűrűséggel való szorzás nélkül.*`
    }
  }
};
