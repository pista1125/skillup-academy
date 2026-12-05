import type { GradLessonBlock, GradLevel } from '../../../types';
import { FencePost, GaussPairing, JumpLine, SequencePlot, SumBars, SumPlot } from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 9.2 Számtani sorozat – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const szamtaniTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A számtani sorozat a középszintű érettségi **állandó szereplője**. Az I. részben 2–3 pontos rövid kérdésként jön: add meg egy tagot, a differenciát vagy néhány tag összegét. A II. részben **szöveges feladat** a keret: sorok egy nézőtéren, napról napra növő edzésidő, havonta azonos összeggel növő megtakarítás. Ilyenkor neked kell észrevenned, hogy számtani sorozatról van szó, és eldöntened, hogy a kérdés **egy tagra** vagy **az összegre** vonatkozik. Gyakran ugyanabban a feladatban mértani sorozat is szerepel.`,
    typicalTasks: [
      'Egy számtani sorozat 3. tagja 14, a 8. tagja 29. Mennyi a differenciája és az első tagja?',
      'Mennyi az első 20 tag összege, ha $a_1 = 5$ és $d = 3$?',
      'Egy nézőtéren az első sorban 18 szék van, minden további sorban 2-vel több. Hány szék van összesen a 24 sorban?',
      'Hányadik napon fut először legalább 10 km-t, és hány nap alatt fut összesen legalább 100 km-t?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a számtani sorozat ritkán áll egyedül: **paraméteres feltétel**, **másodfokú egyenlet** gyökei, egy háromszög szögei vagy oldalai, esetleg **szélsőérték** kapcsolódik hozzá. Bizonyítást is kérhetnek: az $n$-edik tag vagy az összeg képletét (a szóbelin is tétel), vagy azt, hogy bizonyos kifejezések számtani sorozatot alkotnak. Gyakori az **összegből a tag** ($a_n = S_n - S_{n-1}$) és az **adott tulajdonságú számok összege** (pl. a 7-tel osztható háromjegyű számoké).`,
    typicalTasks: [
      'Egy sorozat első $n$ tagjának összege $S_n = 3n^2 - 5n$. Bizonyítsd be, hogy a sorozat számtani!',
      'Egy csökkenő számtani sorozatban $a_1 = 61$, $d = -4$. Legfeljebb mekkora lehet az első $n$ tag összege?',
      'Melyik $c$ esetén alkotnak számtani sorozatot az $x^2 - 9x + c = 0$ gyökei és a 12?',
      'Bizonyítsd be: ha $a$, $b$, $c$ számtani sorozat, akkor $a^2 - bc$, $b^2 - ac$, $c^2 - ab$ is az!',
    ],
  },
  {
    type: 'text',
    body: `Ha minden lépésben **ugyanannyit** adunk hozzá egy számhoz, számtani sorozatot kapunk. Ez a lecke a **differenciáról**, az **$n$-edik tag** és az **első $n$ tag összegének** képletéről szól: mit jelentenek, **miért** igazak, és **mikor** melyiket érdemes használni. A sorozat fogalmát (függvény a pozitív egészeken, megadás képlettel és rekurzióval) részletesen a 9.1 altéma tárgyalja.`,
  },

  // ── 1. Mi a számtani sorozat? ──────────────────────────────
  { type: 'section', title: 'Mi a számtani sorozat?' },
  {
    type: 'text',
    body: `A **sorozat** olyan függvény, amely minden pozitív egész számhoz ($n = 1, 2, 3, \\dots$) hozzárendel egy számot. Az $n$-hez rendelt szám a sorozat **$n$-edik tagja**, jele $a_n$. Itt két dolgot kell **mindig** szétválasztani:
- $n$ a **sorszám** (hányadik tag): csak pozitív egész lehet;
- $a_n$ maga a **tag** (az érték): bármilyen valós szám lehet.

Például a $3, 7, 11, 15, \\dots$ sorozatban $a_4 = 15$: a **negyedik** tag értéke 15.`,
  },
  {
    type: 'definition',
    term: 'Számtani sorozat',
    body: `Egy sorozat **számtani sorozat**, ha bármely tagjából a következőt **mindig ugyanannak a számnak** a hozzáadásával kapjuk. Ez az állandó szám a sorozat **differenciája**, jele $d$:

$$
a_{n+1} - a_n = d \\quad \\text{minden } n \\text{ pozitív egészre.}
$$

A differencia tehát **bármely tag és az előtte álló tag különbsége** (a sorrend számít: a későbbiből vonjuk ki a korábbit).`,
  },
  {
    type: 'rule',
    title: 'A differencia előjele',
    body: `- $d > 0$: a sorozat **szigorúan növő** (pl. $3, 7, 11, 15, \\dots$, itt $d = 4$);
- $d < 0$: a sorozat **szigorúan csökkenő** (pl. $20, 17, 14, 11, \\dots$, itt $d = -3$);
- $d = 0$: a sorozat **állandó** (pl. $5, 5, 5, \\dots$), ez is számtani sorozat.`,
  },
  {
    type: 'text',
    body: `**Ellenpéldák.** Az $1, 4, 9, 16, \\dots$ (négyzetszámok) sorozatban a különbségek $3, 5, 7, \\dots$, nem állandók, ezért **nem** számtani sorozat. A $2, 4, 8, 16, \\dots$ sem az: itt nem a különbség, hanem a **hányados** állandó, ez **mértani** sorozat (9.3). Ha egy sorozatban akár csak **egyetlen** különbség eltér a többitől, a sorozat már nem számtani.`,
  },
  {
    type: 'tip',
    title: 'Képlettel megadott sorozat: számtani-e?',
    body: `Számold ki az $a_{n+1} - a_n$ különbséget **általánosan**! Ha $n$-től független szám jön ki, a sorozat számtani, és ez a szám a differencia.
- $a_n = 3n - 7$: $\\;a_{n+1} - a_n = 3(n+1) - 7 - (3n - 7) = 3$, tehát számtani, $d = 3$.
- $a_n = n^2$: $\\;a_{n+1} - a_n = 2n + 1$, ez függ $n$-től, tehát **nem** számtani.

Az első néhány tag kiszámolása csak **gyanút** ad; a döntéshez az általános különbség kell.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Emelt kiegészítés.** Az $a_n = pn + q$ alakú sorozatok ($p$, $q$ valós számok) **pontosan** a számtani sorozatok: egyrészt $a_{n+1} - a_n = p$ állandó; másrészt minden számtani sorozat $n$-edik tagja (lásd a következő szakaszt) $a_n = a_1 + (n-1)d = dn + (a_1 - d)$, vagyis ilyen alakú, $p = d$ és $q = a_1 - d$ választással. A számtani sorozat tehát egy **lineáris függvény** leszűkítése a pozitív egészekre.`,
  },

  // ── 2. Az n-edik tag képlete ───────────────────────────────
  { type: 'section', title: 'Az n-edik tag képlete' },
  {
    type: 'text',
    body: `Ha ismered az első tagot és a differenciát, bármelyik tagot kiszámolhatod anélkül, hogy az összes előzőt felírnád. Nézd, hányszor adtuk hozzá a $d$-t:

$$
a_2 = a_1 + d, \\quad a_3 = a_1 + 2d, \\quad a_4 = a_1 + 3d, \\quad a_5 = a_1 + 4d, \\; \\dots
$$

A $d$ szorzója mindig **eggyel kisebb**, mint a tag sorszáma. Az ötödik tagig ugyanis csak **négy lépés** vezet: az első tagtól a másodikig, a másodiktól a harmadikig, és így tovább. Ez a **kerítésoszlop-elv**: 5 oszlop között 4 rés van.`,
  },
  {
    type: 'figure',
    figure: <FencePost />,
    caption: 'Az $a_1$-től az $a_5$-ig 4 lépés vezet, mindegyik $+d$: $a_5 = a_1 + 4d$.',
  },
  {
    type: 'rule',
    title: 'A számtani sorozat n-edik tagja',
    body: `$$
a_n = a_1 + (n-1)\\cdot d
$$

*Szemléltetés:* ha $a_1 = 3$ és $d = 4$, akkor $a_{10} = 3 + 9 \\cdot 4 = 39$.`,
  },
  {
    type: 'text',
    body: `**Nem csak az első tagtól lehet indulni.** Ugyanez a gondolat bármely két tagra működik: az $a_k$-tól az $a_n$-ig $n - k$ lépés vezet, ezért

$$
a_n = a_k + (n-k)\\cdot d.
$$

*Szemléltetés:* ha $a_5 = 20$ és $d = 3$, akkor $a_{12} = 20 + 7 \\cdot 3 = 41$; nem kell előbb $a_1$-et kiszámolni. A képlet visszafelé is jó: $a_2 = a_5 + (2 - 5)\\cdot 3 = 20 - 9 = 11$.`,
  },
  {
    type: 'rule',
    title: 'A differencia két tetszőleges tagból',
    body: `Ha két tagot ismersz, $a_k$-t és $a_m$-et, akkor köztük $m - k$ lépés van, ezért

$$
d = \\frac{a_m - a_k}{m - k}.
$$

**Tagok különbsége osztva a sorszámok különbségével.** *Szemléltetés:* $a_4 = 10$ és $a_9 = 25$, ekkor $d = \\frac{25 - 10}{9 - 4} = \\frac{15}{5} = 3$, és $a_1 = a_4 - 3d = 1$.`,
  },
  {
    type: 'figure',
    figure: (
      <JumpLine
        from={0}
        to={28}
        tick={1}
        tickLabelEvery={4}
        terms={[
          { value: 10, label: 'a₄ = 10' },
          { value: 25, label: 'a₉ = 25' },
          { value: 13, label: '', tone: 'muted' },
          { value: 16, label: '', tone: 'muted' },
          { value: 19, label: '', tone: 'muted' },
          { value: 22, label: '', tone: 'muted' },
        ]}
        jumps={[
          { from: 10, to: 13, label: 'd' },
          { from: 13, to: 16, label: 'd' },
          { from: 16, to: 19, label: 'd' },
          { from: 19, to: 22, label: 'd' },
          { from: 22, to: 25, label: 'd' },
        ]}
      />
    ),
    caption: 'Az $a_4$-től az $a_9$-ig 5 egyforma lépés vezet: $5d = 15$, tehát $d = 3$.',
  },
  {
    type: 'tip',
    title: 'Ellenőrizd a „lépésszámot”',
    body: `A képletben a $d$ szorzója mindig a **két sorszám különbsége**, sosem maga a sorszám. Gyors próba: $n = 1$-re a képletnek $a_1$-et kell adnia, és valóban $a_1 + 0 \\cdot d = a_1$. Ha valaki $a_n = a_1 + n \\cdot d$-t ír, annál már $n = 1$-re is $a_1 + d = a_2$ jönne ki.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy számtani sorozatban $a_1 = 6$ és $d = 5$. Mennyi $a_{20}$?`,
        options: ['$101$', '$106$', '$100$'],
        correct: 0,
        feedback: `$a_{20} = a_1 + 19d = 6 + 95 = 101$. A 106 a „$20d$” hiba: a huszadik tagig csak 19 lépés vezet.`,
      },
      {
        question: `Egy számtani sorozatban $a_3 = 8$ és $a_7 = 20$. Mennyi a differencia?`,
        options: ['$\\frac{12}{7}$', '$4$', '$3$'],
        correct: 2,
        feedback: `A tagok különbsége $20 - 8 = 12$, a sorszámoké $7 - 3 = 4$, ezért $d = 12 : 4 = 3$.`,
      },
      {
        question: `Melyik sorozat számtani?`,
        options: ['$a_n = 5 - 2n$', '$a_n = 2^n$', '$a_n = n^2 + 1$'],
        correct: 0,
        feedback: `$a_{n+1} - a_n = 5 - 2(n+1) - (5 - 2n) = -2$, ez állandó, tehát számtani ($d = -2$). A $2^n$ mértani, az $n^2 + 1$ különbségei ($2n + 1$) függnek $n$-től.`,
      },
    ],
  },

  // ── 3. A számtani közép tulajdonság ────────────────────────
  { type: 'section', title: 'A számtani közép tulajdonság' },
  {
    type: 'text',
    body: `Két szám **számtani közepe** az átlaguk: $\\frac{x + y}{2}$. A számtani sorozat innen kapta a nevét: **bármely tag (az elsőt kivéve) a két szomszédjának számtani közepe.** Ennek oka egyszerű: $a_{n-1} = a_n - d$ és $a_{n+1} = a_n + d$, így az összegükben a $-d$ és a $+d$ kiesik.`,
  },
  {
    type: 'rule',
    title: 'Számtani közép tulajdonság',
    body: `$$
a_n = \\frac{a_{n-1} + a_{n+1}}{2} \\qquad (n \\ge 2)
$$

Általánosabban: egy tag a tőle **egyenlő távolságra** lévő két tag számtani közepe: $a_n = \\frac{a_{n-k} + a_{n+k}}{2}$ (ha $n - k \\ge 1$).`,
  },
  {
    type: 'figure',
    figure: (
      <JumpLine
        from={4}
        to={22}
        tick={1}
        tickLabelEvery={3}
        terms={[
          { value: 7, label: 'a₁ = 7' },
          { value: 13, label: 'a₂ = ?', tone: 'unknown' },
          { value: 19, label: 'a₃ = 19' },
        ]}
        jumps={[
          { from: 7, to: 13, label: '+d' },
          { from: 13, to: 19, label: '+d' },
        ]}
      />
    ),
    caption: 'A középső tag ugyanannyival nagyobb az elsőnél, mint amennyivel kisebb a harmadiknál: a kettő átlaga, $\\frac{7 + 19}{2} = 13$.',
  },
  {
    type: 'rule',
    title: 'Mikor alkot három szám számtani sorozatot?',
    body: `Az $x$, $y$, $z$ számok (ebben a sorrendben) **akkor és csak akkor** alkotnak számtani sorozatot, ha a középső a két szélső számtani közepe:

$$
y = \\frac{x + z}{2}, \\quad \\text{azaz} \\quad 2y = x + z.
$$

Mindkét irány igaz: ha számtani sorozat, a középső a számtani közép (fent láttuk); és ha $2y = x + z$, akkor $y - x = z - y$, vagyis a két különbség egyenlő, tehát számtani sorozat. Ezért lehet ezt a feltételt **egyenletként** használni, ha a számokban ismeretlen van.`,
  },
  {
    type: 'text',
    body: `**Szimmetrikus tagok.** Ha két tag sorszámainak összege ugyanannyi, a tagok összege is ugyanannyi: például $a_3 + a_9 = a_5 + a_7 = 2a_6$, mert mindegyik $2a_1 + 10d$. Általánosan: ha $p + q = r + s$, akkor $a_p + a_q = a_r + a_s$. Ez a tulajdonság áll az összegképlet mögött is.`,
  },
  {
    type: 'tip',
    title: 'Három ismeretlen tag: írd fel szimmetrikusan!',
    body: `Ha egy számtani sorozat három szomszédos tagjáról van szó (és pl. az összegük adott), jelöld őket így: $a - d$, $a$, $a + d$. Az összegük $3a$, tehát a középső tag azonnal kijön. *Szemléltetés:* ha három szomszédos tag összege 36, a középső $36 : 3 = 12$.`,
  },

  // ── 4. Az első n tag összege ───────────────────────────────
  { type: 'section', title: 'Az első n tag összege' },
  {
    type: 'text',
    body: `A történet szerint a kis **Carl Friedrich Gauss** tanítója azt a feladatot adta az osztálynak, hogy adják össze a számokat 1-től 100-ig. Gauss szinte azonnal megmondta az eredményt. Észrevette, hogy ha az összeget **kétszer** írja fel, egyszer előre, egyszer visszafelé, akkor az egymás alatti számok összege **mindig 101**:`,
  },
  {
    type: 'figure',
    figure: <GaussPairing />,
    caption: '100 darab 101-es oszlop van, ez $2S = 100 \\cdot 101$, tehát $S = 5050$.',
  },
  {
    type: 'text',
    body: `Ez minden számtani sorozatra működik. Ha az első $n$ tagot előre és visszafelé is felírjuk, az egymás alatti párok összege **mindig $a_1 + a_n$**: amikor lépünk egyet, a felső tag $d$-vel nő, az alsó $d$-vel csökken, így az összegük nem változik. $n$ ilyen pár van, ezért $2S_n = n\\,(a_1 + a_n)$.`,
  },
  {
    type: 'figure',
    figure: <SumBars values={[2, 5, 8, 11, 14]} />,
    caption: 'A $2, 5, 8, 11, 14$ tagok oszlopai és a fejjel lefelé fordított másolatuk együtt egy $5 \\times 16$-os téglalapot töltenek ki: $2S_5 = 5 \\cdot 16$, tehát $S_5 = 40$.',
  },
  {
    type: 'rule',
    title: 'Az első n tag összege',
    body: `$$
S_n = \\frac{a_1 + a_n}{2}\\cdot n
\\qquad\\text{és}\\qquad
S_n = \\frac{2a_1 + (n-1)\\,d}{2}\\cdot n
$$

A második alakot úgy kapjuk, hogy az elsőbe beírjuk $a_n = a_1 + (n-1)d$-t. **Szóban:** az összeg = (az első és az utolsó tag átlaga) · (a tagok száma).`,
  },
  {
    type: 'text',
    body: `**Mikor melyiket?**
- Ha az **utolsó tag** ismert (vagy könnyen kiszámolható), az első alak a gyorsabb: $a_1 = 2$, $a_{10} = 29$ esetén $S_{10} = \\frac{2 + 29}{2}\\cdot 10 = 155$.
- Ha $a_1$ és $d$ adott, de $a_n$ nem, a második alak egy lépésben adja: $a_1 = 2$, $d = 3$ esetén $S_{10} = \\frac{4 + 9 \\cdot 3}{2}\\cdot 10 = 155$.
- Ha az **$n$ az ismeretlen** (lásd a 6. szakaszt), a második alak vezet egyenletre, mert abban csak $n$ ismeretlen.

Az **$n$ mindig a tagok száma**, nem az utolsó tag sorszáma, ha nem az első tagtól adunk össze. Az $a_5 + a_6 + \\dots + a_{20}$ összegben $20 - 5 + 1 = 16$ tag van.`,
  },
  {
    type: 'tip',
    title: 'Ellenőrzés átlaggal',
    body: `$\\frac{S_n}{n}$ a tagok **átlaga**, és ez számtani sorozatnál az első és az utolsó tag átlaga (sőt páratlan $n$ esetén éppen a középső tag). Ha a 10 tag összegére 155 jött ki, az átlag 15,5, ennek a 2 és a 29 között középen kell lennie, és valóban ott van.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi az $1 + 2 + 3 + \\dots + 40$ összeg?`,
        options: ['$800$', '$820$', '$1640$'],
        correct: 1,
        feedback: `$S_{40} = \\frac{1 + 40}{2}\\cdot 40 = 41 \\cdot 20 = 820$. Az 1640 a $2S$, a „kettővel osztás” elmaradt.`,
      },
      {
        question: `Hány tag van az $a_8 + a_9 + \\dots + a_{30}$ összegben?`,
        options: ['$22$', '$23$', '$30$'],
        correct: 1,
        feedback: `$30 - 8 + 1 = 23$. A különbség (22) a lépések száma, a tagok száma ennél eggyel több.`,
      },
      {
        question: `Egy számtani sorozatban $a_1 = 4$ és $d = 2$. Melyik képlettel kapod **egy lépésben** $S_{15}$-öt?`,
        options: ['$\\frac{2 \\cdot 4 + 14 \\cdot 2}{2}\\cdot 15$', '$\\frac{4 + 2}{2}\\cdot 15$', '$\\frac{2 \\cdot 4 + 15 \\cdot 2}{2}\\cdot 15$'],
        correct: 0,
        feedback: `$S_n = \\frac{2a_1 + (n-1)d}{2}\\cdot n$, itt $n - 1 = 14$: $\\frac{8 + 28}{2}\\cdot 15 = 270$. A $\\frac{4+2}{2}$ a $d$-t kezeli utolsó tagként.`,
      },
    ],
  },

  // ── 5. A számtani sorozat grafikonja ───────────────────────
  { type: 'section', title: 'A számtani sorozat grafikonja' },
  {
    type: 'text',
    body: `A sorozat függvény, ezért ábrázolható: az $(n;\\,a_n)$ pontokat rajzoljuk be a koordináta-rendszerbe. Számtani sorozatnál ezek a pontok **egy egyenesen** vannak, mert $a_n = a_1 + (n-1)d = d\\cdot n + (a_1 - d)$, ez pedig egy **lineáris függvény** hozzárendelési szabálya.`,
  },
  {
    type: 'figure',
    figure: <SequencePlot a1={2} d={3} count={6} yMin={0} yMax={20} yTick={4} stepAt={2} />,
    caption: 'Az $a_1 = 2$, $d = 3$ sorozat első hat tagja. Egy lépés jobbra (a sorszám 1-gyel nő) → $d = 3$ fel.',
  },
  {
    type: 'rule',
    title: 'Mit látsz a grafikonon?',
    body: `- A pontok egy egyenesre illeszkednek, az egyenes **meredeksége $d$**: egy egységnyi jobbra lépés $d$-vel visz feljebb (ha $d < 0$, lejjebb).
- $d > 0$: emelkedő, $d < 0$: süllyedő, $d = 0$: vízszintes pontsor.
- A pontokat **nem kötjük össze**: a sorozat csak a pozitív egészeken van értelmezve, $a_{2{,}5}$-nek nincs értelme. A szaggatott egyenes csak segédvonal.`,
  },
  {
    type: 'text',
    body: `Ez a kép magyarázza a számtani közép tulajdonságot is: egy egyenesen az $n$-edik pont „magassága” éppen a két szomszédos pont magasságának átlaga. És azt is, miért elég két tag a sorozat megadásához: **két pont meghatároz egy egyenest**.`,
  },

  // ── 6. Ha az n az ismeretlen ───────────────────────────────
  { type: 'section', title: 'Ha az n az ismeretlen' },
  {
    type: 'text',
    body: `Sok feladat visszafelé kérdez: **hányadik** tag egy adott szám, **hány** tagot kell összeadni, **hányadik napon** történik valami. Ilyenkor a képletbe beírod, amit tudsz, és **$n$-re** oldod meg az egyenletet.

**Tagra vonatkozó kérdés → elsőfokú egyenlet.** Az $a_1 = 3$, $d = 4$ sorozatnak tagja-e a 99? $\\;3 + (n-1)\\cdot 4 = 99 \\Rightarrow n - 1 = 24 \\Rightarrow n = 25$, tehát a 99 a **25. tag**. A 100 viszont nem tagja: $3 + (n-1)\\cdot 4 = 100$-ból $n = 25{,}25$ jönne ki, ez nem lehet sorszám.`,
  },
  {
    type: 'text',
    body: `**Összegre vonatkozó kérdés → másodfokú egyenlet.** Az $a_1 = 5$, $d = 2$ sorozat első hány tagjának összege 192?

$$
\\frac{2 \\cdot 5 + (n-1)\\cdot 2}{2}\\cdot n = 192 \\;\\Rightarrow\\; (n + 4)\\,n = 192 \\;\\Rightarrow\\; n^2 + 4n - 192 = 0.
$$

A megoldóképletből $n = 12$ vagy $n = -16$. A $-16$ nem sorszám, ezért **az első 12 tag** összege 192. (Ellenőrzés: $a_{12} = 27$, $S_{12} = \\frac{5 + 27}{2}\\cdot 12 = 192$.)`,
  },
  {
    type: 'rule',
    title: 'A megoldás értelmezése',
    body: `- $n$ csak **pozitív egész** lehet. A negatív gyököt el kell vetni, és ezt **le is kell írni** (az érettségin ezért pont jár).
- Ha a tagra vonatkozó egyenletből **nem egész** $n$ jön ki, a szám **nem tagja** a sorozatnak.
- Ha **egyenlőtlenség** a kérdés („legalább”, „először lépi túl”), oldd meg az egyenletet, és a kapott értéknél **nagyobb vagy egyenlő legkisebb egész** a válasz. Ellenőrizd a két szomszédos $n$-re: az egyiknél még nem, a másiknál már teljesül.`,
  },
  {
    type: 'tip',
    title: 'Egy tag vagy az összeg?',
    body: `Szöveges feladatban ez a legfontosabb döntés:
- „**Hányadik napon** fut 10 km-t?”, „hány szék van a **24. sorban**?” → **egy tag**: $a_n$.
- „**Összesen** hány km-t fut?”, „**hány nap alatt** gyűlik össze…?”, „hány szék van a **nézőtéren**?” → **összeg**: $S_n$.

Ha a kérdés „összesen”-t sugall, de te $a_n$-t számolsz, a pontok többsége elveszik.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az $a_1 = 2$, $d = 5$ sorozatnak tagja-e a 87?`,
        options: ['Igen, a 18. tag', 'Igen, a 17. tag', 'Nem tagja'],
        correct: 0,
        feedback: `$2 + (n-1)\\cdot 5 = 87 \\Rightarrow n - 1 = 17 \\Rightarrow n = 18$. A 17 a lépések száma, nem a sorszám.`,
      },
      {
        question: `Egy összegre felírt egyenlet gyökei $n = 8$ és $n = -15$. Mi a válasz?`,
        options: ['Az első 15 tag', '8 vagy −15 tag', 'Az első 8 tag'],
        correct: 2,
        feedback: `$n$ a tagok száma, ezért csak pozitív egész lehet: a $-15$-öt elvetjük (és ezt le is írjuk). A válasz: az első 8 tag.`,
      },
      {
        question: `Egy kertész az 1. napon 5 fát ültet, utána minden nap 2-vel többet. Melyik kérdésre adja a választ az $5 + (n-1)\\cdot 2 = 25$ egyenlet?`,
        options: ['Hány nap alatt ültet összesen 25 fát?', 'Hányadik napon ültet 25 fát?', 'Hány fát ültet összesen 25 nap alatt?'],
        correct: 1,
        feedback: `Az egyenlet bal oldala egy **tag** ($a_n$): egy nap ültetett fáinak száma. Megoldása $n = 11$, a 11. napon ültet 25 fát. Az „összesen” kérdésekhez $S_n$ kell.`,
      },
    ],
  },

  // ── 7. EMELT: a képletek bizonyítása ───────────────────────
  { type: 'section', title: 'A képletek bizonyítása', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten (és a szóbelin) a két képletet **bizonyítani** is kell tudni. A „láthatóan így megy tovább” érvelés nem bizonyítás; a pontos eszköz az $n$-edik tagnál a **teljes indukció**, az összegnél a **kétszeri felírás** (Gauss ötlete általánosan).`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Tétel: az n-edik tag képlete (bizonyítás teljes indukcióval)',
    body: `**Állítás:** ha $(a_n)$ számtani sorozat $d$ differenciával, akkor minden pozitív egész $n$-re $a_n = a_1 + (n-1)d$.

**1. lépés ($n = 1$):** $a_1 + 0 \\cdot d = a_1$, az állítás igaz.

**2. lépés (öröklődés):** tegyük fel, hogy valamely $k$-ra igaz: $a_k = a_1 + (k-1)d$. A definíció szerint $a_{k+1} = a_k + d$, ide az indukciós feltevést beírva
$$
a_{k+1} = a_1 + (k-1)d + d = a_1 + k\\,d = a_1 + \\big((k+1) - 1\\big)d,
$$
vagyis az állítás $k + 1$-re is igaz.

A két lépésből a teljes indukció elve szerint az állítás minden pozitív egész $n$-re igaz. $\\blacksquare$`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Tétel: az első n tag összege (bizonyítás kétszeri felírással)',
    body: `**Állítás:** $S_n = \\frac{a_1 + a_n}{2}\\cdot n$.

Írjuk fel az összeget előre és visszafelé:
$$
\\begin{aligned}
S_n &= a_1 + a_2 + \\dots + a_{n-1} + a_n,\\\\
S_n &= a_n + a_{n-1} + \\dots + a_2 + a_1.
\\end{aligned}
$$
Az $i$-edik helyen álló két tag összege az $n$-edik tag képletével:
$$
a_i + a_{n+1-i} = \\big(a_1 + (i-1)d\\big) + \\big(a_1 + (n-i)d\\big) = 2a_1 + (n-1)d = a_1 + a_n,
$$
ez **nem függ $i$-től**. A két sort összeadva $n$ darab $(a_1 + a_n)$ összegű oszlop van: $2S_n = n\\,(a_1 + a_n)$, amiből osztással kapjuk az állítást. $\\blacksquare$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <GaussPairing top={['a₁', 'a₂', '…', 'aₙ₋₁', 'aₙ']} sumLabel="a₁+aₙ" rowLabels={['Sₙ =', 'Sₙ =']} />,
    caption: 'Minden oszlop összege $a_1 + a_n$, és $n$ oszlop van.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szóbeli tétel: mit kérdezhetnek?',
    body: `Definíció (számtani sorozat, differencia), a tétel **pontos kimondása** (feltétel és állítás), a bizonyítás és egy alkalmazás. Az összegképletet teljes indukcióval is be lehet bizonyítani ($S_{k+1} = S_k + a_{k+1}$ felhasználásával), de a kétszeri felírás rövidebb és szemléletesebb. A második alak ($\\frac{2a_1 + (n-1)d}{2}\\cdot n$) az elsőből egy behelyettesítéssel adódik.`,
  },

  // ── 8. EMELT: az összeg mint n másodfokú függvénye ─────────
  { type: 'section', title: 'Az összeg mint n másodfokú függvénye', levels: EMELT },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az összeg n függvényében',
    body: `Bontsuk ki a második összegképletet:
$$
S_n = \\frac{2a_1 + (n-1)d}{2}\\cdot n = \\frac{d}{2}\\,n^2 + \\left(a_1 - \\frac{d}{2}\\right) n.
$$
Ha $d \\ne 0$, ez $n$-nek **másodfokú függvénye**, **konstans tag nélkül** ($S_0 = 0$ lenne).`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Megfordítva:** ha egy sorozat első $n$ tagjának összege minden $n$-re $S_n = An^2 + Bn$ alakú, akkor a sorozat számtani, mert
$$
a_n = S_n - S_{n-1} = A\\big(n^2 - (n-1)^2\\big) + B = 2An + (B - A) \\quad (n \\ge 2),
$$
és $a_1 = S_1 = A + B$ is ebbe a képletbe illeszkedik. A differencia $d = 2A$.

