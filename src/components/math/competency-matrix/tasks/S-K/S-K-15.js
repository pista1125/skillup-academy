export default {
  id: 'S-K-15',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '3.5',
      title: 'Melyik pörgettyűvel érdemes játszani?',
      difficulty: 5,
      scenario: 'A játékban akkor nyersz, ha a pörgettyű **kék** mezőn áll meg. Az **A** pörgettyű 4 egyenlő szeletből áll (2 kék), a **B** pörgettyű 8 egyenlő szeletből áll (3 kék).',
      question: 'Melyik pörgettyűvel nagyobb az esélyed a nyerésre, és miért?',
      visual: {
        type: 'figure',
        width: 10,
        height: 5,
        grid: false,
        shapes: [
          {
            kind: 'sector',
            c: [2.5, 2.2],
            r: 1.7,
            start: 0,
            end: 90,
            fill: '#60a5fa'
          },
          {
            kind: 'sector',
            c: [2.5, 2.2],
            r: 1.7,
            start: 90,
            end: 180,
            fill: '#fde047'
          },
          {
            kind: 'sector',
            c: [2.5, 2.2],
            r: 1.7,
            start: 180,
            end: 270,
            fill: '#60a5fa'
          },
          {
            kind: 'sector',
            c: [2.5, 2.2],
            r: 1.7,
            start: 270,
            end: 360,
            fill: '#fde047'
          },
          {
            kind: 'text',
            at: [2.5, 4.4],
            text: 'A pörgettyű',
            size: 13
          },
          {
            kind: 'sector',
            c: [7.5, 2.2],
            r: 1.7,
            start: 0,
            end: 45,
            fill: '#60a5fa'
          },
          {
            kind: 'sector',
            c: [7.5, 2.2],
            r: 1.7,
            start: 45,
            end: 90,
            fill: '#fde047'
          },
          {
            kind: 'sector',
            c: [7.5, 2.2],
            r: 1.7,
            start: 90,
            end: 135,
            fill: '#60a5fa'
          },
          {
            kind: 'sector',
            c: [7.5, 2.2],
            r: 1.7,
            start: 135,
            end: 180,
            fill: '#fde047'
          },
          {
            kind: 'sector',
            c: [7.5, 2.2],
            r: 1.7,
            start: 180,
            end: 225,
            fill: '#fde047'
          },
          {
            kind: 'sector',
            c: [7.5, 2.2],
            r: 1.7,
            start: 225,
            end: 270,
            fill: '#60a5fa'
          },
          {
            kind: 'sector',
            c: [7.5, 2.2],
            r: 1.7,
            start: 270,
            end: 315,
            fill: '#fde047'
          },
          {
            kind: 'sector',
            c: [7.5, 2.2],
            r: 1.7,
            start: 315,
            end: 360,
            fill: '#fde047'
          },
          {
            kind: 'text',
            at: [7.5, 4.4],
            text: 'B pörgettyű',
            size: 13
          }
        ]
      },
      options: [
        'Az A-val, mert annak pontosan a fele kék, a B-nek kevesebb mint a fele.',
        'A B-vel, mert azon 3 kék szelet van, az A-n pedig csak 2.',
        'Mindkettővel ugyanakkora az esély, mert mindkettőn két szín van.',
        'A B-vel, mert azon több szelet van összesen.'
      ],
      answer: 'Az A-val, mert annak pontosan a fele kék, a B-nek kevesebb mint a fele.',
      keywords: ['valószínűség', 'pörgettyű', 'esély összehasonlítása'],
      solution: `Hasonlítsuk össze, a kör mekkora része kék!

- Az **A** pörgettyűn 4 egyenlő szeletből 2 kék — ez pontosan a kör **fele** (ugyanannyi kék, mint sárga).
- A **B** pörgettyűn 8 egyenlő szeletből csak 3 kék és 5 sárga — ez **kevesebb, mint a fele** (a fele 4 szelet lenne).

Ezért az **A pörgettyűvel** nagyobb az esély a kékre!

*Vigyázz: nem a kék szeletek darabszáma számít, hanem hogy a teljes kör mekkora részét fedik le!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Angolt vagy németet tanul — valószínűség',
      difficulty: 6,
      scenario: 'Egy 40 fős osztályban **25** tanul angolt, **18** németet, **10** mindkettőt. **Egyet véletlenszerűen** kiválasztunk.',
      question: 'Mennyi a valószínűsége, hogy **legalább az egyik** nyelvet tanulja?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Angol',
            color: '#2563eb'
          },
          {
            label: 'Német',
            color: '#ef4444'
          }
        ],
        regions: {
          onlyA: 15,
          onlyB: 8,
          both: 10,
          neither: 7
        },
        universe: 40
      },
      options: ['$\\tfrac{7}{40}$', '$\\tfrac{33}{40}$', '$\\tfrac{3}{4}$', '$\\tfrac{43}{40}$'],
      answer: '$\\tfrac{33}{40}$',
      keywords: ['valószínűség', 'Venn', 'unió'],
      solution: `**Unió:** $25 + 18 - 10 = 33$.

$$P = \\dfrac{33}{40}$$

**A helyes válasz: $\\tfrac{33}{40}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Szabadidős felmérés — valószínűség',
      difficulty: 6,
      scenario: 'Egy **40 fős** évfolyamon felmérték, ki néz rendszeresen sorozatokat és ki játszik számítógépes játékokkal. **24-en** néznek sorozatokat, **18-an** játszanak, és **6-an** egyiket sem csinálják. Véletlenszerűen kisorsolunk egy diákot.',
      question: 'Hány százalék a valószínűsége annak, hogy a kisorsolt diák **csak az egyik** tevékenységet végzi (vagy csak sorozatot néz, vagy csak játszik)?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Sorozat (24)',
            color: '#2563eb'
          },
          {
            label: 'Játék (18)',
            color: '#ec4899'
          }
        ],
        regions: {
          onlyA: '?',
          both: '?',
          onlyB: '?',
          neither: 6
        },
        universe: 40
      },
      options: ['20%', '40%', '65%', '85%'],
      answer: '65%',
      keywords: ['valószínűség', 'Venn-diagram', 'százalék'],
      solution: `**1. Legalább az egyik tevékenységet végzők:**
$$40 - 6 = 34\\text{ fő}$$

**2. Mindkettőt végzők (metszet):**
$$24 + 18 - 34 = 8\\text{ fő}$$

**3. Csak az egyiket végzők:**
- Csak sorozat: $24 - 8 = 16$ fő
- Csak játék: $18 - 8 = 10$ fő
- Együtt: $16 + 10 = 26$ fő

**4. Valószínűség százalékban:**
$$P = \\frac{26}{40} = 0{,}65 = \\mathbf{65\\%}$$

*A 20% a mindkettőt végzők aránya ($8/40$), a 85% pedig a legalább az egyiket végzőké ($34/40$).*`
    }
  }
};
