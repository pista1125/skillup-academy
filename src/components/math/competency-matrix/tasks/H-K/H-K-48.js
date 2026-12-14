export default {
  id: 'H-K-48',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.1',
      thinkingSub: '3.2',
      title: 'Négyszer felezett szalag',
      difficulty: 5,
      scenario: 'Egy **160 cm** hosszú szalagot félbevágunk, az egyik felét elrakjuk, a másikat újra félbevágjuk. Ezt a felezést összesen **4-szer** végezzük el egymás után.',
      question: 'Milyen hosszú lesz a 4. vágás után kapott legkisebb szalagdarab?',
      visual: {
        type: 'sequence',
        elements: ['160', '80', '40', '?', '?']
      },
      options: ['5 cm', '10 cm', '20 cm', '40 cm'],
      answer: '10 cm',
      keywords: ['felezés', 'sorozat', 'osztás'],
      solution: `Kövesd végig mind a 4 felezést:

- Kiindulás: 160 cm
- 1. vágás: 160 : 2 = 80 cm
- 2. vágás: 80 : 2 = 40 cm
- 3. vágás: 40 : 2 = 20 cm
- 4. vágás: 20 : 2 = **10 cm**

*Vigyázz: a 160 cm a vágások előtti hossz, nem az 1. vágás eredménye!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Zsugorítás — csomagbontás',
      difficulty: 7,
      scenario: 'Egy lufihoz minden nap **az előző napi levegő 80%-a** marad. Az első nap **20 L** levegő van a lufiban.',
      question: 'Kb. hány liter levegő marad a **4. napon**? (kerekíts egy tizedesre)',
      visual: {
        type: 'sequence',
        elements: ['20', '16', '12,8', '?']
      },
      options: ['8,2 L', '10,2 L', '10,24 L', '12 L'],
      answer: '10,24 L',
      keywords: ['mértani sorozat', 'csökkenés'],
      solution: '$a_4 = 20 \\cdot 0{,}8^3 = 20 \\cdot 0{,}512 = \\mathbf{10{,}24}$ L.'
    },
    8: {
      contentSub: '2.4.1',
      thinkingSub: '3.2',
      title: 'Forró tea hűlése — exponenciális csökkenés',
      difficulty: 7,
      scenario: 'Egy **20 °C-os** szobában egy csésze **80 °C-os** forró tea hőmérséklet-többlete a szobához képest kezdetben **60 °C**. Ez a hőmérséklet-többlet minden **5 percben 20%-kal csökken** (azaz az előző érték $0{,}8$-szorosára).',
      question: 'Hány fokos lesz a tea **15 perc** elteltével?',
      visual: {
        type: 'table',
        caption: 'A tea hűlésének modellje (szoba: 20 °C)',
        headers: ['Eltelt idő', '0 perc', '5 perc', '10 perc', '15 perc'],
        rows: [
          ['Többlet (ΔT)', '60 °C', '48 °C', '?', '?'],
          ['Tea hőmérséklete', '80 °C', '68 °C', '?', '?']
        ]
      },
      options: ['30,72 °C', '40,96 °C', '44 °C', '50,72 °C'],
      answer: '50,72 °C',
      keywords: ['mértani sorozat', 'százalékos csökkenés', 'hűlés'],
      solution: `15 perc alatt pontosan **3 db** 5 perces időköz telik el. A hőmérséklet-többlet minden lépésben $0{,}8$-szorosára csökken:
- 5 perc után: $60 \\cdot 0{,}8 = 48\\,^\\circ\\text{C}$,
- 10 perc után: $48 \\cdot 0{,}8 = 38{,}4\\,^\\circ\\text{C}$,
- 15 perc után: $38{,}4 \\cdot 0{,}8 = 30{,}72\\,^\\circ\\text{C}$.

A tea hőmérséklete a szobahőmérséklet és a maradék többlet összege:
$$20 + 30{,}72 = \\mathbf{50{,}72\\,^\\circ\\text{C}}.$$

*Tipikus hibák: 30,72 °C (lemaradt a 20 °C szobahőmérséklet), 44 °C (3×20% = 60% egyszeri levonása), 40,96 °C ($80 \\cdot 0{,}8^3$, a teljes hőmérséklet csökkentése a többlet helyett).*`
    }
  }
};
