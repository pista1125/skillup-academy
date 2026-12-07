import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CommonBaseTree,
  IrrationalPowerApprox,
  PermanenceLadder,
  RationalPowerBridge,
  SignComparison,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 4.1 Hatványozás és azonosságai – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` mező pontosan egyezik a `theory.tsx` egyik szakaszcímével!
 */
export const hatvanyozasExamples: GradLessonBlock[] = [
  {
    type: 'text',
    body: `Az alábbi **11 kidolgozott példa** végigkíséri az elmélet minden szakaszát az alapvető előjelszabályoktól az emelt szintű bizonyításokig és összehasonlításokig. Utána az **5 leggyakoribb érettségi hiba**, végül **4 pontozott érettségi feladat** következik.`,
  },

  // ── 11 kidolgozott példa ───────────────────────────────────
  {
    type: 'example',
    title: 'Előjelek és zárójelek egy kifejezésben',
    difficulty: 1,
    basedOn: 'Előjel és zárójel: (−a)ⁿ és −aⁿ különbsége',
    problem: `Számítsd ki a következő kifejezés értékét:
$$A = (-2)^4 - 2^4 + (-3)^3 - (-1)^{2025}$$`,
    figure: <SignComparison />,
    steps: [
      { text: 'Határozzuk meg külön-külön minden hatvány értékét, figyelve a zárójelekre:' },
      { text: '$(-2)^4 = +16$ (páros kitevő, a mínusz a zárójelen belül van).' },
      { text: '$2^4 = 16$, így $-2^4 = -16$ (a mínusz a hatvány előtt áll).' },
      { text: '$(-3)^3 = -27$ (páratlan kitevő), és $(-1)^{2025} = -1$ (mert $2025$ páratlan).' },
      { text: 'Helyettesítsük vissza az előjelekre ügyelve: $A = 16 - 16 + (-27) - (-1) = 0 - 27 + 1 = -26$.' },
    ],
    answer: '$A = -26$',
  },
  {
    type: 'example',
    title: 'Nulla és negatív egész kitevők kiszámítása',
    difficulty: 1,
    basedOn: 'Nulla és negatív egész kitevő',
    problem: `Számítsd ki a pontos értéket:
$$B = 5^0 + 2^{-3} - \\left(\\frac{2}{3}\\right)^{-2} + (-4)^{-1}$$`,
    figure: <PermanenceLadder />,
    steps: [
      { text: '$5^0 = 1$, és $2^{-3} = \\dfrac{1}{2^3} = \\dfrac{1}{8}$.' },
      { text: '$\\left(\\dfrac{2}{3}\\right)^{-2} = \\left(\\dfrac{3}{2}\\right)^2 = \\dfrac{9}{4}$.' },
      { text: '$(-4)^{-1} = \\dfrac{1}{-4} = -\\dfrac{1}{4}$.' },
      { text: 'Hozzuk közös nevezőre ($8$-ra): $B = 1 + \\dfrac{1}{8} - \\dfrac{9}{4} - \\dfrac{1}{4} = \\dfrac{8 + 1 - 18 - 2}{8} = -\\dfrac{11}{8}$.' },
    ],
    answer: '$B = -\\dfrac{11}{8} = -1{,}375$',
  },
  {
    type: 'example',
    title: 'Az öt azonosság alkalmazása betűs kifejezésre',
    difficulty: 1,
    basedOn: 'A hatványozás öt azonossága',
    problem: `Egyszerűsítsd a következő kifejezést ($a, b \\ne 0$):
$$K = \\frac{(a^3 \\cdot b^{-2})^2 \\cdot a^{-4}}{a^2 \\cdot (b^{-1})^3}$$`,
    steps: [
      { text: 'Bontsuk fel a zárójeleket a $(xy)^n = x^n y^n$ és $(x^m)^n = x^{mn}$ azonosságokkal:' },
      { text: 'Számláló: $(a^3)^2 \\cdot (b^{-2})^2 \\cdot a^{-4} = a^6 \\cdot b^{-4} \\cdot a^{-4} = a^{6-4} \\cdot b^{-4} = a^2 b^{-4}$.' },
      { text: 'Nevező: $a^2 \\cdot b^{(-1)\\cdot 3} = a^2 b^{-3}$.' },
      { text: 'Osszuk el az azonos alapú hatványokat: $K = a^{2-2} \\cdot b^{-4 - (-3)} = a^0 \\cdot b^{-1} = 1 \\cdot \\dfrac{1}{b} = \\dfrac{1}{b}$.' },
    ],
    answer: '$K = b^{-1} = \\dfrac{1}{b}$',
  },
  {
    type: 'example',
    title: 'Racionális kitevőjű hatványok kiszámítása',
    difficulty: 1,
    basedOn: 'Racionális kitevőjű hatvány és gyökök',
    problem: `Számítsd ki számológép nélkül:
