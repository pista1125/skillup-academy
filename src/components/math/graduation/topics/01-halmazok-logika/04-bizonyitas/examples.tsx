import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BrokenDomino,
  DirectVsIndirect,
  DominoChain,
  PigeonholeBoxes,
  PigeonholeSquare,
  TheoremStructure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 1.4 Tételek és bizonyítási módszerek – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const bizonyitasExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Cáfolat egyetlen ellenpéldával',
    difficulty: 1,
    basedOn: 'Példa és ellenpélda',
    levels: KOZEP,
    problem: `Döntsd el, igazak-e az alábbi állítások! Ha hamis, adj meg egyetlen ellenpéldát!
a) Minden prímszám páratlan.
b) Minden pozitív egész $n$-re $n^2 + n + 11$ prímszám.
c) Létezik olyan páros szám, amely 3-mal és 5-tel is osztható.`,
    steps: [
      { text: `**a)** Hamis! Ellenpélda: $n = 2$. A 2 prímszám (pontosan két pozitív osztója van: 1 és 2), mégis páros.` },
      {
        text: `**b)** Próba: $n = 1 \\Rightarrow 13$ (prím), $n = 2 \\Rightarrow 17$ (prím), $n = 3 \\Rightarrow 23$ (prím) – ne dőlj be az első néhány példának!
Válasszuk $n = 10$-et (vagy $n = 11$-et):
- $n = 10$: $10^2 + 10 + 11 = 121 = 11^2$ (összetett!);
- $n = 11$: $11^2 + 11 + 11 = 11 \\cdot (11 + 1 + 1) = 11 \\cdot 13 = 143$ (összetett!).
Tehát az állítás **hamis**.`,
      },
      { text: `**c)** Ez egy **létezési** („létezik”) állítás, ezért egyetlen jó példa bebizonyítja: $n = 30$. Valóban páros, $3 \\mid 30$ és $5 \\mid 30$. Tehát **igaz**.` },
    ],
    answer: `a) Hamis (ellenpélda: $2$); b) Hamis (ellenpélda: $n = 10$ vagy $n = 11$); c) Igaz (példa: $30$).`,
  },
  {
    type: 'example',
    title: 'Tétel megfordítása és igazságértéke',
    difficulty: 1,
    basedOn: 'A tétel szerkezete: feltétel és állítás',
    problem: `Tekintsük az alábbi igaz tételt: *„Ha egy négyszög négyzet, akkor az átlói merőlegesek egymásra.”*
a) Nevezd meg a feltételt és az állítást!
b) Fogalmazd meg a tétel megfordítását, és döntsd el, igaz-e!`,
    steps: [
      {
        text: `**a)**
- **Feltétel ($A$):** a négyszög négyzet.
- **Állítás ($B$):** a négyszög átlói merőlegesek egymásra.`,
        figure: (
          <TheoremStructure
            condition="Feltétel (A)"
            conditionSub="a négyszög négyzet"
            conclusion="Állítás (B)"
            conclusionSub="átlói merőlegesek"
            converseNote="Megfordítás (B ⇒ A): hamis – ellenpélda: rombusz vagy deltoid!"
          />
        ),
      },
      {
        text: `**b)** A megfordítás ($B \\Rightarrow A$): *„Ha egy négyszög átlói merőlegesek egymásra, akkor a négyszög négyzet.”*
Ez **hamis**! Ellenpélda: egy nem négyzet **rombusz** (vagy egy nem négyzet **deltoid**), amelynek az átlói merőlegesek, de a szögei nem derékszögek.`,
      },
    ],
    answer: `a) Feltétel: négyzet; állítás: merőleges átlók. b) A megfordítás hamis (ellenpélda: nem négyzet rombusz vagy deltoid).`,
  },
  {
    type: 'example',
    title: 'Két egymást követő páratlan szám összege',
    difficulty: 1,
    basedOn: 'Egyszerű direkt bizonyítások',
    levels: KOZEP,
    problem: `Bizonyítsd be, hogy bármely két egymást követő páratlan egész szám összege osztható 4-gyel!`,
    steps: [
      { text: `Jelölje az első páratlan számot $2k - 1$ ($k \\in \\mathbb{Z}$). Ekkor a rákövetkező páratlan szám $2k + 1$.` },
      {
        text: `Adjuk össze a két számot:
$$
(2k - 1) + (2k + 1) = 4k.
$$`,
      },
      { text: `Mivel $k$ egész szám, a $4k$ kifejezés minden esetben osztható 4-gyel. $\\blacksquare$` },
    ],
    answer: `$(2k - 1) + (2k + 1) = 4k$, amely minden $k \\in \\mathbb{Z}$-re osztható 4-gyel.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Algebrai egyenlőtlenség teljes négyzetté alakítással',
    difficulty: 2,
    basedOn: 'Egyszerű direkt bizonyítások',
    problem: `Bizonyítsd be, hogy minden valós $x$ számra teljesül:
$$
x^2 - 6x + 11 > 0.
$$`,
    steps: [
      {
        text: `Alakítsuk teljes négyzetté az első két tagot: $x^2 - 6x = (x - 3)^2 - 9$. Így a bal oldal:
$$
x^2 - 6x + 11 = (x - 3)^2 - 9 + 11 = (x - 3)^2 + 2.
$$`,
      },
      { text: `Minden valós $x$-re $(x - 3)^2 \\ge 0$ (mert egy valós szám négyzete nemnegatív).` },
      { text: `Ezért $(x - 3)^2 + 2 \\ge 0 + 2 = 2 > 0$, tehát az egyenlőtlenség minden valós $x$-re teljesül. $\\blacksquare$` },
    ],
    answer: `$x^2 - 6x + 11 = (x - 3)^2 + 2 \\ge 2 > 0$ minden $x \\in \\mathbb{R}$-re.`,
  },
  {
    type: 'example',
    title: 'Három egymást követő egész szám szorzata',
    difficulty: 2,
    basedOn: 'Egyszerű direkt bizonyítások',
    problem: `Bizonyítsd be, hogy bármely három egymást követő egész szám szorzata osztható 6-tal!`,
    steps: [
      { text: `Legyen a három egymást követő egész szám $n$, $n + 1$, $n + 2$ ($n \\in \\mathbb{Z}$). Mivel $6 = 2 \\cdot 3$ és $(2; 3) = 1$, elég belátni, hogy a szorzat osztható **2-vel is és 3-mal is**.` },
      { text: `**Oszthatóság 2-vel:** bármely két egymást követő egész (pl. $n$ és $n + 1$) közül az egyik páros, így a szorzat osztható 2-vel.` },
      { text: `**Oszthatóság 3-mal:** egy egész szám 3-mal osztva $0$, $1$ vagy $2$ maradékot adhat. Három egymást követő egész maradékai 3-mal osztva három különböző maradékot ($0, 1, 2$ valamilyen sorrendben) adnak, ezért pontosan az egyikük osztható 3-mal.` },
      { text: `Mivel a szorzat osztható 2-vel és 3-mal is (és 2 meg 3 relatív prímek), osztható 6-tal is. $\\blacksquare$` },
    ],
    answer: `A három szomszédos egész között van 2-vel és 3-mal osztható is, $(2; 3) = 1$, így szorzatuk osztható 6-tal.`,
  },

  // ── Nehezebb feladatok ─────────────────────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Egyenlőtlenség két változóval (számtani–mértani közép)',
    difficulty: 3,
    basedOn: 'Egyszerű direkt bizonyítások',
    problem: `Bizonyítsd be, hogy bármely két pozitív valós szám ($a > 0$, $b > 0$) esetén:
$$
\\frac{a}{b} + \\frac{b}{a} \\ge 2.
$$
Mikor teljesül egyenlőség?`,
    steps: [
      { text: `Mivel $a > 0$ és $b > 0$, szorzatuk is pozitív ($ab > 0$), így az $ab$-vel való szorzás (és osztás) ekvivalens és nem fordítja meg a relációjelet.` },
      {
        text: `Induljunk a biztosan igaz $(a - b)^2 \\ge 0$ egyenlőtlenségből:
$$
(a - b)^2 \\ge 0 \\;\\Rightarrow\\; a^2 - 2ab + b^2 \\ge 0 \\;\\Rightarrow\\; a^2 + b^2 \\ge 2ab.
$$`,
      },
      {
        text: `Osszuk el mindkét oldalt a pozitív $ab$ számmal:
$$
\\frac{a^2 + b^2}{ab} \\ge 2 \\;\\Rightarrow\\; \\frac{a}{b} + \\frac{b}{a} \\ge 2.
$$`,
      },
      { text: `**Egyenlőség esete:** pontosan akkor áll fenn egyenlőség, ha $(a - b)^2 = 0$, azaz $a = b$. $\\blacksquare$` },
    ],
    answer: `$(a - b)^2 \\ge 0$-ból $ab > 0$-val osztva adódik; egyenlőség pontosan $a = b$ esetén teljesül.`,
  },
  {
    type: 'example',
    title: 'Hol romlik el az „álbizonyítás”?',
    difficulty: 3,
    basedOn: 'Bizonyítási csapdák és álbizonyítások',
    problem: `Egy diák a következőképpen „bizonyította”, hogy $4 = 5$:
1. $16 - 36 = 25 - 45$
2. $16 - 36 + \\frac{81}{4} = 25 - 45 + \\frac{81}{4}$
3. $\\left(4 - \\frac{9}{2}\\right)^2 = \\left(5 - \\frac{9}{2}\\right)^2$
4. $4 - \\frac{9}{2} = 5 - \\frac{9}{2}$
5. $4 = 5$.

Keresd meg a hibás lépést, és magyarázd meg pontosan, miért hibás!`,
    steps: [
      { text: `Ellenőrizzük sorban a lépéseket!
- 1. lépés: $-20 = -20$ (igaz ✓).
- 2. lépés: mindkét oldalhoz $\\frac{81}{4}$-et adtunk: $\\frac{1}{4} = \\frac{1}{4}$ (igaz ✓).
- 3. lépés: $\\left(-\\frac{1}{2}\\right)^2 = \\left(\\frac{1}{2}\\right)^2$, mindkettő $\\frac{1}{4}$ (igaz ✓).` },
      { text: `**4. lépés – ITT A HIBA!** A diák négyzetgyököt vont mindkét oldalból, de elfelejtette az abszolút értéket: $\\sqrt{x^2} = |x|$.
Helyesen:
$$
\\left|4 - \\frac{9}{2}\\right| = \\left|5 - \\frac{9}{2}\\right| \\;\\Rightarrow\\; \\left|-\\frac{1}{2}\\right| = \\left|\\frac{1}{2}\\right| \\;\\Rightarrow\\; \\frac{1}{2} = \\frac{1}{2}.
$$` },
      { text: `Két szám négyzete akkor is egyenlő lehet, ha a két szám egymás ellentettje ($-\\frac{1}{2}$ és $+\\frac{1}{2}$), nem csak akkor, ha egyenlők.` },
    ],
    answer: `A 4. lépés hibás: $\\sqrt{x^2} = |x|$, tehát $-\\frac{1}{2}$ és $+\\frac{1}{2}$ négyzete egyenlő anélkül, hogy maguk a számok egyenlők lennének.`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Indirekt bizonyítás logaritmus irracionalitására',
    difficulty: 2,
    basedOn: 'Indirekt bizonyítás',
    levels: EMELT,
    problem: `Bizonyítsd be indirekt módon, hogy $\\log_2 3$ irracionális szám!`,
    steps: [
      {
        text: `**Indirekt feltevés:** tegyük fel, hogy $\\log_2 3$ racionális! Mivel $\\log_2 3 > \\log_2 2 = 1 > 0$, felírható két pozitív egész szám hányadosaként:
$$
\\log_2 3 = \\frac{p}{q}, \\quad p, q \\in \\mathbb{Z}^+.
$$`,
        figure: <DirectVsIndirect />,
      },
      {
        text: `A logaritmus definíciója szerint:
$$
2^{p/q} = 3.
$$
Emeljük mindkét oldalt a $q$-adik hatványra:
$$
2^p = 3^q.
$$`,
      },
      { text: `**Ellentmondás!** Mivel $p, q \\ge 1$ pozitív egészek, a bal oldal ($2^p$) **páros**, a jobb oldal ($3^q$) viszont **páratlan** (vagy a számelmélet alaptétele szerint a prímtényezős felbontás egyértelmű, és a bal oldal csak 2-es, a jobb csak 3-as prímtényezőt tartalmaz).` },
      { text: `Ellentmondásra jutottunk, ezért az indirekt feltevés hamis: $\\log_2 3$ irracionális. $\\blacksquare$` },
    ],
    answer: `Ha $\\log_2 3 = \\frac{p}{q}$, akkor $2^p = 3^q$, de a bal oldal páros, a jobb páratlan – ellentmondás.`,
  },
  {
    type: 'example',
    title: 'Skatulyaelv maradékosztályokkal',
    difficulty: 2,
    basedOn: 'Geometriai és számelméleti skatulyaelv',
    levels: EMELT,
    problem: `Bizonyítsd be, hogy bármely 6 egész szám között van kettő, amelynek a különbsége osztható 5-tel!`,
    steps: [
      {
        text: `Készítsünk **5 skatulyát** az 5-tel való osztás lehetséges maradékai szerint: $0$, $1$, $2$, $3$, $4$. Minden adott egész számot tegyünk abba a skatulyába, amekkora maradékot 5-tel osztva ad.`,
        figure: (
          <PigeonholeBoxes
            boxes={[1, 2, 1, 1, 1]}
            boxLabels={['mar. 0', 'mar. 1', 'mar. 2', 'mar. 3', 'mar. 4']}
            captionText="6 egész szám, 5 maradékosztály → legalább 2 szám azonos maradékot ad"
          />
        ),
      },
      { text: `Mivel **6** számot (tárgyat) helyezünk el **5** skatulyában, a skatulyaelv szerint legalább egy skatulyába **legalább 2** szám kerül. Jelöljük ezt a két számot $a$-val és $b$-vel.` },
      {
        text: `Mivel $a$ és $b$ azonos maradékot ($r$) ad 5-tel osztva, felírhatók $a = 5k + r$ és $b = 5m + r$ alakban ($k, m \\in \\mathbb{Z}$). Különbségük:
$$
a - b = (5k + r) - (5m + r) = 5(k - m),
$$
ami osztható 5-tel. $\\blacksquare$`,
      },
    ],
    answer: `5 maradékosztályra 6 szám jut, így kettő azonos maradékot ad 5-tel osztva, különbségük tehát osztható 5-tel.`,
  },
  {
    type: 'example',
    title: 'Teljes indukció oszthatóságra',
    difficulty: 3,
    basedOn: 'Teljes indukció oszthatóságra és egyenlőtlenségre',
    levels: EMELT,
    problem: `Bizonyítsd be teljes indukcióval, hogy minden $n \\ge 1$ egész számra $7 \\mid 8^n - 1$!`,
    steps: [
      {
        text: `**1. Bázislépés ($n = 1$):** $8^1 - 1 = 7$, és $7 \\mid 7$. Az állítás $n = 1$-re igaz. ✓`,
        figure: <DominoChain />,
      },
      { text: `**2. Indukciós feltevés:** tegyük fel, hogy valamely $k \\ge 1$ egészre teljesül: $7 \\mid 8^k - 1$.` },
      {
        text: `**3. Indukciós lépés ($k \\Rightarrow k + 1$):** alakítsuk át $8^{k+1} - 1$-et úgy, hogy megjelenjen benne $8^k - 1$:
$$
8^{k+1} - 1 = 8 \\cdot 8^k - 1 = 8(8^k - 1) + 8 - 1 = 8(8^k - 1) + 7.
$$`,
      },
      { text: `Az indukciós feltevés miatt $7 \\mid (8^k - 1)$, így $7 \\mid 8(8^k - 1)$, és nyilván $7 \\mid 7$. Két 7-tel osztható szám összege is osztható 7-tel, tehát $7 \\mid 8^{k+1} - 1$. A teljes indukció elve szerint az állítás minden $n \\ge 1$-re igaz. $\\blacksquare$` },
    ],
    answer: `Bázis ($n = 1$): $7 \\mid 7$; indukciós lépés: $8^{k+1} - 1 = 8(8^k - 1) + 7$, mindkét tag osztható 7-tel.`,
  },
  {
    type: 'example',
    title: 'Teljes indukció egyenlőtlenségre (Bernoulli-egyenlőtlenség)',
    difficulty: 3,
    basedOn: 'Teljes indukció oszthatóságra és egyenlőtlenségre',
    levels: EMELT,
    problem: `Bizonyítsd be teljes indukcióval, hogy minden $x > -1$ valós számra és minden $n \\ge 1$ egész számra teljesül a **Bernoulli-egyenlőtlenség**:
$$
(1 + x)^n \\ge 1 + nx.
$$`,
    steps: [
      { text: `**1. Bázislépés ($n = 1$):** bal oldal $= (1 + x)^1 = 1 + x$, jobb oldal $= 1 + 1 \\cdot x = 1 + x$. Mivel $1 + x \\ge 1 + x$, az állítás $n = 1$-re igaz. ✓` },
      { text: `**2. Indukciós feltevés:** tegyük fel, hogy valamely $k \\ge 1$ egészre igaz: $(1 + x)^k \\ge 1 + kx$.` },
      {
        text: `**3. Indukciós lépés ($k \\Rightarrow k + 1$):** mivel $x > -1$, ezért **$1 + x > 0$**! Így az indukciós feltevés mindkét oldalát megszorozhatjuk $(1 + x)$-szel a relációjel megfordulása nélkül:
$$
(1 + x)^{k+1} = (1 + x)^k (1 + x) \\ge (1 + kx)(1 + x) = 1 + (k + 1)x + kx^2.
$$`,
      },
      { text: `Mivel $k \\ge 1$ és $x^2 \\ge 0$, ezért $kx^2 \\ge 0$, tehát:
$$
1 + (k + 1)x + kx^2 \\ge 1 + (k + 1)x.
$$
Ezzel $(1 + x)^{k+1} \\ge 1 + (k + 1)x$ igaz. A teljes indukció elve szerint minden $n \\ge 1$-re teljesül. $\\blacksquare$` },
    ],
    answer: `Bázis ($n = 1$): egyenlőség; indukciós lépés: $1 + x > 0$ miatt szorozva $(1+kx)(1+x) = 1 + (k+1)x + kx^2 \\ge 1 + (k+1)x$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Néhány példa kipróbálása bizonyítás helyett',
    wrong: `„Bizonyítsd be, hogy két páratlan szám összege páros!” → $3 + 5 = 8$, $7 + 11 = 18$, $1 + 9 = 10$, mind páros, tehát igaz.`,
    why: `Véges sok (akár 100) példa kipróbálása **nem bizonyítás** általános állításra! Az érettségin erre 0 pont jár.`,
    right: `Legyen a két páratlan szám $2a + 1$ és $2b + 1$ ($a, b \\in \\mathbb{Z}$). Összegük $2a + 2b + 2 = 2(a + b + 1)$, ami osztható 2-vel, tehát páros.`,
  },
  {
    type: 'mistake',
    title: 'Kiindulás a bizonyítandó állításból',
    wrong: `„Igazold, hogy $x^2 + 4 \\ge 4x$!” → Feltesszük, hogy $x^2 + 4 \\ge 4x$, rendezzük: $(x - 2)^2 \\ge 0$, ez igaz, kész.`,
    why: `Ha a bizonyítandó állításból indulsz ki anélkül, hogy megindokolnád a lépések **megfordíthatóságát (ekvivalenciáját)**, az körkörös érvelés (hamis állításból is lehet igazra jutni, pl. $-1 = 1 \\Rightarrow (-1)^2 = 1^2$).`,
    right: `Indulj a biztosan igaz állításból: minden valós $x$-re $(x - 2)^2 \\ge 0 \\Rightarrow x^2 - 4x + 4 \\ge 0 \\Rightarrow x^2 + 4 \\ge 4x$ (vagy írd ki egyértelműen az $\\Leftrightarrow$ ekvivalenciajeleket!).`,
  },
  {
    type: 'mistake',
    title: 'Osztás nullát is felvevő kifejezéssel',
    wrong: `„Oldjuk meg / bizonyítsuk: $(a - b)(a + b) = b(a - b)$, osszunk $(a - b)$-vel: $a + b = b$.”`,
    why: `Ha $a = b$, akkor $a - b = 0$, és **nullával osztani tilos**! Betűs kifejezéssel csak akkor oszthatsz, ha előbb kizárod (vagy külön esetként megvizsgálod), hogy az értéke 0.`,
    right: `Két eset: 1. $a = b$ (ekkor $0 = 0$ teljesül); 2. $a \\ne b$, ekkor oszthatunk $(a - b) \\ne 0$-val.`,
  },
  {
    type: 'mistake',
    title: 'Teljes indukció bázislépés nélkül',
    levels: EMELT,
    wrong: `Teljes indukciónál az indukciós lépés leírása után késznek tekintjük a bizonyítást a **bázislépés** ($n = n_0$) ellenőrzése nélkül.`,
    why: `Az öröklődés ($k \\Rightarrow k + 1$) önmagában hamis állításokra is teljesülhet (pl. $1 + 2 + \\dots + n = \\frac{n(n+1)}{2} + 7$). Ha az első dominót nem löktük meg, egyetlen dominó sem dől el!`,
    right: `Mindig ellenőrizd és írd le külön a **bázislépést** ($n = n_0$)!`,
    figure: <BrokenDomino />,
  },
  {
    type: 'mistake',
    title: 'A skatulyaelv túláltalánosítása',
    levels: EMELT,
    wrong: `„25 diák született a hét 7 napján, tehát **minden** napon legalább 4 diák született / **átlagosan** 4 diák született.”`,
    why: `A skatulyaelv nem minden skatulyáról szól, hanem arról, hogy **legalább egy** skatulyában van legalább $\\lceil 25/7 \\rceil = 4$ elem! A többi nap akár üres is lehet.`,
    right: `Mivel $25 = 3 \\cdot 7 + 4 > 3 \\cdot 7$, a skatulyaelv szerint **legalább egy** napon **legalább 4** diák született.`,
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Állítások igazolása és cáfolata (I. rész)',
    points: 4,
    levels: KOZEP,
    problem: `Döntsd el az alábbi két állításról, hogy igaz-e vagy hamis! Ha igaz, bizonyítsd be; ha hamis, adj meg egy ellenpéldát!
a) Ha egy egész szám osztható 4-gyel és 6-tal is, akkor osztható 24-gyel. (2 pont)
b) Bármely három egymást követő páros szám összege osztható 6-tal. (2 pont)`,
    steps: [
      { text: `**a)** Az állítás **hamis**! Ellenpélda: $n = 12$. A 12 osztható 4-gyel ($12 = 4 \\cdot 3$) és 6-tal is ($12 = 6 \\cdot 2$), de **nem** osztható 24-gyel. (Azért nem működik, mert $(4; 6) = 2 \\ne 1$; csak $\\text{lkkt}(4; 6) = 12$ garantált.)` },
      {
        text: `**b)** Az állítás **igaz**! Legyen a három egymást követő páros szám $2k - 2$, $2k$, $2k + 2$ ($k \\in \\mathbb{Z}$).
Összegük:
$$
(2k - 2) + 2k + (2k + 2) = 6k.
$$
Mivel $k$ egész szám, $6k$ osztható 6-tal. $\\blacksquare$`,
      },
    ],
    answer: `a) Hamis (ellenpélda: $12$); b) Igaz ($(2k-2) + 2k + (2k+2) = 6k$).`,
    scoring: [
      `a) 2 pont: 1 pont a helyes döntésért (hamis); 1 pont egy megfelelő ellenpéldáért (pl. $12$, $36$, $60$). *Indoklás/ellenpélda nélkül a „hamis” válasz legfeljebb 1 pontot ér.*`,
      `b) 2 pont: 1 pont a három egymást követő páros szám általános felírásáért (pl. $2k, 2k+2, 2k+4$ vagy $2k-2, 2k, 2k+2$); 1 pont az összeg $6k$ (vagy $6(k+1)$) alakú levezetéséért és az oszthatóság kimondásáért. *Konkrét számokra való kipróbálás 0 pontot ér.*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Oszthatóság és egyenlőtlenség (II. rész)',
    points: 10,
    levels: KOZEP,
    problem: `a) Bizonyítsd be, hogy bármely egész $n$ szám esetén $n^2 + n$ páros szám! (3 pont)
b) Bizonyítsd be, hogy bármely két páratlan egész szám négyzetének összege 4-gyel osztva 2 maradékot ad! (4 pont)
c) Igazold, hogy bármely valós $x$ esetén $2x^2 - 8x + 11 \\ge 3$! Mikor teljesül egyenlőség? (3 pont)`,
    steps: [
      { text: `**a)** Alakítsuk szorzattá: $n^2 + n = n(n + 1)$. Mivel $n$ és $n + 1$ két egymást követő egész szám, az egyik biztosan páros, ezért szorzatuk is páros. (Másképp esetszétválasztással: ha $n = 2k$, akkor $4k^2 + 2k$ páros; ha $n = 2k + 1$, akkor $(2k+1)^2 + (2k+1) = 4k^2 + 6k + 2$ páros.) $\\blacksquare$` },
      {
        text: `**b)** Legyen a két páratlan szám $2a + 1$ és $2b + 1$ ($a, b \\in \\mathbb{Z}$). Négyzeteik összege:
