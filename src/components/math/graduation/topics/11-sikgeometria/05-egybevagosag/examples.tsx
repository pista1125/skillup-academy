import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AxialReflectionFigure,
  CongruenceProofFigure,
  RotationFigure,
  SymmetryShapesFigure,
  TriangleCongruenceCasesFigure,
  TwoReflectionsCompositionFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.5 Egybevágósági transzformációk, szimmetria – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan egyezik a `theory.tsx` egyik szakaszcímével!
 */
export const egybevagosagExamples: GradLessonBlock[] = [
  {
    type: 'section',
    title: 'Kidolgozott példák',
  },

  // ── 1. példa (Egybevágóság és egybevágósági transzformációk) ──
  {
    type: 'example',
    title: 'Egybevágó háromszögek megfelelő oldalai, kerülete és területe',
    difficulty: 1,
    basedOn: 'Egybevágóság és egybevágósági transzformációk',
    problem: `Tudjuk, hogy $\\triangle ABC \\cong \\triangle DEF$. Az $ABC$ háromszögben $AB = 6\\text{ cm}$, $BC = 8\\text{ cm}$ és $\\angle ABC = 90^\\circ$. Számítsd ki a $DEF$ háromszög oldalait, kerületét és területét!`,
    steps: [
      {
        text: `Az $ABC$ derékszögű háromszög átfogója Pitagorasz-tétellel:
$$
AC = \\sqrt{AB^2 + BC^2} = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ cm}.
$$`,
      },
      {
        text: `A $\\triangle ABC \\cong \\triangle DEF$ jelölés sorrendje szerint $A \\leftrightarrow D$, $B \\leftrightarrow E$, $C \\leftrightarrow F$, ezért:
$$
DE = AB = 6\\text{ cm}, \\qquad EF = BC = 8\\text{ cm}, \\qquad DF = AC = 10\\text{ cm}.
$$`,
      },
      {
        text: `Az egybevágóság kerület- és területtartó:
$$
K_{DEF} = 6 + 8 + 10 = 24\\text{ cm}, \\qquad T_{DEF} = \\frac{6 \\cdot 8}{2} = 24\\text{ cm}^2.
$$`,
      },
    ],
    answer: `$DE = 6\\text{ cm}$, $EF = 8\\text{ cm}$, $DF = 10\\text{ cm}$; $K = 24\\text{ cm}$, $T = 24\\text{ cm}^2$.`,
  },

  // ── 2. példa (Tengelyes tükrözés) ─────────────────────────────
  {
    type: 'example',
    title: 'Pont tükörképe különböző tengelyekre',
    difficulty: 1,
    basedOn: 'Tengelyes tükrözés',
    problem: `Adott a $P(-2; 5)$ pont. Határozd meg a tükörképét:
a) az $x$-tengelyre,
b) az $y$-tengelyre,
c) az $y = x$ egyenesre,
d) az $x = 3$ egyenesre!`,
    figure: <AxialReflectionFigure maxWidth={400} />,
    steps: [
      {
        text: `**a)** $x$-tengelyre tükrözve az $y$-koordináta előjelet vált: $P_1(-2; -5)$.`,
      },
      {
        text: `**b)** $y$-tengelyre tükrözve az $x$-koordináta előjelet vált: $P_2(2; 5)$.`,
      },
      {
        text: `**c)** Az $y = x$ egyenesre tükrözve a két koordináta helyet cserél: $P_3(5; -2)$.`,
      },
      {
        text: `**d)** Az $x = 3$ függőleges egyenesre tükrözve $x' = 2 \\cdot 3 - (-2) = 8$, az $y$-koordináta változatlan: $P_4(8; 5)$. (Ellenőrzés: $\\dfrac{-2 + 8}{2} = 3$.)`,
      },
    ],
    answer: `a) $(-2; -5)$; b) $(2; 5)$; c) $(5; -2)$; d) $(8; 5)$.`,
  },

  // ── 3. példa (Középpontos tükrözés) ───────────────────────────
  {
    type: 'example',
    title: 'Szakasz középpontos tükörképe adott pontra',
    difficulty: 1,
    basedOn: 'Középpontos tükrözés',
    problem: `Az $A(4; -1)$ és $B(-2; 5)$ végpontú szakaszt középpontosan tükrözzük a $K(1; 3)$ pontra. Határozd meg az $A'$ és $B'$ képpontokat, és ellenőrizd, hogy $A'B' = AB$!`,
    steps: [
      {
        text: `Használjuk a $P'(2x_0 - x;\\; 2y_0 - y)$ képletet $K(1; 3)$-mal:
$$
A'(2 \\cdot 1 - 4;\\; 2 \\cdot 3 - (-1)) = (-2; 7), \\qquad B'(2 \\cdot 1 - (-2);\\; 2 \\cdot 3 - 5) = (4; 1).
$$`,
      },
      {
        text: `Ellenőrizzük a távolságtartást:
$$
AB = \\sqrt{(-2 - 4)^2 + (5 - (-1))^2} = \\sqrt{36 + 36} = 6\\sqrt{2},
$$
$$
A'B' = \\sqrt{(4 - (-2))^2 + (1 - 7)^2} = \\sqrt{36 + 36} = 6\\sqrt{2} = AB.
$$`,
      },
    ],
    answer: `$A'(-2; 7)$, $B'(4; 1)$, és valóban $A'B' = AB = 6\\sqrt{2}$.`,
  },

  // ── 4. példa (Eltolás) ────────────────────────────────────────
  {
    type: 'example',
    title: 'Kör eltolása és eltolásvektor meghatározása',
    difficulty: 1,
    basedOn: 'Eltolás',
    problem: `a) A $K(-3; 4)$ középpontú, $r = 5$ sugarú kört eltoljuk a $\\vec{v}(7; -6)$ vektorral. Add meg a képkör középpontját, sugarát és egyenletét!
b) Melyik $\\vec{u}$ eltolásvektor viszi az $A(2; -3)$ pontot a $B(-1; 5)$ pontba?`,
    steps: [
      {
        text: `**a)** Az eltolás körtartó és távolságtartó, így a sugár változatlanul $r' = 5$, az új középpont pedig:
$$
K'(-3 + 7;\\; 4 + (-6)) = (4; -2).
$$
A képkör egyenlete: $(x - 4)^2 + (y + 2)^2 = 25$.`,
      },
      {
        text: `**b)** Az eltolásvektor a végpont és a kezdőpont különbsége:
$$
\\vec{u} = \\overrightarrow{AB} = (-1 - 2;\\; 5 - (-3)) = (-3; 8).
$$`,
      },
    ],
    answer: `a) $K'(4; -2)$, $r' = 5$, $(x - 4)^2 + (y + 2)^2 = 25$; b) $\\vec{u}(-3; 8)$.`,
  },

  // ── 5. példa (Elforgatás) ─────────────────────────────────────
  {
    type: 'example',
    title: 'Pont elforgatása az origó körül ±90°-kal és 180°-kal',
    difficulty: 2,
    basedOn: 'Elforgatás',
    problem: `Az $A(5; -2)$ pontot elforgatjuk az origó körül:
a) $+90^\\circ$-kal (pozitív, óramutatóval ellentétes irányban),
b) $-90^\\circ$-kal (negatív, óramutatóval egyező irányban),
c) $180^\\circ$-kal.
Add meg a három képpont koordinátáit!`,
    figure: <RotationFigure maxWidth={400} />,
    steps: [
      {
        text: `**a)** $+90^\\circ$-os elforgatásnál $(x; y) \\mapsto (-y; x)$, ezért:
$$
A_1(-(-2);\\; 5) = (2; 5).
$$`,
      },
      {
        text: `**b)** $-90^\\circ$-os elforgatásnál $(x; y) \\mapsto (y; -x)$, ezért:
$$
A_2(-2;\\; -5).
$$`,
      },
      {
        text: `**c)** $180^\\circ$-os elforgatásnál (középpontos tükrözés az origóra) $(x; y) \\mapsto (-x; -y)$, ezért:
$$
A_3(-5;\\; 2).
$$`,
      },
    ],
    answer: `a) $A_1(2; 5)$; b) $A_2(-2; -5)$; c) $A_3(-5; 2)$.`,
  },

  // ── 6. példa (Tengelyesen és középpontosan szimmetrikus alakzatok) ──
  {
    type: 'example',
    title: 'Síkidomok szimmetriatengelyei és szimmetriaközéppontjai',
    difficulty: 1,
    basedOn: 'Tengelyesen és középpontosan szimmetrikus alakzatok',
    problem: `Állapítsd meg az alábbi alakzatokról, hány szimmetriatengelyük van, és középpontosan szimmetrikusak-e:
a) általános paralelogramma,
b) húrtrapéz (nem téglalap),
c) szabályos hatszög,
d) szabályos hétszög!`,
    figure: <SymmetryShapesFigure maxWidth={440} />,
    steps: [
      {
        text: `**a)** Az általános paralelogrammának **0** szimmetriatengelye van, viszont **középpontosan szimmetrikus** az átlók metszéspontjára.`,
      },
      {
        text: `**b)** A húrtrapéznak **1** szimmetriatengelye van (az alapok közös felezőmerőlegese), és **nem** középpontosan szimmetrikus.`,
      },
      {
        text: `**c)** A szabályos hatszögnek ($n = 6$ páros) **6** szimmetriatengelye van (3 szemközti csúcsokon, 3 szemközti oldalfelezőkön át), és **középpontosan szimmetrikus**.`,
      },
      {
        text: `**d)** A szabályos hétszögnek ($n = 7$ páratlan) **7** szimmetriatengelye van, és mivel $7$ páratlan, **nem** középpontosan szimmetrikus.`,
      },
    ],
    answer: `a) 0 tengely, igen; b) 1 tengely, nem; c) 6 tengely, igen; d) 7 tengely, nem.`,
  },

  // ── 7. példa (Háromszögek egybevágóságának alapesetei) ────────
  {
    type: 'example',
    title: 'Egybevágó-e a két háromszög? Három vizsgált eset',
    difficulty: 2,
    basedOn: 'Háromszögek egybevágóságának alapesetei',
    problem: `Az $ABC$ és $DEF$ háromszögekben $AB = DE = 8\\text{ cm}$ és $AC = DF = 5\\text{ cm}$. Döntsd el, hogy **biztosan egybevágó-e** a két háromszög, ha ezen felül még teljesül:
a) $\\angle BAC = \\angle EDF = 42^\\circ$,
b) $\\angle ABC = \\angle DEF = 30^\\circ$,
c) $\\angle ACB = \\angle DFE = 100^\\circ$!`,
    figure: <TriangleCongruenceCasesFigure maxWidth={440} />,
    steps: [
      {
        text: `**a)** A $42^\\circ$-os szög éppen a megadott két oldal ($8\\text{ cm}$ és $5\\text{ cm}$) által **közbezárt szög**, így az **oldal–szög–oldal (o–sz–o)** alapeset alapján **biztosan egybevágók**.`,
      },
      {
        text: `**b)** A $30^\\circ$-os szög a $5\\text{ cm}$-es, tehát a **kisebbik** oldallal szemben fekszik ($5 < 8$). Ez **nem** alapeset: két különböző (egy hegyes- és egy tompaszögű) háromszög is létezik ezekkel az adatokkal, ezért **nem biztosan egybevágók**.`,
      },
      {
        text: `**c)** A $100^\\circ$-os szög a $8\\text{ cm}$-es, vagyis a **nagyobbik** oldallal szemben fekszik ($8 > 5$). A **két oldal és a nagyobbikkal szemközti szög (o–o–sz)** alapeset miatt **biztosan egybevágók**.`,
      },
    ],
    answer: `a) Igen (o–sz–o); b) Nem biztosan (a szög a kisebbik oldallal szemben van); c) Igen (o–o–sz, a nagyobbik oldallal szemben).`,
  },

  // ── 8. példa (EMELT: Irányítástartó és irányításváltó transzformációk) ──
  {
    type: 'example',
    levels: EMELT,
    title: 'Körüljárási irány követése két egymás utáni tükrözésnél',
    difficulty: 2,
    basedOn: 'Irányítástartó és irányításváltó transzformációk',
    problem: `Az $A(0; 0)$, $B(4; 0)$, $C(1; 3)$ csúcsú háromszöget előbb az $y = x$ egyenesre, majd a kapott képet az $x$-tengelyre tükrözzük.
a) Add meg a közbülső $A'B'C'$ és a végső $A''B''C''$ háromszög csúcsait!
b) Hogyan változik a körüljárási irány az egyes lépésekben, és milyen egyetlen transzformációt kaptunk?`,
    steps: [
      {
        text: `**a)** Az $y = x$ egyenesre tükrözve $(x; y) \\mapsto (y; x)$:
$$
A'(0; 0), \\qquad B'(0; 4), \\qquad C'(3; 1).
$$
Ezután az $x$-tengelyre tükrözve $(x; y) \\mapsto (x; -y)$:
$$
A''(0; 0), \\qquad B''(0; -4), \\qquad C''(3; -1).
$$`,
      },
      {
        text: `**b)** Az $ABC$ háromszög pozitív (óramutatóval ellentétes) körüljárású. Az első tükrözés **irányításváltó** ($A'B'C'$ negatív körüljárású), a második tükrözés ismét megfordítja, így $A''B''C''$ újra **pozitív** körüljárású (a kompozíció **irányítástartó**).`,
      },
      {
        text: `A végső hozzárendelés $(x; y) \\mapsto (y; -x)$, amely az origó körüli **$-90^\\circ$-os** (óramutatóval egyező) elforgatás! (Ez egyezik a szabállyal is: az $y = x$ egyenestől az $x$-tengelyig $-45^\\circ$ a szög, ennek kétszerese $-90^\\circ$.)`,
      },
    ],
    answer: `a) $A'(0; 0), B'(0; 4), C'(3; 1)$ és $A''(0; 0), B''(0; -4), C''(3; -1)$; b) irányítástartó, az origó körüli $-90^\\circ$-os elforgatás.`,
  },

  // ── 9. példa (EMELT: Két tengelyes tükrözés egymás után) ──────
  {
    type: 'example',
    levels: EMELT,
    title: 'Két párhuzamos és két metsző tengelyre való tükrözés',
    difficulty: 2,
    basedOn: 'Két tengelyes tükrözés egymás után',
    problem: `Milyen egyetlen transzformációval helyettesíthető az alábbi két-két egymás utáni tengelyes tükrözés?
a) Előbb a $t_1: x = 2$, majd a $t_2: x = 7$ egyenesre tükrözünk.
b) Előbb a $t_1: y = 0$ ($x$-tengely), majd a $t_2: y = \\sqrt{3}\\,x$ egyenesre tükrözünk.`,
    figure: <TwoReflectionsCompositionFigure maxWidth={440} />,
    steps: [
      {
        text: `**a)** A két egyenes párhuzamos, távolságuk $d = 7 - 2 = 5$, és $t_1$-től $t_2$ felé a pozitív $x$-tengely irányába haladunk. Az eredmény **eltolás** a $\\vec{v}(2d; 0) = (10; 0)$ vektorral.
*(Ellenőrzés a $P(2; 0) \\in t_1$ ponttal: $P \\mapsto P_1(2; 0) \\mapsto P_2(2 \\cdot 7 - 2; 0) = (12; 0)$, az elmozdulás valóban $(10; 0)$!)*`,
      },
      {
        text: `**b)** A két egyenes az $O(0; 0)$ origóban metszi egymást. Mivel $\\operatorname{tg} 60^\\circ = \\sqrt{3}$, a $t_1$-től $t_2$-ig mért irányított szög $\\varphi = +60^\\circ$. Ezért az eredmény az **origó körüli $2\\varphi = +120^\\circ$-os elforgatás**.`,
      },
    ],
    answer: `a) Eltolás a $\\vec{v}(10; 0)$ vektorral; b) Az origó körüli $+120^\\circ$-os elforgatás.`,
  },

  // ── 10. példa (EMELT: További transzformáció-kompozíciók) ─────
  {
    type: 'example',
    levels: EMELT,
    title: 'Két középpontos tükrözés egymás után',
    difficulty: 2,
    basedOn: 'További transzformáció-kompozíciók',
    problem: `Egy $P(2; -1)$ pontot előbb az $O_1(-1; 2)$ pontra, majd a kapott pontot az $O_2(3; 5)$ pontra tükrözünk középpontosan.
a) Határozd meg a két egymás utáni tükrözést helyettesítő eltolás vektorát!
b) Számítsd ki a $P_2$ képpontot mindkét módon (lépésenként és az eltolásvektorral is)!`,
    steps: [
      {
        text: `**a)** Két középpontos tükrözés ($O_1$, majd $O_2$) eltolás a $2\\overrightarrow{O_1O_2}$ vektorral:
$$
\\overrightarrow{O_1O_2} = (3 - (-1);\\; 5 - 2) = (4; 3) \\implies \\vec{v} = 2\\overrightarrow{O_1O_2} = (8; 6).
$$`,
      },
      {
        text: `**b)** Az eltolásvektorral azonnal: $P_2(2 + 8;\\; -1 + 6) = (10; 5)$.
Lépésenkénti ellenőrzés:
$$
P_1(2(-1) - 2;\\; 2 \\cdot 2 - (-1)) = (-4; 5), \\qquad P_2(2 \\cdot 3 - (-4);\\; 2 \\cdot 5 - 5) = (10; 5).
$$`,
      },
    ],
    answer: `a) $\\vec{v}(8; 6)$; b) $P_2(10; 5)$.`,
  },

  // ── 11. példa (EMELT: Egybevágóság alkalmazása geometriai bizonyításokban) ──
  {
    type: 'example',
    levels: EMELT,
    title: 'Bizonyítás: a paralelogramma átlói felezik egymást',
    difficulty: 2,
    basedOn: 'Egybevágóság alkalmazása geometriai bizonyításokban',
    problem: `Bizonyítsd be háromszögek egybevágóságának segítségével, hogy egy $ABCD$ paralelogramma $AC$ és $BD$ átlói felezik egymást!`,
    figure: <CongruenceProofFigure maxWidth={400} />,
    steps: [
      {
        text: `Jelölje $O$ az $AC$ és $BD$ átlók metszéspontját! Vizsgáljuk az $AOB$ és a $COD$ háromszögeket.`,
      },
      {
        text: `A paralelogramma tulajdonságai miatt a szemközti $AB$ és $CD$ oldalak párhuzamosak és egyenlő hosszúak:
1. $AB = CD$,
2. $\\angle OAB = \\angle OCD$ (váltószögek az $AB \\parallel CD$ párhuzamosok és az $AC$ szelő miatt),
3. $\\angle OBA = \\angle ODC$ (váltószögek az $AB \\parallel CD$ párhuzamosok és a $BD$ szelő miatt).`,
      },
      {
        text: `A **szög–oldal–szög (sz–o–sz)** alapeset alapján $\\triangle AOB \\cong \\triangle COD$. Az egybevágó háromszögek megfelelő oldalai egyenlők, ezért $AO = CO$ és $BO = DO$, vagyis az átlók felezik egymást.`,
      },
    ],
    answer: `$\\triangle AOB \\cong \\triangle COD$ (sz–o–sz) $\\implies AO = CO$ és $BO = DO$.`,
  },

  // ─────────────────────────────────────────────────────────────
  // Tipikus érettségi hibák (5 db)
  // ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    title: 'Tipikus érettségi hibák',
  },
  {
    type: 'mistake',
    title: 'Három szög egyenlősége ≠ egybevágóság!',
    wrong: `Az $ABC$ és $DEF$ háromszögek szögei egyaránt $50^\\circ, 60^\\circ, 70^\\circ$, tehát $\\triangle ABC \\cong \\triangle DEF$.`,
    why: `A három szög egyenlősége (sz–sz–sz) csak **hasonlóságot** bizonyít! Végtelen sok különböző méretű háromszögnek lehetnek ugyanezek a szögei.`,
    right: `Egybevágósághoz legalább **egy megfelelő oldal** egyenlőségét is igazolni kell (sz–o–sz).`,
  },
  {
    type: 'mistake',
    title: 'Két oldal és a KISEBBikkel szemközti szög',
    wrong: `Két háromszögben két-két oldal $5\\text{ cm}$ és $8\\text{ cm}$, és az $5\\text{ cm}$-es oldallal szemközti szög mindkettőben $30^\\circ$, ezért a két háromszög egybevágó.`,
    why: `A 4. alapeset csak akkor működik, ha a megadott szög a **nagyobbik** oldallal szemben van! A kisebbik oldallal szemközti szögnél a harmadik oldalnak két különböző hossza is lehetséges.`,
    right: `Csak a $8\\text{ cm}$-es (nagyobbik) oldallal szemközti szög, vagy a közbezárt szög egyenlősége biztosítja az egybevágóságot.`,
  },
  {
    type: 'mistake',
    title: 'Paralelogramma tengelyesen szimmetrikusnak vélése',
    wrong: `A paralelogramma átlója szimmetriatengely, tehát a paralelogrammának 2 szimmetriatengelye van.`,
    why: `Ha egy általános paralelogrammát az átlójára tükrözöl, a két rövidebb és hosszabb oldal nem fedi egymást! Az átlók csak **rombusznál** (és négyzetnél) szimmetriatengelyek.`,
    right: `Az általános paralelogrammának **0 szimmetriatengelye** van; viszont **középpontosan szimmetrikus** az átlók metszéspontjára.`,
  },
  {
    type: 'mistake',
    title: 'Két párhuzamos tengelyre tükrözésnél d eltolás 2d helyett',
    wrong: `A $t_1: x = 1$ és $t_2: x = 4$ tengelyek távolsága $3$, ezért a két tükrözés egymás után $3$ egységnyi eltolás.`,
    why: `Már az első és második tükrözés együtt a távolság **kétszeresével** mozdítja el a pontokat! Például $(1; 0) \\xrightarrow{x=1} (1; 0) \\xrightarrow{x=4} (7; 0)$, az elmozdulás $7 - 1 = 6$, nem $3$.`,
    right: `Párhuzamos tengelyeknél az eltolás hossza mindig **$2d$** ($2 \\cdot 3 = 6$ egység, merőlegesen a tengelyekre).`,
  },
  {
    type: 'mistake',
    title: 'Forgatás + és − irányának összekeverése',
    wrong: `A $P(3; 1)$ pontot $+90^\\circ$-kal (pozitív irányban) elforgatjuk az origó körül: az óramutató irányába megyünk, tehát $P'(1; -3)$.`,
    why: `A matematikában a **pozitív** forgásirány az **óramutató járásával ellentétes**, a **negatív** az óramutatóval egyező!`,
    right: `Origó körüli $+90^\\circ$-os elforgatásnál $(x; y) \\mapsto (-y; x)$, tehát $P'(-1; 3)$.`,
  },

  // ─────────────────────────────────────────────────────────────
  // Érettségi feladatok OH-stílusú pontozással (2 KOZEP + 2 EMELT)
  // ─────────────────────────────────────────────────────────────
  {
    type: 'section',
    title: 'Így jöhet az érettségin',
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint I. rész – Pont transzformációi koordináta-rendszerben',
    points: 4,
    problem: `Adott a koordináta-rendszerben az $A(-3; 2)$ pont. Határozd meg a képpontját:
a) az $x$-tengelyre való tengelyes tükrözéskor ($A_1$),
b) az origó körüli $+90^\\circ$-os elforgatáskor ($A_2$),
c) a $K(1; 4)$ pontra való középpontos tükrözéskor ($A_3$)!
d) Milyen messze van $A_3$ az $A$ ponttól (két tizedesjegyre)?`,
    steps: [
      {
        text: `**a)** $x$-tengelyre tükrözve: $A_1(-3; -2)$.`,
      },
      {
        text: `**b)** $+90^\\circ$-os elforgatásnál $(x; y) \\mapsto (-y; x)$: $A_2(-2; -3)$.`,
      },
      {
        text: `**c)** $K(1; 4)$-re középpontosan tükrözve: $A_3(2 \\cdot 1 - (-3);\\; 2 \\cdot 4 - 2) = (5; 6)$.`,
      },
      {
        text: `**d)** $AA_3 = \\sqrt{(5 - (-3))^2 + (6 - 2)^2} = \\sqrt{64 + 16} = \\sqrt{80} = 4\\sqrt{5} \\approx 8{,}94$.`,
      },
    ],
    answer: `a) $A_1(-3; -2)$; b) $A_2(-2; -3)$; c) $A_3(5; 6)$; d) $AA_3 \\approx 8{,}94$.`,
    scoring: [
      'a) $A_1(-3; -2)$ helyes megadása: 1 pont.',
      'b) $A_2(-2; -3)$ helyes megadása: 1 pont.',
      'c) $A_3(5; 6)$ helyes kiszámítása: 1 pont.',
      'd) $AA_3 = \\sqrt{80} \\approx 8{,}94$ kiszámítása: 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint II. rész – Háromszög szimmetriái és transzformációi',
    points: 12,
    problem: `Egy $ABC$ háromszög csúcsai $A(1; 2)$, $B(7; 2)$ és $C(4; 6)$.
a) Számítsd ki a háromszög oldalainak hosszát, igazold, hogy egyenlő szárú, add meg a szimmetriatengelye egyenletét és a területét!
b) Tükrözd az $ABC$ háromszöget az $AB$ oldal $F$ felezőpontjára! Add meg az $A', B', C'$ képpontok koordinátáit, és nevezd meg az $ACBC'$ négyszöget (indoklással)!
c) Told el az $ABC$ háromszöget a $\\vec{v}(-3; 5)$ vektorral! Add meg a kép $A_1B_1C_1$ háromszög csúcsait és kerületét!`,
    steps: [
      {
        text: `**a)** Az oldalak hossza:
$$
AB = 7 - 1 = 6, \\qquad AC = \\sqrt{(4 - 1)^2 + (6 - 2)^2} = \\sqrt{9 + 16} = 5, \\qquad BC = \\sqrt{(4 - 7)^2 + (6 - 2)^2} = \\sqrt{9 + 16} = 5.
$$
Mivel $AC = BC = 5$, a háromszög egyenlő szárú ($AB$ alappal). A szimmetriatengely az $AB$ felezőmerőlegese, amely átmegy $C(4; 6)$-on és $F(4; 2)$-n, egyenlete: $x = 4$. A magasság $m = 6 - 2 = 4$, ezért $T = \\dfrac{6 \\cdot 4}{2} = 12$.`,
      },
      {
        text: `**b)** Az $AB$ felezőpontja $F(4; 2)$. Erre tükrözve:
$$
A'(2 \\cdot 4 - 1;\\; 2 \\cdot 2 - 2) = (7; 2) = B, \\qquad B' = (1; 2) = A, \\qquad C'(2 \\cdot 4 - 4;\\; 2 \\cdot 2 - 6) = (4; -2).
$$
Mivel a középpontos tükrözés távolságtartó, $AC' = BC = 5$ és $BC' = AC = 5$. Tehát az $ACBC'$ négyszög mind a négy oldala $5$ egység hosszú, így **rombusz** (de nem négyzet, mert átlói $AB = 6$ és $CC' = 8$ nem egyenlők).`,
      },
      {
        text: `**c)** A $\\vec{v}(-3; 5)$ vektorral eltolva:
$$
A_1(-2; 7), \\qquad B_1(4; 7), \\qquad C_1(1; 11).
$$
Mivel az eltolás kerülettartó, $K_{A_1B_1C_1} = K_{ABC} = 6 + 5 + 5 = 16$.`,
      },
    ],
    answer: `a) $AB = 6, AC = BC = 5$, tengely: $x = 4$, $T = 12$; b) $A'(7; 2), B'(1; 2), C'(4; -2)$, $ACBC'$ rombusz; c) $A_1(-2; 7), B_1(4; 7), C_1(1; 11)$, $K = 16$.`,
    scoring: [
      'a) A három oldal kiszámítása ($6, 5, 5$) és az egyenlő szárúság megállapítása: 3 pont.',
      'a) A szimmetriatengely egyenlete ($x = 4$) és a terület ($T = 12$): 1 + 1 pont.',
      `b) Az $F(4; 2)$ felezőpont és a három tükörkép ($A', B', C'$) helyes kiszámítása: 2 pont.`,
      'b) A rombusz felismerése és indoklása (négy egyenlő oldal): 2 pont.',
      'c) Az eltolt csúcsok ($A_1, B_1, C_1$) és a kerület ($K = 16$) megadása: 2 + 1 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Egybevágóság és merőlegesség négyzetben',
    points: 14,
    problem: `Az $ABCD$ négyzet $BC$ és $CD$ oldalán kijelöljük az $E$ és $F$ pontokat úgy, hogy $BE = CF$. Jelölje $M$ az $AE$ és $BF$ szakaszok metszéspontját!
a) Bizonyítsd be háromszögek egybevágóságával, hogy $AE = BF$!
b) Bizonyítsd be, hogy $AE \\perp BF$!
c) Ha a négyzet oldala $a = 8\\text{ cm}$ és $BE = 6\\text{ cm}$, számítsd ki az $AE$ és a $BM$ szakaszok hosszát!`,
    steps: [
      {
        text: `**a)** Vizsgáljuk az $ABE$ és a $BCF$ háromszögeket:
- $AB = BC$ (a négyzet oldalai),
- $\\angle ABE = \\angle BCF = 90^\\circ$ (a négyzet szögei),
- $BE = CF$ (feltétel).
Az **oldal–szög–oldal (o–sz–o)** alapeset alapján $\\triangle ABE \\cong \\triangle BCF$, ezért megfelelő átfogóik egyenlők: $AE = BF$.`,
      },
      {
        text: `**b)** Az egybevágóságból $\\angle BAE = \\angle CBF$; jelöljük ezt a szöget $\\alpha$-val! A derékszögű $ABE$ háromszögben $\\angle BEA = 90^\\circ - \\alpha$.
A $BME$ háromszögben a két hegyesszög összege:
$$
\\angle MBE + \\angle MEB = \\alpha + (90^\\circ - \\alpha) = 90^\\circ \\implies \\angle BME = 180^\\circ - 90^\\circ = 90^\\circ,
$$
tehát $AE \\perp BF$. *(Alternatív bizonyítás: a négyzet középpontja körüli $+90^\\circ$-os elforgatás $AE$-t $BF$-be viszi.)*`,
      },
      {
        text: `**c)** Az $ABE$ derékszögű háromszögben Pitagorasz-tétellel:
$$
AE = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10\\text{ cm}.
$$
Mivel $BM \\perp AE$, a $BM$ szakasz az $ABE$ derékszögű háromszög átfogóhoz tartozó magassága. A terület kétféle felírásából:
$$
\\frac{AB \\cdot BE}{2} = \\frac{AE \\cdot BM}{2} \\implies BM = \\frac{8 \\cdot 6}{10} = 4{,}8\\text{ cm}.
$$`,
      },
    ],
    answer: `a) $\\triangle ABE \\cong \\triangle BCF$ (o–sz–o) $\\implies AE = BF$; b) $\\angle BME = 90^\\circ$; c) $AE = 10\\text{ cm}$, $BM = 4{,}8\\text{ cm}$.`,
    scoring: [
      'a) A három egyenlő adat ($AB = BC$, $90^\\circ$, $BE = CF$) kiemelése: 2 pont.',
      'a) Az o–sz–o alapeset megnevezése és $AE = BF$ levezetése: 2 pont.',
      'b) $\\angle BAE = \\angle CBF = \\alpha$ és $\\angle BEA = 90^\\circ - \\alpha$ felismerése: 3 pont.',
      'b) $\\angle BME = 90^\\circ$ indoklása (vagy $+90^\\circ$-os elforgatásos bizonyítás): 2 pont.',
      'c) $AE = 10\\text{ cm}$ kiszámítása: 2 pont.',
      'c) $BM$ felismerése magasságként és kiszámítása ($4{,}8\\text{ cm}$): 3 pont.',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Transzformációk kompozíciója koordináta-rendszerben',
    points: 16,
    problem: `A derékszögű koordináta-rendszerben adott a $t_1: y = 1$, a $t_2: y = 5$ és a $t_3: x = 4$ egyenes, valamint a $P(2; 0)$ pont.
a) Határozd meg $P$ képét ($P_2$), ha előbb $t_1$-re, majd $t_2$-re tükrözzük! Milyen egyetlen transzformációval egyenértékű ez a kompozíció?
b) Határozd meg $P$ képét ($Q_2$), ha előbb $t_2$-re, majd $t_3$-ra tükrözzük! Milyen egyetlen transzformációt kaptunk?
c) Egy másik feladatban előbb az $O_1(1; 2)$, majd az $O_2(4; 0)$ pontra tükrözünk középpontosan. Milyen eltolásvektort kapunk?
d) Keress olyan $t_4$ egyenest ($t_4 \\parallel t_3$), amelyre $t_3$ után tükrözve a $P(2; 0)$ pont a $(6; 0)$ pontba kerül!`,
    steps: [
      {
        text: `**a)** $t_1 \\parallel t_2$, távolságuk $d = 5 - 1 = 4$, és $t_1$-től $t_2$ felé a pozitív $y$-irányba haladunk. A kompozíció **eltolás** a $\\vec{v}(0; 2d) = (0; 8)$ vektorral.
Lépésenként: $P(2; 0) \\xrightarrow{y=1} P_1(2; 2) \\xrightarrow{y=5} P_2(2; 8)$, ami valóban $(2; 0 + 8)$.`,
      },
      {
        text: `**b)** A $t_2: y = 5$ és $t_3: x = 4$ egyenesek merőlegesek ($\\varphi = 90^\\circ$) és az $M(4; 5)$ pontban metszik egymást. Ezért a két tükrözés kompozíciója az **$M(4; 5)$ pontra való középpontos tükrözés** ($180^\\circ$-os elforgatás).
Lépésenként: $P(2; 0) \\xrightarrow{y=5} Q_1(2; 10) \\xrightarrow{x=4} Q_2(6; 10)$. (Ellenőrzés: $2 \\cdot 4 - 2 = 6$, $2 \\cdot 5 - 0 = 10$.)`,
      },
      {
        text: `**c)** Két középpontos tükrözés ($O_1$, majd $O_2$) eltolás a $2\\overrightarrow{O_1O_2}$ vektorral:
$$
\\vec{u} = 2(4 - 1;\\; 0 - 2) = 2(3; -2) = (6; -4).
$$`,
      },
      {
        text: `**d)** Mivel $t_4 \\parallel t_3$, a $t_4$ egyenlete $x = c$ alakú, a két tükrözés pedig eltolás a $(2(c - 4);\\; 0)$ vektorral. Azt szeretnénk, hogy $P(2; 0)$ a $(6; 0)$ pontba jusson, tehát az eltolás $+4$:
$$
2(c - 4) = 4 \\implies c - 4 = 2 \\implies c = 6, \\qquad \\text{azaz } t_4: x = 6.
$$
*(Ellenőrzés: $P(2; 0) \\xrightarrow{x=4} (6; 0) \\xrightarrow{x=6} (6; 0)$.)*`,
      },
    ],
    answer: `a) $P_2(2; 8)$, eltolás $\\vec{v}(0; 8)$-cal; b) $Q_2(6; 10)$, középpontos tükrözés $M(4; 5)$-re; c) $\\vec{u}(6; -4)$; d) $t_4: x = 6$.`,
    scoring: [
      'a) $P_1(2; 2)$ és $P_2(2; 8)$ helyes meghatározása: 2 pont.',
      'a) Az eltolás és a $\\vec{v}(0; 8)$ ($2d$) vektor felismerése: 2 pont.',
      'b) $Q_1(2; 10)$ és $Q_2(6; 10)$ meghatározása: 2 pont.',
      'b) Az $M(4; 5)$-re való középpontos tükrözés (merőleges tengelyek) azonosítása: 2 pont.',
      'c) A $2\\overrightarrow{O_1O_2} = (6; -4)$ eltolásvektor kiszámítása: 4 pont.',
      'd) A $2(c - 4) = 4$ egyenlet felírása és $t_4: x = 6$ megadása: 4 pont.',
    ],
  },
  {
    type: 'link',
    target: 'theory',
    body: 'Ha valamelyik transzformáció tulajdonságát vagy egybevágósági alapesetet felelevenítenéd, ugorj vissza a **Tananyag** fülre!',
  },
];
