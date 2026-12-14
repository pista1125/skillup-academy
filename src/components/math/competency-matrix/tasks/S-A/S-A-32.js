export default {
  id: 'S-A-32',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Sakkverseny öt gyerekkel',
      difficulty: 6,
      scenario: 'Öt barát — Anna, Bence, Csaba, Dóra és Emma — sakkversenyt rendez. Mindenki pontosan egyszer játszik mindenki mással.',
      question: 'Hány sakkjátszma lesz összesen a versenyen?',
      options: ['5 játszma', '10 játszma', '15 játszma', '20 játszma'],
      answer: '10 játszma',
      keywords: ['párosítás', 'összeszámlálás', 'kombinatorika'],
      solution: `Számoljuk meg sorban az új játszmákat, hogy egyet se számoljunk kétszer!

- Anna játszik a többi **4** gyerekkel.
- Bence már játszott Annával, így neki **3** új ellenfele marad.
- Csabának **2** új ellenfele marad (Dóra és Emma).
- Dóra játszik Emmával: ez **1** játszma.

Összesen: 4 + 3 + 2 + 1 = **10 játszma**.

*Vigyázz: ha 5 · 4 = 20-szal számolsz, minden meccset kétszer számoltál meg (oda-vissza)!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Sakkversenyen páros játék',
      difficulty: 5,
      scenario: 'Egy sakkversenyen **5 versenyző** van. Mindegyik játszik **mindenkivel pontosan egyszer**.',
      question: 'Hány mérkőzés lesz összesen?',
      options: ['5', '10', '15', '20'],
      answer: '10',
      keywords: ['kombinatorika', 'párok'],
      solution: `**Párok száma:** \${5 \\choose 2} = \\dfrac{5 \\cdot 4}{2} = \\mathbf{10}$.

**A helyes válasz: 10.**`
    },
    8: {
      contentSub: '4.7',
      thinkingSub: '2.3',
      title: 'Röplabdabajnokság — oda-vissza körmérkőzés',
      difficulty: 5,
      scenario: 'A megyei röplabdabajnokságban 9 csapat indul. A kiírás szerint minden csapat minden másik csapattal pontosan kétszer játszik (egyszer hazai pályán, egyszer idegenben).',
      question: 'Hány mérkőzést rendeznek összesen a bajnokságban?',
      visual: null,
      options: ['36', '72', '81', '144'],
      answer: '72',
      keywords: ['gráf', 'élek száma', 'körmérkőzés'],
      solution: `Egyetlen körben 9 csapat között minden páros egyszer játszik (teljes gráf éleinek száma):

$$\\frac{9 \\cdot 8}{2} = 36 \\text{ mérkőzés}$$

Mivel minden pár kétszer (oda-vissza) mérkőzik meg egymással:

$$36 \\cdot 2 = \\mathbf{72} \\text{ mérkőzés}$$

*(Másképp: mind a 9 csapatnak 8 hazai meccse van, így $9 \\cdot 8 = 72$. A 36 csak egy kör eredménye, a 144-nél kétszer számoltuk minden meccset.)*`
    }
  }
};
