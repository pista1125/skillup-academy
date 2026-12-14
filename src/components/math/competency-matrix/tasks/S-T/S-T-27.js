export default {
  id: 'S-T-27',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.2',
      thinkingSub: '1.6',
      title: 'Kertészeti faültetés',
      difficulty: 2,
      scenario: 'Az iskola környékén fákat ültettek. A piktogramon **1 jel = 50 fa**.',
      question: 'Hány **tölgyfát** ültettek?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Hársfa',
            count: 4,
            unit: 'jel',
            color: '#dcfce7'
          },
          {
            label: 'Tölgyfa',
            count: 6,
            unit: 'jel',
            color: '#fef3c7'
          },
          {
            label: 'Nyírfa',
            count: 3,
            unit: 'jel',
            color: '#e0f2fe'
          },
          {
            label: 'Fenyő',
            count: 5,
            unit: 'jel',
            color: '#ede9fe'
          }
        ]
      },
      options: ['6 fa', '250 fa', '300 fa', '350 fa'],
      answer: '300 fa',
      keywords: ['piktogram', 'adatleolvasás', 'szorzás'],
      solution: `A **Tölgyfa** kártyáján **6 jel** van, és 1 jel **50 fát** jelent.

6 · 50 = **300 fa**.`
    },
    6: {
      contentSub: '4.2',
      thinkingSub: '1.6',
      title: 'Szabadidős tevékenységek',
      difficulty: 2,
      scenario: 'A diákok szabadidős tevékenységeit piktogram mutatja (1 jel = 2 fő).',
      question: 'Hány tanuló **olvas** szabadidőben?',
      visual: {
        type: 'pictogram',
        items: [
          {
            label: 'Olvasás',
            count: 5,
            unit: 'jel',
            color: '#7c3aed'
          },
          {
            label: 'Sport',
            count: 8,
            unit: 'jel',
            color: '#16a34a'
          },
          {
            label: 'Játék',
            count: 7,
            unit: 'jel',
            color: '#f97316'
          },
          {
            label: 'Zene',
            count: 3,
            unit: 'jel',
            color: '#0ea5e9'
          }
        ]
      },
      options: ['5', '8', '10', '12'],
      answer: '10',
      keywords: ['piktogram', 'skálaolvasás'],
      solution: `**Az Olvasás soránál 5 jel** van, egy jel **2 főt** jelent.

$5 \\cdot 2 = \\mathbf{10}$ tanuló.

**A helyes válasz: 10.**`
    },
    8: {
      contentSub: '4.2',
      thinkingSub: '1.6',
      title: 'Heti olvasási idő — hisztogram',
      difficulty: 2,
      scenario: 'Egy 8. osztályos évfolyamon felmérték, ki hány órát olvas szabadidőben egy héten. Az eredményeket a hisztogram mutatja (az intervallumok balról zártak, jobbról nyitottak, az utolsó mindkét végén zárt).',
      question: 'Hány tanuló olvas hetente **legalább 4 órát**?',
      visual: {
        type: 'histogram',
        bins: [
          {
            range: '0–2',
            count: 6,
            color: '#64748b'
          },
          {
            range: '2–4',
            count: 14,
            color: '#2563eb'
          },
          {
            range: '4–6',
            count: 9,
            color: '#16a34a'
          },
          {
            range: '6–8',
            count: 4,
            color: '#0d9488'
          }
        ],
        xLabel: 'Olvasási idő (óra/hét)',
        yLabel: 'Tanulók száma (fő)'
      },
      options: ['9 fő', '13 fő', '23 fő', '27 fő'],
      answer: '13 fő',
      keywords: ['hisztogram', 'adatleolvasás', 'intervallum'],
      solution: `A „legalább 4 óra” a **4–6** és a **6–8** órás oszlopokat jelenti együtt:

$9 + 4 = \\mathbf{13}$ fő.

*A 9 fő csak a 4–6 órás sávot számolja, a 27 fő pedig a 2 órától felfelé eső összes tanulót ($14 + 9 + 4$).*`
    }
  }
};