$$
(2a + 1)^2 + (2b + 1)^2 = (4a^2 + 4a + 1) + (4b^2 + 4b + 1) = 4(a^2 + a + b^2 + b) + 2.
$$
Mivel $a^2 + a + b^2 + b$ egész szám, az összeg 4-gyel osztva valóban 2 maradékot ad. $\\blacksquare$`,
      },
      {
        text: `**c)** Rendezzük a bal oldalt teljes négyzetté:
$$
2x^2 - 8x + 11 = 2(x^2 - 4x) + 11 = 2\\big((x - 2)^2 - 4\\big) + 11 = 2(x - 2)^2 + 3.
$$
Mivel minden valós $x$-re $(x - 2)^2 \\ge 0$, ezért $2(x - 2)^2 + 3 \\ge 3$. Egyenlőség pontosan $x = 2$ esetén teljesül. $\\blacksquare$`,
      },
    ],
    answer: `a) $n(n+1)$ páros; b) $4(a^2+a+b^2+b)+2$; c) $2(x-2)^2 + 3 \\ge 3$, egyenlőség $x = 2$-nél.`,
    scoring: [
      `a) 3 pont: 1 pont a szorzattá alakításért ($n(n+1)$) vagy a paritás szerinti esetszétválasztás elindításáért; 2 pont a hibátlan indoklásért.`,
      `b) 4 pont: 1 pont két **különböző** változós páratlan alak felírásáért ($2a+1$, $2b+1$); 1 pont a négyzetre emelésekért; 1 pont a 4 kiemeléséért ($4(a^2+a+b^2+b)+2$); 1 pont a 2 maradék kimondásáért. *Ha a vizsgázó mindkét számot $2k+1$-nek írja, legfeljebb 2 pontot kaphat.*`,
      `c) 3 pont: 1 pont a $2(x - 2)^2 + 3$ alakra hozásért (vagy $2(x-2)^2 \\ge 0$-ra rendezésért); 1 pont az egyenlőtlenség indoklásáért; 1 pont az $x = 2$ egyenlőségi eset megadásáért.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Teljes indukció és skatulyaelv',
    points: 14,
    levels: EMELT,
    problem: `a) Bizonyítsd be teljes indukcióval, hogy minden $n \\ge 1$ egész számra:
$$
1 \\cdot 2 + 2 \\cdot 3 + \\dots + n(n + 1) = \\frac{n(n + 1)(n + 2)}{3}. \\quad (6\\text{ pont})
$$
b) Bizonyítsd be teljes indukcióval, hogy minden $n \\ge 1$ egész számra $6 \\mid n^3 + 5n$! (4 pont)
c) Legalább hány kétjegyű pozitív egész számot kell kiválasztani ahhoz, hogy biztosan legyen köztük kettő, amelynek a számjegyei összege megegyezik? Válaszodat indokold! (4 pont)`,
    steps: [
      {
        text: `**a)**
- **Bázislépés ($n = 1$):** bal oldal $= 1 \\cdot 2 = 2$; jobb oldal $= \\frac{1 \\cdot 2 \\cdot 3}{3} = 2$. Igaz! ✓
- **Indukciós feltevés:** valamely $k \\ge 1$-re $1 \\cdot 2 + \\dots + k(k + 1) = \\frac{k(k + 1)(k + 2)}{3}$.
- **Indukciós lépés ($k \\Rightarrow k + 1$):**
$$
\\underbrace{1 \\cdot 2 + \\dots + k(k + 1)}_{=\\,\\frac{k(k+1)(k+2)}{3}} + (k + 1)(k + 2) = (k + 1)(k + 2)\\left(\\frac{k}{3} + 1\\right) = \\frac{(k + 1)(k + 2)(k + 3)}{3}.
$$
Ez pontosan az $n = k + 1$-re vonatkozó képlet. A teljes indukció elve szerint minden $n \\ge 1$-re igaz. $\\blacksquare$`,
      },
      {
        text: `**b)**
- **Bázislépés ($n = 1$):** $1^3 + 5 \\cdot 1 = 6$, és $6 \\mid 6$. ✓
- **Indukciós feltevés:** valamely $k \\ge 1$-re $6 \\mid k^3 + 5k$.
- **Indukciós lépés:**
$$
(k + 1)^3 + 5(k + 1) = k^3 + 3k^2 + 3k + 1 + 5k + 5 = (k^3 + 5k) + 3k(k + 1) + 6.
$$
Mivel $k(k + 1)$ két egymást követő egész szorzata, páros ($2 \\mid k(k + 1)$), így $6 \\mid 3k(k + 1)$. Az indukciós feltevés miatt $6 \\mid (k^3 + 5k)$, és $6 \\mid 6$, ezért az összeg osztható 6-tal. $\\blacksquare$`,
      },
      {
        text: `**c)** Egy kétjegyű pozitív egész szám ($10$-től $99$-ig) számjegyeinek összege legalább $1 + 0 = 1$ (pl. $10$) és legfeljebb $9 + 9 = 18$ (a $99$-nél), és minden köztes egész érték előfordul. Ez **18 lehetséges számjegyösszeg** (18 skatulya).
- Ha **19** számot választunk, a skatulyaelv szerint legalább kettőnek megegyezik a számjegyösszege.
- **18** szám még nem elég, mert választhatunk 18 különböző számjegyösszegű számot (pl. $10, 11, \\dots, 19, 29, 39, \\dots, 99$).`,
      },
    ],
    answer: `a)–b) teljes indukcióval igazolva; c) legalább 19 kétjegyű szám kell.`,
    scoring: [
      `a) 6 pont: 1 pont a bázislépés ($n = 1$) ellenőrzéséért; 1 pont az indukciós feltevés pontos kimondásáért; 1 pont a $k + 1$-es összeg felírásáért; 2 pont a helyes algebrai átalakításért (közös nevező / kiemelés); 1 pont a lezárásért.`,
      `b) 4 pont: 1 pont a bázislépésért ($n = 1$); 1 pont a $(k + 1)^3 + 5(k + 1) = (k^3 + 5k) + 3k(k + 1) + 6$ átírásért; 1 pont annak indoklásáért, hogy $2 \\mid k(k + 1) \\Rightarrow 6 \\mid 3k(k + 1)$; 1 pont a következtetésért.`,
      `c) 4 pont: 1 pont a legkisebb (1) és legnagyobb (18) számjegyösszeg meghatározásáért; 1 pont a 18 skatulya felismeréséért; 1 pont a 19-es válaszért (skatulyaelv); 1 pont annak igazolásáért, hogy 18 még nem elég (konkrét konstrukció vagy indoklás).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Indirekt bizonyítás és geometriai skatulyaelv',
    points: 16,
    levels: EMELT,
    problem: `a) Bizonyítsd be indirekt módon, hogy $\\sqrt{3}$ irracionális szám! (6 pont)