*Szemléltetés:* $S_n = n^2 + 4n$ esetén $a_n = 2n + 3$, $a_1 = S_1 = 5$ ✓, tehát számtani, $d = 2$. Ha viszont **van konstans tag**, pl. $S_n = n^2 + 4n + 1$, akkor $a_1 = S_1 = 6$, $a_2 = S_2 - S_1 = 7$, $a_3 = S_3 - S_2 = 9$: a különbségek 1 és 2, **nem** számtani sorozat.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Tag az összegekből',
    body: `$$
a_1 = S_1, \\qquad a_n = S_n - S_{n-1} \\quad (n \\ge 2)
$$
Az $a_n = S_n - S_{n-1}$ képlet $n = 1$-re **nem** használható ($S_0$ nincs értelmezve), ezért az első tagot mindig külön kell ellenőrizni.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**A legnagyobb összeg csökkenő sorozatnál.** Ha $a_1 > 0$ és $d < 0$, az összeg addig nő, amíg **pozitív** tagokat adunk hozzá, utána csökken. Két módszer:
1. **A tagok előjele:** keresd meg az utolsó pozitív tagot. $a_1 = 29$, $d = -4$ esetén $a_n = 33 - 4n > 0 \\Leftrightarrow n < 8{,}25$, tehát $a_8 = 1$ az utolsó pozitív tag ($a_9 = -3$). A maximum $S_8 = \\frac{29 + 1}{2}\\cdot 8 = 120$.
2. **Parabola:** $S_n = -2n^2 + 31n$, a csúcs $n = \\frac{31}{4} = 7{,}75$-nél van. Ez nem egész, ezért a két szomszédos egészet kell összehasonlítani: $S_7 = 119$, $S_8 = 120$. A maximum 120.

Ha valamelyik tag éppen **0**, két $n$-nél is maximális az összeg: $a_1 = 28$, $d = -4$ esetén $a_8 = 0$, így $S_7 = S_8 = 112$.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <SumPlot a1={29} d={-4} count={15} yMin={0} yMax={140} yTick={20} best={8} />,
    caption: 'Az $a_1 = 29$, $d = -4$ sorozat összegei: a pontok egy lefelé nyíló parabolán vannak; a csúcs $n = 7{,}75$-nél, a legnagyobb összeg $S_8 = 120$.',
  },

  // ── 9. EMELT: adott tulajdonságú számok összege ────────────
  { type: 'section', title: 'Adott tulajdonságú számok összege', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `„Mennyi a 3-mal osztható kétjegyű számok összege?” Az ilyen számok **számtani sorozatot** alkotnak (a differencia az osztó), tehát elég három adat:
