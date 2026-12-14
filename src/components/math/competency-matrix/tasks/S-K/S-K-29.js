export default {
  id: 'S-K-29',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Üveggolyók — egyenlő esély',
      difficulty: 6,
      scenario: 'Egy átlátszatlan zacskóban **6 piros**, **5 kék** és **7 zöld** üveggolyó van. Anna először kivesz **2 zöld** golyót, majd annyi **piros** golyót tesz még bele, hogy csukott szemmel húzva a piros és a nem piros golyó esélye pontosan egyforma legyen.',
      question: 'Hány piros golyót kell a zacskóba tennie Annának?',
      options: ['2 piros golyót', '4 piros golyót', '6 piros golyót', '10 piros golyót'],
      answer: '4 piros golyót',
      keywords: ['valószínűség', 'egyenlő esély', 'zacskó'],
      solution: `Számoljuk ki, hány **nem piros** golyó marad a zacskóban, miután Anna kivesz 2 zöldet:
- zöld marad: 7 − 2 = 5 golyó
- kék marad: 5 golyó
- nem piros összesen: 5 + 5 = **10 golyó**

Akkor egyforma a piros és a nem piros esélye, ha pirosból is **10** van a zacskóban.
Mivel most 6 piros van, még be kell tennie: 10 − 6 = **4 piros golyót**.

*Vigyázz: ha elfelejted kivonni a 2 kivett zöld golyót, tévesen 6-ot kapsz!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Fekete-fehér golyó — feltétel',
      difficulty: 7,
      scenario: 'Egy dobozban **3 fehér** és **5 fekete** golyó van. **Két golyót húzunk visszatevés nélkül.**',
      question: 'Mi a valószínűsége, hogy az **elsőre fehér, másodikra fekete**?',
      options: ['$\\tfrac{15}{56}$', '$\\tfrac{15}{64}$', '$\\tfrac{3}{8}$', '$\\tfrac{1}{7}$'],
      answer: '$\\tfrac{15}{56}$',
      keywords: ['feltételes valószínűség', 'visszatevés nélkül'],
      solution: `**1. húzás fehér:** $P_1 = \\dfrac{3}{8}$.

**2. húzás fekete (feltéve hogy fehér kijött):** maradt 2 fehér + 5 fekete = 7.

$$P_2 = \\dfrac{5}{7}$$

**ÉS (szorzás):**

$$P = \\dfrac{3}{8} \\cdot \\dfrac{5}{7} = \\dfrac{15}{56}$$

**A helyes válasz: $\\tfrac{15}{56}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Két golyó visszatevés nélkül',
      difficulty: 6,
      scenario: 'Egy átlátszatlan zsákban **4 piros** és **6 kék** golyó van. Egymás után kihúzunk két golyót **visszatevés nélkül**.',
      question: 'Mennyi a valószínűsége, hogy a két kihúzott golyó **azonos színű**?',
      options: ['2/15', '7/15', '8/15', '13/25'],
      answer: '7/15',
      keywords: ['valószínűség', 'visszatevés nélkül', 'összetett esemény'],
      solution: `Két egymást kizáró kedvező eset van: **mindkettő piros** vagy **mindkettő kék**.

- Mindkettő piros: $P(\\text{PP}) = \\frac{4}{10} \\cdot \\frac{3}{9} = \\frac{12}{90}$.
- Mindkettő kék: $P(\\text{KK}) = \\frac{6}{10} \\cdot \\frac{5}{9} = \\frac{30}{90}$.

Összesítve:
$$P(\\text{azonos}) = \\frac{12 + 30}{90} = \\frac{42}{90} = \\mathbf{\\frac{7}{15}}.$$

*A $\\frac{13}{25}$ visszatevéses húzással jönne ki ($\\frac{16+36}{100}$), a $\\frac{8}{15}$ pedig annak a valószínűsége, hogy különböző színűeket húzunk.*`
    }
  }
};
