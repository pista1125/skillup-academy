import type { ExamType, LessonBlock } from '../../../types';
import {
  LastDigitCycle,
  PowerAnatomy,
  PowerIdentitiesCards,
  ScientificNotationCard,
  SignBracketCompare,
  SquareAndCubeVisual,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályos felvételin szerepel)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Hatványozás = ismételt szorzás:** $a^n = \\underbrace{a \\cdot a \\cdots a}_{n\\text{ tényező}}$, ahol $a$ az **alap**, $n$ a **kitevő**. Vigyázat: $2^3 = 2 \\cdot 2 \\cdot 2 = 8$, nem $2 \\cdot 3 = 6$!`,
  `**Négyzet és köb:** az $a^2 = a \\cdot a$ az $a$ **négyzete**, az $a^3 = a \\cdot a \\cdot a$ az $a$ **köbe**.`,
  `**Különleges értékek:** $a^1 = a$, $1^n = 1$, $0^n = 0$ (ha $n \\ge 1$).`,
  `**A 10 hatványai:** $10^n$ egy $1$-esből és utána pontosan **$n$ darab $0$-ból** áll ($10^3 = 1000$, $10^6 = 1\\,000\\,000$).`,
  `**Fontos hatványok:** tudd fejből $2^1 \\dots 2^{10}$-ig ($2^{10} = 1024$), $3^1 \\dots 3^4$-ig ($81$), $5^1 \\dots 5^4$-ig ($625$) és a négyzetszámokat $15^2$-ig ($225$).`,
  `**Műveleti sorrend:** 1. zárójel → 2. **hatványozás** → 3. szorzás, osztás (balról jobbra) → 4. összeadás, kivonás (balról jobbra).`,
];

const SUMMARY_NYOLCADIK = [
  ...SUMMARY_HATODIK,
  `**Negatív alap és zárójel:** $(-a)^n$ **pozitív**, ha $n$ páros, és **negatív**, ha $n$ páratlan; zárójel nélkül viszont $-a^n = -(a^n)$ mindig negatív ($a > 0$ esetén). Példa: $(-2)^4 = 16$, de $-2^4 = -16$.`,
  `**Nulladik hatvány és törtek:** $a^0 = 1$ (ha $a \\neq 0$); $\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$; tizedes törtnél a tizedesjegyek száma $n$-szeresére nő ($0{,}2^3 = 0{,}008$).`,
  `**Azonosságok:** $a^m \\cdot a^n = a^{m+n}$, $a^m : a^n = a^{m-n}$, $(a^m)^n = a^{m\\cdot n}$, $(a \\cdot b)^n = a^n \\cdot b^n$, $\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$. Összeadásra és kivonásra **nincs** ilyen azonosság!`,
  `**Normálalak:** $a \\cdot 10^k$, ahol $1 \\le a < 10$ ($450\\,000 = 4{,}5 \\cdot 10^5$).`,
  `**Utolsó számjegy:** a hatványok utolsó jegye legfeljebb $4$-es periódussal ismétlődik; a kitevő $4$-es maradéka dönt (ha a maradék $0$, a $4$-edik hatvány végét nézzük).`,
];

/**
 * 3.9 Pozitív egész kitevőjű hatványok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const hatvanyokTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Ahogy az azonos számok összeadását rövidítjük szorzással ($5 + 5 + 5 + 5 = 4 \\cdot 5$), ugyanúgy az **azonos számok szorzását** is rövidítjük: ez a **hatványozás**. A 6. osztályos felvételin találkozol a négyzet- és köbszámokkal, a 10 hatványaival, nagyobb hatványértékekkel és olyan műveleti sorokkal, ahol a hatványozás megelőzi a szorzást és az összeadást.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételi egyik klasszikus „beugratós” témája a hatványozás: egyetlen zárójel ($-2^4$ vs. $(-2)^4$), egy rossz műveleti sorrend, vagy két összekevert hatványazonosság azonnal pontvesztést okoz. Ebben a leckében az alapoktól eljutunk a **negatív alapokig**, a **törtek és tizedes törtek hatványozásáig**, a **hatványazonosságokig**, a **normálalakig** és a **hatványok utolsó számjegyének** trükkös feladataiig.`,
  },

  // ── 1. A hatvány fogalma, alap és kitevő ───────────────────
  { type: 'section', title: 'A hatvány fogalma, alap és kitevő' },
  {
    type: 'definition',
    term: 'Hatványozás',
    body: `Ha ugyanazt az $a$ számot $n$-szer szorozzuk össze ($n$ pozitív egész szám), akkor azt röviden így írjuk:

$$
a^n = \\underbrace{a \\cdot a \\cdot \\ldots \\cdot a}_{n\\text{ darab tényező}}
$$

- Az **$a$** szám a hatvány **alapja** (melyik számot szorozzuk).
- Az **$n$** szám a **kitevő** (hány tényezős a szorzat).
- Az egész $a^n$ kifejezést **hatványnak**, a kiszámolt eredményt **hatványértéknek** nevezzük. Kiolvasása: *„a az n-ediken”*.`,
  },
  {
    type: 'figure',
    figure: <PowerAnatomy base="2" exponent="4" productLabel="2 · 2 · 2 · 2" factorCountText="4 tényező" value="16" />,
    caption: 'A $2^4$ hatványban az alap $2$, a kitevő $4$, a szorzatalak $2 \\cdot 2 \\cdot 2 \\cdot 2$, a hatványérték pedig $16$.',
  },
  {
    type: 'text',
    body: `Két kitevőnek saját neve van a geometriából:
- **2. hatvány — négyzet ($a^2$):** kiolvasása *„a négyzet”* vagy *„a a másodikon”*. Az $a$ oldalú négyzet területe $a \\cdot a = a^2$.
- **3. hatvány — köb ($a^3$):** kiolvasása *„a köb”* vagy *„a a harmadikon”*. Az $a$ élű kocka térfogata $a \\cdot a \\cdot a = a^3$.`,
  },
  {
    type: 'figure',
    figure: <SquareAndCubeVisual n={3} />,
    caption: 'A $3^2 = 9$ egy $3 \\times 3$-as négyzetrács, a $3^3 = 27$ pedig egy $3 \\times 3 \\times 3$-as kis kockákból álló nagy kocka.',
  },
  {
    type: 'rule',
    title: 'Különleges alapok és az 1-es kitevő',
    body: `- **Első hatvány:** $a^1 = a$ (egyetlen tényező áll a szorzatban), pl. $7^1 = 7$. Ha egy számon nincs kitevő, az valójában $1$-es kitevőt jelent!
- **Az $1$ hatványai:** $1^n = 1$ bármely pozitív egész $n$-re, hiszen $1 \\cdot 1 \\cdots 1 = 1$.
- **A $0$ hatványai:** $0^n = 0$ minden $n \\ge 1$ pozitív egész kitevőre, hiszen $0 \\cdot 0 \\cdots 0 = 0$.`,
  },
  {
    type: 'mistake',
    title: 'Az alap és a kitevő összeszorzása',
    wrong: `$2^5 = 2 \\cdot 5 = 10$`,
    why: `A kitevő **nem szorzó**, hanem azt mutatja meg, **hány darab** $2$-es tényező van a szorzatban!`,
    right: `$2^5 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32$.`,
  },

  // ── 2. A 10 hatványai és a fontos hatványértékek ───────────
  { type: 'section', title: 'A 10 hatványai és a fontos hatványértékek' },
  {
    type: 'rule',
    title: 'A 10 hatványai',
    body: `A $10$-es számrendszer miatt a $10$ pozitív egész kitevőjű hatványait pillanatok alatt felírhatod: az eredmény egy **$1$-esből és utána pontosan annyi $0$-ból áll, amennyi a kitevő**:

| Hatvány | Szorzatalak | Érték | Elnevezés |
|---|---|---|---|
| $10^1$ | $10$ | $10$ | tíz |
| $10^2$ | $10 \\cdot 10$ | $100$ | száz |
| $10^3$ | $10 \\cdot 10 \\cdot 10$ | $1000$ | ezer |
| $10^4$ | $10 \\cdot 10 \\cdot 10 \\cdot 10$ | $10\\,000$ | tízezer |
| $10^5$ | $5$ darab $10$-es | $100\\,000$ | százezer |
| $10^6$ | $6$ darab $10$-es | $1\\,000\\,000$ | egymillió |

A $10^9$ az egymilliárd ($1$ után kilenc $0$). Ha két $10$-hatványt hasonlítasz össze, egyszerűen a kitevőjük dönt ($10^7 > 10^6$).`,
  },
  {
    type: 'text',
    body: `A felvételin rengeteg időt nyersz, ha a leggyakoribb kis alapú hatványokat és négyzetszámokat **biztosan** felismered (például ha meglátod a $125$-öt, azonnal eszedbe jut, hogy $5^3$, vagy a $128$-ról, hogy $2^7$):

| Alap | $1.$ | $2.$ | $3.$ | $4.$ | $5.$ | $6.$ | $7.$ | $8.$ | $9.$ | $10.$ |
|---|---|---|---|---|---|---|---|---|---|---|
| **$2^n$** | $2$ | $4$ | $8$ | $16$ | $32$ | $64$ | $128$ | $256$ | $512$ | $1024$ |
| **$3^n$** | $3$ | $9$ | $27$ | $81$ | $243$ | — | — | — | — | — |
| **$5^n$** | $5$ | $25$ | $125$ | $625$ | — | — | — | — | — | — |

**Négyzetszámok $11^2$-től $15^2$-ig:** $11^2 = 121$, $12^2 = 144$, $13^2 = 169$, $14^2 = 196$, $15^2 = 225$ (valamint $20^2 = 400$, $25^2 = 625$).`,
  },
  {
    type: 'tip',
    title: 'Kerek tízhatványok hatványozása gyorsan',
    body: `Ha $10$-zel végződő számot hatványozol, előbb hatványozd a szám elejét, majd írj utána megfelelő számú $0$-t:
- $30^2 = 30 \\cdot 30 = 900$ (két $0$),
- $20^3 = 20 \\cdot 20 \\cdot 20 = 8000$ (három $0$),
- $400^2 = 400 \\cdot 400 = 160\\,000$ (négy $0$).`,
  },

  // ── 3. Hatványok a műveleti sorrendben ─────────────────────
  { type: 'section', title: 'Hatványok a műveleti sorrendben' },
  {
    type: 'rule',
    title: 'A műveletek sorrendje hatványozással',
    body: `A hatványozás erősebb művelet, mint a szorzás és az osztás! A helyes sorrend:
1. **Zárójelben** lévő műveletek (belülről kifelé)
2. **Hatványozás**
3. **Szorzás és osztás** (balról jobbra)
4. **Összeadás és kivonás** (balról jobbra)

*Figyeld meg a különbséget:*
- $2 \\cdot 3^2 = 2 \\cdot 9 = 18$ (előbb a hatvány, utána a szorzás!)
- $(2 \\cdot 3)^2 = 6^2 = 36$ (előbb a zárójel, utána a hatvány!)`,
  },
  {
    type: 'mistake',
    title: 'Szorzás vagy összeadás a hatványozás előtt',
    wrong: `$5 + 2 \\cdot 3^2 = 5 + 6^2 = 41$ vagy $7 \\cdot 3^2 = 21^2$`,
    why: `A $3^2$ kitevője **csak a $3$-asra** vonatkozik, a $2$-esre nem! Zárójel nélkül tilos előbb megszorozni a $2$-t és a $3$-at.`,
    right: `$5 + 2 \\cdot 3^2 = 5 + 2 \\cdot 9 = 5 + 18 = 23$.`,
  },

  // ── 4. Negatív alap, zárójel, törtek és a nulladik hatvány (8. osztály) ──
  { type: 'section', title: 'Negatív alap, zárójel, törtek és a nulladik hatvány', levels: NYOLCADIK },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'A zárójel döntő szerepe negatív számoknál',
    body: `Nagyon figyelj arra, hogy a mínuszjel **benne van-e a zárójelben**, vagy **kívül** áll:
- **Zárójelben:** $(-a)^n$ esetén a negatív számot szorozzuk össze $n$-szer:
  - ha $n$ **páros**, a mínuszjelek párba állnak, az eredmény **pozitív**: $(-2)^4 = (-2)\\cdot(-2)\\cdot(-2)\\cdot(-2) = +16$.
  - ha $n$ **páratlan**, egy mínuszjel kimarad, az eredmény **negatív**: $(-2)^3 = (-2)\\cdot(-2)\\cdot(-2) = -8$.
- **Zárójel nélkül:** $-a^n$ azt jelenti, hogy **$-(a^n)$**, vagyis csak a pozitív $a$-t hatványozzuk, és az eredmény elé tesszük a mínuszt:
  - $-2^4 = -(2 \\cdot 2 \\cdot 2 \\cdot 2) = -16$,
  - $-3^2 = -(3 \\cdot 3) = -9$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SignBracketCompare base={3} exp={2} />,
    caption: 'A $(-3)^2$ és a $-3^2$ két teljesen különböző szám: az első $+9$, a második $-9$!',
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'A −2⁴ és a (−2)⁴ összekeverése',
    wrong: `„$-2^4 = 16$, mert a páros kitevő eltünteti a mínuszt.”`,
    why: `Zárójel hiányában a $4$-es kitevő csak a $2$-esre hat, a mínuszjel a hatvány előtt várakozik.`,
    right: `$(-2)^4 = 16$, de $-2^4 = -(2^4) = -16$.`,
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Törtek, vegyes számok és tizedes törtek hatványozása',
    body: `- **Közönséges tört:** a számlálót és a nevezőt is hatványozzuk:
