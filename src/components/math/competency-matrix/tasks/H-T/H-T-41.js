export default {
  id: 'H-T-41',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '1.4',
      title: 'Golyók a dobozban',
      difficulty: 3,
      scenario: 'Egy dobozban **150 golyó** volt. Később még **□ darabot** tettünk bele, így összesen **420 golyó** lett benne.',
      question: 'Hány golyót tettünk a dobozba (**□** értéke)?',
      visual: {
        type: 'formula',
        formula: '150 + □ = 420',
        variables: [
          {
            name: '□',
            desc: 'a betett golyók száma'
          }
        ]
      },
      options: ['230 db', '270 db', '330 db', '370 db'],
      answer: '270 db',
      keywords: ['nyitott mondat', 'kivonás', 'összeadás'],
      solution: `A hiányzó tagot kivonással kapjuk meg:

420 − 150 = **270 db**. Ellenőrzés: 150 + 270 = 420.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Számegyenes — hőmérő',
      difficulty: 2,
      scenario: 'A számegyenes egy januári reggeli hőmérő állását mutatja.',
      question: 'Hány **°C**-ot mutat a hőmérő?',
      visual: {
        type: 'numberLine',
        min: -10,
        max: 10,
        step: 1,
        markers: [
          {
            value: -4,
            label: ''
          }
        ]
      },
      options: ['-6', '-4', '-2', '4'],
      answer: '-4',
      keywords: ['számegyenes', 'negatív szám'],
      solution: 'A jel -10 és 0 között, 4 egységre a nulla alatt: **-4 °C**.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '1.2',
      title: 'Egyenlőtlenség megoldása',
      difficulty: 3,
      scenario: 'Oldd meg a $2x - 3 \\le 5$ egyenlőtlenséget a valós számok halmazán!',
      question: 'Melyik állítás adja meg a helyes megoldáshalmazt?',
      visual: {
        type: 'numberLine',
        min: -2,
        max: 8,
        divisions: 10,
        points: [
          {
            x: 4,
            label: '4'
          }
        ],
        labelEvery: 2
      },
      options: ['x ≤ 4', 'x < 4', 'x ≥ 4', 'x ≤ 1'],
      answer: 'x ≤ 4',
      keywords: ['egyenlőtlenség', 'elsőfokú', 'megoldáshalmaz'],
      solution: `Adjunk mindkét oldalhoz 3-at, majd osszunk 2-vel:
$$2x - 3 \\le 5 \\implies 2x \\le 8 \\implies \\mathbf{x \\le 4}.$$

Mivel pozitív számmal (2-vel) osztottunk, a relációjel iránya nem változik, és a $\\le$ miatt a 4 is megoldás.

*Az $x \\le 1$ akkor adódna, ha 3 hozzáadása helyett kivonnánk 3-at az 5-ből.*`
    }
  }
};
