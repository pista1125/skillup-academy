export default {
  id: 'S-K-18',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Kerékpárzár kódja',
      difficulty: 6,
      scenario: 'Nóri kerékpárzárjának kódja **egy betűből** (A, B, C vagy D) és **egy számjegyből** (1, 2, 3, 4 vagy 5) áll. Nóri a **B betűt nem** szereti, a számjegyek közül pedig **csak páratlant** szeretne választani.',
      question: 'Hány különböző kódot választhat Nóri?',
      options: ['6-féle', '9-féle', '12-féle', '20-féle'],
      answer: '9-féle',
      keywords: ['kombinatorika', 'kód', 'feltétel'],
      solution: `Nézzük meg külön, hány jó betű és hány jó számjegy van!

- Betűk (A, B, C, D közül a B kiesik): **3-féle** (A, C, D).
- Páratlan számjegyek (1, 2, 3, 4, 5 közül): **3-féle** (1, 3, 5).

Minden jó betűhöz bármelyik jó számjegy választható:
3 · 3 = **9-féle** kód.

*Vigyázz: a jó betűk és jó számjegyek számát össze kell szorozni (3 · 3 = 9), nem összeadni (3 + 3 = 6)!*`
    },
    6: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Rendszám kombinációk',
      difficulty: 6,
      scenario: 'Egy rendszám **3 különböző betűből** (26 betűs ábécéből) és **3 különböző számjegyből** (0–9) áll.',
      question: 'Nagyságrendileg mennyi ilyen rendszám lehetséges?',
      options: [
        '$26 \\cdot 10$',
        '$26^3 \\cdot 10^3$',
        '$26 \\cdot 25 \\cdot 24 \\cdot 10 \\cdot 9 \\cdot 8$',
        '$26! \\cdot 10!$'
      ],
      answer: '$26 \\cdot 25 \\cdot 24 \\cdot 10 \\cdot 9 \\cdot 8$',
      keywords: ['variáció', 'szorzási elv'],
      solution: `Betűk: 26 · 25 · 24 (különbözők). Számjegyek: 10 · 9 · 8.

$$N = 26 \\cdot 25 \\cdot 24 \\cdot 10 \\cdot 9 \\cdot 8 = 11\\,232\\,000$$

**A helyes válasz: $26 \\cdot 25 \\cdot 24 \\cdot 10 \\cdot 9 \\cdot 8$.**`
    },
    8: {
      contentSub: '4.6',
      thinkingSub: '3.2',
      title: 'Számzáras kerékpárzár kódja',
      difficulty: 6,
      scenario: `Egy négyjegyű kerékpárzárhoz a **0–9** számjegyekből választunk kódot az alábbi szabályokkal:
- az **első** számjegy nem lehet 0;
- a **második és a harmadik** számjegy megegyezik egymással (bármelyik számjegy 0-tól 9-ig);
- az **utolsó** számjegy páros, de **nem egyezhet meg** a középső számjeggyel.`,
      question: 'Hány különböző kód felel meg ezeknek a feltételeknek?',
      options: ['360', '405', '450', '500'],
      answer: '405',
      keywords: ['kombinatorika', 'feltételes összeszámlálás', 'komplementer leszámolás'],
      solution: `**1. módszer (komplementer leszámolás):**
- A tiltás nélkül: 1. jegyre $9$ lehetőség ($1\\text{–}9$), a két azonos középső jegyre $10$ lehetőség ($00, 11, \\dots, 99$), az utolsó páros jegyre $5$ lehetőség ($0, 2, 4, 6, 8$):
  $$9 \\cdot 10 \\cdot 5 = 450\\text{ kód}$$
- A tiltott esetek (amikor a középső és az utolsó jegy egyezik, tehát mindhárom ugyanaz a páros jegy): $9 \\cdot 5 = 45$ kód.
- Megengedett kódok: $450 - 45 = \\mathbf{405}$.

**2. módszer (esetszétválasztás):**
- Ha a középső jegy páratlan ($5$ féle): az utolsó bármelyik páros lehet ($5$ féle) → $9 \\cdot 5 \\cdot 5 = 225$.
- Ha a középső jegy páros ($5$ féle): az utolsó csak a másik $4$ páros egyik lehet → $9 \\cdot 5 \\cdot 4 = 180$.
- Összesen: $225 + 180 = \\mathbf{405}$.

*A 360 ($9 \\cdot 10 \\cdot 4$) hibásan azt feltételezi, hogy a középső jegy mindig páros.*`
    }
  }
};
