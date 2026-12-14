export default {
  id: 'A-K-42',
  contentArea: 'A',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '3.1.2',
      thinkingSub: '3.1',
      title: 'Félbehajtott papír kivágása',
      difficulty: 6,
      scenario: 'Anna egy téglalap alakú papírlapot középen **függőlegesen félbehajtott** a piros szaggatott vonal mentén, majd a hajtásvonalon egy kis **háromszöget** vágott ki belőle (az ábrán a fehér rész).',
      question: 'Milyen alakú lyuk lesz a papír közepén, ha Anna **kinyitja** a lapot?',
      visual: {
        type: 'figure',
        width: 6,
        height: 6,
        grid: false,
        shapes: [
          {
            kind: 'polygon',
            points: [
              [3, 1],
              [5.4, 1],
              [5.4, 5],
              [3, 5]
            ],
            fill: '#93c5fd',
            stroke: '#1e40af'
          },
          {
            kind: 'polygon',
            points: [
              [3, 2],
              [4.2, 3],
              [3, 4]
            ],
            fill: '#ffffff',
            stroke: '#1e40af',
            dashed: true
          },
          {
            kind: 'line',
            from: [3, 0.4],
            to: [3, 5.6],
            color: '#ef4444',
            dashed: true,
            width: 2
          },
          {
            kind: 'text',
            at: [3, 5.8],
            text: 'hajtásvonal',
            color: '#ef4444',
            size: 11
          }
        ]
      },
      options: ['Háromszög', 'Rombusz (gyémánt alakú négyszög)', 'Kör', 'Két külön háromszög'],
      answer: 'Rombusz (gyémánt alakú négyszög)',
      keywords: ['szimmetria', 'papírhajtás', 'tükrözés'],
      solution: `A hajtásvonal a tükörtengely. Amikor Anna kinyitja a papírt, a kivágott háromszög másik oldalon megjelenik a tükörképe is.

A két háromszög a hajtásvonal mentén összeér, így együtt egy **rombusz (gyémánt alakú négyszög)** alakú lyukat alkotnak.`
    },
    6: {
      contentSub: '3.1.2',
      thinkingSub: '3.2',
      title: 'Csillag szimmetriatengelyei',
      difficulty: 6,
      scenario: 'Egy **szabályos 6 ágú csillag** (Dávid-csillag) szimmetriatengelyeit vizsgáljuk.',
      question: 'Hány szimmetriatengelye van?',
      visual: {
        type: 'formula',
        text: 'Dávid-csillag (6 ág)'
      },
      options: ['3', '6', '12', '24'],
      answer: '6',
      keywords: ['szimmetria', 'csillag'],
      solution: 'Egy szabályos $n$-ágú csillagnak **$n$** szimmetriatengelye van. 6 ág → **6**.'
    },
    8: {
      contentSub: '3.1.1',
      thinkingSub: '3.2',
      title: 'Megcsúszó létra a fal mellett',
      difficulty: 6,
      scenario: 'Egy **5 m** hosszú létrát egy függőleges házfalnak támasztanak úgy, hogy a létra alja **1,4 m**-re van a faltól. Munka közben a létra teteje **0,8 m**-rel lejjebb csúszik a falon.',
      question: 'Hány méterrel csúszik **távolabb** a létra alja a faltól?',
      visual: {
        type: 'figure',
        width: 9,
        height: 6.5,
        shapes: [
          {
            kind: 'line',
            from: [1.5, 1],
            to: [1.5, 6],
            color: '#334155',
            width: 3
          },
          {
            kind: 'line',
            from: [1.5, 1],
            to: [8, 1],
            color: '#334155',
            width: 3
          },
          {
            kind: 'rightAngle',
            at: [1.5, 1],
            d1: [1, 0],
            d2: [0, 1]
          },
          {
            kind: 'line',
            from: [1.5, 5.8],
            to: [2.9, 1],
            color: '#1e40af',
            width: 2.8
          },
          {
            kind: 'line',
            from: [1.5, 5],
            to: [4.5, 1],
            color: '#ef4444',
            dashed: true,
            width: 2.4
          },
          {
            kind: 'dim',
            from: [1.5, 1],
            to: [2.9, 1],
            text: '1,4 m',
            offset: -0.45
          },
          {
            kind: 'text',
            at: [2.7, 3.8],
            text: '5 m',
            size: 13,
            color: '#1e40af'
          },
          {
            kind: 'text',
            at: [0.85, 5.4],
            text: '0,8 m',
            size: 12,
            color: '#b91c1c'
          },
          {
            kind: 'dim',
            from: [2.9, 1],
            to: [4.5, 1],
            text: '? m',
            offset: -0.45
          }
        ]
      },
      options: ['0,8 m', '1,6 m', '2,2 m', '3,0 m'],
      answer: '1,6 m',
      keywords: ['Pitagorasz-tétel', 'derékszögű háromszög', 'kétlépéses feladat'],
      solution: `**1. A létra tetejének eredeti magassága (Pitagorasz-tétel):**
$h_1 = \\sqrt{5^2 - 1{,}4^2} = \\sqrt{25 - 1{,}96} = \\sqrt{23{,}04} = 4{,}8\\text{ m}$.

**2. Az új magasság a megcsúszás után:**
$h_2 = 4{,}8 - 0{,}8 = 4{,}0\\text{ m}$.

**3. A létra aljának új távolsága a faltól:**
$d_2 = \\sqrt{5^2 - 4^2} = \\sqrt{25 - 16} = \\sqrt{9} = 3{,}0\\text{ m}$.

**4. A távolság növekedése:**
$3{,}0 - 1{,}4 = \\mathbf{1{,}6\\text{ m}}$.

*Sokan ösztönösen 0,8 m-t tippelnek (azt gondolva, hogy a két vég ugyanannyit mozdul), a 3,0 m pedig az új távolság, nem a változás.*`
    }
  }
};
