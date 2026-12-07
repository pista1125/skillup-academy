import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AbsDistanceLine,
  AbsEquationInequalityLine,
  PeriodicShiftDiagram,
  SqrtTwoConstruction,
  SqrtTwoProofChain,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/** 3.3 Racionális és irracionális számok, abszolútérték – kidolgozott feladatok, tipikus hibák, érettségi minták. */
export const valosSzamokExamples: GradLessonBlock[] = [
  // ── 1. Alapfeladatok ─────────────────────────────────────────
  {
    type: 'section',
    title: 'Alapfeladatok',
  },
  {
    type: 'example',
    title: 'Számok besorolása: racionális vagy irracionális?',
    difficulty: 1,
    basedOn: 'A számhalmazok rendszere és a racionális számok',
    problem: `Válogassuk szét racionális és irracionális számokra az alábbi listát:

$$-5;\\quad \\frac{22}{7};\\quad \\sqrt{16};\\quad \\sqrt{7};\\quad 0{,}\\overline{4};\\quad \\pi;\\quad 0{,}1010010001\\ldots$$`,
    steps: [
      {
        text: `Vizsgáljuk meg először azokat, amelyek egyszerűen két egész hányadosaként írhatók fel: $-5 = \\frac{-5}{1}$ és $\\frac{22}{7}$ egyértelműen **racionálisak**.`,
      },
      {
        text: `A gyökös számoknál ellenőrizzük, hogy négyzetszám van-e a gyökjel alatt: $\\sqrt{16} = 4 \\in \\mathbb{Q}$ (racionális), míg a $7$ nem négyzetszám, ezért $\\sqrt{7}$ **irracionális**.`,
      },
      {
        text: `A tizedes törteknél a szakaszosságot figyeljük: $0{,}\\overline{4} = \\frac{4}{9}$ végtelen **szakaszos**, tehát racionális. A $\\pi$ és a $0{,}1010010001\\ldots$ (ahol minden $1$-es után egyre több $0$ áll, így soha nem ismétlődik blokk) végtelen **nem szakaszos**, ezért irracionálisak.`,
      },
    ],
    answer: `**Racionálisak:** $-5;\\ \\frac{22}{7};\\ \\sqrt{16};\\ 0{,}\\overline{4}$. **Irracionálisak:** $\\sqrt{7};\\ \\pi;\\ 0{,}1010010001\\ldots$`,
  },
  {
    type: 'example',
    title: 'Véges vagy végtelen szakaszos tizedes tört osztás nélkül',
    difficulty: 1,
    basedOn: 'Véges és végtelen szakaszos tizedes törtek',
    problem: `Döntsük el írásbeli osztás és számológép nélkül, hogy az alábbi törtek tizedes alakja véges vagy végtelen szakaszos-e:

$$\\frac{11}{40};\\qquad \\frac{9}{15};\\qquad \\frac{7}{12};\\qquad \\frac{14}{35}$$`,
    steps: [
      {
        text: `**1. lépés: egyszerűsítsünk**, ahol csak lehet!
- $\\frac{11}{40}$ nem egyszerűsíthető; nevezője $40 = 2^3 \\cdot 5$.
- $\\frac{9}{15} = \\frac{3}{5}$; nevezője $5$.
- $\\frac{7}{12}$ nem egyszerűsíthető; nevezője $12 = 2^2 \\cdot 3$.
- $\\frac{14}{35} = \\frac{2}{5}$; nevezője $5$.`,
      },
      {
        text: `**2. lépés: ellenőrizzük a nevező prímtényezőit!** Csak a $2$ és az $5$ megengedett a véges tizedes törthöz:
- $\\frac{11}{40}$: csak $2$ és $5$ $\\Rightarrow$ **véges** ($0{,}275$).
- $\\frac{9}{15} = \\frac{3}{5}$: csak $5$ $\\Rightarrow$ **véges** ($0{,}6$).
- $\\frac{7}{12}$: van benne $3$-as prím $\\Rightarrow$ **végtelen szakaszos** ($0{,}58\\overline{3}$).
- $\\frac{14}{35} = \\frac{2}{5}$: csak $5$ $\\Rightarrow$ **véges** ($0{,}4$).`,
      },
    ],
    answer: `Véges: $\\frac{11}{40},\\ \\frac{9}{15},\\ \\frac{14}{35}$; végtelen szakaszos: $\\frac{7}{12}$.`,
  },
  {
    type: 'example',
    title: 'Abszolútértékes kifejezések kiszámítása',
    difficulty: 1,
    basedOn: 'Az abszolútérték definíciója és jelentése',
    problem: `Számítsuk ki az $A = |-8| - |3 - 7| + |-2 \\cdot 5|$ kifejezés értékét, és írjuk fel abszolútértékjel nélkül a $|2 - \\sqrt{7}|$ számot!`,
    figure: <AbsDistanceLine center={2} dist={3} maxWidth={420} />,
    steps: [
      {
        text: `Először az abszolútértékjeleken belüli műveleteket végezzük el: $3 - 7 = -4$ és $-2 \\cdot 5 = -10$.`,
      },
      {
        text: `Vesszük az abszolútértékeket (minden szám távolsága a $0$-tól): $|-8| = 8$, $|-4| = 4$, $|-10| = 10$. Így $A = 8 - 4 + 10 = 14$.`,
      },
      {
        text: `A $|2 - \\sqrt{7}|$ kifejezésnél hasonlítsuk össze a két tagot: $2 = \\sqrt{4} < \\sqrt{7}$, tehát $2 - \\sqrt{7} < 0$. Negatív szám abszolútértéke az ellentettje, vagyis $|2 - \\sqrt{7}| = -(2 - \\sqrt{7}) = \\sqrt{7} - 2$.`,
      },
    ],
    answer: `$A = 14$, és $|2 - \\sqrt{7}| = \\sqrt{7} - 2$.`,
  },

  // ── 2. Közepes feladatok ─────────────────────────────────────
  {
    type: 'section',
    title: 'Közepes feladatok',
  },
  {
    type: 'example',
    title: 'Különböző alakú valós számok sorba rendezése',
    difficulty: 2,
    basedOn: 'Valós számok összehasonlítása és közelítése',
    problem: `Állítsuk növekvő sorrendbe számológép nélkül a következő pozitív valós számokat:

$$a = 2\\sqrt{6};\\qquad b = 5;\\qquad c = 3\\sqrt{3};\\qquad d = \\frac{24}{5}$$`,
    steps: [
      {
        text: `Mivel mind a négy szám pozitív, a sorrendjük pontosan megegyezik a **négyzeteik** sorrendjével.`,
      },
      {
        text: `Számítsuk ki a négyzeteket:
- $a^2 = (2\\sqrt{6})^2 = 4 \\cdot 6 = 24$,
- $b^2 = 5^2 = 25$,
- $c^2 = (3\\sqrt{3})^2 = 9 \\cdot 3 = 27$,
- $d = \\frac{24}{5} = 4{,}8 \\implies d^2 = 4{,}8^2 = 23{,}04$.`,
      },
      {
        text: `A négyzetek növekvő sorrendje: $23{,}04 < 24 < 25 < 27$, így maguk a számok is ugyanígy rendeződnek.`,
      },
    ],
    answer: `$\\dfrac{24}{5} < 2\\sqrt{6} < 5 < 3\\sqrt{3}$.`,
  },
  {
    type: 'example',
    title: 'Abszolútértékes egyenlet és egyenlőtlenség számegyenesen',
    difficulty: 2,
    basedOn: 'Távolság a számegyenesen: egyenletek és egyenlőtlenségek',
    problem: `Oldjuk meg a valós számok halmazán:
a) $|x - 4| = 3$;
b) $|x + 1| < 4$, és adjuk meg a b) rész **egész** megoldásait is!`,
    figure: <AbsEquationInequalityLine a={-1} r={4} mode="lt" />,
    steps: [
      {
        text: `a) A $|x - 4| = 3$ egyenlet azokat az $x$ számokat keresi, amelyek a $+4$-től pontosan $3$ egységre vannak: $x_1 = 4 - 3 = 1$ és $x_2 = 4 + 3 = 7$.`,
      },
      {
        text: `b) Írjuk át különbség alakba: $|x + 1| = |x - (-1)| < 4$. A középpont $-1$, a sugár $4$, tehát a $-1$-től $4$-nél kisebb távolságra lévő számokat keressük:
$$-1 - 4 < x < -1 + 4 \\iff -5 < x < 3$$`,
      },
      {
        text: `Mivel szigorú egyenlőtlenség ($<$) áll, a végpontok ($-5$ és $3$) **nem** tartoznak bele a megoldásba. A $(-5;\\ 3)$ nyílt intervallum egész számai: $-4;\\ -3;\\ -2;\\ -1;\\ 0;\\ 1;\\ 2$ (összesen $7$ darab).`,
      },
    ],
    answer: `a) $x_1 = 1,\\ x_2 = 7$; b) $x \\in (-5;\\ 3)$, az egész megoldások: $\\{-4; -3; -2; -1; 0; 1; 2\\}$.`,
  },

  // ── 3. Nehezebb feladatok ────────────────────────────────────
  {
    type: 'section',
    title: 'Nehezebb feladatok',
  },
  {
    type: 'example',
    title: 'Gyök alatti teljes négyzetek egyszerűsítése',
    difficulty: 3,
    basedOn: 'Az abszolútérték tulajdonságai és a négyzetgyök',
    problem: `Számítsuk ki pontosan, számológép nélkül a következő kifejezés értékét:

$$K = \\sqrt{(3 - \\sqrt{10})^2} + \\sqrt{(4 - \\sqrt{10})^2}$$`,
    steps: [
      {
        text: `Alkalmazzuk mindkét tagra a $\\sqrt{a^2} = |a|$ azonosságot (soha ne hagyjuk el az abszolútértéket!):
$$K = |3 - \\sqrt{10}| + |4 - \\sqrt{10}|$$`,
      },
      {
        text: `Döntsük el az abszolútértékjeleken belüli kifejezések előjelét! Mivel $9 < 10 < 16$, ezért $3 < \\sqrt{10} < 4$.
- Tehát $3 - \\sqrt{10} < 0 \\implies |3 - \\sqrt{10}| = \\sqrt{10} - 3$.
- És $4 - \\sqrt{10} > 0 \\implies |4 - \\sqrt{10}| = 4 - \\sqrt{10}$.`,
      },
      {
        text: `Adjuk össze a két eredményt:
$$K = (\\sqrt{10} - 3) + (4 - \\sqrt{10}) = 1$$`,
      },
    ],
    answer: `$K = 1$.`,
  },
  {
    type: 'example',
    title: 'Együtthatós abszolútértékes egyenlőtlenség',
    difficulty: 3,
    basedOn: 'Távolság a számegyenesen: egyenletek és egyenlőtlenségek',
    problem: `Oldjuk meg a valós számok halmazán a $|2x - 6| \\ge 4$ egyenlőtlenséget!`,
    figure: <AbsEquationInequalityLine a={3} r={2} mode="ge" />,
    steps: [
      {
        text: `Emeljük ki a $2$-t az abszolútértéken belül a $|a \\cdot b| = |a| \\cdot |b|$ tulajdonsággal:
$$|2(x - 3)| \\ge 4 \\implies 2|x - 3| \\ge 4 \\implies |x - 3| \\ge 2$$`,
      },
      {
        text: `Ez azokat az $x$ számokat jelenti, amelyek a $3$-tól **legalább $2$ egységre** vannak:
$$x \\le 3 - 2 \\quad \\text{vagy} \\quad x \\ge 3 + 2$$`,
      },
      {
        text: `Azaz $x \\le 1$ vagy $x \\ge 5$. A megengedő egyenlőtlenség ($\\ge$) miatt az $1$ és az $5$ is megoldás (tömör karika az ábrán).`,
      },
    ],
    answer: `$x \\in (-\\infty;\\ 1] \\cup [5;\\ +\\infty)$.`,
  },

  // ── 4. Emelt szintű feladatok ────────────────────────────────
  {
    type: 'section',
    levels: EMELT,
    title: 'Emelt szintű feladatok',
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Tiszta és vegyes szakaszos tizedes törtek átírása',
    difficulty: 2,
    basedOn: 'Szakaszos tizedes tört átírása tört alakba',
    problem: `Írjuk fel egyszerűsített közönséges tört alakban az alábbi számokat:
a) $x = 0{,}\\overline{45}$;
b) $y = 1{,}2\\overline{18}$.`,
    figure: <PeriodicShiftDiagram maxWidth={460} />,
    steps: [
      {
        text: `a) A szakasz $2$ jegyű, ezért szorozzuk $x$-et $100$-zal, majd vonjuk ki belőle $x$-et:
$$100x = 45{,}\\overline{45},\\qquad x = 0{,}\\overline{45} \\implies 99x = 45 \\implies x = \\frac{45}{99} = \\frac{5}{11}$$`,
      },
      {
        text: `b) Az $y = 1{,}2\\overline{18}$ vegyes szakaszos: $1$ nem ismétlődő tizedesjegy ($2$) és $2$ jegyű szakasz ($18$). Szorozzuk $10^{1+2} = 1000$-rel és $10^1 = 10$-zel, hogy a tizedesvessző után mindkettőben csak $\\overline{18}$ maradjon:
$$1000y = 1218{,}\\overline{18},\\qquad 10y = 12{,}\\overline{18}$$`,
      },
      {
        text: `Kivonással a végtelen farok kiesik:
$$990y = 1218 - 12 = 1206 \\implies y = \\frac{1206}{990}$$
Egyszerűsítsünk $18$-cal ($1206 = 18 \\cdot 67$, $990 = 18 \\cdot 55$): $y = \\dfrac{67}{55}$.`,
      },
    ],
    answer: `a) $\\dfrac{5}{11}$; b) $\\dfrac{67}{55}$.`,
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'A √3 irracionalitásának indirekt bizonyítása',
    difficulty: 3,
    basedOn: 'A √2 irracionalitásának bizonyítása',
    problem: `Bizonyítsuk be indirekt módon, hogy $\\sqrt{3}$ irracionális szám!`,
    figure: <SqrtTwoProofChain maxWidth={480} />,
    steps: [
      {
        text: `**Indirekt feltevés:** Tegyük fel, hogy $\\sqrt{3}$ racionális, azaz felírható $\\sqrt{3} = \\dfrac{p}{q}$ alakban, ahol $p, q \\in \\mathbb{Z}^+$ és $\\text{lnko}(p;\\ q) = 1$.`,
      },
      {
        text: `Emeljük négyzetre mindkét oldalt és rendezzük át:
$$3 = \\frac{p^2}{q^2} \\implies p^2 = 3q^2$$`,
      },
      {
        text: `Mivel $3 \\mid p^2$ és a $3$ **prímszám**, ezért $3 \\mid p$ is teljesül (ellenkező esetben $p = 3m \\pm 1$ alakú lenne, és $p^2 = 9m^2 \\pm 6m + 1$ nem lenne osztható $3$-mal). Tehát $p = 3k$ valamilyen $k \\in \\mathbb{Z}^+$ egészre.`,
      },
      {
        text: `Helyettesítsük vissza: $(3k)^2 = 3q^2 \\implies 9k^2 = 3q^2 \\implies q^2 = 3k^2$. Ebből ugyanígy következik, hogy $3 \\mid q^2 \\implies 3 \\mid q$.`,
      },
      {
        text: `Így $p$ és $q$ is osztható $3$-mal, ami **ellentmond** az $\\text{lnko}(p;\\ q) = 1$ feltevésnek. Tehát $\\sqrt{3}$ irracionális. $\\blacksquare$`,
      },
    ],
    answer: `Indirekt bizonyítással beláttuk, hogy $\\sqrt{3} \\notin \\mathbb{Q}$.`,
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Racionális vagy irracionális az eredmény?',
    difficulty: 2,
    basedOn: 'Műveletek racionális és irracionális számokkal',
    problem: `Bizonyítsuk be, hogy $2 + 3\\sqrt{2}$ irracionális! Döntsük el továbbá, hogy a $(\\sqrt{5} - 2)(\\sqrt{5} + 2)$ és a $(\\sqrt{2} + \\sqrt{8})^2$ számok racionálisak vagy irracionálisak-e!`,
    steps: [
      {
        text: `**1. $2 + 3\\sqrt{2}$:** Tegyük fel indirekt módon, hogy $2 + 3\\sqrt{2} = r \\in \\mathbb{Q}$. Ekkor $\\sqrt{2} = \\dfrac{r - 2}{3}$. Mivel $\\mathbb{Q}$ zárt a kivonásra és a $3$-mal való osztásra, $\\sqrt{2} \\in \\mathbb{Q}$ adódna, ami ellentmondás. Tehát $2 + 3\\sqrt{2}$ **irracionális**.`,
      },
      {
        text: `**2. $(\\sqrt{5} - 2)(\\sqrt{5} + 2)$:** A nevezetes azonosság szerint $(a - b)(a + b) = a^2 - b^2$:
$$(\\sqrt{5} - 2)(\\sqrt{5} + 2) = (\\sqrt{5})^2 - 2^2 = 5 - 4 = 1 \\in \\mathbb{Q}$$
Két irracionális szám szorzata itt **racionális** lett!`,
      },
      {
        text: `**3. $(\\sqrt{2} + \\sqrt{8})^2$:** Mivel $\\sqrt{8} = 2\\sqrt{2}$, a zárójel belseje $\\sqrt{2} + 2\\sqrt{2} = 3\\sqrt{2}$, így a négyzete $(3\\sqrt{2})^2 = 9 \\cdot 2 = 18 \\in \\mathbb{Q}$ (**racionális**).`,
      },
    ],
    answer: `$2 + 3\\sqrt{2}$ irracionális; $(\\sqrt{5} - 2)(\\sqrt{5} + 2) = 1$ és $(\\sqrt{2} + \\sqrt{8})^2 = 18$ racionálisak.`,
  },
  {
    type: 'example',
    levels: EMELT,
    title: 'Két abszolútértéket tartalmazó egyenlet',
    difficulty: 3,
    basedOn: 'Összetett abszolútértékes feladatok és a háromszög-egyenlőtlenség',
    problem: `Oldjuk meg a valós számok halmazán a $|x + 2| + |x - 4| = 8$ egyenletet!`,
    steps: [
      {
        text: `Keressük meg az abszolútértékek zérushelyeit: $x + 2 = 0 \\Rightarrow x = -2$ és $x - 4 = 0 \\Rightarrow x = 4$. Ezek három intervallumra osztják a számegyenest.`,
      },
      {
        text: `**1. eset ($x < -2$):** Mindkét kifejezés negatív, így:
$$-(x + 2) - (x - 4) = 8 \\implies -2x + 2 = 8 \\implies -2x = 6 \\implies x = -3$$
Mivel $-3 < -2$, ez **valódi megoldás**.`,
      },
      {
        text: `**2. eset ($-2 \\le x < 4$):** Az első nemnegatív, a második negatív:
$$(x + 2) - (x - 4) = 8 \\implies 6 = 8$$
Ellentmondás, ezen az intervallumon **nincs megoldás**.`,
      },
      {
        text: `**3. eset ($x \\ge 4$):** Mindkét kifejezés nemnegatív:
$$(x + 2) + (x - 4) = 8 \\implies 2x - 2 = 8 \\implies 2x = 10 \\implies x = 5$$
Mivel $5 \\ge 4$, ez is **valódi megoldás**. (Geometriai ellenőrzés: a $-2$ és $4$ távolsága $6$; a $8$ ennél $2$-vel több, így mindkét végponttól $1$-et lépünk kifelé: $-3$ és $5$.)`,
      },
    ],
    answer: `$x_1 = -3,\\ x_2 = 5$.`,
  },

  // ── 5. Tipikus hibák ─────────────────────────────────────────
  {
    type: 'section',
    title: 'Tipikus hibák',
  },
  {
    type: 'mistake',
    title: 'A √9 vagy a 22/7 irracionálisnak vélése',
    wrong: `„A $\\sqrt{9}$ gyökjeles, a $\\frac{22}{7}$ pedig a $\\pi$, tehát mindkettő irracionális.”`,
    why: `A gyökjel önmagában nem jelent irracionalitást — előbb mindig el kell végezni a gyökvonást! A $\\frac{22}{7}$ pedig csak egy racionális közelítése a $\\pi$-nek, két egész szám hányadosa.`,
    right: `$\\sqrt{9} = 3 \\in \\mathbb{Q}$ és $\\frac{22}{7} \\in \\mathbb{Q}$ is **racionális** szám. Irracionális például $\\sqrt{7}$ vagy maga a $\\pi$.`,
  },
  {
    type: 'mistake',
    title: 'Az |x| = −x sor félreértése',
    wrong: `„Ha $x < 0$, akkor $|x| = -x$, tehát az abszolútérték negatív is lehet.”`,
    why: `Ha $x$ negatív (pl. $x = -6$), akkor a $-x$ a negatív szám ellentettje, vagyis $-(-6) = +6$, ami pozitív! A mínuszjel itt ellentettképzést jelent, nem negatív előjelet.`,
    right: `Az abszolútérték **minden valós $x$-re nemnegatív** ($|x| \\ge 0$). Ha $x < 0$, akkor $-x > 0$.`,
  },
  {
    type: 'mistake',
    title: 'A √(a²) = a tévedés abszolútérték nélkül',
    wrong: `„A négyzetgyök és a négyzetre emelés kiejti egymást, tehát $\\sqrt{(2 - \\sqrt{5})^2} = 2 - \\sqrt{5}$.”`,
    why: `A négyzetgyök definíció szerint nemnegatív, míg $2 - \\sqrt{5} \\approx -0{,}24 < 0$! Egy pozitív szám nem lehet egyenlő egy negatívval.`,
    right: `Mindig $\\sqrt{a^2} = |a|$! Tehát $\\sqrt{(2 - \\sqrt{5})^2} = |2 - \\sqrt{5}| = \\sqrt{5} - 2$.`,
  },
  {
    type: 'mistake',
    title: '„Két irracionális összege vagy szorzata mindig irracionális”',
    wrong: `„Mivel $\\sqrt{2}$ és $\\sqrt{8}$ is irracionális, a szorzatuk is biztosan irracionális.”`,
    why: `Az irracionális számok halmaza **nem zárt** sem az összeadásra, sem a szorzásra: a gyökös részek kiolthatják egymást, vagy összeszoroztatva négyzetszámot adhatnak.`,
    right: `Ellenpéldák: $\\sqrt{2} \\cdot \\sqrt{8} = \\sqrt{16} = 4 \\in \\mathbb{Q}$, illetve $(3 + \\sqrt{2}) + (5 - \\sqrt{2}) = 8 \\in \\mathbb{Q}$.`,
  },
  {
    type: 'mistake',
    levels: EMELT,
    title: 'Vegyes szakaszos tizedes tört rossz nevezője',
    wrong: `„$0{,}1\\overline{6}$-ban két jegy van a tizedesvessző után, ezért $0{,}1\\overline{6} = \\frac{16}{99}$.”`,
    why: `A $\\frac{16}{99} = 0{,}\\overline{16} = 0{,}161616\\ldots$, itt azonban csak a $6$-os ismétlődik, az $1$-es nem! Vegyes szakaszosnál az előrészt ki kell vonni a számlálóból, és a nevezőbe a nem ismétlődő jegyek miatt $0$ is kerül.`,
    right: `$100x - 10x = 16{,}\\overline{6} - 1{,}\\overline{6} = 15 \\implies x = \\dfrac{15}{90} = \\dfrac{1}{6}$.`,
  },

  // ── 6. Így jöhet az érettségin ───────────────────────────────
  {
    type: 'section',
    title: 'Így jöhet az érettségin',
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű I. rész – Számhalmazok és sorba rendezés',
    points: 4,
    problem: `Adottak a következő valós számok:

$$A = -\\frac{7}{4};\\qquad B = \\sqrt{5};\\qquad C = |1 - \\sqrt{9}|;\\qquad D = 2{,}\\overline{2}$$

a) Melyik szám irracionális közülük?
b) Állítsa növekvő sorrendbe a négy számot!`,
    steps: [
      {
        text: `a) Egyszerűsítsük az egyes számokat: $A = -1{,}75 \\in \\mathbb{Q}$, $C = |1 - 3| = |-2| = 2 \\in \\mathbb{Q}$, $D = 2{,}\\overline{2}$ (végtelen szakaszos, tehát $\\in \\mathbb{Q}$). Egyedül $B = \\sqrt{5}$ **irracionális**, mert $5$ nem négyzetszám.`,
      },
      {
        text: `b) A negatív $A = -1{,}75$ a legkisebb, utána $C = 2$ következik. Már csak $D = 2{,}222\\ldots$ és $B = \\sqrt{5} \\approx 2{,}236$ sorrendjét kell eldönteni: mivel $2{,}23^2 = 4{,}9729 < 5$, ezért $D < 2{,}23 < \\sqrt{5} = B$.`,
      },
    ],
    answer: `a) $B = \\sqrt{5}$; b) $A < C < D < B$.`,
    scoring: [
      `1 pont: $B = \\sqrt{5}$ helyes megnevezése irracionális számként.`,
      `1 pont: $C = |1 - 3| = 2$ helyes kiszámítása.`,
      `1 pont: $B = \\sqrt{5}$ és $D = 2{,}\\overline{2}$ helyes összehasonlítása.`,
      `1 pont: a teljes helyes növekvő sorrend ($A < C < D < B$) megadása.`,
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Hőmérséklet-tartomány és ablakmerevítés',
    points: 12,
    problem: `Egy élelmiszerraktár szabályozója a $T$ (Celsius-fokban mért) hőmérsékletet úgy tartja kordában, hogy teljesüljön a $|T - 18| \\le 2{,}5$ egyenlőtlenség.

a) Írja fel zárt intervallumként a megengedett hőmérséklet-tartományt, és adja meg, hány egész Celsius-fok esik bele!
b) A szomszédos hűtőkamrában a megengedett hőmérséklet a $[-6;\\ 2]$ °C intervallum. Írja fel ezt a feltételt $|T - a| \\le r$ alakú abszolútértékes egyenlőtlenséggel!
c) A raktár falán lévő $1\\ \\text{m}$ oldalú négyzet alakú ablak átlójára merevítőrudat szerelnek. Racionális-e a rúd pontos hossza méterben? Mennyi $3$ darab ilyen rúd pontos, illetve két tizedesjegyre kerekített összhossza?`,
    figure: <SqrtTwoConstruction maxWidth={400} />,
    steps: [
      {
        text: `a) $|T - 18| \\le 2{,}5 \\iff 18 - 2{,}5 \\le T \\le 18 + 2{,}5 \\iff 15{,}5 \\le T \\le 20{,}5$. A zárt intervallum $[15{,}5;\\ 20{,}5]$. A beleeső egész értékek: $16;\\ 17;\\ 18;\\ 19;\\ 20$ — ez **$5$ darab**.`,
      },
      {
        text: `b) A $[-6;\\ 2]$ intervallum középpontja $a = \\dfrac{-6 + 2}{2} = -2$, a sugara (félhossza) $r = \\dfrac{2 - (-6)}{2} = 4$. Így az egyenlőtlenség: $|T - (-2)| \\le 4$, azaz $|T + 2| \\le 4$.`,
      },
      {
        text: `c) Az $1\\ \\text{m}$ oldalú négyzet átlója a Pitagorasz-tétel szerint $\\sqrt{1^2 + 1^2} = \\sqrt{2}\\ \\text{m}$, ami **irracionális** szám. Három rúd pontos összhossza $3\\sqrt{2}\\ \\text{m}$, két tizedesjegyre kerekítve $3 \\cdot 1{,}4142\\ldots \\approx 4{,}24\\ \\text{m}$.`,
      },
    ],
    answer: `a) $[15{,}5;\\ 20{,}5]$ °C, $5$ egész érték; b) $|T + 2| \\le 4$; c) nem racionális ($\\sqrt{2}\\ \\text{m}$), $3$ rúd: $3\\sqrt{2}\\ \\text{m} \\approx 4{,}24\\ \\text{m}$.`,
    scoring: [
      `2 pont: az egyenlőtlenség helyes megoldása ($[15{,}5;\\ 20{,}5]$).`,
      `2 pont: az $5$ egész érték helyes felsorolása és megszámlálása.`,
      `2 pont: a középpont ($a = -2$) és a sugár ($r = 4$) meghatározása.`,
      `2 pont: a $|T + 2| \\le 4$ egyenlőtlenség helyes felírása.`,
      `2 pont: a $\\sqrt{2}$ hossz meghatározása és irracionalitásának felismerése.`,
      `2 pont: a $3\\sqrt{2}\\ \\text{m}$ pontos és $4{,}24\\ \\text{m}$ kerekített összhossz kiszámítása.`,
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű feladat – Szakaszos tizedes törtek és irracionalitás',
    points: 14,
    problem: `a) Írja fel egyszerűsített közönséges tört alakban az $a = 0{,}\\overline{27}$ és a $b = 0{,}4\\overline{16}$ számokat, majd számítsa ki $a + b$ pontos, egyszerűsített tört alakját!
b) Bizonyítsa be, hogy a $\\sqrt{2} + \\sqrt{3}$ szám irracionális! (A bizonyításban felhasználhatja, illetve röviden igazolja is, hogy $\\sqrt{2}$ irracionális.)`,
    steps: [
      {
        text: `a) Az $a = 0{,}\\overline{27}$ tiszta szakaszos törtre: $100a - a = 27 \\implies 99a = 27 \\implies a = \\dfrac{27}{99} = \\dfrac{3}{11}$.`,
      },
      {
        text: `A $b = 0{,}4\\overline{16}$ vegyes szakaszos törtre: $1000b = 416{,}\\overline{16}$ és $10b = 4{,}\\overline{16}$. Kivonással $990b = 412 \\implies b = \\dfrac{412}{990} = \\dfrac{206}{495}$.`,
      },
      {
        text: `Összeadás: $a + b = \\dfrac{3}{11} + \\dfrac{206}{495} = \\dfrac{135 + 206}{495} = \\dfrac{341}{495}$. Mindkettő osztható $11$-gyel ($341 = 11 \\cdot 31$, $495 = 11 \\cdot 45$), így $a + b = \\dfrac{31}{45}$.`,
      },
      {
        text: `b) Indirekt feltevés: legyen $\\sqrt{2} + \\sqrt{3} = r \\in \\mathbb{Q}$. Nyilván $r > 0$. Rendezzük át $\\sqrt{3} = r - \\sqrt{2}$ alakra, és emeljük négyzetre mindkét oldalt:
$$3 = r^2 - 2r\\sqrt{2} + 2 \\implies 2r\\sqrt{2} = r^2 - 1 \\implies \\sqrt{2} = \\frac{r^2 - 1}{2r}$$`,
      },
      {
        text: `Mivel $r \\in \\mathbb{Q}$ és $r \\ne 0$, a jobb oldal racionális szám, így $\\sqrt{2} \\in \\mathbb{Q}$ adódna. Ez ellentmond annak, hogy $\\sqrt{2}$ irracionális (ha $\\sqrt{2} = \\frac{p}{q}$ és $\\text{lnko}(p;q)=1$, akkor $p^2 = 2q^2 \\Rightarrow 2\\mid p \\Rightarrow q^2 = 2k^2 \\Rightarrow 2\\mid q$, ellentmondás). Tehát $\\sqrt{2} + \\sqrt{3}$ irracionális. $\\blacksquare$`,
      },
    ],
    answer: `a) $a = \\dfrac{3}{11}$, $b = \\dfrac{206}{495}$, $a + b = \\dfrac{31}{45}$; b) indirekt bizonyítással $\\sqrt{2} + \\sqrt{3} \\notin \\mathbb{Q}$.`,
    scoring: [
      `2 pont: $a = \\frac{3}{11}$ helyes átírása és egyszerűsítése.`,
      `2 pont: $b = \\frac{206}{495}$ helyes átírása és egyszerűsítése.`,
      `2 pont: az összeg pontos kiszámítása és egyszerűsítése ($\\frac{31}{45}$).`,
      `2 pont: az indirekt feltevés ($\\sqrt{2} + \\sqrt{3} = r \\in \\mathbb{Q}$) és a rendezés felírása.`,
      `3 pont: $\\sqrt{2} = \\frac{r^2 - 1}{2r} \\in \\mathbb{Q}$ levezetése ($r \\ne 0$ megjegyzésével).`,
      `3 pont: $\\sqrt{2} \\notin \\mathbb{Q}$ indirekt igazolása és az ellentmondás kimondása.`,
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű feladat – Több abszolútérték és paraméteres vizsgálat',
    points: 16,
    problem: `a) Oldja meg a valós számok halmazán a $|2x - 3| - |x + 1| = 2$ egyenletet!
b) Határozza meg a $p \\in \\mathbb{R}$ valós paraméter azon értékeit, amelyekre a $|x - 2| + |x + 4| = p$ egyenletnek:
(i) nincs valós megoldása,
(ii) végtelen sok valós megoldása van,
(iii) pontosan két valós megoldása van!`,
    steps: [
      {
        text: `a) A zérushelyek $x = -1$ és $x = 1{,}5$. Három esetre bontjuk a számegyenest:
- **1. eset ($x < -1$):** $-(2x - 3) + (x + 1) = 2 \\implies -x + 4 = 2 \\implies x = 2$. Mivel $2 \\not< -1$, itt nincs megoldás.
- **2. eset ($-1 \\le x < 1{,}5$):** $-(2x - 3) - (x + 1) = 2 \\implies -3x + 2 = 2 \\implies x = 0$. Mivel $-1 \\le 0 < 1{,}5$, $x_1 = 0$ megoldás.
- **3. eset ($x \\ge 1{,}5$):** $(2x - 3) - (x + 1) = 2 \\implies x - 4 = 2 \\implies x = 6$. Mivel $6 \\ge 1{,}5$, $x_2 = 6$ megoldás.`,
      },
      {
        text: `b) A bal oldal az $x$ szám távolságainak összege a $-4$-től és a $2$-től. A háromszög-egyenlőtlenség szerint:
$$|x - 2| + |x + 4| = |2 - x| + |x + 4| \\ge |(2 - x) + (x + 4)| = 6$$`,
      },
      {
        text: `Egyenlőség pontosan akkor áll fenn, ha $(2 - x)(x + 4) \\ge 0$, vagyis $x \\in [-4;\\ 2]$.
- **(i)** Ha $p < 6$, a bal oldal mindig legalább $6$, így **nincs megoldás**.
- **(ii)** Ha $p = 6$, a teljes $[-4;\\ 2]$ zárt intervallum megoldás (**végtelen sok megoldás**).
- **(iii)** Ha $p > 6$, a $[-4;\\ 2]$ intervallumon kívül, a két végponttól $\\frac{p - 6}{2}$ távolságra **pontosan két megoldás** adódik ($x_1 = -1 - \\frac{p}{2}$ és $x_2 = -1 + \\frac{p}{2}$).`,
      },
    ],
    answer: `a) $x_1 = 0,\\ x_2 = 6$; b) (i) $p < 6$, (ii) $p = 6$, (iii) $p > 6$.`,
    scoring: [
      `2 pont: a zérushelyek ($-1$ és $1{,}5$) és a három intervallum helyes meghatározása.`,
      `2 pont: az 1. eset megoldása és $x = 2$ elvetése a feltétel miatt.`,
      `2 pont: a 2. eset helyes megoldása ($x = 0$) és ellenőrzése.`,
      `3 pont: a 3. eset helyes megoldása ($x = 6$), ellenőrzése és a végeredmény összegzése.`,
      `3 pont: a bal oldal minimumának ($6$) igazolása (háromszög-egyenlőtlenséggel vagy esetekre bontással).`,
      `4 pont: a három paraméter-tartomány ($p < 6$, $p = 6$, $p > 6$) helyes megadása és indoklása.`,
    ],
  },
];