$$C = 27^{2/3} + 16^{-3/4} - 0{,}25^{-1/2}$$`,
    figure: <RationalPowerBridge />,
    steps: [
      { text: 'Mindig gyökvonással kezdjünk, ha lehet: $27^{2/3} = (\\sqrt[3]{27})^2 = 3^2 = 9$.' },
      { text: '$16^{-3/4} = \\dfrac{1}{16^{3/4}} = \\dfrac{1}{(\\sqrt[4]{16})^3} = \\dfrac{1}{2^3} = \\dfrac{1}{8}$.' },
      { text: '$0{,}25 = \\dfrac{1}{4}$, így $0{,}25^{-1/2} = \\left(\\dfrac{1}{4}\\right)^{-1/2} = 4^{1/2} = \\sqrt{4} = 2$.' },
      { text: 'Összevonva: $C = 9 + \\dfrac{1}{8} - 2 = 7 + \\dfrac{1}{8} = \\dfrac{57}{8} = 7{,}125$.' },
    ],
    answer: '$C = \\dfrac{57}{8} = 7{,}125$',
  },
  {
    type: 'example',
    title: 'Közös alapra hozás és összevonás',
    difficulty: 2,
    basedOn: 'Közös alapra hozás és kifejezések egyszerűsítése',
    problem: `Írd fel egyetlen $2$-es alapú hatványként, majd számítsd ki az értékét:
$$D = \\frac{8^5 \\cdot 0{,}5^{-4}}{16^3 \\cdot \\sqrt{2}^4}$$`,
    figure: <CommonBaseTree />,
    steps: [
      { text: 'Írjunk át minden tényezőt $2$-es alapra: $8 = 2^3$, $0{,}5 = 2^{-1}$, $16 = 2^4$, $\\sqrt{2} = 2^{1/2}$.' },
      { text: 'Számláló: $(2^3)^5 \\cdot (2^{-1})^{-4} = 2^{15} \\cdot 2^4 = 2^{19}$.' },
      { text: 'Nevező: $(2^4)^3 \\cdot (2^{1/2})^4 = 2^{12} \\cdot 2^2 = 2^{14}$.' },
      { text: 'Osztás: $D = \\dfrac{2^{19}}{2^{14}} = 2^{19 - 14} = 2^5 = 32$.' },
    ],
    answer: '$D = 2^5 = 32$',
  },
  {
    type: 'example',
    title: 'Kiemelés azonos alapú hatványok összegéből',
    difficulty: 2,
    basedOn: 'Közös alapra hozás és kifejezések egyszerűsítése',
    problem: `Egyszerűsítsd a következő törtet ($n \\in \\mathbb{R}$):
$$E = \\frac{3^{n+2} + 3^{n+1} - 3^n}{3^{n-1} \\cdot 11}$$`,
    steps: [
      { text: 'A számlálóban összeadás és kivonás van, ezért emeljük ki a legkisebb kitevőjű hatványt, a $3^n$-t:' },
      { text: '$3^{n+2} + 3^{n+1} - 3^n = 3^n \\cdot (3^2 + 3^1 - 1) = 3^n \\cdot (9 + 3 - 1) = 11 \\cdot 3^n$.' },
      { text: 'Helyettesítsük vissza a törtbe és egyszerűsítsünk $11$-gyel: $E = \\dfrac{11 \\cdot 3^n}{3^{n-1} \\cdot 11} = \\dfrac{3^n}{3^{n-1}}$.' },
      { text: 'Azonos alapú osztással: $E = 3^{n - (n-1)} = 3^1 = 3$. (Az eredmény $n$-től független!)' },
    ],
    answer: '$E = 3$',
  },
  {
    type: 'example',
    title: 'Értelmezési tartomány meghatározása',
    difficulty: 2,
    basedOn: 'Értelmezési tartomány: mikor kell pozitív alap?',
    problem: `Határozd meg a következő kifejezés értelmezési tartományát a valós számok halmazán:
$$f(x) = (2x - 6)^{-1/3} + (5 - x)^0$$`,
    steps: [
      { text: 'Vizsgáljuk külön-külön a két tag feltételét!' },
      { text: 'Az első tagban negatív tört kitevő ($-\\frac{1}{3}$) szerepel, ezért az alapnak szigorúan pozitívnak kell lennie: $2x - 6 > 0 \\iff x > 3$.' },
      { text: 'A második tagban nulla a kitevő, ezért az alap nem lehet nulla: $5 - x \\ne 0 \\iff x \\ne 5$.' },
      { text: 'A két feltétel együttesen: $x > 3$ és $x \\ne 5$, azaz $D_f = ]3;\\ 5[ \\cup ]5;\\ +\\infty[$.' },
    ],
    answer: '$D_f = ]3;\\ +\\infty[ \\setminus \\{5\\}$',
  },
  {
    type: 'example',
    title: 'A negatív kitevő definíciójának indoklása permanencia-elvvel',
    difficulty: 2,
    levels: EMELT,
    basedOn: 'A permanencia-elv és a kiterjesztés indoklása',
    problem: `Indokold meg a permanencia-elv segítségével, hogy $a \\ne 0$ és $n \\in \\mathbb{N}^+$ esetén miért csak az $a^0 = 1$ és $a^{-n} = \\dfrac{1}{a^n}$ definíció fogadható el, ha meg akarjuk őrizni az $a^m \\cdot a^n = a^{m+n}$ azonosságot!`,
    steps: [
      { text: 'Legyen $a \\ne 0$ és $k \\in \\mathbb{N}^+$ (erre $a^k$ már definiált, és mivel $a \\ne 0$, biztosan $a^k \\ne 0$).' },
      { text: 'Alkalmazzuk az $a^m \\cdot a^n = a^{m+n}$ azonosságot $m = k$ és $n = 0$ választással: $a^k \\cdot a^0 = a^{k+0} = a^k$.' },
      { text: 'Mindkét oldalt osztva az $a^k \\ne 0$ számmal kapjuk: $a^0 = \\dfrac{a^k}{a^k} = 1$.' },
      { text: 'Most válasszuk $m = n \\in \\mathbb{N}^+$ és a másik kitevő legyen $-n$: $a^n \\cdot a^{-n} = a^{n + (-n)} = a^0 = 1$.' },
      { text: 'Osztva $a^n \\ne 0$-val egyértelműen adódik: $a^{-n} = \\dfrac{1}{a^n}$.' },
    ],
    answer: 'Az $a^m \\cdot a^n = a^{m+n}$ azonosság megőrzése egyértelműen kikényszeríti az $a^0 = 1$ és $a^{-n} = \\dfrac{1}{a^n}$ definíciókat ($a \\ne 0$).',
  },
  {
    type: 'example',
    title: 'A hatvány hatványa azonosság bizonyítása racionális kitevőkre',
    difficulty: 3,
    levels: EMELT,
    basedOn: 'A hatványazonosságok bizonyítása',
    problem: `Bizonyítsd be, hogy minden $a > 0$ és $r, s \\in \\mathbb{Q}$ esetén $(a^r)^s = a^{r \\cdot s}$ (feltételezve, hogy egész kitevőkre az azonosság már ismert)!`,
    steps: [
      { text: 'Írjuk fel a racionális kitevőket egész számlálóval és pozitív egész nevezővel: $r = \\dfrac{p}{q}$ és $s = \\dfrac{u}{v}$, ahol $p, u \\in \\mathbb{Z}$ és $q, v \\in \\mathbb{N}^+$.' },
      { text: 'A bal oldal $B = \\left(a^{p/q}\\right)^{u/v} > 0$, a jobb oldal $J = a^{(pu)/(qv)} > 0$. Mivel mindkét oldal pozitív és $qv \\in \\mathbb{N}^+$, elegendő megmutatni, hogy $B^{qv} = J^{qv}$.' },
      { text: 'Emeljük a bal oldalt $qv$-edik hatványra: $B^{qv} = \\left(\\left(\\left(a^{p/q}\\right)^{u/v}\\right)^v\\right)^q = \\left(\\left(a^{p/q}\\right)^u\\right)^q = \\left(\\left(a^{p/q}\\right)^q\\right)^u = (a^p)^u = a^{pu}$.' },
      { text: 'A jobb oldal $qv$-edik hatványa: $J^{qv} = \\left(a^{(pu)/(qv)}\\right)^{qv} = a^{pu}$.' },
      { text: 'Mivel $B > 0$, $J > 0$ és $B^{qv} = J^{qv}$, következik, hogy $B = J$, azaz $(a^r)^s = a^{rs}$.' },
    ],
    answer: 'Az állítás $qv$-edik hatványra emeléssel és a pozitív számok gyökének egyértelműségével igazolt.',
  },
  {
    type: 'example',
    title: 'Irracionális kitevőjű hatványok becslése és számítása',
    difficulty: 2,
    levels: EMELT,
    basedOn: 'Irracionális kitevő szemléletesen',
    problem: `a) Számítsd ki pontosan: $M = \\left(4^{\\sqrt{3}}\\right)^{\\sqrt{12}} \\cdot 8^{-4}$.
