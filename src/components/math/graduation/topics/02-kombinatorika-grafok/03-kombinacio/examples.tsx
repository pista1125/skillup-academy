import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BinomialExpansionStructure,
  GridPaths,
  PolygonDiagonals,
  StarsAndBars,
  VariationVsCombination,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 2.3 Kombináció, binomiális együtthatók – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const kombinacioExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Binomiális együtthatók kézzel és szimmetriával',
    difficulty: 1,
    basedOn: 'Az „n alatt a k” képlete és számológépes kiszámítása',
    levels: KOZEP,
    problem: `Számold ki számológép nélkül a következő értékeket:
a) $\\binom{9}{3}$,
b) $\\binom{15}{13}$,
c) $\\binom{7}{0} + \\binom{7}{1} + \\binom{7}{7}$.`,
    steps: [
      {
        text: `**a)** A számlálóba 9-től indulva 3 csökkenő tényezőt írunk, a nevezőbe $3!$-t, és egyszerűsítünk:
$$
\\binom{9}{3} = \\frac{9 \\cdot 8 \\cdot 7}{3 \\cdot 2 \\cdot 1} = 3 \\cdot 4 \\cdot 7 = 84.
$$`,
      },
      {
        text: `**b)** A szimmetria-tulajdonság miatt $\\binom{15}{13} = \\binom{15}{15 - 13} = \\binom{15}{2}$:
$$
\\binom{15}{2} = \\frac{15 \\cdot 14}{2} = 15 \\cdot 7 = 105.
$$`,
      },
      {
        text: `**c)** A szélső értékek alapján $\\binom{7}{0} = 1$, $\\binom{7}{1} = 7$ és $\\binom{7}{7} = 1$, tehát az összeg $1 + 7 + 1 = 9$.`,
      },
    ],
    answer: `a) $84$; b) $105$; c) $9$.`,
  },
  {
    type: 'example',
    title: 'Hétszög átlói és kézfogások',
    difficulty: 1,
    basedOn: 'Kézfogások, átlók és geometriai kiválasztások',
    problem: `a) Hány átlója van egy konvex hétszögnek?
b) Egy 12 fős találkozón mindenki mindenkivel pontosan egyszer kezet fog. Hány kézfogás történik összesen?`,
    steps: [
      {
        text: `**a)** A 7 csúcs közül bármely 2-t összekötve $\\binom{7}{2} = \\dfrac{7 \\cdot 6}{2} = 21$ szakaszt kapunk. Ebből 7 darab a hétszög oldala, a többi átló:
$$
21 - 7 = 14.
$$`,
        figure: <PolygonDiagonals n={7} />,
      },
      {
        text: `**b)** Egy kézfogáshoz 2 ember kell, és a sorrendjük nem számít, ezért a kézfogások száma:
$$
\\binom{12}{2} = \\frac{12 \\cdot 11}{2} = 66.
$$`,
      },
    ],
    answer: `a) $14$ átló; b) $66$ kézfogás.`,
  },
  {
    type: 'example',
    title: 'Bizottság vs. tisztségviselők',
    difficulty: 1,
    basedOn: 'Mikor kombináció, mikor variáció?',
    levels: KOZEP,
    problem: `Egy 10 fős szakkörből 3 diákot választunk ki. Hányféleképpen tehetjük meg, ha:
a) egy 3 fős, azonos jogkörű szervezőbizottságot alakítunk;
b) egyikük lesz az elnök, a másik az alelnök, a harmadik a pénztáros?`,
    steps: [
      {
        text: `**a)** Azonos jogkörű tagoknál a sorrend **nem számít**, és egy diák csak egyszer választható → kombináció:
$$
\\binom{10}{3} = \\frac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1} = 120.
$$`,
        figure: <VariationVsCombination />,
      },
      {
        text: `**b)** A három tisztség különböző, tehát a sorrend **számít** → ismétlés nélküli variáció:
$$
10 \\cdot 9 \\cdot 8 = 720.
$$
*(Ellenőrzés: $720 = 120 \\cdot 3!$, mert minden 3 fős bizottságon belül $3! = 6$-féleképpen oszthatjuk ki a 3 tisztséget.)*`,
      },
    ],
    answer: `a) $120$-féleképpen; b) $720$-féleképpen.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Csapatválasztás két csoportból és „legalább egy”',
    difficulty: 2,
    basedOn: 'Csapatválasztás, lottó és a komplementer módszer',
    problem: `Egy 12 fős társaságban 7 lány és 5 fiú van. Hányféleképpen választható ki közülük egy 4 fős csapat úgy, hogy:
a) pontosan 2 lány és 2 fiú legyen benne;
b) legalább 1 fiú legyen benne?`,
    steps: [
      {
        text: `**a)** A 7 lány közül 2-t $\\binom{7}{2} = 21$-féleképpen, az 5 fiú közül 2-t $\\binom{5}{2} = 10$-féleképpen választhatunk. A két választás független, ezért a szorzási szabállyal:
