import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BinomialExpansionStructure,
  CombinatoricsDecisionTree,
  GridPaths,
  PascalSymmetryAndRowSums,
  PascalTriangle,
  PolygonDiagonals,
  StarsAndBars,
  VariationVsCombination,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 2.3 Kombináció, binomiális együtthatók – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const kombinacioTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A kombináció a középszintű érettségi kombinatorika- és valószínűségszámítás-feladatainak **alapköve**. Az I. részben 2–3 pontos rövid feladatként szerepel (kézfogások száma, bizottság vagy csapat kiválasztása, $\\binom{n}{k}$ értékének kiszámítása), a II. részben pedig szinte mindig **valószínűségszámítási** vagy összetett szöveges feladatba ágyazva jelenik meg (lottó, kártyahúzás, „legalább egy” típusú feltételek). A legfontosabb vizsgakészség annak felismerése, hogy **számít-e a kiválasztás sorrendje**.`,
    typicalTasks: [
      'Egy 14 fős osztályból hányféleképpen választható ki egy 3 fős küldöttség?',
      'Egy 12 csúcsú konvex sokszögnek hány átlója van?',
      'Egy dobozban 7 piros és 5 kék golyó van. Hányféleképpen húzhatunk ki egyszerre 4 golyót úgy, hogy legalább 1 kék legyen közöttük?',
      'Hányféleképpen juthatunk el egy $5 \\times 3$-as rács bal alsó sarkából a jobb felsőbe csak jobbra és felfelé lépve?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a kombináció három nagy területtel bővül: az **ismétléses kombinációval** (golyók és elválasztó pálcikák, egész együtthatós egyenletek nemnegatív megoldásai), a **binomiális együtthatók azonosságaival és bizonyításával** (Pascal-szabály, sorösszeg, váltakozó előjelű összeg, részhalmazok száma), valamint a **binomiális tétellel** (konkrét tag, $x^k$ együtthatójának vagy az $x$-től független konstans tagnak a megkeresése). Gyakran kombinálják másodfokú egyenlettel vagy valószínűségszámítással.`,
    typicalTasks: [
      'Hányféleképpen vásárolhatunk 8 darab péksüteményt 4 különböző fajtából, ha mindegyik fajtából korlátlan mennyiség áll rendelkezésre?',
      'Határozd meg a $\\left(2x - \\dfrac{1}{x}\\right)^6$ hatvány kifejtésében az $x$-től független (konstans) tagot!',
      'Oldd meg a $\\binom{n}{2} + \\binom{n}{3} = 35$ egyenletet a természetes számok halmazán!',
      'Bizonyítsd be kombinatorikai és algebrai úton is, hogy $\\binom{n}{k-1} + \\binom{n}{k} = \\binom{n+1}{k}$!',
    ],
  },
  {
    type: 'text',
    body: `Amikor egy halmazból néhány elemet **úgy választunk ki, hogy a sorrendjük nem számít** — például egy csapat tagjait, lottószámokat vagy egy sokszög két csúcsát —, **kombinációról** beszélünk. Ebben a leckében megismered az „$n$ alatt a $k$” képletét és jelentését, a **Pascal-háromszög** törvényszerűségeit, a klasszikus érettségi modelleket, emelt szinten pedig az **ismétléses kombinációt** és a **binomiális tételt**.`,
  },

  // ── 1. Mi a kombináció? ────────────────────────────────────
  { type: 'section', title: 'Mi a kombináció?' },
  {
    type: 'text',
    body: `Képzeld el, hogy 3 diák ($A$, $B$, $C$) közül ki kell választanunk **2-t**. Két teljesen különböző kérdést tehetünk fel:
- **1. kérdés (variáció):** Egyikük legyen az *elnök*, másikuk a *titkár*. Itt az $(A, B)$ és a $(B, A)$ **két különböző** eredmény, ezért $3 \\cdot 2 = 6$ lehetőség van.
- **2. kérdés (kombináció):** Mindketten egyszerűen *tagjai* legyenek egy 2 fős bizottságnak. Itt az $\\{A, B\\}$ és a $\\{B, A\\}$ **ugyanaz a bizottság**, így minden kiválasztást 2-szer számoltunk volna meg. Ha elosztunk $2! = 2$-vel, csak $6 / 2 = 3$ különböző bizottság marad: $\\{A, B\\}$, $\\{A, C\\}$ és $\\{B, C\\}$.`,
  },
  {
    type: 'figure',
    figure: <VariationVsCombination />,
    caption: 'A 6 rendezett pár (variáció) 3 rendezetlen részhalmazra (kombináció) esik szét: minden 2 elemű halmaz 2!-szor szerepel.',
  },
  {
    type: 'definition',
    term: 'Kombináció (ismétlés nélküli)',
    body: `Egy $n$ különböző elemből álló halmaz **$k$-adosztályú (ismétlés nélküli) kombinációjának** nevezzük a halmaz egy **$k$-elemű részhalmazát** ($0 \\le k \\le n$).

Mivel egy halmazban az elemek **sorrendje nem számít** és minden elem **legfeljebb egyszer** szerepelhet, a $k$-adosztályú kombinációk száma megegyezik az $n$-elemű halmaz $k$-elemű részhalmazainak számával. Jele:

$$
C_n^k = \\binom{n}{k} \\quad (\\text{kiolvasva: „}n\\text{ alatt a }k\\text{”}).
$$`,
  },
  {
    type: 'tip',
    title: 'A „cseréld fel őket!” próba',
    body: `Ha bizonytalan vagy, hogy kombinációval vagy variációval van-e dolgod, végezd el fejben a következő próbát: **válassz ki egy konkrét eredményt, és cseréld fel benne két elem sorrendjét!**
- Ha **ugyanazt** az eredményt kapod (pl. Peti és Anna ugyanaz a 2 fős csapat, mint Anna és Peti) → **kombináció**.
- Ha **más** eredményt kapsz (pl. Peti elnök, Anna titkár nem ugyanaz, mint Anna elnök, Peti titkár) → **variáció**.`,
  },

  // ── 2. Az „n alatt a k” képlete és számológépes kiszámítása ─
  { type: 'section', title: 'Az „n alatt a k” képlete és számológépes kiszámítása' },
  {
    type: 'text',
    body: `Általánosan is ugyanúgy kapjuk meg a képletet, mint a 3 fős példában. Egy $n$-elemű halmazból $k$ különböző elemet **sorrendben** (variációként) $n(n-1)(n-2)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}$-féleképpen választhatunk ki. Mivel egy adott $k$-elemű részhalmaz elemeit $k!$-féleképpen rendezhetjük sorba, minden kombináció pontosan $k!$-szor szerepel a variációk között. Ezért elosztunk $k!$-sal.`,
  },
  {
    type: 'rule',
    title: 'A kombináció (binomiális együttható) képlete',
    body: `Bármely $0 \\le k \\le n$ egész számra:

$$
\\binom{n}{k} = \\frac{n!}{k! \\cdot (n-k)!} = \\frac{n \\cdot (n-1) \\cdot \\ldots \\cdot (n-k+1)}{k!}.
$$

*Szemléltetés:* $\\binom{10}{3} = \\dfrac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1} = 10 \\cdot 3 \\cdot 4 = 120$.

**Figyelem a jelölésre!** A $\\binom{n}{k}$ jelölésben **nincs törtvonal**! Ez nem az $\\frac{n}{k}$ hányados, hanem egy binomiális együttható.`,
  },
  {
    type: 'text',
    body: `A második, „rövidített” alak kézzel sokkal gyorsabb: a számlálóba $n$-től indulva **pontosan $k$ darab** csökkenő tényezőt írsz, a nevezőbe pedig $k!$-t. Mindig egyszerűsíts szorzás előtt — a végeredmény **mindig egész szám**, tehát a nevező maradéktalanul ki fog esni!`,
  },
  {
    type: 'tip',
    title: 'Számológépes kiszámítás (nCr gomb)',
    body: `Tudományos számológépen nem kell külön faktoriálisokat ütni: használd az **nCr** (sok gépen **Shift + ÷**) billentyűt!
- Például $\\binom{90}{5}$ kiszámítása: üsd be: **90** → **nCr** → **5** → **=** → eredmény: $43\\,949\\,268$.
- **Ellenőrzés:** ha a kijelzőn törtszám jelenik meg, rossz gombot nyomtál; ha *Math ERROR*-t ír, valószínűleg $k > n$-t adtál meg (felcserélted a két számot).`,
  },

  // ── 3. A binomiális együtthatók alaptulajdonságai ──────────
  { type: 'section', title: 'A binomiális együtthatók alaptulajdonságai' },
  {
    type: 'text',
    body: `A $\\binom{n}{k}$ számokat **binomiális együtthatóknak** is nevezzük (az elnevezés okát a binomiális tételnél látjuk). Három alapvető tulajdonságuk van, amelyeket középszinten is érdemes fejből tudni, mert rengeteg számolást megspórolnak.`,
  },
  {
    type: 'rule',
    title: 'Szélső értékek',
    body: `Minden $n \\ge 0$ egész számra:

$$
\\binom{n}{0} = 1, \\qquad \\binom{n}{n} = 1, \\qquad \\binom{n}{1} = n \\quad (n \\ge 1).
$$

**Miért $\\binom{n}{0} = 1$ és nem $0$?** Mert egy $n$-elemű halmaznak **pontosan 1 darab** 0-elemű részhalmaza van: az üres halmaz ($\\emptyset$). A képlet is ezt adja, hiszen $0! = 1$: $\\binom{n}{0} = \\frac{n!}{0! \\cdot n!} = 1$.`,
  },
  {
    type: 'rule',
    title: 'Szimmetria-tulajdonság',
    body: `Bármely $0 \\le k \\le n$ esetén:

$$
\\binom{n}{k} = \\binom{n}{n-k}.
$$

**Kombinatorikai jelentése:** Ha $n$ emberből kiválasztunk $k$-t a csapatba, azzal egyértelműen megmondtuk, melyik $n - k$ ember marad ki. Ugyanannyiféleképpen választható ki a $k$ bent lévő, mint az $n - k$ kimaradó.

*Szemléltetés:* $\\binom{12}{10} = \\binom{12}{2} = \\dfrac{12 \\cdot 11}{2} = 66$ — nem kell 10 tényezőt felírni!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi $\\binom{8}{6}$ értéke?`,
        options: ['$28$', '$48$', '$56$'],
        correct: 0,
        feedback: `A szimmetria miatt $\\binom{8}{6} = \\binom{8}{2} = \\frac{8 \\cdot 7}{2} = 28$. A 56 a 2-vel való osztás elhagyása (az a variáció).`,
      },
      {
        question: `Mennyi $\\binom{9}{0} + \\binom{9}{1}$?`,
        options: ['$9$', '$10$', '$11$'],
        correct: 1,
        feedback: `$\\binom{9}{0} = 1$ (az üres halmaz 1-féleképpen választható ki) és $\\binom{9}{1} = 9$, így az összeg $1 + 9 = 10$.`,
      },
      {
        question: `Egy 12 fős egyesületből 5 tagú, azonos jogkörű bizottságot választanak. Hányféleképpen lehetséges ez?`,
        options: ['$12^5$', '$\\binom{12}{5}$', '$12 \\cdot 11 \\cdot 10 \\cdot 9 \\cdot 8$'],
        correct: 1,
        feedback: `A tagok azonos jogkörűek, tehát a sorrend nem számít, és egy ember csak egyszer kerülhet be: ez ismétlés nélküli kombináció, $\\binom{12}{5} = 792$.`,
      },
    ],
  },

  // ── 4. A Pascal-háromszög ──────────────────────────────────
  { type: 'section', title: 'A Pascal-háromszög' },
  {
    type: 'text',
    body: `Ha a binomiális együtthatókat sorokba rendezzük — a 0. sorba $\\binom{0}{0}$-t, az 1. sorba $\\binom{1}{0}$-t és $\\binom{1}{1}$-et, általánosan az $n$-edik sorba a $\\binom{n}{0}, \\binom{n}{1}, \\dots, \\binom{n}{n}$ számokat —, megkapjuk a **Pascal-háromszöget**. A két szélén mindig $1$-esek állnak, minden belső elem pedig a közvetlenül felette álló két szám összege.`,
  },
  {
    type: 'figure',
    figure: <PascalTriangle />,
    caption: 'A Pascal-háromszög 0–6. sora. A kiemelt példa a Pascal-szabályt mutatja: $4 + 6 = 10$, vagyis $\\binom{4}{1} + \\binom{4}{2} = \\binom{5}{2}$.',
  },
  {
    type: 'rule',
    title: 'A Pascal-szabály (összeadási azonosság)',
    body: `Minden $1 \\le k \\le n$ egész számra:

$$
\\binom{n}{k-1} + \\binom{n}{k} = \\binom{n+1}{k}.
$$

**Intuitív magyarázat:** Ha $n+1$ ember között van Anna is, és $k$ főt választunk, két eset van:
- Anna **benne van** a csapatban → a maradék $n$ főből még $k-1$-et választunk: $\\binom{n}{k-1}$;
- Anna **nincs benne** → a maradék $n$ főből választunk mind a $k$ főt: $\\binom{n}{k}$.`,
  },
  {
    type: 'figure',
    figure: <PascalSymmetryAndRowSums />,
    caption: 'A Pascal-háromszög tengelyesen szimmetrikus, az $n$-edik sor elemeinek összege pedig pontosan $2^n$.',
  },
  {
    type: 'rule',
    title: 'A sorösszeg tulajdonság (részhalmazok száma)',
    body: `A Pascal-háromszög $n$-edik sorában álló számok összege:

$$
\\binom{n}{0} + \\binom{n}{1} + \\binom{n}{2} + \\dots + \\binom{n}{n} = 2^n.
$$

**Miért?** A bal oldal összeszámolja egy $n$-elemű halmaz összes $0$-, $1$-, $2$-, …, $n$-elemű részhalmazát — vagyis az **összes részhalmaz** számát. Másrészt minden elemnél 2 választásunk van (bekerül-e a részhalmazba vagy sem), ami $2 \\cdot 2 \\cdots 2 = 2^n$ lehetőség.`,
  },
  {
    type: 'tip',
    title: 'A 0. sorról ne feledkezz meg!',
    body: `A Pascal-háromszög számozása **$n = 0$-val indul**! Az „$n$-edik sorban” $n + 1$ szám áll, és a második szám mindig maga az $n$ (mert $\\binom{n}{1} = n$). Ha bizonytalan vagy, melyik sorban jársz, nézd meg a második elemet: pl. az $1, 6, 15, 20, 15, 6, 1$ a **6. sor**.`,
  },

  // ── 5. Kézfogások, átlók és geometriai kiválasztások ───────
  { type: 'section', title: 'Kézfogások, átlók és geometriai kiválasztások' },
  {
    type: 'text',
    body: `A kombináció egyik leggyakoribb érettségi megjelenése, amikor párokat, szakaszokat vagy sokszögeket kell megszámolni. A kulcsgondolat minden esetben ugyanaz: **egy kézfogáshoz, egy mérkőzéshez vagy egy szakaszhoz pontosan 2 elem (ember, csapat, csúcs) kell, és a sorrendjük nem számít**.`,
  },
  {
    type: 'figure',
    figure: <PolygonDiagonals n={6} />,
    caption: 'Egy hatszög 6 csúcsából $\\binom{6}{2} = 15$ csúcspár választható ki: 6 közülük oldal, a maradék $15 - 6 = 9$ pedig átló.',
  },
  {
    type: 'rule',
    title: 'Kézfogások, körmérkőzés és konvex n-szög átlói',
    body: `- **$n$ ember kézfogásai** (vagy $n$ csapat egyfordulós körmérkőzése): minden pár egyszer találkozik, így $\\binom{n}{2} = \\dfrac{n(n-1)}{2}$.
- **Konvex $n$-szög átlóinak száma** ($n \\ge 3$): bármely 2 csúcsot összekötve $\\binom{n}{2}$ szakaszt kapunk, ebből $n$ darab oldal, a többi átló:
$$
d_n = \\binom{n}{2} - n = \\frac{n(n-1)}{2} - n = \\frac{n(n-3)}{2}.
$$
- **Háromszögek száma $n$ pontból** (ha nincs 3 egy egyenesen): minden 3 pont egy háromszöget határoz meg, tehát $\\binom{n}{3}$.`,
  },
  {
    type: 'tip',
    title: 'Oda-vissza mérkőzés ≠ egyfordulós körmérkőzés!',
    body: `Mindig olvasd el pontosan a szöveget! Ha minden csapat **egyszer** játszik mindenkivel, az $\\binom{n}{2} = \\frac{n(n-1)}{2}$ meccs. Ha **oda-vissza** (hazai és vendég pályán is) játszanak, akkor a párokat kétszer számoljuk: $2\\binom{n}{2} = n(n-1)$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi a Pascal-háromszög 6. sorában álló számok összege?`,
        options: ['$32$', '$64$', '$128$'],
        correct: 1,
        feedback: `Az $n$-edik sor összege $2^n$, tehát a 6. soré $2^6 = 64$ (ellenőrzés: $1 + 6 + 15 + 20 + 15 + 6 + 1 = 64$).`,
      },
      {
        question: `Melyik binomiális együtthatóval egyenlő a $\\binom{11}{4} + \\binom{11}{5}$ összeg?`,
        options: ['$\\binom{12}{5}$', '$\\binom{12}{4}$', '$\\binom{11}{9}$'],
        correct: 0,
        feedback: `A Pascal-szabály szerint $\\binom{n}{k-1} + \\binom{n}{k} = \\binom{n+1}{k}$. Itt $n = 11$ és $k = 5$, így az összeg $\\binom{12}{5}$.`,
      },
      {
        question: `Hány átlója van egy konvex nyolcszögnek?`,
        options: ['$28$', '$20$', '$16$'],
        correct: 1,
        feedback: `Összes csúcspár: $\\binom{8}{2} = 28$. Ebből levonjuk a 8 oldalt: $28 - 8 = 20$ átló. (Képlettel: $\\frac{8 \\cdot 5}{2} = 20$.)`,
      },
    ],
  },

  // ── 6. Csapatválasztás, lottó és a komplementer módszer ────
  { type: 'section', title: 'Csapatválasztás, lottó és a komplementer módszer' },
  {
    type: 'text',
    body: `Az érettségi II. részében a kombinációt szinte mindig a **szorzási és összeadási szabállyal** együtt használjuk. Tipikus helyzet: két csoportból (pl. fiúk és lányok, jó és hibás alkatrészek, nyerő és nem nyerő lottószámok) kell egyszerre választani.`,
  },
  {
    type: 'rule',
    title: 'Kiválasztás két csoportból (lottó-modell)',
    body: `Ha egy $A + B$ elemű halmazban van $A$ darab „jó” és $B$ darab „többi” elem, és összesen $k$ elemet választunk úgy, hogy pontosan $r$ legyen „jó” (és így $k - r$ a „többi” közül):

$$
\\binom{A}{r} \\cdot \\binom{B}{k - r}.
$$

*Szemléltetés (ötös lottó – 3 találat):* a 90 számból 5 a nyerő, 85 nem nyerő. A pontosan 3 találatos szelvények száma: $\\binom{5}{3} \\cdot \\binom{85}{2} = 10 \\cdot 3570 = 35\\,700$. (Az összes lehetséges szelvény száma $\\binom{90}{5} = 43\\,949\\,268$.)`,
  },
  {
    type: 'rule',
    title: 'A komplementer módszer („legalább egy”)',
    body: `Ha a feltétel úgy szól, hogy **„legalább egy…”**, majdnem mindig gyorsabb és biztonságosabb az **összes esetből kivonni a tiltott (rossz) eseteket**:

$$
\\text{Legalább 1 jó} = \\text{Összes eset} - \\text{Egyetlen jó sincs}.
$$

*Szemléltetés:* 8 fiú és 6 lány közül 3 fős csapatot választunk úgy, hogy legyen benne legalább 1 lány.
- Összes 3 fős csapat: $\\binom{14}{3} = 364$.
- Csak fiúkból álló csapat (0 lány): $\\binom{8}{3} = 56$.
- Legalább 1 lány: $364 - 56 = 308$.`,
  },
  {
    type: 'tip',
    title: 'Kerüld el a „legalább 1” csapdáját!',
    body: `Nagyon gyakori hiba a fenti feladatot így számolni: „válasszunk előbb 1 lányt $\\binom{6}{1}$-féleképpen, majd a maradék 13 emberből még 2-t $\\binom{13}{2}$-féleképpen”. Ez $6 \\cdot 78 = 468$-at ad, ami **túlszámolás**! Egy 2 lányból és 1 fiúból álló csapatot ugyanis 2-szer számol (attól függően, melyik lányt választottuk „elsőként”). Használd vagy a **komplementer módszert**, vagy **külön eseteket** (1 lány + 2 lány + 3 lány: $\\binom{6}{1}\\binom{8}{2} + \\binom{6}{2}\\binom{8}{1} + \\binom{6}{3} = 168 + 120 + 20 = 308$).`,
  },

  // ── 7. Rácsutak – kombináció vizuálisan ────────────────────
  { type: 'section', title: 'Rácsutak – kombináció vizuálisan' },
  {
    type: 'text',
    body: `Egy szép, szemléletes kombinációs feladat a **rácsutak megszámolása**: egy téglalap alakú utcahálózat bal alsó $A$ sarkából a jobb felső $B$ sarkába szeretnénk eljutni a legrövidebb úton, azaz csak **jobbra (J)** és **felfelé (F)** léphetünk.`,
  },
  {
    type: 'figure',
    figure: <GridPaths cols={4} rows={3} />,
    caption: 'Egy $4 \\times 3$-as rácson minden legrövidebb út 7 lépésből áll: 4 jobbra és 3 fel. A legrövidebb utak száma $\\binom{7}{4} = \\binom{7}{3} = 35$.',
  },
  {
    type: 'rule',
    title: 'Legrövidebb rácsutak száma',
    body: `Ha $A$-ból $B$-be $m$ egységet kell jobbra és $n$ egységet felfelé haladni, akkor minden legrövidebb út $m + n$ lépésből áll. Az utat egyértelműen meghatározza, hogy az $m + n$ lépés közül **melyik $m$ lépés legyen jobbra** (a többi automatikusan felfelé):

$$
\\binom{m + n}{m} = \\binom{m + n}{n}.
$$`,
  },
  {
    type: 'tip',
    title: 'Kötelező vagy tiltott köztes pont',
    body: `- Ha az útnak **át kell haladnia** egy köztes $C$ ponton, bontsd két részre: $(A \\to C) \\cdot (C \\to B)$ (szorzási szabály).
- Ha egy $C$ pontot **el kell kerülni**, használd a komplementer módszert: $(\\text{összes } A \\to B) - (\\text{összes } C\\text{-n átmenő})$.`,
  },

  // ── 8. Mikor kombináció, mikor variáció? ───────────────────
  { type: 'section', title: 'Mikor kombináció, mikor variáció?' },
  {
    type: 'text',
    body: `A kombinatorika feladatok többsége nem a számoláson, hanem a **modell kiválasztásán** múlik. Két egyszerű kérdéssel minden alapeset egyértelműen besorolható: **1. Számít-e a sorrend?** és **2. Ismétlődhet-e elem?**`,
  },
  {
    type: 'figure',
    figure: <CombinatoricsDecisionTree />,
    caption: 'Kombinatorikai döntési fa: két igen/nem kérdéssel kiválasztható a megfelelő képlet.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy dobozban 6 piros és 4 kék golyó van. Egyszerre kihúzunk 3 golyót. Hányféleképpen lehet köztük **legalább 1 kék**?`,
        options: ['$100$', '$120$', '$80$'],
        correct: 0,
        feedback: `Komplementer módszer: összes húzás $\\binom{10}{3} = 120$, csak piros húzások $\\binom{6}{3} = 20$. Legalább 1 kék: $120 - 20 = 100$.`,
      },
      {
        question: `Hány legrövidebb út vezet egy $5 \\times 2$-es rács bal alsó sarkából a jobb felsőbe?`,
        options: ['$10$', '$21$', '$35$'],
        correct: 1,
        feedback: `Összesen $5 + 2 = 7$ lépést teszünk, ebből 2 felfelé (és 5 jobbra): $\\binom{7}{2} = \\frac{7 \\cdot 6}{2} = 21$.`,
      },
      {
        question: `10 versenyző indul egy futamon. Hányféleképpen alakulhat ki az arany-, ezüst- és bronzérmes sorrendje?`,
        options: ['$\\binom{10}{3} = 120$', '$10 \\cdot 9 \\cdot 8 = 720$', '$10^3 = 1000$'],
        correct: 1,
        feedback: `Az érmek különbözőek, tehát a **sorrend számít**, és ugyanaz a versenyző nem kaphat két érmet (nincs ismétlés) → variáció: $10 \\cdot 9 \\cdot 8 = 720$.`,
      },
    ],
  },

  // ── 9. Ismétléses kombináció – golyók és pálcikák (EMELT) ──
  { type: 'section', title: 'Ismétléses kombináció – golyók és pálcikák', levels: EMELT },
  {
    type: 'definition',
    term: 'Ismétléses kombináció',
    levels: EMELT,
    body: `Ha $n$ különböző fajta elemből választunk ki $k$ darabot úgy, hogy a **sorrend nem számít**, de **bármelyik fajtából többet is választhatunk** (ismétlés megengedett, sőt $k > n$ is lehet!), akkor $n$ elem $k$-adosztályú **ismétléses kombinációjáról** beszélünk. Száma:

$$
C_n^{k,\\text{ism}} = \\binom{n + k - 1}{k} = \\binom{n + k - 1}{n - 1}.
$$`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Honnan jön a képlet? A „golyók és pálcikák” (stars and bars) modell.** Tegyük fel, hogy $n = 3$ ízű fagylaltból (eper, csoki, vanília) kérünk $k = 5$ gombócot egy tálkába (a sorrend nem számít). Minden vásárlást leírhatunk $5$ egyforma golyóval és $3 - 1 = 2$ elválasztó pálcikával: a pálcikák 3 rekeszre osztják a sort, az első rekeszbe kerülő golyók száma az eper-, a másodiké a csoki-, a harmadiké a vaníliagombócok száma (üres rekesz = 0 gombóc abból az ízből).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <StarsAndBars />,
    caption: '5 golyó és 2 elválasztó pálcika összesen 7 helyen: a 2 pálcika (vagy az 5 golyó) helyének kiválasztása $\\binom{7}{2} = \\binom{7}{5} = 21$.',
  },
  {
    type: 'rule',
    title: 'Egész megoldások száma (egyenlet-átírás)',
    levels: EMELT,
    body: `Az $x_1 + x_2 + \\dots + x_n = k$ egyenlet:
- **nemnegatív egész** ($x_i \\ge 0$) megoldásainak száma: $\\binom{n + k - 1}{k} = \\binom{n + k - 1}{n - 1}$;
- **pozitív egész** ($x_i \\ge 1$, azaz minden fajtából legalább 1) megoldásainak száma ($k \\ge n$): adjunk előre 1-et minden változónak ($y_i = x_i - 1 \\ge 0$), a maradék $k - n$ darabot osszuk szét:
$$
\\binom{n + (k - n) - 1}{n - 1} = \\binom{k - 1}{n - 1}.
$$

*Szemléltetés:* $x_1 + x_2 + x_3 + x_4 = 10$ esetén nemnegatív megoldás $\\binom{13}{3} = 286$, pozitív megoldás $\\binom{9}{3} = 84$ van.`,
  },
  {
    type: 'tip',
    title: 'Ne cseréld fel az n-et és a k-t!',
    levels: EMELT,
    body: `Ismétléses kombinációnál **mindig** írd fel külön:
- $n$ = a **fajták** (rekeszek, ízek, címletek) száma → ennyinél **eggyel kevesebb** ($n - 1$) pálcika kell!
- $k$ = a **kiválasztott darabok** (golyók, gombócok) száma.
A felső szám mindig **golyók + pálcikák** $= k + (n - 1)$, az alsó pedig a golyók ($k$) vagy a pálcikák ($n - 1$) száma.`,
  },

  // ── 10. A binomiális együtthatók azonosságai és bizonyításuk (EMELT)
  { type: 'section', title: 'A binomiális együtthatók azonosságai és bizonyításuk', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten (az írásbelin és a szóbelin is) gyakran kérik a binomiális együtthatók legfontosabb azonosságainak **bizonyítását**. Két elegáns út van: az **algebrai bizonyítás** (a faktoriálisos képlettel, közös nevezőre hozással) és a **kombinatorikai bizonyítás** (ugyanazt a halmazt kétféleképpen számoljuk meg).`,
  },
  {
    type: 'rule',
    title: 'A Pascal-szabály algebrai bizonyítása',
    levels: EMELT,
    body: `Igazoljuk, hogy $\\binom{n}{k-1} + \\binom{n}{k} = \\binom{n+1}{k}$ minden $1 \\le k \\le n$ esetén!

$$
\\binom{n}{k-1} + \\binom{n}{k} = \\frac{n!}{(k-1)!\\,(n-k+1)!} + \\frac{n!}{k!\\,(n-k)!}.
$$

A közös nevező $k!\\,(n-k+1)!$ — az első törtet $k$-val, a másodikat $(n-k+1)$-gyel bővítjük:

$$
= \\frac{n! \\cdot k + n! \\cdot (n-k+1)}{k!\\,(n-k+1)!} = \\frac{n! \\cdot (n+1)}{k!\\,(n+1-k)!} = \\frac{(n+1)!}{k!\\,(n+1-k)!} = \\binom{n+1}{k}.
$$`,
  },
  {
    type: 'rule',
    title: 'További fontos azonosságok',
    levels: EMELT,
    body: `- **Váltakozó előjelű sorösszeg** ($n \\ge 1$):
$$
\\binom{n}{0} - \\binom{n}{1} + \\binom{n}{2} - \\dots + (-1)^n \\binom{n}{n} = 0.
$$
Ebből következik, hogy a **páros** és a **páratlan** sorszámú binomiális együtthatók összege egyenlő, és mindkettő $2^{n-1}$ (egy $n$-elemű halmaznak ugyanannyi páros és páratlan elemszámú részhalmaza van).
- **Felszívási (bizottság-kapitány) azonosság:**
$$
k \\cdot \\binom{n}{k} = n \\cdot \\binom{n-1}{k-1}.
$$
*Kombinatorikai bizonyítás:* $n$ főből $k$ fős csapatot és azon belül 1 kapitányt kétféleképpen választhatunk: előbb a csapatot, majd belőle a kapitányt ($\\binom{n}{k} \\cdot k$), vagy előbb a kapitányt $n$ főből, majd a maradék $n-1$ főből $k-1$ csapattársat ($n \\cdot \\binom{n-1}{k-1}$).`,
  },

  // ── 11. A binomiális tétel és alkalmazásai (EMELT) ─────────
  { type: 'section', title: 'A binomiális tétel és alkalmazásai', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Középiskolából jól ismered az $(a+b)^2 = a^2 + 2ab + b^2$ és az $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ nevezetes azonosságokat. Miért éppen a Pascal-háromszög $2.$ és $3.$ sora jelenik meg együtthatóként? Ha az $(a+b)^n = (a+b)(a+b)\\cdots(a+b)$ szorzatot zárójelbontással kifejtjük, minden tagot úgy kapunk, hogy az $n$ darab zárójel mindegyikéből vagy $a$-t, vagy $b$-t választunk. Az $a^{n-k}b^k$ szorzat pontosan annyiszor jelenik meg, ahányféleképpen az $n$ zárójel közül kiválaszthatjuk azt a $k$-t, amelyből $b$-t veszünk: ez éppen $\\binom{n}{k}$!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <BinomialExpansionStructure />,
    caption: 'Az $(a+b)^4$ kifejtésének tagjai: az együtthatók a 4. Pascal-sorból jönnek, a kitevők összege minden tagban 4.',
  },
  {
    type: 'rule',
    title: 'A binomiális tétel',
    levels: EMELT,
    body: `Bármely $a, b \\in \\mathbb{R}$ valós számra és $n \\in \\mathbb{N}^+$ pozitív egészre:

$$
(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k = \\binom{n}{0}a^n + \\binom{n}{1}a^{n-1}b + \\binom{n}{2}a^{n-2}b^2 + \\dots + \\binom{n}{n}b^n.
$$

- A kifejtésnek (összevonás előtt) **$n + 1$ tagja** van.
- A **$(k+1)$-edik (általános) tag**: $T_{k+1} = \\binom{n}{k} a^{n-k} b^k$ ($k = 0, 1, \\dots, n$).
- Speciális helyettesítések:
  - $a = 1, b = 1 \\implies \\sum_{k=0}^n \\binom{n}{k} = 2^n$ (sorösszeg bizonyítása!);
  - $a = 1, b = -1 \\implies \\sum_{k=0}^n (-1)^k \\binom{n}{k} = 0$ (váltakozó előjelű összeg bizonyítása!).`,
  },
  {
    type: 'tip',
    title: 'Konkrét tag megkeresése (pl. konstans tag)',
    levels: EMELT,
    body: `Ne fejtsd ki az egész hatványt! Írd fel az **általános tagot** ($k$-val), gyűjtsd egybe az $x$ kitevőjét, és tedd egyenlővé a keresett kitevővel (konstans tagnál $0$-val).
- Például $(2x - 1)^5$ kifejtésében az $x^3$-as tag: $T_{k+1} = \\binom{5}{k}(2x)^{5-k}(-1)^k$. Az $x$ kitevője $5 - k = 3 \\implies k = 2$, így a tag $\\binom{5}{2} \\cdot (2x)^3 \\cdot (-1)^2 = 10 \\cdot 8x^3 \\cdot 1 = 80x^3$.
- **Figyelj a mínusz jelre!** A kivonást mindig $(a + (-b))^n$-ként kezeld, hogy a $(-1)^k$ előjel ne maradjon le.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `4 fajta süteményből szeretnénk 6 darabot venni (egy fajtából többet is vehetünk, akár 0-t is). Hányféleképpen tehetjük meg?`,
        options: ['$84$', '$210$', '$126$'],
        correct: 0,
        feedback: `Ismétléses kombináció: $n = 4$ fajta (3 pálcika), $k = 6$ darab (6 golyó), így $\\binom{4 + 6 - 1}{6} = \\binom{9}{6} = \\binom{9}{3} = \\frac{9 \\cdot 8 \\cdot 7}{6} = 84$.`,
      },
      {
        question: `Mennyi $\\binom{10}{0} - \\binom{10}{1} + \\binom{10}{2} - \\dots + \\binom{10}{10}$ értéke?`,
        options: ['$0$', '$2^{10}$', '$1$'],
        correct: 0,
        feedback: `A binomiális tételben $a = 1, b = -1$ helyettesítéssel ez éppen $(1 - 1)^{10} = 0^{10} = 0$.`,
      },
      {
        question: `Mennyi az $x^4$-es tag együtthatója az $(x + 2)^6$ kifejtésében?`,
        options: ['$15$', '$30$', '$60$'],
        correct: 2,
        feedback: `Az általános tag $\\binom{6}{k} x^{6-k} 2^k$. A $6 - k = 4 \\implies k = 2$ esetben az együttható $\\binom{6}{2} \\cdot 2^2 = 15 \\cdot 4 = 60$.`,
      },
      {
        question: `Hány tagból áll az $(a + b)^{12}$ kifejtése?`,
        options: ['$12$', '$13$', '$14$'],
        correct: 1,
        feedback: `A $k$ index $0$-tól $12$-ig fut, így pontosan $n + 1 = 13$ tag keletkezik.`,
      },
    ],
  },

  // ── Összefoglalás ──────────────────────────────────────────
  {
    type: 'summary',
    items: [
      '**Kombináció:** $n$ különböző elemből $k$ kiválasztása **sorrend nélkül**, ismétlés nélkül: $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$ (számológépen **nCr**).',
      '**Alaptulajdonságok:** $\\binom{n}{0} = \\binom{n}{n} = 1$, $\\binom{n}{1} = n$, szimmetria $\\binom{n}{k} = \\binom{n}{n-k}$.',
      '**Pascal-háromszög:** $\\binom{n}{k-1} + \\binom{n}{k} = \\binom{n+1}{k}$, az $n$-edik sor összege $2^n$ (összes részhalmaz száma).',
      '**Klasszikus modellek:** kézfogások $\\binom{n}{2}$, $n$-szög átlói $\\binom{n}{2} - n$, lottó/csoportos kiválasztás $\\binom{A}{r}\\binom{B}{k-r}$, rácsutak $\\binom{m+n}{m}$, „legalább 1” → komplementer módszer.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Ismétléses kombináció (emelt):** $n$ fajtából $k$ darab sorrend nélkül, ismétléssel: $\\binom{n+k-1}{k}$ (golyók és $n-1$ pálcika); pozitív egész megoldások ($x_i \\ge 1$): $\\binom{k-1}{n-1}$.',
      '**Binomiális tétel (emelt):** $(a+b)^n = \\sum_{k=0}^n \\binom{n}{k} a^{n-k} b^k$; az általános tag $\\binom{n}{k}a^{n-k}b^k$, összesen $n+1$ tag.',
      '**Azonosságok bizonyítása (emelt):** Pascal-szabály algebrai (közös nevező) és kombinatorikai úton; $a=1, b=\\pm 1$ behelyettesítéssel sorösszeg ($2^n$) és váltakozó előjelű összeg ($0$).',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a kidolgozott feladatokat! Lépésenként végigmegyünk a kézfogásos, lottós, rácsutas és „legalább egy” típusú példákon, a tipikus hibákon és négy teljes pontozású érettségi feladaton.`,
  },
];
