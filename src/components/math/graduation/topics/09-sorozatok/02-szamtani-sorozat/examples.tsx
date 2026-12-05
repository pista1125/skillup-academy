import type { GradLessonBlock, GradLevel } from '../../../types';
import { FencePost, JumpLine, SeatRows, SumPlot } from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 9.2 Számtani sorozat – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const szamtaniExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Egy távoli tag',
    difficulty: 1,
    basedOn: 'Az n-edik tag képlete',
    levels: KOZEP,
    problem: `Egy számtani sorozat első három tagja: $7$, $11$, $15$.
a) Mennyi a differencia?
b) Mennyi a sorozat 25. tagja?`,
    steps: [
      { text: `**a)** A differencia egy tag és az előtte álló tag különbsége: $d = 11 - 7 = 4$. (Ellenőrzés: $15 - 11 = 4$ is.)` },
      {
        text: `**b)** Az első tagtól a 25. tagig $25 - 1 = 24$ lépés vezet, mindegyik $+4$:
$$
a_{25} = a_1 + 24d = 7 + 24 \\cdot 4 = 103.
$$`,
        figure: <FencePost labels={['a₁', 'a₂', 'a₃', '…', 'a₂₅']} braceLabel="24 lépés: 24d" />,
      },
    ],
    answer: `a) $d = 4$; b) $a_{25} = 103$.`,
  },
  {
    type: 'example',
    title: 'Két tagból az egész sorozat',
    difficulty: 1,
    basedOn: 'Az n-edik tag képlete',
    problem: `Egy számtani sorozat 4. tagja 17, a 11. tagja 45. Add meg a differenciát, az első tagot és a 30. tagot!`,
    steps: [
      {
        text: `A 4. tagtól a 11. tagig $11 - 4 = 7$ lépés vezet, ezalatt a tagok értéke $45 - 17 = 28$-cal nő:
$$
d = \\frac{a_{11} - a_4}{11 - 4} = \\frac{28}{7} = 4.
$$`,
        figure: (
          <JumpLine
            from={0}
            to={50}
            tick={5}
            terms={[
              { value: 17, label: 'a₄ = 17' },
              { value: 45, label: 'a₁₁ = 45' },
              { value: 5, label: 'a₁ = ?', tone: 'unknown' },
            ]}
            jumps={[
              { from: 17, to: 45, label: '7 lépés: 7d = 28' },
              { from: 17, to: 5, label: '3 lépés vissza' },
            ]}
          />
        ),
      },
      { text: `Az első tag a 4. tagtól 3 lépéssel visszafelé van: $a_1 = a_4 - 3d = 17 - 12 = 5$.` },
      { text: `$a_{30} = a_1 + 29d = 5 + 29 \\cdot 4 = 121$. (Az $a_4$-ből is mehetünk: $17 + 26 \\cdot 4 = 121$.)` },
    ],
    answer: `$d = 4$, $a_1 = 5$, $a_{30} = 121$.`,
  },
  {
    type: 'example',
    title: 'Összeg két képlettel',
    difficulty: 1,
    basedOn: 'Az első n tag összege',
    levels: KOZEP,
    problem: `Egy számtani sorozat első tagja 3, differenciája 5. Mennyi az első 20 tag összege?`,
    steps: [
      {
        text: `**1. út (az utolsó taggal):** $a_{20} = 3 + 19 \\cdot 5 = 98$, és
$$
S_{20} = \\frac{a_1 + a_{20}}{2}\\cdot 20 = \\frac{3 + 98}{2}\\cdot 20 = 101 \\cdot 10 = 1010.
$$`,
      },
      {
        text: `**2. út (egy lépésben):**
$$
S_{20} = \\frac{2a_1 + 19d}{2}\\cdot 20 = \\frac{6 + 95}{2}\\cdot 20 = 1010.
$$
A két út ugyanazt adja; a második akkor jobb, ha az utolsó tagra egyébként nincs szükség.`,
      },
    ],
    answer: `$S_{20} = 1010$.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Mikor alkotnak számtani sorozatot?',
    difficulty: 2,
    basedOn: 'A számtani közép tulajdonság',
    problem: `Melyik valós $x$ esetén alkot számtani sorozatot (ebben a sorrendben) az $x - 1$, $2x + 1$, $4x - 3$ szám? Add meg a három számot és a differenciát!`,
    steps: [
      { text: `Három szám akkor és csak akkor alkot számtani sorozatot, ha a középső a két szélső számtani közepe, vagyis **kétszerese** a két szélső összege: $2(2x + 1) = (x - 1) + (4x - 3)$.` },
      { text: `Rendezve: $4x + 2 = 5x - 4$, ebből $x = 6$.` },
      { text: `Visszahelyettesítve: $x - 1 = 5$, $2x + 1 = 13$, $4x - 3 = 21$. A különbségek: $13 - 5 = 8$ és $21 - 13 = 8$ ✓, tehát $d = 8$.` },
    ],
    answer: `$x = 6$; a számok $5$, $13$, $21$, a differencia $8$.`,
  },
  {
    type: 'example',
    title: 'Székek a nézőtéren',
    difficulty: 2,
    basedOn: 'Az első n tag összege',
    levels: KOZEP,
    problem: `Egy szabadtéri színpad nézőterén 24 sor van. Az első sorban 18 szék áll, és minden további sorban 2-vel több, mint az előtte lévőben.
a) Hány szék van az utolsó sorban?
b) Hány szék van összesen a nézőtéren?
c) Hányadik sorban van 50 szék?`,
    figure: <SeatRows rows={['1. sor: 18 szék', '2. sor: 20 szék', '3. sor: 22 szék', '…', '24. sor: ? szék']} />,
    steps: [
      { text: `A soronkénti székszám számtani sorozat: $a_1 = 18$, $d = 2$, a sorok száma $n = 24$.` },
      { text: `**a)** Ez egy **tag**: $a_{24} = 18 + 23 \\cdot 2 = 64$.` },
      { text: `**b)** Ez az **összeg**: $S_{24} = \\frac{18 + 64}{2}\\cdot 24 = 41 \\cdot 24 = 984$.` },
      { text: `**c)** Itt $n$ az ismeretlen, és egy tag adott: $18 + (n - 1)\\cdot 2 = 50$, $\\;n - 1 = 16$, $\\;n = 17$. A 17. sorban van 50 szék.` },
    ],
    answer: `a) 64 szék; b) 984 szék; c) a 17. sorban.`,
  },
  {
    type: 'example',
    title: 'Hány tagot adtunk össze?',
    difficulty: 2,
    basedOn: 'Ha az n az ismeretlen',
    problem: `Egy számtani sorozat első tagja 4, differenciája 3. Az első hány tag összege 246?`,
    steps: [
      {
        text: `A második összegképletbe írjuk be, amit tudunk (itt $a_n$ nem ismert, ezért ez a jó alak):