b) Döntsd el számológép nélkül, melyik nagyobb: $2^{\\sqrt{5}}$ vagy $4^{1{,}1}$!`,
    figure: <IrrationalPowerApprox />,
    steps: [
      { text: 'a) Alkalmazzuk a hatvány hatványa azonosságot: $\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$, így $\\left(4^{\\sqrt{3}}\\right)^{\\sqrt{12}} = 4^6 = (2^2)^6 = 2^{12}$.' },
      { text: 'Másrészt $8^{-4} = (2^3)^{-4} = 2^{-12}$, tehát $M = 2^{12} \\cdot 2^{-12} = 2^0 = 1$.' },
      { text: 'b) Hozzuk közös $2$-es alapra: $4^{1{,}1} = (2^2)^{1{,}1} = 2^{2{,}2}$.' },
      { text: 'Mivel az alap $2 > 1$, a nagyobb kitevőhöz tartozik a nagyobb hatvány. Hasonlítsuk össze $\\sqrt{5}$-öt és $2{,}2$-t négyzetre emeléssel: $(\\sqrt{5})^2 = 5$, míg $2{,}2^2 = 4{,}84$.' },
      { text: 'Mivel $5 > 4{,}84$, ezért $\\sqrt{5} > 2{,}2$, amiből $2^{\\sqrt{5}} > 2^{2{,}2} = 4^{1{,}1}$.' },
    ],
    answer: 'a) $M = 1$;   b) $2^{\\sqrt{5}} > 4^{1{,}1}$.',
  },
  {
    type: 'example',
    title: 'Tört kitevős tört egyszerűsítése és nagy hatványok összehasonlítása',
    difficulty: 3,
    levels: EMELT,
    basedOn: 'Összetett egyszerűsítések és hatványok összehasonlítása',
    problem: `a) Egyszerűsítsd ($a, b > 0,\\ a \\ne b$): $T = \\dfrac{a^{3/2} - b^{3/2}}{a - b} - \\dfrac{a^{1/2} b^{1/2}}{a^{1/2} + b^{1/2}}$.