$$
\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n} \\qquad (b \\neq 0)
$$
*Példa:* $\\left(\\frac{2}{3}\\right)^3 = \\frac{2^3}{3^3} = \\frac{8}{27}$, és $\\left(-\\frac{3}{4}\\right)^2 = \\frac{9}{16}$. Vigyázat: zárójel nélkül $\\frac{2^3}{3} = \\frac{8}{3}$ lenne!
- **Vegyes szám:** hatványozás előtt **mindig írd át áltörtbe**: $\\left(1\\frac{1}{2}\\right)^2 = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4} = 2\\frac{1}{4}$.
- **Tizedes tört:** a tizedesjegyek száma a kitevővel **megszorzódik**:
  - $0{,}3^2 = 0{,}3 \\cdot 0{,}3 = 0{,}09$ ($1 \\cdot 2 = 2$ tizedesjegy, nem $0{,}9$!),
  - $0{,}2^3 = 0{,}008$ ($1 \\cdot 3 = 3$ tizedesjegy),
  - $(-0{,}1)^4 = 0{,}0001$.`,
  },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Nulladik hatvány',
    body: `Bármely $0$-tól különböző szám $0$-adik hatványa **$1$**:

$$
a^0 = 1 \\qquad (a \\neq 0)
$$

*Miért?* Az osztási szabály alapján $\\frac{5^3}{5^3} = 5^{3-3} = 5^0$, másrészt egy szám önmagával osztva $1$. Figyelj a zárójelre itt is: $(-7)^0 = 1$, de $-7^0 = -(7^0) = -1$! (A $0^0$ kifejezést nem értelmezzük.)`,
  },

  // ── 5. A hatványozás azonosságai és közös alapra hozás (8. osztály) ──
  { type: 'section', title: 'A hatványozás azonosságai és közös alapra hozás', levels: NYOLCADIK },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <PowerIdentitiesCards />,
    caption: 'A négy legfontosabb hatványazonosság áttekintése.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Az öt hatványazonosság (pozitív egész kitevőkkel)',
    body: `1. **Azonos alapú hatványok szorzása:** az alap marad, a kitevőket **összeadjuk**: $a^m \\cdot a^n = a^{m+n}$.
