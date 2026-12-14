export default {
  id: 'S-A-28',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '2.3',
      title: 'Állatfigurák a polcon',
      difficulty: 4,
      scenario: 'Lili három különböző plüssállatot — egy kutyát, egy cicát és egy nyuszit — szeretne egymás mellé ültetni a polcra.',
      question: 'Hány különböző sorrendben teheti ki őket?',
      options: ['3 sorrendben', '6 sorrendben', '9 sorrendben', '12 sorrendben'],
      answer: '6 sorrendben',
      keywords: ['sorrend', 'permutáció', 'összeszámlálás'],
      solution: `Számoljuk meg lépésről lépésre, melyik helyre hány állat kerülhet:

- Az 1. helyre **3** állat közül választhatunk.
- A 2. helyre a maradék **2** állat közül.
- A 3. helyre a maradék **1** állat kerül.

Összesen: 3 · 2 · 1 = **6 sorrendben**.`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Kártyák sorrendje',
      difficulty: 4,
      scenario: 'Három különböző számkártyát ($1, 2, 3$) sorba rendezünk.',
      question: 'Hányféle sorrend lehetséges?',
      options: ['3', '6', '9', '12'],
      answer: '6',
      keywords: ['permutáció', 'sorrend'],
      solution: `$$3! = 3 \\cdot 2 \\cdot 1 = \\mathbf{6}$$

Sorrendek: 123, 132, 213, 231, 312, 321.

**A helyes válasz: 6.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '2.3',
      title: 'Osztályfotó — ketten egymás mellett',
      difficulty: 5,
      scenario: 'Öt tanuló — Anna, Bence, Csilla, Dávid és Emma — egy sorban áll fel fényképezéshez. Anna és Bence ragaszkodik hozzá, hogy közvetlenül egymás mellett álljanak.',
      question: 'Hányféle sorrendben állhatnak fel?',
      visual: null,
      options: ['24', '48', '60', '120'],
      answer: '48',
      keywords: ['kombinatorika', 'permutáció', 'feltételes sorrend'],
      solution: `Tekintsük Annát és Bencét egyetlen összetartozó „blokknak”. Így 4 elemet kell sorba rendezni (a blokk + Csilla, Dávid, Emma):

$$4! = 4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$$

A blokkon belül Anna és Bence 2-féleképpen állhat (Anna–Bence vagy Bence–Anna), ezért:

$$24 \\cdot 2 = \\mathbf{48}$$

*A 24-nél kimarad a két diák egymás közötti felcserélése, a 120 pedig a feltétel nélküli összes sorrend ($5!$). *`
    }
  }
};