$$
\\frac{2 \\cdot 4 + (n - 1)\\cdot 3}{2}\\cdot n = 246 \\;\\Rightarrow\\; (3n + 5)\\,n = 492.
$$`,
      },
      {
        text: `Rendezve $3n^2 + 5n - 492 = 0$. A diszkrimináns $25 + 4 \\cdot 3 \\cdot 492 = 5929 = 77^2$, így
$$
n = \\frac{-5 \\pm 77}{6}, \\qquad n_1 = 12, \\quad n_2 = -\\frac{82}{6} = -\\frac{41}{3}.
$$`,
      },
      { text: `A második gyök negatív (és nem is egész), sorszám nem lehet, **elvetjük**. Ellenőrzés: $a_{12} = 4 + 11 \\cdot 3 = 37$, $S_{12} = \\frac{4 + 37}{2}\\cdot 12 = 246$ ✓.` },
    ],
    answer: `Az első 12 tag összege 246.`,
  },

  // ── Nehezebb feladatok ─────────────────────────────────────
  { type: 'section', title: 'Nehezebb feladatok' },
  {
    type: 'example',
    title: 'Edzésterv: egy nap vagy összesen?',
    difficulty: 3,
    basedOn: 'Ha az n az ismeretlen',
    problem: `Réka futni kezd: az első napon 3 km-t fut, és minden nap 0,5 km-rel többet, mint az előző napon.
