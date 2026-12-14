export default {
  id: 'H-K-29',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Hegyi túra felfelé',
      difficulty: 6,
      scenario: 'A család egy **5 km** hosszú hegyi ösvényen túrázik felfelé. Az első kilométert **12 perc** alatt teszik meg, de az emelkedő miatt minden következő kilométer **2 perccel** tovább tart az előzőnél.',
      question: 'Mennyi idő alatt érnek fel az 5 km-es ösvény végére?',
      visual: {
        type: 'table',
        caption: 'Menetidő kilométerenként',
        headers: ['Szakasz', '1. km', '2. km', '3. km', '4. km', '5. km'],
        rows: [
          ['Idő (perc)', '12', '14', '16', '?', '?']
        ]
      },
      options: ['1 óra 10 perc', '1 óra 20 perc', '1 óra 30 perc', '1 óra 40 perc'],
      answer: '1 óra 20 perc',
      keywords: ['sorozat összege', 'időszámítás', 'táblázat'],
      solution: `Az egyes kilométerek menetideje:
12, 14, 16, 18 és 20 perc.

Összesen:
- 12 + 20 = 32 perc
- 14 + 18 = 32 perc
- plusz a középső 16 perc

32 + 32 + 16 = **80 perc**.
Mivel 1 óra = 60 perc, 80 − 60 = 20 perc, tehát a túra **1 óra 20 perc** alatt ér véget.

*Vigyázz: 80 perc nem 1 óra 30 perc — mindig 60-at vonj ki belőle az átváltásnál!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Mérföldkövek — menetidő',
      difficulty: 6,
      scenario: 'Egy hegyi túrán az első kilométer **15 perc**, minden következő kilométer **1 perccel** hosszabb. A túra **12 km** hosszú.',
      question: 'Mennyi a **teljes** menetidő (perc)?',
      visual: {
        type: 'table',
        caption: 'Km-perc',
        headers: ['km', '1', '2', '3', '...', '12'],
        rows: [
          ['perc', '15', '16', '17', '...', '26']
        ]
      },
      options: ['240', '246', '252', '264'],
      answer: '246',
      keywords: ['sorozat', 'összeg'],
      solution: '$a_{12} = 15 + 11 = 26$. $S = \\dfrac{(15+26) \\cdot 12}{2} = \\mathbf{246}$ perc.'
    },
    8: {
      contentSub: '2.2.2',
      thinkingSub: '3.1',
      title: 'Teljesítménytúra — szintmetszet és érkezés',
      difficulty: 7,
      scenario: 'Balázs és Nelli egy **30 km-es** körtúrán indulnak **8:00-kor**. Az útvonal vázlatán a **4. ellenőrző pont** (Vörös-szikla) a teljes táv pontosan **3/5 részénél** található, az **5. ellenőrző pont** (Bükk-nyereg) pedig a Vörös-sziklától a célig hátralévő szakasz **felénél**. Átlagos haladási sebességük **4,5 km/h**, és a 3. ellenőrző ponton **20 percet** pihennek.',
      question: 'Mikor érnek el várhatóan az 5. ellenőrző ponthoz (Bükk-nyereghez)?',
      visual: {
        type: 'figure',
        width: 11,
        height: 4.5,
        grid: false,
        shapes: [
          {
            kind: 'line',
            from: [0.5, 0.8],
            to: [10.5, 0.8],
            color: '#64748b',
            width: 1.5,
            arrow: true
          },
          {
            kind: 'line',
            from: [0.5, 0.8],
            to: [2.5, 2.2],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'line',
            from: [2.5, 2.2],
            to: [4.5, 1.8],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'line',
            from: [4.5, 1.8],
            to: [6.5, 3.4],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'line',
            from: [6.5, 3.4],
            to: [8.5, 2.7],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'line',
            from: [8.5, 2.7],
            to: [10.5, 0.8],
            color: '#2563eb',
            width: 2.5
          },
          {
            kind: 'point',
            at: [0.5, 0.8],
            label: 'Rajt (0 km)',
            color: '#16a34a'
          },
          {
            kind: 'point',
            at: [6.5, 3.4],
            label: '4. pont (3/5)',
            color: '#0891b2'
          },
          {
            kind: 'point',
            at: [8.5, 2.7],
            label: '5. pont (?)',
            color: '#ef4444'
          },
          {
            kind: 'point',
            at: [10.5, 0.8],
            label: 'Cél (30 km)',
            color: '#16a34a'
          },
          {
            kind: 'text',
            at: [5.5, 0.3],
            text: 'Teljes táv: 30 km  |  Átlagsebesség: 4,5 km/h  |  Pihenő: 20 perc',
            size: 11,
            color: '#475569'
          }
        ]
      },
      options: ['12:20', '13:20', '13:40', '14:00'],
      answer: '13:40',
      keywords: ['méretarány', 'arányos osztás', 'sebesség', 'időszámítás'],
      solution: `**1. Az ellenőrző pontok távolsága a rajttól:**
- 4. pont: $\\frac{3}{5} \\cdot 30 = 18$ km.
- A 4. ponttól a célig hátralévő út: $30 - 18 = 12$ km, ennek fele $6$ km.
- 5. pont távolsága a rajttól: $18 + 6 = 24$ km.

**2. Menetidő 24 km-re $4{,}5$ km/h sebességgel:**
$$t = \\frac{24}{4{,}5} = \\frac{48}{9} = \\frac{16}{3}\\text{ óra} = 5\\text{ óra }20\\text{ perc}.$$

**3. Érkezés a 20 perces pihenővel együtt:**
$$8{:}00 + 5\\text{ óra }20\\text{ perc} + 20\\text{ perc} = \\mathbf{13{:}40}.$$

*A 13:20 a 20 perces pihenő elfelejtéséből adódik; a 12:20 a 4. pont (18 km) érkezési ideje.*`
    }
  }
};
