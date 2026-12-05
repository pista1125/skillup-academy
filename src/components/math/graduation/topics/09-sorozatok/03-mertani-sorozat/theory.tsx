import type { GradLessonBlock, GradLevel } from '../../../types';
import { FencePost, JumpLine } from '../02-szamtani-sorozat/figures';
import { DepositTimeline, GeoPlot, GrowthBars, HalvingSquare, RatioChain } from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 9.3 Mértani sorozat – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const mertaniTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A mértani sorozat a középszintű érettségi **rendszeres szereplője**. Az I. részben 2–3 pontos rövid kérdésként jön: egy tag, a hányados vagy néhány tag összege. A II. részben **szöveges feladat** a keret: **növekedés vagy csökkenés** ugyanannyi százalékkal (kamatos kamat, értékcsökkenés, népesség, baktériumtenyészet), egyre alacsonyabbra pattogó labda. Ilyenkor neked kell észrevenned, hogy minden lépésben **ugyanazzal a számmal szorzunk**, és eldöntened, hogy a kérdés **egy tagra** vagy **az összegre** vonatkozik. Gyakran ugyanabban a feladatban **számtani sorozat** is szerepel, összehasonlításként.`,
    typicalTasks: [
      'Egy mértani sorozat második tagja 6, ötödik tagja 162. Mennyi a hányadosa és az első tagja?',
      'Mennyi az első 8 tag összege, ha $a_1 = 3$ és $q = 2$?',
      'Egy 4,2 millió Ft-os autó értéke évente 12%-kal csökken. Mennyit ér 5 év múlva?',
      'Legalább hány év alatt nő 2 millió Ft fölé egy 1,5 millió Ft-os betét évi 4%-os kamattal?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a mértani sorozat gyakran **más témakörrel együtt** jön: egyenletrendszer a tagokra, **paraméteres** feltétel, másodfokú egyenlet gyökei, logaritmusos egyenlőtlenség („hányadik tagtól…”). Jellegzetes a **rendszeres befizetés** (megtakarítás, törlesztés), ahol a pénzösszegek egy mértani sorozat tagjai, és a végösszeg az **összegképletből** jön. Bizonyítást is kérhetnek: az összegképletet (a szóbelin is tétel), vagy azt, hogy bizonyos kifejezések mértani sorozatot alkotnak.`,
    typicalTasks: [
      'Bizonyítsd be a mértani sorozat első $n$ tagjának összegére vonatkozó képletet!',
      'Valaki 10 éven át minden év elején 200 000 Ft-ot tesz be évi 5%-os kamatra. Mennyi pénze lesz a 10. év végén?',
      'Egy mértani sorozatban $a_2 + a_4 = 30$ és $a_3 + a_5 = 60$. Add meg az első tagot és a hányadost!',
      'Melyik $x$ esetén alkot mértani sorozatot (ebben a sorrendben) $x - 2$, $x + 1$ és $3x + 3$?',
    ],
  },
  {
    type: 'text',
    body: `Ha minden lépésben **ugyanazzal a számmal szorzunk**, mértani sorozatot kapunk. Ez a lecke a **hányadosról**, az **$n$-edik tag** és az **első $n$ tag összegének** képletéről szól, és arról, hogyan írható le velük a **százalékos változás** (kamatos kamat, értékcsökkenés). A felépítés szándékosan hasonlít a számtani sorozatéra (lásd 9.2): ahol ott **összeadtunk**, itt **szorzunk**; ahol ott **különbség** volt, itt **hányados** lesz.`,
  },

  // ── 1. Mi a mértani sorozat? ───────────────────────────────
  { type: 'section', title: 'Mi a mértani sorozat?' },
  {
    type: 'definition',
    term: 'Mértani sorozat',
    body: `Egy sorozat **mértani sorozat**, ha az első tagja nem $0$, és bármely tagjából a következőt **mindig ugyanazzal a $0$-tól különböző számmal szorozva** kapjuk. Ez az állandó szorzó a sorozat **hányadosa** (régiesen kvóciense), jele $q$:

$$
a_{n+1} = a_n \\cdot q, \\quad \\text{azaz} \\quad \\frac{a_{n+1}}{a_n} = q \\quad \\text{minden } n \\text{ pozitív egészre.}
$$

A hányados tehát **bármely tag és az előtte álló tag hányadosa** (a sorrend számít: a későbbit osztjuk a korábbival).`,
  },
  {
    type: 'text',
    body: `**Miért kell, hogy $a_1 \\ne 0$ és $q \\ne 0$?** Ha valamelyik tag $0$ lenne, onnantól minden tag $0$ lenne, és a $\\frac{a_{n+1}}{a_n}$ hányadosnak nem volna értelme (nullával nem osztunk). Ezért egy mértani sorozatnak **egyetlen tagja sem lehet $0$**. A $0, 0, 0, \\dots$ vagy az $5, 0, 0, \\dots$ sorozat tehát **nem** mértani.`,
  },
  {
    type: 'figure',
    figure: (
      <JumpLine
        from={0}
        to={17}
        tick={1}
        tickLabelEvery={2}
        terms={[
          { value: 1, label: 'a₁' },
          { value: 2, label: 'a₂' },
          { value: 4, label: 'a₃' },
          { value: 8, label: 'a₄' },
          { value: 16, label: 'a₅' },
        ]}
        jumps={[
          { from: 1, to: 2, label: '·2' },
          { from: 2, to: 4, label: '·2' },
          { from: 4, to: 8, label: '·2' },
          { from: 8, to: 16, label: '·2' },
        ]}
      />
    ),
    caption: 'Az $1, 2, 4, 8, 16$ sorozat: minden ugrás „$\\cdot 2$”, ezért az ugrások egyre **hosszabbak**. A számtani sorozatnál (9.2) az ugrások egyformák voltak.',
  },
  {
    type: 'rule',
    title: 'A hányados és a sorozat viselkedése',
    body: `Pozitív első tag esetén:
- $q > 1$: a sorozat **szigorúan növő** (pl. $3, 6, 12, 24, \\dots$, itt $q = 2$);
- $0 < q < 1$: a sorozat **szigorúan csökkenő**, a tagok pozitívak maradnak (pl. $80, 40, 20, 10, \\dots$, itt $q = \\frac{1}{2}$);
- $q = 1$: a sorozat **állandó** (pl. $7, 7, 7, \\dots$), ez is mértani sorozat;
- $q < 0$: a tagok előjele **váltakozik**, a sorozat nem monoton (pl. $2, -6, 18, -54, \\dots$, itt $q = -3$).

Negatív első tagnál a növő és a csökkenő szerepe megfordul: például a $-1$; $-2$; $-4$; … sorozat ($q = 2$) csökkenő.`,
  },
  {
    type: 'text',
    body: `**Ellenpéldák.** Az $1, 2, 4, 7, \\dots$ sorozatban a hányadosok $2$, $2$, $1{,}75$: nem állandók, ezért **nem** mértani sorozat (elég egyetlen eltérés). A $3, 7, 11, 15, \\dots$ sem az: itt a **különbség** állandó, ez számtani sorozat. A $q = 1$-es állandó sorozat (pl. $7, 7, 7$) viszont **egyszerre számtani és mértani** ($d = 0$, $q = 1$).`,
  },
  {
    type: 'tip',
    title: 'Képlettel megadott sorozat: mértani-e?',
    body: `Számold ki az $\\frac{a_{n+1}}{a_n}$ hányadost **általánosan**! Ha $n$-től független szám jön ki, a sorozat mértani, és ez a szám a hányados.
- $a_n = 5 \\cdot 2^n$: $\\;\\frac{a_{n+1}}{a_n} = \\frac{5 \\cdot 2^{n+1}}{5 \\cdot 2^n} = 2$, tehát mértani, $q = 2$ (és $a_1 = 10$).
- $a_n = n \\cdot 2^n$: $\\;\\frac{a_{n+1}}{a_n} = \\frac{2(n+1)}{n}$, ez függ $n$-től, tehát **nem** mértani.

Az első néhány tag hányadosa csak **gyanút** ad; a döntéshez az általános hányados kell.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Emelt kiegészítés.** Az $a_n = c \\cdot r^n$ alakú sorozatok ($c \\ne 0$, $r \\ne 0$) **pontosan** a mértani sorozatok: egyrészt $\\frac{a_{n+1}}{a_n} = r$ állandó; másrészt minden mértani sorozat $n$-edik tagja (lásd a következő szakaszt) $a_n = a_1 q^{n-1} = \\frac{a_1}{q}\\cdot q^n$, vagyis ilyen alakú. Pozitív $q$ esetén a mértani sorozat tehát egy **exponenciális függvény** leszűkítése a pozitív egészekre (lásd 8. témakör).`,
  },

  // ── 2. Az n-edik tag képlete ───────────────────────────────
  { type: 'section', title: 'Az n-edik tag képlete' },
  {
    type: 'text',
    body: `Ha ismered az első tagot és a hányadost, bármelyik tagot kiszámolhatod anélkül, hogy az összes előzőt felírnád. Nézd, hányszor szoroztunk $q$-val:

$$
a_2 = a_1 q, \\quad a_3 = a_1 q^2, \\quad a_4 = a_1 q^3, \\quad a_5 = a_1 q^4, \\; \\dots
$$

A $q$ kitevője mindig **eggyel kisebb**, mint a tag sorszáma. Ez ugyanaz a **kerítésoszlop-elv**, mint a számtani sorozatnál (9.2): az ötödik tagig **négy lépés** vezet, csak itt minden lépés egy **szorzás**, ezért a lépések száma a **kitevőbe** kerül.`,
  },
  {
    type: 'figure',
    figure: <FencePost gapLabel="·q" braceLabel="4 lépés: q⁴" />,
    caption: 'Az $a_1$-től az $a_5$-ig 4 lépés vezet, mindegyik $\\cdot q$: $a_5 = a_1 \\cdot q^4$.',
  },
  {
    type: 'rule',
    title: 'A mértani sorozat n-edik tagja',
    body: `$$
a_n = a_1 \\cdot q^{\\,n-1}
$$

*Szemléltetés:* ha $a_1 = 3$ és $q = 2$, akkor $a_{10} = 3 \\cdot 2^9 = 3 \\cdot 512 = 1536$. **Figyelj a műveleti sorrendre:** előbb hatványozunk, csak utána szorzunk; $3 \\cdot 2^9 \\ne 6^9$.`,
  },
  {
    type: 'text',
    body: `**Nem csak az első tagtól lehet indulni.** Az $a_k$-tól az $a_m$-ig $m - k$ lépés vezet, ezért

$$
a_m = a_k \\cdot q^{\\,m-k}.
$$

*Szemléltetés:* ha $a_4 = 40$ és $q = \\frac{1}{2}$, akkor $a_9 = 40 \\cdot \\left(\\frac{1}{2}\\right)^5 = \\frac{40}{32} = 1{,}25$. Visszafelé is működik: $a_2 = a_4 \\cdot q^{-2} = 40 \\cdot 4 = 160$ (visszafelé lépni **osztást** jelent).`,
  },
  {
    type: 'rule',
    title: 'A hányados két tetszőleges tagból',
    body: `Ha két tagot ismersz, $a_k$-t és $a_m$-et ($k < m$), akkor köztük $m - k$ szorzás-lépés van, ezért

$$
q^{\\,m-k} = \\frac{a_m}{a_k}.
$$

**Tagok hányadosa = $q$ a sorszámok különbségére emelve.** *Szemléltetés:* $a_3 = 12$ és $a_6 = 324$, ekkor $q^3 = \\frac{324}{12} = 27$, tehát $q = 3$, és $a_1 = \\frac{a_3}{q^2} = \\frac{12}{9} = \\frac{4}{3}$.`,
  },
  {
    type: 'text',
    body: `**Páros kitevőnél két megoldás van!** Ha $a_2 = 5$ és $a_6 = 405$, akkor $q^4 = 81$, és ennek **két** valós megoldása van: $q = 3$ és $q = -3$. Mindkettő jó mértani sorozatot ad:
- $q = 3$: $\\;\\frac{5}{3}, 5, 15, 45, 135, 405, \\dots$
- $q = -3$: $\\;-\\frac{5}{3}, 5, -15, 45, -135, 405, \\dots$

Ha a feladat nem zárja ki valamelyiket (pl. „**pozitív tagú** sorozat”), **mindkét esetet** végig kell számolni. Páratlan kitevőnél ($q^3 = 27$) csak egy valós megoldás van.`,
  },
  {
    type: 'figure',
    figure: (
      <RatioChain
        items={[
          { value: '5', name: 'a₂' },
          { value: '?', name: 'a₃', tone: 'muted' },
          { value: '?', name: 'a₄', tone: 'muted' },
          { value: '?', name: 'a₅', tone: 'muted' },
          { value: '405', name: 'a₆' },
        ]}
        braceLabel="4 lépés: q⁴ = 405 : 5 = 81"
      />
    ),
    caption: 'Az $a_2$-től az $a_6$-ig 4 szorzás-lépés vezet: $q^4 = 81$, ebből $q = 3$ **vagy** $q = -3$.',
  },
  {
    type: 'tip',
    title: 'Ellenőrizd a kitevőt!',
    body: `A képletben a $q$ kitevője mindig a **két sorszám különbsége**, sosem maga a sorszám. Gyors próba: $n = 1$-re a képletnek $a_1$-et kell adnia, és valóban $a_1 \\cdot q^0 = a_1$. Ha valaki $a_n = a_1 \\cdot q^n$-t ír, annál már $n = 1$-re is $a_1 q = a_2$ jönne ki.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy mértani sorozatban $a_1 = 2$ és $q = 3$. Mennyi $a_6$?`,
        options: ['$1458$', '$486$', '$17$'],
        correct: 1,
        feedback: `$a_6 = a_1 \\cdot q^5 = 2 \\cdot 243 = 486$. Az 1458 a „$q^6$” hiba (öt helyett hat lépés), a 17 pedig a számtani sorozat képlete ($2 + 5 \\cdot 3$): ott összeadunk, itt szorzunk.`,
      },
      {
        question: `Egy mértani sorozatban $a_3 = 4$ és $a_5 = 36$. Mennyi lehet a hányados?`,
        options: ['Csak $3$', '$3$ vagy $-3$', '$9$'],
        correct: 1,
        feedback: `$q^2 = \\frac{36}{4} = 9$, ennek két megoldása van: $q = 3$ és $q = -3$. Mindkettő jó sorozatot ad ($4, 12, 36$ és $4, -12, 36$). A 9 maga $q^2$, nem $q$.`,
      },
      {
        question: `Melyik sorozat mértani?`,
        options: ['$a_n = n^2$', '$a_n = 2n + 3$', '$a_n = 3 \\cdot 2^n$'],
        correct: 2,
        feedback: `$\\frac{a_{n+1}}{a_n} = \\frac{3 \\cdot 2^{n+1}}{3 \\cdot 2^n} = 2$, állandó, tehát mértani ($q = 2$). A $2n + 3$ számtani ($d = 2$), az $n^2$ hányadosai ($\\frac{(n+1)^2}{n^2}$) függnek $n$-től.`,
      },
    ],
  },

  // ── 3. A mértani közép tulajdonság ─────────────────────────
  { type: 'section', title: 'A mértani közép tulajdonság' },
  {
    type: 'text',
    body: `Két pozitív szám **mértani közepe** a szorzatuk négyzetgyöke: $\\sqrt{xy}$. A mértani sorozat innen kapta a nevét: **bármely tag (az elsőt kivéve) négyzete a két szomszédjának szorzata.** Ennek oka: $a_{n-1} = \\frac{a_n}{q}$ és $a_{n+1} = a_n \\cdot q$, így a szorzatukban a $\\frac{1}{q}$ és a $q$ kiesik: $a_{n-1} \\cdot a_{n+1} = a_n^2$.`,
  },
  {
    type: 'rule',
    title: 'Mértani közép tulajdonság',
    body: `$$
a_n^2 = a_{n-1} \\cdot a_{n+1} \\qquad (n \\ge 2)
$$

**Pozitív tagú** sorozatban ebből $a_n = \\sqrt{a_{n-1} \\cdot a_{n+1}}$: minden tag a két szomszédjának mértani közepe. Általánosabban: $a_n^2 = a_{n-k} \\cdot a_{n+k}$ (ha $n - k \\ge 1$).`,
  },
  {
    type: 'figure',
    figure: (
      <RatioChain
        items={[
          { value: '4', name: 'a₁' },
          { value: '?', name: 'a₂', tone: 'unknown' },
          { value: '25', name: 'a₃' },
        ]}
      />
    ),
    caption: 'Ha $4$, $a_2$, $25$ mértani sorozat, akkor $a_2^2 = 4 \\cdot 25 = 100$, tehát $a_2 = 10$ ($q = 2{,}5$) **vagy** $a_2 = -10$ ($q = -2{,}5$). Ha a tagok pozitívak, csak a $10$ jó.',
  },
  {
    type: 'rule',
    title: 'Mikor alkot három szám mértani sorozatot?',
    body: `Az $x$, $y$, $z$ számok (ebben a sorrendben) **akkor és csak akkor** alkotnak mértani sorozatot, ha **egyik sem $0$**, és

$$
y^2 = x \\cdot z.
$$

A „nem nulla” feltétel **nem hagyható el**: a $0, 0, 5$ számokra $0^2 = 0 \\cdot 5$ teljesül, mégsem mértani sorozat. Ha viszont $x, y, z \\ne 0$ és $y^2 = xz$, akkor $\\frac{y}{x} = \\frac{z}{y}$, vagyis a két hányados egyenlő. *Szemléltetés:* $2, -6, 18$: $(-6)^2 = 36 = 2 \\cdot 18$ ✓, $q = -3$.`,
  },
  {
    type: 'text',
    body: `**Szimmetrikus tagok.** Ha két tag sorszámainak összege ugyanannyi, a tagok **szorzata** is ugyanannyi: például $a_2 \\cdot a_8 = a_4 \\cdot a_6 = a_5^2$, mert mindegyik $a_1^2 q^8$. Általánosan: ha $p + r = s + t$, akkor $a_p \\cdot a_r = a_s \\cdot a_t$. (A számtani sorozatnál ugyanez a tagok **összegére** volt igaz.)`,
  },
  {
    type: 'tip',
    title: 'Három ismeretlen tag: írd fel szimmetrikusan!',
    body: `Ha egy mértani sorozat három szomszédos tagjáról van szó, és a **szorzatuk** adott, jelöld őket így: $\\frac{b}{q}$, $b$, $b q$. A szorzatuk $b^3$, tehát a középső tag azonnal kijön. *Szemléltetés:* ha három szomszédos tag szorzata $216$, a középső $\\sqrt[3]{216} = 6$.`,
  },

  // ── 4. Az első n tag összege ───────────────────────────────
  { type: 'section', title: 'Az első n tag összege' },
  {
    type: 'text',
    body: `Egy régi legenda szerint a sakkjáték feltalálója azt kérte jutalmul, hogy a sakktábla első mezőjére 1 búzaszemet tegyenek, a másodikra 2-t, a harmadikra 4-et, és így tovább, minden mezőre kétszer annyit, mint az előzőre. Az uralkodó kinevette a szerény kérést, amíg ki nem számolták: $1 + 2 + 4 + \\dots + 2^{63} = 2^{64} - 1 \\approx 1{,}8 \\cdot 10^{19}$ szem, ennyi búza a mai világtermés mellett is több mint ezer év alatt teremne meg.

Honnan jön a $2^{64} - 1$? Kicsiben: legyen $S = 1 + 2 + 4 + \\dots + 512$. **Szorozzuk meg $2$-vel**, és vonjuk ki az eredetiből:

$$
\\begin{aligned}
2S &= \\phantom{1 + {}} 2 + 4 + \\dots + 512 + 1024\\\\
S &= 1 + 2 + 4 + \\dots + 512
\\end{aligned}
$$

A különbségben a közös tagok kiesnek: $2S - S = 1024 - 1$, tehát $S = 1023$.`,
  },
  {
    type: 'rule',
    title: 'Az első n tag összege',
    body: `Ha $q \\ne 1$:

$$
S_n = a_1 \\cdot \\frac{q^n - 1}{q - 1}
$$

Ha $q = 1$, minden tag $a_1$, ezért $S_n = n \\cdot a_1$ (a képlet itt nem használható, mert a nevező $0$ lenne).

**Figyeld meg:** a kitevő itt **$n$**, a tagok száma (nem $n - 1$, mint az $n$-edik tag képletében). *Szemléltetés:* $a_1 = 3$, $q = 2$: $S_{10} = 3 \\cdot \\frac{2^{10} - 1}{2 - 1} = 3 \\cdot 1023 = 3069$.`,
  },
  {
    type: 'text',
    body: `**Mikor melyik alakot?**
- Ha $q > 1$, a fenti alak kényelmes, mert a számláló és a nevező is pozitív.
- Ha $0 < q < 1$, érdemes **mindkettőt $-1$-gyel bővíteni**: $S_n = a_1 \\cdot \\frac{1 - q^n}{1 - q}$. Így nem kell negatív számokkal bajlódni. *Szemléltetés:* $a_1 = 64$, $q = \\frac{1}{2}$: $S_6 = 64 \\cdot \\frac{1 - \\frac{1}{64}}{\\frac{1}{2}} = 128 \\cdot \\frac{63}{64} = 126$ (és valóban $64 + 32 + 16 + 8 + 4 + 2 = 126$).
- Ha $q < 0$, a hatványt **zárójelben** számold: $a_1 = 3$, $q = -2$: $S_5 = 3 \\cdot \\frac{(-2)^5 - 1}{-2 - 1} = 3 \\cdot \\frac{-33}{-3} = 33$ (ellenőrzés: $3 - 6 + 12 - 24 + 48 = 33$).

Az **$n$ mindig a tagok száma**, és az $a_1$ helyére az **összeadott rész első tagja** kerül. Az $a_4 + a_5 + \\dots + a_9$ összegben $9 - 4 + 1 = 6$ tag van, az első $a_4$: az összeg $a_4 \\cdot \\frac{q^6 - 1}{q - 1}$.`,
  },
  {
    type: 'figure',
    figure: <HalvingSquare steps={4} />,
    caption: 'Egy egységnyi négyzet felét, majd a maradék felét, és így tovább, beszínezzük: $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\frac{1}{16} = 1 - \\frac{1}{16} = \\frac{15}{16}$. Ez az $a_1 = q = \\frac{1}{2}$ sorozat $S_4$-e. Ha a felezést a végtelenségig folytatnánk, a maradék minden határon túl kicsi lenne – ennek pontos kezelése a végtelen mértani sor (9.5, emelt szint).',
  },
  {
    type: 'tip',
    title: 'Ellenőrzés kis n-re',
    body: `Ha nem vagy biztos a képletben, próbáld ki $n = 1$-re és $n = 2$-re: $S_1 = a_1 \\cdot \\frac{q - 1}{q - 1} = a_1$ ✓, és $S_2 = a_1 \\cdot \\frac{q^2 - 1}{q - 1} = a_1 (q + 1) = a_1 + a_1 q$ ✓. Ha a kitevőbe $n - 1$-et írnál, már $S_1$ is $0$ lenne.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi a $2 + 6 + 18 + \\dots$ mértani sorozat első 6 tagjának összege?`,
        options: ['$1456$', '$728$', '$486$'],
        correct: 1,
        feedback: `$S_6 = 2 \\cdot \\frac{3^6 - 1}{3 - 1} = 2 \\cdot \\frac{728}{2} = 728$. Az 1456-nál elmaradt a $(q - 1)$-gyel osztás, a 486 pedig csak a 6. tag ($a_6 = 2 \\cdot 3^5$).`,
      },
      {
        question: `Egy mértani sorozatban $a_1 = 5$ és $q = 1$. Mennyi $S_{12}$?`,
        options: ['$60$', 'Nem számolható ki, mert a nevező $0$', '$5$'],
        correct: 0,
        feedback: `$q = 1$ esetén minden tag $5$, így $S_{12} = 12 \\cdot 5 = 60$. A $\\frac{q^n - 1}{q - 1}$ képlet erre az esetre nem vonatkozik, de az összeg ettől még létezik.`,
      },
      {
        question: `Hány tag van az $a_3 + a_4 + \\dots + a_8$ összegben, és melyik az első?`,
        options: ['5 tag, az első $a_1$', '6 tag, az első $a_3$', '8 tag, az első $a_1$'],
        correct: 1,
        feedback: `$8 - 3 + 1 = 6$ tag, és az összeadott rész első tagja $a_3$: az összeg $a_3 \\cdot \\frac{q^6 - 1}{q - 1}$ (vagy $S_8 - S_2$).`,
      },
    ],
  },

  // ── 5. Ha az n az ismeretlen ───────────────────────────────
  { type: 'section', title: 'Ha az n az ismeretlen' },
  {
    type: 'text',
    body: `Sok feladat visszafelé kérdez: **hányadik** tag egy adott szám, **hányadik évben** lépi át az érték a határt, **hány** tagot kell összeadni. Ilyenkor a képletbe beírod, amit tudsz, és **$n$-re** oldod meg. Mivel $n$ a **kitevőben** van, ez **exponenciális egyenlet** (vagy egyenlőtlenség).

**Ha a jobb oldal „szép” hatvány:** az $a_1 = 3$, $q = 2$ sorozatnak hányadik tagja a $384$? $\\;3 \\cdot 2^{n-1} = 384 \\Rightarrow 2^{n-1} = 128 = 2^7 \\Rightarrow n - 1 = 7 \\Rightarrow n = 8$. Az $500$ viszont nem tagja: $2^{n-1} = \\frac{500}{3}$ nem a $2$ egész kitevős hatványa.`,
  },
  {
    type: 'text',
    body: `**Ha nem „szép” hatvány: logaritmus** (lásd 4. témakör). Az $a_1 = 5$, $q = 1{,}5$ sorozat hányadik tagja nagyobb először $1000$-nél?

$$
5 \\cdot 1{,}5^{\\,n-1} > 1000 \\;\\Rightarrow\\; 1{,}5^{\\,n-1} > 200 \\;\\Rightarrow\\; (n - 1)\\lg 1{,}5 > \\lg 200 \\;\\Rightarrow\\; n - 1 > \\frac{\\lg 200}{\\lg 1{,}5} \\approx 13{,}07.
$$

Mivel $n - 1$ egész, $n - 1 \\ge 14$, tehát **$n = 15$**. Ellenőrzés: $a_{14} = 5 \\cdot 1{,}5^{13} \\approx 973{,}1$ (még nem), $a_{15} \\approx 1459{,}6$ (már igen).`,
  },
  {
    type: 'rule',
    title: 'A megoldás értelmezése',
    body: `- $n$ csak **pozitív egész** lehet. Ha egyenlőtlenség a kérdés („először”, „legalább”), a válasz a feltételt teljesítő **legkisebb egész**, ami a logaritmusos tört értékéből általában **felfelé** kerekítéssel jön. Lefelé kerekíteni hiba: ott a feltétel még nem teljesül.
- **Ha $0 < q < 1$, akkor $\\lg q < 0$**, és a vele való osztás **megfordítja** az egyenlőtlenséget! Az $a_1 = 200$, $q = 0{,}8$ sorozat hányadik tagja kisebb először $1$-nél? $\\;0{,}8^{\\,n-1} < 0{,}005 \\Rightarrow (n-1)\\lg 0{,}8 < \\lg 0{,}005 \\Rightarrow n - 1 > \\frac{\\lg 0{,}005}{\\lg 0{,}8} \\approx 23{,}74$, tehát $n = 25$ ($a_{24} \\approx 1{,}18$, $a_{25} \\approx 0{,}94$).
- Mindig **ellenőrizd a két szomszédos $n$-re**: az egyiknél még nem, a másiknál már teljesül a feltétel.`,
  },
  {
    type: 'text',
    body: `**Összegre vonatkozó kérdés.** Az összegképletből is $q^n$-t fejezzük ki. Az $a_1 = 2$, $q = 3$ sorozat első hány tagjának összege haladja meg a $10\\,000$-et?

$$
2 \\cdot \\frac{3^n - 1}{3 - 1} > 10\\,000 \\;\\Rightarrow\\; 3^n > 10\\,001 \\;\\Rightarrow\\; n > \\frac{\\lg 10\\,001}{\\lg 3} \\approx 8{,}38.
$$

Tehát legalább **9 tag** kell: $S_8 = 6560$, $S_9 = 19\\,682$. (A számtani sorozatnál ugyanez a kérdés másodfokú egyenletre vezetett, itt exponenciálisra.)`,
  },
  {
    type: 'tip',
    title: 'Egy tag vagy az összeg?',
    body: `Szöveges feladatban ez a legfontosabb döntés, ugyanúgy, mint a 9.2-ben:
- „**Hányadik évben** lesz a betét több mint…?”, „milyen magasra pattan az **5. pattanás** után?” → **egy tag**: $a_n$.
- „**Összesen** mennyi…?”, „mekkora utat tesz meg **összesen** a labda?”, „hány **szem búza** van a táblán?” → **összeg**: $S_n$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az $a_1 = 3$, $q = 2$ sorozatnak hányadik tagja a $768$?`,
        options: ['A 8. tag', 'A 9. tag', 'Nem tagja'],
        correct: 1,
        feedback: `$3 \\cdot 2^{n-1} = 768 \\Rightarrow 2^{n-1} = 256 = 2^8 \\Rightarrow n = 9$. A 8 a kitevő ($n - 1$), nem a sorszám.`,
      },
      {
        question: `Egy betét évente 4%-kal nő. Az $1{,}04^n \\ge 1{,}5$ egyenlőtlenségből $n \\ge 10{,}34$ adódik. Legalább hány év kell ahhoz, hogy a betét a másfélszeresére nőjön?`,
        options: ['10 év', '11 év', '10,34 év'],
        correct: 1,
        feedback: `A legkisebb egész, amelyre teljesül: $11$ ($1{,}04^{10} \\approx 1{,}48$ még kevés, $1{,}04^{11} \\approx 1{,}54$ már elég). A 10-re való lefelé kerekítés a tipikus hiba; tört évet a kamatozás évenkénti jellege miatt nem adunk meg.`,
      },
      {
        question: `A $0{,}9^n < 0{,}5$ egyenlőtlenség megoldásában melyik lépés helyes?`,
        options: ['$n < \\frac{\\lg 0{,}5}{\\lg 0{,}9}$', '$n > \\frac{\\lg 0{,}9}{\\lg 0{,}5}$', '$n > \\frac{\\lg 0{,}5}{\\lg 0{,}9}$'],
        correct: 2,
        feedback: `$n \\lg 0{,}9 < \\lg 0{,}5$, és mivel $\\lg 0{,}9 < 0$, az osztáskor a reláció megfordul: $n > \\frac{\\lg 0{,}5}{\\lg 0{,}9} \\approx 6{,}58$, tehát $n \\ge 7$.`,
      },
    ],
  },

  // ── 6. Százalékos változás mint mértani sorozat ────────────
  { type: 'section', title: 'Százalékos változás mint mértani sorozat' },
  {
    type: 'text',
    body: `Ha egy mennyiség $p\\%$-kal **nő**, az új érték a régi $(100 + p)\\%$-a, vagyis a régit $1 + \\frac{p}{100}$-zal **szorozzuk**. Ha $p\\%$-kal **csökken**, a szorzó $1 - \\frac{p}{100}$. Ha ez a változás **minden évben (órában, hónapban) ugyanannyi százalék**, akkor az egymás utáni értékek **mértani sorozatot** alkotnak. Ilyen a **kamatos kamat**, az **értékcsökkenés**, a népesség vagy egy baktériumtenyészet növekedése, a radioaktív bomlás (lásd 7.3–7.4).`,
  },
  {
    type: 'rule',
    title: 'Állandó százalékos változás',
    body: `Ha a kezdeti érték $T_0$, és minden időszakban $p\\%$-os a változás, akkor $n$ időszak múlva

$$
T_n = T_0 \\cdot q^{\\,n}, \\qquad q = 1 + \\frac{p}{100} \\;\\text{(növekedés)}, \\quad q = 1 - \\frac{p}{100} \\;\\text{(csökkenés)}.
$$

**Indexelés:** itt a kezdőérték a **0.** időpont, ezért a kitevő maga az eltelt időszakok száma. Ha a kezdőértéket $a_1$-nek hívod, akkor az $n$-edik év végi érték az $a_{n+1}$ tag (kerítésoszlop!). Mindegy, melyiket választod, csak **következetesen**.`,
  },
  {
    type: 'text',
    body: `*Szemléltetés:*
- $1\\,500\\,000$ Ft évi 4%-os kamatos kamattal 5 év múlva: $1\\,500\\,000 \\cdot 1{,}04^5 \\approx 1\\,824\\,979$ Ft.
- Egy $6\\,000\\,000$ Ft-os autó értéke évente 15%-kal csökken; 4 év múlva: $6\\,000\\,000 \\cdot 0{,}85^4 \\approx 3\\,132\\,037$ Ft.`,
  },
  {
    type: 'figure',
    figure: (
      <GrowthBars
        values={[6000, 5100, 4335, 3684.75, 3132.04]}
        valueLabels={['6000', '5100', '4335', '3685', '3132']}
        labels={['most', '1 év', '2 év', '3 év', '4 év']}
        factorLabel="·0,85"
        unit="ezer Ft"
      />
    ),
    caption: 'Az autó értéke (ezer Ft-ban, kerekítve) évről évre $0{,}85$-szörösére változik. A csökkenés forintban egyre **kisebb** ($900$, $765$, $650$, …), mert mindig a **pillanatnyi** érték 15%-a vész el.',
  },
  {
    type: 'rule',
    title: 'A százalékok nem adódnak össze',
    body: `- **5 év alatt évi 4% nem 20%:** $1{,}04^5 \\approx 1{,}2167$, vagyis a növekedés kb. $21{,}67\\%$. A különbség a **kamat kamata**.
- **10% növekedés, majd 10% csökkenés nem hozza vissza az eredetit:** $1{,}1 \\cdot 0{,}9 = 0{,}99$, összesen 1% **csökkenés**.
- **Egyszerű kamat** (minden évben csak az eredeti összeg után jár kamat) **számtani** sorozatot ad; **kamatos kamat** (a kamat is kamatozik) **mértanit**. Ha a feladat nem mondja másként, az érettségin kamatos kamattal számolunk.`,
  },
  {
    type: 'text',
    body: `**Visszafelé is kérdezhetnek.**
- *Összesen hány százalék a változás?* Az autó 4 év alatt a $0{,}85^4 \\approx 0{,}522$-szeresére, vagyis kb. $52{,}2\\%$-ára esett vissza: az értékvesztés kb. $47{,}8\\%$.
- *Évi hány százalékos a változás?* Ha egy érték 10 év alatt a **kétszeresére** nőtt, akkor $q^{10} = 2$, $q = \\sqrt[10]{2} \\approx 1{,}0718$, vagyis kb. évi $7{,}18\\%$-os a növekedés.
- *Hány év alatt?* Ez a „Ha az n az ismeretlen” szakasz logaritmusos módszere.`,
  },
  {
    type: 'tip',
    title: 'Szorzó a szövegből',
    body: `„Óránként megduplázódik” → $q = 2$; „óránként 30%-kal nő” → $q = 1{,}3$; „évente a harmadával csökken” → $q = \\frac{2}{3}$; „minden pattanás után az előző magasság 60%-áig emelkedik” → $q = 0{,}6$ (ez nem csökkenési százalék, hanem **megmaradó** rész!). Mindig a **megmaradó / új rész arányát** keresd, az lesz a $q$.`,
  },

  // ── 7. A mértani sorozat grafikonja ────────────────────────
  { type: 'section', title: 'A mértani sorozat grafikonja' },
  {
    type: 'text',
    body: `Az $(n;\\,a_n)$ pontokat a koordináta-rendszerben ábrázolva pozitív $q$ esetén a pontok egy **exponenciális görbén** vannak, mert $a_n = a_1 q^{n-1} = \\frac{a_1}{q}\\cdot q^n$. Ez a lényeges különbség a számtani sorozathoz képest: ott a pontok **egyenesen** voltak (9.2), mert ott minden lépés ugyanannyit **ad hozzá**, itt ugyanannyiszorosára **szoroz**.`,
  },
  {
    type: 'figure',
    figure: <GeoPlot a1={2} q={2} count={6} yMin={0} yMax={70} yTick={10} arith={{ a1: 2, d: 3 }} />,
    caption: 'Az $a_1 = 2$, $q = 2$ mértani sorozat (körök) és az $a_1 = 2$, $d = 3$ számtani sorozat (négyzetek). Eleinte a számtani jár elöl ($5 > 4$), a 3. tagnál egyenlők ($8$), utána a mértani „elszalad”: $a_6 = 64$, szemben a $17$-tel.',
  },
  {
    type: 'rule',
    title: 'Mit látsz a grafikonon?',
    body: `- $q > 1$ (pozitív tagokkal): a pontok egyre **meredekebben** emelkednek; hosszú távon minden ilyen mértani sorozat lehagy minden számtani sorozatot.
- $0 < q < 1$: a pontok egyre **laposabban** süllyednek, egyre közelebb kerülnek a vízszintes tengelyhez, de **sosem érik el** (egyik tag sem $0$).
- $q < 0$: a pontok felváltva a tengely **fölött és alatt** vannak („cikcakk”).
- A pontokat **nem kötjük össze**: a sorozat csak a pozitív egészeken értelmezett. A szaggatott görbe csak segédvonal.`,
  },
  {
    type: 'figure',
    figure: <GeoPlot a1={16} q={-0.5} count={6} yMin={-12} yMax={18} yTick={4} />,
    caption: 'Az $a_1 = 16$, $q = -\\frac{1}{2}$ sorozat: $16, -8, 4, -2, 1, -\\frac{1}{2}$. Az előjel váltakozik, az abszolút érték feleződik.',
  },

  // ── 8. EMELT: a képletek bizonyítása ───────────────────────
  { type: 'section', title: 'A képletek bizonyítása', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten (és a szóbelin) a két képletet **bizonyítani** is kell tudni. Az $n$-edik tagnál a pontos eszköz a **teljes indukció** (ugyanúgy, mint a 9.2-ben), az összegnél a **$q$-val szorzás és kivonás** („teleszkópos” kiesés).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Tétel: az n-edik tag képlete (bizonyítás teljes indukcióval)',
    body: `**Állítás:** ha $(a_n)$ mértani sorozat $q$ hányadossal, akkor minden pozitív egész $n$-re $a_n = a_1 q^{n-1}$.

**1. lépés ($n = 1$):** $a_1 q^0 = a_1$, az állítás igaz.

**2. lépés (öröklődés):** tegyük fel, hogy valamely $k$-ra igaz: $a_k = a_1 q^{k-1}$. A definíció szerint $a_{k+1} = a_k \\cdot q$, ide az indukciós feltevést beírva
$$
a_{k+1} = a_1 q^{k-1} \\cdot q = a_1 q^{k} = a_1 q^{(k+1) - 1},
$$
vagyis az állítás $k + 1$-re is igaz. A teljes indukció elve szerint tehát minden pozitív egész $n$-re igaz. $\\blacksquare$`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Tétel: az első n tag összege (bizonyítás q-val szorzással)',
    body: `**Állítás:** ha $q \\ne 1$, akkor $S_n = a_1 \\cdot \\frac{q^n - 1}{q - 1}$.

Írjuk fel az összeget az $n$-edik tag képletével, és szorozzuk meg $q$-val:
$$
\\begin{aligned}
S_n &= a_1 + a_1 q + a_1 q^2 + \\dots + a_1 q^{n-1},\\\\
q S_n &= \\phantom{a_1 + {}} a_1 q + a_1 q^2 + \\dots + a_1 q^{n-1} + a_1 q^n.
\\end{aligned}
$$
A második sorból kivonva az elsőt, a közös tagok **kiesnek**:
$$
q S_n - S_n = a_1 q^n - a_1, \\quad\\text{azaz}\\quad (q - 1)\\,S_n = a_1 (q^n - 1).
$$
Mivel $q \\ne 1$, oszthatunk $(q - 1)$-gyel, és kapjuk az állítást. $\\blacksquare$`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szóbeli tétel: mire figyelj?',
    body: `A tétel kimondásában a **$q \\ne 1$ feltétel** kötelező (az osztás miatt), és a $q = 1$ esetet külön meg kell említeni ($S_n = n a_1$). Az összegképlet teljes indukcióval is igazolható ($S_{k+1} = S_k + a_1 q^k$ felhasználásával), de a $q$-val szorzás rövidebb. A bizonyítás lényege az azonosság: $q^n - 1 = (q - 1)(q^{n-1} + q^{n-2} + \\dots + q + 1)$.`,
  },

  // ── 9. EMELT: monotonitás és előjel ────────────────────────
  { type: 'section', title: 'Monotonitás és előjel', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `A monotonitást a szomszédos tagok különbségének előjele dönti el:

$$
a_{n+1} - a_n = a_n (q - 1) = a_1 \\cdot q^{n-1} \\cdot (q - 1).
$$

Ha $q > 0$, a $q^{n-1}$ pozitív, így az előjelet **$a_1$ és $(q - 1)$ előjele** határozza meg. Ha $q < 0$, a $q^{n-1}$ előjele váltakozik, ezért a különbség is: a sorozat **nem monoton**.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A mértani sorozat monotonitása',
    body: `| | $0 < q < 1$ | $q = 1$ | $q > 1$ | $q < 0$ |
|---|---|---|---|---|
| $a_1 > 0$ | szigorúan csökkenő | állandó | szigorúan növő | nem monoton |
| $a_1 < 0$ | szigorúan növő | állandó | szigorúan csökkenő | nem monoton |

*Szemléltetés:* $a_1 = -3$, $q = 2$: $-3, -6, -12, \\dots$ **csökkenő**; $a_1 = -81$, $q = \\frac{1}{3}$: $-81, -27, -9, \\dots$ **növő** (alulról közelít a $0$-hoz).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Képlettel adott sorozat monotonitása',
    body: `Hozd $a_n = a_1 q^{n-1}$ alakra, és olvasd le $a_1$-et és $q$-t! Például $a_n = -5 \\cdot 0{,}8^n$: itt $a_1 = -4$, $q = 0{,}8$, tehát a táblázat szerint **szigorúan növő**. Korlátosság: ha $|q| < 1$, a tagok abszolút értéke $0$-hoz tart (9.5); ha $|q| > 1$, a sorozat nem korlátos.`,
  },

  // ── 10. EMELT: számtani és mértani közép ───────────────────
  { type: 'section', title: 'A számtani és a mértani közép kapcsolata', levels: EMELT },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két nemnegatív szám közepei',
    body: `Ha $a, b \\ge 0$, akkor
$$
\\sqrt{ab} \\le \\frac{a + b}{2},
$$
és egyenlőség **akkor és csak akkor** van, ha $a = b$. *Bizonyítás:* $\\left(\\sqrt{a} - \\sqrt{b}\\right)^2 \\ge 0$, kibontva $a - 2\\sqrt{ab} + b \\ge 0$, ami átrendezve az állítás; egyenlőség pontosan $\\sqrt{a} = \\sqrt{b}$ esetén. (A közepek közötti egyenlőtlenségeket részletesen a 6.8 tárgyalja.)`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Következmény a sorozatokra.** Pozitív tagú mértani sorozatban minden tag a szomszédjai **mértani** közepe, ezért
$$
a_n = \\sqrt{a_{n-1} a_{n+1}} \\le \\frac{a_{n-1} + a_{n+1}}{2}, \\quad\\text{azaz}\\quad a_{n-1} + a_{n+1} \\ge 2a_n,
$$
egyenlőség csak $q = 1$ esetén. *Szemléltetés:* $4, 6, 9$ ($q = 1{,}5$): $6 \\le \\frac{4 + 9}{2} = 6{,}5$.

