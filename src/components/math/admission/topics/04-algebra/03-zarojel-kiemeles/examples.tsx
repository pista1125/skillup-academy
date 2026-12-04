import type { LessonBlock } from '../../../types';
import {
  AreaModelDistributive,
  DistributiveArrows,
  FactoringBridge,
  NestedBracketLayers,
} from './figures';

/**
 * 4.3 Zárójelfelbontás és kiemelés – KIDOLGOZOTT FELADATOK (csak 8. osztályosoknak: '9-osztaly').
 * Minden `basedOn` mezőnek karakterre pontosan egyeznie kell a `theory.tsx` egyik szakaszcímével!
 */
export const zarojelExamples: LessonBlock[] = [
  {
    type: 'exam-focus',
    body: `A 8. osztályos központi felvételin a zárójelfelbontás és a kiemelés önálló feladatként (kifejezés egyszerűsítése, helyettesítési érték kiszámítása, oszthatóság igazolása) és **az egyenletek, szöveges feladatok kötelező első lépéseként** is szerepel. A legtöbb pont a **mínusz előjelek elrontása** miatt megy el — ha ezt az egy területet magabiztossá teszed, az algebrai feladatokban biztos pontokat szerzel.`,
    typicalTasks: [
      'Bontsd fel a zárójeleket, és hozd a legegyszerűbb alakra: 3(2x − 5) − 2[x − (4 − x)]!',
      'Alakítsd szorzattá kiemeléssel a 12x² − 18x és a 7a² + 7a kifejezéseket!',
      'Egyszerűsítsd kiemeléssel a (8x² − 4x) / (4x) törtet, majd számítsd ki az értékét x = 5 esetén!',
    ],
  },

  // ── Alapfeladatok (difficulty: 1) ──────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Zárójelek felbontása plusz és mínusz előjellel',
    difficulty: 1,
    basedOn: 'Előjelek és a zárójelfelbontás alapszabálya',
    problem: `Bontsd fel a zárójeleket és vond össze az egynemű tagokat!
a) $(5x - 3) + (2x + 7)$
b) $(6a - 4) - (2a - 9)$
c) $10 - (3y + 4) - (y - 2)$`,
    steps: [
      {
        text: `**a)** Mindkét zárójel előtt $+$ előjel áll, ezért egyszerűen elhagyhatók:
$$
5x - 3 + 2x + 7 = (5x + 2x) + (-3 + 7) = \\mathbf{7x + 4}
$$`,
      },
      {
        text: `**b)** A második zárójel előtt **mínusz** van, ezért benne a $+2a$-ból $-2a$, a $-9$-ből pedig $+9$ lesz:
$$
6a - 4 - 2a + 9 = (6a - 2a) + (-4 + 9) = \\mathbf{4a + 5}
$$`,
      },
      {
        text: `**c)** Mindkét zárójel előtt mínusz áll, így mindegyik belső tag előjele megfordul:
$$
10 - 3y - 4 - y + 2 = (-3y - y) + (10 - 4 + 2) = \\mathbf{-4y + 8}
$$`,
      },
    ],
    answer: `a) $7x + 4$; b) $4a + 5$; c) $-4y + 8$ (vagy $8 - 4y$).`,
  },
  {
    type: 'example',
    title: 'Szorzás pozitív, negatív és betűs tényezővel',
    difficulty: 1,
    basedOn: 'Szorzás zárójellel (disztributivitás)',
    problem: `Bontsd fel a zárójeleket!
a) $4(3x - 2)$
b) $-3(2x - 5)$
c) $2x(x + 4)$`,
    steps: [
      {
        text: `**a)** A $4$-gyel mindkét tagot megszorozzuk:
$$
4 \\cdot 3x - 4 \\cdot 2 = \\mathbf{12x - 8}
$$`,
      },
      {
        text: `**b)** Figyeljünk a negatív szorzó előjeleire: $(-3) \\cdot 2x = -6x$, és $(-3) \\cdot (-5) = +15$:
$$
-3(2x - 5) = \\mathbf{-6x + 15}
$$`,
        figure: (
          <DistributiveArrows
            multiplier="−3"
            term1="2x"
            term2="− 5"
            result1="−6x"
            result2="+ 15"
            signNote1="− · + = −"
            signNote2="− · − = +"
          />
        ),
      },
      {
        text: `**c)** A $2x$ mindkét taggal szorzódik ($x \\cdot x = x^2$):
$$
2x \\cdot x + 2x \\cdot 4 = \\mathbf{2x^2 + 8x}
$$`,
      },
    ],
    answer: `a) $12x - 8$; b) $-6x + 15$; c) $2x^2 + 8x$.`,
  },
  {
    type: 'example',
    title: 'Kiemelés szám- és betűtényezővel',
    difficulty: 1,
    basedOn: 'Kiemelés közös tényezővel',
    problem: `Alakítsd szorzattá a következő kifejezéseket a legnagyobb közös tényező kiemelésével!
a) $12x + 18$
b) $10a^2 - 15a$
c) $4x^2 + 4x$`,
    steps: [
      {
        text: `**a)** A $12$ és a $18$ legnagyobb közös osztója a $6$ (betű nincs a második tagban):
$$
12x + 18 = 6 \\cdot 2x + 6 \\cdot 3 = \\mathbf{6(2x + 3)}
$$`,
      },
      {
        text: `**b)** Az együtthatók LNKO-ja $\\text{LNKO}(10; 15) = 5$, a közös betűtényező az $a$, így $5a$-t emelünk ki:
$$
10a^2 - 15a = 5a \\cdot 2a - 5a \\cdot 3 = \\mathbf{5a(2a - 3)}
$$`,
        figure: (
          <FactoringBridge
            expandedExpr="10a² − 15a"
            factoredExpr="5a · (2a − 3)"
            gcfLabel="Közös tényező (LNKO): 5a"
            breakdownLeft="5a · 2a"
            breakdownRight="5a · 3"
          />
        ),
      },
      {
        text: `**c)** A közös tényező a $4x$. A második tag teljes egészében kiemelésre kerül, ezért ott $4x : 4x = 1$ marad:
$$
4x^2 + 4x = \\mathbf{4x(x + 1)}
$$`,
      },
    ],
    answer: `a) $6(2x + 3)$; b) $5a(2a - 3)$; c) $4x(x + 1)$.`,
  },

  // ── Közepes feladatok (difficulty: 2) ──────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Több zárójel és törtes szorzók egyszerűsítése',
    difficulty: 2,
    basedOn: 'Szorzás zárójellel (disztributivitás)',
    problem: `Bontsd fel a zárójeleket és vond össze az egynemű tagokat!
a) $3(2x - 1) - 4(x + 2) + 5(1 - x)$
b) $6 \\cdot \\left(\\frac{x}{2} - \\frac{1}{3}\\right) - 4 \\cdot \\left(\\frac{x}{4} + \\frac{3}{2}\\right)$`,
    steps: [
      {
        text: `**a)** Bontsuk fel mindhárom zárójelet figyelmesen (a középsőnél $-4$-gyel szorzunk):
$$
3(2x - 1) - 4(x + 2) + 5(1 - x) = 6x - 3 - 4x - 8 + 5 - 5x
$$
Vonjuk össze az $x$-es és a számtagokat:
$$
(6x - 4x - 5x) + (-3 - 8 + 5) = \\mathbf{-3x - 6}
$$`,
      },
      {
        text: `**b)** Szorozzuk be a zárójelek belsejét az előttük álló egészekkel (a nevezők így kiesnek!):
$$
6 \\cdot \\frac{x}{2} - 6 \\cdot \\frac{1}{3} - 4 \\cdot \\frac{x}{4} - 4 \\cdot \\frac{3}{2} = 3x - 2 - x - 6 = \\mathbf{2x - 8}
$$
*(Gyors ellenőrzés $x = 6$-tal: $6(3 - \\frac{1}{3}) - 4(\\frac{3}{2} + \\frac{3}{2}) = 16 - 12 = 4$, és $2 \\cdot 6 - 8 = 4$. ✓)*`,
      },
    ],
    answer: `a) $-3x - 6$; b) $2x - 8$.`,
  },
  {
    type: 'example',
    title: 'Egymásba ágyazott zárójelek felbontása belülről kifelé',
    difficulty: 2,
    basedOn: 'Egymásba ágyazott zárójelek felbontása',
    problem: `Egyszerűsítsd az alábbi kifejezést:
$$
3x - 2 \\cdot \\left[4x - (2x - 5) + 1\\right]
$$`,
    steps: [
      {
        text: `Először a **legbelső** gömbölyű zárójelet bontjuk fel, ügyelve az előtte álló mínuszra:
$$
-(2x - 5) = -2x + 5
$$`,
      },
      {
        text: `Vonjuk össze a szögletes zárójelen belüli egynemű tagokat:
$$
4x - 2x + 5 + 1 = 2x + 6
$$`,
      },
      {
        text: `Most bontsuk fel a külső zárójelet ($-2$-vel szorozva), majd vonjuk össze a $3x$-szel:
$$
3x - 2(2x + 6) = 3x - 4x - 12 = \\mathbf{-x - 12}
$$
*(Ellenőrzés $x = 3$-mal: $3 \\cdot 3 - 2[12 - (6 - 5) + 1] = 9 - 2 \\cdot 12 = -15$, és $-3 - 12 = -15$. ✓)*`,
        figure: (
          <NestedBracketLayers
            outerPrefix="−2 · [ 4x − "
            innerContent="(2x − 5)"
            outerSuffix="+ 1 ]"
            step1Text="1. lépés (belső): −(2x − 5) = −2x + 5"
            step2Text="2. lépés (belül összevonás): 4x − 2x + 5 + 1 = 2x + 6"
            step3Text="3. lépés (külső + 3x): 3x − 2·(2x + 6) = −x − 12"
          />
        ),
      },
    ],
    answer: `$-x - 12$.`,
  },
  {
    type: 'example',
    title: 'Negatív tényező, több változó és közös zárójeles tényező kiemelése',
    difficulty: 2,
    basedOn: 'Kiemelés közös tényezővel',
    problem: `Alakítsd szorzattá kiemeléssel!
a) $-6x^2 + 15x$ (negatív főegyütthatóval emelj ki!)
b) $12a^2b - 8ab^2 + 4ab$
c) $x(a + 2) - 3(a + 2)$`,
    steps: [
      {
        text: `**a)** Emeljük ki a $-3x$-et, így mindkét belső tag előjele megfordul:
$$
-6x^2 + 15x = \\mathbf{-3x(2x - 5)}
$$
*(Ellenőrzés visszaszorzással: $-3x \\cdot 2x + (-3x) \\cdot (-5) = -6x^2 + 15x$. ✓)*`,
      },
      {
        text: `**b)** Számok LNKO-ja $\\text{LNKO}(12; 8; 4) = 4$; minden tagban szerepel legalább egy $a$ és egy $b$, tehát a közös tényező $4ab$:
$$
12a^2b - 8ab^2 + 4ab = \\mathbf{4ab(3a - 2b + 1)}
$$`,
      },
      {
        text: `**c)** Itt maga az egész $(a + 2)$ zárójeles kifejezés a közös tényező! Emeljük ki elé:
$$
x(a + 2) - 3(a + 2) = \\mathbf{(a + 2)(x - 3)}
$$`,
      },
    ],
    answer: `a) $-3x(2x - 5)$; b) $4ab(3a - 2b + 1)$; c) $(a + 2)(x - 3)$.`,
  },

  // ── Nehéz feladatok (difficulty: 3) ────────────────────────
  { type: 'section', title: 'Nehéz feladatok' },
  {
    type: 'example',
    title: 'Algebrai törtek egyszerűsítése kiemeléssel',
    difficulty: 3,
    basedOn: 'Kifejezések egyszerűsítése és algebrai törtek',
    problem: `Egyszerűsítsd az alábbi kifejezéseket (feltételezve, hogy a nevezők nem nullák)!
a) $\\frac{12x - 18}{6} + \\frac{8x^2 + 4x}{4x}$
b) $\\frac{5(2a - 3) + 15}{5a}$`,
    steps: [
      {
        text: `**a)** Először emeljünk ki mindkét tört számlálójából a nevezővel megegyező (vagy közös) tényezőt:
$$
\\frac{12x - 18}{6} = \\frac{6(2x - 3)}{6} = 2x - 3
$$
$$
\\frac{8x^2 + 4x}{4x} = \\frac{4x(2x + 1)}{4x} = 2x + 1
$$
Ezután adjuk össze a két egyszerűsített alakot:
$$
(2x - 3) + (2x + 1) = \\mathbf{4x - 2}
$$`,
      },
      {
        text: `**b)** Bontsuk fel a számlálóban a zárójelet, és vonjuk össze a tagokat, mielőtt egyszerűsítenénk:
$$
\\frac{10a - 15 + 15}{5a} = \\frac{10a}{5a} = \\mathbf{2}
$$
Érdekes eredmény: a kifejezés értéke minden $a \\neq 0$ esetén pontosan $2$!`,
      },
    ],
    answer: `a) $4x - 2$; b) $2$.`,
  },
  {
    type: 'example',
    title: 'Állandó érték és oszthatóság igazolása átalakítással',
    difficulty: 3,
    basedOn: 'Előjelek és a zárójelfelbontás alapszabálya',
    problem: `a) Mutasd meg zárójelfelbontással, hogy a $3(2n + 5) - 2(3n - 4) + 1$ kifejezés értéke **független** az $n$ változótól, és add meg ezt az állandó értéket!
b) Igazold zárójelfelbontással és kiemeléssel, hogy az $5(2k + 3) - (4k - 9)$ kifejezés értéke **minden** $k$ egész számra osztható $6$-tal!`,
    steps: [
      {
        text: `**a)** Bontsuk fel a zárójeleket, majd vonjuk össze a tagokat:
$$
3(2n + 5) - 2(3n - 4) + 1 = 6n + 15 - 6n + 8 + 1
$$
A $6n$ és a $-6n$ kiejti egymást ($6n - 6n = 0$), így:
$$
15 + 8 + 1 = \\mathbf{24}
$$
Mivel az $n$ kiesett, a kifejezés értéke minden $n$-re $24$.`,
      },
      {
        text: `**b)** Bontsuk fel a zárójeleket:
$$
5(2k + 3) - (4k - 9) = 10k + 15 - 4k + 9 = 6k + 24
$$
Most emeljünk ki $6$-ot:
$$
6k + 24 = \\mathbf{6(k + 4)}
$$
Mivel $k$ egész szám, $k + 4$ is egész szám, így $6(k + 4)$ biztosan $6$-nak a többszöröse, azaz osztható $6$-tal!`,
      },
    ],
    answer: `a) Mindig $24$; b) $6(k + 4)$, ami minden $k \\in \\mathbb{Z}$ esetén osztható $6$-tal.`,
  },
  {
    type: 'example',
    title: 'Téglalap oldalai és kerülete kiemeléssel',
    difficulty: 3,
    basedOn: 'Kiemelés közös tényezővel',
    problem: `Egy téglalap területe $T = 6x^2 + 12x\\text{ cm}^2$ ($x > 0$), egyik oldalának hossza pedig $a = 3x\\text{ cm}$.
a) Fejezd ki a téglalap másik oldalának hosszát ($b$) $x$-szel!
b) Add meg a téglalap kerületét ($K$) zárójel nélküli és szorzat alakban is!`,
    steps: [
      {
        text: `**a)** Mivel a terület $T = a \\cdot b$, emeljük ki a $6x^2 + 12x$ kifejezésből a $3x$ tényezőt:
$$
6x^2 + 12x = 3x \\cdot (2x + 4)
$$
Tehát a másik oldal hossza: $b = \\mathbf{(2x + 4)\\text{ cm}}$.`,
        figure: (
          <AreaModelDistributive
            heightLabel="3x"
            leftWidthLabel="2x"
            rightWidthLabel="4"
            leftAreaLabel="6x²"
            rightAreaLabel="12x"
            formulaLabel="6x² + 12x = 3x·(2x + 4)"
          />
        ),
      },
      {
        text: `**b)** A téglalap kerülete $K = 2(a + b)$:
$$
K = 2 \\cdot \\big(3x + (2x + 4)\\big) = 2(5x + 4) = \\mathbf{10x + 8}\\text{ cm}
$$
*(Kiemelt szorzat alakban: $2(5x + 4)$ cm. Ellenőrzés $x = 2$-re: $T = 24 + 24 = 48$, oldalak $6$ és $8$, kerület $2(6 + 8) = 28 = 10 \\cdot 2 + 8$. ✓)*`,
      },
    ],
    answer: `a) $b = 2x + 4\\text{ cm}$; b) $K = 10x + 8\\text{ cm} = 2(5x + 4)\\text{ cm}$.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'Mínusz előjel vagy negatív szorzó elhagyása a második tagnál',
    wrong: `„$-3(x - 4) = -3x - 12$ és $5 - (x - 2) = 5 - x - 2 = 3 - x$”`,
    why: `Mindkét esetben a zárójel **második** tagjánál elfelejtődött a mínusz-mínusz találkozása ($- \\cdot - = +$).`,
    right: `$-3(x - 4) = -3x + 12$ és $5 - (x - 2) = 5 - x + 2 = 7 - x$.`,
  },
  {
    type: 'mistake',
    title: 'Hiányos kiemelés vagy 0 hagyása teljes tag helyén',
    wrong: `„$8x^2 - 8x = 4(2x^2 - 2x)$” vagy „$8x^2 - 8x = 8x(x - 0)$”`,
    why: `Az első megoldás **nem teljes** (a $2x^2$ és $-2x$ még osztható $2x$-szel!), a másodikban pedig $8x : 8x = 1$ helyett $0$-t írtak, ami visszaszorozva $8x^2$-et adna, nem $8x^2 - 8x$-et.`,
    right: `Teljes kiemeléssel: $8x^2 - 8x = 8x(x - 1)$.`,
  },
  {
    type: 'mistake',
    title: 'Egyszerűsítés összeadásból kiemelés nélkül',
    wrong: `„$\\frac{9x + 6}{3} = 3x + 6$”`,
    why: `Csak az első tagot osztották el 3-mal, a másodikat érintetlenül hagyták — pedig a törtvonal az **egész** számlálót osztja 3-mal!`,
    right: `Kiemelve: $\\frac{9x + 6}{3} = \\frac{3(3x + 2)}{3} = 3x + 2$.`,
  },
  {
    type: 'tip',
    title: 'Az 1 másodperces visszaszorzás- és próbaszám-teszt',
    body: `Kiemelés után **mindig** szorozd vissza fejben a zárójelet — ha az utolsó számjegynél $0$-t hagytál $1$ helyett, azonnal észreveszed, hogy hiányzik egy tag! Zárójelfelbontás után pedig helyettesíts be $x = 2$-t mindkét alakba: ha ugyanaz a szám jön ki, szinte biztosan hibátlan a munkád.`,
  },

  // ── Így jöhet a felvételin (exam-task) ─────────────────────
  { type: 'section', title: 'Így jöhet a felvételin' },
  {
    type: 'exam-task',
    title: 'Zárójelfelbontás és kiemelés a felvételin',
    points: 6,
    problem: `Oldd meg az alábbi algebrai részfeladatokat, és írd le a számolás menetét!
a) Bontsd fel a zárójeleket, és hozd a legegyszerűbb alakra: $4(2x - 3) - 2(x - 5) - (3x + 1)$!
b) Alakítsd teljes szorzattá kiemeléssel:
   1) $12x^2 - 18x$
   2) $-5y^2 + 5y$ (negatív főegyütthatóval emelj ki!)