b) Rendezd növekvő sorrendbe számológép nélkül: $2^{300}$, $3^{200}$, $5^{100}$!`,
    steps: [
      { text: 'a) Vezessük be az $x = a^{1/2} > 0$ és $y = b^{1/2} > 0$ ($x \\ne y$) jelölést! Ekkor $a = x^2$, $b = y^2$, $a^{3/2} = x^3$, $b^{3/2} = y^3$.' },
      { text: 'A kifejezés: $T = \\dfrac{x^3 - y^3}{x^2 - y^2} - \\dfrac{xy}{x + y} = \\dfrac{(x - y)(x^2 + xy + y^2)}{(x - y)(x + y)} - \\dfrac{xy}{x + y}$.' },
      { text: 'Egyszerűsítve $(x - y) \\ne 0$-val és összevonva a közös nevezős törteket: $T = \\dfrac{x^2 + xy + y^2 - xy}{x + y} = \\dfrac{x^2 + y^2}{x + y} = \\dfrac{a + b}{a^{1/2} + b^{1/2}}$.' },
      { text: 'b) A kitevők ($300, 200, 100$) legnagyobb közös osztója $100$. Hozzuk közös $100$-as kitevőre:' },
      { text: '$2^{300} = (2^3)^{100} = 8^{100}$, $3^{200} = (3^2)^{100} = 9^{100}$, $5^{100} = 5^{100}$. Mivel $5 < 8 < 9$, a sorrend: $5^{100} < 2^{300} < 3^{200}$.' },
    ],
    answer: 'a) $T = \\dfrac{a + b}{\\sqrt{a} + \\sqrt{b}}$;   b) $5^{100} < 2^{300} < 3^{200}$.',
  },

  // ── 5 tipikus hiba ─────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Zárójel nélküli negatív alap (−3² vs. (−3)²)',
    wrong: '$-3^2 = (-3) \\cdot (-3) = 9$',
    why: 'A hatványozás magasabb rendű művelet, mint az előjel-váltás! Zárójel hiányában a kitevő csak a $3$-ra vonatkozik, a mínusz jel előtte marad.',
    right: '$-3^2 = -(3^2) = -9$, míg $(-3)^2 = (-3) \\cdot (-3) = +9$.',
  },
  {
    type: 'mistake',
    title: 'A negatív kitevő nem negatív szám',
    wrong: '$2^{-3} = -8$ vagy $2^{-3} = -6$',
    why: 'A negatív kitevő **reciprokot** jelent, nem ellentettet és nem szorzást! Pozitív alap bármilyen hatványa pozitív marad.',
    right: '$2^{-3} = \\dfrac{1}{2^3} = \\dfrac{1}{8}$.',
  },
  {
    type: 'mistake',
    title: 'Összeg hatványa nem a hatványok összege',
    wrong: '$(a + b)^2 = a^2 + b^2$ vagy $(2 + 3)^{-1} = 2^{-1} + 3^{-1}$',
    why: 'A hatványozás a szorzásra és osztásra disztributív, az összeadásra és kivonásra **nem**! Ellenőrzés: $(2+3)^{-1} = \\frac{1}{5}$, de $\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}$.',
    right: '$(a + b)^2 = a^2 + 2ab + b^2$, és $(2 + 3)^{-1} = 5^{-1} = \\dfrac{1}{5}$.',
  },
  {
    type: 'mistake',
    title: 'Hatvány hatványa vs. hatványok szorzata',
    wrong: '$(a^3)^2 = a^5$ és $a^3 \\cdot a^2 = a^6$',
    why: 'A két szabály felcserélése! Ha $a^3$-t szorozzuk $a^2$-tel, összesen $3+2=5$ tényező van; ha $a^3$-t emeljük négyzetre, $a^3 \\cdot a^3 = a^6$, azaz a kitevők szorzódnak.',
    right: '$(a^3)^2 = a^{3 \\cdot 2} = a^6$, és $a^3 \\cdot a^2 = a^{3+2} = a^5$.',
  },
  {
    type: 'mistake',
    title: 'Negatív alap tört kitevővel',
    wrong: '$(-8)^{2/6} = (-8)^{1/3} = -2$',
    why: 'A $(-8)^{2/6} = \\sqrt[6]{(-8)^2} = \\sqrt[6]{64} = +2$ ellentmondást adna a $-2$-vel! Pontosan ezért nem értelmezzük a tört kitevőjű hatványt negatív alapra.',
    right: 'Tört kitevőnél mindig $a > 0$ (pozitív tört kitevőnél $a \\ge 0$) szükséges. Ha negatív számból kell köbgyököt vonni, írd gyökjellel: $\\sqrt[3]{-8} = -2$.',
  },

  // ── 4 érettségi feladat ────────────────────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint I. rész – Érték kiszámítása és közös alap',
    points: 4,
    problem: `a) Számítsd ki a pontos értéket: $P = 8^{-2/3} + (-3)^0 - \\left(\\dfrac{1}{2}\\right)^{-2}$. (2 pont)
b) Írd fel egyetlen $3$-as alapú hatványként: $Q = \\dfrac{27^3 \\cdot 9^{-2}}{\\sqrt{3}^2}$. (2 pont)`,
    steps: [
      { text: 'a) $8^{-2/3} = \\dfrac{1}{(\\sqrt[3]{8})^2} = \\dfrac{1}{2^2} = \\dfrac{1}{4}$.' },
      { text: '$(-3)^0 = 1$, és $\\left(\\dfrac{1}{2}\\right)^{-2} = 2^2 = 4$.' },
      { text: 'Összevonva: $P = \\dfrac{1}{4} + 1 - 4 = \\dfrac{1}{4} - 3 = -\\dfrac{11}{4} = -2{,}75$.' },
      { text: 'b) Hozzuk $3$-as alapra: $27^3 = (3^3)^3 = 3^9$, $9^{-2} = (3^2)^{-2} = 3^{-4}$, $\\sqrt{3}^2 = 3^1$.' },
      { text: 'Így $Q = \\dfrac{3^9 \\cdot 3^{-4}}{3^1} = \\dfrac{3^5}{3^1} = 3^4$.' },
    ],
    answer: 'a) $P = -\\dfrac{11}{4} = -2{,}75$;   b) $Q = 3^4$ (értéke $81$).',
    scoring: [
      'a) A három tag helyes átírása ($\\frac{1}{4}$, $1$, $4$): **1 pont**',
      'a) Helyes végeredmény ($-\\frac{11}{4}$ vagy $-2{,}75$): **1 pont**',
      'b) Minden tényező $3$-as alapra hozása ($3^9$, $3^{-4}$, $3^1$): **1 pont**',
      'b) Helyes összevonás ($3^4$): **1 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszint II. rész – Betűs egyszerűsítés, behelyettesítés és összehasonlítás',
    points: 11,
    problem: `Adott a következő algebrai kifejezés ($x > 0,\\ y > 0$):
