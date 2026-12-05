import type { GradLessonBlock, GradLevel } from '../../../types';
import { BounceHeights, DepositTimeline, GrowthBars, RatioChain } from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 9.3 Mértani sorozat – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const mertaniExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Egy távoli tag',
    difficulty: 1,
    basedOn: 'Az n-edik tag képlete',
    levels: KOZEP,
    problem: `Egy mértani sorozat első három tagja: $5$, $15$, $45$.
a) Mennyi a hányados?
b) Mennyi a sorozat 8. tagja?`,
    steps: [
      { text: `**a)** A hányados egy tag és az előtte álló tag hányadosa: $q = \\frac{15}{5} = 3$. (Ellenőrzés: $\\frac{45}{15} = 3$ is.)` },
      {
        text: `**b)** Az első tagtól a 8. tagig $8 - 1 = 7$ lépés vezet, mindegyik $\\cdot 3$:
$$
a_8 = a_1 \\cdot q^7 = 5 \\cdot 3^7 = 5 \\cdot 2187 = 10\\,935.
$$`,
        figure: (
          <RatioChain
            items={[
              { value: '5', name: 'a₁' },
              { value: '15', name: 'a₂' },
              { value: '45', name: 'a₃' },
              { value: '…' },
              { value: '?', name: 'a₈', tone: 'unknown' },
            ]}
            gapLabel="·3"
            braceLabel="7 lépés: ·3⁷"
          />
        ),
      },
    ],
    answer: `a) $q = 3$; b) $a_8 = 10\\,935$.`,
  },
  {
    type: 'example',
    title: 'Két tagból a hányados: két megoldás',
    difficulty: 1,
    basedOn: 'Az n-edik tag képlete',
    problem: `Egy mértani sorozat 3. tagja 18, az 5. tagja 162. Add meg a hányadost, az első tagot és a 6. tagot!`,
    steps: [
      {
        text: `A 3. tagtól az 5. tagig $5 - 3 = 2$ lépés vezet:
$$
q^2 = \\frac{a_5}{a_3} = \\frac{162}{18} = 9.
$$
Ennek **két** megoldása van: $q = 3$ vagy $q = -3$. A feladat nem zár ki egyiket sem, ezért mindkettőt végigszámoljuk.`,
      },
      { text: `Az első tag a 3. tagtól 2 lépéssel visszafelé van: $a_1 = \\frac{a_3}{q^2} = \\frac{18}{9} = 2$, **mindkét esetben** (mert $q^2$ mindkettőnél 9).` },
      { text: `A 6. tag: $a_6 = a_5 \\cdot q$, ez már függ $q$ előjelétől: $q = 3$ esetén $a_6 = 486$, $q = -3$ esetén $a_6 = -486$.` },
      { text: `**Ellenőrzés:** $2, 6, 18, 54, 162, 486$ és $2, -6, 18, -54, 162, -486$. Mindkettőben $a_3 = 18$ és $a_5 = 162$ ✓.` },
    ],
    answer: `Két sorozat van: $q = 3$, $a_1 = 2$, $a_6 = 486$, illetve $q = -3$, $a_1 = 2$, $a_6 = -486$.`,
  },
  {
    type: 'example',
    title: 'Összeg növő és csökkenő sorozatra',
    difficulty: 1,
    basedOn: 'Az első n tag összege',
    levels: KOZEP,
    problem: `a) Egy mértani sorozat első tagja 3, hányadosa 2. Mennyi az első 10 tag összege?
b) Mennyi a $81 + 27 + 9 + \\dots$ mértani sorozat első 5 tagjának összege?`,
    steps: [
      {
        text: `**a)** $q = 2 > 1$, a képlet alapalakja kényelmes:
$$
S_{10} = a_1 \\cdot \\frac{q^{10} - 1}{q - 1} = 3 \\cdot \\frac{1024 - 1}{1} = 3069.
$$`,
      },
      {
        text: `**b)** Itt $a_1 = 81$, $q = \\frac{27}{81} = \\frac{1}{3}$, tehát $0 < q < 1$, érdemes a bővített alakot használni:
$$
S_5 = 81 \\cdot \\frac{1 - \\left(\\frac{1}{3}\\right)^5}{1 - \\frac{1}{3}} = 81 \\cdot \\frac{\\frac{242}{243}}{\\frac{2}{3}} = 81 \\cdot \\frac{242}{243} \\cdot \\frac{3}{2} = 121.
$$`,
      },
      { text: `**Ellenőrzés** a b) részre: $81 + 27 + 9 + 3 + 1 = 121$ ✓. (Kevés tagnál a közvetlen összeadás is jó, de 20 tagnál már a képlet a gyorsabb.)` },
    ],
    answer: `a) $S_{10} = 3069$; b) $S_5 = 121$.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Mikor alkotnak mértani sorozatot?',
    difficulty: 2,
    basedOn: 'A mértani közép tulajdonság',
    problem: `Melyik valós $x$ esetén alkot mértani sorozatot (ebben a sorrendben) az $x - 3$, $x + 1$, $3x + 3$ szám? Add meg a három számot és a hányadost!`,
    steps: [
      { text: `Három szám akkor és csak akkor alkot mértani sorozatot, ha egyik sem $0$, és a középső négyzete a két szélső szorzata: $(x + 1)^2 = (x - 3)(3x + 3)$.` },
      { text: `Vedd észre, hogy $3x + 3 = 3(x + 1)$. Így $(x + 1)^2 = 3(x - 3)(x + 1)$, átrendezve $(x + 1)\\big[(x + 1) - 3(x - 3)\\big] = 0$, azaz $(x + 1)(10 - 2x) = 0$. A megoldások: $x = -1$ vagy $x = 5$. (Ha $x + 1$-gyel osztanál, az $x = -1$ elveszne – itt ugyan nem baj, de indoklás nélkül nem szabad osztani.)` },
      { text: `**Ellenőrzés:** $x = -1$ esetén a számok $-4$, $0$, $0$: **van köztük nulla, ez nem mértani sorozat**, elvetjük. $x = 5$ esetén a számok $2$, $6$, $18$: $\\frac{6}{2} = \\frac{18}{6} = 3$ ✓.` },
    ],
    answer: `$x = 5$; a számok $2$, $6$, $18$, a hányados $3$. (Az $x = -1$ nem jó, mert akkor nulla is lenne a számok között.)`,
  },
  {
    type: 'example',
    title: 'Baktériumtenyészet',
    difficulty: 2,
    basedOn: 'Ha az n az ismeretlen',
    levels: KOZEP,
    problem: `Egy laboratóriumi tenyészetben kezdetben 500 baktérium van, és a számuk óránként megduplázódik.
a) Hány baktérium lesz a tenyészetben 8 óra múlva?
b) Legalább hány óra múlva lesz először több mint 1 millió baktérium?`,
    steps: [
      { text: `A szorzó $q = 2$. A kezdeti állapotot a **0.** órának tekintjük, így $n$ óra múlva $T_n = 500 \\cdot 2^n$ baktérium van (a kitevő az eltelt órák száma).` },
      { text: `**a)** $T_8 = 500 \\cdot 2^8 = 500 \\cdot 256 = 128\\,000$ baktérium.` },
      {
        text: `**b)** $500 \\cdot 2^n > 1\\,000\\,000 \\Rightarrow 2^n > 2000$. Logaritmussal: $n > \\frac{\\lg 2000}{\\lg 2} \\approx 10{,}97$, tehát a legkisebb egész $n = 11$.