**Ha három pozitív szám egyszerre számtani és mértani sorozat**, akkor a középső a két szélső számtani és mértani közepe is: $\\frac{x + z}{2} = \\sqrt{xz}$, ez pedig csak $x = z$ esetén lehet. Tehát **mindhárom szám egyenlő** (lásd 9.4).`,
  },

  // ── 11. EMELT: rendszeres befizetés ────────────────────────
  { type: 'section', title: 'Rendszeres befizetés, megtakarítás', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Valaki 10 éven át **minden év elején** $200\\,000$ Ft-ot tesz egy számlára, amely évi 5%-os kamatos kamatot fizet. Mennyi lesz a számlán a 10. év végén?

**Kulcs: minden befizetés más ideig kamatozik.** Az első befizetés 10 évig, ezért $200\\,000 \\cdot 1{,}05^{10}$ lesz belőle; a második 9 évig: $200\\,000 \\cdot 1{,}05^{9}$; …; az utolsó csak 1 évig: $200\\,000 \\cdot 1{,}05$.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: (
      <DepositTimeline
        years={10}
        rows={[
          { start: 1, label: '·1,05¹⁰' },
          { start: 2, label: '·1,05⁹' },
          { start: 3, label: '·1,05⁸' },
          'dots',
          { start: 9, label: '·1,05²' },
          { start: 10, label: '·1,05¹' },
        ]}
      />
    ),
    caption: 'Minden befizetés (pont) a 10. év végéig kamatozik (nyíl); a jobb oldali szorzó azt mutatja, hány évnyi kamat jár rá.',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `A végösszeg egy mértani sorozat összege ($a_1 = 200\\,000 \\cdot 1{,}05$, $q = 1{,}05$, $n = 10$):

