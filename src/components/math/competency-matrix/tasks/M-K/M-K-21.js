export default {
  id: 'M-K-21',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.3',
      thinkingSub: '3.2',
      title: 'Füzetek bekötése együtt',
      difficulty: 4,
      scenario: 'Tanév elején anya és Balázs egyszerre lát neki **30 füzet** bekötésének. A kártyák mutatják, ki milyen gyorsan dolgozik.',
      question: 'Mennyi idő alatt végeznek együtt a **30 füzettel**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Anya',
            formula: '4 füzet / 10 perc'
          },
          {
            label: 'Balázs',
            formula: '2 füzet / 10 perc'
          }
        ]
      },
      options: ['30 perc', '40 perc', '50 perc', '60 perc'],
      answer: '50 perc',
      keywords: ['közös munka', 'arány', 'idő'],
      solution: `Együtt 10 perc alatt 4 + 2 = **6 füzetet** kötnek be.

Hányszor 6 füzet a 30? 30 : 6 = **5-ször** 10 perc kell.

5 · 10 = **50 perc** alatt végeznek együtt.

*Vigyázz: ne add össze a két külön idejüket — együtt gyorsabban végeznek, mint külön-külön!*`
    },
    6: {
      contentSub: '1.2.4',
      thinkingSub: '3.2',
      title: 'Munkaidő — közös munka',
      difficulty: 6,
      scenario: 'Kati egyedül **6 óra** alatt rendezi ki a könyvtárat. Judit egyedül **4 óra** alatt. Ha együtt dolgoznak...',
      question: 'Hány **óra** alatt végeznek együtt?',
      visual: {
        type: 'formula',
        formula: '1/6 + 1/4 = ?',
        variables: []
      },
      options: ['2 óra', '2 óra 24 perc', '3 óra', '5 óra'],
      answer: '2 óra 24 perc',
      keywords: ['arány', 'munkaidő'],
      solution: `Óránkénti munka: $\\tfrac{1}{6} + \\tfrac{1}{4} = \\tfrac{2}{12} + \\tfrac{3}{12} = \\tfrac{5}{12}$.

Teljes munka: $1 / (5/12) = 12/5 = 2{,}4$ óra = **2 óra 24 perc**.`
    },
    8: {
      contentSub: '1.1.4',
      thinkingSub: '3.6',
      title: 'Két nyomtató eltolt indulással',
      difficulty: 7,
      scenario: 'Az iskolaújság teljes példányszámát az új, gyorsabb nyomtató egyedül **3 óra**, a régebbi nyomtató egyedül **6 óra** alatt nyomtatja ki. Reggel **08:00-kor** csak a régebbi nyomtatót indítják el, majd **09:00-kor** bekapcsolják mellé az új nyomtatót is, és onnantól együtt dolgoznak a munka végéig.',
      question: 'Hány óra hány perckor készül el a teljes példányszám?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Régebbi nyomtató',
            formula: 'Egyedül 6 óra (indul: 08:00)'
          },
          {
            label: 'Új nyomtató',
            formula: 'Egyedül 3 óra (indul: 09:00)'
          }
        ]
      },
      options: ['10:00', '10:20', '10:40', '11:00'],
      answer: '10:40',
      keywords: ['közös munka', 'törtek', 'számolás idővel'],
      solution: `1. **08:00 és 09:00 között** a régebbi nyomtató 1 óra alatt a munka $\\frac{1}{6}$ részét végzi el.
   Hátravan a munka $1 - \\frac{1}{6} = \\frac{5}{6}$ része.
2. **09:00-tól együtt dolgoznak:** 1 óra alatt elvégzik a munka
   $$\\frac{1}{6} + \\frac{1}{3} = \\frac{3}{6} = \\frac{1}{2} \\text{ részét.}$$
3. **A maradék $\\frac{5}{6}$ részhez szükséges idő:**
   $$\\frac{5}{6} : \\frac{1}{2} = \\frac{5}{3} \\text{ óra} = 1 \\text{ óra } 40 \\text{ perc.}$$
4. **Befejezés időpontja:**
   $$09:00 + 1 \\text{ ó } 40 \\text{ p} = \\mathbf{10:40}.$$

*A 10:00 akkor adódna, ha mindkét gép 08:00-kor indult volna (2 óra közös munka); a 11:00 pedig ha elfelejtjük levonni az első órában már elvégzett $\\frac{1}{6}$ munkát.*`
    }
  }
};
