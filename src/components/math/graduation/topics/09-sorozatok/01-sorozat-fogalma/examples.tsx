import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DifferenceSteps,
  DiscretePlot,
  FibonacciSteps,
  RationalLimitPlot,
  RecursiveCobweb,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 9.1 A sorozat fogalma és megadása – KIDOLGOZOTT FELADATOK.
 * A `basedOn` mezők a Tananyag (theory.tsx) szakaszcímeit hivatkozzák PONTOSAN.
 */
export const sorozatFogalmaExamples: GradLessonBlock[] = [
  // ── Alapfeladatok ──────────────────────────────────────────
  { type: 'section', title: 'Alapfeladatok' },
  {
    type: 'example',
    title: 'Tagok kiszámítása explicit képletből',
    difficulty: 1,
    basedOn: 'Megadás explicit képlettel',
    levels: KOZEP,
    problem: `Egy sorozat általános tagja $a_n = 2n^2 - 5n + 1$ ($n \\in \\mathbb{N}^+$).
a) Számítsd ki az első négy tagot!
b) Mennyi a sorozat 10. tagja?`,
    steps: [
      {
        text: `**a)** Helyettesítsük be $n = 1, 2, 3, 4$-et a képletbe:
- $a_1 = 2 \\cdot 1^2 - 5 \\cdot 1 + 1 = 2 - 5 + 1 = -2$,
- $a_2 = 2 \\cdot 2^2 - 5 \\cdot 2 + 1 = 8 - 10 + 1 = -1$,
- $a_3 = 2 \\cdot 3^2 - 5 \\cdot 3 + 1 = 18 - 15 + 1 = 4$,
- $a_4 = 2 \\cdot 4^2 - 5 \\cdot 4 + 1 = 32 - 20 + 1 = 13$.`,
        figure: <DiscretePlot values={[-2, -1, 4, 13]} yMin={-3} yMax={15} yStep={3} formulaLabel="aₙ = 2n² − 5n + 1" />,
      },
      {
        text: `**b)** $n = 10$ esetén nem kell kiszámítani az 5–9. tagot, közvetlenül behelyettesítünk:
$$
a_{10} = 2 \\cdot 10^2 - 5 \\cdot 10 + 1 = 200 - 50 + 1 = 151.
$$`,
      },
    ],
    answer: `a) $a_1 = -2$, $a_2 = -1$, $a_3 = 4$, $a_4 = 13$; b) $a_{10} = 151$.`,
  },
  {
    type: 'example',
    title: 'Hányadik tag egyenlő egy adott számmal?',
    difficulty: 1,
    basedOn: 'Megadás explicit képlettel',
    problem: `Az $a_n = n^2 - 6n + 5$ sorozatnak tagja-e
a) a $0$,
b) a $12$,
c) a $20$? Ha igen, hányadik tagja?`,
    steps: [
      {
        text: `**a)** Oldjuk meg az $a_n = 0$ egyenletet:
$$
n^2 - 6n + 5 = 0 \\;\\Rightarrow\\; (n - 1)(n - 5) = 0 \\;\\Rightarrow\\; n_1 = 1,\\quad n_2 = 5.
$$
Mindkettő pozitív egész, tehát a $0$ **kétszer is tagja** a sorozatnak: $a_1 = 0$ és $a_5 = 0$.`,
      },
      {
        text: `**b)** $n^2 - 6n + 5 = 12 \\Rightarrow n^2 - 6n - 7 = 0 \\Rightarrow (n - 7)(n + 1) = 0$, innen $n_1 = 7$, $n_2 = -1$. A $-1$ nem pozitív egész, elvetjük. A $12$ a sorozat **7. tagja**.`,
      },
      {
        text: `**c)** $n^2 - 6n + 5 = 20 \\Rightarrow n^2 - 6n - 15 = 0$. A diszkrimináns $D = 36 + 60 = 96$, amely nem négyzetszám ($n = 3 \\pm \\sqrt{24} \\notin \\mathbb{N}^+$), ezért a $20$ **nem tagja** a sorozatnak.`,
      },
    ],
    answer: `a) Igen, az 1. és az 5. tag; b) igen, a 7. tag; c) nem tagja a sorozatnak.`,
  },
  {
    type: 'example',
    title: 'Rekurzív sorozat első hat tagja',
    difficulty: 1,
    basedOn: 'Megadás rekurzióval',
    levels: KOZEP,
    problem: `Egy sorozatot a következő rekurzióval adtunk meg: $a_1 = 1$, $a_2 = 3$, és minden $n \\ge 1$ esetén $a_{n+2} = 2a_{n+1} - a_n + 1$. Számítsd ki a sorozat első hat tagját!`,
    figure: <FibonacciSteps />,
    steps: [
      { text: `Az első két tag adott: $a_1 = 1$, $a_2 = 3$. A képzési szabály másodrendű, tehát minden következő taghoz az előző kettőt használjuk.` },
      { text: `$n = 1$-re: $a_3 = 2a_2 - a_1 + 1 = 2 \\cdot 3 - 1 + 1 = 6$.` },
      { text: `$n = 2$-re: $a_4 = 2a_3 - a_2 + 1 = 2 \\cdot 6 - 3 + 1 = 10$.` },
      { text: `$n = 3$-ra: $a_5 = 2a_4 - a_3 + 1 = 2 \\cdot 10 - 6 + 1 = 15$.` },
      { text: `$n = 4$-re: $a_6 = 2a_5 - a_4 + 1 = 2 \\cdot 15 - 10 + 1 = 21$. (Érdekesség: ezek a háromszögszámok: $a_n = \\frac{n(n+1)}{2}$.)` },
    ],
    answer: `Az első hat tag: $1,\\ 3,\\ 6,\\ 10,\\ 15,\\ 21$.`,
  },

  // ── Közepes feladatok ──────────────────────────────────────
  { type: 'section', title: 'Közepes feladatok' },
  {
    type: 'example',
    title: 'Képlet keresése az első tagokból',
    difficulty: 2,
    basedOn: 'Szabályszerűségek és képletkeresés',
    problem: `Adj meg egy-egy egyszerű explicit képletet az alábbi sorozatokhoz az első négy tag alapján!
a) $\\dfrac{1}{3};\\ \\dfrac{2}{5};\\ \\dfrac{3}{7};\\ \\dfrac{4}{9};\\ \\dots$
b) $-2;\\ 5;\\ -8;\\ 11;\\ \\dots$`,
    steps: [
      {
        text: `**a)** Vizsgáljuk külön a számlálót és a nevezőt:
- A számláló $1, 2, 3, 4, \\dots$, vagyis egyszerűen $n$.
- A nevező $3, 5, 7, 9, \\dots$, amely $2$-vel nő minden lépésben, és $n = 1$-re $3$: ez $2n + 1$.
Tehát $a_n = \\dfrac{n}{2n + 1}$. Ellenőrzés $n = 1, 2, 3, 4$-re: $\\frac{1}{3}, \\frac{2}{5}, \\frac{3}{7}, \\frac{4}{9}$ ✓.`,
      },
      {
        text: `**b)** Először válasszuk le a váltakozó előjelet: az első tag negatív ($-$, $+$, $-$, $+$), ehhez a $(-1)^n$ tényező tartozik.
Az abszolút értékek: $2, 5, 8, 11, \\dots$, amely $3$-mal nő, és $n = 1$-re $2$: ez $3n - 1$.
Összerakva: $b_n = (-1)^n \\cdot (3n - 1)$. Ellenőrzés: $b_1 = -2$, $b_2 = 5$, $b_3 = -8$, $b_4 = 11$ ✓.`,
      },
    ],
    answer: `a) $a_n = \\dfrac{n}{2n + 1}$; b) $b_n = (-1)^n (3n - 1)$.`,
  },
  {
    type: 'example',
    title: 'Monotonitás vizsgálata egyszerű sorozatoknál',
    difficulty: 2,
    basedOn: 'A sorozat monotonitása',
    levels: KOZEP,
    problem: `Döntsd el az alábbi sorozatokról, hogy monotonok-e, és ha igen, milyen típusúak!
a) $a_n = 10 - 3n$
b) $b_n = \\dfrac{1}{2n}$
c) $c_n = (n - 3)^2$`,
    steps: [
      { text: `**a)** $a_{n+1} - a_n = (10 - 3(n+1)) - (10 - 3n) = -3 < 0$ minden $n \\in \\mathbb{N}^+$-ra, tehát $(a_n)$ **szigorúan csökkenő**.` },
      { text: `**b)** Minden $n \\ge 1$-re $2(n+1) > 2n > 0$, így reciprokot véve $\\frac{1}{2(n+1)} < \\frac{1}{2n}$, tehát $(b_n)$ **szigorúan csökkenő**.` },
      { text: `**c)** Számoljuk ki az első néhány tagot: $c_1 = 4$, $c_2 = 1$, $c_3 = 0$, $c_4 = 1$. Mivel $c_2 < c_1$, de $c_4 > c_3$, a sorozat **nem monoton**.` },
    ],
    answer: `a) Szigorúan csökkenő; b) szigorúan csökkenő; c) nem monoton.`,
  },
  {
    type: 'example',
    title: 'Tag kiszámítása az összegsorozatból',
    difficulty: 2,
    basedOn: 'Az összegsorozat és a tagok kapcsolata',
    problem: `Egy $(a_n)$ sorozat első $n$ tagjának összege minden $n \\in \\mathbb{N}^+$ esetén $S_n = 2n^2 + 3n - 1$.
a) Számítsd ki az $a_1$ és $a_6$ tagot!
b) Add meg $a_n$ képletét $n \\ge 2$ esetén! Érvényes-e ez a képlet $n = 1$-re is?`,
    steps: [
      { text: `**a)** $a_1 = S_1 = 2 \\cdot 1^2 + 3 \\cdot 1 - 1 = 4$. A 6. taghoz: $S_6 = 2 \\cdot 36 + 18 - 1 = 89$, $S_5 = 2 \\cdot 25 + 15 - 1 = 64$, tehát $a_6 = S_6 - S_5 = 89 - 64 = 25$.` },
      {
        text: `**b)** $n \\ge 2$ esetén:
$$
a_n = S_n - S_{n-1} = (2n^2 + 3n - 1) - \\big(2(n - 1)^2 + 3(n - 1) - 1\\big).
$$
Bontsuk fel a zárójelet: $2(n^2 - 2n + 1) + 3n - 3 - 1 = 2n^2 - n - 2$, így
$$
a_n = (2n^2 + 3n - 1) - (2n^2 - n - 2) = 4n + 1.
$$`,
      },
      { text: `Ellenőrizzük $n = 1$-re: $4 \\cdot 1 + 1 = 5 \\neq 4 = a_1$. A konstans $-1$ tag miatt a $4n + 1$ képlet **nem** érvényes $n = 1$-re (csak $n \\ge 2$-re)!` },
    ],
    answer: `a) $a_1 = 4$, $a_6 = 25$; b) $a_n = 4n + 1$ ($n \\ge 2$), $n = 1$-re nem érvényes.`,
  },

  // ── Emelt szintű feladatok ─────────────────────────────────
  { type: 'section', title: 'Emelt szintű feladatok', levels: EMELT },
  {
    type: 'example',
    title: 'Monotonitás bizonyítása különbséggel és hányadossal',
    difficulty: 2,
    basedOn: 'Monotonitás bizonyítása',
    levels: EMELT,
    problem: `Bizonyítsd be a következő sorozatok monotonitását!
a) $a_n = \\dfrac{3n - 2}{2n + 1}$
b) $b_n = \\dfrac{n}{3^n}$`,
    steps: [
      {
        text: `**a) Különbségpróba:**
$$
a_{n+1} - a_n = \\frac{3(n+1) - 2}{2(n+1) + 1} - \\frac{3n - 2}{2n + 1} = \\frac{3n + 1}{2n + 3} - \\frac{3n - 2}{2n + 1}.
$$
Közös nevezőre hozva a számláló: $(3n + 1)(2n + 1) - (3n - 2)(2n + 3) = (6n^2 + 5n + 1) - (6n^2 + 5n - 6) = 7$.
Így $a_{n+1} - a_n = \\dfrac{7}{(2n + 3)(2n + 1)} > 0$ minden $n \\in \\mathbb{N}^+$-ra, tehát $(a_n)$ **szigorúan növekvő**.`,
        figure: <DifferenceSteps values={[1, 4, 9, 16]} label="aₙ₊₁ − aₙ előjele" />,
      },
      {
        text: `**b) Hányadospróba:** Mivel minden $n \\in \\mathbb{N}^+$ esetén $b_n = \\frac{n}{3^n} > 0$, vizsgálhatjuk a hányadost:
$$
\\frac{b_{n+1}}{b_n} = \\frac{n+1}{3^{n+1}} \\cdot \\frac{3^n}{n} = \\frac{n+1}{3n} = \\frac{1}{3} + \\frac{1}{3n}.
$$
Minden $n \\ge 1$-re $\\frac{1}{3n} \\le \\frac{1}{3}$, tehát $\\frac{b_{n+1}}{b_n} \\le \\frac{2}{3} < 1$, vagyis $(b_n)$ **szigorúan csökkenő**.`,
      },
    ],
    answer: `a) Szigorúan növekvő ($a_{n+1} - a_n > 0$); b) szigorúan csökkenő ($b_n > 0$ és $b_{n+1}/b_n < 1$).`,
  },
  {
    type: 'example',
    title: 'Tört alakú sorozat korlátossága',
    difficulty: 2,
    basedOn: 'Korlátosság fogalma és bizonyítása',
    levels: EMELT,
    problem: `Bizonyítsd be, hogy az $a_n = \\dfrac{2n + 1}{n + 3}$ sorozat korlátos, és add meg a legjobb (legnagyobb) alsó és a legjobb (legkisebb) felső korlátját!`,
    figure: <RationalLimitPlot />,
    steps: [
      {
        text: `Bontsuk szét a törtet úgy, hogy a számlálóban megjelenjen a nevező kétszerese:
$$
a_n = \\frac{2(n + 3) - 5}{n + 3} = 2 - \\frac{5}{n + 3}.
$$`,
      },
      {
        text: `Minden $n \\in \\mathbb{N}^+$ esetén $n + 3 \\ge 4 > 0$, ezért $0 < \\dfrac{5}{n + 3} \\le \\dfrac{5}{4}$. Ebből:
$$
2 - \\frac{5}{4} \\le 2 - \\frac{5}{n + 3} < 2 \\;\\Rightarrow\\; \\frac{3}{4} \\le a_n < 2.
$$`,
      },
      {
        text: `A sorozat tehát korlátos: alsó korlátja $k = \\frac{3}{4}$ (amelyet $n = 1$-nél fel is vesz, így ennél nagyobb alsó korlát nincs), felső korlátja $K = 2$. Mivel $\\frac{5}{n+3}$ tetszőlegesen kicsi lehet nagy $n$-re, $2$-nél kisebb felső korlát nem létezik.`,
      },
    ],
    answer: `Korlátos: $\\frac{3}{4} \\le a_n < 2$; a legnagyobb alsó korlát $\\frac{3}{4}$, a legkisebb felső korlát $2$.`,
  },
  {
    type: 'example',
    title: 'Rekurzív sorozat korlátossága teljes indukcióval',
    difficulty: 3,
    basedOn: 'Rekurzív sorozatok vizsgálata indukcióval',
    levels: EMELT,
    problem: `Legyen $a_1 = 2$, és minden $n \\ge 1$ esetén $a_{n+1} = \\sqrt{2a_n + 3}$.
a) Igazold teljes indukcióval, hogy minden $n \\in \\mathbb{N}^+$ esetén $a_n < 3$!
b) Bizonyítsd be, hogy a sorozat szigorúan növekvő!`,
    steps: [
      {
        text: `**a) Teljes indukció ($a_n < 3$):**
- *Alapeset ($n = 1$):* $a_1 = 2 < 3$, igaz.
- *Indukciós feltevés:* tegyük fel, hogy valamely $k \\ge 1$-re $a_k < 3$ (és nyilván $a_k > 0$).
- *Indukciós lépés ($k + 1$):* ekkor $2a_k + 3 < 2 \\cdot 3 + 3 = 9$, és mivel a négyzetgyökfüggvény szigorúan növekvő, $a_{k+1} = \\sqrt{2a_k + 3} < \\sqrt{9} = 3$.
A teljes indukció elve alapján minden $n \\in \\mathbb{N}^+$ esetén $a_n < 3$.`,
      },
      {
        text: `**b) Monotonitás:** Mivel minden tag pozitív ($a_1 = 2 > 0$ és $a_{n+1} = \\sqrt{2a_n + 3} > 0$), az $a_{n+1} > a_n$ egyenlőtlenség egyenértékű a négyzetével:
$$
a_{n+1}^2 - a_n^2 = (2a_n + 3) - a_n^2 = -(a_n^2 - 2a_n - 3) = -(a_n - 3)(a_n + 1).
$$`,
      },
      {
        text: `Mivel $0 < a_n < 3$, ezért $a_n - 3 < 0$ és $a_n + 1 > 0$, így $-(a_n - 3)(a_n + 1) > 0$. Tehát $a_{n+1}^2 > a_n^2$, és a pozitivitás miatt $a_{n+1} > a_n$ minden $n$-re: a sorozat **szigorúan növekvő**.`,
      },
    ],
    answer: `Minden $n$-re $2 \\le a_n < 3$, és a sorozat szigorúan növekvő.`,
  },
  {
    type: 'example',
    title: 'Lineáris rekurzió zárt alakja segédsorozattal',
    difficulty: 3,
    basedOn: 'Lineáris rekurzió zárt alakja',
    levels: EMELT,
    problem: `Egy sorozat első tagja $a_1 = 5$, és minden $n \\ge 1$ esetén $a_{n+1} = 2a_n - 3$. Határozd meg a sorozat explicit (zárt) képletét, és számítsd ki $a_{11}$-et!`,
    figure: <RecursiveCobweb />,
    steps: [
      { text: `Keressük meg a fixpontot: $c = 2c - 3 \\Rightarrow c = 3$.` },
      {
        text: `Vezessük be a $b_n = a_n - 3$ segédsorozatot! Ekkor $b_1 = a_1 - 3 = 5 - 3 = 2$, és:
$$
b_{n+1} = a_{n+1} - 3 = (2a_n - 3) - 3 = 2a_n - 6 = 2(a_n - 3) = 2b_n.
$$`,
      },
      { text: `Így $(b_n)$ mértani sorozat $b_1 = 2$ és $q = 2$ paraméterekkel, tehát $b_n = 2 \\cdot 2^{n-1} = 2^n$.` },
      { text: `Visszaírva: $a_n = b_n + 3 = 2^n + 3$. Ellenőrzés: $a_1 = 5$, $a_2 = 7 = 2 \\cdot 5 - 3$, $a_3 = 11 = 2 \\cdot 7 - 3$ ✓. A 11. tag: $a_{11} = 2^{11} + 3 = 2048 + 3 = 2051$.` },
    ],
    answer: `$a_n = 2^n + 3$, és $a_{11} = 2051$.`,
  },
  {
    type: 'example',
    title: 'Sorozat legnagyobb tagja és részsorozatai',
    difficulty: 3,
    basedOn: 'Részsorozatok és szélsőértékek',
    levels: EMELT,
    problem: `Tekintsük az $a_n = \\dfrac{n}{n^2 + 12}$ ($n \\in \\mathbb{N}^+$) sorozatot!
a) Melyik $n$ esetén a legnagyobb $a_n$, és mekkora ez a maximum?
b) Milyen monotonitású az $(a_n)$ sorozat $n \\ge 4$ indexekre (azaz az $(a_{k+3})$ részsorozat)?`,
    steps: [
      {
        text: `**a)** Mivel $n > 0$, osszuk el a számlálót és a nevezőt $n$-nel:
$$
a_n = \\frac{1}{n + \\dfrac{12}{n}}.
$$
A tört akkor a legnagyobb, ha a nevezője ($n + \\frac{12}{n}$) a legkisebb.`,
      },
      {
        text: `A számtani–mértani közép egyenlőtlensége szerint $n + \\frac{12}{n} \\ge 2\\sqrt{12} \\approx 6{,}93$, egyenlőség $n = \\sqrt{12} \\approx 3{,}46$-nál lenne. Mivel $n$ pozitív egész, nézzük meg a két szomszédos egész értéket:
- $n = 3$-ra: $3 + \\frac{12}{3} = 7$, tehát $a_3 = \\frac{1}{7}$;
- $n = 4$-re: $4 + \\frac{12}{4} = 7$, tehát $a_4 = \\frac{1}{7}$.
(Ellenőrzés: $a_2 = \\frac{2}{16} = \\frac{1}{8} < \\frac{1}{7}$ és $a_5 = \\frac{5}{37} < \\frac{1}{7}$.)`,
      },
      {
        text: `**b)** Vizsgáljuk $a_{n+1} - a_n$ előjelét:
$$
a_{n+1} - a_n = \\frac{n+1}{(n+1)^2 + 12} - \\frac{n}{n^2 + 12} = \\frac{12 - n(n+1)}{((n+1)^2 + 12)(n^2 + 12)}.
$$
$n \\ge 4$ esetén $n(n + 1) \\ge 20 > 12$, így a számláló negatív, tehát $a_{n+1} < a_n$: a sorozat $n = 4$-től **szigorúan csökkenő**.`,
      },
    ],
    answer: `a) A maximum $\\frac{1}{7}$, amelyet $n = 3$ és $n = 4$ esetén is felvesz; b) $n \\ge 4$-re szigorúan csökkenő.`,
  },

  // ── Tipikus hibák ──────────────────────────────────────────
  { type: 'section', title: 'Tipikus hibák' },
  {
    type: 'mistake',
    title: 'A sorozat grafikonjának összekötése folytonos görbével',
    wrong: `„Ábrázoltam az $a_n = 2n - 1$ sorozatot: berajzoltam a pontokat, majd egy egyenessel összekötöttem őket.”`,
    why: `A sorozat értelmezési tartománya $\\mathbb{N}^+$ (csak pozitív egészek). Ha összekötöd a pontokat, olyan helyeken (pl. $n = 1{,}5$-nél) is értéket rajzolsz, ahol a sorozat **nincs értelmezve**.`,
    right: `Csak a különálló $(1;\\,a_1), (2;\\,a_2), (3;\\,a_3), \\dots$ pontokat jelöld! Legfeljebb nagyon halvány segédvonalat használj a tájékozódáshoz, de magát a grafikont sosem húzzuk ki folytonosan.`,
  },
  {
    type: 'mistake',
    title: 'Nem egész sorszám elfogadása és indexeltolás',
    wrong: `„Tagja-e az $a_n = 3n + 1$ sorozatnak a $20$? $\\;3n + 1 = 20 \\Rightarrow n = 6{,}33$, tehát körülbelül a 6. tagja. Rekurziónál pedig $a_{n+1} = a_n + n$-ből $a_2 = a_1 + 2$.”`,
    why: `Két klasszikus hiba egyszerre: (1) a sorszám $n$ **csak pozitív egész** lehet, kerekíteni nem szabad; (2) az $a_{n+1} = a_n + n$ szabályban $a_2$-höz $n = 1$-et kell írni mindkét oldalra, nem $2$-t!`,
    right: `Mivel $n = \\frac{19}{3} \\notin \\mathbb{N}^+$, a $20$ **nem tagja** a sorozatnak. Rekurziónál $n = 1$-et helyettesítve: $a_2 = a_1 + 1$.`,
  },
  {
    type: 'mistake',
    title: 'Monotonitás bizonyítása az első három tagból',
    wrong: `„Az $a_n = n^2 - 7n + 12$ sorozatban $a_1 = 6$, $a_2 = 2$, $a_3 = 0$, egyre kisebbek, tehát a sorozat szigorúan csökkenő.”`,
    why: `Véges sok tagból **soha nem bizonyítható** a monotonitás! Itt $a_4 = 0$ és $a_5 = 2 > a_4$, tehát a sorozat valójában **nem monoton**.`,
    right: `Monotonitás bizonyításához minden $n \\in \\mathbb{N}^+$-ra vizsgáld $a_{n+1} - a_n$-et: itt $a_{n+1} - a_n = 2n - 6$, amely $n = 1, 2$-re negatív, $n = 3$-ra nulla, $n \\ge 4$-re pozitív — tehát nem monoton.`,
  },
  {
    type: 'mistake',
    title: 'Hányadospróba negatív tagú sorozatra',
    levels: EMELT,
    wrong: `„Az $a_n = -3^n$ sorozatban $\\frac{a_{n+1}}{a_n} = \\frac{-3^{n+1}}{-3^n} = 3 > 1$, tehát a sorozat szigorúan növekvő.”`,
    why: `A hányadospróba ($a_{n+1}/a_n > 1 \\Leftrightarrow a_{n+1} > a_n$) **kizárólag pozitív tagú** sorozatokra igaz! Negatív $a_n$-nel szorozva az egyenlőtlenség megfordul: $a_{n+1} = 3a_n < a_n$ (a tagok $-3, -9, -27, \\dots$, vagyis csökkennek).`,
    right: `Negatív vagy váltakozó előjelű sorozatnál használd a különbségpróbát: $a_{n+1} - a_n = -3^{n+1} - (-3^n) = -2 \\cdot 3^n < 0$, tehát **szigorúan csökkenő**.`,
  },
  {
    type: 'mistake',
    title: 'A korlátosság és a monotonitás összekeverése',
    levels: EMELT,
    wrong: `„Az $a_n = 3n + 1$ sorozat szigorúan növekvő, tehát korlátos; a $b_n = (-1)^n$ pedig nem monoton, ezért nem korlátos.”`,
    why: `A két fogalom független egymástól! A növekvő $a_n = 3n + 1$ csak **alulról** korlátos ($a_n \\ge 4$), felülről tetszőlegesen nagy lesz, így **nem** korlátos. A $b_n = (-1)^n$ viszont nem monoton, mégis **korlátos** ($-1 \\le b_n \\le 1$).`,
    right: `Mindig külön ellenőrizd az alsó korlát ($k \\le a_n$) és a felső korlát ($a_n \\le K$) létezését — a monotonitás önmagában csak az egyik irányt biztosítja.`,
  },

  // ── Így jöhet az érettségin ────────────────────────────────
  { type: 'section', title: 'Így jöhet az érettségin' },
  {
    type: 'exam-task',
    title: 'Explicit és rekurzív sorozat tagjai (I. rész)',
    points: 4,
    levels: KOZEP,
    problem: `a) Egy sorozat általános tagja $a_n = 3n^2 - 4n$. Tagja-e a sorozatnak a $15$, és ha igen, hányadik tagja? (2 pont)
b) Egy másik sorozatot a $b_1 = 2$, $b_{n+1} = 3b_n - 2$ ($n \\ge 1$) rekurzióval adtunk meg. Számítsd ki a sorozat negyedik tagját! (2 pont)`,
    steps: [
      {
        text: `**a)** $3n^2 - 4n = 15 \\Rightarrow 3n^2 - 4n - 15 = 0$. A megoldóképlettel:
$$
n = \\frac{4 \\pm \\sqrt{16 + 180}}{6} = \\frac{4 \\pm 14}{6}, \\qquad n_1 = 3,\\quad n_2 = -\\frac{5}{3}.
$$
Mivel $n \\in \\mathbb{N}^+$, csak $n = 3$ megfelelő: a $15$ a sorozat **3. tagja**.`,
      },
      {
        text: `**b)** Lépésről lépésre:
- $b_2 = 3 \\cdot 2 - 2 = 4$,
- $b_3 = 3 \\cdot 4 - 2 = 10$,
- $b_4 = 3 \\cdot 10 - 2 = 28$.`,
      },
    ],
    answer: `a) Igen, a 3. tagja; b) $b_4 = 28$.`,
    scoring: [
      `a) 1 pont: a $3n^2 - 4n = 15$ egyenlet felírásáért és megoldásáért ($n_1 = 3$, $n_2 = -\\frac{5}{3}$).`,
      `a) 1 pont: a negatív gyök elvetéséért és a helyes válaszért (a 3. tagja). *Ha a vizsgázó próbahelyettesítéssel találja meg $a_3 = 15$-öt, teljes pontszám jár.*`,
      `b) 1 pont: $b_2 = 4$ és $b_3 = 10$ helyes kiszámításáért.`,
      `b) 1 pont: $b_4 = 28$. *Egy korábbi számolási hiba esetén a helyes továbbszámolásért ez a pont megadható.*`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Pénzgyűjtés és rekurzív modell (II. rész)',
    points: 12,
    levels: KOZEP,
    problem: `Egy diák takarékoskodik. Az első hét végén $2000$ Ft van a perselyében ($a_1 = 2000$). Minden következő hét végén az előző heti összeg felét hozzáteszi a perselyhez, majd kivesz belőle $500$ Ft-ot (tehát $a_{n+1} = 1{,}5 a_n - 500$, $n \\ge 1$).
a) Mennyi pénz van a perselyben a 2., 3. és 4. hét végén? (3 pont)
b) Igaz-e, hogy a sorozat szigorúan növekvő? Indokold az első néhány tag alapján, majd ellenőrizd az $a_{n+1} - a_n$ különbséggel! (4 pont)
c) Hányadik hét végén haladja meg először a perselyben lévő összeg a $10\\,000$ Ft-ot? (5 pont)`,
    steps: [
      {
        text: `**a)**
- $a_2 = 1{,}5 \\cdot 2000 - 500 = 2500$ Ft,
- $a_3 = 1{,}5 \\cdot 2500 - 500 = 3250$ Ft,
- $a_4 = 1{,}5 \\cdot 3250 - 500 = 4375$ Ft.`,
      },
      {
        text: `**b)** $a_{n+1} - a_n = (1{,}5 a_n - 500) - a_n = 0{,}5 a_n - 500 = 0{,}5(a_n - 1000)$.
Mivel $a_1 = 2000 > 1000$, minden lépésben nő az összeg (a növekmény pozitív), így minden $n$-re $a_n > 1000$, tehát $a_{n+1} - a_n > 0$: a sorozat **szigorúan növekvő**.`,
      },
      {
        text: `**c)** Számoljuk tovább a tagokat:
- $a_5 = 1{,}5 \\cdot 4375 - 500 = 6062{,}5$ Ft,
- $a_6 = 1{,}5 \\cdot 6062{,}5 - 500 = 8593{,}75$ Ft,
- $a_7 = 1{,}5 \\cdot 8593{,}75 - 500 = 12\\,390{,}625$ Ft $> 10\\,000$ Ft.
A **7. hét végén** haladja meg először a $10\\,000$ Ft-ot.`,
      },
    ],
    answer: `a) $2500$ Ft, $3250$ Ft, $4375$ Ft; b) igen, szigorúan növekvő; c) a 7. hét végén.`,
    scoring: [
      `a) 3 pont: tagonként 1-1 pont ($a_2 = 2500$, $a_3 = 3250$, $a_4 = 4375$).`,
      `b) 4 pont: 2 pont az $a_{n+1} - a_n = 0{,}5 a_n - 500$ alak felírásáért; 1 pont annak indoklásáért, hogy $a_n > 1000$ fennmarad; 1 pont a szigorúan növekvő következtetésért.`,
      `c) 5 pont: 1-1 pont $a_5$, $a_6$ és $a_7$ helyes kiszámításáért (3 pont); 1 pont annak megállapításáért, hogy $a_6 < 10\\,000 < a_7$; 1 pont a helyes szöveges válaszért (7. hét végén).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Tört alakú sorozat monotonitása és korlátossága',
    points: 14,
    levels: EMELT,
    problem: `Tekintsük az $a_n = \\dfrac{4n - 3}{n + 2}$ ($n \\in \\mathbb{N}^+$) sorozatot!
a) Bizonyítsd be, hogy a sorozat szigorúan növekvő! (4 pont)
b) Igazold, hogy a sorozat korlátos, és adj meg egy alsó és egy felső korlátot! (4 pont)
c) Mely $n \\in \\mathbb{N}^+$ indexekre teljesül, hogy $4 - a_n < 0{,}1$? (3 pont)
d) Hány egész szám van a sorozat tagjai között? (3 pont)`,
    steps: [
      {
        text: `**a)** Alakítsuk át a tagot: $a_n = \\dfrac{4(n+2) - 11}{n+2} = 4 - \\dfrac{11}{n+2}$.