$$
200\\,000 \\cdot \\left(1{,}05 + 1{,}05^2 + \\dots + 1{,}05^{10}\\right) = 200\\,000 \\cdot 1{,}05 \\cdot \\frac{1{,}05^{10} - 1}{1{,}05 - 1} \\approx 2\\,641\\,357 \\text{ Ft}.
$$

A befizetett pénz $2\\,000\\,000$ Ft, a kamat tehát kb. $641\\,357$ Ft.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Rendszeres befizetés végösszege',
    body: `Ha $n$ időszakon át minden időszakban $B$ összeget fizetünk be, és az időszaki kamattényező $q = 1 + \\frac{p}{100}$, akkor az utolsó időszak végén
- **időszak eleji** befizetésnél: $\\;B \\cdot q \\cdot \\frac{q^n - 1}{q - 1}$;
- **időszak végi** befizetésnél (az utolsó befizetés már nem kamatozik): $\\;B \\cdot \\frac{q^n - 1}{q - 1}$. A fenti példában ez kb. $2\\,515\\,579$ Ft lenne.

**Ne magold be:** rajzold fel az idővonalat, és számold meg, melyik befizetés **hány időszakig** kamatozik. A legrövidebb és a leghosszabb kamatozási idő adja a sorozat első és utolsó tagját.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Hiteltörlesztés** (lásd 7.4) ugyanezzel a gondolattal: a felvett $A$ összeg $n$ év alatt $A q^n$-re nőne, a minden év végén befizetett $B$ részletek pedig együtt $B \\cdot \\frac{q^n - 1}{q - 1}$-re. A hitel akkor fizethető vissza, ha a kettő egyenlő. *Szemléltetés:* $1\\,000\\,000$ Ft, évi 8%, 5 egyenlő éves részlet: $B = \\frac{1\\,000\\,000 \\cdot 1{,}08^5 \\cdot 0{,}08}{1{,}08^5 - 1} \\approx 250\\,456$ Ft.`,
  },

  // ── 12. EMELT: paraméteres feladatok, egyenletrendszerek ───
  { type: 'section', title: 'Paraméteres feladatok, egyenletrendszerek', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `**Két feltétel → $a_1$ és $q$.** Írj fel minden feltételt $a_1$-gyel és $q$-val, majd **oszd el** a két egyenletet egymással: az $a_1$ kiesik.

*Szemléltetés:* $a_2 + a_4 = 30$ és $a_3 + a_5 = 60$. Ekkor $a_1 q (1 + q^2) = 30$ és $a_1 q^2 (1 + q^2) = 60$. A második egyenletet az elsővel osztva (az első bal oldala $30 \\ne 0$, tehát szabad osztani) $q = 2$, majd $a_1 \\cdot 2 \\cdot 5 = 30$, $a_1 = 3$. Ellenőrzés: $6 + 24 = 30$, $12 + 48 = 60$ ✓.

Ha két tagot ismersz, a hányados páros kitevőnél kétféle lehet: $a_2 = 6$, $a_4 = 24$ esetén $q^2 = 4$, $q = \\pm 2$, és $a_1 = \\pm 3$ – **két sorozat**.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Paraméter a tagokban.** Melyik $x$ esetén alkot mértani sorozatot (ebben a sorrendben) $x - 2$, $x + 1$, $3x + 3$? A feltétel: $(x + 1)^2 = (x - 2)(3x + 3) = 3(x - 2)(x + 1)$. Rendezve $(x + 1)\\big[(x + 1) - 3(x - 2)\\big] = 0$, azaz $(x + 1)(7 - 2x) = 0$, így $x = -1$ vagy $x = 3{,}5$.
- $x = -1$: a számok $-3, 0, 0$ – **nulla van köztük, nem mértani sorozat**, elvetjük!
- $x = 3{,}5$: a számok $1{,}5$; $4{,}5$; $13{,}5$ – mértani sorozat, $q = 3$ ✓.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Minden gyököt ellenőrizz!',
    body: `Az $y^2 = xz$ feltétel szükséges, de **nem elégséges**: a nullát tartalmazó számhármasok is kielégítik. Ezért minden kapott paramétert írj vissza, és nézd meg: nincs-e **nulla** tag, teljesül-e a feladat többi feltétele (pozitív tagok, növekvő sorozat, egész sorszám). Egyenlet osztásakor pedig mindig indokold, hogy **nem nullával** osztasz.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Milyen az $a_1 = -2$, $q = 3$ mértani sorozat?`,
        levels: EMELT,
        options: ['Szigorúan növő', 'Szigorúan csökkenő', 'Nem monoton'],
        correct: 1,
        feedback: `$-2, -6, -18, \\dots$: a tagok egyre kisebbek. A táblázat szerint $a_1 < 0$ és $q > 1$ esetén a sorozat szigorúan csökkenő; a „$q > 1$ → növő” csak pozitív első tagra igaz.`,
      },
      {
        question: `4 éven át minden év elején $100\\,000$ Ft-ot teszünk be évi 3%-os kamatra. Melyik kifejezés adja a 4. év végi összeget?`,
        levels: EMELT,
        options: ['$100\\,000 \\cdot \\frac{1{,}03^4 - 1}{0{,}03}$', '$400\\,000 \\cdot 1{,}03^4$', '$100\\,000 \\cdot 1{,}03 \\cdot \\frac{1{,}03^4 - 1}{0{,}03}$'],
        correct: 2,
        feedback: `Az első befizetés 4, az utolsó 1 évig kamatozik: $100\\,000(1{,}03 + \\dots + 1{,}03^4) \\approx 430\\,914$ Ft. Az első opció az év végi befizetésé, a második úgy számol, mintha mind a négy befizetés 4 évig kamatozna.`,
      },
      {
        question: `Az összegképlet bizonyításában mivel egyenlő $q S_n - S_n$?`,
        levels: EMELT,
        options: ['$a_1 q^n - a_1$', '$a_1 q^{n+1} - a_1$', '$a_1 q^n - a_1 q$'],
        correct: 0,
        feedback: `$q S_n = a_1 q + \\dots + a_1 q^n$, $S_n = a_1 + a_1 q + \\dots + a_1 q^{n-1}$; a különbségben csak $a_1 q^n$ és $-a_1$ marad.`,
      },
      {
        question: `Három pozitív szám ebben a sorrendben számtani és mértani sorozatot is alkot. Mit mondhatunk róluk?`,
        levels: EMELT,
        options: ['Mindhárom egyenlő', 'A középső a legnagyobb', 'Ilyen számhármas nincs'],
        correct: 0,
        feedback: `A középső egyszerre $\\frac{x + z}{2}$ és $\\sqrt{xz}$, a két közép pedig csak $x = z$ esetén egyenlő. Így $x = y = z$ (pl. $5, 5, 5$: $d = 0$, $q = 1$).`,
      },
    ],
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Mértani sorozat:** bármely tagból a következőt ugyanazzal a $q \\ne 0$ számmal (a **hányadossal**) szorozva kapjuk: $\\frac{a_{n+1}}{a_n} = q$. Egyik tag sem lehet $0$.`,
      `**$n$-edik tag:** $a_n = a_1 \\cdot q^{n-1}$, általánosan $a_m = a_k \\cdot q^{m-k}$. A kitevő a lépések száma (kerítésoszlop).`,
      `**Hányados két tagból:** $q^{m-k} = \\frac{a_m}{a_k}$; **páros kitevőnél két megoldás** ($\\pm$), mindkettőt végig kell vizsgálni.`,
      `**Mértani közép:** $a_n^2 = a_{n-1} \\cdot a_{n+1}$; az $x, y, z$ számok akkor és csak akkor alkotnak mértani sorozatot, ha egyik sem $0$ és $y^2 = xz$.`,
      `**Összeg:** $S_n = a_1 \\cdot \\frac{q^n - 1}{q - 1}$ ($q \\ne 1$), $0 < q < 1$ esetén kényelmesebb $a_1 \\cdot \\frac{1 - q^n}{1 - q}$; $q = 1$ esetén $S_n = n \\cdot a_1$.`,
      `**Ha $n$ az ismeretlen:** $q^n = c$ alakra hozás, logaritmus; $n$ pozitív egész, a legkisebb megfelelő egész a válasz (általában felfelé kerekítés). $0 < q < 1$ esetén $\\lg q < 0$, az egyenlőtlenség megfordul.`,
      `**Százalékos változás:** $T_n = T_0 \\cdot q^n$, $q = 1 \\pm \\frac{p}{100}$; a százalékok **nem adódnak össze** ($1{,}04^5 \\ne 1{,}2$).`,
      `**Grafikon:** pozitív $q$ esetén a pontok exponenciális görbén vannak (nem egyenesen), de nem kötjük össze őket; $q < 0$ esetén az előjel váltakozik.`,
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Bizonyítások:** az $n$-edik tag képlete teljes indukcióval; az összegképlet $q S_n - S_n = a_1 q^n - a_1$ alapján, a $q \\ne 1$ feltétellel.`,
      `**Monotonitás:** $a_{n+1} - a_n = a_1 q^{n-1}(q - 1)$; $q < 0$ esetén nem monoton, $q > 0$ esetén $a_1$ és $q - 1$ előjele dönt.`,
      `**Közepek:** $\\sqrt{ab} \\le \\frac{a + b}{2}$; pozitív mértani sorozatban $a_{n-1} + a_{n+1} \\ge 2a_n$; ami egyszerre számtani és mértani, az állandó.`,
      `**Rendszeres befizetés:** időszak eleji befizetésnél $B q \\frac{q^n - 1}{q - 1}$, időszak véginél $B \\frac{q^n - 1}{q - 1}$; idővonallal ellenőrizd a kitevőket.`,
      `**Egyenletrendszer, paraméter:** a feltételek hányadosából kiesik $a_1$; minden gyököt vissza kell írni (nulla tag, előjel, további feltételek).`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák az egyszerűtől az érettségi szintig, tipikus hibákkal és a javítási útmutató szerint pontozott érettségi feladatokkal.`,
  },
];