$$K(x; y) = \\frac{(x^2 \\cdot y^{-1/2})^3 \\cdot \\sqrt{y}}{x^4 \\cdot y^{-2}} : \\left(\\frac{x}{y}\\right)^2$$
a) Egyszerűsítsd a $K(x; y)$ kifejezést! (5 pont)
b) Számítsd ki a kifejezés pontos értékét, ha $x = 0{,}25$ és $y = 16^{1/4}$! (3 pont)
c) Melyik szám a nagyobb: $A = 4^{15} + 4^{15} + 4^{15} + 4^{15}$ vagy $B = 8^{11}$? Indokold a válaszodat! (3 pont)`,
    steps: [
      { text: 'a) Bontsuk fel a zárójeleket az első törtben: $(x^2 y^{-1/2})^3 = x^6 y^{-3/2}$, és $\\sqrt{y} = y^{1/2}$.' },
      { text: 'Az első tört számlálója: $x^6 \\cdot y^{-3/2 + 1/2} = x^6 y^{-1}$.' },
      { text: 'Az első tört értéke: $\\dfrac{x^6 y^{-1}}{x^4 y^{-2}} = x^{6-4} \\cdot y^{-1 - (-2)} = x^2 y^1 = x^2 y$.' },
      { text: 'Osztás $\\left(\\dfrac{x}{y}\\right)^2 = \\dfrac{x^2}{y^2}$-tel azonos a reciprokával való szorzással: $K(x; y) = x^2 y \\cdot \\dfrac{y^2}{x^2} = y^3$.' },
      { text: 'b) Mivel $K(x; y) = y^3$ független $x$-től, csak $y = 16^{1/4} = \\sqrt[4]{16} = 2$ szükséges. Így $K = 2^3 = 8$.' },
      { text: 'c) Írjuk át mindkét számot $2$-es alapra! $A = 4 \\cdot 4^{15} = 4^{16} = (2^2)^{16} = 2^{32}$.' },
      { text: 'Másrészt $B = 8^{11} = (2^3)^{11} = 2^{33}$. Mivel $2 > 1$ és $32 < 33$, ezért $A < B$, vagyis **$B$ a nagyobb** (éppen kétszerese $A$-nak).' },
    ],
    answer: 'a) $K(x; y) = y^3$;   b) $8$;   c) $B = 8^{11}$ a nagyobb ($2^{32} < 2^{33}$).',
    scoring: [
      'a) Zárójel felbontása és $\\sqrt{y} = y^{1/2}$ átírás: **2 pont**',
      'a) Az első tört egyszerűsítése ($x^2 y$): **1 pont**',
      'a) Osztás elvégzése, $K(x; y) = y^3$: **2 pont**',
      'b) $y = 16^{1/4} = 2$ kiszámítása: **2 pont**',
      'b) Behelyettesítés és eredmény ($8$): **1 pont**',
      'c) $A = 4 \\cdot 4^{15} = 2^{32}$ és $B = 2^{33}$ felírása: **2 pont**',
      'c) Helyes döntés és indoklás ($B$ a nagyobb): **1 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Tört kitevős algebrai kifejezés és értelmezési tartomány',
    points: 14,
    problem: `Adott a következő kifejezés:
$$F(a) = \\left(\\frac{a^{3/2} + 1}{a - a^{1/2} + 1} - a^{1/2}\\right) : \\frac{a - 1}{a^{1/2} + 1}$$
a) Határozd meg a kifejezés értelmezési tartományát a valós számok halmazán! (4 pont)
b) Egyszerűsítsd a kifejezést a lehető legegyszerűbb alakra! (6 pont)
c) Igazold, hogy minden az értelmezési tartományba eső $a > 1$ esetén $F(a) > 0$, és keresd meg azt az $a$ értéket, amelyre $F(a) = \\dfrac{1}{3}$! (4 pont)`,
    steps: [
      { text: 'a) A tört kitevők ($a^{3/2}, a^{1/2}$) miatt $a \\ge 0$ szükséges (szigorú tört kitevős értelmezésben $a > 0$; figyeljük meg, hogy $a = 0$ mellett minden nevező nem nulla: $1$, $1$ és $-1$, de a tört kitevő alapjára $a > 0$-t írunk elő, vagy megvizsgáljuk a nevezőket is).' },
      { text: 'Legyen $x = a^{1/2} > 0$. Az első nevező: $x^2 - x + 1 = \\left(x - \\frac{1}{2}\\right)^2 + \\frac{3}{4} > 0$, tehát soha nem nulla.' },
      { text: 'A második tört nevezője $x + 1 > 0$, soha nem nulla. Osztunk $\\frac{a-1}{a^{1/2}+1}$-gyel, így annak számlálója sem lehet nulla: $a - 1 \\ne 0 \\iff a \\ne 1$.' },
      { text: 'Összesítve az értelmezési tartomány: $a > 0$ és $a \\ne 1$ (vagy $a \\ge 0, a \\ne 1$, ha $0^{1/2}=0$-t megengedjük).' },
      { text: 'b) Írjuk át $x = a^{1/2}$-del: $x^3 + 1 = (x + 1)(x^2 - x + 1)$ (két köb összege!).' },
      { text: 'Így a zárójelen belüli rész: $\\dfrac{(x+1)(x^2 - x + 1)}{x^2 - x + 1} - x = (x + 1) - x = 1$.' },
      { text: 'A második tört: $\\dfrac{x^2 - 1}{x + 1} = \\dfrac{(x - 1)(x + 1)}{x + 1} = x - 1$.' },
      { text: 'Az osztás eredménye: $F(a) = 1 : (x - 1) = \\dfrac{1}{x - 1} = \\dfrac{1}{a^{1/2} - 1} = \\dfrac{1}{\\sqrt{a} - 1}$.' },
      { text: 'c) Ha $a > 1$, akkor $\\sqrt{a} > 1$, tehát a nevező $\\sqrt{a} - 1 > 0$, így $F(a) = \\dfrac{1}{\\sqrt{a} - 1} > 0$.' },
      { text: 'Oldjuk meg a $\\dfrac{1}{\\sqrt{a} - 1} = \\dfrac{1}{3}$ egyenletet: $\\sqrt{a} - 1 = 3 \\iff \\sqrt{a} = 4 \\iff a = 16$. Ez benne van az értelmezési tartományban ($16 > 0, 16 \\ne 1$).' },
    ],
    answer: 'a) $a > 0,\\ a \\ne 1$;   b) $F(a) = \\dfrac{1}{\\sqrt{a} - 1}$;   c) $a = 16$.',
    scoring: [
      'a) $a > 0$ (vagy $a \\ge 0$) feltétel megadása: **1 pont**',
      'a) $a - a^{1/2} + 1 > 0$ igazolása: **1 pont**',
      'a) $a - 1 \\ne 0 \\implies a \\ne 1$ (osztó számlálója nem nulla): **2 pont**',
      'b) $a^{3/2} + 1 = (a^{1/2} + 1)(a - a^{1/2} + 1)$ szorzattá bontás: **2 pont**',
      'b) Zárójel egyszerűsítése $1$-re: **2 pont**',
      'b) Osztó egyszerűsítése és $F(a) = \\frac{1}{\\sqrt{a}-1}$: **2 pont**',
      'c) Pozitivitás indoklása $a > 1$-re: **1 pont**',
      'c) Egyenlet megoldása ($a = 16$) és ellenőrzés az értelmezési tartományon: **3 pont**',
    ],
  },
  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szint – Összehasonlítás, bizonyítás és irracionális kitevő',
    points: 15,
    problem: `a) Bizonyítsd be, hogy minden $n \\in \\mathbb{N}^+$ pozitív egész szám esetén a $7^{n+2} + 7^{n+1} + 7^n$ kifejezés osztható $19$-cel! (4 pont)
