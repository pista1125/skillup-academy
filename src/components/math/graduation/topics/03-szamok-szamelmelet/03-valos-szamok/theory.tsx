import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AbsDistanceLine,
  AbsEquationInequalityLine,
  DecimalDenominatorSplit,
  PeriodicShiftDiagram,
  RatIrratOpsTable,
  RealNumberTree,
  SqrtTwoConstruction,
  SqrtTwoProofChain,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/** 3.3 Racionális és irracionális számok, abszolútérték – elméleti tananyag. */
export const valosSzamokTheory: GradLessonBlock[] = [
  // ── Nyitó vizsgafókusz ───────────────────────────────────────
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten a valós számok és az abszolútérték főként az **I. rész rövid, 2–4 pontos feladataiban** bukkan fel: számhalmazba sorolás, számok sorba rendezése a számegyenesen, tizedes törtek és közönséges törtek kapcsolata, valamint egyszerű abszolútértékes egyenletek ($|x - a| = r$) és egyenlőtlenségek ($|x - a| < r$). Az abszolútérték távolság-értelmezése sok más témakörben (függvények, koordinátageometria, egyenlőtlenségek) is visszatér.`,
    typicalTasks: [
      `Eldönteni megadott számokról (pl. $\\sqrt{9}$, $\\sqrt{5}$, $\\frac{22}{7}$, $0{,}\\overline{3}$, $\\pi$), hogy racionálisak vagy irracionálisak.`,
      `Megállapítani, hogy egy közönséges tört tizedes alakja véges vagy végtelen szakaszos.`,
      `Valós számokat (törtek, négyzetgyökök, tizedes törtek) növekvő sorrendbe állítani és a számegyenesen elhelyezni.`,
      `Megoldani egyszerű abszolútértékes egyenleteket és egyenlőtlenségeket (pl. $|x - 3| = 5$, $|x + 2| \\le 4$) a számegyenes segítségével.`,
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű alapismereteken túl **klasszikus elméleti és algebrai feladatokra** kell készülni: végtelen szakaszos tizedes törtek (tiszta és vegyes) pontos átírása közönséges tört alakba, a $\\sqrt{2}$ (vagy hasonló gyökök) irracionalitásának indirekt bizonyítása, racionális és irracionális számokkal végzett műveletek vizsgálata, valamint összetettebb abszolútértékes egyenletek, egyenlőtlenségek és a háromszög-egyenlőtlenség alkalmazása. A $\\sqrt{2}$ irracionalitása a **szóbeli emelt érettségi** egyik kedvenc tétele!`,
    typicalTasks: [
      `Tiszta és vegyes szakaszos tizedes törtek (pl. $0{,}\\overline{36}$, $2{,}1\\overline{45}$) átírása egyszerűsített tört alakba, illetve műveletek szakaszos tizedes törtekkel.`,
      `Bizonyítani, hogy $\\sqrt{2}$ (vagy $\\sqrt{3}$, $1 + \\sqrt{2}$) irracionális szám, indirekt bizonyítással.`,
      `Igaz–hamis állítások racionális és irracionális számok összegéről, szorzatáról, hányadosáról (ellenpéldával cáfolva vagy indirekt módon bizonyítva).`,
      `Több abszolútértéket tartalmazó egyenletek, paraméteres abszolútértékes egyenlőtlenségek és $\\sqrt{a^2} = |a|$ típusú gyökös kifejezések egyszerűsítése.`,
    ],
  },
  {
    type: 'text',
    body: `A középiskolai matematika szinte teljes egészében a **valós számok** halmazán ($\\mathbb{R}$) játszódik. Bár a hétköznapi számolásban leginkább egész számokkal és véges tizedes törtekkel találkozunk, a geometria már az ókorban rávilágított, hogy a törtek nem elegendők: az egységnyi oldalú négyzet átlója ($\\sqrt{2}$) és az egységnyi átmérőjű kör kerülete ($\\pi$) nem írható fel két egész szám hányadosaként. Ebben a fejezetben áttekintjük a valós számok szerkezetét, a tizedes törtek és a törtek pontos kapcsolatát, valamint az abszolútérték fogalmát és alkalmazásait.`,
  },

  // ── 1. Számhalmazok és racionális számok ─────────────────────
  {
    type: 'section',
    title: 'A számhalmazok rendszere és a racionális számok',
  },
  {
    type: 'text',
    body: `A számfogalom fokozatosan bővült az újabb és újabb műveletek elvégezhetősége miatt: a természetes számokból ($\\mathbb{N} = \\{0, 1, 2, 3, \\ldots\\}$) a kivonás miatt lettek az egész számok ($\\mathbb{Z}$), az osztás miatt a racionális számok ($\\mathbb{Q}$), a gyökvonás és a geometriai mérések miatt pedig a valós számok ($\\mathbb{R}$). A halmazok szigorúan egymásba ágyazódnak:

$$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$$`,
  },
  {
    type: 'definition',
    term: 'Racionális számok (ℚ)',
    body: `**Racionális számnak** nevezzük azokat a számokat, amelyek felírhatók két egész szám hányadosaként, azaz $\\dfrac{p}{q}$ alakban, ahol $p \\in \\mathbb{Z}$, $q \\in \\mathbb{Z}$ és $q \\ne 0$.

Minden egész szám racionális (mert $k = \\dfrac{k}{1}$), és minden véges tizedes tört is racionális (pl. $-2{,}35 = -\\dfrac{235}{100} = -\\dfrac{47}{20}$).`,
  },
  {
    type: 'figure',
    figure: <RealNumberTree />,
    caption: 'A valós számok felosztása racionális és irracionális számokra a tizedes tört alakjuk alapján.',
  },
  {
    type: 'rule',
    title: 'A racionális számok sűrűsége',
    body: `Bármely két különböző racionális szám ($a < b$) között **végtelen sok** további racionális szám található — például a számtani közepük:

$$a < \\frac{a + b}{2} < b$$

Ezt a folyamatot a végtelenségig ismételhetjük, mégsem töltik ki a racionális számok a teljes számegyenest: „lyukak” maradnak közöttük, ezek az **irracionális számok**.`,
  },

  // ── 2. Véges és végtelen szakaszos tizedes törtek ────────────
  {
    type: 'section',
    title: 'Véges és végtelen szakaszos tizedes törtek',
  },
  {
    type: 'text',
    body: `Ha egy $\\dfrac{p}{q}$ racionális számot osztással tizedes tört alakba írunk, akkor a maradékos osztás során a maradék csak $0, 1, 2, \\ldots, q-1$ lehet (összesen $q$ darab lehetséges érték). Ha valamikor $0$ maradékot kapunk, az osztás véget ér (**véges tizedes tört**). Ha soha nem kapunk $0$-t, akkor legkésőbb $q$ lépés után valamelyik nem nulla maradék ismétlődni fog, és ettől kezdve a hányados számjegyei is periodikusan ismétlődnek (**végtelen szakaszos tizedes tört**).`,
  },
  {
    type: 'rule',
    title: 'Mikor véges egy tört tizedes alakja?',
    body: `Egy **egyszerűsített** $\\dfrac{p}{q}$ tört ($\\text{lnko}(p, q) = 1$, $q > 0$) pontosan akkor írható fel **véges tizedes törtként**, ha a $q$ nevező prímtényezős felbontásában **csak a $2$ és az $5$** szerepelhet (azaz $q = 2^a \\cdot 5^b$, ahol $a, b \\in \\mathbb{N}$).

- Ha $q$ tartalmaz $2$-től és $5$-től különböző prímtényezőt (pl. $3, 7, 11$), akkor a tizedes alak **végtelen szakaszos**.
- **Tiszta szakaszos**, ha a szakasz közvetlenül a tizedesvessző után kezdődik (pl. $\\frac{1}{3} = 0{,}\\overline{3}$, $\\frac{4}{11} = 0{,}\\overline{36}$) — ez akkor történik, ha $q$ sem $2$-vel, sem $5$-tel nem osztható.
- **Vegyes szakaszos**, ha a tizedesvessző és a szakasz között nem ismétlődő jegyek is vannak (pl. $\\frac{5}{6} = 0{,}8\\overline{3}$) — ilyenkor $q$-ban a $2$ vagy az $5$ mellett más prímtényező is szerepel.`,
  },
  {
    type: 'figure',
    figure: <DecimalDenominatorSplit />,
    caption: 'A nevező prímtényezős felbontása az egyszerűsítés után azonnal eldönti, hogy véges vagy végtelen szakaszos tizedes törtet kapunk.',
  },
  {
    type: 'tip',
    title: 'Mindig egyszerűsíts először!',
    body: `Gyakori érettségi csapda a $\\dfrac{9}{12}$ vagy $\\dfrac{21}{35}$ típusú tört. A nevezőben látszólag van $3$-as vagy $7$-es, de **egyszerűsítés után** $\\dfrac{9}{12} = \\dfrac{3}{4} = 0{,}75$ és $\\dfrac{21}{35} = \\dfrac{3}{5} = 0{,}6$, tehát mindkettő **véges** tizedes tört! A prímtényezős szabály csak a tovább nem egyszerűsíthető alakra érvényes.`,
  },
  {
    type: 'rule',
    title: 'A tizedesvessző utáni számjegyek száma véges tizedes törtnél',
    body: `Ha az egyszerűsített tört nevezője $q = 2^a \\cdot 5^b$, akkor a véges tizedes tört pontosan $\\max(a; b)$ tizedesjegyből áll. Például $\\dfrac{7}{40} = \\dfrac{7}{2^3 \\cdot 5^1} = \\dfrac{7 \\cdot 5^2}{10^3} = 0{,}175$ (pontosan $3$ tizedesjegy).`,
  },

  // ── 3. Irracionális számok és a számegyenes ──────────────────
  {
    type: 'section',
    title: 'Irracionális számok és a valós számegyenes',
  },
  {
    type: 'definition',
    term: 'Irracionális számok (ℝ \\ ℚ)',
    body: `**Irracionális számnak** nevezzük azokat a valós számokat, amelyek **nem** írhatók fel két egész szám hányadosaként. Tizedes tört alakjuk **végtelen és nem szakaszos** (soha nem kezd el ismétlődni egyetlen számjegyblokk sem).

Fontos példák:
- nem négyzetszám pozitív egészek négyzetgyökei: $\\sqrt{2},\\ \\sqrt{3},\\ \\sqrt{5},\\ \\sqrt{6},\\ \\sqrt{7},\\ \\sqrt{8},\\ \\sqrt{10},\\ \\ldots$ (általában $\\sqrt{n}$ irracionális, ha $n$ nem négyzetszám),
- nem köbszám egészek köbgyökei: $\\sqrt[3]{2},\\ \\sqrt[3]{5}$,
- nevezetes transzcendens számok: $\\pi \\approx 3{,}14159265\\ldots$, Euler-féle szám $e \\approx 2{,}71828182\\ldots$,
- mesterségesen szerkesztett nem szakaszos tizedes törtek: $0{,}101001000100001\\ldots$`,
  },
  {
    type: 'text',
    body: `Bár a $\\sqrt{2}$ tizedes alakját soha nem tudjuk teljesen leírni, a **számegyenesen pontosan meg tudjuk szerkeszteni** a helyét! Egy $1$ egység oldalú négyzet átlója a Pitagorasz-tétel szerint $\\sqrt{1^2 + 1^2} = \\sqrt{2}$. Ha ezt az átlót körzővel lehajtjuk a számegyenesre a $0$-tól jobbra, megkapjuk a $\\sqrt{2}$ pontos helyét. A valós számok és a számegyenes pontjai között **kölcsönösen egyértelmű megfeleltetés** (bijekció) van: minden valós számnak pontosan egy pont felel meg, és fordítva.`,
  },
  {
    type: 'figure',
    figure: <SqrtTwoConstruction />,
    caption: 'A √2 megszerkesztése a számegyenesen: az egységnégyzet átlóját körzővel mérjük rá a tengelyre.',
  },
  {
    type: 'tip',
    title: 'Ne dőlj be a gyökjelnek és a π közelítéseinek!',
    body: `Nem minden gyökjeles szám irracionális: $\\sqrt{9} = 3$, $\\sqrt{0{,}25} = 0{,}5$, $\\sqrt{\\frac{4}{9}} = \\frac{2}{3}$ és $\\sqrt[3]{-8} = -2$ mind **racionálisak**! Másrészt a $3{,}14$ és a $\\dfrac{22}{7}$ csak közelítései a $\\pi$-nek, önmagukban **racionális** számok — maga a $\\pi$ viszont irracionális.`,
  },

  // ── 1. Önellenőrzés ──────────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik szám **irracionális** az alábbiak közül?`,
        options: [`$\\sqrt{1{,}44}$`, `$\\dfrac{22}{7}$`, `$\\sqrt{12}$`],
        correct: 2,
        feedback: `$\\sqrt{1{,}44} = 1{,}2 \\in \\mathbb{Q}$, $\\frac{22}{7}$ két egész hányadosa (tehát racionális), míg $\\sqrt{12} = 2\\sqrt{3}$ irracionális, mert $12$ nem négyzetszám.`,
      },
      {
        question: `Az alábbi törtek közül melyiknek **véges** a tizedes tört alakja?`,
        options: [`$\\dfrac{7}{15}$`, `$\\dfrac{9}{24}$`, `$\\dfrac{5}{14}$`],
        correct: 1,
        feedback: `Egyszerűsítve: $\\frac{9}{24} = \\frac{3}{8} = \\frac{3}{2^3} = 0{,}375$, amely véges! A $\\frac{7}{15}$ nevezőjében $3$-as, a $\\frac{5}{14}$ nevezőjében $7$-es marad az egyszerűsítés után is.`,
      },
      {
        question: `Igaz-e, hogy minden végtelen tizedes tört irracionális szám?`,
        options: [`Igaz, mert végtelen sok jegye van.`, `Hamis, a végtelen szakaszos tizedes törtek racionálisak.`, `Csak akkor hamis, ha a szám negatív.`],
        correct: 1,
        feedback: `Hamis! Például $0{,}\\overline{3} = \\frac{1}{3}$ végtelen tizedes tört, mégis racionális. Csak a végtelen, **nem szakaszos** tizedes törtek irracionálisak.`,
      },
    ],
  },

  // ── 4. Valós számok összehasonlítása és közelítése ───────────
  {
    type: 'section',
    title: 'Valós számok összehasonlítása és közelítése',
  },
  {
    type: 'text',
    body: `Az érettségin gyakran kell különböző alakban megadott valós számokat (törteket, négyzetgyököket, szakaszos tizedes törteket, $\\pi$-t) sorba rendezni vagy két egymást követő egész szám közé zárni. Ehhez három gyors eszközünk van: **tizedes törtre írás**, **négyzetre emelés** (pozitív számoknál) és **közös nevezőre hozás**.`,
  },
  {
    type: 'rule',
    title: 'Pozitív gyökös számok összehasonlítása',
    body: `Ha $a \\ge 0$ és $b \\ge 0$, akkor:

$$a < b \\iff a^2 < b^2$$

Például $3\\sqrt{2}$ és $2\\sqrt{5}$ összehasonlításához emeljük mindkettőt négyzetre (vagy vigyük be az együtthatót a gyökjel alá):

$$(3\\sqrt{2})^2 = 18 \\quad \\text{és} \\quad (2\\sqrt{5})^2 = 20 \\implies 3\\sqrt{2} < 2\\sqrt{5}$$

**Vigyázat negatív számoknál!** Negatív számok esetén a sorrend megfordul: mivel $3\\sqrt{2} < 2\\sqrt{5}$, ezért $-3\\sqrt{2} > -2\\sqrt{5}$.`,
  },
  {
    type: 'tip',
    title: 'Két szomszédos egész közé zárás számológép nélkül',
    body: `Ha $\\sqrt{50}$ két szomszédos egész közötti helyét keresed, keressük meg a környező négyzetszámokat: $49 < 50 < 64$, tehát $7 < \\sqrt{50} < 8$. Mivel $50$ nagyon közel van $49$-hez, $\\sqrt{50}$ alig nagyobb $7$-nél ($\\approx 7{,}07$).`,
  },

  // ── 5. Az abszolútérték definíciója és jelentése ─────────────
  {
    type: 'section',
    title: 'Az abszolútérték definíciója és jelentése',
  },
  {
    type: 'definition',
    term: 'Abszolútérték',
    body: `Egy $x \\in \\mathbb{R}$ valós szám **abszolútértéke** (jele $|x|$) a szám **$0$-tól (origótól) mért távolsága** a számegyenesen. Algebrai definíciója:

$$|x| = \\begin{cases} x, & \\text{ha } x \\ge 0, \\\\ -x, & \\text{ha } x < 0. \\end{cases}$$

Például $|5| = 5$, $|0| = 0$, $|-7| = -(-7) = 7$.`,
  },
  {
    type: 'text',
    body: `A definíció második sorában szereplő $-x$ sokakat megzavar: ha $x$ negatív (például $x = -4$), akkor a $-x$ **nem negatív**, hanem éppen az ellentettje, vagyis $-(-4) = +4 > 0$! Az abszolútérték tehát **soha nem lehet negatív**: minden valós $x$-re $|x| \\ge 0$, és $|x| = 0 \\iff x = 0$.`,
  },
  {
    type: 'rule',
    title: 'Két szám távolsága a számegyenesen',
    body: `Bármely két $x, a \\in \\mathbb{R}$ szám **távolsága** a számegyenesen:

$$d(x; a) = |x - a| = |a - x|$$

- $|x - 2|$ az $x$ szám távolsága a $+2$-től.
- $|x + 3| = |x - (-3)|$ az $x$ szám távolsága a $-3$-tól! (Mindig mínuszra írd át a jelet, hogy le tudd olvasni a középpontot!)`,
  },
  {
    type: 'figure',
    figure: <AbsDistanceLine center={2} dist={3} />,
    caption: 'Fent: |x| a 0-tól mért távolság. Lent: |x − 2| a 2-től mért távolság; a 2-től 3 egységre lévő pontok a −1 és az 5.',
  },

  // ── 6. Távolság a számegyenesen: egyenletek és egyenlőtlenségek
  {
    type: 'section',
    title: 'Távolság a számegyenesen: egyenletek és egyenlőtlenségek',
  },
  {
    type: 'rule',
    title: 'Alapvető abszolútértékes egyenletek és egyenlőtlenségek (r > 0)',
    body: `Legyen $a \\in \\mathbb{R}$ a középpont és $r > 0$ a távolság (sugár):

- $|x - a| = r \\iff x - a = r \\text{ vagy } x - a = -r \\iff x_1 = a - r,\\ x_2 = a + r$ (két pont).
- $|x - a| < r \\iff -r < x - a < r \\iff a - r < x < a + r$, azaz $x \\in (a - r;\\ a + r)$ (nyílt intervallum).
- $|x - a| \\le r \\iff a - r \\le x \\le a + r$, azaz $x \\in [a - r;\\ a + r]$ (zárt intervallum).
- $|x - a| > r \\iff x < a - r \\text{ vagy } x > a + r$, azaz $x \\in (-\\infty;\\ a - r) \\cup (a + r;\\ +\\infty)$.`,
  },
  {
    type: 'figure',
    figure: <AbsEquationInequalityLine a={3} r={2} mode="both" />,
    caption: 'A |x − 3| = 2 egyenlet két pontot (1 és 5), a |x − 3| < 2 egyenlőtlenség az (1; 5) nyílt intervallumot jelöli ki.',
  },
  {
    type: 'tip',
    title: 'Mi történik, ha a jobb oldal 0 vagy negatív?',
    body: `Mindig nézd meg először a jobb oldal előjelét!
- $|x - 4| = 0 \\iff x = 4$ (egy megoldás).
- $|x - 4| = -2$ vagy $|x - 4| < -2$ vagy $|x - 4| < 0$: **nincs megoldás** ($\\emptyset$), mert az abszolútérték nemnegatív!
- $|x - 4| \\ge 0$ vagy $|x - 4| > -3$: **minden valós szám** megoldás ($x \\in \\mathbb{R}$).`,
  },

  // ── 7. Az abszolútérték tulajdonságai és a négyzetgyök ────────
  {
    type: 'section',
    title: 'Az abszolútérték tulajdonságai és a négyzetgyök',
  },
  {
    type: 'rule',
    title: 'Az abszolútérték műveleti tulajdonságai',
    body: `Minden $a, b \\in \\mathbb{R}$ valós számra teljesül:

1. **Nemnegativitás:** $|a| \\ge 0$, és $|a| = 0 \\iff a = 0$.
2. **Szimmetria:** $|-a| = |a|$ és $|a - b| = |b - a|$.
3. **Szorzat abszolútértéke:** $|a \\cdot b| = |a| \\cdot |b|$, így $|a^2| = |a|^2 = a^2$.
4. **Hányados abszolútértéke:** $\\left|\\dfrac{a}{b}\\right| = \\dfrac{|a|}{|b|}$ ($b \\ne 0$).
5. **Összeg abszolútértéke (vigyázat!):** $|a + b|$ általában **NEM** egyenlő $|a| + |b|$-vel! Például $|3 + (-5)| = 2$, míg $|3| + |-5| = 8$.`,
  },
  {
    type: 'rule',
    title: 'A legfontosabb azonosság: √(a²) = |a|',
    body: `A négyzetgyök definíciója szerint $\\sqrt{A}$ mindig **nemnegatív**. Ezért bármely $a \\in \\mathbb{R}$ számra:

$$\\sqrt{a^2} = |a|$$

Például $\\sqrt{(-5)^2} = \\sqrt{25} = 5 = |-5|$ (nem pedig $-5$!). Ugyanígy:

$$\\sqrt{(2 - \\sqrt{5})^2} = |2 - \\sqrt{5}| = \\sqrt{5} - 2$$

mivel $2 = \\sqrt{4} < \\sqrt{5}$, így $2 - \\sqrt{5} < 0$, tehát az abszolútérték megfordítja a különbséget.`,
  },
  {
    type: 'tip',
    title: 'Hogyan szedd le az abszolútértéket irracionális különbségről?',
    body: `Ha $|a - b|$ szerepel a feladatban (pl. $|3 - \\pi|$ vagy $|2\\sqrt{3} - 4|$), először döntsd el, melyik a nagyobb! Mivel $3 < \\pi$, ezért $3 - \\pi < 0$, így $|3 - \\pi| = \\pi - 3$. Egyszerű szabály: **mindig a nagyobból vond ki a kisebbet!**`,
  },

  // ── 2. Önellenőrzés (közös) ──────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Melyik számegyenesi pontoktól van $4$ egységre az $x$, ha $|x + 2| = 4$?`,
        options: [`A $+2$-től; megoldások: $-2$ és $6$.`, `A $-2$-től; megoldások: $-6$ és $2$.`, `A $-2$-től; megoldások: $-4$ és $4$.`],
        correct: 1,
        feedback: `$|x + 2| = |x - (-2)|$, tehát a középpont $-2$. Innen $4$-et balra lépve $-6$, jobbra lépve $+2$ adódik.`,
      },
      {
        question: `Mennyi $\\sqrt{(1 - \\sqrt{3})^2}$ pontos értéke?`,
        options: [`$1 - \\sqrt{3}$`, `$\\sqrt{3} - 1$`, `$1 + \\sqrt{3}$`],
        correct: 1,
        feedback: `$\\sqrt{(1 - \\sqrt{3})^2} = |1 - \\sqrt{3}|$. Mivel $1 < \\sqrt{3}$, a zárójel belseje negatív, így az abszolútérték $\\sqrt{3} - 1$.`,
      },
      {
        question: `Hány egész megoldása van a $|x - 1| < 3$ egyenlőtlenségnek?`,
        options: [`$5$ darab`, `$6$ darab`, `$7$ darab`],
        correct: 0,
        feedback: `$|x - 1| < 3 \\iff -2 < x < 4$. A nyílt $(-2;\\ 4)$ intervallumban lévő egészek: $-1, 0, 1, 2, 3$ — ez pontosan $5$ darab.`,
      },
    ],
  },

  // ── 8. EMELT: Szakaszos tizedes tört átírása tört alakba ─────
  {
    type: 'section',
    levels: EMELT,
    title: 'Szakaszos tizedes tört átírása tört alakba',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `Minden végtelen szakaszos tizedes tört racionális szám, ezért pontosan átírható $\\dfrac{p}{q}$ közönséges tört alakba. A módszer lényege egyszerű és mindig működik: **szorozzuk meg a számot $10$ megfelelő hatványaival úgy, hogy a két szám tizedesvessző utáni végtelen része pontosan megegyezzen, majd vonjuk ki őket egymásból** — ekkor a végtelen farok kiesik!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az eltolásos módszer (tiszta és vegyes szakaszos)',
    body: `1. **Tiszta szakaszos** ($k$ jegyű szakasz, pl. $x = 0{,}\\overline{27}$, $k = 2$): szorozzunk $10^k$-nal ($100$-zal), és vonjuk ki belőle $x$-et:
$$100x - x = 27{,}\\overline{27} - 0{,}\\overline{27} \\implies 99x = 27 \\implies x = \\frac{27}{99} = \\frac{3}{11}$$

2. **Vegyes szakaszos** ($m$ nem ismétlődő jegy, majd $k$ jegyű szakasz, pl. $x = 0{,}1\\overline{6}$, $m = 1, k = 1$): szorozzunk $10^{m+k}$-nal ($100$-zal) és $10^m$-mel ($10$-zel), majd vonjuk ki:
$$100x - 10x = 16{,}\\overline{6} - 1{,}\\overline{6} \\implies 90x = 15 \\implies x = \\frac{15}{90} = \\frac{1}{6}$$

3. **Általános gyorsképlet** ($0$ egészrész esetén): a számlálóba a tizedesvessző utáni számjegyek (előrész + 1 szakasz) mínusz az előrész kerül; a nevezőbe **annyi 9-es, ahány jegyű a szakasz**, utána **annyi 0-s, ahány jegyű a nem ismétlődő előrész**.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <PeriodicShiftDiagram />,
    caption: 'Az eltolásos módszer vizuálisan: a kiemelt végtelen szakaszos farok a kivonáskor pontosan kiesik.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'A híres 0,999… = 1 jelenség',
    body: `Alkalmazzuk a módszert az $x = 0{,}\\overline{9} = 0{,}9999\\ldots$ számra:
$$10x = 9{,}9999\\ldots \\quad \\text{és} \\quad x = 0{,}9999\\ldots \\implies 9x = 9 \\implies x = 1$$
Nem kerekítésről van szó: $0{,}\\overline{9}$ és $1$ **ugyanaz a valós szám**! (Minden nem nulla véges tizedes törtnek két tizedes alakja van, pl. $2{,}5 = 2{,}4\\overline{9}$.) Emelt érettségin erre gyakran kérdeznek rá igaz–hamis állításban.`,
  },

  // ── 9. EMELT: A √2 irracionalitásának bizonyítása ────────────
  {
    type: 'section',
    levels: EMELT,
    title: 'A √2 irracionalitásának bizonyítása',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `Hogyan bizonyítjuk be szigorúan, hogy egy szám **nem** írható fel törtként? **Indirekt bizonyítással**: feltesszük az állítás tagadását (vagyis hogy mégis racionális), és ebből logikai ellentmondásra jutunk.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Tétel és bizonyítás: √2 irracionális',
    body: `**Tétel:** $\\sqrt{2} \\notin \\mathbb{Q}$.

**Bizonyítás (indirekt):**
1. Tegyük fel, hogy $\\sqrt{2}$ racionális, azaz felírható $\\sqrt{2} = \\dfrac{p}{q}$ alakban, ahol $p, q \\in \\mathbb{Z}^+$ és a tört **tovább nem egyszerűsíthető**, vagyis $\\text{lnko}(p;\\ q) = 1$.
2. Emeljük négyzetre mindkét oldalt és szorozzunk $q^2$-tel:
$$2 = \\frac{p^2}{q^2} \\implies p^2 = 2q^2$$
3. Mivel a jobb oldal páros, $p^2$ is páros. Egy egész szám négyzete pontosan akkor páros, ha maga a szám is páros (hiszen páratlan szám négyzete páratlan). Tehát $p$ páros, azaz $p = 2k$ valamilyen $k \\in \\mathbb{Z}^+$ egészre.
4. Helyettesítsük vissza $p = 2k$-t a $p^2 = 2q^2$ egyenletbe:
$$(2k)^2 = 2q^2 \\implies 4k^2 = 2q^2 \\implies q^2 = 2k^2$$
5. Ebből ugyanúgy következik, hogy $q^2$ páros, tehát $q$ is páros.
6. Így $p$ is és $q$ is osztható $2$-vel, ami **ellentmond** annak, hogy $\\text{lnko}(p;\\ q) = 1$.

A feltevés hamis volt, tehát $\\sqrt{2}$ irracionális. $\\blacksquare$`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <SqrtTwoProofChain />,
    caption: 'A √2 irracionalitásának indirekt bizonyítása 6 logikai lépésben.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Szóbeli érettségi tipp és általánosítás',
    body: `A szóbelin két apróságra mindig rákérdez a bizottság:
1. **Miért kell kikötni, hogy $\\text{lnko}(p;\\ q) = 1$?** Enélkül a „$p$ is, $q$ is páros” nem adna ellentmondást!
2. **Hogyan működik ugyanez $\\sqrt{3}$-ra vagy $\\sqrt{5}$-re?** Teljesen analóg módon: a $3 \\mid p^2 \\Rightarrow 3 \\mid p$ lépés azért igaz, mert a $3$ **prímszám** (a számelmélet alaptétele miatt). Ha viszont $\\sqrt{4}$-re próbálnánk, a $4 \\mid p^2 \\Rightarrow 4 \\mid p$ hamis (pl. $p = 2$), ezért ott nem kapunk ellentmondást — hiszen $\\sqrt{4} = 2$ racionális!`,
  },

  // ── 3. Önellenőrzés (EMELT) ──────────────────────────────────
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Mi a $0{,}2\\overline{3}$ vegyes szakaszos tizedes tört egyszerűsített tört alakja?`,
        options: [`$\\dfrac{23}{99}$`, `$\\dfrac{7}{30}$`, `$\\dfrac{21}{99}$`],
        correct: 1,
        feedback: `$100x - 10x = 23{,}\\overline{3} - 2{,}\\overline{3} = 21 \\Rightarrow 90x = 21 \\Rightarrow x = \\frac{21}{90} = \\frac{7}{30}$.`,
      },
      {
        question: `A $\\sqrt{2} = \\frac{p}{q}$ bizonyításban miért következik $p^2 = 2q^2$-ből, hogy $p$ páros?`,
        options: [`Mert minden pozitív egész négyzete páros.`, `Mert páratlan szám négyzete mindig páratlan, így páros négyzetű szám csak páros lehet.`, `Mert $\\text{lnko}(p;\\ q) = 1$.`],
        correct: 1,
        feedback: `Ha $p = 2m + 1$ páratlan lenne, akkor $p^2 = 4m^2 + 4m + 1 = 2(2m^2 + 2m) + 1$ is páratlan lenne. Mivel $p^2$ páros, $p$ csak páros lehet.`,
      },
      {
        question: `Mennyi $0{,}\\overline{9} + 0{,}\\overline{3}$ pontos értéke?`,
        options: [`$\\dfrac{4}{3}$`, `$\\dfrac{12}{9}$ helyett kisebb, mint $\\dfrac{4}{3}$`, `$\\dfrac{11}{9}$`],
        correct: 0,
        feedback: `Mivel $0{,}\\overline{9} = 1$ és $0{,}\\overline{3} = \\frac{1}{3}$, az összegük pontosan $1 + \\frac{1}{3} = \\frac{4}{3}$.`,
      },
    ],
  },

  // ── 10. EMELT: Műveletek racionális és irracionális számokkal ─
  {
    type: 'section',
    levels: EMELT,
    title: 'Műveletek racionális és irracionális számokkal',
  },
  {
    type: 'text',
    levels: EMELT,
    body: `A racionális számok halmaza $\\mathbb{Q}$ **zárt** a négy alapműveletre (összeadás, kivonás, szorzás és nem nullával való osztás): két racionális szám összege, különbsége, szorzata és hányadosa mindig racionális. Az irracionális számok halmaza azonban **nem zárt** ezekre a műveletekre!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Racionális és irracionális kombinációja',
    body: `Legyen $q \\in \\mathbb{Q}$ racionális és $\\alpha \\in \\mathbb{R} \\setminus \\mathbb{Q}$ irracionális szám:

- $q + \\alpha$ és $q - \\alpha$ **mindig irracionális**. (Indirekt bizonyítás: ha $q + \\alpha = r \\in \\mathbb{Q}$ lenne, akkor $\\alpha = r - q \\in \\mathbb{Q}$ lenne, ellentmondás!)
- Ha $q \\ne 0$, akkor $q \\cdot \\alpha$, $\\dfrac{q}{\\alpha}$ és $\\dfrac{\\alpha}{q}$ is **mindig irracionális**.
- **Kivétel:** $q = 0$ esetén $0 \\cdot \\alpha = 0 \\in \\mathbb{Q}$ és $\\dfrac{0}{\\alpha} = 0 \\in \\mathbb{Q}$!

Két irracionális szám ($\\alpha, \\beta$) összege, különbsége, szorzata és hányadosa viszont **lehet racionális is, és lehet irracionális is**!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <RatIrratOpsTable />,
    caption: 'Összefoglaló táblázat: racionális és irracionális számok műveleteinek eredménye.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ellenpéldák aranytartaléka igaz–hamis feladatokhoz',
    body: `Ha az érettségi azt kérdezi, „két irracionális szám összege / szorzata / hányadosa / hatványa mindig irracionális-e?”, mindig gondolj ezekre az ellenpéldákra:
- **Összeg:** $(1 + \\sqrt{2}) + (1 - \\sqrt{2}) = 2 \\in \\mathbb{Q}$.
- **Szorzat:** $\\sqrt{2} \\cdot \\sqrt{8} = \\sqrt{16} = 4 \\in \\mathbb{Q}$, vagy $(\\sqrt{3} - 1)(\\sqrt{3} + 1) = 2 \\in \\mathbb{Q}$.
- **Hányados:** $\\dfrac{\\sqrt{18}}{\\sqrt{2}} = 3 \\in \\mathbb{Q}$.
- **Hatvány:** $(\\sqrt{2})^2 = 2 \\in \\mathbb{Q}$ (sőt, irracionálisnak irracionális hatványa is lehet racionális!).`,
  },

  // ── 11. EMELT: Összetett abszolútértékes feladatok és háromszög-egyenlőtlenség
  {
    type: 'section',
    levels: EMELT,
    title: 'Összetett abszolútértékes feladatok és a háromszög-egyenlőtlenség',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A háromszög-egyenlőtlenség',
    body: `Bármely $a, b \\in \\mathbb{R}$ valós számra teljesül:

$$|a + b| \\le |a| + |b|$$

Egyenlőség pontosan akkor áll fenn, ha $a$ és $b$ **azonos előjelűek** (vagy valamelyikük $0$), azaz $a \\cdot b \\ge 0$.

Hasznos alsó becslés (fordított háromszög-egyenlőtlenség):

$$\\big||a| - |b|\\big| \\le |a - b|$$`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Több abszolútértéket tartalmazó egyenletek: esetekre bontás',
    body: `Ha egy egyenletben két vagy több abszolútérték szerepel (pl. $|x - 1| + |x + 3| = 6$), a **zérushelyek** ($x = -3$ és $x = 1$) a számegyenest intervallumokra osztják:

1. $x < -3$: mindkét kifejezés negatív,
2. $-3 \\le x < 1$: az első negatív, a második nemnegatív,
3. $x \\ge 1$: mindkét kifejezés nemnegatív.

Minden intervallumon külön leszedjük az abszolútértékeket, megoldjuk a lineáris egyenletet, és **ellenőrizzük**, hogy a kapott $x$ valóban beleesik-e az adott intervallumba!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Geometriai gyorsút a |x − a| + |x − b| = c egyenlethez',
    body: `A $|x - 1| + |x + 3|$ kifejezés az $x$ pont távolságainak összege a $-3$-tól és az $+1$-től. A két pont távolsága $4$:
- Ha $x$ a $[-3;\\ 1]$ szakaszon van, a távolságok összege **állandóan $4$**!
- Ha $c < 4$, nincs megoldás; ha $c = 4$, a teljes $[-3;\\ 1]$ intervallum megoldás; ha $c = 6$ (ami $2$-vel nagyobb $4$-nél), akkor a szakasz két végétől $1$-$1$ egységgel kifelé kapjuk a megoldásokat: $x_1 = -4$ és $x_2 = 2$.`,
  },

  // ── 4. Önellenőrzés (EMELT) ──────────────────────────────────
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Legyen $q \\in \\mathbb{Q}$ és $\\alpha \\notin \\mathbb{Q}$. Melyik állítás **MINDIG igaz**?`,
        options: [`$q \\cdot \\alpha$ irracionális.`, `$q + \\alpha$ irracionális.`, `$\\alpha^2$ irracionális.`],
        correct: 1,
        feedback: `$q + \\alpha$ mindig irracionális! A $q \\cdot \\alpha$ hamis, ha $q = 0$ (ekkor $0 \\cdot \\alpha = 0 \\in \\mathbb{Q}$); az $\\alpha^2$ hamis például $\\alpha = \\sqrt{2}$ esetén ($(\\sqrt{2})^2 = 2 \\in \\mathbb{Q}$).`,
      },
      {
        question: `Mikor áll fenn egyenlőség a $|x - 2| + |x - 5| = 3$ egyenletben?`,
        options: [`Csak $x = 2$ és $x = 5$ esetén.`, `Minden $x \\in [2;\\ 5]$ számra.`, `Nincs valós megoldása.`],
        correct: 1,
        feedback: `A $2$ és az $5$ távolsága pontosan $3$, ezért a $[2;\\ 5]$ zárt intervallum **minden** pontjára a két távolság összege $3$.`,
      },
      {
        question: `Mely $x$ valós számokra igaz, hogy $|x + 3| + |x - 1| = |2x + 2|$?`,
        options: [`Minden $x \\in \\mathbb{R}$-re.`, `Csak $x \\le -3$ vagy $x \\ge 1$ esetén.`, `Csak $-3 \\le x \\le 1$ esetén.`],
        correct: 1,
        feedback: `Mivel $(x + 3) + (x - 1) = 2x + 2$, a háromszög-egyenlőtlenségben pontosan akkor van egyenlőség, ha $(x + 3)(x - 1) \\ge 0$, vagyis $x \\le -3$ vagy $x \\ge 1$.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Számhalmazok:** $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$. A racionális számok $\\frac{p}{q}$ ($p, q \\in \\mathbb{Z},\\ q \\ne 0$) alakúak; tizedes alakjuk véges vagy végtelen szakaszos.`,
      `**Véges tizedes tört tesztje:** az **egyszerűsített** tört nevezőjének prímtényezői csak $2$ és $5$ lehetnek.`,
      `**Irracionális számok:** végtelen, nem szakaszos tizedes törtek (pl. $\\sqrt{2},\\ \\sqrt{3},\\ \\pi$). Nem minden gyök irracionális ($\\sqrt{9} = 3$), és a $\\frac{22}{7}$ racionális!`,
      `**Abszolútérték:** $|x|$ a $0$-tól, $|x - a|$ az $a$-tól mért távolság a számegyenesen. Mindig $|x| \\ge 0$ és $\\sqrt{a^2} = |a|$.`,
      `**Alapegyenletek ($r > 0$):** $|x - a| = r \\iff x = a \\pm r$; $|x - a| < r \\iff a - r < x < a + r$; $|x - a| > r \\iff x < a - r$ vagy $x > a + r$.`,
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Szakaszos tizedes tört → tört:** $10^k x - x$ (tiszta) vagy $10^{m+k} x - 10^m x$ (vegyes) kivonással eltüntetjük a végtelen farkat; $0{,}\\overline{9} = 1$.`,
      `**$\\sqrt{2}$ irracionalitása:** indirekt feltevés $\\sqrt{2} = \\frac{p}{q}$ ($\\text{lnko}(p;q) = 1$) $\\Rightarrow p^2 = 2q^2 \\Rightarrow 2 \\mid p \\Rightarrow q^2 = 2k^2 \\Rightarrow 2 \\mid q$, ellentmondás.`,
      `**Műveletek:** $q + \\alpha \\notin \\mathbb{Q}$ mindig; $q \\cdot \\alpha \\notin \\mathbb{Q}$, ha $q \\ne 0$; két irracionális összege, szorzata, hányadosa lehet racionális is.`,
      `**Háromszög-egyenlőtlenség:** $|a + b| \\le |a| + |b|$ (egyenlőség $\\iff ab \\ge 0$); több abszolútértéknél esetekre bontás vagy távolság-értelmezés.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a **Kidolgozott feladatok** fülön a lépésről lépésre megoldott példákat, az 5 leggyakoribb hibát és a pontozott érettségi mintafeladatokat!`,
  },
];
