export default {
  id: 'H-T-15',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Hóréteg a hegyen',
      difficulty: 3,
      scenario: 'A vonaldiagram azt mutatja, hány centiméter volt a hóréteg a sípályán öt napon át.',
      question: 'Melyik napon volt a **legvastagabb** a hóréteg?',
      visual: {
        type: 'lineChart',
        xLabel: 'Nap',
        yLabel: 'cm',
        yMin: 0,
        yMax: 40,
        series: [
          {
            name: 'Hóréteg',
            color: '#2563eb',
            points: [
              {
                x: 'Hétfő',
                y: 20
              },
              {
                x: 'Kedd',
                y: 25
              },
              {
                x: 'Szerda',
                y: 35
              },
              {
                x: 'Csüt.',
                y: 30
              },
              {
                x: 'Péntek',
                y: 30
              }
            ]
          }
        ]
      },
      options: ['Kedden (25 cm)', 'Szerdán (35 cm)', 'Csütörtökön (30 cm)', 'Pénteken (30 cm)'],
      answer: 'Szerdán (35 cm)',
      keywords: ['vonaldiagram', 'legnagyobb érték', 'leolvasás'],
      solution: `A vonaldiagram legmagasabb pontja **szerdán** van, **35 cm**-nél.

Tehát **Szerdán (35 cm)** volt a legvastagabb a hóréteg.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Vízállás — Duna',
      difficulty: 2,
      scenario: 'A vonaldiagram a Duna vízállását mutatja egy héten át (cm).',
      question: 'Melyik napon volt a **legmagasabb** vízállás?',
      visual: {
        type: 'lineChart',
        xLabel: 'Nap',
        yLabel: 'cm',
        yMin: 200,
        yMax: 340,
        series: [
          {
            name: 'Vízállás',
            color: '#2563eb',
            points: [
              {
                x: 'Hé',
                y: 240
              },
              {
                x: 'Ke',
                y: 260
              },
              {
                x: 'Sze',
                y: 280
              },
              {
                x: 'Csü',
                y: 305
              },
              {
                x: 'Pé',
                y: 320
              },
              {
                x: 'Szo',
                y: 295
              },
              {
                x: 'Vas',
                y: 270
              }
            ]
          }
        ]
      },
      options: ['Szerda', 'Csütörtök', 'Péntek', 'Szombat'],
      answer: 'Péntek',
      keywords: ['vonaldiagram', 'vízállás'],
      solution: 'A legmagasabb pont: **320 cm** a(z) **péntek** napon.'
    },
    8: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'A Tisza vízállásának áradása',
      difficulty: 2,
      scenario: 'A vonaldiagram a Tisza vízállását mutatja egy áradás idején hétfőtől szombatig (cm-ben).',
      question: 'Melyik két egymást követő nap között emelkedett a **legnagyobb mértékben** a vízállás?',
      visual: {
        type: 'lineChart',
        xLabel: 'Nap',
        yLabel: 'Vízállás (cm)',
        yMin: 300,
        yMax: 400,
        series: [
          {
            name: 'Vízállás',
            color: '#0891b2',
            points: [
              {
                x: 'H',
                y: 310
              },
              {
                x: 'K',
                y: 330
              },
              {
                x: 'Sze',
                y: 340
              },
              {
                x: 'Cs',
                y: 380
              },
              {
                x: 'P',
                y: 390
              },
              {
                x: 'Szo',
                y: 370
              }
            ]
          }
        ]
      },
      options: ['Hétfőről keddre', 'Keddről szerdára', 'Szerdáról csütörtökre', 'Csütörtökről péntekre'],
      answer: 'Szerdáról csütörtökre',
      keywords: ['vonaldiagram', 'meredekség', 'változás'],
      solution: `Számoljuk ki a napi emelkedéseket a grafikonról:
- H → K: $330 - 310 = +20\\text{ cm}$,
- K → Sze: $340 - 330 = +10\\text{ cm}$,
- **Sze → Cs**: $380 - 340 = \\mathbf{+40\\text{ cm}}$,
- Cs → P: $390 - 380 = +10\\text{ cm}$.

A legmeredekebben emelkedő szakasz **szerdáról csütörtökre** esik.

*Csütörtökről péntekre érte el a csúcsot (390 cm), de ott már csak 10 cm-t emelkedett.*`
    }
  }
};