A különbség:
$$
a_{n+1} - a_n = \\left(4 - \\frac{11}{n+3}\\right) - \\left(4 - \\frac{11}{n+2}\\right) = \\frac{11}{n+2} - \\frac{11}{n+3} = \\frac{11}{(n+2)(n+3)} > 0
$$
minden $n \\in \\mathbb{N}^+$-ra, tehát $(a_n)$ szigorúan növekvő.`,
      },
      {
        text: `**b)** Mivel a sorozat szigorúan növekvő, minden $n$-re $a_n \\ge a_1 = \\frac{1}{3}$ (alsó korlát). Másrészt $\\frac{11}{n+2} > 0$, így $a_n = 4 - \\frac{11}{n+2} < 4$ (felső korlát). Tehát $\\frac{1}{3} \\le a_n < 4$, a sorozat korlátos.`,
      },
      {
        text: `**c)** $4 - a_n = \\dfrac{11}{n + 2} < 0{,}1 = \\dfrac{1}{10}$. Mivel $n + 2 > 0$, keresztszorozva $110 < n + 2$, azaz $n > 108$, tehát $n \\ge 109$.`,
      },
      {
        text: `**d)** $a_n = 4 - \\dfrac{11}{n + 2}$ pontosan akkor egész, ha $n + 2$ osztója a $11$-nek. A $11$ pozitív osztói $1$ és $11$. Mivel $n \\ge 1$, ezért $n + 2 \\ge 3$, így csak $n + 2 = 11 \\Rightarrow n = 9$ lehetséges ($a_9 = 3$). Tehát pontosan **1** egész tagja van a sorozatnak.`,
      },
    ],
    answer: `a) Szigorúan növekvő; b) $\\frac{1}{3} \\le a_n < 4$; c) $n \\ge 109$; d) 1 egész tag ($a_9 = 3$).`,
    scoring: [
      `a) 4 pont: 2 pont az $a_{n+1} - a_n$ felírásáért és helyes átalakításáért; 1 pont a $\\frac{11}{(n+2)(n+3)}$ alakért; 1 pont a pozitivitás és a következtetés indoklásáért.`,
      `b) 4 pont: 2 pont az alsó korlát ($a_1 = \\frac{1}{3}$ vagy $0$) indoklásáért; 2 pont a felső korlát ($4$) indoklásáért.`,
      `c) 3 pont: 1 pont a $\\frac{11}{n+2} < 0{,}1$ felírásáért; 1 pont az $n > 108$ megoldásért; 1 pont az $n \\ge 109$ egész indexek megadásáért.`,
      `d) 3 pont: 1 pont az oszthatósági feltétel ($n + 2 \\mid 11$) felismeréséért; 1 pont az $n + 2 \\ge 3$ szűkítésért; 1 pont a válaszért ($n = 9$, $a_9 = 3$, tehát 1 db).`,
    ],
  },
  {
    type: 'exam-task',
    title: 'Rekurzív sorozat vizsgálata és zárt alakja',
    points: 16,
    levels: EMELT,
    problem: `Egy sorozatot az $a_1 = 1$, $a_{n+1} = \\dfrac{1}{3}a_n + 4$ ($n \\ge 1$) rekurzióval adtunk meg.
