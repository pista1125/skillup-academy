export default {
  id: 'S-A-23',
  contentArea: 'S',
  thinkingLevel: 'A',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '2.4',
      title: 'Pingpong-bajnokság',
      difficulty: 6,
      scenario: 'Öt barát (Kati, Laci, Misi, Nóra és Ottó) pingpong-bajnokságot rendez. Mindenki **pontosan egyszer** játszik mindenki mással.',
      question: 'Hány mérkőzést játszanak **összesen**?',
      options: ['8 mérkőzést', '10 mérkőzést', '15 mérkőzést', '20 mérkőzést'],
      answer: '10 mérkőzést',
      keywords: ['párosítás', 'összeszámlálás', 'kombinatorika'],
      solution: `Számoljuk össze a mérkőzéseket úgy, hogy egyet se számoljunk kétszer!

- Kati játszik a másik **4** gyerekkel (4 meccs).
- Laci már játszott Katival, így még **3** új ellenfele marad (3 meccs).
- Misinek még **2** új ellenfele marad (2 meccs).
- Nórának már csak **1** új ellenfele marad, Ottó (1 meccs).

Összesen: 4 + 3 + 2 + 1 = **10 mérkőzés**.

*Vigyázz: az 5 · 4 = 20 minden meccset kétszer számolna (pl. Kati–Laci és Laci–Kati ugyanaz a meccs)!*`
    },
    6: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Gólok száma — módusz',
      difficulty: 3,
      scenario: 'Egy focicsapat nyolc meccsen rúgott góljai: $2, 1, 3, 2, 0, 2, 1, 4$.',
      question: 'Mennyi a **módusz**?',
      options: ['0', '1', '2', '3'],
      answer: '2',
      keywords: ['módusz', 'gyakoriság'],
      solution: `Gyakoriságok: 0 → 1-szer, 1 → 2-szer, 2 → **3-szor**, 3 → 1-szer, 4 → 1-szer.

**A leggyakoribb érték: 2.**

**A helyes válasz: 2.**`
    },
    8: {
      contentSub: '4.3',
      thinkingSub: '2.3',
      title: 'Napi képernyőidő hisztogramról',
      difficulty: 3,
      scenario: 'Negyven 8. osztályos tanulót kérdeztek meg a napi átlagos képernyőidejéről. Az eloszlást a hisztogram mutatja.',
      question: 'A megkérdezett tanulók hány százaléka tölt **legalább 3 órát** naponta képernyő előtt?',
      visual: {
        type: 'histogram',
        bins: [
          {
            range: '0–1 óra',
            count: 4,
            color: '#2563eb'
          },
          {
            range: '1–2 óra',
            count: 10,
            color: '#2563eb'
          },
          {
            range: '2–3 óra',
            count: 14,
            color: '#2563eb'
          },
          {
            range: '3–4 óra',
            count: 8,
            color: '#f59e0b'
          },
          {
            range: '4–5 óra',
            count: 4,
            color: '#f59e0b'
          }
        ],
        xLabel: 'Napi képernyőidő',
        yLabel: 'Tanulók száma (fő)'
      },
      options: ['20%', '30%', '35%', '65%'],
      answer: '30%',
      keywords: ['hisztogram', 'relatív gyakoriság', 'százalék'],
      solution: `A „legalább 3 óra” kategóriába a **3–4 óra** (8 fő) és a **4–5 óra** (4 fő) oszlop tartozik:
$$8 + 4 = 12 \\text{ fő}$$

Az összes tanuló száma $4 + 10 + 14 + 8 + 4 = 40$ fő, így a keresett arány:
$$\\frac{12}{40} = \\frac{3}{10} = \\mathbf{30\\%}$$

*A 20% csak a 3–4 órás oszlopot számolja ($8/40$), a 65% pedig a 2–3 órás oszlopot is hozzáveszi.*`
    }
  }
};