2. **Azonos alapú hatványok osztása:** az alap marad, a kitevőket **kivonjuk** ($m \\ge n$, $a \\neq 0$): $a^m : a^n = \\frac{a^m}{a^n} = a^{m-n}$.
3. **Hatvány hatványozása:** az alap marad, a kitevőket **összeszorozzuk**: $(a^m)^n = a^{m \\cdot n}$.
4. **Szorzat hatványozása:** tényezőnként hatványozunk: $(a \\cdot b)^n = a^n \\cdot b^n$.
5. **Hányados (tört) hatványozása:** $\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$ ($b \\neq 0$).`,
  },
  {
    type: 'mistake',
    levels: NYOLCADIK,
    title: 'Az alapok összeszorzása vagy az összeadás „szabálya”',
    wrong: `$2^3 \\cdot 2^4 = 4^7$, illetve $2^3 + 2^4 = 2^7$`,
    why: `Azonos alapú hatványok szorzásakor **az alap változatlan marad**, csak a kitevőket adjuk össze! Hatványok **összeadására és kivonására nincs** kitevő-összeadós azonosság (ott kiemelni lehet: $2^3 + 2^4 = 2^3 \\cdot (1 + 2) = 3 \\cdot 2^3$).`,
    right: `$2^3 \\cdot 2^4 = 2^{3+4} = 2^7 = 128$, míg $2^3 + 2^4 = 8 + 16 = 24$.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Közös alapra hozás:** ha az alapok nem egyformák, de ugyanannak a számnak a hatványai (például $4 = 2^2$, $8 = 2^3$, $16 = 2^4$; vagy $9 = 3^2$, $27 = 3^3$; vagy $25 = 5^2$, $125 = 5^3$), írd át őket közös alapra a $(a^m)^n = a^{m\\cdot n}$ azonossággal:

$$
8^4 \\cdot 4^5 = (2^3)^4 \\cdot (2^2)^5 = 2^{12} \\cdot 2^{10} = 2^{22}
$$

**Nagy hatványok összehasonlítása:** ha két hatvány alapja különböző, próbáld **közös alapra** vagy **közös kitevőre** hozni őket! Például $2^{30}$ és $3^{20}$ esetén a $30$ és a $20$ közös osztója $10$:
$$
2^{30} = (2^3)^{10} = 8^{10}, \\qquad 3^{20} = (3^2)^{10} = 9^{10}
$$
Mivel $8 < 9$, biztosan $2^{30} < 3^{20}$.`,
  },

  // ── 6. Normálalak és a hatványok utolsó számjegye (8. osztály) ──
  { type: 'section', title: 'Normálalak és a hatványok utolsó számjegye', levels: NYOLCADIK },
  {
    type: 'definition',
    levels: NYOLCADIK,
    term: 'Normálalak',
    body: `Nagy pozitív számok rövid, áttekinthető felírása a **normálalak**:

$$
N = a \\cdot 10^k, \\qquad \\text{ahol } 1 \\le a < 10 \\text{ és } k \\text{ egész szám.}
$$

Az $a$ számban a tizedesvessző előtt **pontosan egy** nem nulla számjegy állhat ($1$-től $9$-ig)! Például:
- $450\\,000 = 4{,}5 \\cdot 10^5$ (**jó**, mert $1 \\le 4{,}5 < 10$),
- $45 \\cdot 10^4$ vagy $0{,}45 \\cdot 10^6$ **nem** normálalak (ugyanannyit érnek, de az első tényező nincs $1$ és $10$ között).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <ScientificNotationCard original="450 000" mantissa="4,5" exponent="5" shiftNote="A tizedesvessző 5 hellyel balra lép → k = 5" />,
    caption: 'A $450\\,000$-ben a tizedesvesszőt $5$ hellyel kell balra tolni, hogy $1$ és $10$ közötti számot ($4{,}5$) kapjunk.',
  },
  {
    type: 'rule',
    levels: NYOLCADIK,
    title: 'Hatványok utolsó számjegye (ciklikusság)',
    body: `Ha egy nagyon nagy hatvány (pl. $3^{2026}$) **utolsó számjegyét** kérdezik, elég az alap utolsó jegyének hatványait figyelni — az utolsó számjegyek ugyanis rövid, ismétlődő **ciklusba** állnak be:
- **$0, 1, 5, 6$-ra végződő alap:** az utolsó jegy **mindig ugyanaz** marad ($\\dots 5^n$ mindig $5$-re végződik, ha $n \\ge 1$).
- **$4$-re végződő alap:** váltakozik: $4, 6, 4, 6, \\dots$ (páratlan kitevőnél $4$, párosnál $6$).
- **$9$-re végződő alap:** váltakozik: $9, 1, 9, 1, \\dots$ (páratlan kitevőnél $9$, párosnál $1$).
- **$2, 3, 7, 8$-ra végződő alap:** **$4$-es ciklusban** ismétlődnek! Oszd el a kitevőt $4$-gyel, és nézd meg a **maradékot**:
  - maradék $1 \\to$ az $1.$ hatvány vége,
  - maradék $2 \\to$ a $2.$ hatvány vége,
  - maradék $3 \\to$ a $3.$ hatvány vége,
  - maradék $0$ (osztható $4$-gyel) $\\to$ a $4.$ hatvány vége!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <LastDigitCycle base={3} digits={['3', '9', '7', '1']} remainderNote="Példa: 2026 : 4 = 506, maradék 2 → a 3²⁰²⁶ utolsó jegye 9!" />,
    caption: 'A $3$ hatványainak utolsó jegyei $4$-esével ismétlődnek: $3, 9, 7, 1$.',
  },

  // ── Összefoglalás ──────────────────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },

  // ── Villámellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi $2^5$ értéke?`,
        options: ['$10$', '$32$', '$25$'],
        correct: 1,
        feedback: `$2^5 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32$. A $10$ a $2 \\cdot 5$, a $25$ pedig az $5^2$ hibája.`,
      },
      {
        question: `Hány $0$ áll az $1$-es után a $10^7$ számban?`,
        options: ['$6$', '$7$', '$8$'],
        correct: 1,
        feedback: `A $10^n$ egy $1$-esből és utána pontosan $n$ darab $0$-ból áll, tehát $10^7 = 10\\,000\\,000$ ($7$ darab $0$).`,
      },
      {
        question: `Mennyi $3 + 2 \\cdot 4^2$ értéke?`,
        options: ['$35$', '$67$', '$80$'],
        correct: 0,
        feedback: `Előbb a hatvány ($4^2 = 16$), utána a szorzás ($2 \\cdot 16 = 32$), végül az összeadás: $3 + 32 = 35$.`,
      },
      {
        question: `Mennyi $1^{2026} + 0^{2026}$ értéke?`,
        levels: HATODIK,
        options: ['$1$', '$2026$', '$2$'],
        correct: 0,
        feedback: `$1^{2026} = 1$ és $0^{2026} = 0$, így az összeg $1 + 0 = 1$.`,
      },
      {
        question: `Melyik szám nagyobb: $3^4$ vagy $4^3$?`,
        levels: HATODIK,
        options: ['$3^4$', '$4^3$', 'Egyenlőek'],
        correct: 0,
        feedback: `$3^4 = 81$ és $4^3 = 64$, tehát $3^4 > 4^3$.`,
      },
      {
        question: `Mennyi $(-2)^4 - 2^4$ értéke?`,
        levels: NYOLCADIK,
        options: ['$0$', '$-32$', '$32$'],
        correct: 0,
        feedback: `$(-2)^4 = +16$, és ebből kivonjuk $2^4 = 16$-ot: $16 - 16 = 0$. (Vigyázat: itt $-2^4$ kivonásként szerepel, ami $16 - 16 = 0$; külön állva viszont $-2^4 = -16$!)`,
      },
      {
        question: `Melyik alak egyenlő a $8^5$ hatvánnyal?`,
        levels: NYOLCADIK,
        options: ['$2^{8}$', '$2^{15}$', '$4^{10}$'],
        correct: 1,
        feedback: `$8 = 2^3$, ezért $8^5 = (2^3)^5 = 2^{3 \\cdot 5} = 2^{15}$.`,
      },
      {
        question: `Melyik a $6\\,300\\,000$ szám **normálalakja**?`,
        levels: NYOLCADIK,
        options: ['$63 \\cdot 10^5$', '$0{,}63 \\cdot 10^7$', '$6{,}3 \\cdot 10^6$'],
        correct: 2,
        feedback: `Normálalakban $a \\cdot 10^k$ esetén $1 \\le a < 10$ kell legyen, ezért $6{,}3 \\cdot 10^6$ a helyes.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként kidolgozott példák az alapoktól a felvételi feladatokig, tipikus hibákkal és pontozott vizsgafeladatokkal.`,
  },
];