$$
\\binom{7}{2} \\cdot \\binom{5}{2} = 21 \\cdot 10 = 210.
$$`,
      },
      {
        text: `**b)** A **komplementer módszerrel** az összes 4 fős csapatból levonjuk azokat, amelyekben **egyetlen fiú sincs** (vagyis csak lányokból állnak):
$$
\\binom{12}{4} - \\binom{7}{4} = \\frac{12 \\cdot 11 \\cdot 10 \\cdot 9}{24} - \\frac{7 \\cdot 6 \\cdot 5}{6} = 495 - 35 = 460.
$$`,
      },
    ],
    answer: `a) $210$-féleképpen; b) $460$-féleképpen.`,
  },
  {
    type: 'example',
    title: 'Rácsutak kötelező köztes ponttal',
    difficulty: 2,
    basedOn: 'Rácsutak – kombináció vizuálisan',
    problem: `Egy téglalap alakú rácson az $A(0; 0)$ pontból a $B(6; 4)$ pontba szeretnénk eljutni a legrövidebb úton (csak jobbra és felfelé lépve).
a) Hány ilyen út létezik összesen?
b) Hány út halad át a $C(4; 3)$ ponton?`,
    steps: [
      {
        text: `**a)** $A(0;0)$-ból $B(6;4)$-be 6 jobbra és 4 fel lépés vezet, összesen 10 lépés:
$$
\\binom{10}{4} = \\frac{10 \\cdot 9 \\cdot 8 \\cdot 7}{24} = 210.
$$`,
      },
      {
        text: `**b)** Bontsuk az utat két szakaszra! $A(0;0) \\to C(4;3)$: 4 jobbra és 3 fel, azaz $\\binom{7}{3} = 35$ út. Innen $C(4;3) \\to B(6;4)$: $6 - 4 = 2$ jobbra és $4 - 3 = 1$ fel, azaz $\\binom{3}{1} = 3$ út. A szorzási szabállyal:
$$
35 \\cdot 3 = 105.
$$`,
        figure: <GridPaths cols={4} rows={3} />,
      },
    ],
    answer: `a) $210$ út; b) $105$ út.`,
  },
  {
    type: 'example',
    title: 'Részhalmazok száma és hatos lottó',
    difficulty: 2,
    basedOn: 'A Pascal-háromszög',
    problem: `a) Egy 8-elemű halmaznak hány **legalább 2-elemű** részhalmaza van?
b) A hatos lottón 45 számból 6-ot húznak ki. Hány olyan szelvény létezik, amelyen **pontosan 4 találat** van?`,
    steps: [
      {
        text: `**a)** A Pascal-háromszög 8. sorának összege az összes részhalmaz száma: $2^8 = 256$. Ebből levonjuk a 0-elemű ($\\binom{8}{0} = 1$) és az 1-elemű ($\\binom{8}{1} = 8$) részhalmazokat:
$$
256 - 1 - 8 = 247.
$$`,
      },
      {
        text: `**b)** A 6 kihúzott nyerőszámból 4-et kell eltalálnunk ($\\binom{6}{4} = 15$), a maradék $45 - 6 = 39$ nem nyerő számból pedig $6 - 4 = 2$-t kell megjelölnünk ($\\binom{39}{2} = \\frac{39 \\cdot 38}{2} = 741$):
$$
\\binom{6}{4} \\cdot \\binom{39}{2} = 15 \\cdot 741 = 11\\,115.
$$`,
      },
    ],
    answer: `a) $247$ részhalmaz; b) $11\\,115$ darab 4 találatos szelvény.`,
  },

  // ── Nehezebb feladatok ─────────────────────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Hányan voltak a konferencián?',
    difficulty: 3,
    basedOn: 'Kézfogások, átlók és geometriai kiválasztások',
    problem: `Egy konferencián minden résztvevő pontosan egyszer kezet fogott mindenki mással. Összesen $105$ kézfogás történt. Hány résztvevő volt a konferencián?`,
    steps: [
      {
        text: `Legyen a résztvevők száma $n$ ($n \\ge 2$ egész). A kézfogások száma $\\binom{n}{2} = \\dfrac{n(n-1)}{2}$, így:
$$
\\frac{n(n-1)}{2} = 105 \\implies n^2 - n - 210 = 0.
$$`,
      },
      {
        text: `Megoldjuk a másodfokú egyenletet:
$$
n_{1,2} = \\frac{1 \\pm \\sqrt{1 + 840}}{2} = \\frac{1 \\pm 29}{2} \\implies n_1 = 15, \\quad n_2 = -14.
$$
A negatív gyök nem lehet létszám, így $n = 15$. *(Ellenőrzés: $\\binom{15}{2} = \\frac{15 \\cdot 14}{2} = 105$.)*`,
      },
    ],
    answer: `$15$ résztvevő volt.`,
  },
  {
    type: 'example',
    title: 'Háromszögek két párhuzamos egyenes pontjaiból',
    difficulty: 3,
    basedOn: 'Csapatválasztás, lottó és a komplementer módszer',
    problem: `Két párhuzamos egyenes közül az elsőn $5$, a másikon $6$ pontot veszünk fel. Hány olyan háromszög létezik, amelynek csúcsai e $11$ pont közül valók?`,
    steps: [
      {
        text: `**1. út (esetszétválasztás):** Egy háromszög 3 csúcsa nem eshet egy egyenesre, ezért vagy **2 pont az elsőn és 1 a másikon**, vagy **1 pont az elsőn és 2 a másikon**:
$$
\\binom{5}{2}\\binom{6}{1} + \\binom{5}{1}\\binom{6}{2} = 10 \\cdot 6 + 5 \\cdot 15 = 60 + 75 = 135.
$$`,
      },
      {
        text: `**2. út (komplementer ellenőrzés):** A 11 pontból összesen $\\binom{11}{3} = 165$ ponthármas választható, ebből elfajult (egy egyenesen fekvő) az első egyenesről választott $\\binom{5}{3} = 10$ és a másodikról választott $\\binom{6}{3} = 20$ hármas:
$$
165 - 10 - 20 = 135.
$$`,
      },
    ],
    answer: `$135$ háromszög létezik.`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Péksütemények vásárlása alsó korlátokkal',
    difficulty: 2,
    basedOn: 'Ismétléses kombináció – golyók és pálcikák',
    levels: EMELT,
    problem: `Egy pékségben 4 fajta péksüteményt árulnak (kifli, zsömle, pogácsa, kakaós csiga), mindegyikből bőséges készlet van. Hányféleképpen vásárolhatunk 10 darabot, ha:
a) nincs megkötés;
b) minden fajtából legalább 1 darabot veszünk;
c) kakaós csigából legalább 3 darabot veszünk, a többiből bármennyit?`,
    steps: [
      {
        text: `**a)** Sorrend nem számít, ismétlés megengedett: $n = 4$ fajta (3 elválasztó pálcika), $k = 10$ darab (10 golyó):
