export default {
  id: 'S-T-36',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '1.1',
      title: 'Könyvtári kölcsönzés',
      difficulty: 2,
      scenario: 'A könyvtárból csak az kölcsönözhet új mesekönyvet, akinek **van olvasójegye ÉS nincs nála lejárt könyv**. Lilinek van olvasójegye, de van nála egy lejárt könyv.',
      question: 'Kölcsönözhet-e Lili most új mesekönyvet?',
      options: [
        'Nem, mert a második feltétel nem teljesül',
        'Igen, mert van olvasójegye',
        'Igen, mert elég az egyik feltétel',
        'Csak ha két olvasójegye van'
      ],
      answer: 'Nem, mert a második feltétel nem teljesül',
      keywords: ['logika', 'ÉS kapcsolat', 'feltétel'],
      solution: `Az **ÉS** szó miatt mindkét feltételnek egyszerre kell teljesülnie.

Lilinél van egy lejárt könyv, ezért a második feltétel nem teljesül — **nem kölcsönözhet** új könyvet.`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '1.6',
      title: 'Logika — ÉS kapcsolat',
      difficulty: 2,
      scenario: 'A moziba 12-es karikás filmre csak az mehet be, aki **elmúlt 12 éves ÉS szülővel érkezett**.',
      question: 'Bemehet-e a 13 éves Kata, ha **egyedül** jött?',
      options: ['Igen', 'Nem', 'Csak engedéllyel', 'Csak hétvégén'],
      answer: 'Nem',
      keywords: ['logika', 'ÉS', 'igazság'],
      solution: `Az **ÉS** kapcsolatnál **mindkét** feltételnek teljesülnie kell.

Kata 12-nél idősebb ✓, de **nincs szülővel** ✗ → **nem mehet be**.

**A helyes válasz: Nem.**`
    },
    8: {
      contentSub: '4.9',
      thinkingSub: '1.2',
      title: 'Logika — ÉS feltétel',
      difficulty: 2,
      scenario: 'Egy kalandparkban az ifjúsági kedvezmény feltétele: **„A látogató legfeljebb 14 éves ÉS van érvényes diákigazolványa.”**',
      question: 'Az alábbi négy diák közül **ki kapja meg** a kedvezményt?',
      options: [
        'Bence, aki 15 éves és van érvényes diákigazolványa.',
        'Lili, aki 14 éves és van érvényes diákigazolványa.',
        'Máté, aki 13 éves, de otthon felejtette a diákigazolványát.',
        'Nóra, aki 14 éves, de lejárt a diákigazolványa.'
      ],
      answer: 'Lili, aki 14 éves és van érvényes diákigazolványa.',
      keywords: ['logika', 'és kapcsolat', 'feltétel'],
      solution: `Az **ÉS** feltételhez mindkét résznek teljesülnie kell:
1. „legfeljebb 14 éves” $\\iff$ életkor $\\le 14$ (tehát a $14$ éves még beletartozik!),
2. van **érvényes** diákigazolványa.

Mindkét feltétel csak **Lilire** igaz.

*Bence túl idős ($15 > 14$), Máténál nincs igazolvány, Nóra igazolványa pedig nem érvényes.*`
    }
  }
};