b) Az a) rész felhasználásával bizonyítsd be, hogy $\\sqrt{3} + 2$ is irracionális szám! (4 pont)
c) Egy 2 egység oldalú négyzetbe (határát is beleértve) 9 pontot helyezünk el. Bizonyítsd be, hogy van köztük három olyan pont, amelyek által meghatározott (esetleg elfajuló) háromszög területe legfeljebb $\\frac{1}{2}$ területegység! (6 pont)`,
    steps: [
      {
        text: `**a)** Tegyük fel indirekt, hogy $\\sqrt{3}$ racionális, azaz $\\sqrt{3} = \\frac{p}{q}$, ahol $p, q \\in \\mathbb{Z}^+$ és $(p; q) = 1$.
Négyzetre emelve és rendezve: $3q^2 = p^2$.
A bal oldal osztható 3-mal, így $3 \\mid p^2$. Mivel 3 prímszám, ebből következik, hogy $3 \\mid p$, azaz $p = 3k$ ($k \\in \\mathbb{Z}^+$).
Visszahelyettesítve: $3q^2 = 9k^2 \\Rightarrow q^2 = 3k^2$, tehát $3 \\mid q^2$, amiből $3 \\mid q$.
Ekkor $p$ és $q$ is osztható 3-mal, ami **ellentmond** annak, hogy $(p; q) = 1$. Tehát $\\sqrt{3}$ irracionális. $\\blacksquare$`,
      },
      {
        text: `**b)** Tegyük fel indirekt, hogy $\\sqrt{3} + 2 = r$ racionális szám ($r \\in \\mathbb{Q}$).
