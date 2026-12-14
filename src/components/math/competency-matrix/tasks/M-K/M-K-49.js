export default {
  id: 'M-K-49',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.2.3',
      thinkingSub: '3.6',
      title: 'Lombseprés — többen gyorsabban',
      difficulty: 7,
      scenario: '**2 gyerek** egyforma tempóban **2 óra** (120 perc) alatt szedi össze a lehullott faleveleket az udvaron.',
      question: 'Hány perc alatt végeznének ugyanezzel a munkával **6-an**, ha mindenki ugyanolyan gyorsan dolgozik?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: '2 gyerek',
            formula: '120 perc'
          },
          {
            label: '6 gyerek',
            formula: '? perc'
          }
        ]
      },
      options: ['20 perc', '40 perc', '60 perc', '360 perc'],
      answer: '40 perc',
      keywords: ['fordított arány', 'munkaidő', 'osztás'],
      solution: `6 gyerek pontosan **3-szor annyi**, mint 2 gyerek (6 : 2 = 3).

Mivel 3-szor többen dolgoznak ugyanazon a munkán, **3-szor gyorsabban**, vagyis harmadannyi idő alatt végeznek:
120 : 3 = **40 perc**.

*Vigyázz: több ember kevesebb idő alatt végez! Ne szorozz 3-mal (360 perc), és ne 6-tal oszd el a 120-at (20 perc), hanem 3-mal!*`
    },
    6: {
      contentSub: '1.2.3',
      thinkingSub: '3.2',
      title: 'Fordított arány — munkások',
      difficulty: 6,
      scenario: '**6 munkás 10 nap** alatt végez el egy munkát. Azonos tempó mellett...',
      question: 'Hány **nap** alatt végezne **15 munkás**?',
      visual: {
        type: 'formula',
        formula: '6 · 10 = 15 · x',
        variables: [
          {
            name: 'x',
            desc: 'napok száma'
          }
        ]
      },
      options: ['2 nap', '4 nap', '5 nap', '6 nap'],
      answer: '4 nap',
      keywords: ['fordított arány'],
      solution: `Munkásnapok száma állandó: $6 \\cdot 10 = 60$.

$60 / 15 = \\mathbf{4}$ nap.`
    },
    8: {
      contentSub: '1.2.3',
      thinkingSub: '3.2',
      title: 'Útépítés — erősítés érkezik munka közben',
      difficulty: 6,
      scenario: 'Egy útszakasz aszfaltozását **8 azonos teljesítményű gép** **15 nap** alatt végezné el. A munkát 8 géppel kezdik el, de **6 nap** elteltével **2 gép** meghibásodik, így csak 6 gép folytatja. Újabb **2 nap** múlva érkezik **4 tartalékgép**, így onnantól 10 gép dolgozik egyszerre a befejezésig.',
      question: 'Összesen hány nap alatt készül el az útszakasz?',
      visual: {
        type: 'table',
        caption: 'A munkavégzés szakaszai (terv: 8 gép × 15 nap)',
        headers: ['Szakasz', 'Dolgozó gépek száma', 'Időtartam'],
        rows: [
          ['1. szakasz', '8 gép', '6 nap'],
          ['2. szakasz', '6 gép', '2 nap'],
          ['3. szakasz', '10 gép', '? nap']
        ]
      },
      options: ['12 nap', '14 nap', '15 nap', '16 nap'],
      answer: '14 nap',
      keywords: ['fordított arányosság', 'munkavégzés', 'több lépés'],
      solution: `Számoljunk **gépnapban** (1 gép 1 napi munkája):

**Teljes elvégzendő munka:** $8 \\cdot 15 = 120\\text{ gépnap}$.

- **1. szakasz (6 nap, 8 gép):** $6 \\cdot 8 = 48\\text{ gépnap}$.
- **2. szakasz (2 nap, 6 gép):** $2 \\cdot 6 = 12\\text{ gépnap}$.

Eddig elkészült: $48 + 12 = 60\\text{ gépnap}$, tehát még $120 - 60 = 60\\text{ gépnap}$ van hátra.

- **3. szakasz (10 gép):** $60 : 10 = 6\\text{ nap}$.

**Összes idő:** $6 + 2 + 6 = \\mathbf{14\\text{ nap}}$.

*A 12 nap akkor jön ki, ha az egész munkát 10 géppel osztjuk ($120 : 10$).*`
    }
  }
};