c) Egyszerűsítsd a kifejezést kiemelés segítségével ($x \\neq 0$):
   $$
   \\frac{8x^2 - 12x}{4x} + \\frac{6x + 9}{3}
   $$`,
    steps: [
      {
        text: `**a)** Bontsuk fel a három zárójelet (ügyelve a $-2$-re és a $-$ előjelre), majd vonjuk össze az egynemű tagokat:
$$
4(2x - 3) - 2(x - 5) - (3x + 1) = 8x - 12 - 2x + 10 - 3x - 1
$$
$$
= (8x - 2x - 3x) + (-12 + 10 - 1) = \\mathbf{3x - 3}
$$`,
      },
      {
        text: `**b)** Teljes kiemeléssel:
1) $\\text{LNKO}(12; 18) = 6$, közös változó $x$: $12x^2 - 18x = \\mathbf{6x(2x - 3)}$.
2) Negatív főegyütthatóval $-5y$-t emelünk ki (vigyázva az $1$-re!): $-5y^2 + 5y = \\mathbf{-5y(y - 1)}$.`,
      },
      {
        text: `**c)** Emeljünk ki a számlálókban, majd egyszerűsítsünk ($x \\neq 0$):
$$
\\frac{4x(2x - 3)}{4x} + \\frac{3(2x + 3)}{3} = (2x - 3) + (2x + 3) = \\mathbf{4x}
$$
*(Ellenőrzés $x = 2$-re: $\\frac{32 - 24}{8} + \\frac{12 + 9}{3} = 1 + 7 = 8 = 4 \\cdot 2$. ✓)*`,
      },
    ],
    answer: `a) $3x - 3$; b) $6x(2x - 3)$ és $-5y(y - 1)$; c) $4x$.`,
    scoring: [
      `a) 2 pont: 1 pont a hibátlan zárójelfelbontásért, 1 pont a helyes összevonásért ($3x - 3$).`,
      `b) 2 pont: 1-1 pont a két teljes kiemelésért ($6x(2x - 3)$ és $-5y(y - 1)$).`,
      `c) 2 pont: 1 pont a két tört számlálójának kiemeléséért és egyszerűsítéséért, 1 pont a $4x$ végeredményért.`,
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik lépésben bizonytalan vagy, nézd át újra az elméleti összefoglalót és az ábrákat!',
  },
];
