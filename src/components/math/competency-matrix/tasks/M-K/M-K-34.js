export default {
  id: 'M-K-34',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '3.2',
      title: 'Találkozás a bicikliúton',
      difficulty: 6,
      scenario: 'Anna és Peti **24 km**-re laknak egymástól egy egyenes bicikliút két végén. Egyszerre elindulnak egymás felé: Anna óránként **7 km**-t, Peti óránként **5 km**-t tesz meg.',
      question: 'Hány **perc** múlva találkoznak?',
      visual: {
        type: 'figure',
        width: 10,
        height: 3,
        grid: false,
        shapes: [
          {
            kind: 'line',
            from: [1, 1.4],
            to: [9, 1.4],
            color: '#334155',
            width: 2
          },
          {
            kind: 'line',
            from: [1.5, 1.85],
            to: [3.3, 1.85],
            color: '#2563eb',
            arrow: true,
            width: 2
          },
          {
            kind: 'line',
            from: [8.5, 1.85],
            to: [6.7, 1.85],
            color: '#16a34a',
            arrow: true,
            width: 2
          },
          {
            kind: 'point',
            at: [1, 1.4],
            label: 'Anna',
            color: '#2563eb'
          },
          {
            kind: 'point',
            at: [9, 1.4],
            label: 'Peti',
            color: '#16a34a'
          },
          {
            kind: 'text',
            at: [2.4, 2.35],
            text: '7 km/óra',
            color: '#2563eb',
            size: 12
          },
          {
            kind: 'text',
            at: [7.6, 2.35],
            text: '5 km/óra',
            color: '#16a34a',
            size: 12
          },
          {
            kind: 'dim',
            from: [1, 1.4],
            to: [9, 1.4],
            text: '24 km',
            offset: -0.6
          }
        ]
      },
      options: ['60 perc', '90 perc', '120 perc', '180 perc'],
      answer: '120 perc',
      keywords: ['találkozás', 'távolság', 'időátváltás'],
      solution: `Egy óra alatt ketten együtt ennyivel kerülnek közelebb egymáshoz:
7 + 5 = **12 km**.

A 24 km-es távolságot ennyi óra alatt teszik meg együtt:
24 : 12 = **2 óra**.

Váltsuk át percekre (1 óra = 60 perc):
2 · 60 = **120 perc**.

*Vigyázz: nem csak az egyik gyerek halad, ezért a két távolságot össze kell adni!*`
    },
    6: {
      contentSub: '1.2.4',
      thinkingSub: '3.2',
      title: 'Vonat — két mozgó közeledik',
      difficulty: 6,
      scenario: 'Két város távolsága **360 km**. Az egyik vonat **A-ból 90 km/h**-val, a másik **B-ből 60 km/h**-val indul egyszerre egymás felé.',
      question: 'Hány **óra múlva** találkoznak?',
      visual: {
        type: 'timeline',
        label: 'Két vonat közeledése',
        events: [
          {
            t: '0 h',
            label: 'Indulás (A, B)'
          },
          {
            t: '? h',
            label: 'Találkozás'
          }
        ]
      },
      options: ['1,5 óra', '2 óra', '2,4 óra', '4 óra'],
      answer: '2,4 óra',
      keywords: ['sebesség', 'találkozás', 'vasút'],
      solution: `Együttes sebesség: $90 + 60 = 150$ km/h.

$t = 360 / 150 = \\mathbf{2{,}4}$ óra.`
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '3.2',
      title: 'Két vonat találkozása eltérő indulással',
      difficulty: 6,
      scenario: 'Két állomás **300 km** távolságra van egymástól. Az **A** állomásról **8:00-kor** indul egy személyvonat **60 km/h** átlagsebességgel **B** felé. A **B** állomásról fél órával később, **8:30-kor** indul vele szembe egy gyorsvonat **90 km/h** átlagsebességgel.',
      question: 'Hány óra hány perckor találkozik a két vonat?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '08:00',
            label: 'Személyvonat indul A-ból (60 km/h)',
            color: '#2563eb'
          },
          {
            t: '08:30',
            label: 'Gyorsvonat indul B-ből szembe (90 km/h)',
            color: '#ef4444'
          },
          {
            t: '?',
            label: 'Találkozás a 300 km-es szakaszon',
            color: '#16a34a',
            highlight: true
          }
        ]
      },
      options: ['9:48', '10:00', '10:18', '10:30'],
      answer: '10:18',
      keywords: ['sebesség', 'találkozás', 'időszámítás'],
      solution: `**1. lépés (8:00–8:30):** A személyvonat fél óra alatt megtesz:
$$60 \\cdot 0{,}5 = 30\\text{ km-t.}$$

**2. lépés:** 8:30-kor a két vonat távolsága $300 - 30 = 270\\text{ km}$.

**3. lépés:** Egymással szemben haladva a közeledési sebességük $60 + 90 = 150\\text{ km/h}$.
A találkozásig hátralévő idő 8:30-tól:
$$\\dfrac{270}{150} = 1{,}8\\text{ óra} = 1\\text{ óra } 48\\text{ perc}.$$

**Találkozás időpontja:** $8{:}30 + 1\\text{ óra } 48\\text{ perc} = \\mathbf{10{:}18}$.

*A 10:00 és a 10:30 akkor jön ki, ha a teljes 300 km-t osztjuk 150-nel ($2\\text{ óra}$), figyelmen kívül hagyva a 30 km-es előnyt; a 9:48 pedig az $1\\text{ óra } 48\\text{ percet}$ tévesen 8:00-hoz adja hozzá.*`
    }
  }
};