(Kettő hatványaival is megy: $2^{10} = 1024 < 2000 < 2048 = 2^{11}$.)`,
      },
      { text: `**Ellenőrzés:** 10 óra múlva $500 \\cdot 1024 = 512\\,000$ (még nem), 11 óra múlva $1\\,024\\,000$ (már igen) ✓.` },
    ],
    answer: `a) $128\\,000$ baktérium; b) 11 óra múlva.`,
  },
  {
    type: 'example',
    title: 'Értékcsökkenő autó',
    difficulty: 2,
    basedOn: 'Százalékos változás mint mértani sorozat',
    problem: `Egy új autó ára $8\\,400\\,000$ Ft. Az értéke minden évben az előző évi érték 14%-ával csökken.
a) Mennyit ér az autó 4 év múlva?
b) Összesen hány százalékot veszít az értékéből 4 év alatt?
c) Hány év múlva ér először kevesebbet az eredeti ára felénél?`,
    figure: (
      <GrowthBars
        values={[8400, 7224, 6212.64, 5342.87, 4594.87]}
        valueLabels={['8400', '7224', '6213', '5343', '']}
        labels={['új', '1 év', '2 év', '3 év', '4 év']}
        factorLabel="·0,86"
        unit="ezer Ft"
        unknownIndex={4}
      />
    ),
    steps: [
      { text: `14%-os csökkenés után az érték $100\\% - 14\\% = 86\\%$ marad, a szorzó $q = 0{,}86$. $n$ év múlva az érték $8\\,400\\,000 \\cdot 0{,}86^n$ Ft.` },
      { text: `**a)** $8\\,400\\,000 \\cdot 0{,}86^4 \\approx 4\\,594\\,869$ Ft (évről évre: $7\\,224\\,000$; $6\\,212\\,640$; $5\\,342\\,870$; $4\\,594\\,869$).` },
      { text: `**b)** 4 év alatt az érték a $0{,}86^4 \\approx 0{,}5470$-szeresére, vagyis kb. $54{,}7\\%$-ára változik, tehát az értékvesztés kb. $45{,}3\\%$. (Nem $4 \\cdot 14\\% = 56\\%$! A százalékok nem adódnak össze.)` },
      {
        text: `**c)** $0{,}86^n < 0{,}5$. Mindkét oldal logaritmusát véve $n \\lg 0{,}86 < \\lg 0{,}5$. Mivel $\\lg 0{,}86 < 0$, az osztáskor a reláció **megfordul**:
$$
n > \\frac{\\lg 0{,}5}{\\lg 0{,}86} \\approx 4{,}60.
$$
A legkisebb egész $n = 5$. Ellenőrzés: $0{,}86^4 \\approx 0{,}547 > 0{,}5$, $0{,}86^5 \\approx 0{,}470 < 0{,}5$ ✓.`,
      },
    ],
    answer: `a) kb. $4\\,594\\,869$ Ft; b) kb. $45{,}3\\%$-ot; c) 5 év múlva.`,
  },

  // ── Nehezebb feladatok ─────────────────────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Pattogó labda',
    difficulty: 3,
    basedOn: 'Az első n tag összege',
    problem: `Egy labdát 4 m magasról leejtünk. Minden földet érés után az előző magasság 60%-áig pattan vissza.