Ekkor $\\sqrt{3} = r - 2$. Mivel két racionális szám különbsége is racionális, $\\sqrt{3} \\in \\mathbb{Q}$ adódna, ami **ellentmond** az a) részben bizonyított állításnak. Tehát $\\sqrt{3} + 2$ irracionális. $\\blacksquare$`,
      },
      {
        text: `**c)** Osszuk fel a $2 \\times 2$-es négyzetet a középvonalaival **4 darab $1 \\times 1$-es kis négyzetre** (4 skatulya).`,
        figure: <PigeonholeSquare />,
      },
      {
        text: `Mivel $9 = 2 \\cdot 4 + 1$ pontot helyezünk el a 4 kis négyzetben, az **általánosított skatulyaelv** szerint legalább egy $1 \\times 1$-es kis négyzetben **legalább 3 pont** található.
Egy $1 \\times 1$-es négyzetbe eső három pont által meghatározott háromszög területe nem lehet nagyobb a kis négyzet területének felénél: a háromszöget tartalmazó, a négyzet oldalaival párhuzamos oldalú befoglaló téglalap területe legfeljebb $1 \\cdot 1 = 1$, a háromszög területe pedig ennek legfeljebb a fele, azaz $\\frac{1}{2}$ területegység. $\\blacksquare$`,
      },
    ],
    answer: `a)–b) indirekt bizonyítással igazolva; c) 4 db 1×1-es kis négyzetbe 9 pont → legalább 3 pont egy kis négyzetben → háromszög területe ≤ 1/2.`,
    scoring: [
      `a) 6 pont: 1 pont az indirekt feltevésért ($(p; q) = 1$ feltétellel!); 1 pont a $3q^2 = p^2$ egyenletért; 1 pont a $3 \\mid p$ következtetésért; 1 pont a $p = 3k$ behelyettesítésért és $q^2 = 3k^2$-ért; 1 pont a $3 \\mid q$ következtetésért; 1 pont az ellentmondás kimondásáért és a lezárásért.`,
      `b) 4 pont: 1 pont az indirekt feltevésért ($\\sqrt{3} + 2 = r \\in \\mathbb{Q}$); 1 pont a $\\sqrt{3} = r - 2$ átrendezésért; 1 pont annak kimondásáért, hogy két racionális szám különbsége racionális; 1 pont az a) résszel való ellentmondásért.`,
      `c) 6 pont: 2 pont a négyzet 4 darab $1 \\times 1$-es kis négyzetre osztásáért; 2 pont az általánosított skatulyaelv alkalmazásáért ($9 = 2 \\cdot 4 + 1 \\Rightarrow$ legalább 3 pont egy kis négyzetben); 2 pont annak igazolásáért, hogy az $1 \\times 1$-es négyzetben lévő 3 pont által alkotott háromszög területe legfeljebb $\\frac{1}{2}$.`,
    ],
  },
];
