export default {
  id: 'S-K-35',
  contentArea: 'S',
  thinkingLevel: 'K',
  levels: {
    4: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Ki ette meg az utolsó linzert?',
      difficulty: 7,
      scenario: `Eltűnt az utolsó linzer a tányérról. Három testvér közül pontosan **egy** ette meg, és csak **egyikük mond igazat**, a másik kettő nem:
- **Dávid:** „Én nem ettem meg.”
- **Emma:** „Dávid ette meg.”
- **Fanni:** „Én nem ettem meg.”`,
      question: 'Ki ette meg a linzert?',
      options: ['Dávid', 'Emma', 'Fanni', 'Nem dönthető el'],
      answer: 'Fanni',
      keywords: ['logika', 'igazmondás', 'esetvizsgálat'],
      solution: `Próbáljuk ki mindhárom esetet, és számoljuk meg, hányan mondanak igazat!

- **Ha Dávid ette meg:** Dávid nem mond igazat, de Emma (igaz) és Fanni (igaz) is igazat mond → 2 igaz, ez nem jó.
- **Ha Emma ette meg:** Dávid (igaz) és Fanni (igaz) igazat mond, Emma nem → 2 igaz, ez sem jó.
- **Ha Fanni ette meg:** Dávid igazat mond, Emma nem, Fanni sem → pontosan **1 igaz**!

Tehát **Fanni** ette meg a linzert.

*Vigyázz: ha csak Emma mondatából indulsz ki, könnyű Dávidra tippelni, de akkor Fanni is igazat mondana!*`
    },
    6: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Ki a tettes? (logika)',
      difficulty: 7,
      scenario: `Három gyanúsított: Anna, Béla, Cili. Az alábbi kijelentések közül **pontosan egy** hazudik.

- **Anna:** „Nem én voltam."
- **Béla:** „Cili volt."
- **Cili:** „Béla hazudik."`,
      question: 'Ki a tettes?',
      options: ['Anna', 'Béla', 'Cili', 'Nem eldönthető'],
      answer: 'Cili',
      keywords: ['logika', 'igaz-hamis'],
      solution: `Ha **Béla** hazudik (ő mondja, hogy Cili volt), akkor Cili nem a tettes. De Cili azt mondja: „Béla hazudik" → ez igaz → konzisztens. Anna szerint „nem én voltam" → igaz → a tettes Anna vagy Cili. Ha nem Cili (Béla hazudik), akkor Anna — de Anna igazat mond. **Ellentmondás.**

Ha **Anna** hazudik: „nem én voltam" → hazugság → Anna a tettes. De akkor Béla is hazudik (Cili volt) → két hazug. **Rossz.**

Ha **Cili** hazudik: „Béla hazudik" → hamis → Béla igazat mond → **Cili a tettes**. Anna is igazat mond → konzisztens (Anna nem tettes). ✓

**A helyes válasz: Cili.**`
    },
    8: {
      contentSub: '4.9',
      thinkingSub: '3.5',
      title: 'Ki hagyta bekapcsolva a hőlégfúvót?',
      difficulty: 7,
      scenario: `A technikalaborban négy diák — **Ádám, Bori, Csaba és Dóra** — közül **pontosan egy** hagyta bekapcsolva a hőlégfúvót. A megkérdezéskor **pontosan egy diák mondott igazat**, a másik három hazudott:
- **Ádám:** „Bori hagyta bekapcsolva.”
- **Bori:** „Dóra hagyta bekapcsolva.”
- **Csaba:** „Én nem voltam.”
- **Dóra:** „Bori hazudik.”`,
      question: 'Ki hagyta bekapcsolva a hőlégfúvót?',
      options: ['Ádám', 'Bori', 'Csaba', 'Dóra'],
      answer: 'Csaba',
      keywords: ['logika', 'igazságérték', 'esetvizsgálat', 'ellentmondás'],
      solution: `Vizsgáljuk meg mind a négy lehetséges felelőst, és számoljuk meg, hány állítás igaz:

- Ha **Ádám**: Ádám (H), Bori (H), Csaba (I), Dóra (I) → $2$ igaz (nem jó).
- Ha **Bori**: Ádám (I), Bori (H), Csaba (I), Dóra (I) → $3$ igaz (nem jó).
- Ha **Csaba**: Ádám (H), Bori (H), Csaba (H), Dóra (I) → **pontosan $1$ igaz** ✓
- Ha **Dóra**: Ádám (H), Bori (I), Csaba (I), Dóra (H) → $2$ igaz (nem jó).

Gyorsabb úton is látható: Bori és Dóra állítása egymás ellentettje, ezért kettőjük közül **pontosan az egyik** igazat mond. Így a másik két diáknak (Ádámnak és Csabának) biztosan hazudnia kell — Csaba hazugságából pedig azonnal következik, hogy **Csaba** volt a felelős!`
    }
  }
};