a) Milyen magasra pattan fel az 5. földet érés után?
b) Mekkora utat tesz meg összesen a labda a 6. földet érésig?
c) Hányadik földet érés után pattan fel először 10 cm-nél alacsonyabbra?`,
    figure: <BounceHeights heights={[4, 2.4, 1.44, 0.864, 0.5184, 0.31104]} labels={['4 m', '2,4 m', '1,44 m', '', '', '?']} />,
    steps: [
      { text: `A visszapattanási magasságok mértani sorozatot alkotnak: az 1. földet érés után $h_1 = 4 \\cdot 0{,}6 = 2{,}4$ m, és $q = 0{,}6$. Tehát a $k$-adik földet érés után $h_k = 2{,}4 \\cdot 0{,}6^{k-1} = 4 \\cdot 0{,}6^k$ m.` },
      { text: `**a)** $h_5 = 4 \\cdot 0{,}6^5 = 4 \\cdot 0{,}07776 \\approx 0{,}311$ m, vagyis kb. 31 cm.` },
      {
        text: `**b)** A labda először 4 m-t esik. Utána az 1–5. visszapattanáskor **felmegy és lejön**, ez mindegyiknél a magasság **kétszerese**. (A 6. földet érés után már nem számolunk.)
$$
s = 4 + 2\\,(h_1 + h_2 + h_3 + h_4 + h_5), \\qquad h_1 + \\dots + h_5 = 2{,}4 \\cdot \\frac{1 - 0{,}6^5}{1 - 0{,}6} \\approx 5{,}533 \\text{ m}.
$$
Így $s \\approx 4 + 2 \\cdot 5{,}533 \\approx 15{,}07$ m.`,
      },
      {
        text: `**c)** $4 \\cdot 0{,}6^k < 0{,}1 \\Rightarrow 0{,}6^k < 0{,}025 \\Rightarrow k > \\frac{\\lg 0{,}025}{\\lg 0{,}6} \\approx 7{,}22$ (a $\\lg 0{,}6 < 0$-val való osztás megfordítja a relációt). A legkisebb egész $k = 8$.
Ellenőrzés: $h_7 \\approx 0{,}112$ m (még 10 cm fölött), $h_8 \\approx 0{,}067$ m ✓.`,
      },
    ],
    answer: `a) kb. 31 cm; b) kb. 15,07 m; c) a 8. földet érés után.`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Hányados és első tag egyenletrendszerből',
    difficulty: 2,
    basedOn: 'Paraméteres feladatok, egyenletrendszerek',
    levels: EMELT,
    problem: `Egy mértani sorozat első három tagjának összege 26, a 4., 5. és 6. tagjának összege 702. Add meg a sorozat első tagját, hányadosát és az első 6 tag összegét!`,
    steps: [
      {
        text: `Írjuk fel a feltételeket $a_1$-gyel és $q$-val:
$$
a_1 (1 + q + q^2) = 26, \\qquad a_1 q^3 (1 + q + q^2) = 702.
$$`,
      },
      { text: `Az első egyenlet bal oldala $26 \\ne 0$, ezért oszthatunk vele. A második egyenletet az elsővel osztva $a_1$ és $(1 + q + q^2)$ kiesik: $q^3 = \\frac{702}{26} = 27$, tehát $q = 3$ (páratlan kitevő, egyetlen valós megoldás).` },
      { text: `Visszahelyettesítve: $a_1 (1 + 3 + 9) = 26$, $a_1 = 2$. A sorozat: $2, 6, 18, 54, 162, 486$; ellenőrzés: $2 + 6 + 18 = 26$, $54 + 162 + 486 = 702$ ✓.` },
      { text: `$S_6 = 26 + 702 = 728$ (vagy a képlettel: $2 \\cdot \\frac{3^6 - 1}{2} = 728$).` },
    ],
    answer: `$a_1 = 2$, $q = 3$, $S_6 = 728$.`,
  },
  {
    type: 'example',
    title: 'Rendszeres megtakarítás',
    difficulty: 3,
    basedOn: 'Rendszeres befizetés, megtakarítás',
    levels: EMELT,
    problem: `Lili minden év január 1-jén $150\\,000$ Ft-ot tesz egy számlára, amely évi 4%-os kamatos kamatot fizet (a kamatot minden év végén jóváírják).
a) Mennyi pénz lesz a számlán a 10. év végén?
b) Legalább hány évig kell így takarékoskodnia, hogy az év végi egyenleg elérje a $2\\,000\\,000$ Ft-ot?`,
    steps: [
      {
        text: `Az első befizetés 10 évig kamatozik, a második 9 évig, …, a tizedik 1 évig. A 10. év végi egyenleg:
$$
150\\,000 \\cdot (1{,}04 + 1{,}04^2 + \\dots + 1{,}04^{10}).
$$`,
        figure: (
          <DepositTimeline
            years={10}
            rows={[
              { start: 1, label: '·1,04¹⁰' },
              { start: 2, label: '·1,04⁹' },
              'dots',
              { start: 10, label: '·1,04¹' },
            ]}
          />
        ),
      },
      {
        text: `**a)** A zárójelben egy mértani sorozat összege áll ($a_1 = 1{,}04$, $q = 1{,}04$, 10 tag):
$$
150\\,000 \\cdot 1{,}04 \\cdot \\frac{1{,}04^{10} - 1}{0{,}04} \\approx 1\\,872\\,953 \\text{ Ft}.
$$`,
      },
      {
        text: `**b)** $n$ év után az egyenleg $156\\,000 \\cdot \\frac{1{,}04^n - 1}{0{,}04} \\ge 2\\,000\\,000$. Rendezve:
$$
1{,}04^n - 1 \\ge \\frac{80\\,000}{156\\,000} \\approx 0{,}5128 \\;\\Rightarrow\\; 1{,}04^n \\ge 1{,}5128 \\;\\Rightarrow\\; n \\ge \\frac{\\lg 1{,}5128}{\\lg 1{,}04} \\approx 10{,}56.
$$
A legkisebb egész $n = 11$.`,
      },
      { text: `**Ellenőrzés:** 10 év után kb. $1\\,872\\,953$ Ft (még kevés), 11 év után kb. $2\\,103\\,871$ Ft ✓.` },
    ],
    answer: `a) kb. $1\\,872\\,953$ Ft; b) legalább 11 évig.`,
  },
  {
    type: 'example',
    title: 'Egyenlőtlenség a mértani sorozat tagjaira',
    difficulty: 2,
    basedOn: 'A számtani és a mértani közép kapcsolata',
    levels: EMELT,
    problem: `Az $a$, $b$, $c$ pozitív számok ebben a sorrendben mértani sorozatot alkotnak. Bizonyítsd be, hogy
a) $a + c \\ge 2b$;
b) $a^2 + c^2 \\ge 2b^2$!
Mikor áll fenn egyenlőség?`,
    steps: [
      { text: `Legyen a hányados $q$; a tagok pozitívak, ezért $a > 0$ és $q > 0$, továbbá $b = aq$, $c = aq^2$.` },
      { text: `**a)** $a + c - 2b = a + aq^2 - 2aq = a\\,(1 - q)^2 \\ge 0$, mert $a > 0$ és egy négyzet nemnegatív. Tehát $a + c \\ge 2b$. (Másképp: $b = \\sqrt{ac} \\le \\frac{a + c}{2}$, a számtani és mértani közép közötti egyenlőtlenség.)` },
      { text: `**b)** $a^2 + c^2 - 2b^2 = a^2 + a^2 q^4 - 2a^2 q^2 = a^2 (1 - q^2)^2 \\ge 0$. Tehát $a^2 + c^2 \\ge 2b^2$. (Az $a^2$, $b^2$, $c^2$ is mértani sorozat, $q^2$ hányadossal, így ez az a) rész alkalmazása rájuk.)` },
      { text: `**Egyenlőség:** a) $(1 - q)^2 = 0$, azaz $q = 1$; b) $(1 - q^2)^2 = 0$, azaz $q = 1$ (a $q = -1$ a pozitív tagok miatt kizárt). Mindkét esetben pontosan akkor, ha $a = b = c$. $\\blacksquare$` },
    ],
    answer: `Mindkét egyenlőtlenség igaz; egyenlőség csak $q = 1$, azaz $a = b = c$ esetén.`,
  },
  {
    type: 'example',
    title: 'Három tag összege és négyzetösszege',
    difficulty: 3,
    basedOn: 'Paraméteres feladatok, egyenletrendszerek',
    levels: EMELT,
    problem: `Egy mértani sorozat első három tagjának összege 21, a három tag négyzetének összege 189. Melyik ez a három szám?`,
    steps: [
      {
        text: `A feltételek:
$$
a_1 (1 + q + q^2) = 21, \\qquad a_1^2 (1 + q^2 + q^4) = 189.
$$`,
      },
      { text: `**Kulcsazonosság:** $1 + q^2 + q^4 = (1 + q^2)^2 - q^2 = (1 + q + q^2)(1 - q + q^2)$. A második egyenletet az elsővel osztva ($21 \\ne 0$): $a_1 (1 - q + q^2) = 9$.` },
      { text: `Az $a_1(1 + q + q^2) = 21$ és $a_1(1 - q + q^2) = 9$ egyenleteket kivonva: $2a_1 q = 12$, tehát $a_1 q = 6$ – ez a **középső tag**. Összeadva: $2a_1(1 + q^2) = 30$, azaz $a_1 + a_1 q^2 = 15$.` },
      { text: `Mivel $a_1 q^2 = \\frac{(a_1 q)^2}{a_1} = \\frac{36}{a_1}$, kapjuk: $a_1 + \\frac{36}{a_1} = 15$, azaz $a_1^2 - 15a_1 + 36 = 0$, ebből $a_1 = 3$ vagy $a_1 = 12$. A hozzájuk tartozó hányados $q = \\frac{6}{a_1}$: $q = 2$, illetve $q = \\frac{1}{2}$.` },
      { text: `**Ellenőrzés:** $3 + 6 + 12 = 21$, $9 + 36 + 144 = 189$ ✓; a másik megoldás ugyanez a három szám fordított sorrendben: $12, 6, 3$.` },
    ],
    answer: `A számok $3, 6, 12$ ($q = 2$) vagy $12, 6, 3$ ($q = \\frac{1}{2}$).`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Csak a pozitív hányados',
    wrong: `„$a_2 = 5$ és $a_4 = 45$, ezért $q^2 = 9$, $q = 3$, és $a_1 = \\frac{5}{3}$.”`,
    why: `A $q^2 = 9$ egyenletnek **két** megoldása van: $q = 3$ és $q = -3$. Páros kitevőnél a negatív hányados is ugyanazokat a páros sorszámú tagokat adja, ezért nem hagyható el – hacsak a feladat ki nem zárja (pl. „pozitív tagú sorozat”).`,
    right: `$q = 3$, $a_1 = \\frac{5}{3}$ (a sorozat $\\frac{5}{3}, 5, 15, 45, \\dots$), **vagy** $q = -3$, $a_1 = -\\frac{5}{3}$ (a sorozat $-\\frac{5}{3}, 5, -15, 45, \\dots$). Mindkét esetet végig kell számolni.`,
  },
  {
    type: 'mistake',
    title: 'qⁿ a qⁿ⁻¹ helyett',
    wrong: `„$a_1 = 2$ és $q = 3$, ezért $a_6 = 2 \\cdot 3^6 = 1458$.”`,
    why: `Az első tagtól a hatodikig csak **5 szorzás-lépés** vezet (kerítésoszlop). A $3^6$-nal valójában $a_7$-et számoltad ki. Vigyázz: az **összegképletben** viszont $q^n$ szerepel – a két képlet kitevőjét nem szabad összekeverni.`,
    right: `$a_6 = a_1 \\cdot q^5 = 2 \\cdot 243 = 486$. Próba: $n = 1$-re a tag képletének $a_1$-et kell adnia ($q^0 = 1$).`,
  },
  {
    type: 'mistake',
    title: 'Összeadott százalékok',
    levels: KOZEP,
    wrong: `„$1\\,500\\,000$ Ft-ot évi 4%-os kamatos kamatra teszünk 5 évre. Ez $5 \\cdot 4\\% = 20\\%$ növekedés, tehát a végösszeg $1\\,500\\,000 \\cdot 1{,}2 = 1\\,800\\,000$ Ft.”`,
    why: `Ez **egyszerű kamat** lenne: mintha minden évben csak az eredeti összeg kamatozna. Kamatos kamatnál a kamat is kamatozik, minden évben a **pillanatnyi** összeget szorozzuk $1{,}04$-dal. Az évenkénti szorzók **összeszorzódnak**, nem összeadódnak.`,
    right: `$1\\,500\\,000 \\cdot 1{,}04^5 \\approx 1\\,824\\,979$ Ft; a növekedés kb. $21{,}67\\%$.`,
  },
  {
    type: 'mistake',
    title: 'Lefelé kerekített n',
    wrong: `„Hány év alatt nő a betét a másfélszeresére évi 4%-kal? $\\;1{,}04^n \\ge 1{,}5 \\Rightarrow n \\ge 10{,}34$, tehát 10 év alatt.”`,
    why: `Az $n \\ge 10{,}34$ feltételt a 10 **nem** teljesíti: $1{,}04^{10} \\approx 1{,}480 < 1{,}5$. A kérdésre a feltételt teljesítő **legkisebb egész** a válasz, ami itt felfelé kerekítéssel jön. (A kerekítés iránya mindig a feltételből következik, nem a „szokásos” kerekítési szabályból.)`,
    right: `$n = 11$ év: $1{,}04^{11} \\approx 1{,}539 \\ge 1{,}5$ ✓. Ellenőrizd mindig a két szomszédos egészet!`,
  },
  {
    type: 'mistake',
    title: 'Az elveszített q = 1 eset',
    levels: EMELT,
    wrong: `„Egy mértani sorozatban $a_1 = 5$, $S_3 = 15$. Az összegképletből $5 \\cdot \\frac{q^3 - 1}{q - 1} = 15$, azaz $q^2 + q + 1 = 3$, így $q = 1$ vagy $q = -2$. A $q = 1$ nem lehet, mert akkor a képlet nevezője 0, tehát $q = -2$.”`,
    why: `A $q = 1$ eset nem **hamis**, csak az összegképlet nem **vonatkozik** rá. Ilyenkor $S_n = n \\cdot a_1$-gyel kell külön megvizsgálni: $S_3 = 3 \\cdot 5 = 15$ ✓, tehát az $5, 5, 5$ sorozat is megoldás.`,
    right: `Két sorozat felel meg: $q = 1$ ($5, 5, 5$) és $q = -2$ ($5, -10, 20$, összege $15$ ✓). A biztos út: $a_1 + a_1 q + a_1 q^2 = 15$ képlet nélkül, ez $q^2 + q - 2 = 0$-ra vezet.`,
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Pozitív tagú sorozat összege (I. rész)',
    points: 3,
    levels: KOZEP,
    problem: `Egy pozitív tagú mértani sorozat második tagja 6, negyedik tagja 54. Számítsd ki a sorozat első hat tagjának összegét! Számításodat részletezd!`,
    steps: [
      { text: `$q^2 = \\frac{a_4}{a_2} = \\frac{54}{6} = 9$, így $q = 3$ vagy $q = -3$. A $q = -3$ esetén $a_3 = -18$ negatív lenne, a sorozat viszont pozitív tagú, ezért $q = 3$.` },
      { text: `$a_1 = \\frac{a_2}{q} = \\frac{6}{3} = 2$.` },
      { text: `$S_6 = 2 \\cdot \\frac{3^6 - 1}{3 - 1} = 2 \\cdot \\frac{728}{2} = 728$.` },
    ],
    answer: `$S_6 = 728$.`,
    scoring: [
      `1 pont: $q = 3$. *Ez a pont csak akkor jár, ha a vizsgázó a $q = -3$ lehetőséget a pozitív tagokra hivatkozva kizárja (vagy eleve indokolja, hogy $q > 0$).*`,
      `1 pont: $a_1 = 2$.`,
      `1 pont: $S_6 = 728$. *Ez a pont az előző pontokban elkövetett hiba esetén is jár, ha a vizsgázó a hibás $a_1$-gyel és $q$-val helyesen alkalmazza az összegképletet.*`,
      `Ha a vizsgázó a hat tagot kiszámolja és összeadja ($2 + 6 + 18 + 54 + 162 + 486 = 728$), a teljes pontszám jár.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Két fizetési ajánlat (II. rész)',
    points: 12,
    levels: KOZEP,
    problem: `Bence 18 hónapos munkaszerződést kap, és két fizetési ajánlat közül választhat.
„A” ajánlat: az első havi fizetés $250\\,000$ Ft, és ez minden hónapban $8000$ Ft-tal nő az előző havihoz képest.
„B” ajánlat: az első havi fizetés $240\\,000$ Ft, és ez minden hónapban 3%-kal nő az előző havihoz képest.
a) Mennyi a 18. havi fizetés az egyes ajánlatoknál? (3 pont)
b) Melyik ajánlat esetén keres többet összesen a 18 hónap alatt, és mennyivel? (5 pont)
c) Hányadik hónaptól magasabb a „B” ajánlat havi fizetése az „A” ajánlaténál? (4 pont)
(A pénzösszegeket forintra kerekítve add meg!)`,
    steps: [
      { text: `Az „A” ajánlat havi fizetései **számtani** sorozatot alkotnak ($a_1 = 250\\,000$, $d = 8000$), a „B” ajánlatéi **mértanit** ($b_1 = 240\\,000$, $q = 1{,}03$).` },
      { text: `**a)** $a_{18} = 250\\,000 + 17 \\cdot 8000 = 386\\,000$ Ft; $\\;b_{18} = 240\\,000 \\cdot 1{,}03^{17} \\approx 396\\,683$ Ft.` },
      {
        text: `**b)** Összesen:
$$
S_A = \\frac{250\\,000 + 386\\,000}{2} \\cdot 18 = 5\\,724\\,000 \\text{ Ft}, \\qquad S_B = 240\\,000 \\cdot \\frac{1{,}03^{18} - 1}{0{,}03} \\approx 5\\,619\\,464 \\text{ Ft}.
$$
Az „A” ajánlattal keres többet, kb. $104\\,536$ Ft-tal – annak ellenére, hogy a 18. hónapban a „B” fizet többet.`,
      },
      {
        text: `**c)** A $250\\,000 + (n - 1) \\cdot 8000 < 240\\,000 \\cdot 1{,}03^{\\,n-1}$ egyenlőtlenséget nem tudjuk algebrailag megoldani (az ismeretlen egyszer a kitevőben, egyszer azon kívül van), ezért **táblázatot** készítünk a hónapok környékére:

| hónap | „A” (Ft) | „B” (Ft) |
|---|---|---|
| 13. | $346\\,000$ | $\\approx 342\\,183$ |
| 14. | $354\\,000$ | $\\approx 352\\,448$ |
| 15. | $362\\,000$ | $\\approx 363\\,022$ |
| 16. | $370\\,000$ | $\\approx 373\\,912$ |

A 14. hónapban még az „A”, a 15. hónaptól a „B” fizet többet (és onnantól a különbség egyre nő, mert a „B” havi növekménye – a fizetés 3%-a – már nagyobb, mint $8000$ Ft).`,
      },
    ],
    answer: `a) „A”: $386\\,000$ Ft, „B”: kb. $396\\,683$ Ft; b) az „A” ajánlattal, kb. $104\\,536$ Ft-tal többet ($5\\,724\\,000$ Ft, illetve kb. $5\\,619\\,464$ Ft); c) a 15. hónaptól.`,
    scoring: [
      `a) 3 pont: 1 pont $a_{18} = 386\\,000$ Ft; 1 pont a „B” sorozat felismeréséért ($q = 1{,}03$) és a helyes képletért; 1 pont $b_{18} \\approx 396\\,683$ Ft. *Ha a vizsgázó $1{,}03^{18}$-nal számol ($\\approx 408\\,584$ Ft), az utolsó pont nem jár.*`,
      `b) 5 pont: 2 pont $S_A = 5\\,724\\,000$ Ft (1 pont a képletért, 1 pont az értékért); 2 pont $S_B \\approx 5\\,619\\,464$ Ft (1 pont a képletért, 1 pont az értékért); 1 pont a válaszért (az „A”, kb. $104\\,536$ Ft-tal). *Ha a vizsgázó a 18 havi fizetést egyenként helyesen összeadja, a megfelelő pontok járnak.*`,
      `c) 4 pont: 1 pont a feltétel (egyenlőtlenség) felírásáért vagy a módszer (táblázat) megválasztásáért; 1 pont a 14. hónap értékeiért (még „A” a nagyobb); 1 pont a 15. hónap értékeiért (már „B” a nagyobb); 1 pont a válaszért. *Ha a vizsgázó grafikus vagy próbálgatásos módszerrel, indoklással jut a helyes válaszhoz, a teljes pontszám jár.*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Megtakarítási terv',
    points: 15,
    levels: EMELT,
    problem: `Máté minden év január 1-jén $250\\,000$ Ft-ot tesz be egy bankszámlára, amely évi 4%-os kamatos kamatot fizet; a kamatot minden év december 31-én írják jóvá.
a) Mennyi pénz lesz a számlán a 8. év végén (a kamat jóváírása után)? (5 pont)
b) Legalább hány évig kell Máténak így takarékoskodnia, hogy az év végi egyenleg elérje a $4\\,000\\,000$ Ft-ot? (5 pont)
c) Máté nővére az 1. év január 1-jén egyszerre tesz be $2\\,000\\,000$ Ft-ot (ennyit fizet be Máté is összesen 8 év alatt), és többet nem fizet be. Évi hány százalékos kamatos kamat mellett lenne a nővér egyenlege a 8. év végén ugyanannyi, mint Mátéé? (5 pont)`,
    steps: [
      {
        text: `**a)** Az első befizetés 8 évig, a második 7 évig, …, a nyolcadik 1 évig kamatozik:
