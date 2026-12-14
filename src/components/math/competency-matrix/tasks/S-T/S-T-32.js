export default {
  id: 'S-T-32',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.7',
      thinkingSub: '1.6',
      title: 'Kirándulóútvonalak a hegyen',
      difficulty: 3,
      scenario: 'A táborból két ösvény (**A** és **B**) vezet a tisztásra, onnan pedig három különböző úton (**1**, **2**, **3**) lehet feljutni a kilátóba. A fadiagram az összes lehetőséget mutatja.',
      question: 'Hány különböző útvonalon juthatunk el a táborból a kilátóba?',
      visual: {
        type: 'treeDiagram',
        root: 'Tábor',
        levels: [
          {
            label: 'Tisztásig',
            branches: ['A', 'B']
          },
          {
            label: 'Kilátóig',
            branches: ['1', '2', '3']
          }
        ]
      },
      options: ['5 útvonal', '6 útvonal', '7 útvonal', '9 útvonal'],
      answer: '6 útvonal',
      keywords: ['fadiagram', 'útvonal', 'összeszámlálás'],
      solution: `Az **A** ösvényről 3 út vezet tovább (A–1, A–2, A–3), és a **B** ösvényről is 3 út (B–1, B–2, B–3).

2 · 3 = **6 útvonal** van összesen.`
    },
    6: {
      contentSub: '4.7',
      thinkingSub: '1.6',
      title: 'Robotprogram — útvonalak',
      difficulty: 3,
      scenario: 'Egy robot az **R** pontból indulva csak a gráf élei mentén haladhat. Az **R → A**, **R → B** élek vezetnek ki, majd **A → C**, **B → C**, **B → D** folytatás létezik. Végállomás: **C** vagy **D**.',
      question: 'Hány **különböző útvonalon** érhet célba a robot?',
      visual: {
        type: 'figure',
        width: 8,
        height: 6,
        shapes: [
          {
            kind: 'line',
            from: [1.44, 3.24],
            to: [3.56, 4.36],
            color: '#334155',
            width: 2,
            arrow: true
          },
          {
            kind: 'line',
            from: [1.44, 2.76],
            to: [3.56, 1.64],
            color: '#334155',
            width: 2,
            arrow: true
          },
          {
            kind: 'line',
            from: [4.5, 4.6],
            to: [6.5, 4.6],
            color: '#334155',
            width: 2,
            arrow: true
          },
          {
            kind: 'line',
            from: [4.34, 1.76],
            to: [6.66, 4.24],
            color: '#334155',
            width: 2,
            arrow: true
          },
          {
            kind: 'line',
            from: [4.5, 1.4],
            to: [6.5, 1.4],
            color: '#334155',
            width: 2,
            arrow: true
          },
          {
            kind: 'circle',
            c: [1, 3],
            r: 0.45,
            fill: '#dbeafe',
            stroke: '#1d4ed8'
          },
          {
            kind: 'text',
            at: [1, 3],
            text: 'R',
            size: 16,
            bold: true
          },
          {
            kind: 'circle',
            c: [4, 4.6],
            r: 0.45,
            fill: '#dbeafe',
            stroke: '#1d4ed8'
          },
          {
            kind: 'text',
            at: [4, 4.6],
            text: 'A',
            size: 16,
            bold: true
          },
          {
            kind: 'circle',
            c: [4, 1.4],
            r: 0.45,
            fill: '#dbeafe',
            stroke: '#1d4ed8'
          },
          {
            kind: 'text',
            at: [4, 1.4],
            text: 'B',
            size: 16,
            bold: true
          },
          {
            kind: 'circle',
            c: [7, 4.6],
            r: 0.45,
            fill: '#dbeafe',
            stroke: '#1d4ed8'
          },
          {
            kind: 'text',
            at: [7, 4.6],
            text: 'C',
            size: 16,
            bold: true
          },
          {
            kind: 'circle',
            c: [7, 1.4],
            r: 0.45,
            fill: '#dbeafe',
            stroke: '#1d4ed8'
          },
          {
            kind: 'text',
            at: [7, 1.4],
            text: 'D',
            size: 16,
            bold: true
          },
          {
            kind: 'text',
            at: [7, 5.55],
            text: 'cél',
            size: 12,
            color: '#16a34a'
          },
          {
            kind: 'text',
            at: [7, 0.45],
            text: 'cél',
            size: 12,
            color: '#16a34a'
          },
          {
            kind: 'text',
            at: [1, 2.05],
            text: 'start',
            size: 12,
            color: '#1d4ed8'
          }
        ]
      },
      options: ['2', '3', '4', '5'],
      answer: '3',
      keywords: ['gráf', 'útvonal', 'fadiagram'],
      solution: `Útvonalak felsorolva:

1. R → A → C
2. R → B → C
3. R → B → D

Összesen **3 útvonal**.

**A helyes válasz: 3.**`
    },
    8: {
      contentSub: '4.7',
      thinkingSub: '1.6',
      title: 'Drón útvonala — fadiagram',
      difficulty: 3,
      scenario: 'Egy programozott drón a Start pontból indul, majd az 1. és a 2. ellenőrzőponton át érkezik a célba. A lehetséges útvonalakat a fadiagram ábrázolja.',
      question: 'Hány olyan különböző útvonal van a Startból a célba, amelyik áthalad a **B** ponton?',
      visual: {
        type: 'treeDiagram',
        root: 'Start',
        levels: [
          {
            label: '1. pont',
            branches: ['A', 'B']
          },
          {
            label: '2. pont',
            branches: ['É', 'D']
          },
          {
            label: 'Cél',
            branches: ['1', '2']
          }
        ]
      },
      options: ['2', '4', '6', '8'],
      answer: '4',
      keywords: ['fadiagram', 'eseménygráf', 'utak száma'],
      solution: `A **B** pontból két ág indul a 2. szintre (É és D), és mindkettőből két-két ág a célba (1 és 2):

$$1 \\cdot 2 \\cdot 2 = \\mathbf{4}$$

A 4 útvonal: B–É–1, B–É–2, B–D–1, B–D–2.

*A 8 az összes lehetséges útvonal száma (az A-n áthaladókkal együtt).*`
    }
  }
};