b) Rendezd növekvő sorrendbe számológép nélkül a következő négy számot:
$$A = 2^{63}, \\quad B = 3^{42}, \\quad C = 5^{28}, \\quad D = 4^{31}$$
(6 pont)
c) Igazold számológép nélkül, hogy $3^{\\sqrt{2}} < 9^{0{,}75}$, majd számítsd ki pontosan a $\\left(2^{\\sqrt{3}-1}\\right)^{\\sqrt{3}+1}$ kifejezés értékét! (5 pont)`,
    steps: [
      { text: 'a) Emeljük ki a legkisebb kitevőjű hatványt, a $7^n$-t: $7^{n+2} + 7^{n+1} + 7^n = 7^n(7^2 + 7^1 + 1) = 7^n(49 + 7 + 1) = 57 \\cdot 7^n$.' },
      { text: 'Mivel $57 = 3 \\cdot 19$, a kifejezés $19 \\cdot (3 \\cdot 7^n)$ alakú, ahol $3 \\cdot 7^n \\in \\mathbb{Z}$, tehát minden $n \\in \\mathbb{N}^+$ esetén osztható $19$-cel.' },
      { text: 'b) Először hasonlítsuk össze $A$-t és $D$-t közös $2$-es alapon: $D = 4^{31} = (2^2)^{31} = 2^{62} < 2^{63} = A$.' },
      { text: 'Hasonlítsuk össze $A$-t és $B$-t közös $21$-es kitevővel: $A = (2^3)^{21} = 8^{21}$, $B = (3^2)^{21} = 9^{21}$, tehát $A < B$.' },
      { text: 'Hasonlítsuk össze $A$-t, $B$-t és $C$-t közös $7$-es vagy $14$-es kitevővel! $C = 5^{28} = (5^4)^7 = 625^7$, míg $A = 2^{63} = (2^9)^7 = 512^7$, tehát $A < C$.' },
      { text: 'Végül $B$ és $C$ közös $14$-es kitevővel: $B = (3^3)^{14} = 27^{14}$, míg $C = (5^2)^{14} = 25^{14}$. Mivel $25 < 27$, ezért $C < B$.' },
      { text: 'A teljes növekvő sorrend: $D < A < C < B$, azaz $4^{31} < 2^{63} < 5^{28} < 3^{42}$.' },
      { text: 'c) Írjuk át $9^{0{,}75}$-öt $3$-as alapra: $9^{0{,}75} = (3^2)^{0{,}75} = 3^{1{,}5}$. Mivel $3 > 1$, a $\\sqrt{2}$ és $1{,}5$ kitevőket hasonlítjuk össze: $(\\sqrt{2})^2 = 2 < 2{,}25 = 1{,}5^2$, tehát $\\sqrt{2} < 1{,}5$, amiből $3^{\\sqrt{2}} < 3^{1{,}5} = 9^{0{,}75}$.' },
      { text: 'A hatvány hatványa azonossággal: $(\\sqrt{3} - 1)(\\sqrt{3} + 1) = (\\sqrt{3})^2 - 1^2 = 3 - 1 = 2$, így $\\left(2^{\\sqrt{3}-1}\\right)^{\\sqrt{3}+1} = 2^2 = 4$.' },
    ],
    answer: 'a) $57 \\cdot 7^n = 19 \\cdot 3 \\cdot 7^n$;   b) $4^{31} < 2^{63} < 5^{28} < 3^{42}$;   c) $3^{\\sqrt{2}} < 3^{1{,}5} = 9^{0{,}75}$, a kifejezés értéke $4$.',
    scoring: [
      'a) $7^n$ kiemelése és $57 \\cdot 7^n$ felírása: **2 pont**',
      'a) $57 = 3 \\cdot 19$ kiemelése és oszthatóság levonása: **2 pont**',
      'b) $D < A$ igazolása ($2^{62} < 2^{63}$): **1 pont**',
      'b) $A < C$ igazolása ($512^7 < 625^7$): **2 pont**',
      'b) $C < B$ igazolása ($25^{14} < 27^{14}$): **2 pont**',
      'b) Teljes sorrend felírása ($D < A < C < B$): **1 pont**',
      'c) $9^{0{,}75} = 3^{1{,}5}$ és $\\sqrt{2} < 1{,}5$ igazolása + monotonitásra hivatkozás: **3 pont**',
      'c) $(\\sqrt{3}-1)(\\sqrt{3}+1) = 2$ és végeredmény ($4$): **2 pont**',
    ],
  },
];
