import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BoundedBand,
  DifferenceSteps,
  DiscretePlot,
  ExplicitVsRecursive,
  FibonacciSteps,
  MonotonicityTypes,
  RationalLimitPlot,
  RecursiveCobweb,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 9.1 A sorozat fogalma és megadása – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const sorozatFogalmaTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A sorozat fogalma és megadása az egész 9. témakör alapja. A középszintű érettségi I. részében rendszeresen szerepel 2–3 pontos feladatként: adott explicit vagy rekurzív képletből kell kiszámítani néhány tagot, eldönteni, hogy egy adott szám tagja-e a sorozatnak, vagy felismerni egy egyszerű sorozat monotonitását. A II. részben a számtani és mértani sorozatok mellett gyakran jelennek meg általánosabb, rekurzióval leírt modellek is (például ismétlődő folyamatok, lépcsőzetes szabályok).`,
    typicalTasks: [
      'Egy sorozat általános tagja $a_n = 3n^2 - 2n$. Számítsd ki az első három és a 10. tagot!',
      'Tagja-e az $a_n = 4n - 7$ sorozatnak a $125$, és ha igen, hányadik tagja?',
      'Egy sorozat első tagja $a_1 = 2$, és $a_{n+1} = 2a_n - 1$. Add meg a sorozat első öt tagját!',
      'Döntsd el az $a_n = \\frac{1}{n}$, illetve $b_n = (-1)^n \\cdot n$ sorozatokról, hogy monotonok-e!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a sorozatok vizsgálata már **bizonyítási feladatként** is megjelenik: igazolni kell a monotonitást ($a_{n+1} - a_n$ előjele vagy pozitív tagoknál $a_{n+1}/a_n$ és az $1$ viszonya alapján), illetve a **korlátosságot** (gyakran tört alakú kifejezés szétbontásával vagy teljes indukcióval). Kiemelt feladat a **rekurzív sorozatok** elemzése — különösen az $a_{n+1} = p a_n + q$ lineáris rekurzió zárt alakjának megkeresése segédsorozattal —, valamint a sorozat legnagyobb/legkisebb tagjának és az $S_n$ összegsorozatból az $a_n$ tagnak a meghatározása.`,
    typicalTasks: [
      'Bizonyítsd be, hogy az $a_n = \\frac{2n+1}{n+3}$ sorozat szigorúan növekvő és korlátos!',
      'Igazold teljes indukcióval, hogy az $a_1 = 2$, $a_{n+1} = \\frac{1}{2}a_n + 3$ sorozat minden tagja kisebb $6$-nál!',
      'Add meg az $a_1 = 1$, $a_{n+1} = 3a_n + 2$ rekurzív sorozat zárt (explicit) képletét segédsorozattal!',
      'Melyik $n$ esetén a legnagyobb az $a_n = \\frac{n}{n^2 + 12}$ sorozat tagja?',
    ],
  },
  {
    type: 'text',
    body: `Amikor egy jelenséget lépésről lépésre, sorszámozva figyelünk meg — például hány látogató érkezik az 1., 2., 3. napon, vagy mekkora egy megtakarítás az egyes hónapok végén —, **számsorozatot** kapunk. Ebben az altémában megtanuljuk pontosan megfogalmazni, mi a sorozat, hogyan adhatjuk meg képlettel vagy rekurzióval, és hogyan vizsgálhatjuk a viselkedését (monotonitás, korlátosság, szélsőérték).`,
  },

  // ── 1. A sorozat mint függvény ──────────────────────────────
  { type: 'section', title: 'A sorozat mint függvény' },
  {
    type: 'definition',
    term: 'Sorozat',
    body: `A **valós számsorozat** (röviden **sorozat**) olyan függvény, amelynek értelmezési tartománya a pozitív egész számok halmaza ($\\mathbb{N}^+ = \\{1, 2, 3, \\dots\\}$), értékkészlete pedig a valós számok halmazának részhalmaza ($\\mathbb{R}$):

$$
a : \\mathbb{N}^+ \\to \\mathbb{R}, \\qquad n \\mapsto a_n.
$$

Az $n$ pozitív egész szám a tag **sorszáma** (más néven **indexe**), a hozzá rendelt $a_n$ valós szám pedig a sorozat **$n$-edik tagja** (vagy **általános tagja**).`,
  },
  {
    type: 'text',
    body: `A sorozatnál mindig élesen külön kell választani a **sorszámot** és a **tag értékét**:
- $n \\in \\mathbb{N}^+$ mindig **pozitív egész** ($1, 2, 3, \\dots$), nem lehet negatív, nem lehet tört, és ha külön nem mondják, nem $0$-val indul;
- $a_n \\in \\mathbb{R}$ bármilyen valós szám lehet (negatív, nulla, tört vagy irracionális is).

Mivel a sorozat értelmezési tartománya diszkrét, a **grafikonja** a koordináta-rendszerben **különálló pontokból** áll: az $(1;\\,a_1), (2;\\,a_2), (3;\\,a_3), \\dots$ pontokból. Ezeket **tilos** folytonos vonallal összekötni, mert két szomszédos egész szám között (pl. $n = 2{,}5$-nél) a sorozat nincs értelmezve.`,
  },
  {
    type: 'figure',
    figure: <DiscretePlot values={[2, 5, 8, 11, 14]} yMin={0} yMax={15} yStep={3} formulaLabel="aₙ = 3n − 1" />,
    caption: 'Az $a_n = 3n - 1$ sorozat grafikonja különálló $(n;\\,a_n)$ pontokból áll; a szaggatott segédvonalak csak a leolvasást segítik.',
  },
  {
    type: 'rule',
    title: 'Jelölések és alapvető különbségek',
    body: `- A teljes sorozatot $(a_n)$ vagy $\\{a_n\\}_{n=1}^{\\infty}$ jelöli, míg $a_n$ magát az $n$-edik tagot jelenti.
- Ha a feladat külön kiköti, az indexelés indulhat $0$-tól is ($a_0, a_1, a_2, \\dots$, például időpillanatoknál a $t = 0$ kezdőállapot), de az érettségin alapértelmezés szerint az első tag **$a_1$**.
- A sorozat **értékkészlete** lehet véges is: például $a_n = (-1)^n$ végtelen sok tagból áll ($-1, 1, -1, 1, \\dots$), mégis csak két értéket vesz fel: $\\{-1;\\,1\\}$.`,
  },

  // ── 2. Megadás explicit képlettel ───────────────────────────
  { type: 'section', title: 'Megadás explicit képlettel' },
  {
    type: 'definition',
    term: 'Explicit és rekurzív megadás',
    body: `Egy sorozatot többféleképpen megadhatunk. A két legfontosabb módszer:
1. **Explicit (zárt) képlettel:** közvetlenül megadjuk, hogyan számítható ki $a_n$ az $n$ sorszámból (pl. $a_n = n^2 - 3n + 1$).
2. **Rekurzióval:** megadjuk a kezdőtagot (vagy kezdőtagokat) és egy szabályt, amely a következő tagot az előző(k)ből állítja elő (pl. $a_1 = 3$, $a_{n+1} = 2a_n + 1$).`,
  },
  {
    type: 'text',
    body: `Az **explicit képlet** óriási előnye, hogy **bármelyik távoli tagot** egyetlen behelyettesítéssel megkapjuk, az előző tagok kiszámítása nélkül. Ha például $a_n = 2n^2 - 5$, akkor:
- $a_1 = 2 \\cdot 1^2 - 5 = -3$,
- $a_4 = 2 \\cdot 4^2 - 5 = 27$,
- $a_{100} = 2 \\cdot 100^2 - 5 = 19\\,995$.`,
  },
  {
    type: 'figure',
    figure: <ExplicitVsRecursive />,
    caption: 'Az explicit képlet közvetlenül az $n$-ből adja meg az $a_n$ tagot, míg a rekurzív megadás lépésről lépésre halad.',
  },
  {
    type: 'rule',
    title: 'Visszakeresés: hányadik tag egyenlő egy adott számmal?',
    body: `Ha azt kérdezik, hogy a $c$ szám **tagja-e** az $(a_n)$ sorozatnak, és ha igen, hányadik, akkor az

$$
a_n = c
$$

egyenletet kell megoldani **$n$-re**, majd ellenőrizni, hogy a kapott gyök **pozitív egész** szám-e ($n \\in \\mathbb{N}^+$).
- Ha van pozitív egész megoldás, akkor $c$ tagja a sorozatnak, és $n$ a sorszáma (több pozitív egész gyök esetén többször is előfordulhat!).
- Ha nincs pozitív egész megoldás (pl. negatív vagy tört jön ki), akkor $c$ **nem tagja** a sorozatnak.`,
  },
  {
    type: 'tip',
    title: 'Vigyázz a több megoldásra és a szűkítésre!',
    body: `Másodfokú képletnél (pl. $a_n = n^2 - 7n + 10$) az $a_n = 0$ egyenletnek **két** pozitív egész gyöke is lehet: $n_1 = 2$ és $n_2 = 5$, vagyis a $0$ kétszer is szerepel a sorozatban ($a_2 = 0$ és $a_5 = 0$). Ezzel szemben ha $n = -3$ vagy $n = 4{,}5$ jön ki, ezeket **indoklással el kell vetni**, mert a sorszám csak pozitív egész lehet.`,
  },

  // ── 3. Megadás rekurzióval ──────────────────────────────────
  { type: 'section', title: 'Megadás rekurzióval' },
  {
    type: 'text',
    body: `Sok valós folyamatban természetesebb azt leírni, **hogyan változik a mennyiség egyik lépésről a másikra**, mint azt, hogy mennyi az $n$-edik érték közvetlenül. Ehhez használjuk a **rekurzív megadást**.

A rekurzív megadáshoz **két dologra** mindig szükség van:
1. **Kezdőfeltétel(ek):** annyi kezdőtag, amennyi az első továbblépéshez kell (pl. $a_1$, vagy kétlépéses szabály esetén $a_1$ és $a_2$).
2. **Rekurziós (képzési) szabály:** képlet, amely $a_{n+1}$-et (vagy $a_{n+2}$-t) az előző tag(ok) segítségével fejezi ki minden $n \\ge 1$-re.`,
  },
  {
    type: 'rule',
    title: 'Első- és másodrendű rekurzió',
    body: `- **Elsőrendű rekurzió:** $a_{n+1}$ csak $a_n$-től (és esetleg $n$-től) függ, ezért **1 kezdőtag** ($a_1$) elég. Például $a_1 = 3$, $a_{n+1} = 2a_n - 1$ esetén: $a_2 = 5$, $a_3 = 9$, $a_4 = 17$, $a_5 = 33$.
- **Másodrendű rekurzió:** $a_{n+2}$ az előző **két** tagtól ($a_n$ és $a_{n+1}$) függ, ezért **2 kezdőtag** ($a_1$ és $a_2$) kell. Leghíresebb példája a **Fibonacci-sorozat**:

$$
F_1 = 1, \\quad F_2 = 1, \\quad F_{n+2} = F_n + F_{n+1} \\quad (n \\ge 1).
$$

Első tagjai: $1,\\ 1,\\ 2,\\ 3,\\ 5,\\ 8,\\ 13,\\ 21,\\ 34,\\ \\dots$`,
  },
  {
    type: 'figure',
    figure: <FibonacciSteps />,
    caption: 'A Fibonacci-sorozatban az első két tag adott ($1$ és $1$), minden további tag az előző kettő összege.',
  },
  {
    type: 'tip',
    title: 'Indexek helyes olvasása rekurziónál',
    body: `Az $a_{n+1} = 3a_n + 2$ és az $a_n = 3a_{n-1} + 2$ ($n \\ge 2$) **ugyanazt a sorozatot** írja le! Az $a_{n+1}$ mindig a „következő tag”, az $a_n$ az „aktuális tag”, az $a_{n-1}$ pedig az „előző tag”. Behelyettesítéskor figyelj arra, hogy a szabályban szereplő $n$ értéke a két oldalon ugyanaz legyen: ha $a_{n+1} = a_n + 2n$, akkor $a_2$-höz $n = 1$-et kell írni ($a_2 = a_1 + 2 \\cdot 1$), **nem** $n = 2$-t!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az $a_n = 2n^2 - 3n$ sorozatban mennyi $a_4$?`,
        options: ['$20$', '$16$', '$28$'],
        correct: 0,
        feedback: `$a_4 = 2 \\cdot 4^2 - 3 \\cdot 4 = 32 - 12 = 20$.`,
      },
      {
        question: `Tagja-e a $b_n = 5n - 2$ sorozatnak a $73$?`,
        options: ['Nem, mert nem osztható 5-tel', 'Igen, a 15. tagja', 'Igen, a 14. tagja'],
        correct: 1,
        feedback: `$5n - 2 = 73 \\Rightarrow 5n = 75 \\Rightarrow n = 15 \\in \\mathbb{N}^+$, tehát a 15. tagja.`,
      },
      {
        question: `Ha $a_1 = 4$ és $a_{n+1} = a_n + 2n$ ($n \\ge 1$), mennyi $a_3$?`,
        options: ['$14$', '$10$', '$8$'],
        correct: 1,
        feedback: `$n = 1$-re: $a_2 = a_1 + 2 \\cdot 1 = 6$. Ezután $n = 2$-re: $a_3 = a_2 + 2 \\cdot 2 = 6 + 4 = 10$.`,
      },
    ],
  },

  // ── 4. Szabályszerűségek és képletkeresés ───────────────────
  { type: 'section', title: 'Szabályszerűségek és képletkeresés' },
  {
    type: 'text',
    body: `Gyakori feladat, hogy egy sorozat első néhány tagjából kell **megsejteni** egy egyszerű explicit képletet. Fontos elvi megjegyzés: véges sok tag elvileg végtelen sokféleképpen folytatható, az érettségin azonban mindig a legegyszerűbb, természetes szabályszerűséget keressük.

| Első néhány tag | Tipikus szerkezet | Általános tag ($a_n$) |
| :--- | :--- | :--- |
| $2, 4, 6, 8, \\dots$ | páros számok | $a_n = 2n$ |
| $1, 3, 5, 7, \\dots$ | páratlan számok | $a_n = 2n - 1$ |
| $1, 4, 9, 16, \\dots$ | négyzetszámok | $a_n = n^2$ |
| $2, 4, 8, 16, \\dots$ | kettő hatványai | $a_n = 2^n$ |
| $-1, 1, -1, 1, \\dots$ | váltakozó előjel (mínusszal indul) | $a_n = (-1)^n$ |
| $1, -1, 1, -1, \\dots$ | váltakozó előjel (plusszal indul) | $a_n = (-1)^{n+1}$ |`,
  },
  {
    type: 'rule',
    title: 'Ötletadó módszerek képletkereséshez',
    body: `1. **Írd fel a sorszámokat a tagok fölé!** Nézd meg, hogyan kapcsolódik $a_n$ közvetlenül az $n$-hez (pl. $3, 6, 11, 18, \\dots$ láthatóan $n^2 + 2$).
2. **Törteknél vizsgáld külön a számlálót és a nevezőt!** Például $\\frac{1}{2}, \\frac{2}{5}, \\frac{3}{8}, \\frac{4}{11}, \\dots$ esetén a számláló $n$, a nevező $3n - 1$, így $a_n = \\frac{n}{3n - 1}$.
3. **Előjelváltásnál válaszd le a $(-1)^n$ vagy $(-1)^{n+1}$ tényezőt!** Utána már csak a tagok abszolút értékének képletét kell megtalálni.
4. **Különbségek vizsgálata:** ha az első különbségek állandók, a képlet lineáris ($pn + q$); ha a második különbségek állandók, a képlet másodfokú ($An^2 + Bn + C$).`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizz legalább 3–4 tagra!',
    body: `Miután felírtad a sejtett $a_n$ képletet, **helyettesíts be** $n = 1, 2, 3, 4$-re! Nagyon gyakori hiba az eggyel elcsúszott index (pl. $2n + 1$ helyett $2n - 1$, vagy $(-1)^n$ helyett $(-1)^{n+1}$). Egy gyors próba azonnal kiszűri az ilyen eltolást.`,
  },

  // ── 5. A sorozat monotonitása ───────────────────────────────
  { type: 'section', title: 'A sorozat monotonitása' },
  {
    type: 'definition',
    term: 'Monoton sorozat',
    body: `Egy $(a_n)$ sorozatot
- **szigorúan növekvőnek** nevezünk, ha minden $n \\in \\mathbb{N}^+$ esetén $a_{n+1} > a_n$;
- **növekvőnek** (monoton növekvőnek), ha minden $n \\in \\mathbb{N}^+$ esetén $a_{n+1} \\ge a_n$;
- **szigorúan csökkenőnek**, ha minden $n \\in \\mathbb{N}^+$ esetén $a_{n+1} < a_n$;
- **csökkenőnek** (monoton csökkenőnek), ha minden $n \\in \\mathbb{N}^+$ esetén $a_{n+1} \\le a_n$.

A fenti négy kategória valamelyikébe tartozó sorozatokat **monoton sorozatoknak** nevezzük. Ha a tagok néha nőnek, néha csökkennek, a sorozat **nem monoton**.`,
  },
  {
    type: 'figure',
    figure: <MonotonicityTypes />,
    caption: 'Szigorúan növekvő, szigorúan csökkenő és nem monoton (váltakozó) sorozatok jellemző képe.',
  },
  {
    type: 'rule',
    title: 'Különleges esetek: állandó, váltakozó és periodikus sorozatok',
    body: `- **Állandó sorozat** ($a_n = c$, pl. $5, 5, 5, \\dots$): egyszerre monoton növekvő és monoton csökkenő (mert $a_{n+1} \\ge a_n$ és $a_{n+1} \\le a_n$ is igaz), de **nem** szigorúan monoton.
- **Váltakozó előjelű sorozat** (pl. $a_n = (-1)^n \\cdot n$: $-1, 2, -3, 4, \\dots$): nem monoton, mert $a_2 > a_1$, de $a_3 < a_2$.
- **Periodikus sorozat:** olyan sorozat, amelynek tagjai egy $p \\in \\mathbb{N}^+$ periódussal ismétlődnek ($a_{n+p} = a_n$ minden $n$-re). Például $a_n = \\sin\\left(n \\cdot \\frac{\\pi}{2}\\right)$ tagjai $1, 0, -1, 0, 1, 0, -1, 0, \\dots$ (periódusa $4$). A nem állandó periodikus sorozat **sosem monoton**.`,
  },
  {
    type: 'tip',
    title: 'Nem elég az első három tagot megnézni!',
    body: `Az $a_n = n^2 - 6n + 10$ sorozat első három tagja: $a_1 = 5$, $a_2 = 2$, $a_3 = 1$ — úgy tűnik, mintha csökkenő lenne! Pedig $a_4 = 2$, $a_5 = 5$, $a_6 = 10$, tehát a sorozat **nem monoton** (egy darabig csökken, majd $n = 3$-tól szigorúan nő). Ha egy sorozatot **nem monotonnak** akarsz igazolni, elég **egy ellenpélda** (pl. $a_2 < a_1$ és $a_4 > a_3$), de a monotonitáshoz **minden $n$-re** érvényes indoklás kell.`,
  },

  // ── 6. Az összegsorozat és a tagok kapcsolata ───────────────
  { type: 'section', title: 'Az összegsorozat és a tagok kapcsolata' },
  {
    type: 'text',
    body: `Bármely $(a_n)$ sorozathoz hozzárendelhetjük az első $n$ tagjának összegét:

$$
S_1 = a_1, \\quad S_2 = a_1 + a_2, \\quad S_3 = a_1 + a_2 + a_3, \\quad \\dots, \\quad S_n = a_1 + a_2 + \\dots + a_n.
$$

Az így kapott $(S_n)$ sorozatot az $(a_n)$ **összegsorozatának** (részletösszeg-sorozatának) nevezzük. Megfordítva: ha csak az $S_n$ összegképletet ismerjük, abból **minden tag egyértelműen visszanyerhető**!`,
  },
  {
    type: 'rule',
    title: 'A tagok kiszámítása az összegsorozatból',
    body: `Minden $(a_n)$ sorozatra és $(S_n)$ összegsorozatára teljesül:

$$
a_1 = S_1, \\qquad \\text{és} \\qquad a_n = S_n - S_{n-1} \\quad \\text{minden } n \\ge 2 \\text{ esetén.}
$$

*Miért?* Mert $S_n = (a_1 + a_2 + \\dots + a_{n-1}) + a_n = S_{n-1} + a_n$. Ha $S_n$-ből kivonjuk $S_{n-1}$-et, az első $n - 1$ tag kiesik, és pontosan $a_n$ marad meg.

*Szemléltetés:* ha $S_n = n^2 + 2n$, akkor $a_1 = S_1 = 3$, és $n \\ge 2$-re $a_n = (n^2 + 2n) - ((n-1)^2 + 2(n-1)) = 2n + 1$. Mivel $2 \\cdot 1 + 1 = 3 = a_1$, a képlet itt $n = 1$-re is érvényes.`,
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizd külön az első tagot!',
    body: `Az $a_n = S_n - S_{n-1}$ képletet **csak $n \\ge 2$-re** szabad alkalmazni (hiszen $S_0$ nem tartozik a sorozathoz). Ha például $S_n = n^2 + 1$, akkor $a_1 = S_1 = 2$, míg $n \\ge 2$-re $a_n = S_n - S_{n-1} = 2n - 1$. Ez $n = 1$-re $1$-et adna, nem $2$-t! Ilyenkor a sorozat tagjai: $2, 3, 5, 7, 9, \\dots$ — az első tag kivétel.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik képlet adja az $1;\\ -4;\\ 9;\\ -16;\\ 25;\\ \\dots$ sorozatot?`,
        options: ['$a_n = (-1)^n \\cdot n^2$', '$a_n = (-1)^{n+1} \\cdot n^2$', '$a_n = -n^2$'],
        correct: 1,
        feedback: `Az $n = 1$ tag pozitív ($+1$), ezért $(-1)^{n+1}$ kell; a számértékek a négyzetszámok ($n^2$).`,
      },
      {
        question: `Melyik állítás igaz az $a_n = 7$ állandó sorozatra?`,
        options: ['Szigorúan növekvő', 'Monoton növekvő és monoton csökkenő is', 'Nem monoton'],
        correct: 1,
        feedback: `Mivel $a_{n+1} = a_n$, mind az $a_{n+1} \\ge a_n$, mind az $a_{n+1} \\le a_n$ egyenlőtlenség teljesül, tehát monoton növekvő és csökkenő is (de nem szigorúan).`,
      },
      {
        question: `Egy sorozat első $n$ tagjának összege $S_n = 2^n - 1$. Mennyi $a_4$?`,
        options: ['$15$', '$8$', '$7$'],
        correct: 1,
        feedback: `$a_4 = S_4 - S_3 = (2^4 - 1) - (2^3 - 1) = 15 - 7 = 8$.`,
      },
    ],
  },

  // ── 7. EMELT: Monotonitás bizonyítása ───────────────────────
  { type: 'section', title: 'Monotonitás bizonyítása', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten egy sorozat monotonitását **általánosan, minden $n \\in \\mathbb{N}^+$-ra** kell bizonyítani. Ehhez két bevált algebrai eszközünk van: a **különbség vizsgálata** (mindig működik) és a **hányados vizsgálata** (csak pozitív tagú sorozatoknál!).`,
  },
  {
    type: 'figure',
    figure: <DifferenceSteps values={[1, 4, 9, 16]} label="aₙ = n²" />,
    caption: 'A különbségpróba geometriai jelentése: ha minden függőleges lépés ($a_{n+1} - a_n$) pozitív, a sorozat szigorúan növekvő.',
    levels: EMELT,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Különbségpróba (általános módszer)',
    body: `Számítsd ki az $a_{n+1} - a_n$ különbséget, és hozd olyan alakra (közös nevező, szorzattá bontás), amelyből az előjele minden $n \\in \\mathbb{N}^+$-ra látszik:
- ha $a_{n+1} - a_n > 0$ minden $n$-re $\\Rightarrow$ **szigorúan növekvő**;
- ha $a_{n+1} - a_n \\ge 0$ minden $n$-re $\\Rightarrow$ **növekvő**;
- ha $a_{n+1} - a_n < 0$ minden $n$-re $\\Rightarrow$ **szigorúan csökkenő**;
- ha $a_{n+1} - a_n \\le 0$ minden $n$-re $\\Rightarrow$ **csökkenő**.

*Példa:* $a_n = \\frac{n}{n + 1}$ esetén
$$
a_{n+1} - a_n = \\frac{n+1}{n+2} - \\frac{n}{n+1} = \\frac{(n+1)^2 - n(n+2)}{(n+2)(n+1)} = \\frac{1}{(n+2)(n+1)} > 0,
$$
tehát a sorozat szigorúan növekvő.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Hányadospróba (kizárólag pozitív tagú sorozatoknál)',
    body: `Ha **minden $n \\in \\mathbb{N}^+$ esetén $a_n > 0$**, akkor az $a_{n+1} > a_n$ egyenlőtlenség $a_n$-nel osztható az egyenlőtlenség irányának megfordulása nélkül:
- $\\dfrac{a_{n+1}}{a_n} > 1$ minden $n$-re $\\Rightarrow$ **szigorúan növekvő**;
- $\\dfrac{a_{n+1}}{a_n} < 1$ minden $n$-re $\\Rightarrow$ **szigorúan csökkenő**.

Ez főleg **hatványokat és faktoriálisokat** tartalmazó sorozatoknál kényelmes. *Példa:* $a_n = \\frac{2^n}{n!}$ ($a_n > 0$) esetén
$$
\\frac{a_{n+1}}{a_n} = \\frac{2^{n+1}}{(n+1)!} \\cdot \\frac{n!}{2^n} = \\frac{2}{n+1}.
$$
$n = 1$-re $\\frac{2}{2} = 1$ (tehát $a_2 = a_1 = 2$), míg $n \\ge 2$-re $\\frac{2}{n+1} < 1$, vagyis a sorozat **monoton csökkenő** (és $n \\ge 2$-től szigorúan csökkenő).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Hányadospróbánál először mindig írd le: aₙ > 0!',
    body: `Ha $a_n < 0$, akkor az $a_{n+1} > a_n$ egyenlőtlenséget $a_n$-nel osztva **megfordul** a relációjel: $\\frac{a_{n+1}}{a_n} < 1$ jelentené a növekedést! Ha a tagok előjele nem biztosan pozitív, inkább mindig a **különbségpróbát** használd — az előjeltől függetlenül működik.`,
  },

  // ── 8. EMELT: Korlátosság fogalma és bizonyítása ────────────
  { type: 'section', title: 'Korlátosság fogalma és bizonyítása', levels: EMELT },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Korlátos sorozat',
    body: `Egy $(a_n)$ sorozat
- **alulról korlátos**, ha létezik olyan $k \\in \\mathbb{R}$ szám, amelyre minden $n \\in \\mathbb{N}^+$ esetén $k \\le a_n$ ($k$ egy **alsó korlát**);
- **felülről korlátos**, ha létezik olyan $K \\in \\mathbb{R}$ szám, amelyre minden $n \\in \\mathbb{N}^+$ esetén $a_n \\le K$ ($K$ egy **felső korlát**);
- **korlátos**, ha alulról és felülről is korlátos, vagyis léteznek olyan $k, K \\in \\mathbb{R}$ számok, amelyekre minden $n \\in \\mathbb{N}^+$ esetén $k \\le a_n \\le K$.`,
  },
  {
    type: 'figure',
    figure: <BoundedBand />,
    caption: 'A korlátos sorozat minden tagja egy $k$ alsó és egy $K$ felső korlát közötti vízszintes sávban helyezkedik el.',
    levels: EMELT,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Fontos tulajdonságok a korlátosságról',
    body: `- Ha $K$ felső korlát, akkor minden $K$-nál nagyobb szám is felső korlát (és ugyanígy minden $k$-nál kisebb szám is alsó korlát) — a korlát **nem egyértelmű**!
- Egyenértékű megfogalmazás: $(a_n)$ pontosan akkor korlátos, ha létezik olyan $M > 0$ szám, amelyre $\\lvert a_n \\rvert \\le M$ minden $n \\in \\mathbb{N}^+$ esetén.
- **Minden növekvő sorozat alulról korlátos** (alsó korlátja $a_1$), és **minden csökkenő sorozat felülről korlátos** (felső korlátja $a_1$).
- A korlátossághoz **nem kell**, hogy a sorozat monoton legyen (pl. $a_n = (-1)^n$ nem monoton, mégis korlátos: $-1 \\le a_n \\le 1$), és a monoton sorozat sem feltétlenül korlátos (pl. $a_n = 2n$ szigorúan nő, de felülről nem korlátos).`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Tipikus érettségi módszer: tört szétbontása.** Vizsgáljuk az $a_n = \\frac{2n+1}{n+3}$ sorozatot! Alakítsuk ki a számlálóban a nevező többszörösét:

$$
a_n = \\frac{2(n + 3) - 5}{n + 3} = 2 - \\frac{5}{n + 3}.
$$

Ebből az alakból **egyszerre két dolog** azonnal leolvasható minden $n \\in \\mathbb{N}^+$-ra:
1. Mivel $\\frac{5}{n+3} > 0$, ezért $a_n < 2$, tehát $K = 2$ felső korlát.
2. Mivel $n \\ge 1$, a nevező $n + 3 \\ge 4$, így $\\frac{5}{n+3} \\le \\frac{5}{4}$, tehát $a_n \\ge 2 - \\frac{5}{4} = \\frac{3}{4} = a_1$.

Ráadásul ahogy $n$ nő, $n + 3$ nő, $\\frac{5}{n+3}$ csökken, így $2 - \\frac{5}{n+3}$ **szigorúan nő**. A sorozat tehát szigorúan növekvő és korlátos: $\\frac{3}{4} \\le a_n < 2$.`,
  },
  {
    type: 'figure',
    figure: <RationalLimitPlot />,
    caption: 'Az $a_n = \\frac{2n+1}{n+3} = 2 - \\frac{5}{n+3}$ sorozat szigorúan növekedve, alulról közelíti a $2$-t.',
    levels: EMELT,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Melyik állítás igaz az $a_n = \\frac{3n - 1}{n + 2}$ sorozatra?`,
        levels: EMELT,
        options: ['Szigorúan csökkenő és felülről korlátos', 'Szigorúan növekvő és korlátos', 'Nem korlátos felülről'],
        correct: 1,
        feedback: `$a_n = \\frac{3(n+2) - 7}{n+2} = 3 - \\frac{7}{n+2}$. Ahogy $n$ nő, a kivont pozitív tört csökken, így a sorozat szigorúan növekvő, és $\\frac{2}{3} \\le a_n < 3$.`,
      },
      {
        question: `Az alábbiak közül melyik sorozat **korlátos**, de **nem monoton**?`,
        levels: EMELT,
        options: ['$a_n = \\frac{1}{n}$', '$b_n = (-1)^n \\cdot n$', '$c_n = \\frac{(-1)^n}{n}$'],
        correct: 2,
        feedback: `$-1 \\le \\frac{(-1)^n}{n} \\le \\frac{1}{2}$ minden $n$-re, tehát korlátos, de váltakozó előjelű, így nem monoton. Az $a_n$ monoton, a $b_n$ nem korlátos.`,
      },
      {
        question: `Miért nem alkalmazható közvetlenül a $\\frac{a_{n+1}}{a_n} > 1 \\Rightarrow$ növekvő szabály az $a_n = -2^n$ sorozatra?`,
        levels: EMELT,
        options: ['Mert a tagok negatívak', 'Mert a hányados nem állandó', 'Mert a sorozat korlátos'],
        correct: 0,
        feedback: `$\\frac{a_{n+1}}{a_n} = 2 > 1$, mégis a sorozat ($-2, -4, -8, \\dots$) szigorúan **csökkenő**, mert a negatív taggal való osztás megfordítja a relációjelet.`,
      },
    ],
  },

  // ── 9. EMELT: Rekurzív sorozatok vizsgálata indukcióval ─────
  { type: 'section', title: 'Rekurzív sorozatok vizsgálata indukcióval', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Ha egy sorozatot **rekurzióval** adtak meg, és nem ismerjük a zárt képletét, a korlátosságot és a monotonitást legtöbbször **teljes indukcióval** igazoljuk.

*Mintapélda:* Legyen $a_1 = 2$, és $a_{n+1} = \\frac{1}{2}a_n + 3$ ($n \\ge 1$). Az első néhány tag: $a_1 = 2$, $a_2 = 4$, $a_3 = 5$, $a_4 = 5{,}5$, $a_5 = 5{,}75$. Úgy tűnik, minden tag kisebb $6$-nál, és a sorozat szigorúan növekvő.

**1. Korlátosság ($a_n < 6$) teljes indukcióval:**
- *Indukciós alap ($n = 1$):* $a_1 = 2 < 6$, igaz.
- *Indukciós feltevés:* tegyük fel, hogy valamely $k \\ge 1$-re $a_k < 6$.
- *Indukciós lépés ($k + 1$):* ekkor $a_{k+1} = \\frac{1}{2}a_k + 3 < \\frac{1}{2} \\cdot 6 + 3 = 6$.

A teljes indukció elve alapján minden $n \\in \\mathbb{N}^+$ esetén $a_n < 6$.

**2. Monotonitás ($a_{n+1} > a_n$):**
$$
a_{n+1} - a_n = \\left(\\frac{1}{2}a_n + 3\\right) - a_n = 3 - \\frac{1}{2}a_n = \\frac{6 - a_n}{2} > 0,
$$
mert épp az imént igazoltuk, hogy $a_n < 6$! Tehát a sorozat szigorúan növekvő (így alulról is korlátos: $2 \\le a_n < 6$).`,
  },
  {
    type: 'figure',
    figure: <RecursiveCobweb />,
    caption: 'Az $a_1 = 2$, $a_{n+1} = 0{,}5a_n + 3$ sorozat lépcsősen közelíti az $y = x$ és $y = 0{,}5x + 3$ egyenesek metszéspontját, a $(6;\\,6)$ fixpontot.',
    levels: EMELT,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Hogyan találjuk meg a sejtett korlátot (fixpontot)?',
    body: `Ha az $a_{n+1} = f(a_n)$ rekurzív sorozat egy $L$ értékhez közelít, akkor a határhelyzetben $a_{n+1}$ és $a_n$ is közel van $L$-hez, tehát $L$ kielégíti a **fixpont-egyenletet**:

$$
L = f(L).
$$

A fenti példában $L = \\frac{1}{2}L + 3 \\Rightarrow \\frac{1}{2}L = 3 \\Rightarrow L = 6$. A fixpont megadja a **sejtett korlátot**, amelyet ezután teljes indukcióval igazolunk.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'A sorrend számít: előbb korlátosság, utána monotonitás!',
    body: `Rekurzív sorozatoknál nagyon gyakori, hogy az $a_{n+1} - a_n$ előjele pontosan attól függ, hogy $a_n$ kisebb vagy nagyobb-e a fixpontnál (fent: $a_{n+1} - a_n = \\frac{6 - a_n}{2}$). Ezért előbb érdemes indukcióval belátni a korlátosságot ($a_n < 6$), és abból a monotonitás egyetlen sorban adódik.`,
  },

  // ── 10. EMELT: Lineáris rekurzió zárt alakja ────────────────
  { type: 'section', title: 'Lineáris rekurzió zárt alakja', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az érettségin gyakran szerepel a következő típusú elsőrendű **lineáris rekurzió**:

$$
a_{n+1} = p \\cdot a_n + q \\qquad (p \\neq 0,\\ p \\neq 1,\\ q \\neq 0).
$$

Ha $p = 1$, számtani sorozatot, ha $q = 0$, mértani sorozatot kapnánk. Ha mindkettő szerepel, egyetlen okos **eltolással** visszavezethetjük mértani sorozatra!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A segédsorozat-módszer lineáris rekurzióra',
    body: `1. Oldd meg a **fixpont-egyenletet**: $c = p \\cdot c + q \\;\\Rightarrow\\; c = \\dfrac{q}{1 - p}$.
2. Vezesd be a $b_n = a_n - c$ **segédsorozatot**! Ekkor $a_n = b_n + c$, és a rekurzióból:
$$
b_{n+1} = a_{n+1} - c = (p a_n + q) - (p c + q) = p(a_n - c) = p \\cdot b_n.
$$
3. Tehát $(b_n)$ **mértani sorozat** $b_1 = a_1 - c$ első taggal és $p$ hányadossal: $b_n = b_1 \\cdot p^{n-1}$.
4. Visszaírva az eredeti sorozat **zárt (explicit) képlete**:
$$
a_n = c + (a_1 - c) \\cdot p^{n-1}.
$$`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `*Gyors próba a korábbi példán:* $a_1 = 2$, $a_{n+1} = \\frac{1}{2}a_n + 3$. A fixpont $c = 6$. A segédsorozat $b_n = a_n - 6$, amelyre $b_1 = 2 - 6 = -4$ és $b_{n+1} = \\frac{1}{2}b_n$, így $b_n = -4 \\cdot \\left(\\frac{1}{2}\\right)^{n-1}$. Innen:

$$
a_n = 6 - 4 \\cdot \\left(\\frac{1}{2}\\right)^{n-1} = 6 - \\frac{8}{2^n}.
$$

Ellenőrzés: $a_1 = 6 - 4 = 2$, $a_2 = 6 - 2 = 4$, $a_3 = 6 - 1 = 5$ ✓. Ezzel a $100$. tagot is azonnal megkapjuk!`,
  },

  // ── 11. EMELT: Részsorozatok és szélsőértékek ───────────────
  { type: 'section', title: 'Részsorozatok és szélsőértékek', levels: EMELT },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Részsorozat',
    body: `Egy $(a_n)$ sorozatból úgy kapunk **részsorozatot**, hogy a tagjai közül végtelen sokat kiválasztunk **az eredeti sorrend megtartásával** (vagyis szigorúan növekvő $n_1 < n_2 < n_3 < \\dots$ indexekkel: $a_{n_1}, a_{n_2}, a_{n_3}, \\dots$). Például a páros indexű tagok $(a_{2k})$ és a páratlan indexű tagok $(a_{2k-1})$ egy-egy részsorozatot alkotnak.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Sorozat legnagyobb vagy legkisebb tagjának keresése',
    body: `Ha egy nem monoton sorozat **legnagyobb (vagy legkisebb) tagját** keressük, vizsgáljuk az $a_{n+1} - a_n$ különbség előjelváltását (vagy pozitív tagoknál $\\frac{a_{n+1}}{a_n} \\ge 1$ megoldását):
- Amíg $a_{n+1} > a_n$, a tagok **nőnek**.
- Amikor $a_{n+1} < a_n$-re vált, a tagok **csökkenni kezdenek**.
- A **maximum** pontosan a váltópontban van! Ha valahol $a_{m+1} = a_m$, akkor két szomszédos tag együttesen adja a maximumot.

*Alternatív út:* ha $a_n = f(n)$, megkereshetjük a valós $f(x)$ függvény szélsőértékhelyét (pl. parabola csúcsa vagy számtani–mértani közép), majd megnézzük a **két legközelebbi pozitív egész** $n$ értéket.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Számtani–mértani közép sorozatoknál is működik!',
    body: `Pozitív tagú racionális kifejezéseknél (pl. $a_n = n + \\frac{12}{n}$ vagy $b_n = \\frac{n}{n^2 + 12} = \\frac{1}{n + \\frac{12}{n}}$) a számtani–mértani közép szerint $n + \\frac{12}{n} \\ge 2\\sqrt{12}$, egyenlőség $n = \\sqrt{12} \\approx 3{,}46$-nál lenne. Mivel $n$ egész, csak $n = 3$-at és $n = 4$-et kell összehasonlítani: $3 + 4 = 7$ és $4 + 3 = 7$ — mindkettő adja a szélsőértéket!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Mi a fixpontja az $a_{n+1} = 3a_n - 8$ rekurziónak?`,
        levels: EMELT,
        options: ['$c = 4$', '$c = -4$', '$c = 2$'],
        correct: 0,
        feedback: `$c = 3c - 8 \\Rightarrow 2c = 8 \\Rightarrow c = 4$.`,
      },
      {
        question: `Ha $a_1 = 5$ és $a_{n+1} = 3a_n - 8$, melyik a zárt képlet?`,
        levels: EMELT,
        options: ['$a_n = 4 + 3^n$', '$a_n = 4 + 3^{n-1}$', '$a_n = 5 \\cdot 3^{n-1} - 8$'],
        correct: 1,
        feedback: `$c = 4$, $b_1 = a_1 - 4 = 1$, $b_n = 1 \\cdot 3^{n-1}$, így $a_n = 4 + 3^{n-1}$. Próba: $a_1 = 5$, $a_2 = 7 = 3 \\cdot 5 - 8$ ✓.`,
      },
      {
        question: `Melyik $n \\in \\mathbb{N}^+$ esetén a legkisebb az $a_n = n^2 - 7n + 15$ sorozat tagja?`,
        levels: EMELT,
        options: ['Csak $n = 3$', 'Csak $n = 4$', '$n = 3$ és $n = 4$ esetén egyaránt'],
        correct: 2,
        feedback: `A parabola csúcsa $3{,}5$-nél van, a két szomszédos egész szimmetrikus rá: $a_3 = 9 - 21 + 15 = 3$ és $a_4 = 16 - 28 + 15 = 3$.`,
      },
      {
        question: `Az $a_n = (-1)^n + \\frac{1}{n}$ sorozat páros indexű $(a_{2k})$ részsorozata milyen monotonitású?`,
        levels: EMELT,
        options: ['Szigorúan csökkenő', 'Szigorúan növekvő', 'Nem monoton'],
        correct: 0,
        feedback: `$a_{2k} = (-1)^{2k} + \\frac{1}{2k} = 1 + \\frac{1}{2k}$, amely $k$ növekedésével szigorúan csökken.`,
      },
    ],
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Sorozat:** $a : \\mathbb{N}^+ \\to \\mathbb{R}$ függvény. $n$ a sorszám (mindig pozitív egész), $a_n$ a tag értéke (tetszőleges valós szám).`,
      `**Grafikon:** különálló $(n;\\,a_n)$ pontok a koordináta-rendszerben — **sosem** kötjük össze őket folytonos vonallal.`,
      `**Explicit (zárt) képlet:** $a_n$ közvetlenül $n$-ből számítható. Visszakeresésnél az $a_n = c$ egyenletnek **pozitív egész** gyökét keressük.`,
      `**Rekurzív megadás:** kezdőtag(ok) + képzési szabály (pl. Fibonacci: $F_1 = F_2 = 1$, $F_{n+2} = F_n + F_{n+1}$).`,
      `**Monotonitás:** szigorúan növekvő ($a_{n+1} > a_n$), növekvő ($\\ge$), szigorúan csökkenő ($<$), csökkenő ($\\le$). Az állandó sorozat egyszerre növekvő és csökkenő; a váltakozó előjelű nem monoton.`,
      `**Összegsorozat:** $S_n = a_1 + \\dots + a_n$; visszafelé $a_1 = S_1$ és $a_n = S_n - S_{n-1}$ ($n \\ge 2$).`,
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Monotonitás bizonyítása:** általánosan $a_{n+1} - a_n$ előjelével; pozitív tagú sorozatoknál ($a_n > 0$) a $\\frac{a_{n+1}}{a_n}$ és az $1$ viszonyával is.`,
      `**Korlátosság:** $k \\le a_n \\le K$ minden $n \\in \\mathbb{N}^+$-ra (tört alaknál szétbontással: $\\frac{2n+1}{n+3} = 2 - \\frac{5}{n+3}$).`,
      `**Rekurzív sorozat vizsgálata:** a fixpont ($L = f(L)$) adja a sejtett korlátot; előbb indukcióval igazoljuk a korlátosságot, utána adódik a monotonitás.`,
      `**Lineáris rekurzió ($a_{n+1} = p a_n + q$, $p \\neq 1$):** fixpont $c = \\frac{q}{1-p}$, segédsorozat $b_n = a_n - c$ mértani ($b_{n+1} = p b_n$), zárt alak $a_n = c + (a_1 - c)p^{n-1}$.`,
      `**Részsorozat és szélsőérték:** a legnagyobb/legkisebb tagot az $a_{n+1} - a_n$ előjelváltása vagy az $f(n)$ szélsőértéke melletti egész indexek adják meg.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként kidolgozott közép- és emelt szintű példák, tipikus hibák és OH-pontozású érettségi mintafeladatok.`,
  },
];
