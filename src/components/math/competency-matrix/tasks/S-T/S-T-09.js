export default {
  id: 'S-T-09',
  contentArea: 'S',
  thinkingLevel: 'T',
  levels: {
    4: {
      contentSub: '4.8',
      thinkingSub: '1.2',
      title: 'Ki mit sportol?',
      difficulty: 2,
      scenario: 'A Venn-diagram azt mutatja, hogy egy csoportból hány gyerek jár **úszásra** és hányan **focira**.',
      question: 'Összesen hány gyerek jár **úszásra** (akár focira is jár mellette)?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Úszás',
            color: '#2563eb'
          },
          {
            label: 'Foci',
            color: '#16a34a'
          }
        ],
        regions: {
          onlyA: 7,
          both: 4,
          onlyB: 5,
          neither: 3
        },
        universe: 19
      },
      options: ['7 gyerek', '9 gyerek', '11 gyerek', '16 gyerek'],
      answer: '11 gyerek',
      keywords: ['Venn-diagram', 'halmazok', 'összeadás'],
      solution: `Az úszás körében két rész van:
- Csak úszásra jár: **7 gyerek**
- Úszásra és focira is jár: **4 gyerek**

Összesen: 7 + 4 = **11 gyerek** jár úszásra.`
    },
    6: {
      contentSub: '4.8',
      thinkingSub: '1.2',
      title: 'Halmazok — kedvenc háziállatok',
      difficulty: 2,
      scenario: 'Egy kérdőívben a diákok bejelölték, van-e otthon **kutyájuk** vagy **macskájuk**. A Venn-diagram a válaszokat mutatja.',
      question: 'Hányan tartanak **csak kutyát** (macskát nem)?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Kutya',
            color: '#a16207'
          },
          {
            label: 'Macska',
            color: '#6d28d9'
          }
        ],
        regions: {
          onlyA: 9,
          onlyB: 6,
          both: 4,
          neither: 5
        },
        universe: 24
      },
      options: ['4', '6', '9', '13'],
      answer: '9',
      keywords: ['Venn-diagram', 'halmaz', 'leolvasás'],
      solution: `**Leolvasás a Venn-diagramról:**

A **csak kutya** régió (Kutya halmaz, de nem Macska) értéke **9**.

**A helyes válasz: 9 diák.**`
    },
    8: {
      contentSub: '4.8',
      thinkingSub: '1.2',
      title: 'Szakkörök — halmazok uniója',
      difficulty: 2,
      scenario: 'Egy 30 fős osztályban felmérték, hányan járnak robotika ($R$) és hányan fotó ($F$) szakkörre. A létszámokat a Venn-diagram mutatja.',
      question: 'Hány eleme van az $R \\cup F$ halmaznak (azaz hányan járnak legalább az egyik szakkörre)?',
      visual: {
        type: 'venn',
        sets: [
          {
            label: 'Robotika (R)',
            color: '#2563eb'
          },
          {
            label: 'Fotó (F)',
            color: '#16a34a'
          }
        ],
        regions: {
          onlyA: 9,
          both: 5,
          onlyB: 8,
          neither: 8
        },
        universe: 30
      },
      options: ['5', '17', '22', '27'],
      answer: '22',
      keywords: ['Venn-diagram', 'unió', 'halmazműveletek'],
      solution: `Az $R \\cup F$ unióba a két körben lévő összes tanuló beletartozik, mindenkit egyszer számolva:

$$|R \\cup F| = 9 + 5 + 8 = \\mathbf{22}.$$

(Másképp: $30 - 8 = 22$.)

*Az 5 a metszet ($R \\cap F$), a 17 a csak egy szakkörre járók száma, a 27 pedig a 5 fő kétszeri beszámításából ($14 + 13$) adódik.*`
    }
  }
};
