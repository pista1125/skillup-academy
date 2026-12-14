export default {
  id: 'H-T-17',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Papírgyűjtés kilogrammban',
      difficulty: 2,
      scenario: 'A 4. a osztály négy napon át gyűjtött papírt. A diagram a napi mennyiséget mutatja kilogrammban.',
      question: 'Hány kilogramm papírt gyűjtöttek **kedden**?',
      visual: {
        type: 'barChart',
        xLabel: 'Nap',
        yLabel: 'kg',
        yMax: 60,
        bars: [
          {
            label: 'Hétfő',
            value: 35,
            color: '#0891b2'
          },
          {
            label: 'Kedd',
            value: 50,
            color: '#0891b2'
          },
          {
            label: 'Szerda',
            value: 40,
            color: '#0891b2'
          },
          {
            label: 'Csüt.',
            value: 45,
            color: '#0891b2'
          }
        ]
      },
      options: ['35 kg-ot', '40 kg-ot', '45 kg-ot', '50 kg-ot'],
      answer: '50 kg-ot',
      keywords: ['oszlopdiagram', 'leolvasás', 'tömeg'],
      solution: 'A **Kedd** oszlop a legmagasabb, értéke pontosan **50 kg-ot** mutat.'
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Gyűjtés — osztályalap',
      difficulty: 2,
      scenario: 'Az osztály gyűjtését hetente jegyezték fel. A diagram a befizetett összeget mutatja.',
      question: 'Melyik héten fizették be a **legtöbbet**?',
      visual: {
        type: 'barChart',
        xLabel: 'Hét',
        yLabel: 'Ft',
        bars: [
          {
            label: '1. hét',
            value: 1800
          },
          {
            label: '2. hét',
            value: 2400
          },
          {
            label: '3. hét',
            value: 3200
          },
          {
            label: '4. hét',
            value: 2100
          }
        ]
      },
      options: ['1. hét', '2. hét', '3. hét', '4. hét'],
      answer: '3. hét',
      keywords: ['oszlopdiagram', 'adatleolvasás'],
      solution: 'A legmagasabb oszlop a **3. hét** — 3200 Ft.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '1.4',
      title: 'Elsőfokú egyenlőtlenség',
      difficulty: 3,
      scenario: 'Oldd meg az ábrán látható elsőfokú egyenlőtlenséget a valós számok halmazán!',
      question: 'Melyik állítás írja le pontosan az egyenlőtlenség megoldáshalmazát?',
      visual: {
        type: 'formula',
        formula: '2 · x + 3 > 11'
      },
      options: ['x > 4', 'x > 7', 'x < 4', 'x ≥ 4'],
      answer: 'x > 4',
      keywords: ['egyenlőtlenség', 'elsőfokú egyenlőtlenség'],
      solution: `Vonjunk ki mindkét oldalból 3-at:
$$2x > 11 - 3$$
$$2x > 8$$

Osszuk el mindkét oldalt 2-vel (pozitív számmal osztva a relációs jel nem fordul meg):
$$\\mathbf{x > 4}$$

*A $x \\ge 4$ azért hibás, mert az eredeti egyenlőtlenség szigorú ($>$), így $x = 4$-re $2 \\cdot 4 + 3 = 11$, ami nem nagyobb 11-nél.*`
    }
  }
};
