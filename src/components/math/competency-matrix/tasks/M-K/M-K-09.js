export default {
  id: 'M-K-09',
  contentArea: 'M',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '1.3.4',
      thinkingSub: '3.2',
      title: 'Vonatút átszállással',
      difficulty: 5,
      scenario: 'Hanna a nagymamájához utazik vonattal. Az első vonat **9:25-kor** indul, és **45 percig** megy. Átszálláskor **20 percet** vár, majd a második vonat **50 perc** alatt ér célba.',
      question: 'Hány órakor érkezik meg Hanna a nagymamájához?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '09:25',
            label: '1. vonat indul (45 perc út)',
            color: '#2563eb'
          },
          {
            t: 'átszállás',
            label: 'Várakozás a csatlakozásra (20 perc)',
            color: '#f59e0b'
          },
          {
            t: '?',
            label: '2. vonat megérkezik (50 perc út)',
            color: '#16a34a',
            highlight: true
          }
        ]
      },
      options: ['11:00', '11:10', '11:20', '11:30'],
      answer: '11:20',
      keywords: ['időszámítás', 'menetrend', 'átszállás'],
      solution: `Haladjunk lépésről lépésre!
- 1. vonat érkezése: 9:25 + 45 perc = **10:10**.
- Várakozás után (2. vonat indulása): 10:10 + 20 perc = **10:30**.
- Megérkezés a nagymamához: 10:30 + 50 perc = **11:20**.

*Vigyázz: ha kihagyod a 20 perc várakozást, 11:00 jön ki!*`
    },
    6: {
      contentSub: '1.3.4',
      thinkingSub: '3.2',
      title: 'Vonat, átszállással',
      difficulty: 6,
      scenario: 'Emese **8:15**-kor indul egy vonattal, ami **2 óra 40 percig** halad. Az átszállóállomáson **35 percet** vár, majd egy másik vonaton **1 óra 50 percet** utazik tovább a célállomásig.',
      question: 'Hánykor érkezik meg a célállomásra?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '08:15',
            label: 'Indulás',
            color: '#2563eb'
          },
          {
            t: '10:55',
            label: 'Érkezés átszálláshoz',
            color: '#16a34a'
          },
          {
            t: '11:30',
            label: 'Második vonat indul',
            color: '#f59e0b'
          },
          {
            t: '13:20',
            label: 'Megérkezés',
            color: '#ef4444',
            highlight: true
          }
        ]
      },
      answer: '13:20',
      keywords: ['idő', 'műveletsor', 'időtartam'],
      solution: `**Lépésenkénti idő:**

1. $8{:}15 + 2\\ \\text{óra}\\ 40\\ \\text{perc} = 10{:}55$ (átszálló).
2. $10{:}55 + 35\\ \\text{perc} = 11{:}30$ (második vonat indul).
3. $11{:}30 + 1\\ \\text{óra}\\ 50\\ \\text{perc} = 13{:}20$ (cél).

**A helyes válasz: 13:20.**`
    },
    8: {
      contentSub: '1.3.4',
      thinkingSub: '3.2',
      title: 'Késő vonat és csatlakozás',
      difficulty: 5,
      scenario: 'Nóra Szegedről Győrbe utazik budapesti átszállással. A szegedi vonat **07:45-kor** indul, menetideje **2 óra 28 perc**, de útközben **14 percet késik**. A Nyugati pályaudvarról a Déli pályaudvarra gyaloglással és metróval együtt **22 perc** alatt jut el. A Déliből Győrbe minden óra **10-kor és 40-kor** indul vonat, amelynek menetideje **1 óra 25 perc**.',
      question: 'Mikor érkezik meg Nóra legkorábban Győrbe?',
      visual: {
        type: 'timeline',
        events: [
          {
            t: '07:45',
            label: 'Indulás Szegedről (menetidő 2 ó 28 p + 14 p késés)',
            color: '#2563eb'
          },
          {
            t: 'Átszállás',
            label: 'Nyugati pu. → Déli pu. (22 perc)',
            color: '#f59e0b'
          },
          {
            t: ':10 / :40',
            label: 'Győri vonatok indulása (menetidő 1 ó 25 p)',
            color: '#16a34a',
            highlight: true
          }
        ]
      },
      options: ['12:05', '12:14', '12:35', '12:55'],
      answer: '12:35',
      keywords: ['menetrend', 'számolás idővel', 'várakozási idő'],
      solution: `1. **Érkezés a Nyugati pályaudvarra:**
   $07:45 + 2 \\text{ ó } 28 \\text{ p} = 10:13$, a $14$ perc késéssel: $10:27$.
2. **Érkezés a Déli pályaudvarra:**
   $10:27 + 22 \\text{ p} = 10:49$.
3. **Következő győri vonat:** a $10:40$-est épp lekéste, így a **$11:10$-es** vonattal tud továbbmenni.
4. **Érkezés Győrbe:**
   $11:10 + 1 \\text{ ó } 25 \\text{ p} = \\mathbf{12:35}$.

*A 12:05 akkor jönne ki, ha elfelejtenénk a 14 perc késést (akkor elérné a 10:40-est); a 12:14 pedig ha a 10:49-hez azonnal hozzáadnánk az 1 óra 25 percet, várakozás nélkül.*`
    }
  }
};
