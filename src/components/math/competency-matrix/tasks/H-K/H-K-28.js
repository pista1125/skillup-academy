export default {
  id: 'H-K-28',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Lépcsőzés a táborban',
      difficulty: 4,
      scenario: 'Zsófi egy **5 napos** táborban minden reggel lépcsőzik. Az 1. napon **6 lépcsőfokot** fut meg, majd minden következő napon **3-mal többet**, mint az előző napon.',
      question: 'Hány lépcsőfokot fut meg Zsófi összesen az 5 nap alatt?',
      visual: {
        type: 'sequence',
        elements: ['6', '9', '12', '15', '18']
      },
      options: ['45 lépcsőfok', '54 lépcsőfok', '60 lépcsőfok', '66 lépcsőfok'],
      answer: '60 lépcsőfok',
      keywords: ['sorozat összege', 'összeadás', 'szabálykövetés'],
      solution: `Az öt nap lépcsőfokai: 6, 9, 12, 15 és 18.

Adjuk össze őket ügyesen, párban:
- 6 + 18 = 24
- 9 + 15 = 24
- és középen marad a 12.

Összesen: 24 + 24 + 12 = **60 lépcsőfok**.

*Vigyázz: a 18 csak az 5. napi adag, a feladat viszont mind az 5 nap összegét kérdezi!*`
    },
    6: {
      contentSub: '2.4.3',
      thinkingSub: '3.2',
      title: 'Lépcsőfokok összesen',
      difficulty: 6,
      scenario: 'Egy nap **10 lépcsőfokot** mászunk, és minden nap **3-mal többet**, mint az előző napon. **7 napig** folytatjuk.',
      question: 'Összesen hány **lépcsőfokot** mászunk?',
      visual: {
        type: 'sequence',
        elements: ['10', '13', '16', '19', '22', '25', '28']
      },
      options: ['126', '133', '140', '196'],
      answer: '133',
      keywords: ['sorozat', 'összeg'],
      solution: '$a_7 = 10 + 6 \\cdot 3 = 28$. $S = \\dfrac{(10+28) \\cdot 7}{2} = \\mathbf{133}$.'
    },
    8: {
      contentSub: '2.4.2',
      thinkingSub: '3.6',
      title: 'Kilátó lépcsőfokai — hányadik pihenő?',
      difficulty: 6,
      scenario: 'Egy hegyi kilátóhoz vezető lépcsősoron a pihenők közötti szakaszok egyre hosszabbak: az 1. szakasz **12 fok**, a 2. szakasz **16 fok**, a 3. szakasz **20 fok**, és minden további szakasz **4 fokkal hosszabb** az előzőnél. Máté a kiindulóponttól indulva eddig pontosan **252 lépcsőfokot** mászott meg, és éppen egy pihenőnél áll.',
      question: 'Hányadik pihenőnél áll Máté?',
      visual: {
        type: 'sequence',
        elements: ['12', '16', '20', '24', '…', '?']
      },
      options: ['7. pihenőnél', '8. pihenőnél', '9. pihenőnél', '10. pihenőnél'],
      answer: '9. pihenőnél',
      keywords: ['számtani sorozat', 'sorszám', 'összeg'],
      solution: `A $k$-adik szakasz hossza $a_k = 12 + (k - 1) \\cdot 4 = 4k + 8$.

Az első $n$ szakasz összes lépcsőfoka:
$$S_n = \\frac{(12 + 4n + 8) \\cdot n}{2} = (2n + 10) \\cdot n = 2n^2 + 10n.$$

Keressük azt az $n$-et, amelyre $2n^2 + 10n = 252$, azaz $n(n + 5) = 126$:
- $n = 8$: $8 \\cdot 13 = 104$ ($S_8 = 208$ fok — még kevés),
- $n = 9$: $9 \\cdot 14 = 126$ ($S_9 = 252$ fok — pontosan ennyi!).

Máté tehát a **9. pihenőnél** áll.

*Az 8. pihenőnél még csak 208 fokot tett meg; a 10. pihenőig már $252 + 48 = 300$ fok lenne.*`
    }
  }
};