a) Igazold teljes indukcióval, hogy minden $n \\in \\mathbb{N}^+$ esetén $a_n < 6$! (5 pont)
b) Bizonyítsd be, hogy a sorozat szigorúan növekvő! (3 pont)
c) A $b_n = a_n - 6$ segédsorozat segítségével add meg $a_n$ zárt (explicit) képletét! (5 pont)
d) Melyik a legkisebb $n$, amelyre $6 - a_n < 0{,}01$? (3 pont)`,
    steps: [
      {
        text: `**a)** Teljes indukció:
- *Alap ($n = 1$):* $a_1 = 1 < 6$, igaz.
- *Feltevés:* $a_k < 6$ valamely $k \\ge 1$-re.
- *Lépés:* $a_{k+1} = \\frac{1}{3}a_k + 4 < \\frac{1}{3} \\cdot 6 + 4 = 2 + 4 = 6$.
Ezzel minden $n \\in \\mathbb{N}^+$-ra igazoltuk, hogy $a_n < 6$.`,
      },
      {
        text: `**b)** $a_{n+1} - a_n = \\left(\\frac{1}{3}a_n + 4\\right) - a_n = 4 - \\frac{2}{3}a_n = \\frac{2}{3}(6 - a_n) > 0$, mert az a) rész szerint $a_n < 6$. A sorozat szigorúan növekvő.`,
      },
      {
        text: `**c)** $b_1 = a_1 - 6 = -5$, és