1. **az első** ilyen szám: 12;
2. **az utolsó** ilyen szám: 99;
3. **a darabszám**: $n = \\frac{99 - 12}{3} + 1 = 30$ (kerítésoszlop-elv: a lépések száma + 1).

Az összeg: $S_{30} = \\frac{12 + 99}{2}\\cdot 30 = 1665$.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Darabszám egy számtani sorozat szakaszán',
    body: `Ha a sorozat az $u$ első és $v$ utolsó taggal, $d$ lépésközzel fut, akkor a tagok száma

$$
n = \\frac{v - u}{d} + 1.
$$

**Maradékos feltétel** is ugyanígy kezelhető: az 5-tel osztva 2 maradékot adó számok 1 és 100 között: $2, 7, 12, \\dots, 97$, ezek száma $\\frac{97 - 2}{5} + 1 = 20$, összegük $\\frac{2 + 97}{2}\\cdot 20 = 990$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Komplementer: ami NEM osztható',
    body: `A 3-mal **nem** osztható kétjegyű számok nem alkotnak számtani sorozatot, de az összegük kijön különbségként: az összes kétjegyű szám összege $\\frac{10 + 99}{2}\\cdot 90 = 4905$, ebből levonva a 3-mal oszthatókét: $4905 - 1665 = 3240$.`,
  },

  // ── 10. EMELT: paraméteres feladatok ───────────────────────
  { type: 'section', title: 'Paraméteres feladatok', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Ha a sorozat tagjaiban **paraméter** van, a „számtani sorozat” feltételt egyenletté alakítjuk, leggyakrabban a **számtani közép** tulajdonsággal ($2y = x + z$).

*Szemléltetés:* melyik $x$ esetén alkot számtani sorozatot (ebben a sorrendben) $x + 1$, $x^2$, $3x + 5$? A feltétel: $2x^2 = (x + 1) + (3x + 5)$, azaz $x^2 - 2x - 3 = 0$, így $x = 3$ vagy $x = -1$. Ellenőrzés: $x = 3$-ra $4, 9, 14$ ($d = 5$), $x = -1$-re $0, 1, 2$ ($d = 1$). **Mindkét** érték jó.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Geometriai keret.** Ha egy háromszög szögei számtani sorozatot alkotnak, írd őket $\\beta - \\delta$, $\\beta$, $\\beta + \\delta$ alakba: az összegük $3\\beta = 180°$, tehát a **középső szög 60°**, a többi adattól függetlenül. Ha egy derékszögű háromszög oldalai alkotnak számtani sorozatot ($a - d$, $a$, $a + d$, $d > 0$, az átfogó a leghosszabb), a Pitagorasz-tételből $(a - d)^2 + a^2 = (a + d)^2$, azaz $a^2 = 4ad$, $a = 4d$: az oldalak aránya **$3 : 4 : 5$**.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'A kapott paramétert mindig ellenőrizd!',
    body: `Írd vissza a kapott értékeket, és nézd meg, teljesül-e **minden** feltétel: pozitívak-e az oldalak, valóban növő/csökkenő-e a sorozat (ha a feladat kéri), egész-e a sorszám. Egy hamis gyök vagy egy elfelejtett feltétel pontlevonást jelent.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Egy sorozat első $n$ tagjának összege $S_n = 2n^2 + n$. Mennyi $a_5$?`,
        levels: EMELT,
        options: ['$55$', '$19$', '$21$'],
        correct: 1,
        feedback: `$a_5 = S_5 - S_4 = 55 - 36 = 19$. Az 55 maga $S_5$, nem a tag. (Általánosan $a_n = 4n - 1$.)`,
      },
      {
        question: `Melyik $n$-re a legnagyobb $S_n$, ha $a_1 = 50$ és $d = -6$?`,
        levels: EMELT,
        options: ['$n = 8$', '$n = 10$', '$n = 9$'],
        correct: 2,
        feedback: `$a_n = 56 - 6n > 0 \\Leftrightarrow n < 9{,}\\overline{3}$, tehát $a_9 = 2$ az utolsó pozitív tag, $a_{10} = -4$. A maximum $S_9$.`,
      },
      {
        question: `Hány 9-cel osztható háromjegyű szám van?`,
        levels: EMELT,
        options: ['$100$', '$99$', '$111$'],
        correct: 0,
        feedback: `Az első 108, az utolsó 999: $\\frac{999 - 108}{9} + 1 = 99 + 1 = 100$. A 99 a lépések száma.`,
      },
      {
        question: `Számtani sorozat-e az a sorozat, amelynek első $n$ tagjának összege $S_n = n^2 + 3n + 2$?`,
        levels: EMELT,
        options: ['Igen, $d = 2$', 'Igen, $d = 1$', 'Nem, mert az összegben van konstans tag'],
        correct: 2,
        feedback: `$a_1 = S_1 = 6$, de $n \\ge 2$-re $a_n = S_n - S_{n-1} = 2n + 2$, így $a_2 = 6$, $a_3 = 8$: a különbségek 0 és 2. A konstans tag „elrontja” az első tagot.`,
      },
    ],
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Számtani sorozat:** bármely tagból a következőt ugyanannak a $d$ számnak (a **differenciának**) a hozzáadásával kapjuk: $a_{n+1} - a_n = d$. $d > 0$: növő, $d < 0$: csökkenő, $d = 0$: állandó.`,
      `**$n$-edik tag:** $a_n = a_1 + (n-1)d$, általánosan $a_n = a_k + (n-k)d$. Az $a_1$-től az $a_n$-ig $n - 1$ lépés vezet (kerítésoszlop).`,
      `**Differencia két tagból:** $d = \\frac{a_m - a_k}{m - k}$ (tagok különbsége / sorszámok különbsége).`,
      `**Számtani közép:** $a_n = \\frac{a_{n-1} + a_{n+1}}{2}$; az $x, y, z$ számok akkor és csak akkor alkotnak számtani sorozatot, ha $2y = x + z$.`,
      `**Összeg:** $S_n = \\frac{a_1 + a_n}{2}\\cdot n = \\frac{2a_1 + (n-1)d}{2}\\cdot n$; $n$ a **tagok száma** ($a_k$-tól $a_m$-ig $m - k + 1$ tag).`,
      `**Grafikon:** az $(n;\\,a_n)$ pontok egy $d$ meredekségű egyenesen vannak, de nem kötjük össze őket.`,
      `**Ha $n$ az ismeretlen:** tagnál elsőfokú, összegnél másodfokú egyenlet; $n$ csak **pozitív egész** lehet, a negatív gyököt indoklással elvetjük.`,
      `**Szöveges feladat:** „hányadik napon / hányadik sorban” → $a_n$; „összesen / hány nap alatt gyűlik össze” → $S_n$.`,
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Bizonyítások:** az $n$-edik tag képlete teljes indukcióval, az összegképlet kétszeri felírással ($a_i + a_{n+1-i} = a_1 + a_n$).`,
      `**$S_n$ másodfokú függvény:** $S_n = \\frac{d}{2}n^2 + \\left(a_1 - \\frac{d}{2}\\right)n$, konstans tag nélkül; ha $S_n = An^2 + Bn$, a sorozat számtani, $d = 2A$.`,
      `**Tag az összegekből:** $a_1 = S_1$, $a_n = S_n - S_{n-1}$ ($n \\ge 2$).`,
      `**Legnagyobb összeg** ($a_1 > 0$, $d < 0$): az utolsó pozitív tagig kell összeadni; a parabola csúcsa nem feltétlenül egész.`,
      `**Adott tulajdonságú számok:** első, utolsó, darabszám ($\\frac{v - u}{d} + 1$), majd összeg.`,
      `**Paraméter:** a feltétel egyenlet ($2y = x + z$); háromszög szögei → a középső 60°; derékszögű háromszög oldalai → $3 : 4 : 5$.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák az egyszerűtől az érettségi szintig, tipikus hibákkal és a javítási útmutató szerint pontozott érettségi feladatokkal.`,
  },
];
