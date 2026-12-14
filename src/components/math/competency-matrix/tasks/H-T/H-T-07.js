export default {
  id: 'H-T-07',
  contentArea: 'H',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '2.1.3',
      thinkingSub: '1.4',
      title: 'Bűvös számgép',
      difficulty: 2,
      scenario: 'A számgép minden bedobott számból ugyanazzal a szabállyal készít új számot: **hozzáad 8-at**.',
      question: 'Mi jön ki a gépből, ha a **27-et** dobjuk be?',
      visual: {
        type: 'table',
        headers: ['Bedobott szám', 'Kijövő szám'],
        rows: [
          [4, 12],
          [9, 17],
          [15, 23],
          [27, '?']
        ]
      },
      options: ['33', '35', '36', '38'],
      answer: '35',
      keywords: ['szabálygép', 'hozzárendelés', 'táblázat'],
      solution: `Alkalmazzuk a gép szabályát a 27-re:

27 + 8 = **35**.`
    },
    6: {
      contentSub: '2.1.1',
      thinkingSub: '1.6',
      title: 'Kedvenc sportágak',
      difficulty: 2,
      scenario: 'Az iskola 6. osztályosainak kedvenc sportágairól készült kördiagram.',
      question: 'A tanulók hány **százaléka** választotta a **futballt**?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Futball',
            value: 40,
            color: '#16a34a'
          },
          {
            label: 'Kosárlabda',
            value: 25,
            color: '#f59e0b'
          },
          {
            label: 'Úszás',
            value: 20,
            color: '#0ea5e9'
          },
          {
            label: 'Tánc',
            value: 15,
            color: '#ec4899'
          }
        ]
      },
      options: ['20%', '25%', '35%', '40%'],
      answer: '40%',
      keywords: ['kördiagram', 'adatleolvasás', 'százalék'],
      solution: `**Leolvasás a kördiagramról:**

A **futball** szelete 40%-ot foglal el.

**A helyes válasz: 40%.**`
    },
    8: {
      contentSub: '2.2.3',
      thinkingSub: '1.4',
      title: 'Szakkörök összlétszáma',
      difficulty: 3,
      scenario: 'Egy iskola nyolcadikosai mindannyian pontosan egy szakkört választottak, a megoszlást a kördiagram mutatja. A **robotika** szakkörre **18 tanuló** jelentkezett.',
      question: 'Hány nyolcadikos tanuló választott szakkört összesen?',
      visual: {
        type: 'pieChart',
        slices: [
          {
            label: 'Robotika',
            value: 25,
            color: '#2563eb'
          },
          {
            label: 'Fotózás',
            value: 35,
            color: '#16a34a'
          },
          {
            label: 'Dráma',
            value: 20,
            color: '#f59e0b'
          },
          {
            label: 'Sakk',
            value: 20,
            color: '#8b5cf6'
          }
        ]
      },
      options: ['54 fő', '64 fő', '72 fő', '90 fő'],
      answer: '72 fő',
      keywords: ['százalékalap', 'kördiagram', 'százalékszámítás'],
      solution: `A kördiagramról leolvasható, hogy a robotika szakkör a tanulók **25%-át** teszi ki.

Ha a 100%-nak a negyede ($25\\%$) 18 fő, akkor az egész (100%):
$$18 \\cdot 4 = \\mathbf{72\\text{ fő}}$$

*Az 54 fő csak a fennmaradó 75% létszáma ($72 - 18$), nem az összlétszám.*`
    }
  }
};
