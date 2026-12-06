import type { LessonBlock } from '../../../types';
import {
  BaseConversionLadder,
  BaseParityRuleCard,
  BasePlaceTable,
  BinaryDotCards,
  BinaryGroupingCard,
} from './figures';

/**
 * 3.10 Számrendszerek – ELMÉLET (Tananyag fül, csak 8. osztályosoknak: '9-osztaly').
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const szamrendszerekTheory: LessonBlock[] = [
  {
    type: 'text',
    body: `A mindennapokban a **tízes számrendszert** használjuk — valószínűleg azért, mert tíz ujjunk van. A számítógépek viszont két állapottal (áram folyik / nem folyik, 1 / 0) dolgoznak, ezért a **kettes számrendszert** használják, a programozók pedig gyakran a **tizenhatost** vagy a **nyolcast**. A 8. osztályos felvételin a számrendszerek kiválóan mérik, hogy **valóban érted-e a helyiérték lényegét**. Ebben a leckében megtanulod a $b$ alapú helyiértékes írásmódot, az oda-vissza átváltás gyors módszereit, a bináris–oktális–hexadecimális csoportosítást, a más alapú oszthatósági és paritási szabályokat, a műveleteket, valamint az ismeretlen alapú felvételi egyenletek megoldását.`,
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
Jobbról balra haladva minden helyi érték az előző **$b$-szerese**, vagyis a helyi értékek az alap nemnegatív egész kitevőjű hatványai:
$$
\\dots,\\quad b^4,\\quad b^3,\\quad b^2,\\quad b^1,\\quad b^0 = 1
$$
Hogy biztosan tudjuk, melyik számrendszerről van szó, a szám jobb alsó sarkába **alsó indexként** írjuk az alapot: például $1011_2$ (kettes), $234_5$ (ötös), $35_{10}$ (tízes). Ha egy szám többjegyű betűjelöléssel szerepel (például $\\overline{ab}_x$ vagy $\\overline{23}_x$), a felülvonás jelzi, hogy számjegyek egymás után írásáról, nem szorzásról van szó.`,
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

Ha elérjük a $b$ darabszámot egy helyi értéken, az **1 egységet ér a balra lévő következő helyi értéken**, és az aktuális helyre 0 kerül (pont úgy, mint a tízes számrendszerben a 10-nél!). Egy többjegyű szám legelső (bal oldali) számjegye természetesen itt sem lehet 0.`,
  },
  {
    type: 'mistake',
    title: 'Tiltott számjegy vagy rossz kiolvasás',
    wrong: `„A $253_5$ az ötös számrendszer egy érvényes száma, és az $101_2$ kiolvasva százegy.”`,
    why: `Két hiba egyszerre: az ötös számrendszerben a legnagyobb megengedett számjegy a **4** (az 5 már a következő helyi értékre lép át, tehát $253_5$ értelmetlen!). A kettes számrendszerben pedig az $101_2$-ben nincs százas helyi érték, csak **négyes**, **kettes** és **egyes**!`,
    right: `Ötös számrendszerben csak a $0, 1, 2, 3, 4$ jegyek szerepelhetnek. Az $101_2$-t úgy olvassuk ki: „egy-nulla-egy a kettes számrendszerben”, értéke pedig $1 \\cdot 4 + 0 \\cdot 2 + 1 \\cdot 1 = 5_{10}$.`,
  },
  {
    type: 'tip',
    title: 'Ne felejtsd el az alsó indexet!',
    body: `Ha egy feladatban többféle számrendszer szerepel egyszerre, **minden egyes szám jobb alsó sarkába** írd ki az alapot ($101_2$, $24_5$, $19_{10}$)! Így elkerülheted, hogy véletlenül tízes számrendszerben összegezz vagy olvass ki egy más alapú számot.`,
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
    type: 'rule',
    title: 'Különböző alapú számok összehasonlítása',
    body: `Két **különböző alapú** számot soha ne a számjegyek száma vagy az első jegy alapján hasonlíts össze! Mindig **váltsd át őket tízes (vagy azonos) számrendszerbe**:
- Például a $1011_2$ négyjegyű, a $23_5$ viszont csak kétjegyű, mégis:
  $$
  1011_2 = 8 + 2 + 1 = 11_{10} \\quad < \\quad 23_5 = 2 \\cdot 5 + 3 = 13_{10}
  $$
- Két **azonos alapú** számot viszont ugyanúgy hasonlítunk össze, mint tízesben: először a számjegyek számát nézzük, egyenlő jegyszám esetén balról jobbra az első eltérő jegy dönt.`,
  },
  {
    type: 'text',
    body: `**Tipp a gyors visszaellenőrzéshez:** a $b$-es szám utolsó jegye mindig ugyanazt a maradékot adja $b$-vel osztva, mint maga a szám! Például $234_5$ utolsó jegye 4, és $69 : 5 = 13$, maradék valóban 4.`,
  },

  // ── 3. Átváltás tízesből más számrendszerbe ────────────────
  { type: 'section', title: 'Átváltás tízesből más számrendszerbe' },
  {
    type: 'rule',
    title: 'Maradékos osztások sorozata (minden alapra működik!)',
    body: `Ha egy tízes számrendszerbeli számot át akarunk írni **$b$ alapú** számrendszerbe:
1. Oszd el a számot maradékosan **$b$-vel**, és írd fel a **maradékot**!
2. Az így kapott **hányadost** oszd el újra $b$-vel, és jegyezd fel a maradékot.
3. Folytasd ezt addig, amíg a hányados **0** nem lesz!
4. A kapott maradékokat **lentről felfelé** (az utolsótól az első felé) olvasd össze — ez adja a számot $b$ alapban.

*Miért működik?* Az első maradék megmutatja, hány egyes marad ki, miután $b$-sével csoportosítottunk; a hányados az összecsoportosított $b$-esek száma, amelyet újra $b$-sével csoportosítunk a $b^2$-ekhez, és így tovább.`,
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
    wrong: `„$73 : 5$ maradék 3; $14 : 5$ maradék 4; $2 : 5$ maradék 2 — tehát $73_{10} = 342_5$.”`,
    why: `Az első osztás maradéka mindig a legkisebb helyi értéket (az **egyeseket**) adja, az utolsó osztás maradéka pedig a **legnagyobb** helyi értéket. Ha fentről lefelé olvasod, megfordítod a számjegyeket!`,
    right: `Mindig **lentről felfelé** olvassuk le a maradékokat: $73_{10} = 243_5$. (Gyors ellenőrzés: $2 \\cdot 25 + 4 \\cdot 5 + 3 = 73$.)`,
  },
  {
    type: 'tip',
    title: 'Hány jegyű lesz az eredmény? Becslés az osztólétra előtt',
    body: `Már az osztólétra elkezdése előtt láthatod, hány jegyű lesz a $b$-es szám: hasonlítsd össze $b$ hatványaival! Például $73$ esetén $5^2 = 25 \\le 73 < 125 = 5^3$, ezért ötösben biztosan **háromjegyű** lesz ($73 : 25 = 2$, maradék $23$, tehát **2**-vel kezdődik!). Így rögtön észreveszed, ha fordítva olvastad le a maradékokat.`,
  },

  // ── 4. Kettes számrendszer és 2-hatványok gyors összeadásos átváltása ──
  { type: 'section', title: 'Kettes számrendszer és 2-hatványok gyors összeadásos átváltása' },
  {
    type: 'text',
    body: `Kettes számrendszerben csak **0 és 1** jegy létezik, ezért a helyiértékek **2-hatványainak** kívülről tudásával osztólétra nélkül, néhány másodperc alatt válthatunk oda-vissza! Érdemes fejből tudni a 2 első kilenc hatványát:

| Kitevő | $2^0$ | $2^1$ | $2^2$ | $2^3$ | $2^4$ | $2^5$ | $2^6$ | $2^7$ | $2^8$ |
|---|---|---|---|---|---|---|---|---|---|
| Érték | **1** | **2** | **4** | **8** | **16** | **32** | **64** | **128** | **256** |`,
  },
  {
    type: 'rule',
    title: 'Mohó kivonás (2-hatványok összege) 10-esből 2-esbe',
    body: `1. Keresd meg a **legnagyobb 2-hatványt**, amely még nem nagyobb a számnál! Írj oda **1-est**, és vond ki ezt a hatványt a számból!
2. Lépj sorban lefelé a kisebb 2-hatványokon: amelyik belefér a maradékba, oda írj **1-est** és vond ki; amelyik nem fér bele, oda írj **0-t**!

*Példa:* Írjuk fel a **173**-at kettes számrendszerbe!
- A $256 > 173$, a legnagyobb megfelelő hatvány a **128** ($2^7$): $173 - 128 = 45$ → **1**
- $64 > 45$ → **0**
- $32 \\le 45$: $45 - 32 = 13$ → **1**
- $16 > 13$ → **0**
- $8 \\le 13$: $13 - 8 = 5$ → **1**
- $4 \\le 5$: $5 - 4 = 1$ → **1**
- $2 > 1$ → **0**
- $1 \\le 1$: $1 - 1 = 0$ → **1**

Tehát $173 = 128 + 32 + 8 + 4 + 1 = \\mathbf{10101101_2}$.`,
  },
  {
    type: 'rule',
    title: 'Villámgyors átváltás 2-es, 8-as és 16-os számrendszer között',
    body: `Mivel $8 = 2^3$ és $16 = 2^4$, a kettes, nyolcas és tizenhatos számrendszer között **nem kell átszámolni tízesbe**!
- **Kettes $\\leftrightarrow$ nyolcas ($8 = 2^3$):** oszd fel a bináris biteket **jobbról balra 3-as csoportokra** (ha a bal szélső rövidebb, pótold elé **0-kkal**)! Minden 3-as csoport pontosan **1 oktális jegy** ($0\\text{–}7$).
- **Kettes $\\leftrightarrow$ tizenhatos ($16 = 2^4$):** oszd fel a bináris biteket **jobbról balra 4-es csoportokra** (balról 0-pótlással)! Minden 4-es csoport pontosan **1 hexadecimális jegy** ($0\\text{–}9, A\\text{–}F$).

*Visszafelé is ugyanilyen gyors:* minden oktális jegyből írj 3 bitet, minden hexadecimális jegyből 4 bitet (a vezető 0-kat a belső blokkokban kötelező kiírni)! Például $3\\text{A}_{16} \\to 0011\\mid 1010 \\to 111010_2$.`,
  },
  {
    type: 'figure',
    figure: <BinaryGroupingCard />,
    caption: 'A 11011010₂ felbontása 4-es blokkokra (DA₁₆) és 3-as blokkokra (332₈) tízesbe való átváltás nélkül.',
  },
  {
    type: 'tip',
    title: '2-hatványok és az eggyel kisebb szám trükkje',
    body: `Ha egy szám **1-gyel kisebb egy 2-hatványnál** ($2^k - 1$), akkor kettesben csupa 1-esből áll ($k$ darab 1-es), ezért például $127 = 128 - 1 = 1111111_2$ (hét darab 1-es). Ha csak 1–2 bitet kell kivonni belőle, például $125 = 127 - 2$, akkor egyszerűen a kettes helyiérték 1-esét kapcsolod ki: $125 = 1111101_2$!`,
  },

  // ── 5. Kettes, hármas, ötös, nyolcas és tizenhatos számrendszer ──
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
| Tizenhatos (hexadecimális) | 16 | 0–9, A–F | 1, 16, 256, $4\\,096$ | $2\\text{B}_{16} = 43_{10}$ |`,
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
    title: 'Legkisebb és legnagyobb k-jegyű szám b alapban',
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
3. **Hány jegyű egy $N$ szám $b$ alapban?** Pontosan $k$-jegyű, ha $b^{k-1} \\le N < b^k$ teljesül.`,
  },
  {
    type: 'tip',
    title: 'Átváltás két tetszőleges alap között (pl. ötösből nyolcasba)',
    body: `Ha két olyan számrendszer között kell váltanod, amelyek alapjai **nem** azonos hatványalapból származnak (például ötösből nyolcasba vagy hármasból ötösbe), a **tízes számrendszer a biztos híd**:
1. Váltsd át a számot $b_1$-ből **tízesbe** helyiértékes felbontással (pl. $234_5 = 2 \\cdot 25 + 3 \\cdot 5 + 4 = 69_{10}$).
2. Váltsd át a kapott tízes számot **$b_2$-be** maradékos osztásokkal (pl. $69 : 8 = 8$ m. $5$, $8 : 8 = 1$ m. $0$, $1 : 8 = 0$ m. $1 \\implies 105_8$).

Csak a $2 \\leftrightarrow 8 \\leftrightarrow 16$ hármasnál (illetve $3 \\leftrightarrow 9$ esetén) lehet kihagyni a tízes hidat közvetlen csoportosítással!`,
  },

  // ── 6. Oszthatósági és paritási szabályok más számrendszerben ──
  { type: 'section', title: 'Oszthatósági és paritási szabályok más számrendszerben' },
  {
    type: 'rule',
    title: 'Paritás (páros vagy páratlan) páros és páratlan alapban',
    body: `Hogyan állapítjuk meg átváltás nélkül egy $b$ alapú számról, hogy páros vagy páratlan? A kulcs a **$b$ alap paritása**:
- **Ha $b$ páros** (pl. $b = 2, 8, 10, 16$): az összes magasabb helyi érték ($b, b^2, b^3, \\dots$) **páros**, ezért a szám paritását kizárólag az **utolsó számjegye** dönti el! Kettesben a páros számok **0-ra**, a páratlanok **1-re** végződnek.
- **Ha $b$ páratlan** (pl. $b = 3, 5, 7, 9$): akkor $b, b^2, b^3, \\dots$ mind **páratlanok**, vagyis minden helyi érték ugyanolyan paritású, mint az ott álló számjegy! Ezért egy páratlan alapú szám pontosan akkor **páros**, ha a **számjegyeinek összege páros** (mint a $2$-es oszthatósági szabály a páratlan alapokban).`,
  },
  {
    type: 'figure',
    figure: <BaseParityRuleCard />,
    caption: 'Páros alapban az utolsó jegy, páratlan alapban a számjegyek összege dönt a párosságról; az alappal és a (b − 1)-gyel való oszthatóság szabályai pedig minden alapban analógak a tízesbeli 10-es és 9-es szabállyal.',
  },
  {
    type: 'rule',
    title: 'Oszthatóság b-vel, b²-tel és (b − 1)-gyel',
    body: `A tízes számrendszerből ismert szabályok (10-zel, 100-zal és 9-cel oszthatóság) szó szerint általánosíthatók bármely $b \\ge 2$ alapra:
- **$b$-vel oszthatóság** (tízesben 10): egy szám pontosan akkor osztható $b$-vel, ha az **utolsó számjegye 0**.
- **$b^2$-tel oszthatóság** (tízesben 100): pontosan akkor osztható $b^2$-tel, ha az **utolsó két jegye 00**.
- **$(b - 1)$-gyel oszthatóság** (tízesben 9, ötösben 4, nyolcasban 7, tizenhatosban 15): mivel minden $b^k$ hatvány 1-et ad maradékul $(b - 1)$-gyel osztva, egy szám pontosan akkor osztható $(b - 1)$-gyel, ha a **számjegyeinek összege osztható $(b - 1)$-gyel**! (Sőt a $(b - 1)$-es maradék is ugyanaz!)
  *Példa:* $234_5$ számjegyeinek összege $2 + 3 + 4 = 9$, ami 4-gyel osztva 1 maradékot ad — és valóban, $234_5 = 69 = 17 \\cdot 4 + 1$.`,
  },
  {
    type: 'text',
    body: `**Miért működik a $(b - 1)$-es szabály?** Pontosan ugyanúgy, mint tízesben a $9$-es szabály! Például ötös számrendszerben ($b - 1 = 4$):
$$
234_5 = 2 \\cdot 25 + 3 \\cdot 5 + 4 = 2 \\cdot (24 + 1) + 3 \\cdot (4 + 1) + 4 = (2 \\cdot 24 + 3 \\cdot 4) + (2 + 3 + 4)
$$
Az első zárójel mindig osztható $4$-gyel (mivel $24 = 6 \\cdot 4$), ezért a szám pontosan akkor osztható $4$-gyel, ha a **számjegyek összege** ($2 + 3 + 4$) is osztható vele.`,
  },
  {
    type: 'mistake',
    title: '„Ha 2-re vagy 4-re végződik, biztosan páros!”',
    wrong: `„A $104_5$ páros szám, mert az utolsó jegye 4.”`,
    why: `Ez csak **páros alapú** számrendszerekben (pl. 2, 8, 10, 16) igaz! Páratlan alapnál ($b = 5$) a helyi értékek ($5, 25, 125$) mind **páratlanok**, ezért beleszólnak a párosságba: $104_5 = 1 \\cdot 25 + 0 \\cdot 5 + 4 = 29$, ami **páratlan**!`,
    right: `Páratlan alapú ($b = 3, 5, 7, \\dots$) számrendszerben mindig a **számjegyek összegét** nézd: $104_5$-nél $1 + 0 + 4 = 5$ (páratlan), míg $213_5$-nél $2 + 1 + 3 = 6$ (páros, hiszen $213_5 = 58$).`,
  },

  // ── 7. Műveletek és összefüggések számrendszerekben ─────────
  { type: 'section', title: 'Műveletek és összefüggések számrendszerekben' },
  {
    type: 'rule',
    title: 'Összeadás és kivonás b alapban (átvitel és kölcsönzés)',
    body: `Írásbeli összeadáskor és kivonáskor pontosan ugyanúgy számolunk, mint tízes számrendszerben — csak **10 helyett $b$-nél van átvitel**, és kölcsönzéskor is **$b$-t adunk hozzá**!
- **Összeadás ($b = 2$):** $1 + 1 = 2 = 10_2$ (leírjuk a 0-t, marad az 1); $1 + 1 + 1 = 3 = 11_2$ (leírjuk az 1-et, marad az 1).
  *Példa:* $1011_2 + 110_2$: jobbról indulva $1+0=1$, $1+1=10_2$ (0, marad 1), $0+1+1=10_2$ (0, marad 1), $1+1=10_2$ → **$10001_2$** ($11 + 6 = 17$).
- **Összeadás ($b = 5$):** $34_5 + 23_5$: egyeseknél $4 + 3 = 7 = 1 \\cdot 5 + 2$ (leírjuk a 2-t, marad az 1); ötösöknél $3 + 2 + 1 = 6 = 1 \\cdot 5 + 1$ → **$112_5$** ($19 + 13 = 32 = 25 + 5 + 2$).
- **Kivonás kölcsönzéssel ($b = 5$):** $42_5 - 14_5$: a 2-ből nem tudunk 4-et kivonni, ezért kölcsönzünk 1 ötöst: $(2 + 5) - 4 = 3$; az ötösöknél $3 - 1 = 2$ → **$23_5$** ($22 - 9 = 13$).
- **Kivonás nullákon át ($b = 2$ és $b = 5$):** ha a bal oldali szomszédban 0 áll, addig megyünk balra, amíg nem üres helyet találunk! Kölcsönzéskor a köztes **0-ból $b - 1$ lesz** (tízesben 9, ötösben 4, kettesben 1!). Például $1000_2 - 1_2 = 111_2$, és $300_5 - 12_5 = 233_5$.`,
  },
  {
    type: 'text',
    body: `**Szorzás $10_b$-vel és egyjegyűvel $b$ alapban:** egy $b$ alapú szám megszorzása $b$-vel pontosan olyan, mint tízesben 10-zel szorozni: a szám végére írunk egy **0-t** ($101_2 \\cdot 2 = 1010_2$, $24_5 \\cdot 5 = 240_5$). Egyjegyűvel szorzáskor pedig ugyanúgy $b$-nél viszünk át:
- Például $23_5 \\cdot 4_5$:
  - $3 \\cdot 4 = 12 = 2 \\cdot 5 + 2$ → leírjuk a **2**-t, marad a **2**;
  - $2 \\cdot 4 + 2 = 10 = 2 \\cdot 5 + 0$ → leírjuk a **0**-t, előre a **2**.
  Tehát $23_5 \\cdot 4_5 = \\mathbf{202_5}$ (ellenőrzés tízesben: $13 \\cdot 4 = 52 = 2 \\cdot 25 + 2$. ✓).`,
  },

  // ── 8. Ismeretlen alapú számrendszeres felvételi egyenletek ──
  { type: 'section', title: 'Ismeretlen alapú számrendszeres felvételi egyenletek' },
  {
    type: 'rule',
    title: 'Helyiértékes egyenlet felállítása és ellenőrzése',
    body: `A 8. osztályos felvételin az egyik legkedveltebb típus az **ismeretlen alap** ($x$ vagy $b$) meghatározása. A biztos megoldás 4 lépése:
1. **Számjegykorlát felírása előre:** keresd meg a feladatban szereplő **legnagyobb számjegyet** $d_{\\max}$! Az alap biztosan nagyobb nála: **$x \\ge d_{\\max} + 1$** (és $x \\ge 2$ egész).
2. **Helyiértékes felbontás:** írj fel minden tagot $x$ hatványaival, tízes számrendszerben!
   - Kétjegyű egyenlet: $\\overline{23}_x = 17_{10} \\implies 2x + 3 = 17 \\implies 2x = 14 \\implies x = 7$.
   - Háromjegyű egyenlet: $\\overline{121}_x = 25_{10} \\implies x^2 + 2x + 1 = 25 \\implies (x + 1)^2 = 25$. Mivel $x > 0$, $x + 1 = 5 \\implies x = 4$.
   - Műveleti egyenlet: $24_x + 35_x = 62_x \\implies (2x + 4) + (3x + 5) = 6x + 2 \\implies 5x + 9 = 6x + 2 \\implies x = 7$.
3. **Megoldás az egyenletre** (elsőfokú rendezéssel vagy kis pozitív egészek próbálgatásával / teljes négyzetté alakítással).
4. **Kötelező érvényességi ellenőrzés:** nézd meg, hogy minden előforduló számjegy valóban **kisebb-e $x$-nél**!`,
  },
  {
    type: 'text',
    body: `**Háromjegyű egyenletek megoldása szorzattá alakítással (megoldóképlet nélkül):** ha $x^2 + 3x + 2 = 42$ adódik (például a $\\overline{132}_x = 42_{10}$ feladatból), vond ki a konstanst:
$$
x^2 + 3x = 40 \\implies x(x + 3) = 40
$$
Mivel $x \\ge 4$ egész (a $3$-as jegy miatt), csak $40$ olyan két tényezős szorzatait kell megnézned, amelyek $3$-mal térnek el: $5 \\cdot 8 = 40 \\implies x = 5$!`,
  },
  {
    type: 'mistake',
    title: 'Hamis gyök elfogadása a számjegykorlát ellenőrzése nélkül',
    wrong: `„A $\\overline{36}_x = 18_{10}$ egyenletből $3x + 6 = 18 \\implies 3x = 12 \\implies x = 4$, tehát a négyes számrendszerről van szó.”`,
    why: `Az egyenletet ugyan kielégíti az $x = 4$, csakhogy **4-es számrendszerben nem létezik a 6-os számjegy**! A $\\overline{36}_4$ írásmód eleve értelmetlen.`,
    right: `Már az elején írd fel a feltételt: mivel szerepel benne a 6-os jegy, $x \\ge 7$. Mivel az egyenlet egyetlen megoldása $x = 4 < 7$, a feladatnak **nincs megoldása**!`,
  },
  {
    type: 'tip',
    title: 'Utolsó jegyek trükkje műveleti egyenleteknél',
    body: `Ha $24_x + 35_x = 62_x$ típusú összeadást látsz, elég az **egyesek helyét** megnézni: $4 + 5 = 9$, az eredmény végén viszont **2** áll! Ez csak úgy lehet, ha $9 = 1 \\cdot x + 2$ (vagyis pontosan $x$-et vittünk át), amiből azonnal kijön: **$x = 7$**!`,
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Számjegyek $b$ alapban:** csak a $0, 1, \\dots, b - 1$ jegyek engedélyezettek; a helyi értékek jobbról balra $1, b, b^2, b^3, \\dots$.`,
      `**$b$-esből 10-esbe:** szorozd meg minden jegyet a helyi értékével, és add össze őket ($234_5 = 2 \\cdot 25 + 3 \\cdot 5 + 4 = 69$).`,
      `**10-esből $b$-esbe:** oszd folyamatosan $b$-vel a hányadost 0-ig, majd a maradékokat olvasd le **lentről felfelé**!`,
      `**Kettes, nyolcas, tizenhatos gyorsítás:** kettesben a 2-hatványok ($1, 2, 4, \\dots, 256$) mohó összeadásával/kivonásával, $2 \\leftrightarrow 8$ esetén **3-as**, $2 \\leftrightarrow 16$ esetén **4-es** bitcsoportokkal válthatsz át ($A=10, \\dots, F=15$).`,
      `**Paritás és oszthatóság:** páros alapban az **utolsó jegy**, páratlan alapban a **számjegyek összege** dönti el a párosságot; $(b - 1)$-gyel való oszthatóságnál szintén a jegyek összege dönt.`,
      `**Műveletek és ismeretlen alap:** átvitelnél és kölcsönzésnél $b$-vel számolunk (nullákon át kölcsönözve $b - 1$ marad); ismeretlen alapnál írd fel a helyiértékes egyenletet, és ellenőrizd, hogy **minden jegy $< x$**!`,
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
        question: `Írd át a **$11011010_2$** számot 4-es csoportosítással **tizenhatos** számrendszerbe!`,
        options: ['$\\text{DA}_{16}$', '$\\text{CD}_{16}$', '$\\text{AD}_{16}$'],
        correct: 0,
        feedback: `Jobbról balra 4-esével: $1101 \\mid 1010$. Mivel $1101_2 = 13 = \\text{D}$ és $1010_2 = 10 = \\text{A}$, az eredmény $\\text{DA}_{16}$.`,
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
        question: `Az alábbi ötös alapú számok közül melyik **páros**, és melyik osztható **4-gyel**? ($213_5$, $104_5$, $224_5$)`,
        options: ['Mindhárom páros, mert ötös alapban csak a 4 számít', 'A $213_5$ és a $224_5$ páros, és a $224_5$ osztható 4-gyel', 'A $104_5$ és a $224_5$ páros'],
        correct: 1,
        feedback: `Ötös alapban a jegyek összege dönt: $2+1+3=6$ (páros, nem osztható 4-gyel), $1+0+4=5$ (páratlan), $2+2+4=8$ (páros ÉS osztható 4-gyel!).`,
      },
      {
        question: `Melyik számrendszerben igaz: $\\overline{23}_x = 17_{10}$?`,
        options: ['$x = 6$', '$x = 7$', '$x = 8$'],
        correct: 1,
        feedback: `$2x + 3 = 17 \\implies 2x = 14 \\implies x = 7$. (Mind a 2, mind a 3 kisebb 7-nél. ✓)`,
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
    body: `Kidolgozott felvételi mintapéldák: átváltások kettes, hármas, ötös, nyolcas és tizenhatos számrendszerben, gyors bináris csoportosítás, kölcsönzéses kivonás, paritás és ismeretlen alapú felvételi egyenletek.`,
  },
];
