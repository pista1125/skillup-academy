export default {
  id: 'S-K-38',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '3.1',
      title: 'Két pénzérme — ki nyer többször?',
      difficulty: 5,
      scenario: 'Peti és Sári egyszerre feldob **két pénzérmét** (egy 10 forintosat és egy 20 forintosat). Peti akkor nyer, ha **két egyforma** oldal jön ki. Sári akkor nyer, ha **legalább egy fej** jön ki.',
      question: 'Kinek nagyobb az esélye a nyerésre, és hányféle kimenetellel nyer?',
      options: [
        'Sárinak, mert 3 kimenetellel nyer, Peti csak 2-vel',
        'Petinek, mert 3 kimenetellel nyer, Sári csak 2-vel',
        'Egyforma az esélyük, mert mindketten 2 kimenetellel nyernek',
        'Sárinak, mert mind a 4 kimenetellel nyer'
      ],
      answer: 'Sárinak, mert 3 kimenetellel nyer, Peti csak 2-vel',
      keywords: ['valószínűség', 'pénzérme', 'kimenetel', 'esély'],
      solution: `Írjuk fel mind a **4** egyforma esélyű kimenetelt (10 Ft; 20 Ft):
1. (Fej; Fej)
2. (Fej; Írás)
3. (Írás; Fej)
4. (Írás; Írás)

- **Peti** (két egyforma): (Fej; Fej) és (Írás; Írás) → **2 kimenetel**.
- **Sári** (legalább egy fej): (Fej; Fej), (Fej; Írás) és (Írás; Fej) → **3 kimenetel**.

Tehát **Sárinak** nagyobb az esélye (3 kimenetel a 2 ellenében).

*Vigyázz: a (Fej; Írás) és az (Írás; Fej) két külön kimenetel, ezért nem 3, hanem 4 eset van összesen!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Legalább egy fej — 3 feldobás',
      difficulty: 6,
      scenario: 'Egy szabályos érmét **háromszor** feldobunk.',
      question: 'Mennyi a valószínűsége, hogy **legalább egyszer fejet** dobunk?',
      options: ['$\\tfrac{1}{8}$', '$\\tfrac{3}{8}$', '$\\tfrac{1}{2}$', '$\\tfrac{7}{8}$'],
      answer: '$\\tfrac{7}{8}$',
      keywords: ['komplementer', 'független'],
      solution: `**Komplementer:** nem lesz fej → 3-szor írás → $\\left(\\tfrac{1}{2}\\right)^3 = \\tfrac{1}{8}$.

$$P(\\text{legalább 1 fej}) = 1 - \\dfrac{1}{8} = \\dfrac{7}{8}$$

**A helyes válasz: $\\tfrac{7}{8}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Négy érmedobás — legalább két fej',
      difficulty: 6,
      scenario: 'Egy szabályos pénzérmét **négyszer** egymás után feldobunk, és feljegyezzük a dobások sorrendjét.',
      question: 'Mennyi a valószínűsége, hogy **legalább kétszer** fejet dobunk?',
      options: ['3/8', '5/16', '11/16', '15/16'],
      answer: '11/16',
      keywords: ['valószínűség', 'komplementer esemény', 'érmedobás'],
      solution: `Az összes egyformán valószínű dobássorozat száma $2^4 = 16$.

Számoljuk meg az ellentétes (kedvezőtlen) eseteket, amikor **kevesebb mint 2 fej** esik:
- **0 fej** (ÍÍÍÍ): $1$ eset.
- **1 fej** (FÍÍÍ, ÍFÍÍ, ÍÍFÍ, ÍÍÍF): $4$ eset.

Így a kedvező esetek száma $16 - 1 - 4 = 11$, a keresett valószínűség:
$$P(\\text{legalább 2 fej}) = \\mathbf{\\frac{11}{16}}.$$

*A $\\frac{15}{16}$ a „legalább 1 fej” esélye, a $\\frac{5}{16}$ a komplementer esemény, a $\\frac{3}{8} = \\frac{6}{16}$ pedig a „pontosan 2 fej” valószínűsége.*`
    }
  }
};