$$
b_{n+1} = a_{n+1} - 6 = \\frac{1}{3}a_n + 4 - 6 = \\frac{1}{3}a_n - 2 = \\frac{1}{3}(a_n - 6) = \\frac{1}{3}b_n.
$$
Tehát $(b_n)$ mértani sorozat ($b_1 = -5$, $q = \\frac{1}{3}$), így $b_n = -5 \\cdot \\left(\\frac{1}{3}\\right)^{n-1}$, és
$$
a_n = 6 - 5 \\cdot \\left(\\frac{1}{3}\\right)^{n-1}.
$$`,
      },
      {
        text: `**d)** $6 - a_n = 5 \\cdot \\left(\\frac{1}{3}\\right)^{n-1} < 0{,}01 \\Leftrightarrow 3^{n-1} > 500$.
Mivel $3^5 = 243 < 500$ és $3^6 = 729 > 500$, ezért $n - 1 \\ge 6$, azaz $n \\ge 7$. A legkisebb ilyen index $n = 7$.`,
      },
    ],
    answer: `a) $a_n < 6$ minden $n$-re; b) szigorúan növekvő; c) $a_n = 6 - 5 \\cdot \\left(\\frac{1}{3}\\right)^{n-1}$; d) $n = 7$.`,
    scoring: [
      `a) 5 pont: 1 pont az indukciós alapért ($a_1 = 1 < 6$); 1 pont a feltevés pontos kimondásáért; 2 pont az indukciós lépésért; 1 pont a teljes indukcióra való hivatkozásért.`,
      `b) 3 pont: 2 pont az $a_{n+1} - a_n = \\frac{2}{3}(6 - a_n)$ átalakításért; 1 pont az a) rész felhasználásáért és a következtetésért.`,
      `c) 5 pont: 1 pont $b_1 = -5$; 2 pont annak belátásáért, hogy $b_{n+1} = \\frac{1}{3}b_n$ (mértani sorozat); 1 pont $b_n$ képletéért; 1 pont $a_n = 6 - 5 \\cdot (\\frac{1}{3})^{n-1}$ felírásáért.`,
      `d) 3 pont: 1 pont a $3^{n-1} > 500$ egyenlőtlenségért; 1 pont a hatványok összevetéséért (vagy logaritmizálásért: $n - 1 > \\log_3 500 \\approx 5{,}66$); 1 pont az $n = 7$ válaszért.`,
    ],
  },
];
