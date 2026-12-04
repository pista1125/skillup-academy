import type { LessonBlock } from '../../../types';
import { BaseConversionLadder, BasePlaceTable, BinaryDotCards } from './figures';

/**
 * 3.10 Számrendszerek – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const szamrendszerekTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A mindennapokban a **tízes számrendszert** használjuk — valószínűleg azért, mert tíz ujjunk van. A számítógépek viszont két állapottal (áram folyik / nem folyik, 1 / 0) dolgoznak, ezért a **kettes számrendszert** használják, a programozók pedig gyakran a **tizenhatost** vagy a **nyolcast**. A 8. osztályos felvételin a számrendszerek kiválóan mérik, hogy **valóban érted-e a helyiérték lényegét**. Ebben a leckében megtanulod a $b$ alapú helyiértékes írásmódot, az átváltást oda-vissza, a speciális alapok tulajdonságait, és az egyszerű számrendszeres egyenleteket is.`,
  },

  // ── 1. A helyiértékes írásmód és az alap fogalma ───────────
  { type: 'section', title: 'A helyiértékes írásmód és az alap fogalma' },
  {
    type: 'definition',
    term: 'b alapú számrendszer',
    body: `Egy **$b$ alapú számrendszerben** ($b \\ge 2$ egész szám) pontosan **$b$ darab különböző számjegyet** használunk:
$$
0,\\ 1,\\ 2,\\ \\dots,\\ b-1
$$
Jobbról balra haladva minden helyi érték az előző **$b$-szerese**, vagyis a helyi értékek az alap hatványai:
$$
\\dots,\\quad b^4,\\quad b^3,\\quad b^2,\\quad b^1,\\quad b^0 = 1
$$
Hogy biztosan tudjuk, melyik számrendszerről van szó, a szám jobb alsó sarkába **alsó indexként** írjuk az alapot: például $1011_2$ (kettes), $234_5$ (ötös), $35_{10}$ (tízes).`,
  },
  {
    type: 'figure',
    figure: (
      <BasePlaceTable
        baseLabel="Ötös számrendszer (b = 5)"
        powers={['5³', '5²', '5¹', '5⁰']}
        headers={['125', '25', '5', '1']}
        digits={['1', '2', '3', '4']}
        values={['125', '50', '15', '4']}
        highlight={1}
        footer="1234₅ = 125 + 50 + 15 + 4 = 194₁₀"
      />
    ),
    caption: 'Az ötös számrendszerben minden helyi érték az előző 5-szöröse (1, 5, 25, 125). A 2-es jegy helyi értéke 25, valódi értéke 50.',
  },
  {
    type: 'rule',
    title: 'Érvényes számjegyek szabálya',
    body: `A $b$ alapú számrendszerben **soha nem fordulhat elő $b$ vagy annál nagyobb számjegy**!
- **Kettes ($b = 2$):** csak **0 és 1** használható.
- **Hármas ($b = 3$):** csak **0, 1, 2**.
- **Ötös ($b = 5$):** csak **0, 1, 2, 3, 4**.
- **Nyolcas ($b = 8$):** csak **0, 1, 2, 3, 4, 5, 6, 7**.

Ha elérjük a $b$ darabszámot egy helyi értéken, az **1 egységet ér a balra lévő következő helyi értéken**, és az aktuális helyre 0 kerül (pont úgy, mint a tízes számrendszerben a 10-nél!).`,
  },
  {
    type: 'mistake',
    title: 'Tiltott számjegy vagy rossz kiolvasás',
    wrong: `„A $253_5$ az ötös számrendszer egy érvényes száma, és az $101_2$ kiolvasva száznégy… azaz százegy.”`,
    why: `Két hiba egyszerre: az ötös számrendszerben a legnagyobb megengedett számjegy a **4** (az 5 már a következő helyi értékre lép át, tehát $253_5$ értelmetlen!). A kettes számrendszerben pedig az $101_2$-ben nincs százas helyi érték, csak **négyes**, **kettes** és **egyes**!`,
    right: `Ötös számrendszerben csak a $0, 1, 2, 3, 4$ jegyek szerepelhetnek. Az $101_2$-t úgy olvassuk ki: „egy-nulla-egy a kettes számrendszerben”, értéke pedig $1 \\cdot 4 + 0 \\cdot 2 + 1 \\cdot 1 = 5_{10}$.`,
  },

  // ── 2. Átváltás más számrendszerből tízesbe ────────────────
  { type: 'section', title: 'Átváltás más számrendszerből tízesbe' },
  {
    type: 'rule',
    title: 'Helyiértékes felbontás módszere',
    body: `Ha egy $b$ alapú számot át akarunk váltani tízes számrendszerbe, **szorozzuk meg minden jegyét a saját helyi értékével** (az alap megfelelő hatványával), majd adjuk össze a valódi értékeket!

Jobbról balra haladva az egyes helyek szorzói $b^0 = 1$, $b^1 = b$, $b^2$, $b^3$, …:
$$
\\overline{a_3 a_2 a_1 a_0}_b = a_3 \\cdot b^3 + a_2 \\cdot b^2 + a_1 \\cdot b^1 + a_0 \\cdot 1
$$
*Példák:*
- $1011_2 = 1 \\cdot 2^3 + 0 \\cdot 2^2 + 1 \\cdot 2^1 + 1 \\cdot 1 = 8 + 0 + 2 + 1 = 11_{10}$
- $2102_3 = 2 \\cdot 27 + 1 \\cdot 9 + 0 \\cdot 3 + 2 \\cdot 1 = 54 + 9 + 0 + 2 = 65_{10}$
- $234_5 = 2 \\cdot 25 + 3 \\cdot 5 + 4 \\cdot 1 = 50 + 15 + 4 = 69_{10}$`,
  },
  {
    type: 'figure',
    figure: (
      <BinaryDotCards
        values={[16, 8, 4, 2, 1]}
        bits={[1, 0, 1, 1, 0]}
        footer="10110₂ = 16 + 4 + 2 = 22₁₀"
      />
    ),
    caption: 'A kettes számrendszerben minden helyi érték olyan, mint egy kapcsoló: amelyik alatt 1-es áll, azt a helyi értéket bekapcsoljuk és összeadjuk.',
  },
  {
    type: 'text',
    body: `**Tipp a gyors kettes-átváltáshoz:** tanuld meg kívülről a 2 első néhány hatványát jobbról balra:
**1, 2, 4, 8, 16, 32, 64, 128, 256**.
Ezután elég a számjegyek fölé írni ezeket a számokat, és egyszerűen összeadni azokat, amelyek alatt **1-es** áll!`,
  },

  // ── 3. Átváltás tízesből más számrendszerbe ────────────────
  { type: 'section', title: 'Átváltás tízesből más számrendszerbe' },
  {
    type: 'rule',
    title: '1. módszer: Maradékos osztások sorozata (minden alapra működik!)',
    body: `Ha egy tízes számrendszerbeli számot át akarunk írni **$b$ alapú** számrendszerbe:
1. Oszd el a számot maradékosan **$b$-vel**, és írd fel a **maradékot**!
2. Az így kapott **hányadost** oszd el újra $b$-vel, és jegyezd fel a maradékot.
3. Folytasd ezt addig, amíg a hányados **0** nem lesz!
4. A kapott maradékokat **lentről felfelé** (az utolsótól az első felé) olvasd össze — ez adja a számot $b$ alapban.`,
  },
  {
    type: 'figure',
    figure: (
      <BaseConversionLadder
        base={2}
        rows={[
          { dividend: '45', remainder: '1' },
          { dividend: '22', remainder: '0' },
          { dividend: '11', remainder: '1' },
          { dividend: '5', remainder: '1' },
          { dividend: '2', remainder: '0' },
          { dividend: '1', remainder: '1' },
          { dividend: '0', remainder: '' },
        ]}
        resultLabel="45₁₀ = 101101₂ (lentről felfelé olvasva)"
      />
    ),
    caption: 'A 45 átírása kettes számrendszerbe maradékos osztásokkal: az eredményt mindig a nyíl irányában, lentről felfelé olvassuk le!',
  },
  {
    type: 'text',
    body: `**2. módszer (villámgyors út kettes számrendszerhez):** a **legnagyobb 2-hatvány levonása**!
Írjuk át a **45**-öt fejben kettesbe:
- Melyik a legnagyobb 2-hatvány, ami még belefér a 45-be? A **32**. Marad $45 - 32 = 13$.
- A 13-ba a 16 már nem fér bele (**0** a 16-os helyre!), a **8** viszont igen. Marad $13 - 8 = 5$.
- Az 5-be belefér a **4**. Marad $5 - 4 = 1$.
- A 2 nem fér bele (**0** a kettes helyre!), az **1** belefér. Marad 0.

Tehát $45 = 32 + 8 + 4 + 1 = 1 \\cdot 32 + 0 \\cdot 16 + 1 \\cdot 8 + 1 \\cdot 4 + 0 \\cdot 2 + 1 \\cdot 1 = \\mathbf{101101_2}$!`,
  },
  {
    type: 'figure',
    figure: (
      <BaseConversionLadder
        base={5}
        rows={[
          { dividend: '73', remainder: '3' },
          { dividend: '14', remainder: '4' },
          { dividend: '2', remainder: '2' },
          { dividend: '0', remainder: '' },
        ]}
        resultLabel="73₁₀ = 243₅ (ellenőrzés: 2·25 + 4·5 + 3 = 73)"
      />
    ),
    caption: 'A 73 átírása ötös számrendszerbe: mindössze három osztás, és már látszik is a 243₅.',
  },
  {
    type: 'mistake',
    title: 'A maradékok fordított (fentről lefelé) leolvasása',
    wrong: `„73 : 5 maradék 3; 14 : 5 maradék 4; 2 : 5 maradék 2 — tehát $73_{10} = 342_5$.”`,
    why: `Az első osztás maradéka mindig a legkisebb helyi értéket (az **egyeseket**) adja, az utolsó osztás maradéka pedig a **legnagyobb** helyi értéket. Ha fentről lefelé olvasod, megfordítod a számjegyeket!`,
    right: `Mindig **lentről felfelé** olvassuk le a maradékokat: $73_{10} = 243_5$. (Gyors ellenőrzés: $2 \\cdot 25 + 4 \\cdot 5 + 3 = 73$.)`,
  },

  // ── 4. Kettes, hármas, ötös, nyolcas és tizenhatos számrendszer ──
  { type: 'section', title: 'Kettes, hármas, ötös, nyolcas és tizenhatos számrendszer' },
  {
    type: 'text',
    body: `Ha az alap **10-nél nagyobb** (például a **tizenhatos** számrendszer), akkor a 9 után további számjegyekre van szükségünk. Megállapodás szerint az ábécé nagybetűit használjuk: **A = 10, B = 11, C = 12, D = 13, E = 14, F = 15**.

| Számrendszer | Alap | Használt számjegyek | Első négy helyi érték | Példa átváltás |
|---|---|---|---|---|
| Kettes (bináris) | 2 | 0, 1 | 1, 2, 4, 8 | $1101_2 = 13_{10}$ |
| Hármas | 3 | 0, 1, 2 | 1, 3, 9, 27 | $211_3 = 22_{10}$ |
| Ötös | 5 | 0, 1, 2, 3, 4 | 1, 5, 25, 125 | $142_5 = 47_{10}$ |
| Nyolcas (oktális) | 8 | 0–7 | 1, 8, 64, 512 | $125_8 = 85_{10}$ |
| Tizenhatos (hexadecimális) | 16 | 0–9, A–F | 1, 16, 256, 4096 | $2\\text{B}_{16} = 43_{10}$ |`,
  },
  {
    type: 'figure',
    figure: (
      <BasePlaceTable
        baseLabel="Tizenhatos számrendszer (b = 16)"
        powers={['16²', '16¹', '16⁰']}
        headers={['256', '16', '1']}
        digits={['1', 'A', 'F']}
        values={['256', '160', '15']}
        highlight={1}
        footer="1AF₁₆ = 256 + 10·16 + 15 = 431₁₀"
      />
    ),
    caption: 'A tizenhatos számrendszerben az A értéke 10, az F értéke 15, így 1AF₁₆ = 256 + 160 + 15 = 431.',
  },
  {
    type: 'rule',
    title: 'Számjegyek száma, legkisebb/legnagyobb szám és párosság',
    body: `1. **Legkisebb $k$-jegyű szám** a $b$ alapú számrendszerben ($k \\ge 2$): az első jegy 1, a többi $k - 1$ jegy 0, vagyis:
   $$
   \\left(1\\underbrace{00\\dots0}_{k-1\\text{ db}}\\right)_b = b^{k-1}
   $$
   *(Pl. legkisebb négyjegyű kettesben: $1000_2 = 2^3 = 8$; ötösben: $1000_5 = 5^3 = 125$.)*
2. **Legnagyobb $k$-jegyű szám** a $b$ alapú számrendszerben: minden jegye a legnagyobb megengedett jegy, azaz $b - 1$. Értéke eggyel kisebb a következő hatványnál:
   $$
   \\left(\\underbrace{(b-1)(b-1)\\dots(b-1)}_{k\\text{ db}}\\right)_b = b^k - 1
   $$
   *(Pl. legnagyobb négyjegyű kettesben: $1111_2 = 2^4 - 1 = 15$; ötösben: $4444_5 = 5^4 - 1 = 624$.)*
3. **Párosság kettes számrendszerben:** mivel a $2, 4, 8, 16, \\dots$ helyi értékek mind párosak, egy kettes számrendszerbeli szám pontosan akkor **páros**, ha **0-ra végződik**, és pontosan akkor **páratlan**, ha **1-re végződik**!`,
  },
  {
    type: 'mistake',
    title: '„Ha 2-re végződik, biztosan páros!”',
    wrong: `„A $12_3$ páros szám, mert az utolsó jegye 2.”`,
    why: `Ez csak **páros alapú** számrendszerekben (pl. 2, 8, 10, 16) igaz! Páratlan alapnál (pl. $b = 3$ vagy $b = 5$) a magasabb helyi értékek ($3, 9, 27$ vagy $5, 25$) **páratlanok**, ezért beleszólnak a párosságba: $12_3 = 1 \\cdot 3 + 2 = 5$, ami **páratlan**!`,
    right: `Páratlan alapú ($b = 3, 5, 7, \\dots$) számrendszerben egy szám pontosan akkor páros, ha a **számjegyeinek összege páros** (pl. $12_3$: $1+2=3$ páratlan; $11_3$: $1+1=2$ páros, hiszen $11_3 = 4$).`,
  },

  // ── 5. Műveletek és összefüggések számrendszerekben ─────────
  { type: 'section', title: 'Műveletek és összefüggések számrendszerekben' },
  {
    type: 'rule',
    title: 'Összeadás és kivonás b alapban',
    body: `Írásbeli összeadáskor és kivonáskor pontosan ugyanúgy számolunk, mint tízes számrendszerben — csak **10 helyett $b$-nél van átvitel (maradék)**, és kölcsönzéskor is **$b$-t adunk hozzá**!
- **Összeadás ($b = 2$):** $1 + 1 = 2 = 10_2$ (leírjuk a 0-t, marad az 1); $1 + 1 + 1 = 3 = 11_2$ (leírjuk az 1-et, marad az 1).
  *Példa:* $1011_2 + 110_2$: jobbról indulva $1+0=1$, $1+1=10_2$ (0, marad 1), $0+1+1=10_2$ (0, marad 1), $1+1=10_2$ → **$10001_2$** ($11 + 6 = 17$).
- **Összeadás ($b = 5$):** $34_5 + 23_5$: egyeseknél $4 + 3 = 7 = 1 \\cdot 5 + 2$ (leírjuk a 2-t, marad az 1); ötösöknél $3 + 2 + 1 = 6 = 1 \\cdot 5 + 1$ → **$112_5$** ($19 + 13 = 32 = 25 + 5 + 2$).
- **Kivonás ($b = 5$):** $42_5 - 14_5$: a 2-ből nem tudunk 4-et kivonni, ezért kölcsönzünk 1 ötöst: $(2 + 5) - 4 = 3$; az ötösöknél $3 - 1 = 2$ → **$23_5$** ($22 - 9 = 13$).`,
  },
  {
    type: 'text',
    body: `**Ismeretlen alap keresése (tipikus felvételi feladat):** ha egy egyenlőségben nem ismerjük a $b$ alapot — például $14_b + 23_b = 41_b$ vagy $\\overline{25}_b = 19_{10}$ —, írjunk fel mindent **tízes számrendszerbeli (algebrai) alakban**:
$$
\\overline{25}_b = 19 \\implies 2b + 5 = 19 \\implies 2b = 14 \\implies b = 7
$$
Mindig ellenőrizd a végén, hogy a feladatban szereplő **összes számjegy kisebb-e $b$-nél**! (Itt a 2 és az 5 is kisebb 7-nél, tehát $b = 7$ érvényes.)`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Számjegyek $b$ alapban:** csak a $0, 1, \\dots, b - 1$ jegyek engedélyezettek; a helyi értékek jobbról balra $1, b, b^2, b^3, \\dots$.`,
      `**$b$-esből 10-esbe:** szorozd meg minden jegyet a helyi értékével, és add össze őket ($234_5 = 2 \\cdot 25 + 3 \\cdot 5 + 4 = 69$).`,
      `**10-esből $b$-esbe:** oszd folyamatosan $b$-vel a hányadost 0-ig, majd a maradékokat olvasd le **lentről felfelé**! (Kettesben a legnagyobb 2-hatványok levonása is szupergyors.)`,
      `**Tizenhatos számrendszer:** $A=10, B=11, C=12, D=13, E=14, F=15$.`,
      `**Különleges tulajdonságok:** legkisebb $k$-jegyű $b$-es szám $= b^{k-1}$, legnagyobb $= b^k - 1$; kettesben a páros számok 0-ra, a páratlanok 1-re végződnek.`,
      `**Műveletek és ismeretlen alap:** átvitelnél/kölcsönzésnél $b$-vel számolunk; ismeretlen alapnál írd fel a helyiértékes egyenletet, és ellenőrizd, hogy minden jegy $< b$!`,
    ],
  },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik írásmód **hibás** az alap miatt?`,
        options: ['$1011_2$', '$342_5$', '$471_7$'],
        correct: 2,
        feedback: `A hetes számrendszerben ($b = 7$) csak a $0, 1, 2, 3, 4, 5, 6$ számjegyek használhatók, a 7-es már nem!`,
      },
      {
        question: `Mennyi a **$10110_2$** szám értéke a tízes számrendszerben?`,
        options: ['22', '18', '26'],
        correct: 0,
        feedback: `$1 \\cdot 16 + 0 \\cdot 8 + 1 \\cdot 4 + 1 \\cdot 2 + 0 \\cdot 1 = 16 + 4 + 2 = 22$.`,
      },
      {
        question: `Hogyan írjuk fel a **29** számot **kettes** számrendszerben?`,
        options: ['$11011_2$', '$11101_2$', '$10111_2$'],
        correct: 1,
        feedback: `$29 = 16 + 8 + 4 + 1 = 1 \\cdot 16 + 1 \\cdot 8 + 1 \\cdot 4 + 0 \\cdot 2 + 1 \\cdot 1 = 11101_2$.`,
      },
      {
        question: `Mennyi az **$1\\text{C}_{16}$** szám értéke a tízes számrendszerben?`,
        options: ['26', '28', '112'],
        correct: 1,
        feedback: `A $C$ értéke $12$, tehát $1\\text{C}_{16} = 1 \\cdot 16 + 12 \\cdot 1 = 28$.`,
      },
      {
        question: `Melyik a **legnagyobb háromjegyű** szám az **ötös** számrendszerben, és mennyi az értéke tízesben?`,
        options: ['$444_5 = 124$', '$555_5 = 155$', '$444_5 = 125$'],
        correct: 0,
        feedback: `Ötös számrendszerben a legnagyobb jegy a 4, így a legnagyobb háromjegyű szám $444_5 = 5^3 - 1 = 124$.`,
      },
      {
        question: `Melyik számrendszerben igaz: $13_b + 14_b = 31_b$?`,
        options: ['$b = 5$', '$b = 6$', '$b = 7$'],
        correct: 1,
        feedback: `Az egyeseknél $3 + 4 = 7 = 1 \\cdot b + 1 \\implies b = 6$. Ellenőrzés: $9 + 10 = 19 = 3 \\cdot 6 + 1$. ✓`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott felvételi mintapéldák: átváltások kettes, hármas, ötös és tizenhatos számrendszerben, írásbeli műveletek, ismeretlen alap keresése és pontozott felvételi feladat.`,
  },
];
