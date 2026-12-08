import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CommonBaseConversion,
  ExpGrowthDecayGraph,
  ExpInequalityDirection,
  FactoringMethodDiagram,
  SubstitutionMethodFlow,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 6.6 Exponenciális egyenletek – KIDOLGOZOTT FELADATOK (Kidolgozott feladatok fül).
 * Minden `basedOn` mező karakterre pontosan egyezik egy `theory.tsx` szakaszcímmel.
 */
export const exponencialisEgyenletekExamples: GradLessonBlock[] = [
  // ── 11 kidolgozott példa ────────────────────────────────────
  {
    type: 'example',
    title: 'Alap exponenciális egyenletek és a pozitivitási feltétel',
    difficulty: 1,
    basedOn: 'Mi az exponenciális egyenlet? Alaptulajdonságok',
    problem: 'Oldja meg a valós számok halmazán: a) $5^{2x-3} = 125$;  b) $3^x + 5 = 0$!',
    steps: [
      {
        text: '**a) Közös alap:** Írjuk át a jobb oldalt $5$ hatványaként: $125 = 5^3$, így $5^{2x-3} = 5^3$.',
      },
      {
        text: 'Az $f(t) = 5^t$ függvény szigorú monotonitása miatt a kitevők egyenlők: $2x - 3 = 3 \\iff 2x = 6 \\implies x = 3$.',
      },
      {
        text: '**Ellenőrzés:** $5^{2 \\cdot 3 - 3} = 5^3 = 125$ ✓.',
      },
      {
        text: '**b) Rendezés:** $3^x = -5$. Mivel $3^x > 0$ minden valós $x$ esetén, az egyenletnek **nincs valós megoldása** ($M = \\emptyset$).',
      },
    ],
    answer: 'a) $x = 3$;  b) nincs valós megoldás ($M = \\emptyset$).',
  },
  {
    type: 'example',
    title: 'Közös alapra hozás: 4 és 8 hatványai',
    difficulty: 1,
    basedOn: 'Közös alapra hozás: a leggyakoribb módszer',
    problem: 'Oldja meg a valós számok halmazán a $4^{x+1} = 8^{x-1}$ egyenletet!',
    figure: <CommonBaseConversion />,
    steps: [
      {
        text: '**1. Közös alap kiválasztása:** Mind a $4 = 2^2$, mind a $8 = 2^3$ a $2$-es alap hatványa.',
      },
      {
        text: '**2. Átírás (zárójellel!):** $(2^2)^{x+1} = (2^3)^{x-1} \\iff 2^{2(x+1)} = 2^{3(x-1)} \\iff 2^{2x+2} = 2^{3x-3}$.',
      },
      {
        text: '**3. Kitevők egyenlősége:** $2x + 2 = 3x - 3 \\iff 5 = x$.',
      },
      {
        text: '**Ellenőrzés:** Bal oldal $4^6 = 4096$, jobb oldal $8^4 = 4096$ ✓.',
      },
    ],
    answer: '$x = 5$.',
  },
  {
    type: 'example',
    title: 'Kiemeléses módszer összeg alakú egyenletnél',
    difficulty: 1,
    basedOn: 'Hatványazonosságok és a kiemeléses módszer',
    problem: 'Oldja meg a valós számok halmazán a $2^{x+2} + 2^x = 20$ egyenletet!',
    figure: <FactoringMethodDiagram />,
    steps: [
      {
        text: '**1. Kitevő szétbontása:** $2^{x+2} = 2^x \\cdot 2^2 = 4 \\cdot 2^x$, így az egyenlet $4 \\cdot 2^x + 2^x = 20$.',
      },
      {
        text: '**2. Kiemelés:** Emeljük ki a $2^x$ tényezőt: $2^x \\cdot (4 + 1) = 20 \\iff 5 \\cdot 2^x = 20$.',
      },
      {
        text: '**3. Osztás és megoldás:** Osszunk el $5$-tel: $2^x = 4 = 2^2 \\implies x = 2$.',
      },
      {
        text: '**Ellenőrzés:** $2^{2+2} + 2^2 = 16 + 4 = 20$ ✓.',
      },
    ],
    answer: '$x = 2$.',
  },
  {
    type: 'example',
    title: 'Megoldás logaritmussal és számológéppel',
    difficulty: 2,
    basedOn: 'Amikor nincs közös alap: megoldás logaritmussal',
    problem: 'Oldja meg a $3^x = 20$ egyenletet! Adja meg a pontos megoldást és a két tizedesjegyre kerekített értékét is!',
    steps: [
      {
        text: '**1. Ellenőrzés:** A jobb oldal $20 > 0$, így van pontosan egy valós megoldás, de $20$ nem egész hatványa a $3$-nak ($3^2 = 9 < 20 < 27 = 3^3$, tehát $2 < x < 3$).',
      },
      {
        text: '**2. Logaritmálás:** Vegyük mindkét oldal $10$-es alapú logaritmusát: $\\lg(3^x) = \\lg 20 \\iff x \\cdot \\lg 3 = \\lg 20$.',
      },
      {
        text: '**3. Kifejezés és közelítés:** $x = \\dfrac{\\lg 20}{\\lg 3} \\approx \\dfrac{1{,}30103}{0{,}47712} \\approx 2{,}7268 \\approx 2{,}73$.',
      },
      {
        text: '**Ellenőrzés:** $3^{2{,}7268} \\approx 20{,}00$ ✓.',
      },
    ],
    answer: 'Pontos érték: $x = \\log_3 20 = \\dfrac{\\lg 20}{\\lg 3}$; közelítő érték: $x \\approx 2{,}73$.',
  },
  {
    type: 'example',
    title: 'Kamatos kamat: mennyi idő alatt éri el a célösszeget?',
    difficulty: 2,
    basedOn: 'Szöveges feladatok: növekedés, kamatos kamat és bomlás',
    problem: 'Egy $400\\,000$ Ft-os bankbetét évi $8\\%$ kamatos kamattal kamatozik. Legalább hány egész év elteltével haladja meg a megtakarítás összege a $600\\,000$ Ft-ot?',
    figure: <ExpGrowthDecayGraph />,
    steps: [
      {
        text: '**1. Modell felírása:** Az éves növekedési szorzó $q = 1 + \\dfrac{8}{100} = 1{,}08$. $n$ év múlva az összeg $K_n = 400\\,000 \\cdot 1{,}08^n$.',
      },
      {
        text: '**2. Egyenlet felírása és egyszerűsítése:** $400\\,000 \\cdot 1{,}08^n = 600\\,000 \\iff 1{,}08^n = \\dfrac{600\\,000}{400\\,000} = 1{,}5$.',
      },
      {
        text: '**3. Logaritmusos megoldás:** $n = \\dfrac{\\lg 1{,}5}{\\lg 1{,}08} \\approx \\dfrac{0{,}17609}{0{,}03342} \\approx 5{,}27$ év.',
      },
      {
        text: '**4. Egész évre kerekítés és ellenőrzés:** $5$ év után $400\\,000 \\cdot 1{,}08^5 \\approx 587\\,731$ Ft (még kevesebb), $6$ év után $400\\,000 \\cdot 1{,}08^6 \\approx 634\\,750$ Ft (már meghaladja). Tehát **6 egész év** kell.',
      },
    ],
    answer: 'Legalább **6 egész év** elteltével haladja meg a megtakarítás a $600\\,000$ Ft-ot.',
  },
  {
    type: 'example',
    title: 'Gyökös alap és reciprok a jobb oldalon',
    difficulty: 2,
    basedOn: 'Törtes és gyökös kitevők, negatív kitevők az egyenletben',
    problem: 'Oldja meg a valós számok halmazán a $\\left(\\sqrt{2}\\right)^{x+1} = \\dfrac{1}{8}$ egyenletet!',
    steps: [
      {
        text: '**1. Törtkitevő és negatív kitevő:** $\\sqrt{2} = 2^{\\frac{1}{2}}$ és $\\dfrac{1}{8} = \\dfrac{1}{2^3} = 2^{-3}$.',
      },
      {
        text: '**2. Közös alapra hozás:** $\\left(2^{\\frac{1}{2}}\\right)^{x+1} = 2^{-3} \\iff 2^{\\frac{x+1}{2}} = 2^{-3}$.',
      },
      {
        text: '**3. Kitevők egyenlősége:** $\\dfrac{x + 1}{2} = -3 \\iff x + 1 = -6 \\implies x = -7$.',
      },
      {
        text: '**Ellenőrzés:** $\\left(\\sqrt{2}\\right)^{-7+1} = \\left(\\sqrt{2}\\right)^{-6} = 2^{-3} = \\dfrac{1}{8}$ ✓.',
      },
    ],
    answer: '$x = -7$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Másodfokúra visszavezethető egyenlet: u = 3ˣ > 0',
    difficulty: 2,
    basedOn: 'Új ismeretlen bevezetése: másodfokúra visszavezethető egyenletek',
    problem: 'Oldja meg a valós számok halmazán a $9^x - 4 \\cdot 3^x + 3 = 0$ egyenletet!',
    figure: <SubstitutionMethodFlow />,
    steps: [
      {
        text: '**1. Átírás:** Mivel $9^x = (3^2)^x = (3^x)^2$, vezessük be az $u = 3^x$ új ismeretlent az **$u > 0$** kikötéssel!',
      },
      {
        text: '**2. Másodfokú egyenlet:** $u^2 - 4u + 3 = 0 \\iff (u - 1)(u - 3) = 0$, ahonnan $u_1 = 1$ és $u_2 = 3$.',
      },
      {
        text: '**3. Pozitivitás ellenőrzése és visszahelyettesítés:** Mindkét gyök pozitív, így mindkettő ad megoldást: $3^x = 1 = 3^0 \\implies x_1 = 0$, illetve $3^x = 3 = 3^1 \\implies x_2 = 1$.',
      },
      {
        text: '**Ellenőrzés:** $x = 0$: $1 - 4 + 3 = 0$ ✓; $x = 1$: $9 - 12 + 3 = 0$ ✓.',
      },
    ],
    answer: '$x_1 = 0$ és $x_2 = 1$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Két különböző alapú egyenlet megoldása logaritmálással',
    difficulty: 2,
    basedOn: 'Két különböző alapú exponenciális egyenlet logaritmálása',
    problem: 'Oldja meg a valós számok halmazán a $2^{x+1} = 3^x$ egyenletet!',
    steps: [
      {
        text: '**1. Mindkét oldal logaritmálása:** Mivel $2^{x+1} > 0$ és $3^x > 0$, vehetjük mindkét oldal $10$-es alapú logaritmusát: $(x + 1)\\lg 2 = x \\lg 3$.',
      },
      {
        text: '**2. Zárójelfelbontás és rendezés:** $x \\lg 2 + \\lg 2 = x \\lg 3 \\iff \\lg 2 = x \\lg 3 - x \\lg 2 = x(\\lg 3 - \\lg 2)$.',
      },
      {
        text: '**3. Osztás és közelítés:** Mivel $\\lg 3 - \\lg 2 \\ne 0$, oszthatunk vele: $x = \\dfrac{\\lg 2}{\\lg 3 - \\lg 2} = \\dfrac{\\lg 2}{\\lg(1{,}5)} \\approx \\dfrac{0{,}30103}{0{,}17609} \\approx 1{,}71$.',
      },
      {
        text: '**Ellenőrzés:** $2^{2{,}7095} \\approx 6{,}54$ és $3^{1{,}7095} \\approx 6{,}54$ ✓.',
      },
    ],
    answer: '$x = \\dfrac{\\lg 2}{\\lg 3 - \\lg 2} \\approx 1{,}71$.',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Exponenciális egyenlőtlenség 0 < a < 1 alappal',
    difficulty: 2,
    basedOn: 'Exponenciális egyenlőtlenségek: mikor fordul meg a relációjel?',
    problem: 'Oldja meg a valós számok halmazán a $\\left(\\dfrac{1}{2}\\right)^{2x-1} \\le \\dfrac{1}{8}$ egyenlőtlenséget!',
    figure: <ExpInequalityDirection />,
    steps: [
      {
        text: '**1. Közös alap:** Írjuk át a jobb oldalt $\\dfrac{1}{2}$ hatványaként: $\\left(\\dfrac{1}{2}\\right)^{2x-1} \\le \\left(\\dfrac{1}{2}\\right)^3$.',
      },
      {
        text: '**2. Alap elhagyása — RELÁCIÓJEL FORDUL:** Mivel az alap $0 < \\dfrac{1}{2} < 1$, a függvény szigorúan csökkenő, tehát a relációjel **megfordul**: $2x - 1 \\ge 3$.',
      },
      {
        text: '**3. Elsőfokú egyenlőtlenség:** $2x \\ge 4 \\iff x \\ge 2$.',
      },
      {
        text: '**Ellenőrzés:** $x = 3$: $(1/2)^5 = 1/32 \\le 1/8$ (igaz); $x = 0$: $(1/2)^{-1} = 2 \\le 1/8$ (hamis) ✓.',
      },
    ],
    answer: '$x \\in [2;\\ +\\infty[$ (vagyis $x \\ge 2$).',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Másodfokúra visszavezethető exponenciális egyenlőtlenség',
    difficulty: 3,
    basedOn: 'Másodfokúra visszavezethető exponenciális egyenlőtlenségek',
    problem: 'Oldja meg a valós számok halmazán a $4^x - 2^{x+1} - 8 < 0$ egyenlőtlenséget!',
    steps: [
      {
        text: '**1. Átírás és helyettesítés:** $4^x = (2^x)^2$ és $2^{x+1} = 2 \\cdot 2^x$. Legyen $u = 2^x > 0$! Az egyenlőtlenség: $u^2 - 2u - 8 < 0$.',
      },
      {
        text: '**2. Másodfokú egyenlőtlenség u-ra:** $(u - 4)(u + 2) < 0$. Felfelé nyíló parabola, gyökei $-2$ és $4$, tehát $-2 < u < 4$.',
      },
      {
        text: '**3. Metszés az u > 0 feltétellel:** Mivel $2^x > 0$ minden valós $x$-re, a $-2 < 2^x$ feltétel automatikusan teljesül; csak a $2^x < 4$ marad.',
      },
      {
        text: '**4. Visszatérés x-re:** $2^x < 2^2 \\iff x < 2$ (mivel $2 > 1$, a relációjel marad). Ellenőrzés $x = 1$: $4 - 4 - 8 = -8 < 0$ ✓.',
      },
    ],
    answer: '$x \\in ]-\\infty;\\ 2[$ (vagyis $x < 2$).',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Paraméteres exponenciális egyenlet pontosan egy megoldása',
    difficulty: 3,
    basedOn: 'Paraméteres exponenciális egyenletek megoldásszáma',
    problem: 'Mely valós $p$ paraméterek esetén van a $4^x - 4 \\cdot 2^x + p = 0$ egyenletnek pontosan **egy** valós megoldása?',
    steps: [
      {
        text: '**1. Helyettesítés:** $u = 2^x > 0$ bevezetésével $u^2 - 4u + p = 0$. Az eredeti egyenletnek pontosan annyi valós $x$-megoldása van, ahány **pozitív** $u$-gyöke van ennek a másodfokú egyenletnek.',
      },
      {
        text: '**2. Első eset (kettős pozitív gyök):** $D = 16 - 4p = 0 \\iff p = 4$. Ekkor $(u - 2)^2 = 0 \\implies u_0 = 2 > 0$, amely pontosan egy megoldást ($x = 1$) ad ✓.',
      },
      {
        text: '**3. Második eset (egy pozitív és egy nem pozitív gyök):** Ha $u_1 \\cdot u_2 = p < 0$, akkor $D = 16 - 4p > 0$ automatikusan teljesül, és az egyik gyök negatív, a másik pozitív (pontosan $1$ megoldás!). Ha $p = 0$, akkor $u(u - 4) = 0 \\implies u_1 = 0$ (elvetendő) és $u_2 = 4 > 0$ (pontosan $1$ megoldás!).',
      },
      {
        text: '**4. Összegzés:** Pontosan egy valós megoldás tehát $p \\le 0$ vagy $p = 4$ esetén van. ($0 < p < 4$ esetén két, $p > 4$ esetén nulla megoldás van.)',
      },
    ],
    answer: '$p \\in ]-\\infty;\\ 0]\\ \\cup\\ \\{4\\}$.',
  },

  // ── 5 tipikus érettségi hiba ────────────────────────────────
  {
    type: 'mistake',
    title: '2ˣ = −4 megoldása logaritmussal',
    wrong: '$2^x = -4 \\implies x = \\log_2(-4) = -2$.',
    why: 'A pozitív alapú hatvány **mindig szigorúan pozitív** ($2^x > 0$), soha nem lehet $-4$! Negatív számnak nincs valós logaritmusa; $2^{-2}$ pedig nem $-4$, hanem $+\\dfrac{1}{4}$.',
    right: 'Mivel $2^x > 0$ minden valós $x$-re, a $2^x = -4$ egyenletnek **nincs valós megoldása** ($M = \\emptyset$).',
  },
  {
    type: 'mistake',
    title: 'Azonos kitevőjű hatványok alapjainak összeadása (2ˣ + 2ˣ = 4ˣ)',
    wrong: '$2^x + 2^x = 16 \\implies 4^x = 16 \\implies x = 2$.',
    why: 'Összeadáskor az alapokat **nem szabad összeadni**! $2^x + 2^x$ két darab $2^x$, vagyis $2 \\cdot 2^x = 2^{x+1}$, míg $4^x = 2^{2x}$ egészen más kifejezés ($x = 2$-re $2^2 + 2^2 = 8 \\ne 16$)!',
    right: 'Emeld ki $2^x$-et: $2^x(1 + 1) = 16 \\iff 2 \\cdot 2^x = 16 \\iff 2^x = 8 \\implies x = 3$. (Ellenőrzés: $8 + 8 = 16$ ✓.)',
  },
  {
    type: 'mistake',
    title: 'Téves logaritmusképlet: lg(b / a) a (lg b) / (lg a) helyett',
    wrong: '$3^x = 15 \\implies x = \\lg\\left(\\dfrac{15}{3}\\right) = \\lg 5 \\approx 0{,}70$.',
    why: 'A két logaritmus hányadosa **nem egyenlő** a hányados logaritmusával: $\\dfrac{\\lg 15}{\\lg 3} \\ne \\lg\\left(\\dfrac{15}{3}\\right)$! ($3^{0{,}70} \\approx 2{,}16 \\ne 15$.)',
    right: '$3^x = 15 \\iff x \\cdot \\lg 3 = \\lg 15 \\iff x = \\dfrac{\\lg 15}{\\lg 3} \\approx \\dfrac{1{,}1761}{0{,}4771} \\approx 2{,}46$.',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Relációjel megfordításának elfelejtése 0 < a < 1 alapnál',
    wrong: '$\\left(\\dfrac{1}{3}\\right)^x < \\left(\\dfrac{1}{3}\\right)^2 \\implies x < 2$.',
    why: 'Mivel az alap $0 < \\dfrac{1}{3} < 1$, a függvény **szigorúan csökkenő**: minél nagyobb a kitevő, annál **kisebb** a hatványérték! ($x = 0$-ra $(1/3)^0 = 1 < 1/9$ hamis!)',
    right: '$0 < \\dfrac{1}{3} < 1$ miatt a relációjel **megfordul**: $\\left(\\dfrac{1}{3}\\right)^x < \\left(\\dfrac{1}{3}\\right)^2 \\iff x > 2$.',
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Negatív u gyök elvetésének elmaradása u = 2ˣ helyettesítésnél',
    wrong: '$4^x - 2^x - 6 = 0 \\implies u^2 - u - 6 = 0 \\implies u_1 = 3,\\ u_2 = -2$, tehát két megoldás van.',
    why: 'Az $u = 2^x$ helyettesítésnél $u$ **csak pozitív szám** lehet ($u > 0$). Az $u_2 = -2$ értékből kapott $2^x = -2$ egyenletnek nincs valós megoldása!',
    right: 'Csak az $u_1 = 3 > 0$ gyök elfogadható ($u_2 = -2 \\le 0$ elvetve), így az egyenletnek **egyetlen** megoldása van: $x = \\log_2 3 \\approx 1{,}585$.',
  },

  // ── 4 érettségi mintafeladat (2 KÖZÉP + 2 EMELT, OH pontozás) ─
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű érettségi I. rész – Kiemeléses exponenciális egyenlet',
    points: 4,
    problem: 'Oldja meg a valós számok halmazán a $3^{x+1} - 3^{x-1} = 72$ egyenletet!',
    steps: [
      {
        text: '**1. Kitevők szétbontása és kiemelés:** Emeljük ki a legkisebb kitevőjű tagot, a $3^{x-1}$-et: $3^{x-1} \\cdot (3^2 - 1) = 72$.',
      },
      {
        text: '**2. Egyszerűsítés:** $3^{x-1} \\cdot 8 = 72 \\iff 3^{x-1} = 9$.',
      },
      {
        text: '**3. Közös alapra hozás:** $3^{x-1} = 3^2 \\implies x - 1 = 2 \\implies x = 3$.',
      },
      {
        text: '**Ellenőrzés:** $3^4 - 3^2 = 81 - 9 = 72$ ✓.',
      },
    ],
    answer: '$x = 3$.',
    scoring: [
      'A kitevők helyes szétbontása / $3^{x-1}$ (vagy $3^x$) kiemelése: **1 pont**',
      'Az egyenlet $3^{x-1} = 9$ (vagy $3^x = 27$) alakra hozása: **1 pont**',
      'A közös alap elhagyása és $x = 3$ meghatározása: **1 pont**',
      'Ellenőrzés (vagy az ekvivalens átalakításokra való hivatkozás): **1 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű érettségi II. rész – Kamatos kamat és gyógyszerbomlás',
    points: 12,
    problem: `a) Anna $600\\,000$ Ft-ot helyez el egy számlán évi $5\\%$ kamatos kamattal. Legalább hány egész év elteltével haladja meg a számlán lévő összeg a $800\\,000$ Ft-ot? (6 pont)

b) Egy beteg $80\\text{ mg}$ hatóanyagú gyógyszert kap. A hatóanyag mennyisége a szervezetben $3$ óránként a felére csökken, azaz $t$ óra múlva $m(t) = 80 \\cdot \\left(\\dfrac{1}{2}\\right)^{\\frac{t}{3}}$ mg van a szervezetben. Hány óra múlva csökken a hatóanyag mennyisége $10\\text{ mg}$-ra, és hány óra elteltével éri el az $5\\text{ mg}$-ot? (6 pont)`,
    steps: [
      {
        text: '**a) Egyenlet felírása:** $600\\,000 \\cdot 1{,}05^n = 800\\,000 \\iff 1{,}05^n = \\dfrac{4}{3}$.',
      },
      {
        text: '**a) Logaritmusos megoldás:** $n = \\dfrac{\\lg(4/3)}{\\lg 1{,}05} \\approx \\dfrac{0{,}12494}{0{,}02119} \\approx 5{,}90$ év.',
      },
      {
        text: '**a) Egész év:** $5$ év után $600\\,000 \\cdot 1{,}05^5 \\approx 765\\,769$ Ft ($< 800\\,000$), $6$ év után $600\\,000 \\cdot 1{,}05^6 \\approx 804\\,057$ Ft ($> 800\\,000$). Tehát **6 egész év** múlva.',
      },
      {
        text: '**b) $10\\text{ mg}$-os szint:** $80 \\cdot \\left(\\dfrac{1}{2}\\right)^{\\frac{t}{3}} = 10 \\iff \\left(\\dfrac{1}{2}\\right)^{\\frac{t}{3}} = \\dfrac{1}{8} = \\left(\\dfrac{1}{2}\\right)^3 \\implies \\dfrac{t}{3} = 3 \\implies t = 9$ óra.',
      },
      {
        text: '**b) $5\\text{ mg}$-os szint:** $80 \\cdot \\left(\\dfrac{1}{2}\\right)^{\\frac{t}{3}} = 5 \\iff \\left(\\dfrac{1}{2}\\right)^{\\frac{t}{3}} = \\dfrac{1}{16} = \\left(\\dfrac{1}{2}\\right)^4 \\implies \\dfrac{t}{3} = 4 \\implies t = 12$ óra.',
      },
    ],
    answer: 'a) Legalább **6 egész év** elteltével;  b) $10\\text{ mg}$-ra **9 óra**, $5\\text{ mg}$-ra **12 óra** múlva csökken.',
    scoring: [
      'a) A $600\\,000 \\cdot 1{,}05^n = 800\\,000$ egyenlet (vagy egyenlőtlenség) felírása: **2 pont**',
      'a) Rendezés ($1{,}05^n = 4/3$) és logaritmusos kifejezés: **2 pont**',
      'a) Helyes közelítő érték ($n \\approx 5{,}90$) és a **6 egész év** megindoklása: **2 pont**',
      'b) Az első egyenlet felírása és $\\left(1/2\\right)^{t/3} = 1/8$ alakra hozása: **2 pont**',
      'b) $t = 9$ óra helyes kiszámítása: **1 pont**',
      'b) A második egyenlet felírása, $\\left(1/2\\right)^{t/3} = 1/16$ és $t = 12$ óra meghatározása: **3 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű érettségi – Másodfokú egyenlet és exponenciális egyenlőtlenség',
    points: 14,
    problem: `Oldja meg a valós számok halmazán a következő feladatokat!

a) $2^{2x+1} - 9 \\cdot 2^x + 4 = 0$ (7 pont)

b) $\\left(\\dfrac{1}{3}\\right)^{x^2 - 2x} \\ge \\dfrac{1}{27}$ (7 pont)`,
    steps: [
      {
        text: '**a) Átírás és helyettesítés:** $2^{2x+1} = 2 \\cdot (2^x)^2$. Vezessük be az $u = 2^x > 0$ új ismeretlent: $2u^2 - 9u + 4 = 0$.',
      },
      {
        text: '**a) Másodfokú egyenlet megoldása:** $D = 81 - 32 = 49$, $u_{1,2} = \\dfrac{9 \\pm 7}{4}$, ahonnan $u_1 = \\dfrac{1}{2} > 0$ és $u_2 = 4 > 0$.',
      },
      {
        text: '**a) Visszahelyettesítés és ellenőrzés:** $2^x = \\dfrac{1}{2} = 2^{-1} \\implies x_1 = -1$; $2^x = 4 = 2^2 \\implies x_2 = 2$. Ellenőrzés: $x = -1$: $0{,}5 - 4{,}5 + 4 = 0$ ✓; $x = 2$: $32 - 36 + 4 = 0$ ✓.',
      },
      {
        text: '**b) Közös alap:** $\\dfrac{1}{27} = \\left(\\dfrac{1}{3}\\right)^3$, így $\\left(\\dfrac{1}{3}\\right)^{x^2 - 2x} \\ge \\left(\\dfrac{1}{3}\\right)^3$.',
      },
      {
        text: '**b) Relációjel fordítása:** Mivel $0 < \\dfrac{1}{3} < 1$, a relációjel **megfordul**: $x^2 - 2x \\le 3 \\iff x^2 - 2x - 3 \\le 0$.',
      },
      {
        text: '**b) Másodfokú egyenlőtlenség:** $(x - 3)(x + 1) \\le 0$. Felfelé nyíló parabola, gyökei $-1$ és $3$, így $x \\in [-1;\\ 3]$. Ellenőrzés $x = 0$: $(1/3)^0 = 1 \\ge 1/27$ ✓.',
      },
    ],
    answer: 'a) $x_1 = -1$, $x_2 = 2$;  b) $x \\in [-1;\\ 3]$.',
    scoring: [
      'a) $2^{2x+1} = 2 \\cdot (2^x)^2$ átírás és $u = 2^x > 0$ bevezetése: **2 pont**',
      'a) A $2u^2 - 9u + 4 = 0$ másodfokú egyenlet gyökei ($u_1 = 1/2, u_2 = 4$): **2 pont**',
      'a) Visszahelyettesítés ($x_1 = -1, x_2 = 2$) és a pozitivitás / ellenőrzés: **3 pont**',
      'b) Közös alapra hozás ($1/27 = (1/3)^3$): **1 pont**',
      'b) A relációjel helyes megfordítása ($x^2 - 2x \\le 3$) a $0 < 1/3 < 1$ alap miatt: **2 pont**',
      'b) Nullára rendezés, gyökök ($-1$ és $3$) és a zárt $[-1;\\ 3]$ intervallum megadása: **4 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű érettségi – Különböző alapok és paraméteres megoldásszám',
    points: 16,
    problem: `a) Oldja meg a valós számok halmazán a $3^{x+1} = 5^{2x-1}$ egyenletet! Adja meg a pontos megoldást és a két tizedesjegyre kerekített értékét is! (7 pont)

b) Adja meg az összes olyan $p$ valós paramétert, amelyre a $9^x - 6 \\cdot 3^x + p = 0$ egyenletnek pontosan **két különböző** valós megoldása van! (9 pont)`,
    steps: [
      {
        text: '**a) Logaritmálás:** Vegyük mindkét oldal $10$-es alapú logaritmusát: $(x + 1)\\lg 3 = (2x - 1)\\lg 5$.',
      },
      {
        text: '**a) Rendezés $x$-re:** $x \\lg 3 + \\lg 3 = 2x \\lg 5 - \\lg 5 \\iff \\lg 3 + \\lg 5 = x(2\\lg 5 - \\lg 3)$.',
      },
      {
        text: '**a) Pontos és közelítő érték:** $x = \\dfrac{\\lg 3 + \\lg 5}{2\\lg 5 - \\lg 3} = \\dfrac{\\lg 15}{\\lg(25/3)} \\approx \\dfrac{1{,}17609}{0{,}92082} \\approx 1{,}28$.',
      },
      {
        text: '**b) Új ismeretlen:** $u = 3^x > 0$ bevezetésével $u^2 - 6u + p = 0$. Mivel $3^x$ szigorúan növekvő, pontosan két különböző valós $x$-megoldás akkor van, ha az $u$-s egyenletnek **két különböző pozitív** gyöke van.',
      },
      {
        text: '**b) Három feltétel (diszkrimináns + Viète):** 1) $D = 36 - 4p > 0 \\iff p < 9$;  2) $u_1 + u_2 = 6 > 0$ (minden $p$-re teljesül);  3) $u_1 \\cdot u_2 = p > 0$.',
      },
      {
        text: '**b) Feltételek metszete:** A $p < 9$ és $p > 0$ feltételek egyszerre pontosan a $p \\in ]0;\\ 9[$ intervallumon teljesülnek.',
      },
    ],
    answer: 'a) $x = \\dfrac{\\lg 15}{2\\lg 5 - \\lg 3} \\approx 1{,}28$;  b) $p \\in ]0;\\ 9[$.',
    scoring: [
      'a) Mindkét oldal logaritmálása ($(x + 1)\\lg 3 = (2x - 1)\\lg 5$): **2 pont**',
      'a) Zárójelfelbontás és $x$ kiemelése: **2 pont**',
      'a) Pontos alak ($\\dfrac{\\lg 3 + \\lg 5}{2\\lg 5 - \\lg 3}$) és kerekített érték ($x \\approx 1{,}28$): **3 pont**',
      'b) Az $u = 3^x > 0$ helyettesítés és a $u^2 - 6u + p = 0$ egyenlet felírása: **2 pont**',
      'b) Annak kimondása, hogy pontosan két különböző **pozitív** $u$-gyök szükséges: **2 pont**',
      'b) $D > 0 \\implies p < 9$ levezetése: **2 pont**',
      'b) Viète-formulák ($u_1 + u_2 = 6 > 0$ és $u_1 u_2 = p > 0$) és a $]0;\\ 9[$ végeredmény: **3 pont**',
    ],
  },

  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépésnél elbizonytalanodtál, ugorj vissza a **Tananyag** fülre az összefoglaló szabályokhoz és a grafikus ábrákhoz!',
  },
];
