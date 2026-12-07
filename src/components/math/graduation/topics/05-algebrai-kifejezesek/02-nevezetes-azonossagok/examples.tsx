import type { GradLessonBlock, GradLevel } from '../../../types';
import { CompleteSquareDiagram, DiffSquaresArea, GroupingFlowDiagram, SquareSumArea } from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 5.2 Nevezetes azonosságok, szorzattá alakítás – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a theory.tsx egy szakaszcímére mutat.
 */
export const nevezetesAzonossagokExamples: GradLessonBlock[] = [
  { type: 'section', title: 'Kidolgozott mintapéldák' },

  // ── 1. példa (közös, diff 1) ───────────────────────────────
  {
    type: 'example',
    title: 'Két négyzet különbsége kibontással és azonossággal',
    difficulty: 1,
    basedOn: 'Két tag összegének és különbségének négyzete',
    problem: `Bontsd fel a zárójeleket, és hozd a legegyszerűbb alakra a $(2x + 3)^2 - (x - 4)^2$ kifejezést!`,
    figure: (
      <SquareSumArea
        aLabel="2x"
        bLabel="3"
        a2Label="4x²"
        abLabel="6x"
        b2Label="9"
        formulaLabel="(2x + 3)² = 4x² + 12x + 9"
        maxWidth={320}
      />
    ),
    steps: [
      {
        text: `**1. Bontsuk fel külön-külön a két négyzetet** az $(a \\pm b)^2 = a^2 \\pm 2ab + b^2$ képlettel:
- $(2x + 3)^2 = (2x)^2 + 2 \\cdot 2x \\cdot 3 + 3^2 = 4x^2 + 12x + 9$,
- $(x - 4)^2 = x^2 - 2 \\cdot x \\cdot 4 + 4^2 = x^2 - 8x + 16$.`,
      },
      {
        text: `**2. Írjuk fel a különbséget zárójellel**, hogy ne rontsuk el az előjeleket:
$$
(4x^2 + 12x + 9) - (x^2 - 8x + 16) = 4x^2 + 12x + 9 - x^2 + 8x - 16.
$$`,
      },
      {
        text: `**3. Vonjuk össze az egynemű tagokat:**
$$
(4x^2 - x^2) + (12x + 8x) + (9 - 16) = 3x^2 + 20x - 7.
$$
*(Alternatív út $A^2 - B^2$-tel: $[(2x + 3) - (x - 4)][(2x + 3) + (x - 4)] = (x + 7)(3x - 1) = 3x^2 + 20x - 7$.)*`,
      },
    ],
    answer: `$3x^2 + 20x - 7$`,
  },

  // ── 2. példa (közös, diff 1) ───────────────────────────────
  {
    type: 'example',
    title: 'Fejszámolás és szorzattá alakítás a² − b² képlettel',
    difficulty: 1,
    basedOn: 'Két négyzet különbsége',
    problem: `a) Számítsd ki számológép nélkül a $107^2 - 93^2$ kifejezés értékét!
b) Alakítsd szorzattá a $49x^2 - 16y^2$ kifejezést!`,
    figure: <DiffSquaresArea aLabel="107" bLabel="93" diffLabel="14" sumLabel="200" maxWidth={440} />,
    steps: [
      {
        text: `**a)** Alkalmazzuk az $a^2 - b^2 = (a - b)(a + b)$ azonosságot $a = 107$ és $b = 93$ értékkel:
$$
107^2 - 93^2 = (107 - 93)(107 + 93) = 14 \\cdot 200 = 2800.
$$`,
      },
      {
        text: `**b)** Írjuk fel mindkét tagot teljes négyzetként: $49x^2 = (7x)^2$ és $16y^2 = (4y)^2$.
$$
49x^2 - 16y^2 = (7x)^2 - (4y)^2 = (7x - 4y)(7x + 4y).
$$`,
      },
      {
        text: `**Ellenőrzés visszaszorzással:** $(7x - 4y)(7x + 4y) = 49x^2 + 28xy - 28xy - 16y^2 = 49x^2 - 16y^2$.`,
      },
    ],
    answer: `a) $2800$; b) $(7x - 4y)(7x + 4y)$`,
  },

  // ── 3. példa (közös, diff 1) ───────────────────────────────
  {
    type: 'example',
    title: 'Kiemelés, majd nevezetes azonosság',
    difficulty: 1,
    basedOn: 'Szorzattá alakítás: kiemelés és nevezetes azonosságok',
    problem: `Alakítsd szorzattá a következő kifejezéseket:
a) $5x^3 - 45x$;
b) $3x^2 - 18x + 27$.`,
    steps: [
      {
        text: `**a) Közös tényező kiemelése:** mindkét tag osztható $5x$-szel:
$$
5x^3 - 45x = 5x(x^2 - 9).
$$
A zárójelben $x^2 - 3^2$ áll, amely tovább bomlik:
$$
5x(x^2 - 9) = 5x(x - 3)(x + 3).
$$`,
      },
      {
        text: `**b) Közös tényező kiemelése:** minden együttható osztható $3$-mal:
$$
3x^2 - 18x + 27 = 3(x^2 - 6x + 9).
$$
A zárójelben teljes négyzet áll ($a = x$, $b = 3$, $2ab = 6x$):
$$
3(x^2 - 6x + 9) = 3(x - 3)^2.
$$`,
      },
    ],
    answer: `a) $5x(x - 3)(x + 3)$; b) $3(x - 3)^2$`,
  },

  // ── 4. példa (közös, diff 2) ───────────────────────────────
  {
    type: 'example',
    title: 'Algebrai tört egyszerűsítése és negyedfokú felbontás',
    difficulty: 2,
    basedOn: 'Szorzattá alakítás: kiemelés és nevezetes azonosságok',
    problem: `a) Egyszerűsítsd a $\\dfrac{2x^2 - 18}{x^2 + 6x + 9}$ törtet ($x \\neq -3$)!
b) Alakítsd teljes mértékben szorzattá az $x^4 - 81$ kifejezést!`,
    steps: [
      {
        text: `**a)** Alakítsuk szorzattá a számlálót és a nevezőt is:
- Számláló: $2x^2 - 18 = 2(x^2 - 9) = 2(x - 3)(x + 3)$.
- Nevező: $x^2 + 6x + 9 = (x + 3)^2$.`,
      },
      {
        text: `Mivel $x \\neq -3$, az $(x + 3)$ tényezővel egyszerűsíthetünk:
$$
\\frac{2(x - 3)(x + 3)}{(x + 3)^2} = \\frac{2(x - 3)}{x + 3}.
$$`,
      },
      {
        text: `**b)** Alkalmazzuk kétszer egymás után a két négyzet különbsége azonosságot:
$$
x^4 - 81 = (x^2)^2 - 9^2 = (x^2 - 9)(x^2 + 9) = (x - 3)(x + 3)(x^2 + 9).
$$
Az $x^2 + 9$ két négyzet összege, ezért a valós számokon már nem bontható tovább.`,
      },
    ],
    answer: `a) $\\dfrac{2(x - 3)}{x + 3}$; b) $(x - 3)(x + 3)(x^2 + 9)$`,
  },

  // ── 5. példa (közös, diff 2) ───────────────────────────────
  {
    type: 'example',
    title: 'Számítás a + b és ab ismeretében',
    difficulty: 2,
    basedOn: 'Többtagú összegek négyzete és alkalmazások',
    problem: `Két valós szám összege $a + b = 9$, szorzatuk $ab = 14$. Határozd meg $a^2 + b^2$ és $(a - b)^2$ értékét a számok kiszámítása nélkül!`,
    steps: [
      {
        text: `**1.** Az $(a + b)^2 = a^2 + 2ab + b^2$ azonosságból fejezzük ki az $a^2 + b^2$ összeget:
$$
a^2 + b^2 = (a + b)^2 - 2ab = 9^2 - 2 \\cdot 14 = 81 - 28 = 53.
$$`,
      },
      {
        text: `**2.** Az $(a - b)^2 = a^2 - 2ab + b^2$ kifejezésbe írjuk be a kapott $a^2 + b^2$ és $ab$ értékeket:
$$
(a - b)^2 = (a^2 + b^2) - 2ab = 53 - 2 \\cdot 14 = 53 - 28 = 25.
$$
*(Vagy közvetlenül: $(a - b)^2 = (a + b)^2 - 4ab = 81 - 56 = 25$.)*`,
      },
    ],
    answer: `$a^2 + b^2 = 53$ és $(a - b)^2 = 25$`,
  },

  // ── 6. példa (EMELT, diff 2) ───────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Különbség köbének kifejtése és teljes köb felismerése',
    difficulty: 2,
    basedOn: 'Két tag összegének és különbségének köbe',
    problem: `a) Fejtsd ki a $(2x - 3)^3$ kifejezést!
b) Alakítsd szorzattá az $x^3 + 6x^2 + 12x + 8$ kifejezést!`,
    steps: [
      {
        text: `**a)** Használjuk az $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ képletet $a = 2x$ és $b = 3$ helyettesítéssel:
$$
(2x - 3)^3 = (2x)^3 - 3 \\cdot (2x)^2 \\cdot 3 + 3 \\cdot (2x) \\cdot 3^2 - 3^3.
$$`,
      },
      {
        text: `Számoljuk ki az egyes tagokat (figyeljünk a zárójeles hatványozásra!):
$$
8x^3 - 3 \\cdot 4x^2 \\cdot 3 + 3 \\cdot 2x \\cdot 9 - 27 = 8x^3 - 36x^2 + 54x - 27.
$$`,
      },
      {
        text: `**b)** Az első tag $x^3$, az utolsó $8 = 2^3$. Ellenőrizzük a középső tagokat $a = x$, $b = 2$ mellett:
- $3a^2b = 3 \\cdot x^2 \\cdot 2 = 6x^2$ ✓
- $3ab^2 = 3 \\cdot x \\cdot 4 = 12x$ ✓
Tehát a kifejezés pontosan $(x + 2)^3$.`,
      },
    ],
    answer: `a) $8x^3 - 36x^2 + 54x - 27$; b) $(x + 2)^3$`,
  },

  // ── 7. példa (EMELT, diff 2) ───────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Két köb összege és hatodfokú kifejezés felbontása',
    difficulty: 2,
    basedOn: 'Két köb összege és különbsége',
    problem: `Alakítsd szorzattá a következő kifejezéseket:
a) $16x^3 + 54y^3$;
b) $x^6 - 64$.`,
    steps: [
      {
        text: `**a)** Először emeljük ki a közös $2$-es tényezőt:
$$
16x^3 + 54y^3 = 2(8x^3 + 27y^3) = 2\\left[(2x)^3 + (3y)^3\\right].
$$
Most alkalmazzuk az $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ képletet $a = 2x$, $b = 3y$ mellett:
$$
2(2x + 3y)(4x^2 - 6xy + 9y^2).
$$`,
      },
      {
        text: `**b)** Kezdjük a két négyzet különbségével ($x^6 = (x^3)^2$, $64 = 8^2$):
$$
x^6 - 64 = (x^3 - 8)(x^3 + 8).
$$`,
      },
      {
        text: `Mindkét zárójel tovább bontható a köbös azonosságokkal ($8 = 2^3$):
$$
(x - 2)(x^2 + 2x + 4)(x + 2)(x^2 - 2x + 4).
$$`,
      },
    ],
    answer: `a) $2(2x + 3y)(4x^2 - 6xy + 9y^2)$; b) $(x - 2)(x + 2)(x^2 + 2x + 4)(x^2 - 2x + 4)$`,
  },

  // ── 8. példa (EMELT, diff 3) ───────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Oszthatósági bizonyítás az aⁿ − bⁿ azonossággal',
    difficulty: 3,
    basedOn: 'Az aⁿ − bⁿ általános felbontása',
    problem: `Bizonyítsd be, hogy a $3^{12} - 1$ szám osztható $26$-tal és $80$-nal is!`,
    steps: [
      {
        text: `**Oszthatóság 26-tal:** mivel $26 = 27 - 1 = 3^3 - 1$, írjuk át a hatványt $3^3$ alapra:
$$
3^{12} - 1 = (3^3)^4 - 1^4 = 27^4 - 1^4.
$$
Az $a^n - b^n = (a - b)(a^{n-1} + \\dots + b^{n-1})$ azonossággal:
$$
27^4 - 1 = (27 - 1)(27^3 + 27^2 + 27 + 1) = 26 \\cdot (27^3 + 27^2 + 27 + 1).
$$
Mivel a második tényező egész szám, a kifejezés osztható $26$-tal.`,
      },
      {
        text: `**Oszthatóság 80-nal:** mivel $80 = 81 - 1 = 3^4 - 1$, írjuk át $3^4$ alapra:
$$
3^{12} - 1 = (3^4)^3 - 1^3 = 81^3 - 1^3 = (81 - 1)(81^2 + 81 + 1) = 80 \\cdot (81^2 + 81 + 1).
$$
Így a szám $80$-nal is osztható.`,
      },
    ],
    answer: `$3^{12} - 1$ mindkét felbontásból közvetlenül adódóan osztható $26$-tal és $80$-nal is.`,
  },

  // ── 9. példa (EMELT, diff 2) ───────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Teljes négyzetté alakítás és minimum meghatározása',
    difficulty: 2,
    basedOn: 'Teljes négyzetté alakítás és szélsőérték',
    problem: `Alakítsd teljes négyzetté a $3x^2 - 12x + 17$ kifejezést, majd add meg a legkisebb értékét és azt az $x$-et, amelynél felveszi!`,
    figure: <CompleteSquareDiagram bHalfLabel="−2" maxWidth={460} />,
    steps: [
      {
        text: `**1. Emeljük ki a főegyütthatót ($3$) az első két tagból:**
$$
3x^2 - 12x + 17 = 3(x^2 - 4x) + 17.
$$`,
      },
      {
        text: `**2. Egészítsük ki a zárójel belsejét teljes négyzetté:** a $-4$ fele $-2$, ennek négyzete $(-2)^2 = 4$:
$$
3\\left[(x - 2)^2 - 4\\right] + 17.
$$`,
      },
      {
        text: `**3. Bontsuk fel a szögletes zárójelet (ne felejtsük a $3$-mal való szorzást!):**
$$
3(x - 2)^2 - 12 + 17 = 3(x - 2)^2 + 5.
$$`,
      },
      {
        text: `**4. Szélsőérték:** mivel $(x - 2)^2 \\ge 0$ minden valós $x$-re, ezért $3(x - 2)^2 + 5 \\ge 5$. Az egyenlőség pontosan $x - 2 = 0$, azaz $x = 2$ esetén áll fenn.`,
      },
    ],
    answer: `$3(x - 2)^2 + 5$; a legkisebb érték $5$, amelyet $x = 2$-nél vesz fel.`,
  },

  // ── 10. példa (EMELT, diff 2) ──────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Csoportosítás: 2 + 2 és 3 + 1 felbontás',
    difficulty: 2,
    basedOn: 'Csoportosításos szorzattá alakítás',
    problem: `Alakítsd szorzattá csoportosítással:
a) $x^3 - 2x^2 - 9x + 18$;
b) $4a^2 - b^2 + 4b - 4$.`,
    figure: (
      <GroupingFlowDiagram
        step1="x³ − 2x² − 9x + 18"
        step2="(x³ − 2x²) − (9x − 18)"
        step3="x²(x − 2) − 9(x − 2)"
        step4="(x − 2)(x − 3)(x + 3)"
        maxWidth={450}
      />
    ),
    steps: [
      {
        text: `**a) 2 + 2 csoportosítás:** emeljünk ki $x^2$-et az első kettőből és $-9$-et a másik kettőből:
$$
x^2(x - 2) - 9(x - 2) = (x - 2)(x^2 - 9).
$$
Az $x^2 - 9$ tovább bontható:
$$
(x - 2)(x - 3)(x + 3).
$$`,
      },
      {
        text: `**b) 3 + 1 csoportosítás:** az utolsó három tagból emeljünk ki $-1$-et, így teljes négyzet jelenik meg:
$$
4a^2 - (b^2 - 4b + 4) = (2a)^2 - (b - 2)^2.
$$
Most alkalmazzuk az $A^2 - B^2 = (A - B)(A + B)$ képletet:
$$
[2a - (b - 2)][2a + (b - 2)] = (2a - b + 2)(2a + b - 2).
$$`,
      },
    ],
    answer: `a) $(x - 2)(x - 3)(x + 3)$; b) $(2a - b + 2)(2a + b - 2)$`,
  },

  // ── 11. példa (EMELT, diff 3) ──────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Kiegészítés teljes négyzethez (Sophie Germain-minta)',
    difficulty: 3,
    basedOn: 'Többlépcsős és kiegészítéses szorzattá alakítás',
    problem: `Alakítsd szorzattá az $x^4 + 4y^4$ kifejezést két másodfokú, egész együtthatós tényező szorzatára!`,
    steps: [
      {
        text: `**1. Mi hiányzik a teljes négyzethez?** Az $x^4 = (x^2)^2$ és a $4y^4 = (2y^2)^2$ közé a kétszeres szorzat, vagyis $2 \\cdot x^2 \\cdot 2y^2 = 4x^2y^2$ hiányzik.`,
      },
      {
        text: `**2. Adjuk hozzá és vonjuk le ugyanazt a tagot ($4x^2y^2$):**
$$
x^4 + 4y^4 = (x^4 + 4x^2y^2 + 4y^4) - 4x^2y^2 = (x^2 + 2y^2)^2 - (2xy)^2.
$$`,
      },
      {
        text: `**3. Alkalmazzuk az $A^2 - B^2 = (A - B)(A + B)$ azonosságot:**
$$
(x^2 + 2y^2 - 2xy)(x^2 + 2y^2 + 2xy) = (x^2 - 2xy + 2y^2)(x^2 + 2xy + 2y^2).
$$`,
      },
    ],
    answer: `$(x^2 - 2xy + 2y^2)(x^2 + 2xy + 2y^2)$`,
  },

  // ── Tipikus hibák (5 db) ───────────────────────────────────
  { type: 'section', title: 'Tipikus hibák — mire figyelj a vizsgán?' },
  {
    type: 'mistake',
    title: 'A kétszeres szorzat elfelejtése: (a + b)² ≠ a² + b²',
    wrong: `$(x + 5)^2 = x^2 + 25$.`,
    why: `A négyzetre emelés **nem** osztható szét tagonként! A területmodellben is láttuk: a két $5x$-es téglalap ($2 \\cdot 5x = 10x$) így teljesen elveszik. (Próbáld ki $x = 1$-re: $(1+5)^2 = 36 \\neq 1 + 25 = 26$.)`,
    right: `$(x + 5)^2 = x^2 + 2 \\cdot x \\cdot 5 + 5^2 = x^2 + 10x + 25$.`,
  },
  {
    type: 'mistake',
    title: 'Az együttható négyzetre emelésének elhagyása: (2x)² ≠ 2x²',
    wrong: `$(2x - 3)^2 = 2x^2 - 12x + 9$.`,
    why: `A $2x$ egész tagot kell négyzetre emelni, tehát a $2$-est is: $(2x)^2 = 2^2 \\cdot x^2 = 4x^2$.`,
    right: `$(2x - 3)^2 = 4x^2 - 12x + 9$.`,
  },
  {
    type: 'mistake',
    title: 'Két négyzet összegének téves szorzattá alakítása',
    wrong: `$x^2 + 9 = (x + 3)^2$ vagy $x^2 + 9 = (x + 3)(x + 3)$.`,
    why: `Visszaszorozva $(x + 3)^2 = x^2 + 6x + 9 \\neq x^2 + 9$. Két négyzet **összege** ($a^2 + b^2$) a valós számok halmazán nem bontható elsőfokú tényezők szorzatára.`,
    right: `Csak a különbség bontható: $x^2 - 9 = (x - 3)(x + 3)$; az $x^2 + 9$ változatlan marad.`,
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Két köb különbségénél 2ab írása ab helyett',
    wrong: `$x^3 - 8 = (x - 2)(x^2 + 4x + 4)$.`,
    why: `A második tényező **hiányos** négyzet: középen csak $ab = 2x$ áll, nem $2ab = 4x$. A hibás szorzatot visszaszorozva $x^3 + 2x^2 - 4x - 8$ jönne ki.`,
    right: `$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$.`,
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Teljes négyzetté alakításnál a levonás vagy szorzás elfelejtése',
    wrong: `$2x^2 - 12x + 25 = 2(x - 3)^2 - 9 + 25 = 2(x - 3)^2 + 16$.`,
    why: `A kiemelt $2$-es a zárójelben levont $-9$-et is megszorozza! Így nem $9$-et, hanem $2 \\cdot 9 = 18$-at adtunk hozzá a $2(x - 3)^2$-ben.`,
    right: `$2x^2 - 12x + 25 = 2\\left[(x - 3)^2 - 9\\right] + 25 = 2(x - 3)^2 - 18 + 25 = 2(x - 3)^2 + 7$.`,
  },

  // ── Érettségi feladatok pontozással (4 db) ─────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },

  // 1. KOZEP (4 pont)
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Rövid feladat — szorzattá alakítás és kibontás (Középszint, I. rész)',
    points: 4,
    problem: `a) Alakítsd teljes mértékben szorzattá a $4x^2 - 36$ kifejezést!
b) Bontsd fel a zárójeleket, és hozd a legegyszerűbb alakra az $(x + 5)^2 - (x - 3)(x + 3)$ kifejezést!`,
    steps: [
      {
        text: `**a)** Emeljük ki a közös $4$-es tényezőt, majd alkalmazzuk a két négyzet különbsége azonosságot:
$$
4x^2 - 36 = 4(x^2 - 9) = 4(x - 3)(x + 3).
$$`,
      },
      {
        text: `**b)** Bontsuk fel mindkét tagot a nevezetes azonosságokkal:
- $(x + 5)^2 = x^2 + 10x + 25$,
- $(x - 3)(x + 3) = x^2 - 9$.`,
      },
      {
        text: `Írjuk fel a különbséget és vonjunk össze:
$$
(x^2 + 10x + 25) - (x^2 - 9) = x^2 + 10x + 25 - x^2 + 9 = 10x + 34.
$$`,
      },
    ],
    answer: `a) $4(x - 3)(x + 3)$; b) $10x + 34$`,
    scoring: [
      'a) A közös $4$-es tényező kiemelése ($4(x^2 - 9)$): **1 pont**',
      'a) A teljes szorzattá alakítás ($4(x - 3)(x + 3)$): **1 pont**',
      'b) Mindkét nevezetes azonosság helyes felbontása ($x^2 + 10x + 25$ és $x^2 - 9$): **1 pont**',
      'b) Helyes előjelváltás és összevonás ($10x + 34$): **1 pont**',
    ],
  },

  // 2. KOZEP (12 pont)
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Térkövezett sétány egy park körül (Középszint, II. rész)',
    points: 12,
    problem: `Egy négyzet alakú park oldala $x$ méter ($x > 3$). A park köré minden oldalon $2\\text{ m}$ széles térkövezett sétányt építenek, így a park és a sétány együtt egy nagyobb négyzetet alkot.

a) Fejezd ki $x$ segítségével a **sétány területét**, és hozd a legegyszerűbb alakra!
b) Mekkora a park oldala, ha a sétány területe pontosan $176\\text{ m}^2$?
c) Egy másik terv szerint a park helyett egy $(x + 3)\\text{ m}$ hosszú és $(x - 3)\\text{ m}$ széles téglalap alakú virágágyást alakítanának ki. Hány négyzetméterrel kisebb ennek a területe az eredeti négyzet alakú parkénál? Függ-e ez a különbség $x$-től?`,
    steps: [
      {
        text: `**a)** Mivel mindkét oldalon $2\\text{ m}$ széles sétány fut, a külső négyzet oldala $x + 2 + 2 = x + 4$ méter. A sétány területe a külső és a belső négyzet területének különbsége:
$$
T_{\\text{sétány}} = (x + 4)^2 - x^2 = (x^2 + 8x + 16) - x^2 = 8x + 16 \\quad (\\text{m}^2).
$$`,
      },
      {
        text: `**b)** Írjuk fel az egyenletet a $176\\text{ m}^2$-es területre:
$$
8x + 16 = 176 \\implies 8x = 160 \\implies x = 20.
$$
Ellenőrzés: a külső négyzet oldala $24\\text{ m}$, területe $24^2 = 576\\text{ m}^2$; a parké $20^2 = 400\\text{ m}^2$; a különbség $576 - 400 = 176\\text{ m}^2$ ✓.`,
      },
      {
        text: `**c)** A téglalap területe a két négyzet különbsége azonossággal:
$$
T_{\\text{téglalap}} = (x + 3)(x - 3) = x^2 - 9 \\quad (\\text{m}^2).
$$
A két terület különbsége:
$$
x^2 - (x^2 - 9) = 9 \\quad (\\text{m}^2).
$$
A különbség tehát mindig $9\\text{ m}^2$, **nem függ** $x$-től.`,
      },
    ],
    answer: `a) $(8x + 16)\\text{ m}^2$; b) $x = 20\\text{ m}$; c) $9\\text{ m}^2$-rel kisebb, és nem függ $x$-től.`,
    scoring: [
      'a) A külső négyzet oldalának helyes felírása ($x + 4$): **1 pont**',
      'a) A területkülönbség felírása: $(x + 4)^2 - x^2$: **1 pont**',
      'a) Helyes kibontás és egyszerűsítés ($8x + 16$): **2 pont**',
      'b) Az egyenlet felírása ($8x + 16 = 176$) és megoldása ($x = 20$): **3 pont**',
      'b) Ellenőrzés vagy szöveges válasz mértékegységgel: **1 pont**',
      'c) A téglalap területének felírása és kibontása ($x^2 - 9$): **2 pont**',
      'c) A különbség kiszámítása ($9\\text{ m}^2$) és a függetlenség kimondása: **2 pont**',
    ],
  },

  // 3. EMELT (14 pont)
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Teljes négyzetté alakítás, csoportosítás és egyenlőtlenség (Emelt szint)',
    points: 14,
    problem: `Tekintsük a $P(x) = 2x^2 - 8x + 14$ és a $Q(x) = x^3 - 3x^2 - 4x + 12$ polinomokat!

a) Alakítsd teljes négyzetté a $P(x)$ kifejezést, és határozd meg a legkisebb értékét, valamint azt az $x$-et, amelynél felveszi!
b) Alakítsd szorzattá a $Q(x)$ polinomot elsőfokú tényezők szorzatára!
c) Bizonyítsd be, hogy minden valós $x, y$ számra teljesül az
$$
x^2 + y^2 - 4x + 6y + 13 \\ge 0
$$
egyenlőtlenség, és add meg az összes olyan $(x; y)$ számpárt, amelyre egyenlőség áll fenn!`,
    steps: [
      {
        text: `**a)** Emeljük ki a $2$-t az első két tagból, és egészítsük ki teljes négyzetté:
$$
P(x) = 2(x^2 - 4x) + 14 = 2\\left[(x - 2)^2 - 4\\right] + 14 = 2(x - 2)^2 - 8 + 14 = 2(x - 2)^2 + 6.
$$
Mivel $2(x - 2)^2 \\ge 0$ minden valós $x$-re, ezért $P(x) \\ge 6$. A legkisebb érték $6$, és pontosan $x = 2$ esetén veszi fel.`,
      },
      {
        text: `**b)** Csoportosítsuk $Q(x)$ tagjait $2 + 2$ elrendezésben:
$$
Q(x) = (x^3 - 3x^2) - (4x - 12) = x^2(x - 3) - 4(x - 3) = (x - 3)(x^2 - 4).
$$
Az $x^2 - 4$ tovább bontható:
$$
Q(x) = (x - 3)(x - 2)(x + 2).
$$`,
      },
      {
        text: `**c)** Rendezzük külön az $x$-es és az $y$-os tagokat, és alakítsuk mindkettőt teljes négyzetté ($13 = 4 + 9$):
$$
(x^2 - 4x + 4) + (y^2 + 6y + 9) = (x - 2)^2 + (y + 3)^2.
$$
Mivel bármely valós szám négyzete nemnegatív, két négyzet összege is $\\ge 0$. Egyenlőség akkor és csak akkor áll fenn, ha mindkét négyzet $0$, vagyis $x - 2 = 0$ és $y + 3 = 0$, azaz $(x; y) = (2; -3)$.`,
      },
    ],
    answer: `a) $P(x) = 2(x - 2)^2 + 6$, minimuma $6$ az $x = 2$ helyen; b) $(x - 3)(x - 2)(x + 2)$; c) $(x - 2)^2 + (y + 3)^2 \\ge 0$, egyenlőség csak $(2; -3)$-ra.`,
    scoring: [
      'a) A $2$ kiemelése és a teljes négyzetté alakítás ($2(x - 2)^2 + 6$): **3 pont**',
      'a) A minimum értékének ($6$) és helyének ($x = 2$) helyes indoklása: **2 pont**',
      'b) Csoportosítás és közös $(x - 3)$ tényező kiemelése: **2 pont**',
      'b) Az $x^2 - 4$ további felbontása $(x - 2)(x + 2)$-re: **2 pont**',
      'c) A bal oldal felírása két teljes négyzet összegeként ($(x - 2)^2 + (y + 3)^2$): **3 pont**',
      'c) A nemnegativitás indoklása és az egyenlőség feltételének ($(2; -3)$) megadása: **2 pont**',
    ],
  },

  // 4. EMELT (16 pont)
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Köbös azonosságok, hatodfokú felbontás és oszthatóság (Emelt szint)',
    points: 16,
    problem: `a) Egy nem nulla $x$ valós számra teljesül, hogy $x + \\dfrac{1}{x} = 3$. Számítsd ki $x$ meghatározása nélkül:
   (i) $x^2 + \\dfrac{1}{x^2}$ értékét;
   (ii) $x^3 + \\dfrac{1}{x^3}$ értékét!
b) Alakítsd teljes mértékben szorzattá az $a^6 - b^6$ kifejezést a valós számok halmazán!
c) Bizonyítsd be, hogy a $2^{18} - 1$ szám osztható $63$-mal és $73$-mal is!`,
    steps: [
      {
        text: `**a) (i)** Emeljük négyzetre az $x + \\dfrac{1}{x} = 3$ egyenlőséget:
$$
\\left(x + \\frac{1}{x}\\right)^2 = x^2 + 2 \\cdot x \\cdot \\frac{1}{x} + \\frac{1}{x^2} = x^2 + 2 + \\frac{1}{x^2} = 9 \\implies x^2 + \\frac{1}{x^2} = 7.
$$`,
      },
      {
        text: `**a) (ii)** Használjuk a két köb összege azonosságot:
$$
x^3 + \\frac{1}{x^3} = \\left(x + \\frac{1}{x}\\right)\\left(x^2 - 1 + \\frac{1}{x^2}\\right) = 3 \\cdot (7 - 1) = 18.
$$
*(Alternatív út: $\\left(x + \\frac{1}{x}\\right)^3 = x^3 + \\frac{1}{x^3} + 3\\left(x + \\frac{1}{x}\\right) \\implies 27 = x^3 + \\frac{1}{x^3} + 9 \\implies x^3 + \\frac{1}{x^3} = 18$.)*`,
      },
      {
        text: `**b)** Bontsuk először két négyzet különbségére, majd mindkét zárójelet a köbös azonosságokkal:
$$
a^6 - b^6 = (a^3 - b^3)(a^3 + b^3) = (a - b)(a^2 + ab + b^2)(a + b)(a^2 - ab + b^2).
$$`,
      },
      {
        text: `**c) Oszthatóság 63-mal:** mivel $63 = 64 - 1 = 2^6 - 1$, írjuk át $2^6$ alapra:
$$
2^{18} - 1 = (2^6)^3 - 1^3 = 64^3 - 1 = (64 - 1)(64^2 + 64 + 1) = 63 \\cdot (64^2 + 64 + 1),
$$
tehát osztható $63$-mal.`,
      },
      {
        text: `**c) Oszthatóság 73-mal:** bontsuk először két négyzet különbségére, majd a $2^9 - 1$ tényezőt köbök különbségére ($2^9 = 8^3$):
$$
2^{18} - 1 = (2^9 - 1)(2^9 + 1) = (8^3 - 1)(2^9 + 1) = (8 - 1)(8^2 + 8 + 1)(2^9 + 1) = 7 \\cdot 73 \\cdot (2^9 + 1).
$$
Mivel $73$ szorzótényezőként szerepel és a többi tényező egész, a szám osztható $73$-mal is.`,
      },
    ],
    answer: `a) (i) $7$, (ii) $18$; b) $(a - b)(a + b)(a^2 + ab + b^2)(a^2 - ab + b^2)$; c) a felbontásokból közvetlenül következik a $63$-mal és $73$-mal való oszthatóság.`,
    scoring: [
      'a) (i) Négyzetre emelés és a középső tag ($2$) helyes levonása ($7$): **3 pont**',
      'a) (ii) Köbös azonosság felírása és behelyettesítése ($18$): **4 pont**',
      'b) Első felbontás $(a^3 - b^3)(a^3 + b^3)$ (vagy $(a^2 - b^2)(a^4 + a^2b^2 + b^4)$): **2 pont**',
      'b) Mind a négy irreducibilis tényező hibátlan felírása: **2 pont**',
      'c) Oszthatóság $63$-mal ($64^3 - 1$ felbontása): **2 pont**',
      'c) Oszthatóság $73$-mal ($2^{18} - 1$ felbontása $8^3 - 1 = 7 \\cdot 73$ felhasználásával): **3 pont**',
    ],
  },
];