$$
\\binom{4 + 10 - 1}{10} = \\binom{13}{10} = \\binom{13}{3} = \\frac{13 \\cdot 12 \\cdot 11}{6} = 286.
$$`,
        figure: <StarsAndBars />,
      },
      {
        text: `**b)** Tegyünk a kosárba előre 1-1 darabot mind a 4 fajtából! A maradék $10 - 4 = 6$ darabot szabadon oszthatjuk szét a 4 fajta között:
$$
\\binom{4 + 6 - 1}{6} = \\binom{9}{6} = \\binom{9}{3} = 84.
$$`,
      },
      {
        text: `**c)** Tegyünk előre 3 kakaós csigát a kosárba! A maradék $10 - 3 = 7$ darabot tetszőlegesen választhatjuk a 4 fajtából:
$$
\\binom{4 + 7 - 1}{7} = \\binom{10}{7} = \\binom{10}{3} = 120.
$$`,
      },
    ],
    answer: `a) $286$; b) $84$; c) $120$-féleképpen.`,
  },
  {
    type: 'example',
    title: 'Konstans tag és konkrét együttható a binomiális tétellel',
    difficulty: 3,
    basedOn: 'A binomiális tétel és alkalmazásai',
    levels: EMELT,
    problem: `Tekintsük a $\\left(2x - \\dfrac{1}{x^2}\\right)^6$ hatványt ($x \\neq 0$). A binomiális tétel segítségével határozd meg a kifejtésben:
a) az $x$-től független (konstans) tagot;
b) az $x^{-3}$-os tagot!`,
    steps: [
      {
        text: `Írjuk fel az általános, $(k+1)$-edik tagot ($0 \\le k \\le 6$):
$$
T_{k+1} = \\binom{6}{k} (2x)^{6-k} \\left(-x^{-2}\\right)^k = \\binom{6}{k} \\cdot 2^{6-k} \\cdot (-1)^k \\cdot x^{6 - k - 2k} = \\binom{6}{k} \\cdot 2^{6-k} \\cdot (-1)^k \\cdot x^{6 - 3k}.
$$`,
        figure: <BinomialExpansionStructure />,
      },
      {
        text: `**a)** A konstans tagban az $x$ kitevője $0$: $6 - 3k = 0 \\implies k = 2$. Behelyettesítve:
$$
T_3 = \\binom{6}{2} \\cdot 2^4 \\cdot (-1)^2 = 15 \\cdot 16 \\cdot 1 = 240.
$$`,
      },
      {
        text: `**b)** Az $x^{-3}$-os taghoz $6 - 3k = -3 \\implies 3k = 9 \\implies k = 3$:
$$
T_4 = \\binom{6}{3} \\cdot 2^3 \\cdot (-1)^3 \\cdot x^{-3} = 20 \\cdot 8 \\cdot (-1) \\cdot x^{-3} = -160x^{-3}.
$$`,
      },
    ],
    answer: `a) $240$; b) $-160x^{-3}$.`,
  },
  {
    type: 'example',
    title: 'Egyenlet Pascal-szabállyal',
    difficulty: 3,
    basedOn: 'A binomiális együtthatók azonosságai és bizonyításuk',
    levels: EMELT,
    problem: `Oldd meg a következő egyenletet az $n \\ge 3$ természetes számok halmazán:
$$
\\binom{n}{2} + \\binom{n}{3} = 35.
$$`,
    steps: [
      {
        text: `Alkalmazzuk a Pascal-szabályt a bal oldalra: $\\binom{n}{2} + \\binom{n}{3} = \\binom{n+1}{3}$. Így az egyenlet:
$$
\\binom{n+1}{3} = 35 \\implies \\frac{(n+1)\\cdot n \\cdot (n-1)}{6} = 35 \\implies (n+1)n(n-1) = 210.
$$`,
      },
      {
        text: `Három egymást követő pozitív egész szám szorzata $210$. Mivel $5 \\cdot 6 \\cdot 7 = 210$ és az $(n-1)n(n+1)$ kifejezés $n \\ge 3$-ra szigorúan nő, az egyetlen megoldás $n = 6$.
*(Ellenőrzés: $\\binom{6}{2} + \\binom{6}{3} = 15 + 20 = 35$.)*`,
      },
    ],
    answer: `$n = 6$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Sorrend összekeverése: tisztségek vs. bizottság',
    wrong: `„10 emberből elnököt és titkárt választunk: $\\binom{10}{2} = 45$-féleképpen.”`,
    why: `Az elnök és a titkár **különböző szerepkör**, ezért (Anna, Béla) és (Béla, Anna) két külön eset. A kombináció ezt egynek számolja.`,
    right: `Különböző tisztségeknél variációt használunk: $10 \\cdot 9 = 90$. Ha viszont 2 **azonos jogkörű** tagot választunk, akkor valóban $\\binom{10}{2} = 45$.`,
  },
  {
    type: 'mistake',
    title: '„Legalább egy” feladat túlszámolása',
    wrong: `„5 lány és 5 fiú közül 3 fős csapatot választunk úgy, hogy legyen benne legalább 1 lány: előbb 1 lány $\\binom{5}{1}$-féleképpen, majd a maradék 9 főből még 2 fő $\\binom{9}{2}$-féleképpen → $5 \\cdot 36 = 180$.”`,
    why: `Ez **túlszámolás** (még az összes $\\binom{10}{3} = 120$ csapatnál is nagyobb!). Egy 2 lányból (Anna, Bea) és 1 fiúból álló csapatot kétszer számol: egyszer Annát, másszor Beát választva „első lánynak”.`,
    right: `Használd a komplementer módszert: $\\binom{10}{3} - \\binom{5}{3} = 120 - 10 = 110$ (vagy bontsd diszjunkt esetekre: 1, 2, 3 lány: $50 + 50 + 10 = 110$).`,
  },
  {
    type: 'mistake',
    title: 'A „0 választás = 0” tévhit',
    wrong: `„$\\binom{8}{0} = 0$, mert nem választunk ki semmit.”`,
    why: `Azt számoljuk meg, **hányféleképpen** választhatunk ki 0 elemet — és azt pontosan **1-féleképpen** tehetjük meg (az üres halmazt választjuk).`,
    right: `Minden $n \\ge 0$ esetén $\\binom{n}{0} = 1$ (és $0! = 1$).`,
  },
  {
    type: 'mistake',
    title: 'Ismétléses kombinációnál n és k felcserélése',
    levels: EMELT,
    wrong: `„3 ízből 5 gombóc fagylalt: $\\binom{5 + 3 - 1}{3 - 1}$ helyett $\\binom{5 + 3 - 1}{3} = 35$, vagy $\\binom{3 + 5 - 1}{4} = 35$.”`,
    why: `Ha összekevered a fajták számát ($n = 3$) és a darabszámot ($k = 5$), rossz számú pálcikával ($k-1$ az $n-1$ helyett) számolsz.`,
    right: `Mindig a **fajták számánál 1-gyel kevesebb** pálcika kell ($n - 1 = 2$) és $k = 5$ golyó: $\\binom{5 + 2}{2} = \\binom{7}{2} = 21$.`,
  },
  {
    type: 'mistake',
    title: 'Előjel vagy index elcsúsztatása a binomiális tételnél',
    levels: EMELT,
    wrong: `„Az $(x - 2)^5$ kifejtésében a 3. tag: $\\binom{5}{3} x^2 \\cdot 2^3 = 80x^2$.”`,
    why: `Két hiba is történt: (1) a 3. tagnál $k = 2$ (mert $k = 0$ az 1. tag!), nem $k = 3$; (2) a $-2$ előjele lemaradt.`,
    right: `A 3. tag $k = 2$-höz tartozik: $\\binom{5}{2} x^{5-2} (-2)^2 = 10 \\cdot x^3 \\cdot 4 = 40x^3$.`,
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Középszint I. rész – Sakk-kör',
    levels: KOZEP,
    points: 3,
    problem: `Egy 15 fős sakk-körben év végén házi bajnokságot rendeznek, ahol mindenki mindenkivel pontosan egy partit játszik.
a) Hány partit játszanak összesen a bajnokságban?
b) A 15 főből hányféleképpen választható ki egy 3 fős csapat a megyei versenyre?`,
    steps: [
      {
        text: `**a)** Minden 2 játékos pontosan 1 partit játszik (sorrend nem számít):
$$
\\binom{15}{2} = \\frac{15 \\cdot 14}{2} = 105.
$$`,
      },
      {
        text: `**b)** 15 főből 3 fős csapat kiválasztása sorrend nélkül:
$$
\\binom{15}{3} = \\frac{15 \\cdot 14 \\cdot 13}{3 \\cdot 2 \\cdot 1} = 5 \\cdot 7 \\cdot 13 = 455.
$$`,
      },
    ],
    answer: `a) $105$ partit; b) $455$-féleképpen.`,
    scoring: [
      'a) A $\\binom{15}{2}$ felismerése és helyes kiszámítása ($105$): **1 pont**.',
      'b) A $\\binom{15}{3}$ felismerése: **1 pont**; helyes kiszámítása ($455$): **1 pont**.',
    ],
  },
  {
    type: 'exam-task',
    title: 'Középszint II. rész – Kirándulás szervezőbizottsága',
    levels: KOZEP,
    points: 12,
    problem: `Egy iskolai kirándulás szervezőbizottságába 6 lány és 8 fiú (összesen 14 tanuló) jelentkezett. Közülük véletlenszerűen kisorsolnak egy 4 fős bizottságot.
a) Hányféleképpen választható ki a 4 fős bizottság?
b) Hányféleképpen választható ki úgy, hogy pontosan 2 lány és 2 fiú legyen benne?
c) Hányféleképpen választható ki úgy, hogy legalább 1 lány kerüljön a bizottságba?
d) Mi a valószínűsége annak, hogy a kisorsolt 4 fős bizottságban több lány lesz, mint fiú?`,
    steps: [
      {
        text: `**a)** 14 főből 4 fő kiválasztása sorrend nélkül:
$$
\\binom{14}{4} = \\frac{14 \\cdot 13 \\cdot 12 \\cdot 11}{24} = 1001.
$$`,
      },
      {
        text: `**b)** 6 lányból 2 és 8 fiúból 2:
$$
\\binom{6}{2} \\cdot \\binom{8}{2} = 15 \\cdot 28 = 420.
$$`,
      },
      {
        text: `**c)** Komplementer módszerrel az összes esetből levonjuk a csak fiúkból álló (0 lányos) bizottságokat:
$$
\\binom{14}{4} - \\binom{8}{4} = 1001 - 70 = 931.
$$`,
      },
      {
        text: `**d)** Több lány, mint fiú két esetben lehetséges: **3 lány és 1 fiú**, vagy **4 lány és 0 fiú**. A kedvező esetek száma:
$$
\\binom{6}{3}\\binom{8}{1} + \\binom{6}{4}\\binom{8}{0} = 20 \\cdot 8 + 15 \\cdot 1 = 160 + 15 = 175.
$$
A keresett valószínűség:
$$
P = \\frac{175}{1001} = \\frac{25}{143} \\approx 0{,}1748 \\; (\\approx 17{,}5\\%).
$$`,
      },
    ],
    answer: `a) $1001$; b) $420$; c) $931$; d) $\\dfrac{25}{143} \\approx 0{,}175$.`,
    scoring: [
      'a) $\\binom{14}{4}$ felírása és kiszámítása ($1001$): **2 pont**.',
      'b) $\\binom{6}{2}$ és $\\binom{8}{2}$ felírása (**1 pont**), szorzás és eredmény ($420$, **2 pont**).',
      'c) Komplementer (vagy esetszétválasztásos) elv (**1 pont**), $\\binom{8}{4}=70$ (**1 pont**), kivonás és eredmény ($931$, **1 pont**).',
      'd) A két kedvező eset (3 lány + 1 fiú; 4 lány) felismerése (**1 pont**), kedvező esetek száma ($175$, **2 pont**), valószínűség kiszámítása ($\\frac{25}{143}$, **1 pont**).',
    ],
  },
  {
    type: 'exam-task',
    title: 'Emelt szint II. rész – Binomiális kifejtés és süteményvásárlás',
    levels: EMELT,
    points: 14,
    problem: `a) Határozd meg a $\\left(x^2 - \\dfrac{2}{x}\\right)^9$ kifejtésében az $x^6$-os és a konstans ($x$-től független) tag együtthatóját! ($x \\neq 0$)
b) Egy cukrászdában 5 különböző fajta süteményt árulnak (mindegyikből bőséges a készlet). Anna 12 darab süteményt vásárol. Hányféleképpen választhat, ha:
   (i) minden fajtából legalább 1 darabot vesz;
   (ii) minden fajtából legalább 1 darabot vesz, de csokitortából legfeljebb 2 darabot?`,
    steps: [
      {
        text: `**a)** Az általános tag ($0 \\le k \\le 9$):
$$
T_{k+1} = \\binom{9}{k} (x^2)^{9-k} \\left(-2x^{-1}\\right)^k = \\binom{9}{k} (-2)^k x^{18 - 3k}.
$$
- $x^6$-os tag: $18 - 3k = 6 \\implies k = 4$. Együttható: $\\binom{9}{4} \\cdot (-2)^4 = 126 \\cdot 16 = 2016$.
- Konstans tag: $18 - 3k = 0 \\implies k = 6$. Együttható: $\\binom{9}{6} \\cdot (-2)^6 = 84 \\cdot 64 = 5376$.`,
      },
      {
        text: `**b) (i)** Előre beteszünk mind az 5 fajtából 1-1 darabot; a maradék $12 - 5 = 7$ darabot tetszőlegesen osztjuk szét az $n = 5$ fajta között:
$$
\\binom{5 + 7 - 1}{7} = \\binom{11}{7} = \\binom{11}{4} = \\frac{11 \\cdot 10 \\cdot 9 \\cdot 8}{24} = 330.
$$`,
      },
      {
        text: `**b) (ii)** Az (i)-ben kapott 330 esetből kivonjuk a tiltottakat: azokat, ahol minden fajtából legalább 1 van, **és** csokitortából legalább 3. Ehhez előre lefoglalunk 3 csokitortát és 1-1 darabot a másik 4 fajtából ($3 + 4 = 7$ db); a maradék $12 - 7 = 5$ darab szabadon választható az 5 fajtából:
$$
\\binom{5 + 5 - 1}{5} = \\binom{9}{5} = \\binom{9}{4} = 126.
$$
A megfelelő vásárlások száma: $330 - 126 = 204$.`,
      },
    ],
    answer: `a) $x^6$ együtthatója $2016$, konstans tag $5376$; b) (i) $330$, (ii) $204$.`,
    scoring: [
      'a) Általános tag felírása ($\\binom{9}{k}(-2)^k x^{18-3k}$): **2 pont**; $k=4$ és $2016$: **2 pont**; $k=6$ és $5376$: **2 pont**.',
      'b) (i) A feltétel redukálása 7 darab szétosztására (**1 pont**), $\\binom{11}{4}=330$ (**2 pont**).',
      'b) (ii) Komplementer (vagy csoki=1 és csoki=2 esetszétválasztás) felállítása (**2 pont**), tiltott esetek $\\binom{9}{4}=126$ (**2 pont**), végeredmény $204$ (**1 pont**).',
    ],
  },
  {
    type: 'exam-task',
    title: 'Emelt szint II. rész – Azonosság, számtani sorozat és részhalmazok',
    levels: EMELT,
    points: 15,
    problem: `a) Bizonyítsd be, hogy minden $n \\ge 2$ egész számra $\\binom{n}{2} + \\binom{n+1}{2} = n^2$!
b) Határozd meg azt az $n \\ge 4$ pozitív egész számot, amelyre $\\binom{n}{1}$, $\\binom{n}{2}$ és $\\binom{n}{3}$ ebben a sorrendben számtani sorozatot alkot!
c) A kapott $n$ érték esetén hány páros elemszámú részhalmaza van egy $n$-elemű halmaznak? Igazold az eredményt a binomiális tétel segítségével is!`,
    steps: [
      {
        text: `**a)** Írjuk fel a binomiális együtthatókat a képlettel:
$$
\\binom{n}{2} + \\binom{n+1}{2} = \\frac{n(n-1)}{2} + \\frac{(n+1)n}{2} = \\frac{n\\big((n-1) + (n+1)\\big)}{2} = \\frac{n \\cdot 2n}{2} = n^2.
$$`,
      },
      {
        text: `**b)** Három szám akkor alkot számtani sorozatot, ha a középső kétszerese egyenlő a két szélső összegével:
$$
2\\binom{n}{2} = \\binom{n}{1} + \\binom{n}{3} \\implies n(n-1) = n + \\frac{n(n-1)(n-2)}{6}.
$$
Mivel $n \\ge 4 > 0$, oszthatunk $n$-nel és szorozhatunk $6$-tal:
$$
6(n-1) = 6 + (n-1)(n-2) \\implies 6n - 6 = n^2 - 3n + 8 \\implies n^2 - 9n + 14 = 0.
$$
Gyökei $n_1 = 2$ (nem felel meg az $n \\ge 4$ feltételnek) és $n_2 = 7$. Ellenőrzés: $\\binom{7}{1}=7$, $\\binom{7}{2}=21$, $\\binom{7}{3}=35$ (differencia $14$).`,
      },
      {
        text: `**c)** $n = 7$ esetén a páros elemszámú részhalmazok száma:
$$
\\binom{7}{0} + \\binom{7}{2} + \\binom{7}{4} + \\binom{7}{6} = 1 + 21 + 35 + 7 = 64.
$$
**Binomiális tételes igazolás:** Írjuk fel $(1+1)^7 = 2^7 = 128$ és $(1-1)^7 = 0$ kifejtését:
$$
\\binom{7}{0}+\\binom{7}{1}+\\dots+\\binom{7}{7} = 128, \\qquad \\binom{7}{0}-\\binom{7}{1}+\\dots-\\binom{7}{7} = 0.
$$
A két egyenletet összeadva a páratlan indexű tagok kiesnek:
$$
2\\left(\\binom{7}{0}+\\binom{7}{2}+\\binom{7}{4}+\\binom{7}{6}\\right) = 128 \\implies \\binom{7}{0}+\\binom{7}{2}+\\binom{7}{4}+\\binom{7}{6} = 64 = 2^6.
$$`,
      },
    ],
    answer: `a) Igaz; b) $n = 7$; c) $64$.`,
    scoring: [
      'a) Képletek beírása (**2 pont**), algebrai átalakítás $n^2$-re (**2 pont**).',
      'b) Számtani sorozat feltétele (**1 pont**), behelyettesítés és rendezés $n^2 - 9n + 14 = 0$-ra (**3 pont**), gyökök és az $n \\ge 4$ feltétel vizsgálata ($n=7$, **2 pont**).',
      'c) A 4 tag felírása és összeadása ($64$, **2 pont**), $(1+1)^7$ és $(1-1)^7$ felírása és összeadása (**3 pont**).',
    ],
  },
];
