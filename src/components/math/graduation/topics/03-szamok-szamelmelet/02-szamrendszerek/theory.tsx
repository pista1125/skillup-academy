import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BaseAddition,
  BaseSubMul,
  BitGrouping,
  DivisibilityMap,
  DivisionLadder,
  PlaceValueTable,
  ToDecimalExpansion,
  UnknownBaseSchema,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 3.2 Számrendszerek – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const szamrendszerekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten a számrendszerek témakör jellemzően az **I. részben** (2–3 pontos rövid feladatként) jelenik meg, vagy a II. rész egy összetettebb számelméleti/szöveges feladatának egyik alpontjaként. A két leggyakoribb kérdés: **átváltás 2-es (vagy más kis alapú) rendszerből 10-esbe**, illetve **10-esből 2-esbe (vagy 3-asba, 5-ösbe, 8-asba)**. Ritkábban két különböző alapú szám összehasonlítását vagy egy szám 2-es számrendszerbeli jegyszámát kérdezik.`,
    typicalTasks: [
      'Írd fel a $101101_2$ számot 10-es számrendszerben!',
      'Írd fel a $75_{10}$ számot 2-es (vagy 5-ös) számrendszerben!',
      'Melyik a nagyobb: $213_4$ vagy $132_5$?',
      'Hány számjegyből áll a $200_{10}$ a kettes számrendszerben?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten az átváltások már csak az alap eszköztárat adják: a vizsga gyakran összekapcsolja a számrendszereket **írásbeli műveletekkel**, **oszthatósági szabályokkal** ($a$, $a - 1$, $a + 1$ osztóival), **kombinatorikával** (hány adott tulajdonságú szám létezik egy számrendszerben) vagy **ismeretlen alapú egyenletekkel** (ahol az alapszámra másodfokú egyenlet adódik, és a kikötés dönti el, melyik gyök elfogadható).`,
    typicalTasks: [
      'Végezd el a $432_5 + 244_5$ és a $312_5 - 143_5$ műveleteket közvetlenül 5-ös számrendszerben!',
      'Melyik $x$ számjegy esetén osztható 6-tal a $24x5_7$ hétalapú szám?',
      'Melyik számrendszerben teljesül, hogy $14_a \\cdot 23_a = 402_a$?',
      'Igazold, hogy egy páratlan alapú számrendszerben egy szám pontosan akkor páros, ha a számjegyeinek összege páros!',
    ],
  },
  {
    type: 'text',
    body: `A mindennapi életben a **10-es (decimális)** számrendszert használjuk, a számítógépek a **2-es (bináris)**, az informatikusok gyakran a **8-as (oktális)** és **16-os (hexadecimális)** rendszert. A mögöttük álló elv azonban **minden számrendszerben pontosan ugyanaz**: a számjegyek értéke attól függ, **melyik helyen** állnak.`,
  },

  // ── 1. A helyiértékes számírás alapja ────────────────────────
  { type: 'section', title: 'A helyiértékes számírás alapja' },
  {
    type: 'text',
    body: `Amikor leírjuk a $2025$ számot, a két $2$-es számjegy nem ugyanannyit ér: az egyik $2000$-et, a másik $20$-at. Ennek oka a **helyiértékes számírás**: jobbról balra haladva minden helyiérték az előző **10-szerese** ($1, 10, 100, 1000, \\dots$, vagyis $10^0, 10^1, 10^2, 10^3, \\dots$).

Ugyanezt a rendszert bármely $a \\ge 2$ egész alapszámmal felépíthetjük: ekkor a helyiértékek jobbról balra az alapszám hatványai: $a^0 = 1,\\; a^1 = a,\\; a^2,\\; a^3,\\; \\dots$`,
  },
  {
    type: 'definition',
    term: 'Helyiértékes számrendszer (a-as számrendszer)',
    body: `Legyen $a \\ge 2$ egész szám (az **alapszám**). Egy nemnegatív egész szám $a$-as számrendszerbeli alakja az
$$
\\overline{d_k d_{k-1} \\dots d_1 d_0}_a
$$
számjegysorozat, ahol minden $d_i$ egész számra $0 \\le d_i \\le a - 1$, és ha a szám nem $0$, akkor az első jegye $d_k \\ne 0$. A szám értéke:
$$
N = d_k \\cdot a^k + d_{k-1} \\cdot a^{k-1} + \\dots + d_1 \\cdot a^1 + d_0 \\cdot a^0.
$$`,
  },
  {
    type: 'figure',
    figure: <PlaceValueTable />,
    caption: 'A helyiértékek 10-es számrendszerben a 10, 2-es számrendszerben a 2 hatványai. Mindkettő az $a^0 = 1$ egyesekkel indul jobb oldalon.',
  },
  {
    type: 'rule',
    title: 'Három fogalom, amit meg kell különböztetni',
    body: `- **Alaki érték**: maga a számjegy ($d_i$).
- **Helyiérték**: az alapszám adott hatványa ($a^i$), jobbról $i = 0$-tól számozva.
- **Valódi érték**: a kettő szorzata ($d_i \\cdot a^i$).

Például a $11010_2$ számban a balról második $1$-es alaki értéke $1$, helyiértéke $2^3 = 8$, valódi értéke $1 \\cdot 8 = 8$.`,
  },
  {
    type: 'tip',
    title: 'Jobbról mindig 0-tól számozz!',
    body: `A legutolsó (jobb szélső) számjegy helyiértéke **minden számrendszerben** $a^0 = 1$, nem $a^1$! Egy $n$-jegyű szám legelső számjegyének helyiértéke tehát $a^{n-1}$. Például egy 5-jegyű kettes szám a $2^4 = 16$ helyiértékkel kezdődik.`,
  },

  // ── 2. Számjegyek és alapszám ────────────────────────────────
  { type: 'section', title: 'Számjegyek és alapszám' },
  {
    type: 'text',
    body: `Az $a$-as számrendszerben pontosan **$a$ darab különböző számjegyet** használunk: $0, 1, 2, \\dots, a - 1$. Maga az $a$ alapszám már **kétjegyű**:
$$
a_{10} = 1 \\cdot a^1 + 0 \\cdot a^0 = 10_a.
$$
Tehát az $5$-ös számrendszerben az $5$ alakja $10_5$, a $2$-esben a $2$ alakja $10_2$, a $16$-osban a $16$ alakja $10_{16}$.`,
  },
  {
    type: 'rule',
    title: 'Engedélyezett számjegyek és 10-nél nagyobb alapok',
    body: `- $a$-as számrendszerben **minden számjegy szigorúan kisebb $a$-nál**: $0 \\le d_i < a$. Így például a $251_5$ **hibás** írásmód, mert az $5$-ös számrendszerben nincs $5$-ös számjegy!
- Ha $a > 10$, a $9$-nél nagyobb számjegyeket az angol ábécé nagybetűivel jelöljük:
  - $\\text{A} = 10$, $\\text{B} = 11$, $\\text{C} = 12$, $\\text{D} = 13$, $\\text{E} = 14$, $\\text{F} = 15$.`,
  },
  {
    type: 'text',
    body: `Az alapszámot mindig **alsó indexben** (10-es számrendszerben írva) tüntetjük fel, például $231_4$ vagy $\\text{2F}_{16}$. Ha nincs alsó index, a számot a megszokott 10-es számrendszerben értjük. Megjegyzendő, hogy a $10_2$ kiolvasása „egy-nulla a kettes számrendszerben”, **nem** „tíz” — ez segít elkerülni a zavart.`,
  },

  // ── 3. Átváltás más számrendszerből 10-esbe ──────────────────
  { type: 'section', title: 'Átváltás más számrendszerből 10-esbe' },
  {
    type: 'text',
    body: `Ha egy szám meg van adva az $a$-as számrendszerben, és a **10-es számrendszerbeli értékét** keressük, egyszerűen alkalmazzuk a helyiértékes definíciót: minden számjegyet megszorzunk a helyiértékével, és összeadjuk a szorzatokat.`,
  },
  {
    type: 'rule',
    title: 'Helyiértékek szerinti kifejtés (a-as → 10-es)',
    body: `1. Írd a számjegyek fölé (vagy alá) jobbról balra a kitevőket: $0, 1, 2, \\dots$
2. Szorozd meg minden számjegy értékét az $a^i$ helyiértékkel!
3. Add össze a kapott szorzatokat 10-es számrendszerben!

Példa: $2314_5 = 2 \\cdot 5^3 + 3 \\cdot 5^2 + 1 \\cdot 5^1 + 4 \\cdot 5^0 = 2 \\cdot 125 + 3 \\cdot 25 + 1 \\cdot 5 + 4 \\cdot 1 = 250 + 75 + 5 + 4 = 334_{10}$.`,
  },
  {
    type: 'figure',
    figure: <ToDecimalExpansion digits={['2', '3', '1', '4']} base={5} />,
    caption: 'A 2314₅ átváltása 10-esbe: minden számjegyet a hozzá tartozó 5-hatvánnyal szorzunk, majd összeadunk.',
  },
  {
    type: 'tip',
    title: 'Horner-séma (gyors fejszámolási módszer)',
    body: `Nagyobb kitevők nélkül is átválthatsz, ha balról jobbra haladva mindig **megszorzol $a$-val, és hozzáadod a következő jegyet**:
$2314_5 \\to ((2 \\cdot 5 + 3) \\cdot 5 + 1) \\cdot 5 + 4$:
- $2 \\cdot 5 + 3 = 13$
- $13 \\cdot 5 + 1 = 66$
- $66 \\cdot 5 + 4 = 334$.

Különösen kettes számrendszerben villámgyors: mindig duplázol és hozzáadod a következő bitet.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Melyik a legnagyobb egyjegyű szám a 6-os számrendszerben?',
        options: ['$6$', '$5$', '$9$'],
        correct: 1,
        feedback: 'A 6-os számrendszer számjegyei $0, 1, 2, 3, 4, 5$, tehát a legnagyobb egyjegyű szám az $5$. A $6$ már kétjegyű: $10_6$.',
      },
      {
        question: 'Mennyi a $10110_2$ szám értéke 10-es számrendszerben?',
        options: ['$20$', '$22$', '$26$'],
        correct: 1,
        feedback: '$10110_2 = 1 \\cdot 16 + 0 \\cdot 8 + 1 \\cdot 4 + 1 \\cdot 2 + 0 \\cdot 1 = 16 + 4 + 2 = 22$. (A $26$ a $11010_2$ értéke lenne.)',
      },
      {
        question: 'Mennyi a $203_4$ értéke 10-es számrendszerben?',
        options: ['$35$', '$19$', '$23$'],
        correct: 0,
        feedback: '$203_4 = 2 \\cdot 4^2 + 0 \\cdot 4^1 + 3 \\cdot 4^0 = 2 \\cdot 16 + 0 + 3 = 35$.',
      },
    ],
  },

  // ── 4. Átváltás 10-esből más számrendszerbe ──────────────────
  { type: 'section', title: 'Átváltás 10-esből más számrendszerbe' },
  {
    type: 'text',
    body: `A fordított irányban két egyenértékű módszer közül választhatsz: az **ismételt maradékos osztás** minden számrendszerben mechanikusan, hibamentesen működik, míg a **hatványok levonása** (mohó módszer) a kettes számrendszerben sokszor gyorsabb fejben.`,
  },
  {
    type: 'rule',
    title: '1. módszer: Ismételt maradékos osztás (10-es → a-as)',
    body: `1. Oszd el a számot maradékosan az $a$ alapszámmal! Jegyezd fel a **hányadost** és a **maradékot**!
2. A kapott hányadost ismét oszd el $a$-val, és ezt folytasd addig, amíg a hányados **$0$** nem lesz!
3. Az $a$-as számrendszerbeli alakot a maradékok **alulról felfelé** (visszafelé) történő kiolvasása adja!`,
  },
  {
    type: 'figure',
    figure: <DivisionLadder value={53} base={2} />,
    caption: 'Az 53₁₀ átváltása 2-es számrendszerbe ismételt 2-vel osztással. Az első maradék az utolsó (egyesek) számjegy!',
  },
  {
    type: 'text',
    body: `**Miért alulról felfelé olvassuk?** Mert $N = d_k a^k + \\dots + d_1 a + d_0 = a(d_k a^{k-1} + \\dots + d_1) + d_0$. Az első $a$-val való osztás maradéka tehát éppen az **utolsó** számjegy ($d_0$), a hányadosból pedig a következő osztás a $d_1$-et adja maradékul, és így tovább a legelső jegyig.`,
  },
  {
    type: 'rule',
    title: '2. módszer: Hatványok levonása (főleg 2-es rendszerben)',
    body: `Keresd meg a legnagyobb $a$-hatványt, amely még kisebb vagy egyenlő a számnál, nézd meg, hányszor fér bele, vond le, és ismételd a maradékkal!

Példa ($53_{10}$ kettesben): a 2 hatványai $1, 2, 4, 8, 16, 32, 64$.
$53 = 32 + 21 = 32 + 16 + 5 = 32 + 16 + 4 + 1 = 1\\cdot 2^5 + 1\\cdot 2^4 + 0\\cdot 2^3 + 1\\cdot 2^2 + 0\\cdot 2^1 + 1\\cdot 2^0 = 110101_2$.`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizz visszaszámolással!',
    body: `Az érettségin 5 másodpercbe telik visszaellenőrizni: a kapott $110101_2$ jegyeinek helyiértékeit add össze ($32 + 16 + 4 + 1 = 53$). Ha nem az eredeti szám jön ki, azonnal észreveszed, ha például felülről lefelé olvastad ki a maradékokat vagy kihagytál egy $0$-t!`,
  },

  // ── 5. A kettes, nyolcas és tizenhatos számrendszer ──────────
  { type: 'section', title: 'A kettes, nyolcas és tizenhatos számrendszer' },
  {
    type: 'text',
    body: `Az informatikában a 2-es számrendszer mellett a **8-as** ($8 = 2^3$) és a **16-os** ($16 = 2^4$) számrendszer kiemelt szerepű. Mivel $8$ és $16$ a $2$ hatványai, a köztük lévő átváltáshoz **egyáltalán nem kell 10-es számrendszerbe áttérni**!`,
  },
  {
    type: 'rule',
    title: 'Bitcsoportos átváltás (2-es ↔ 8-as és 2-es ↔ 16-os)',
    body: `- **2-es ↔ 8-as ($8 = 2^3$)**: oszd a kettes számot **jobbról balra 3-as csoportokra** (a bal szélsőt szükség esetén $0$-kkal egészítsd ki), és minden 3-as csoportot válts át egy 8-as számjegyre ($0$–$7$)!
- **2-es ↔ 16-os ($16 = 2^4$)**: oszd a kettes számot **jobbról balra 4-es csoportokra**, és minden 4-es csoportot válts át egy 16-os számjegyre ($0$–$9, \\text{A}$–$\\text{F}$)!
- **Visszafelé** minden 8-as jegyet pontosan **3**, minden 16-os jegyet pontosan **4** bitre bontunk (a vezető $0$-kat a legelső csoport kivételével **ki kell írni**!).`,
  },
  {
    type: 'figure',
    figure: <BitGrouping />,
    caption: 'Ugyanaz a 8 bites kettes szám (11010110₂) hármasával 326₈, négyesével D6₁₆ lesz – 10-es köztes lépés nélkül.',
  },
  {
    type: 'tip',
    title: 'Gyors táblázat a 4 bites hexadecimális jegyekhez',
    body: `Nem kell bemagolni mind a 16 kódot, elég négy kulcsértéket megjegyezned:
- $\\text{A} = 10 = 1010_2$ (8 + 2)
- $\\text{C} = 12 = 1100_2$ (8 + 4)
- $\\text{F} = 15 = 1111_2$ (8 + 4 + 2 + 1)

Ezekből a többi egyetlen összeadással vagy kivonással azonnal megvan (pl. $\\text{D} = 13 = 1101_2$, $\\text{E} = 14 = 1110_2$).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi a $25_{10}$ szám a 2-es számrendszerben?',
        options: ['$10011_2$', '$11001_2$', '$11010_2$'],
        correct: 1,
        feedback: '$25 = 16 + 8 + 1 = 2^4 + 2^3 + 2^0 = 11001_2$. A $10011_2$ a $19$, a $11010_2$ pedig a $26$.',
      },
      {
        question: 'Mennyi a $101110_2$ a 8-as számrendszerben?',
        options: ['$56_8$', '$65_8$', '$46_8$'],
        correct: 0,
        feedback: 'Jobbról 3-as csoportokra osztva: $101\\mid 110$. Mivel $101_2 = 5$ és $110_2 = 6$, az eredmény $56_8$.',
      },
      {
        question: 'Mennyi a $\\text{1F}_{16}$ értéke 10-es számrendszerben?',
        options: ['$25$', '$31$', '$32$'],
        correct: 1,
        feedback: '$\\text{F} = 15$, így $\\text{1F}_{16} = 1 \\cdot 16 + 15 \\cdot 1 = 31$.',
      },
    ],
  },

  // ── 6. Átváltás két nem 10-es számrendszer között ────────────
  { type: 'section', title: 'Átváltás két nem 10-es számrendszer között' },
  {
    type: 'text',
    body: `Ha két tetszőleges alapú számrendszer között kell átváltani (például 5-ösből 3-asba vagy 4-esből 7-esbe), a legbiztosabb út a **10-es számrendszeren keresztüli híd**:`,
  },
  {
    type: 'rule',
    title: 'Kétlépéses átváltás: a-as → 10-es → b-es',
    body: `1. Váltsd át az $a$-as számot **10-es számrendszerbe** (helyiértékek összeadásával)!
2. A kapott 10-es számot váltsd át a **$b$-es számrendszerbe** (ismételt maradékos osztással)!

**Kivétel (gyorsítópálya):** ha az egyik alapszám a másiknak a hatványa ($b = a^k$, pl. 2-es ↔ 4-es, 2-es ↔ 8-as, 2-es ↔ 16-os, 3-as ↔ 9-es), akkor a bitcsoportos módszerrel közvetlenül $k$-as csoportokban válthatsz át!`,
  },
  {
    type: 'text',
    body: `Például a $3$-as és $9$-es számrendszer között ($9 = 3^2$) minden $9$-es számjegy pontosan **2 darab** 3-as számjegynek felel meg: $2102_3 = (21_3)(02_3) = 72_9$. Ellenőrzés 10-esben: $2\\cdot 27 + 1\\cdot 9 + 0 + 2 = 65$, és $7\\cdot 9 + 2 = 65$.`,
  },

  // ── 7. Számjegyek száma és összehasonlítás ───────────────────
  { type: 'section', title: 'Számjegyek száma és összehasonlítás' },
  {
    type: 'text',
    body: `Az érettségin gyakori kérdés, hogy **hány számjegyből áll** egy adott szám valamelyik számrendszerben, anélkül hogy feltétlenül átváltanánk az egészet. A kulcs az alapszám hatványainak összehasonlítása.`,
  },
  {
    type: 'rule',
    title: 'Hány jegyű egy szám a-as számrendszerben?',
    body: `Egy $N \\ge 1$ egész szám pontosan **$k$-jegyű** az $a$-as számrendszerben, ha
$$
a^{k-1} \\le N < a^k.
$$
- A legkisebb $k$-jegyű szám: $(1\\underbrace{00\\dots 0}_{k-1})_a = a^{k-1}$.
- A legnagyobb $k$-jegyű szám: $(\\underbrace{(a-1)\\dots(a-1)}_{k})_a = a^k - 1$.`,
  },
  {
    type: 'rule',
    title: 'Szorzás és osztás az alapszám hatványaival',
    body: `Ahogy 10-es számrendszerben a $10$-zel való szorzás egy $0$-t tesz a szám végére, úgy $a$-as számrendszerben:
- **$a$-val szorozva** egy $0$ kerül a szám végére ($a^m$-nel szorozva $m$ darab $0$);
- **$a$-val egészosztva** az utolsó számjegy levágódik (ez a hányados), a levágott jegy pedig a maradék!`,
  },
  {
    type: 'tip',
    title: 'Különböző alapú számok összehasonlítása',
    body: `Soha ne hasonlítsd össze „ránézésre” két különböző alapú szám jegyeit! Mindig váltsd át őket **közös alapra** (általában 10-esre). Azonos alapszám esetén viszont ugyanúgy hasonlítunk, mint 10-esben: a többjegyű szám nagyobb, azonos jegyszámnál pedig balról az első eltérő számjegy dönt.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Hány számjegyből áll a $100_{10}$ a 2-es számrendszerben?',
        options: ['$6$', '$7$', '$8$'],
        correct: 1,
        feedback: 'Mivel $2^6 = 64 \\le 100 < 128 = 2^7$, a kitevők alapján $k = 7$, tehát a $100_{10}$ pontosan 7-jegyű a kettes számrendszerben ($1100100_2$).',
      },
      {
        question: 'Melyik szám nagyobb: $210_3$ vagy $34_6$?',
        options: ['$210_3$', '$34_6$', 'Egyenlőek'],
        correct: 1,
        feedback: '$210_3 = 2 \\cdot 9 + 1 \\cdot 3 + 0 = 21$, míg $34_6 = 3 \\cdot 6 + 4 = 22$, tehát $34_6$ a nagyobb (1-gyel).',
      },
      {
        question: 'Ha egy pozitív egész számot megszorzunk $8$-cal, hogyan változik a 2-es számrendszerbeli alakja?',
        options: ['Egy $0$ kerül a végére.', 'Három $0$ kerül a végére.', 'Nyolc $0$ kerül a végére.'],
        correct: 1,
        feedback: 'Mivel $8 = 2^3$, a kettes számrendszerben a $8$-cal való szorzás pontosan $3$ darab $0$-t fűz a szám végére.',
      },
    ],
  },

  // ── 8. Összeadás és kivonás más alapú számrendszerben (EMELT) ─
  { type: 'section', title: 'Összeadás és kivonás más alapú számrendszerben', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az írásbeli összeadás és kivonás szabálya **minden számrendszerben ugyanaz**, mint 10-esben — egyetlen, de mindent eldöntő különbséggel: az átvitel és a kölcsönzés nem $10$-nél, hanem az **$a$ alapszámnál** történik.`,
  },
  {
    type: 'rule',
    title: 'Írásbeli összeadás a-as számrendszerben',
    levels: EMELT,
    body: `Jobbról balra, oszloponként adunk össze. Ha egy oszlop összege $s \\ge a$, akkor $s$-et maradékosan elosztjuk $a$-val ($s = q \\cdot a + r$):
- a **maradékot** ($r$) írjuk az oszlop alá;
- a **hányadost** ($q$, két szám összeadásánál legfeljebb $1$) visszük át a balra szomszédos oszlopba.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <BaseAddition />,
    caption: 'Írásbeli összeadás 5-ös számrendszerben: amint egy oszlop összege eléri az 5-öt, 5-öt beváltunk 1-re a következő helyiértéken.',
  },
  {
    type: 'rule',
    title: 'Írásbeli kivonás a-as számrendszerben',
    levels: EMELT,
    body: `Ha egy oszlopban a felső számjegy kisebb az alsónál, akkor a balra szomszédos helyiértékből **kölcsönzünk 1-et**. Ez az 1 az aktuális oszlopban pontosan **$a$-t ér** (nem 10-et!), tehát a felső számjegyhez $a$-t adunk, a bal szomszédot pedig $1$-gyel csökkentjük.`,
  },
  {
    type: 'tip',
    title: 'Kettős ellenőrzés műveleteknél',
    levels: EMELT,
    body: `Ha a feladat nem tiltja, bármely más alapú műveletet **ellenőrizhetsz 10-es számrendszerben**: váltsd át a két operandust és az eredményt is 10-esbe! Ha a feladat kifejezetten „közvetlenül $a$-as számrendszerben” kéri a számítást, a dolgozatba az írásbeli átviteles/kölcsönzéses levezetést írd le, a 10-est pedig csak ellenőrzésre használd.`,
  },

  // ── 9. Szorzás más alapú számrendszerben (EMELT) ─────────────
  { type: 'section', title: 'Szorzás más alapú számrendszerben', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az írásbeli szorzás szintén az ismert séma szerint működik: részletszorzatokat képzünk az egyes számjegyekkel (mindig $a$-val maradékosan osztva az átvitelhez), majd a részletszorzatokat helyiérték szerint eltolva **$a$-as számrendszerben összeadjuk**.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <BaseSubMul />,
    caption: 'Balra: kivonás 5-ös számrendszerben kölcsönzéssel (+5). Jobbra: szorzás egyjegyűvel 5-ösben, ahol minden szorzatot 5-tel osztunk maradékosan.',
  },
  {
    type: 'rule',
    title: 'Szorzás lépései a-as számrendszerben',
    levels: EMELT,
    body: `1. Minden számjegypár szorzatához add hozzá az előző átvitelt: $p = d_i \\cdot e_j + c$.
2. Írd fel $p = q \\cdot a + r$ alakban ($0 \\le r < a$): az **$r$** kerül az eredménybe, a **$q$** lesz a következő átvitel.
3. Többjegyű szorzó esetén a részletszorzatokat eggyel-eggyel balra tolva, $a$-as számrendszerben add össze!`,
  },

  // ── 10. Oszthatósági szabályok más alapú számrendszerben (EMELT)
  { type: 'section', title: 'Oszthatósági szabályok más alapú számrendszerben', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `A 10-es számrendszerből jól ismert oszthatósági szabályok valójában **nem a 10 különlegességei**, hanem általános algebrai azonosságok következményei! Minden $a$-as számrendszerben három nagy szabálycsalád működik:`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <DivisibilityMap />,
    caption: 'Az a-as számrendszer három oszthatósági szabálycsaládja: az a, az (a − 1) és az (a + 1) osztói.',
  },
  {
    type: 'rule',
    title: '1. Végződés-szabály: a és a osztói (valamint aᵏ osztói)',
    levels: EMELT,
    body: `Mivel $N = a \\cdot (d_k a^{k-1} + \\dots + d_1) + d_0$, a $d_0$-n kívül minden tag osztható $a$-val. Ezért:
- ha $m \\mid a$, akkor $m \\mid N \\iff m \\mid d_0$ (az **utolsó számjegy** dönt);
- általában: ha $m \\mid a^r$, akkor az **utolsó $r$ számjegy** által alkotott szám dönt.

Például 6-os számrendszerben a $2$-vel, $3$-mal és $6$-tal való oszthatóság az utolsó jegyről leolvasható; 8-asban a $2$-vel, $4$-gyel, $8$-cal való oszthatóság is az utolsó jegytől függ.`,
  },
  {
    type: 'rule',
    title: '2. Számjegyösszeg-szabály: (a - 1) és osztói',
    levels: EMELT,
    body: `Mivel minden $i \\ge 0$-ra $a^i - 1$ osztható $(a - 1)$-gyel, bármely $N = \\sum d_i a^i$ számra
$$
N - (d_k + \\dots + d_1 + d_0) = \\sum_{i=1}^{k} d_i (a^i - 1)
$$
osztható $(a - 1)$-gyel! Ezért minden $m \\mid (a - 1)$ osztóra:
- $N$ és a számjegyeinek összege **ugyanazt a maradékot adja** $m$-mel osztva;
- $m \\mid N \\iff m \\mid (d_k + \\dots + d_1 + d_0)$.

**Fontos következmény:** ha $a$ **páratlan** (pl. $a = 3, 5, 7, 9$), akkor $a - 1$ **páros**, így $2 \\mid (a - 1)$! Tehát **páratlan alapú számrendszerben egy szám akkor és csak akkor páros, ha a számjegyeinek összege páros** (nem az utolsó jegy dönt!).`,
  },
  {
    type: 'rule',
    title: '3. Váltakozó összeg szabálya: (a + 1) és osztói',
    levels: EMELT,
    body: `Mivel $a \\equiv -1 \\pmod{a + 1}$, ezért $a^i \\equiv (-1)^i \\pmod{a + 1}$. Így minden $m \\mid (a + 1)$ osztóra:
$$
m \\mid N \\iff m \\mid (d_0 - d_1 + d_2 - d_3 + \\dots).
$$
Ez a 10-es számrendszerben a $11$-es oszthatósági szabály, 8-asban a $9$-es és $3$-as szabály, 5-ösben pedig a $6$-os, $3$-as és $2$-es szabály!`,
  },
  {
    type: 'tip',
    title: 'Vigyázz a „párosság” csapdájára!',
    levels: EMELT,
    body: `A $13_5$ szám 3-ra végződik, mégis **páros**, mert $13_5 = 1 \\cdot 5 + 3 = 8_{10}$ (számjegyösszege $1 + 3 = 4$, páros)! Páratlan alapú számrendszerben **soha** ne az utolsó számjegy alapján döntsd el a párosságot!`,
  },

  // ── 11. Ismeretlen alapú számrendszeres egyenletek (EMELT) ───
  { type: 'section', title: 'Ismeretlen alapú számrendszeres egyenletek', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt érettségi egyik kedvelt feladattípusa, amikor egy egyenlőségben maga az **$a$ alapszám ismeretlen** (pl. $132_a = 42_{10}$ vagy $23_a + 14_a = 41_a$). A megoldás kulcsa, hogy **először felírjuk a kikötést**, majd mindent 10-es számrendszerbe (polinom alakba) írunk át.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <UnknownBaseSchema />,
    caption: 'Az ismeretlen alapú egyenlet 4 kötelező lépése – a kikötést (a > legnagyobb előforduló számjegy) mindig az elején írd fel!',
  },
  {
    type: 'rule',
    title: 'Alapszám-kereső egyenlet megoldási receptje',
    levels: EMELT,
    body: `1. **Kikötés:** az $a$ alapszám egész szám, $a \\ge 2$, és **szigorúan nagyobb** az egyenletben szereplő legnagyobb $a$-as számrendszerbeli számjegynél ($a > d_{\\max}$).
2. **Átírás 10-esbe:** minden $a$-as számot írj fel az $a$ hatványaival ($d_k a^k + \\dots + d_0$).
3. **Egyenlet megoldása:** rendezz nullára, és oldd meg a kapott (gyakran lineáris vagy másodfokú) egyenletet!
4. **Szűrés és ellenőrzés:** csak a kikötésnek megfelelő egész megoldás fogadható el (negatív, tört, vagy $d_{\\max}$-nál nem nagyobb gyök kiesik).`,
  },
  {
    type: 'tip',
    title: 'Oszloponkénti gyors ellenőrzés összeadásos egyenletnél',
    levels: EMELT,
    body: `Ha az egyenlet például $23_a + 14_a = 41_a$, az egyesek oszlopa azonnal elárulja az alapot: $3 + 4 = 7$, mégis $1$ került az eredmény végére, tehát $7 - 1 = 6$ volt az átvitel alapja, vagyis $a = 6$! A többi oszlopot persze még ellenőrizni kell: $2 + 1 + 1 = 4$ ✓.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Mennyi $23_4 + 32_4$ a 4-es számrendszerben?',
        options: ['$55_4$', '$121_4$', '$111_4$'],
        correct: 1,
        feedback: 'Egyesek: $3 + 2 = 5 = 1 \\cdot 4 + 1$ (leírunk $1$-et, átvitel $1$). Négyesek: $2 + 3 + 1 = 6 = 1 \\cdot 4 + 2$ (leírunk $2$-t, átvitel $1$). Eredmény: $121_4$. (Ell.: $11 + 14 = 25 = 16 + 8 + 1$.)',
      },
      {
        question: 'Mikor osztható $6$-tal egy $7$-es számrendszerben felírt pozitív egész szám?',
        options: [
          'Ha $0$-ra vagy $6$-ra végződik.',
          'Ha a számjegyeinek összege osztható $6$-tal.',
          'Ha a váltakozó előjelű számjegyösszege osztható $6$-tal.',
        ],
        correct: 1,
        feedback: 'Mivel $6 = 7 - 1$, a $6$-os oszthatóságra a **számjegyösszeg-szabály** érvényes a $7$-es számrendszerben.',
      },
      {
        question: 'Mikor páros egy $5$-ös számrendszerben felírt szám?',
        options: [
          'Ha $0$-ra, $2$-re vagy $4$-re végződik.',
          'Ha a számjegyeinek összege páros.',
          'Ha páros sok számjegyből áll.',
        ],
        correct: 1,
        feedback: 'Az $5$ páratlan alap, így $2 \\mid (5 - 1) = 4$. A számjegyösszeg-szabály miatt a szám akkor és csak akkor páros, ha a számjegyeinek összege páros.',
      },
      {
        question: 'Melyik $a$ számrendszerben igaz, hogy $24_a = 18_{10}$?',
        options: ['$a = 6$', '$a = 7$', '$a = 8$'],
        correct: 1,
        feedback: '$2a + 4 = 18 \\Rightarrow 2a = 14 \\Rightarrow a = 7$. Mivel $7 > 4$ (a legnagyobb számjegy), a megoldás érvényes.',
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    items: [
      '**Helyiértékes alak:** $\\overline{d_k \\dots d_1 d_0}_a = d_k a^k + \\dots + d_1 a + d_0$, ahol $0 \\le d_i < a$, és jobbról $a^0 = 1$-gyel indulunk.',
      '**Más alapból 10-esbe:** szorozd meg a számjegyeket a helyiértékekkel ($a^i$) és add össze (vagy használd a Horner-sémát).',
      '**10-esből más alapba:** oszd ismételten maradékosan $a$-val, amíg $0$ a hányados, majd a maradékokat **alulról felfelé** olvasd ki!',
      '**2-es ↔ 8-as / 16-os:** $8 = 2^3$ (jobbról 3-as bitcsoportok), $16 = 2^4$ (jobbról 4-es bitcsoportok, $\\text{A}=10, \\dots, \\text{F}=15$).',
      '**Jegyszám:** egy $N \\ge 1$ szám pontosan $k$-jegyű $a$-as rendszerben, ha $a^{k-1} \\le N < a^k$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Műveletek $a$-as rendszerben:** az írásbeli összeadásnál/szorzásnál $a$-nál van átvitel, kivonásnál a kölcsönzött $1$ értéke $a$.',
      '**Oszthatóság $a$-as rendszerben:** $a$ osztóinál az utolsó jegy, $(a - 1)$ osztóinál a **számjegyösszeg**, $(a + 1)$ osztóinál a **váltakozó előjelű számjegyösszeg** dönt.',
      '**Párosság páratlan alapnál:** mivel $2 \\mid (a - 1)$, a szám pontosan akkor páros, ha a számjegyeinek összege páros.',
      '**Ismeretlen alapú egyenlet:** először kikötés ($a \\in \\mathbb{N},\\; a > d_{\\max}$), majd átírás 10-esbe, megoldás és gyökszűrés.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön, hogyan jelennek meg ezek az átváltások, tipikus hibák és emelt szintű oszthatósági-egyenletes feladatok lépésről lépésre!',
  },
];