a) Hányadik napon fut először (legalább) 10 km-t?
b) Hány nap alatt fut összesen legalább 100 km-t?`,
    steps: [
      { text: `A napi táv számtani sorozat: $a_1 = 3$, $d = 0{,}5$. Az **a)** kérdés **egy napra** (egy tagra), a **b)** az **összesen** megtett útra (összegre) kérdez.` },
      { text: `**a)** $a_n = 3 + (n - 1)\\cdot 0{,}5 \\ge 10 \\;\\Rightarrow\\; (n - 1)\\cdot 0{,}5 \\ge 7 \\;\\Rightarrow\\; n - 1 \\ge 14 \\;\\Rightarrow\\; n \\ge 15$. A 15. napon fut először 10 km-t ($a_{15} = 10$).` },
      {
        text: `**b)** $S_n = \\frac{2 \\cdot 3 + (n - 1)\\cdot 0{,}5}{2}\\cdot n = \\frac{(n + 11)\\,n}{4} \\ge 100$, azaz $n^2 + 11n - 400 \\ge 0$.
A $n^2 + 11n - 400 = 0$ egyenlet pozitív gyöke $n = \\frac{-11 + \\sqrt{1721}}{2} \\approx 15{,}24$. A bal oldal ennél nagyobb $n$-re pozitív, tehát a legkisebb jó egész $n = 16$.`,
      },
      { text: `**Ellenőrzés a két szomszédos egészre:** $S_{15} = \\frac{26 \\cdot 15}{4} = 97{,}5$ km (még kevés), $S_{16} = \\frac{27 \\cdot 16}{4} = 108$ km (már elég). A 15 nap tehát nem elég, bár a 15. napi táv már 10 km: a két kérdés valóban mást kérdez.` },
    ],
    answer: `a) A 15. napon; b) 16 nap alatt (15 nap alatt csak 97,5 km jön össze).`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Az összegből a tag',
    difficulty: 2,
    basedOn: 'Az összeg mint n másodfokú függvénye',
    levels: EMELT,
    problem: `Egy sorozat első $n$ tagjának összege minden pozitív egész $n$-re $S_n = 2n^2 + 3n$. Bizonyítsd be, hogy a sorozat számtani, és add meg az első tagját és a differenciáját!`,
    steps: [
      { text: `Az első tag: $a_1 = S_1 = 2 + 3 = 5$.` },
      {
        text: `$n \\ge 2$ esetén $a_n = S_n - S_{n-1}$:
$$
a_n = 2n^2 + 3n - \\big(2(n-1)^2 + 3(n-1)\\big) = 2(2n - 1) + 3 = 4n + 1.
$$`,
      },
      { text: `Az $a_n = 4n + 1$ képlet $n = 1$-re is $5$-öt ad, ami egyezik $S_1$-gyel, tehát **minden** $n$-re $a_n = 4n + 1$.` },
      { text: `$a_{n+1} - a_n = 4(n + 1) + 1 - (4n + 1) = 4$, ez $n$-től független állandó, tehát a sorozat **számtani**, $d = 4$. (Az elmélet szerint is: $S_n = An^2 + Bn$ alakú, $d = 2A = 4$.)` },
    ],
    answer: `$a_n = 4n + 1$, számtani sorozat, $a_1 = 5$, $d = 4$.`,
  },
  {
    type: 'example',
    title: 'A legnagyobb összeg',
    difficulty: 3,
    basedOn: 'Az összeg mint n másodfokú függvénye',
    levels: EMELT,
    problem: `Egy számtani sorozat első tagja 47, differenciája $-3$. Hány tagot kell összeadni, hogy az összeg a lehető legnagyobb legyen? Mennyi ez a legnagyobb összeg?`,
    steps: [
      { text: `**1. módszer (a tagok előjele).** Az összeg addig nő, amíg pozitív tagot adunk hozzá. $a_n = 47 - 3(n - 1) = 50 - 3n > 0 \\Leftrightarrow n < 16{,}\\overline{6}$. Tehát $a_{16} = 2$ az utolsó pozitív tag, $a_{17} = -1$ már negatív.` },
      { text: `A legnagyobb összeg: $S_{16} = \\frac{47 + 2}{2}\\cdot 16 = 49 \\cdot 8 = 392$.` },
      {
        text: `**2. módszer (parabola).** $S_n = \\frac{-3}{2}n^2 + \\left(47 + \\frac{3}{2}\\right)n = -1{,}5n^2 + 48{,}5n$. A csúcs: $n = \\frac{48{,}5}{3} \\approx 16{,}17$. Ez **nem egész**, ezért a két szomszédos egészet hasonlítjuk össze: $S_{16} = 392$, $S_{17} = 391$. A maximum $S_{16}$.`,
        figure: <SumPlot a1={47} d={-3} count={22} yMin={0} yMax={440} yTick={80} best={16} />,
      },
    ],
    answer: `Az első 16 tagot kell összeadni; a legnagyobb összeg 392.`,
  },
  {
    type: 'example',
    title: 'A 7-tel osztható háromjegyű számok összege',
    difficulty: 2,
    basedOn: 'Adott tulajdonságú számok összege',
    levels: EMELT,
    problem: `Mennyi a 7-tel osztható háromjegyű számok összege?`,
    steps: [
      { text: `A 7-tel osztható számok számtani sorozatot alkotnak, $d = 7$. A legkisebb háromjegyű ilyen szám $105 = 15 \\cdot 7$ (a 98 még kétjegyű), a legnagyobb $994 = 142 \\cdot 7$ (az 1001 már négyjegyű).` },
      { text: `A darabszám: $n = \\frac{994 - 105}{7} + 1 = 127 + 1 = 128$. (Másképp: a 15-től a 142-ig terjedő szorzók száma $142 - 15 + 1 = 128$.)` },
      { text: `Az összeg: $S = \\frac{105 + 994}{2}\\cdot 128 = 1099 \\cdot 64 = 70\\,336$.` },
    ],
    answer: `$70\\,336$.`,
  },
  {
    type: 'example',
    title: 'Paraméter a tagokban',
    difficulty: 3,
    basedOn: 'Paraméteres feladatok',
    levels: EMELT,
    problem: `Melyik valós $p$ esetén alkot számtani sorozatot (ebben a sorrendben) a $p^2$, $5p + 2$, $3p + 10$ szám? Melyik esetben csökkenő a sorozat?`,
    steps: [
      { text: `A számtani közép feltétele: $2(5p + 2) = p^2 + (3p + 10)$, azaz $10p + 4 = p^2 + 3p + 10$.` },
      { text: `Rendezve: $p^2 - 7p + 6 = 0$, $(p - 1)(p - 6) = 0$, tehát $p = 1$ vagy $p = 6$.` },
      { text: `**Ellenőrzés:** $p = 1$: $1$, $7$, $13$ ($d = 6$, növő). $p = 6$: $36$, $32$, $28$ ($d = -4$, **csökkenő**). Mindkét érték megfelel a feltételnek.` },
    ],
    answer: `$p = 1$ (a számok 1, 7, 13) vagy $p = 6$ (a számok 36, 32, 28); csökkenő a $p = 6$ esetben.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'n · d az (n − 1) · d helyett',
    wrong: `„$a_1 = 6$ és $d = 5$, ezért $a_{20} = 6 + 20 \\cdot 5 = 106$.”`,
    why: `Az első tagtól a huszadikig csak **19 lépés** vezet (kerítésoszlop: 20 oszlop között 19 rés). A $20d$-vel valójában $a_{21}$-et számoltad ki. Fordított hiba is előfordul: $a_k$-ból indulva $(n - k - 1)d$-t írni $(n - k)d$ helyett.`,
    right: `$a_{20} = a_1 + 19d = 6 + 95 = 101$. Próba: $n = 1$-re a képletnek $a_1$-et kell adnia.`,
  },
  {
    type: 'mistake',
    title: 'Rossz tagszám az összegben',
    wrong: `„$a_1 = 3$, $d = 2$. Az $a_5 + a_6 + \\dots + a_{20}$ összegben $20 - 5 = 15$ tag van: $a_5 = 11$, $a_{20} = 41$, az összeg $\\frac{11 + 41}{2}\\cdot 15 = 390$.”`,
    why: `A $20 - 5 = 15$ a **lépések** száma; a tagok száma ennél eggyel több (az 5. és a 20. tag is benne van).`,
    right: `A tagok száma $20 - 5 + 1 = 16$, az összeg $\\frac{11 + 41}{2}\\cdot 16 = 416$. Ellenőrzés: $S_{20} - S_4 = 440 - 24 = 416$ ✓.`,
  },
  {
    type: 'mistake',
    title: 'Utolsó tag az összeg helyett',
    levels: KOZEP,
    wrong: `„Egy könyvtár az első hónapban 40 könyvet vásárol, utána minden hónapban 5-tel többet. Hány könyvet vásárol az első évben? $\\;a_{12} = 40 + 11 \\cdot 5 = 95$.”`,
    why: `A 95 csak a **12. hónapban** vásárolt könyvek száma. Az „első évben” az **összes** hónap vásárlását kérdezi, ez az első 12 tag összege.`,
    right: `$S_{12} = \\frac{40 + 95}{2}\\cdot 12 = 810$ könyv. Kérdezd meg magadtól: egy időszakra (tag) vagy az egészre (összeg) kérdez a feladat?`,
  },
  {
    type: 'mistake',
    title: 'Nem egész vagy negatív n elfogadása',
    wrong: `„$a_1 = 5$, $d = 4$. Tagja-e a 43? $\\;5 + (n - 1)\\cdot 4 = 43 \\Rightarrow n = 10{,}5 \\approx 11$, tehát a 43 a 11. tag.”`,
    why: `A sorszám csak **pozitív egész** lehet, kerekíteni nem szabad. Ha $n$ nem egész, a szám **nem tagja** a sorozatnak (itt $a_{10} = 41$, $a_{11} = 45$, a 43 a kettő között van). Ugyanígy: egy összegre felírt másodfokú egyenlet negatív gyöke nem megoldás, ezt indokolni kell.`,
    right: `A 43 nem tagja a sorozatnak, mert $n = 10{,}5$ nem egész.`,
  },
  {
    type: 'mistake',
    title: 'Az aₙ = Sₙ − Sₙ₋₁ képlet n = 1-re',
    levels: EMELT,
    wrong: `„$S_n = n^2 + 2n + 3$, így $a_n = S_n - S_{n-1} = 2n + 1$. Ez lineáris, tehát a sorozat számtani, $a_1 = 3$, $d = 2$.”`,
    why: `Az $a_n = S_n - S_{n-1}$ csak $n \\ge 2$-re érvényes. Az első tag $a_1 = S_1 = 6$, nem 3. A sorozat: $6, 5, 7, 9, \\dots$ – az első különbség $-1$, a többi $2$, tehát **nem** számtani. A konstans tag (3) okozza.`,
    right: `Mindig számold ki külön $a_1 = S_1$-et, és nézd meg, illeszkedik-e az $a_n$ képletébe. Számtani sorozatnál $S_n$ konstans tag nélküli: $S_n = An^2 + Bn$.`,
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Két tagból az összeg (I. rész)',
    points: 3,
    levels: KOZEP,
    problem: `Egy számtani sorozat harmadik tagja 14, nyolcadik tagja 29. Számítsd ki a sorozat első tagját és az első 20 tagjának összegét! Számításodat részletezd!`,
    steps: [
      { text: `Az $a_3$-tól az $a_8$-ig 5 lépés vezet: $5d = 29 - 14 = 15$, így $d = 3$.` },
      { text: `$a_1 = a_3 - 2d = 14 - 6 = 8$.` },
      { text: `$S_{20} = \\frac{2 \\cdot 8 + 19 \\cdot 3}{2}\\cdot 20 = \\frac{16 + 57}{2}\\cdot 20 = 730$.` },
    ],
    answer: `$a_1 = 8$, $S_{20} = 730$.`,
    scoring: [
      `1 pont: $d = 3$. *Ez a pont jár, ha a vizsgázó a két tag különbségét a sorszámok különbségével (5-tel) osztja, vagy a két tagra felírt egyenletrendszerből számol.*`,
      `1 pont: $a_1 = 8$.`,
      `1 pont: $S_{20} = 730$. *Ez a pont az előző pontokban elkövetett hiba esetén is jár, ha a vizsgázó a hibás $a_1$-gyel és $d$-vel helyesen alkalmazza az összegképletet.*`,
      `Ha a vizsgázó $d$-t $\\frac{15}{6}$-nak (vagy $\\frac{15}{8}$-nak) számolja, az 1. pont nem jár, a további pontok a hibás értékkel való helyes továbbszámolásért megadhatók.`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Szobabicikli-edzés (II. rész)',
    points: 12,
    levels: KOZEP,
    problem: `Panni szobabiciklin edz. Az első napon 12 percet teker, és ezután minden nap 3 perccel többet, mint az előző napon.
a) Hány percet teker a 15. napon? (2 pont)
b) Összesen hány percet teker az első 15 napon? (3 pont)
c) Hányadik napon teker először legalább 90 percet? (3 pont)
d) Legalább hány nap kell ahhoz, hogy az összes edzésideje elérje a 30 órát? (4 pont)`,
    steps: [
      { text: `A napi edzésidő (percben) számtani sorozat: $a_1 = 12$, $d = 3$.` },
      { text: `**a)** $a_{15} = 12 + 14 \\cdot 3 = 54$ perc.` },
      { text: `**b)** $S_{15} = \\frac{12 + 54}{2}\\cdot 15 = 33 \\cdot 15 = 495$ perc.` },
      { text: `**c)** $12 + (n - 1)\\cdot 3 \\ge 90 \\Rightarrow n - 1 \\ge 26 \\Rightarrow n \\ge 27$. A 27. napon teker először legalább 90 percet ($a_{27} = 90$).` },
      {
        text: `**d)** 30 óra $= 1800$ perc. $S_n = \\frac{24 + (n - 1)\\cdot 3}{2}\\cdot n = \\frac{(3n + 21)\\,n}{2} \\ge 1800$, azaz $n^2 + 7n - 1200 \\ge 0$.
Az $n^2 + 7n - 1200 = 0$ egyenlet gyökei $n = \\frac{-7 \\pm \\sqrt{4849}}{2}$, a pozitív gyök $\\approx 31{,}3$ (a negatív gyök nem lehet napok száma). Tehát $n \\ge 32$.`,
      },
      { text: `**Ellenőrzés:** $S_{31} = \\frac{114 \\cdot 31}{2} = 1767$ perc $< 1800$, $S_{32} = \\frac{117 \\cdot 32}{2} = 1872$ perc $\\ge 1800$ ✓.` },
    ],
    answer: `a) 54 perc; b) 495 perc; c) a 27. napon; d) legalább 32 nap.`,
    scoring: [
      `a) 2 pont: 1 pont a számtani sorozat felismeréséért ($a_1 = 12$, $d = 3$), 1 pont az $a_{15} = 54$ értékért.`,
      `b) 3 pont: 1 pont a helyes összegképletért (helyes $n$-nel), 1 pont a behelyettesítésért, 1 pont a 495 percért. *Ha a vizsgázó az összeg helyett csak $a_{15}$-öt adja meg, erre a részre nem kap pontot.*`,
      `c) 3 pont: 1 pont az $a_n \\ge 90$ (vagy $a_n = 90$) összefüggés felírásáért, 1 pont az $n = 27$ értékért, 1 pont a szöveges válaszért. *Ez a pont akkor is jár, ha a vizsgázó a tagokat egyenként felsorolva helyesen jut el a 27. napig.*`,
      `d) 4 pont: 1 pont a 30 óra átváltásáért és az $S_n \\ge 1800$ felírásáért; 1 pont az $n^2 + 7n - 1200 \\ge 0$ (vagy ezzel egyenértékű) alakért; 1 pont a pozitív gyökért ($\\approx 31{,}3$) és a negatív gyök elvetéséért; 1 pont a helyes válaszért (32 nap). *A teljes pontszám jár, ha a vizsgázó $S_{31}$ és $S_{32}$ kiszámításával, indokolt próbálgatással jut a helyes válaszhoz.*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Összegből a sorozat',
    points: 14,
    levels: EMELT,
    problem: `Egy sorozat első $n$ tagjának összege minden pozitív egész $n$-re $S_n = 3n^2 - 5n$.
a) Bizonyítsd be, hogy a sorozat számtani sorozat, és add meg az első tagját és a differenciáját! (4 pont)
b) Legalább hány tagját kell összeadni, hogy az összeg 1000-nél nagyobb legyen? (5 pont)
c) Mennyi a sorozat háromjegyű tagjainak összege? (5 pont)`,
    steps: [
      { text: `**a)** $a_1 = S_1 = 3 - 5 = -2$. $n \\ge 2$ esetén $a_n = S_n - S_{n-1} = 3n^2 - 5n - \\big(3(n-1)^2 - 5(n-1)\\big) = 3(2n - 1) - 5 = 6n - 8$. Ez $n = 1$-re is $-2$-t ad, tehát minden $n$-re $a_n = 6n - 8$, és $a_{n+1} - a_n = 6$ állandó: a sorozat számtani, $a_1 = -2$, $d = 6$.` },
      { text: `**b)** $3n^2 - 5n > 1000$, azaz $3n^2 - 5n - 1000 > 0$. Az egyenlet gyökei $n = \\frac{5 \\pm \\sqrt{12\\,025}}{6}$, a pozitív gyök $\\approx 19{,}11$. A bal oldal a pozitív gyöknél nagyobb $n$-re pozitív, tehát $n \\ge 20$. Ellenőrzés: $S_{19} = 988$, $S_{20} = 1100$.` },
      { text: `**c)** $100 \\le 6n - 8 \\le 999 \\Leftrightarrow 18 \\le n \\le 167{,}8\\ldots$, tehát a háromjegyű tagok $a_{18} = 100$-tól $a_{167} = 994$-ig tartanak ($a_{168} = 1000$ már négyjegyű). A darabszám $167 - 18 + 1 = 150$.` },
      { text: `Az összegük: $\\frac{100 + 994}{2}\\cdot 150 = 547 \\cdot 150 = 82\\,050$. (Másképp: $S_{167} - S_{17} = 82\\,832 - 782 = 82\\,050$.)` },
    ],
    answer: `a) $a_n = 6n - 8$, $a_1 = -2$, $d = 6$; b) legalább 20 tagot; c) $82\\,050$.`,
    scoring: [
      `a) 4 pont: 1 pont $a_1 = S_1 = -2$; 1 pont $a_n = S_n - S_{n-1}$ felírása ($n \\ge 2$); 1 pont $a_n = 6n - 8$ és annak megállapítása, hogy $n = 1$-re is érvényes; 1 pont a differencia állandóságának indoklásáért ($d = 6$). *Ha a vizsgázó csak néhány tag kiszámításából következtet, legfeljebb 2 pontot kaphat.*`,
      `b) 5 pont: 1 pont az egyenlőtlenség felírásáért; 2 pont a másodfokú egyenlet megoldásáért; 1 pont a megoldáshalmaz értelmezéséért (csak pozitív egész $n$, a negatív gyök elvetése); 1 pont a válaszért ($n = 20$).`,
      `c) 5 pont: 1 pont az első háromjegyű tag ($a_{18} = 100$), 1 pont az utolsó háromjegyű tag ($a_{167} = 994$); 1 pont a darabszámért (150); 1 pont a helyes összegképletért; 1 pont a végeredményért ($82\\,050$).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Gyökök, bizonyítás, legnagyobb összeg',
    points: 16,
    levels: EMELT,
    problem: `a) Az $x^2 - 9x + c = 0$ egyenletnek két valós gyöke van, $x_1 < x_2$. Határozd meg a $c$ értékét, ha $x_1$, $x_2$ és 12 ebben a sorrendben számtani sorozatot alkot! (5 pont)
b) Bizonyítsd be, hogy ha az $a$, $b$, $c$ valós számok ebben a sorrendben számtani sorozatot alkotnak, akkor az $a^2 - bc$, $b^2 - ac$, $c^2 - ab$ számok is számtani sorozatot alkotnak! (6 pont)
c) Egy számtani sorozat első tagja 61, differenciája $-4$. Legfeljebb mekkora lehet az első $n$ tag összege? (5 pont)`,
    steps: [
      { text: `**a)** A Viète-formula szerint $x_1 + x_2 = 9$. A számtani sorozat feltétele: $2x_2 = x_1 + 12$. Az első egyenletből $x_1 = 9 - x_2$, behelyettesítve $2x_2 = 21 - x_2$, $x_2 = 7$, $x_1 = 2$.` },
      { text: `$c = x_1 x_2 = 14$. Ellenőrzés: $x^2 - 9x + 14 = (x - 2)(x - 7)$, a gyökök 2 és 7, a sorozat $2, 7, 12$ ($d = 5$) ✓.` },
      { text: `**b)** Legyen a differencia $d$; ekkor $a = b - d$ és $c = b + d$. Számoljuk ki a három kifejezést $b$-vel és $d$-vel:
- $a^2 - bc = (b - d)^2 - b(b + d) = d^2 - 3bd$;
- $b^2 - ac = b^2 - (b - d)(b + d) = d^2$;
- $c^2 - ab = (b + d)^2 - b(b - d) = d^2 + 3bd$.` },
      { text: `A szomszédos kifejezések különbsége: $d^2 - (d^2 - 3bd) = 3bd$ és $(d^2 + 3bd) - d^2 = 3bd$, tehát egyenlőek. A három szám számtani sorozatot alkot (differenciája $3bd$). $\\blacksquare$` },
      { text: `**c)** $a_n = 61 - 4(n - 1) = 65 - 4n > 0 \\Leftrightarrow n < 16{,}25$. Az utolsó pozitív tag $a_{16} = 1$, $a_{17} = -3$. Az összeg az $n = 16$-ig nő, utána csökken, a legnagyobb összeg $S_{16} = \\frac{61 + 1}{2}\\cdot 16 = 496$. (Parabolával: $S_n = -2n^2 + 63n$, a csúcs $n = 15{,}75$-nél; $S_{15} = 495$, $S_{16} = 496$.)` },
    ],
    answer: `a) $c = 14$; b) a három kifejezés $d^2 - 3bd$, $d^2$, $d^2 + 3bd$, különbségük állandó ($3bd$); c) a legnagyobb összeg $S_{16} = 496$.`,
    scoring: [
      `a) 5 pont: 1 pont $x_1 + x_2 = 9$; 1 pont a $2x_2 = x_1 + 12$ feltétel; 1 pont $x_1 = 2$, $x_2 = 7$; 1 pont $c = 14$; 1 pont az ellenőrzésért (a gyökök valóban 2 és 7). *Ha a vizsgázó a gyökök sorrendjét felcseréli ($2x_1 = x_2 + 12$), a hibás ág legfeljebb 2 pontot ér.*`,
      `b) 6 pont: 1 pont $a$ és $c$ kifejezése $b$-vel és $d$-vel (vagy a $2b = a + c$ feltétel felírása); 3 pont a három kifejezés helyes átalakításáért (kifejezésenként 1 pont); 2 pont annak megmutatásáért, hogy a szomszédos különbségek egyenlők (vagy hogy $2(b^2 - ac) = (a^2 - bc) + (c^2 - ab)$). *Ez a 2 pont nem jár, ha a vizsgázó csak konkrét számokon ellenőrzi az állítást.*`,
      `c) 5 pont: 1 pont $a_n$ képletéért; 1 pont az $a_n > 0$ feltételért; 1 pont $n = 16$-ért (az utolsó pozitív tag); 1 pont annak indoklásáért, miért itt maximális az összeg; 1 pont $S_{16} = 496$-ért.`,
    ],
  },
];
