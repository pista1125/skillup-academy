export default {
  id: 'H-K-13',
  contentArea: 'H',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Matricaalbumok',
      difficulty: 6,
      scenario: 'Lilinek **3-szor annyi** matricája van, mint Gergőnek. Ha Lili adna Gergőnek **10 matricát**, akkor pontosan **ugyanannyi** matricájuk lenne.',
      question: 'Hány matricája van most **Gergőnek**?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Most',
            formula: 'Lili = 3 · Gergő'
          },
          {
            label: 'Átadás után',
            formula: 'Lili − 10 = Gergő + 10'
          }
        ]
      },
      options: ['5 matrica', '10 matrica', '15 matrica', '20 matrica'],
      answer: '10 matrica',
      keywords: ['többszörös', 'átadás', 'nyitott mondat'],
      solution: `Ha Lili ad 10 matricát Gergőnek, és így egyenlő lesz a matricáik száma, akkor most Lilinek **2 · 10 = 20 matricával** van többje (mert az egyiknél 10-zel csökken, a másiknál 10-zel nő).

Rajzoljuk fel részekkel:
- Gergő: 1 rész
- Lili: 3 rész

A különbség 3 − 1 = **2 rész**, és ez éppen **20 matrica**.
Tehát 1 rész = 20 : 2 = **10 matrica**.

Gergőnek most **10 matricája** van (Lilinek 30).
Ellenőrzés: 30 − 10 = 20 és 10 + 10 = 20.

*Vigyázz: ha valaki 10-et ad át a másiknak, a különbségük nem 10, hanem 20 volt!*`
    },
    6: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Testvérek kora',
      difficulty: 7,
      scenario: 'Anna most **3×** idősebb, mint öccse. **5 év múlva** csak 2× annyi idős lesz.',
      question: 'Hány évesek most?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Most',
            formula: 'A = 3P',
            result: ''
          },
          {
            label: '5 év múlva',
            formula: 'A + 5 = 2(P + 5)',
            result: ''
          }
        ]
      },
      options: ['P=5, A=15', 'P=6, A=16', 'P=7, A=17', 'P=4, A=14'],
      answer: 'P=5, A=15',
      keywords: ['egyenlet'],
      solution: '$3x + 5 = 2(x + 5)$ → $x = 5$. **Anna: 15, öcs: 5**.'
    },
    8: {
      contentSub: '2.3.2',
      thinkingSub: '3.2',
      title: 'Három barát közös ajándéka',
      difficulty: 5,
      scenario: 'Ákos, Bori és Csaba együtt vesznek egy **26 000 Ft**-os társasjátékot. Bori **1,5-szer** annyit ad bele, mint Ákos. Csaba **2 000 Ft-tal kevesebbet** ad, mint Bori.',
      question: 'Mennyit fizetett Csaba?',
      visual: {
        type: 'comparison',
        items: [
          {
            label: 'Ákos',
            formula: 'x Ft'
          },
          {
            label: 'Bori',
            formula: '1,5 · x Ft'
          },
          {
            label: 'Csaba',
            formula: '1,5 · x − 2 000 Ft'
          }
        ]
      },
      options: ['7 000 Ft', '8 500 Ft', '9 500 Ft', '10 500 Ft'],
      answer: '8 500 Ft',
      keywords: ['elsőfokú egyenlet', 'szöveges feladat', 'több ismeretlen'],
      solution: `Legyen Ákos része $x$ Ft. Ekkor Bori $1{,}5x$ Ft-ot, Csaba pedig $1{,}5x - 2000$ Ft-ot fizet.

**Egyenlet a teljes összegre:**
$$x + 1{,}5x + (1{,}5x - 2000) = 26\\,000$$
$$4x - 2000 = 26\\,000$$
$$4x = 28\\,000 \\Rightarrow x = 7\\,000\\text{ Ft}.$$

Bori összege: $1{,}5 \\cdot 7000 = 10\\,500\\text{ Ft}$.
**Csaba összege:** $10\\,500 - 2000 = \\mathbf{8\\,500\\text{ Ft}}$.

*A 7 000 Ft Ákos, a 10 500 Ft Bori része; a 9 500 Ft előjelhiba ($+2000$ helyett $-2000$ átrendezésnél).*`
    }
  }
};