$$
250\\,000\\,(1{,}04 + 1{,}04^2 + \\dots + 1{,}04^8) = 250\\,000 \\cdot 1{,}04 \\cdot \\frac{1{,}04^8 - 1}{0{,}04} \\approx 2\\,395\\,699 \\text{ Ft}.
$$`,
      },
      {
        text: `**b)** $n$ év után az egyenleg $260\\,000 \\cdot \\frac{1{,}04^n - 1}{0{,}04}$. A feltétel:
$$
260\\,000 \\cdot \\frac{1{,}04^n - 1}{0{,}04} \\ge 4\\,000\\,000 \\;\\Rightarrow\\; 1{,}04^n \\ge 1 + \\frac{160\\,000}{260\\,000} \\approx 1{,}6154 \\;\\Rightarrow\\; n \\ge \\frac{\\lg 1{,}6154}{\\lg 1{,}04} \\approx 12{,}23.
$$
A legkisebb egész $n = 13$. Ellenőrzés: 12 év után kb. $3\\,906\\,709$ Ft, 13 év után kb. $4\\,322\\,978$ Ft ✓.`,
      },
      {
        text: `**c)** Legyen a keresett kamattényező $x = 1 + \\frac{p}{100}$. A nővér egyenlege 8 év múlva $2\\,000\\,000 \\cdot x^8$, ennek kell egyenlőnek lennie Máté egyenlegével:
