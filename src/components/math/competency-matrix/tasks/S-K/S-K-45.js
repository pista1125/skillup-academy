export default {
  id: 'S-K-45',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.5',
      thinkingSub: '3.5',
      title: 'Tombolazsákok — melyikből húzzunk?',
      difficulty: 5,
      scenario: `A farsangi tombolán két zsák közül választhatsz, és csukott szemmel egy golyót húzol. Ha **arany** golyót húzol, nyersz.
- Az **1. zsákban** 10 golyó van, ebből **3 arany**.
- A **2. zsákban** 100 golyó van, ebből **25 arany**.`,
      question: 'Melyik zsákból nagyobb az esélyed nyerni, és miért?',
      options: [
        'Az 1. zsákból, mert ha 100 golyó lenne benne ilyen arányban, 30 lenne arany',
        'A 2. zsákból, mert abban 25 arany golyó van, az 1.-ben csak 3',
        'Egyforma az esély, mert mindkettőben több a nem arany golyó',
        'A 2. zsákból, mert abban 10-szer annyi golyó van összesen'
      ],
      answer: 'Az 1. zsákból, mert ha 100 golyó lenne benne ilyen arányban, 30 lenne arany',
      keywords: ['valószínűség', 'esély összehasonlítása', 'arány'],
      solution: `Tegyük összehasonlíthatóvá a két zsákot! Képzeljük el, hogy az **1. zsákból** 10 teljesen egyformát összeöntünk:
- összes golyó: 10 · 10 = **100 golyó**
- arany golyó: 10 · 3 = **30 arany**

A **2. zsákban** 100 golyóból csak **25 arany** van. Mivel 30 több, mint 25, az **1. zsákból** nagyobb az esély nyerni.

*Vigyázz: önmagában az, hogy 25 > 3, megtévesztő, mert a 2. zsákban sokkal több a nem nyerő golyó is!*`
    },
    6: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Kétfázisú sorsolás — jegy',
      difficulty: 7,
      scenario: 'Két doboz van. **A**-ban 2 piros és 3 kék; **B**-ben 4 piros és 1 kék. Először véletlenszerűen választunk dobozt (1/2 - 1/2), majd egy golyót húzunk.',
      question: 'Mi a valószínűsége, hogy **piros golyót** húzunk?',
      options: ['$\\tfrac{3}{5}$', '$\\tfrac{13}{25}$', '$\\tfrac{3}{10}$', '$\\tfrac{4}{10}$'],
      answer: '$\\tfrac{3}{5}$',
      keywords: ['valószínűség', 'teljes valószínűség'],
      solution: `**Teljes valószínűség:**

$$P(\\text{piros}) = \\dfrac{1}{2} \\cdot \\dfrac{2}{5} + \\dfrac{1}{2} \\cdot \\dfrac{4}{5} = \\dfrac{1}{5} + \\dfrac{2}{5} = \\dfrac{3}{5}$$

**A helyes válasz: $\\tfrac{3}{5}$.**`
    },
    8: {
      contentSub: '4.5',
      thinkingSub: '3.2',
      title: 'Szerencsekerék és két doboz',
      difficulty: 7,
      scenario: `Egy vetélkedőn a játékos először megpörget egy szerencsekereket, amely **1/3** eséllyel az **A dobozt**, **2/3** eséllyel a **B dobozt** jelöli ki. Ezután a kijelölt dobozból vakon húz egy érmét:
- az **A dobozban** 3 arany és 1 ezüst érme van,
- a **B dobozban** 1 arany és 3 ezüst érme van.`,
      question: 'Mennyi a valószínűsége, hogy a játékos **aranyérmét** húz?',
      visual: {
        type: 'treeDiagram',
        root: 'Start',
        levels: [
          {
            label: 'Doboz',
            branches: ['A (1/3)', 'B (2/3)']
          },
          {
            label: 'Érme',
            branches: ['Arany', 'Ezüst']
          }
        ]
      },
      options: ['1/4', '5/12', '1/2', '7/12'],
      answer: '5/12',
      keywords: ['fadiagram', 'teljes valószínűség', 'kétlépcsős kísérlet'],
      solution: `A fadiagram két kedvező ágának valószínűségét kell összeadnunk:

- **A dobozból arany:** $P(A \\text{ és arany}) = \\frac{1}{3} \\cdot \\frac{3}{4} = \\frac{3}{12}$.
- **B dobozból arany:** $P(B \\text{ és arany}) = \\frac{2}{3} \\cdot \\frac{1}{4} = \\frac{2}{12}$.

Összesen:
$$P(\\text{arany}) = \\frac{3}{12} + \\frac{2}{12} = \\mathbf{\\frac{5}{12}}.$$

*Az $\\frac{1}{2}$ tipikus csapda: akkor jön ki, ha a két dobozhoz egyenlő ($\\frac{1}{2}$–$\\frac{1}{2}$) esélyt rendelünk, vagy egyszerűen összeöntjük a két doboz érméit ($\\frac{4}{8}$).*`
    }
  }
};