$$
x^8 = \\frac{2\\,395\\,699}{2\\,000\\,000} \\approx 1{,}1978 \\;\\Rightarrow\\; x = \\sqrt[8]{1{,}1978} \\approx 1{,}0228.
$$
Tehát kb. évi $2{,}28\\%$-os kamat kellene. (Érthető, hogy kevesebb 4%-nál: a nővér pénze végig, Mátéé átlagosan csak kb. 4,5 évig kamatozik.)`,
      },
    ],
    answer: `a) kb. $2\\,395\\,699$ Ft; b) legalább 13 évig; c) kb. évi $2{,}28\\%$.`,
    scoring: [
      `a) 5 pont: 1 pont annak felismeréséért, hogy a befizetések különböző ideig kamatoznak; 1 pont a mértani sorozat ($a_1 = 1{,}04$ vagy $260\\,000$, $q = 1{,}04$, 8 tag) felírásáért; 2 pont az összegképlet helyes alkalmazásáért; 1 pont a végeredményért. *Ha a vizsgázó év végi befizetéssel számol ($\\approx 2\\,303\\,557$ Ft), legfeljebb 3 pontot kaphat.*`,
      `b) 5 pont: 1 pont az egyenlőtlenség felírásáért; 1 pont az $1{,}04^n \\ge 1{,}6154$ alakért; 1 pont a logaritmus helyes alkalmazásáért ($n \\ge 12{,}23$); 1 pont a helyes egész értékért ($n = 13$), 1 pont az ellenőrzésért vagy a kerekítés indoklásáért. *Indokolt próbálgatással ($n = 12$ és $n = 13$ kiszámításával) is jár a teljes pontszám.*`,
      `c) 5 pont: 1 pont a $2\\,000\\,000 \\cdot x^8$ kifejezésért; 1 pont az egyenlet felírásáért; 2 pont $x \\approx 1{,}0228$ kiszámításáért; 1 pont a válaszért ($\\approx 2{,}28\\%$). *Az a) részben kapott hibás értékkel való helyes továbbszámolásért a pontok járnak.*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Bizonyítás, gyökök, küszöbérték',
    points: 16,
    levels: EMELT,
    problem: `a) Mondd ki és bizonyítsd be a mértani sorozat első $n$ tagjának összegére vonatkozó tételt ($q \\ne 1$)! (5 pont)
b) Az $x^2 - 15x + c = 0$ egyenletnek két valós gyöke van, $x_1 < x_2$. Határozd meg a $c$ értékét, ha $x_1$, $x_2$ és $48$ ebben a sorrendben mértani sorozatot alkot! (6 pont)
c) Tekintsük azt a mértani sorozatot, amelynek első két tagja a b) feladatban kapott $x_1$ és $x_2$. Legalább hány tagját kell összeadni, hogy az összeg nagyobb legyen egymilliónál? (5 pont)`,
    steps: [
      {
        text: `**a)** **Tétel:** ha egy mértani sorozat első tagja $a_1$, hányadosa $q \\ne 1$, akkor $S_n = a_1 \\cdot \\frac{q^n - 1}{q - 1}$.
**Bizonyítás:** $S_n = a_1 + a_1 q + \\dots + a_1 q^{n-1}$, és $q S_n = a_1 q + a_1 q^2 + \\dots + a_1 q^n$. A második egyenlőségből kivonva az elsőt a közös tagok kiesnek: $q S_n - S_n = a_1 q^n - a_1$, azaz $(q - 1) S_n = a_1(q^n - 1)$. Mivel $q \\ne 1$, oszthatunk $(q - 1)$-gyel. $\\blacksquare$`,
      },
      { text: `**b)** A Viète-formula szerint $x_1 + x_2 = 15$. A mértani sorozat feltétele: $x_2^2 = 48 x_1$ (és egyik tag sem $0$). Az elsőből $x_1 = 15 - x_2$, behelyettesítve $x_2^2 = 720 - 48x_2$, azaz $x_2^2 + 48x_2 - 720 = 0$.` },
      { text: `Ennek gyökei $x_2 = \\frac{-48 \\pm \\sqrt{2304 + 2880}}{2} = \\frac{-48 \\pm 72}{2}$, tehát $x_2 = 12$ vagy $x_2 = -60$. Ha $x_2 = -60$, akkor $x_1 = 75 > x_2$, ez ellentmond az $x_1 < x_2$ feltételnek, elvetjük. Így $x_2 = 12$, $x_1 = 3$, és $c = x_1 x_2 = 36$.` },
      { text: `Ellenőrzés: $x^2 - 15x + 36 = (x - 3)(x - 12)$, a gyökök $3$ és $12$; a $3, 12, 48$ valóban mértani sorozat ($q = 4$) ✓.` },
      {
        text: `**c)** A sorozat $a_1 = 3$, $q = 4$, így $S_n = 3 \\cdot \\frac{4^n - 1}{3} = 4^n - 1$. A feltétel:
$$
4^n - 1 > 1\\,000\\,000 \\;\\Rightarrow\\; 4^n > 1\\,000\\,001 \\;\\Rightarrow\\; n > \\frac{\\lg 1\\,000\\,001}{\\lg 4} \\approx 9{,}97.
$$
Legalább 10 tagot kell összeadni: $S_9 = 262\\,143$, $S_{10} = 1\\,048\\,575$ ✓.`,
      },
    ],
    answer: `a) $S_n = a_1 \\cdot \\frac{q^n - 1}{q - 1}$, bizonyítás $qS_n - S_n$ kiszámításával; b) $c = 36$; c) legalább 10 tagot.`,
    scoring: [
      `a) 5 pont: 1 pont a tétel pontos kimondásáért (a $q \\ne 1$ feltétellel); 1 pont $S_n$ felírásáért a tagokkal; 1 pont $qS_n$ felírásáért; 1 pont a kivonásért és $(q - 1)S_n = a_1(q^n - 1)$-ért; 1 pont az osztás indoklásáért ($q \\ne 1$). *Ha a vizsgázó a feltételt nem említi, legfeljebb 4 pontot kaphat.*`,
      `b) 6 pont: 1 pont $x_1 + x_2 = 15$; 1 pont az $x_2^2 = 48x_1$ feltételért; 1 pont a másodfokú egyenletért; 1 pont a két gyökért; 1 pont az $x_2 = -60$ elvetéséért (indoklással); 1 pont $c = 36$-ért és az ellenőrzésért. *Ha a vizsgázó a $-60$-at indoklás nélkül hagyja el, ez a pont nem jár.*`,
      `c) 5 pont: 1 pont $a_1 = 3$, $q = 4$; 1 pont $S_n = 4^n - 1$; 1 pont az egyenlőtlenség felírásáért; 1 pont a logaritmusos megoldásért ($n > 9{,}97$); 1 pont a válaszért ($n = 10$) ellenőrzéssel vagy a kerekítés indoklásával.`,
    ],
  },
];
