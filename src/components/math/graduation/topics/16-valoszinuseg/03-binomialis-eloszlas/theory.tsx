import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BernoulliTreeFigure,
  BinomialComplementFigure,
  BinomialModeExpectationFigure,
  BinomialShapeComparisonFigure,
  HypergeometricUrnFigure,
  LogarithmicSampleSizeFigure,
  MulticategoryLotteryFigure,
  WithVsWithoutReplacementFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 16.3 Visszatevéses és visszatevés nélküli mintavétel (CSAK EMELT SZINT) – ELMÉLET.
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák PONTOSAN!
 */
export const binomialisEloszlasTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `A **visszatevéses mintavétel (binomiális eloszlás)** és a **visszatevés nélküli mintavétel (hipergeometrikus eloszlás)** a 2024-től érvényes érettségi követelményrendszerben **kizárólag emelt szintű** tananyag. Az emelt vizsga I. és II. részében is szinte minden évben megjelenik: gyakran egy 12–16 pontos, több alfeladatból álló szöveges feladat gerincét adja (minőségellenőrzés, tesztkitöltés, lottó, genetika, választási mintavétel). A pontvesztések 80%-a két dologból ered: vagy felcserélik a visszatevéses és a visszatevés nélküli modellt, vagy elhagyják a $\\binom{n}{k}$ sorrend-szorzót, illetve elrontják a „legalább $k$” komplementerét.`,
    typicalTasks: [
      'Számítsd ki egy adott $n$ elemű független kísérletsorozatban pontosan $k$, legalább $k$ vagy legfeljebb $k$ siker valószínűségét a binomiális eloszlás képletével!',
      'Határozd meg egy visszatevés nélküli húzásban (selejtes termékek, kártyahúzás, lottó) pontosan $k$ vagy legalább $k$ kedvező elem kiválasztásának valószínűségét!',
      'Számítsd ki egy többkategóriás (3 vagy több színű/típusú) visszatevés nélküli húzás valószínűségét kombinatorikus felbontással!',
      'Határozd meg egy binomiális eloszlású valószínűségi változó várható értékét ($E(X) = np$), szórását ($D(X) = \\sqrt{np(1-p)}$) és legvalószínűbb értékét (móduszát)!',
      'Határozd meg logaritmusos egyenlőtlenséggel a legkisebb $n$ mintanagyságot (vagy a $p$ valószínűséget), amelynél egy esemény legalább $95\\%$ vagy $99\\%$ valószínűséggel bekövetkezik!',
    ],
  },
  {
    type: 'text',
    body: `A valószínűségszámítás leggyakoribb gyakorlati kérdése így hangzik: egy nagy vagy véges halmazból kiválasztunk $n$ elemet, és megszámoljuk, hány olyan elem került a mintába, amely rendelkezik egy adott tulajdonsággal (pl. selejtes, nyerő, piros, helyes válasz). Attól függően, hogy egy kiválasztott elemet **visszateszünk-e** a következő húzás előtt (illetve független kísérleteket ismétlünk-e), két alapvetően eltérő matematikai modellt kapunk: a **binomiális** és a **hipergeometrikus** eloszlást.`,
  },

  // ── 1. Bernoulli-kísérletsorozat ────────────────────────────
  { type: 'section', title: 'Bernoulli-kísérletsorozat és a visszatevéses mintavétel modellje' },
  {
    type: 'definition',
    term: 'Bernoulli-kísérlet és Bernoulli-kísérletsorozat',
    body: `**Bernoulli-kísérletnek** nevezünk egy olyan véletlen kísérletet, amelynek pontosan **két** kimenetele van:
- **siker** ($A$ esemény), amelynek valószínűsége $p \\in [0; 1]$;
- **sikertelenség** ($\\overline{A}$ esemény), amelynek valószínűsége $q = 1 - p$.

**$n$ hosszúságú Bernoulli-kísérletsorozatról** beszélünk, ha ezt a kísérletet $n$-szer egymástól **függetlenül**, minden lépésben **ugyanazzal a $p$ sikervalószínűséggel** ismételjük meg.`,
  },
  {
    type: 'rule',
    title: 'A visszatevéses mintavétel négy feltétele',
    body: `Egy feladat pontosan akkor modellezhető **Bernoulli-kísérletsorozattal (binomiális eloszlással)**, ha mind a négy feltétel teljesül:
1. **Rögzített kísérletszám:** előre meg van adva az $n \\in \\mathbb{N}^+$ ismétlésszám (pl. $10$ pénzfeldobás, $20$ tesztkérdés).
2. **Két kimenetel:** minden egyes lépésben csak az számít, hogy „siker” ($S$) vagy „sikertelenség” ($H$) történt-e.
3. **Függetlenség:** az egyes kísérletek eredménye nem befolyásolja a többit (urnánál a kihúzott golyót **visszatesszük** és alaposan összekeverjük).
4. **Állandó $p$ valószínűség:** minden lépésben pontosan ugyanakkora $p$ a siker valószínűsége.`,
  },
  {
    type: 'tip',
    title: 'Hogyan ismered fel szöveges feladatban a Bernoulli-modellt?',
    body: `Figyeld a kulcsszavakat: „visszatevéssel húzunk”, „egymástól függetlenül”, „minden egyes darab $p$ valószínűséggel selejtes”, „$n$-szer dobunk kockával / pénzérmével”, „véletlenszerűen tippel egy $n$ kérdéses teszten”. Ha a selejtarányt egy **folyamatos gyártósorra** adják meg (pl. „a gyár termékeinek $4\\%$-a hibás, és megvizsgálunk $15$ terméket”), a sokaság gyakorlatilag végtelen, ezért az egyes darabok függetlenek és a modell **binomiális**!`,
  },

  // ── 2. A binomiális eloszlás képlete ────────────────────────
  { type: 'section', title: 'A binomiális eloszlás képlete és a binomiális együttható szerepe' },
  {
    type: 'text',
    body: `Tekintsünk egy $n = 3$ hosszúságú Bernoulli-kísérletsorozatot $p$ sikervalószínűséggel, és jelölje $X$ a sikerek számát! Mekkora a valószínűsége annak, hogy pontosan $k = 2$ siker történik?
Egyetlen rögzített sorrend — például **SSH** (első kettő siker, harmadik sikertelenség) — valószínűsége a függetlenség miatt $p \\cdot p \\cdot (1 - p) = p^2 (1 - p)$.
Viszont a $2$ siker három különböző sorrendben is bekövetkezhet: **SSH**, **SHS**, **HSS**. Ezek páronként kizáró események, és mindegyiknek pontosan $p^2 (1 - p)$ a valószínűsége! Mivel a $3$ helyből $\\binom{3}{2} = 3$-féleképpen választhatjuk ki a $2$ siker pozícióját:
$$
P(X = 2) = \\binom{3}{2} p^2 (1 - p)^1 = 3p^2(1 - p).
$$`,
  },
  {
    type: 'figure',
    figure: <BernoulliTreeFigure maxWidth={540} />,
    caption: 'Bernoulli fa-diagram n = 3 kísérletre. A pontosan k = 2 sikert adó 3 útvonal (SSH, SHS, HSS) mindegyike p²(1 − p) valószínűségű, innen jön a C(3, 2) = 3 szorzó.',
  },
  {
    type: 'definition',
    term: 'Binomiális eloszlás',
    body: `Ha az $X$ valószínűségi változó egy $n$ hosszúságú, $p$ paraméterű Bernoulli-kísérletsorozatban bekövetkező sikerek számát jelöli, akkor $X$ **$n$ és $p$ paraméterű binomiális eloszlású** — jelölése $X \\sim B(n; p)$ —, és eloszlása:
$$
P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k} \\qquad (k = 0, 1, 2, \\dots, n).
$$`,
  },
  {
    type: 'rule',
    title: 'A képlet három tényezőjének jelentése és ellenőrzése',
    body: `A $P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k}$ képletben minden tényezőnek tiszta jelentése van:
- $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$: hány különböző sorrendben helyezkedhet el a $k$ darab siker az $n$ kísérlet között;
- $p^k$: a $k$ darab siker együttes valószínűsége;
- $(1 - p)^{n - k}$: a fennmaradó $n - k$ darab sikertelenség valószínűsége.

**Fontos tulajdonság (binomiális tétel):** a valószínűségek összege pontosan $1$:
$$
\\sum_{k=0}^{n} \\binom{n}{k} p^k (1 - p)^{n - k} = \\bigl(p + (1 - p)\\bigr)^n = 1^n = 1.
$$
Innen kapta az eloszlás a **binomiális** nevet!`,
  },
  {
    type: 'figure',
    figure: <BinomialShapeComparisonFigure maxWidth={540} />,
    caption: 'A binomiális eloszlás alakja n = 6 esetén: p = 0,5-nél tökéletesen szimmetrikus, p = 0,2-nél balra tolódott (jobbra ferde).',
  },
  {
    type: 'tip',
    title: 'Mikor NEM kell a binomiális együttható?',
    body: `Csak akkor marad el a $\\binom{n}{k}$ szorzó, ha a feladat **rögzíti a pontos sorrendet** (pl. „az első két dobás hatos, a többi nem hatos” $\\implies p^2(1-p)^{n-2}$), illetve ha $k = 0$ vagy $k = n$, hiszen $\\binom{n}{0} = \\binom{n}{n} = 1$. Minden más „pontosan $k$ darab” kérdésnél **kötelező** a $\\binom{n}{k}$!`,
  },

  // ── 3. Legalább k, legfeljebb k, komplementer ───────────────
  { type: 'section', title: 'Legalább k, legfeljebb k és a komplementer esemény használata' },
  {
    type: 'rule',
    title: 'Egyenlőtlenségek és komplementer átírások',
    body: `Az érettségi feladatok többsége nem egyetlen $k$ értéket kérdez, hanem egy tartományt. Mivel a különböző $k$ értékek páronként kizárják egymást, a valószínűségeik egyszerűen összeadódnak, és ha túl sok tag lenne, a **komplementer eseményt** használjuk:
- **Legalább $1$ siker:** $P(X \\ge 1) = 1 - P(X = 0) = 1 - (1 - p)^n$.
- **Legalább $2$ siker:** $P(X \\ge 2) = 1 - P(X \\le 1) = 1 - P(X = 0) - P(X = 1)$.
- **Legfeljebb $k$ siker:** $P(X \\le k) = P(X = 0) + P(X = 1) + \\dots + P(X = k)$.
- **Több mint $k$ siker:** $P(X > k) = P(X \\ge k + 1) = 1 - P(X \\le k)$.
- **Kevesebb mint $k$ siker:** $P(X < k) = P(X \\le k - 1)$.`,
  },
  {
    type: 'figure',
    figure: <BinomialComplementFigure maxWidth={540} />,
    caption: 'B(6; 0,3) esetén a „legalább 2 siker” (X ≥ 2) közvetlenül 5 tag összege lenne, komplementerrel viszont elég 2 tagot (k = 0 és k = 1) kivonni 1-ből.',
  },
  {
    type: 'tip',
    title: 'Mindig írd ki egész számokkal, mely k értékek tartoznak bele!',
    body: `A „legalább”, „legfeljebb”, „több mint”, „kevesebb mint” kifejezések összekeverése tipikus 2–3 pontos hiba. Számolás előtt **mindig** írd fel egy sorban a $k$ értékeket, például:
- „legalább $2$, de kevesebb mint $5$” $\\implies k \\in \\{2, 3, 4\\}$;
- „legfeljebb $8$” ($n = 10$-nél) $\\implies$ komplementer: $k \\in \\{9, 10\\}$, tehát $1 - P(X=9) - P(X=10)$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy szabályos dobókockával $5$-ször dobunk. Mekkora a valószínűsége annak, hogy pontosan $2$-szer dobunk hatost?`,
        options: [
          `$\\left(\\frac{1}{6}\\right)^2 \\left(\\frac{5}{6}\\right)^3$`,
          `$\\binom{5}{2}\\left(\\frac{1}{6}\\right)^2 \\left(\\frac{5}{6}\\right)^3$`,
          `$\\binom{5}{2}\\left(\\frac{1}{6}\\right)^3 \\left(\\frac{5}{6}\\right)^2$`,
          `$\\frac{2}{5} \\cdot \\frac{1}{6}$`,
        ],
        correct: 1,
        feedback: `Binomiális eloszlás $n = 5$, $p = \\frac{1}{6}$, $k = 2$ paraméterekkel: $P(X = 2) = \\binom{5}{2}\\left(\\frac{1}{6}\\right)^2\\left(\\frac{5}{6}\\right)^3$.`,
      },
      {
        question: `Ha $X \\sim B(8; 0{,}2)$, melyik képlet adja meg a „legalább $2$ siker” esemény valószínűségét?`,
        options: [
          `$1 - 0{,}8^8$`,
          `$1 - 0{,}8^8 - 8 \\cdot 0{,}2 \\cdot 0{,}8^7$`,
          `$1 - 0{,}2^8 - 8 \\cdot 0{,}8 \\cdot 0{,}2^7$`,
          `$\\binom{8}{2} 0{,}2^2 \\cdot 0{,}8^6$`,
        ],
        correct: 1,
        feedback: `A $X \\ge 2$ komplementere az $X \\le 1$, vagyis $k = 0$ és $k = 1$: $1 - P(X=0) - P(X=1) = 1 - 0{,}8^8 - 8 \\cdot 0{,}2 \\cdot 0{,}8^7$.`,
      },
      {
        question: `Egy érmét $4$-szer feldobunk. Mi a valószínűsége annak, hogy legalább egyszer lesz írás?`,
        options: [`$\\frac{1}{16}$`, `$\\frac{4}{16}$`, `$\\frac{15}{16}$`, `$\\frac{11}{16}$`],
        correct: 2,
        feedback: `Komplementerrel: $P(X \\ge 1) = 1 - P(X = 0) = 1 - \\left(\\frac{1}{2}\\right)^4 = 1 - \\frac{1}{16} = \\frac{15}{16}$.`,
      },
    ],
  },

  // ── 4. Módusz, várható érték és szórás ──────────────────────
  { type: 'section', title: 'A binomiális eloszlás legvalószínűbb értéke, várható értéke és szórása' },
  {
    type: 'text',
    body: `Ha egy $n$ elemű Bernoulli-kísérletsorozatot sokszor megismétlünk, átlagosan hány sikerre számíthatunk, mekkora a sikerek számának tipikus ingadozása, és melyik konkrét $k$ értéknek a **legnagyobb** a valószínűsége? A binomiális eloszlás három kulcsfontosságú jellemzője — a **várható érték**, a **szórás** és a **módusz** — zárt, könnyen alkalmazható képlettel számítható.`,
  },
  {
    type: 'rule',
    title: 'Várható érték és szórás binomiális eloszlásnál',
    body: `Ha $X \\sim B(n; p)$, akkor a sikerek számának **várható értéke**, **szórásnégyzete (varianciája)** és **szórása**:
$$
E(X) = np, \\qquad D^2(X) = np(1 - p), \\qquad D(X) = \\sqrt{np(1 - p)}.
$$
**Intuitív magyarázat:** $X = X_1 + X_2 + \\dots + X_n$, ahol $X_i \\in \\{0; 1\\}$ az $i$-edik kísérlet indikátora ($E(X_i) = p$, $D^2(X_i) = p(1 - p)$). A várható érték additivitása és a független változók varianciájának additivitása azonnal adja az $np$ és $np(1 - p)$ képleteket!

**Példa:** Egy szabályos dobókockával $60$-szor dobunk, a hatosok száma $X \\sim B\\!\\left(60; \\frac{1}{6}\\right)$.
- Várható érték: $E(X) = 60 \\cdot \\frac{1}{6} = 10$ hatos.
- Szórásnégyzet: $D^2(X) = 60 \\cdot \\frac{1}{6} \\cdot \\frac{5}{6} = \\frac{50}{6} \\approx 8{,}33$.
- Szórás: $D(X) = \\sqrt{\\frac{50}{6}} \\approx 2{,}89$.`,
  },
  {
    type: 'rule',
    title: 'A binomiális eloszlás legvalószínűbb értéke (módusza)',
    body: `A $P(X = k)$ sorozat $k$ növelésével először nő, majd csökken. Két szomszédos valószínűség hányadosa:
$$
\\frac{P(X = k)}{P(X = k - 1)} = \\frac{n - k + 1}{k} \\cdot \\frac{p}{1 - p}.
$$
Ez pontosan akkor $\\ge 1$, ha $k \\le (n + 1)p$. Ebből következik a **módusz-szabály**:
- Ha $(n + 1)p$ **nem egész**, akkor **egyetlen** legvalószínűbb érték van: $m = \\lfloor (n + 1)p \\rfloor$ (az alsó egészrész).
- Ha $(n + 1)p$ **egész szám**, akkor **két szomszédos** egyformán legvalószínűbb érték van: $m_1 = (n + 1)p - 1$ és $m_2 = (n + 1)p$.`,
  },
  {
    type: 'figure',
    figure: <BinomialModeExpectationFigure maxWidth={540} />,
    caption: 'B(10; 0,4) eloszlásnál E(X) = 4, D(X) = √(2,4) ≈ 1,55, és (n + 1)p = 4,4 nem egész, így az egyetlen módusz m = ⌊4,4⌋ = 4.',
  },
  {
    type: 'tip',
    title: 'Ne keverd össze E(X) = np-t a módusszal!',
    body: `Bár a módusz mindig nagyon közel van az $E(X) = np$ várható értékhez, nem mindig egyenlő vele, és nem mindig egyetlen szám! Például $n = 5$, $p = 0{,}5$ esetén $E(X) = 2{,}5$, míg $(n + 1)p = 6 \\cdot 0{,}5 = 3$ egész szám, ezért **két** legvalószínűbb érték van: $k = 2$ és $k = 3$ (mindkettő valószínűsége $\\frac{10}{32} = 0{,}3125$).`,
  },

  // ── 5. Visszatevés nélküli mintavétel ───────────────────────
  { type: 'section', title: 'Visszatevés nélküli mintavétel: a hipergeometrikus eloszlás' },
  {
    type: 'text',
    body: `Mi történik, ha egy **véges**, $N$ elemű sokaságból (pl. egy $20$ darabos dobozból vagy egy $32$ lapos magyar kártyapakliból) **visszatevés nélkül** (egyszerre) választunk ki $n$ elemet? Ekkor az egyes húzások **nem függetlenek**, mert minden húzás megváltoztatja a maradék elemek összetételét! Itt a klasszikus valószínűség kombinatorikus képlete vezet a **hipergeometrikus eloszláshoz**.`,
  },
  {
    type: 'definition',
    term: 'Hipergeometrikus eloszlás',
    body: `Egy $N$ elemű alapsokaságban $K$ darab adott tulajdonságú („kedvező”) és $N - K$ darab ettől eltérő („egyéb”) elem található. Ebből **visszatevés nélkül** (véletlenszerűen, egyszerre) kiválasztunk $n$ elemet ($1 \\le n \\le N$). A mintába kerülő kedvező elemek $X$ száma **hipergeometrikus eloszlású**, valószínűsége:
$$
P(X = k) = \\frac{\\binom{K}{k} \\cdot \\binom{N - K}{n - k}}{\\binom{N}{n}}.
$$`,
  },
  {
    type: 'figure',
    figure: <HypergeometricUrnFigure maxWidth={540} />,
    caption: 'A hipergeometrikus eloszlás urnamodellje: az N elemű sokaság K és N − K részre bomlik, ebből az n elemű mintába k és n − k elem kerül.',
  },
  {
    type: 'rule',
    title: 'A hipergeometrikus képlet érvényességi tartománya és ellenőrzése',
    body: `A $k$ lehetséges értékeinek tartománya nem feltétlenül indul $0$-tól és nem feltétlenül tart $n$-ig! Mivel $0 \\le k \\le K$ és $0 \\le n - k \\le N - K$, ezért:
$$
\\max(0;\\; n - (N - K)) \\le k \\le \\min(n;\\; K).
$$
**Gyors helyesség-ellenőrzés minden felírt hipergeometrikus törtnél:**
1. A számláló **felső** számainak összege egyenlő a nevező felső számával: $K + (N - K) = N$.
2. A számláló **alsó** számainak összege egyenlő a nevező alsó számával: $k + (n - k) = n$.

**Várható érték:** $E(X) = n \\cdot \\frac{K}{N}$ (meglepő módon pontosan ugyanaz, mint visszatevéssel, ahol $p = \\frac{K}{N}$!).`,
  },
  {
    type: 'tip',
    title: 'Egyszerre húzás = egymás utáni visszatevés nélküli húzás',
    body: `A valószínűségszámításban az „egyszerre kiválasztunk $n$ darabot” és az „egymás után visszatevés nélkül kihúzunk $n$ darabot” pontosan **ugyanazt a hipergeometrikus valószínűséget** adja. Az egyszerre húzás (kombinációk: $\\binom{K}{k}\\binom{N-K}{n-k}/\\binom{N}{n}$) sokkal gyorsabb és kevésbé hibalehetőséges, mint a sorrendes fa-diagram!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Ha $X \\sim B(20; 0{,}3)$, mennyi az $E(X)$ várható érték és a $D(X)$ szórás?`,
        options: [
          `$E(X) = 6$, $D(X) = 4{,}2$`,
          `$E(X) = 6$, $D(X) = \\sqrt{4{,}2} \\approx 2{,}05$`,
          `$E(X) = 14$, $D(X) = \\sqrt{4{,}2} \\approx 2{,}05$`,
          `$E(X) = 6$, $D(X) = \\sqrt{6} \\approx 2{,}45$`,
        ],
        correct: 1,
        feedback: `$E(X) = np = 20 \\cdot 0{,}3 = 6$, $D^2(X) = np(1 - p) = 20 \\cdot 0{,}3 \\cdot 0{,}7 = 4{,}2$, így a szórás $D(X) = \\sqrt{4{,}2} \\approx 2{,}05$.`,
      },
      {
        question: `Egy dobozban $12$ izzó van, köztük $4$ hibás. Visszatevés nélkül kiveszünk $3$ izzót. Mekkora a valószínűsége, hogy pontosan $1$ hibás van közöttük?`,
        options: [
          `$\\frac{\\binom{4}{1}\\binom{8}{2}}{\\binom{12}{3}}$`,
          `$\\frac{\\binom{4}{1}\\binom{12}{2}}{\\binom{12}{3}}$`,
          `$\\binom{3}{1}\\left(\\frac{4}{12}\\right)^1\\left(\\frac{8}{12}\\right)^2$`,
          `$\\frac{\\binom{4}{1}\\binom{8}{3}}{\\binom{12}{3}}$`,
        ],
        correct: 0,
        feedback: `Visszatevés nélküli mintavétel: $N = 12$, $K = 4$, $N - K = 8$, $n = 3$, $k = 1$. Ellenőrzés: $4 + 8 = 12$ és $1 + 2 = 3$.`,
      },
      {
        question: `Egy $10$ fős csoportban $7$ lány és $3$ fiú van. Visszatevés nélkül kiválasztunk $5$ diákot. Mi a legkisebb lehetséges száma a kiválasztott lányoknak?`,
        options: [`$0$`, `$1$`, `$2$`, `$3$`],
        correct: 2,
        feedback: `Mivel csak $3$ fiú van, legfeljebb $3$ fiút választhatunk, így legalább $5 - 3 = 2$ lánynak biztosan kell lennie a mintában: $\\max(0; 5 - 3) = 2$.`,
      },
    ],
  },

  // ── 6. A két modell összehasonlítása ────────────────────────
  { type: 'section', title: 'Visszatevéses és visszatevés nélküli modell összehasonlítása' },
  {
    type: 'text',
    body: `Az emelt érettségin gyakran ugyanabban a szöveges feladatban szerepel mindkét modell — például az a) részben egy $20$ darabos dobozból húznak visszatevés nélkül, a b) részben pedig a teljes gyár termeléséből vesznek mintát. Az alábbi táblázat foglalja össze a két modell közötti legfontosabb különbségeket:

| Szempont | Visszatevéses (Binomiális) | Visszatevés nélküli (Hipergeometrikus) |
| --- | --- | --- |
| Sokaság mérete | Végtelen vagy visszatevéses | Véges $N$ ($K$ kedvező, $N - K$ egyéb) |
| Kísérletek kapcsolata | Egymástól **függetlenek** | **Nem függetlenek** (változik az arány) |
| Képlet $P(X = k)$-ra | $\\binom{n}{k} p^k (1 - p)^{n - k}$ | $\\dfrac{\\binom{K}{k}\\binom{N - K}{n - k}}{\\binom{N}{n}}$ |
| Várható érték $E(X)$ | $np$ | $n \\cdot \\dfrac{K}{N}$ |
| Szórásnégyzet $D^2(X)$ | $np(1 - p)$ | $n \\cdot \\dfrac{K}{N}\\left(1 - \\dfrac{K}{N}\\right) \\cdot \\dfrac{N - n}{N - 1}$ |`,
  },
  {
    type: 'figure',
    figure: <WithVsWithoutReplacementFigure maxWidth={540} />,
    caption: 'Kis sokaságnál (N = 10, n = 4) a két eloszlás élesen eltér, nagy sokaságnál (N = 1000, n = 4) azonban gyakorlatilag egybeesnek.',
  },
  {
    type: 'rule',
    title: 'Binomiális közelítés nagy sokaság esetén',
    body: `Ha a visszatevés nélküli mintavétel során a minta mérete nagyon kicsi az alapsokasághoz képest (ökölszabály: $\\frac{n}{N} \\le 0{,}05$, azaz a sokaság legfeljebb $5\\%$-át vesszük ki), akkor az egyes húzások közötti arányváltozás elhanyagolható, és a hipergeometrikus eloszlás kiválóan közelíthető a $p = \\frac{K}{N}$ paraméterű binomiális eloszlással:
$$
\\frac{\\binom{K}{k}\\binom{N - K}{n - k}}{\\binom{N}{n}} \\approx \\binom{n}{k} \\left(\\frac{K}{N}\\right)^k \\left(1 - \\frac{K}{N}\\right)^{n - k}.
$$
Az érettségin azonban **csak akkor** használj binomiális közelítést véges $N$ esetén, ha a feladat szövege kifejezetten engedi (vagy csak $p$ arányt ad meg $N$ nélkül)! Ha $N$ és $K$ adott és kezelhető méretű, mindig a pontos hipergeometrikus képletet használd!`,
  },

  // ── 7. Többkategóriás visszatevés nélküli húzások ───────────
  { type: 'section', title: 'Többkategóriás visszatevés nélküli húzások és lottófeladatok' },
  {
    type: 'text',
    body: `A hipergeometrikus gondolatmenet természetesen általánosítható kettőnél több csoportra is: például amikor egy urnában **piros, kék és zöld** golyók vannak, vagy egy $32$ lapos magyar kártyapakliból húzunk $4$ lapot és a négy szín (piros, tök, zöld, makk) eloszlását vizsgáljuk. A nevező továbbra is $\\binom{N}{n}$, a számlálóban pedig annyiszor szorzunk binomiális együtthatóval, ahány kategória van.`,
  },
  {
    type: 'rule',
    title: 'Többkategóriás (multihipergeometrikus) húzás képlete',
    body: `Ha az $N$ elemű sokaság nem $2$, hanem $r$ darab diszjunkt kategóriára oszlik (pl. $3$ különböző színű golyó, vagy a $4$ kártyaszín), méreteik $K_1, K_2, \\dots, K_r$ (ahol $K_1 + K_2 + \\dots + K_r = N$), akkor annak valószínűsége, hogy egy $n$ elemű, visszatevés nélküli mintában pontosan $k_1, k_2, \\dots, k_r$ elem kerül az egyes kategóriákból ($k_1 + k_2 + \\dots + k_r = n$):
$$
P(X_1 = k_1, \\dots, X_r = k_r) = \\frac{\\binom{K_1}{k_1} \\cdot \\binom{K_2}{k_2} \\cdots \\binom{K_r}{k_r}}{\\binom{N}{n}}.
$$`,
  },
  {
    type: 'figure',
    figure: <MulticategoryLotteryFigure maxWidth={540} />,
    caption: 'Háromszínű húzásnál a számlálóban 3 binomiális együttható szorzata szerepel; a felső számok összege N, az alsóké n.',
  },
  {
    type: 'rule',
    title: 'Lottófeladatok hipergeometrikus modellje',
    body: `Az ötös lottón $N = 90$ számból húznak ki $n = 5$ nyerőszámot; egy kitöltött szelvényen $K = 5$ számot jelölünk meg (és $N - K = 85$ számot nem). Annak valószínűsége, hogy pontosan $k$ találatunk lesz ($k \\in \\{0, 1, 2, 3, 4, 5\\}$):
$$
P(X = k) = \\frac{\\binom{5}{k}\\binom{85}{5 - k}}{\\binom{90}{5}}.
$$
Ugyanígy hatos lottón ($N = 45$, $K = 6$, $n = 6$): $P(X = k) = \\frac{\\binom{6}{k}\\binom{39}{6 - k}}{\\binom{45}{6}}$.`,
  },
  {
    type: 'tip',
    title: '„Mindhárom színből legalább egy” — esetszétválasztás vagy szitaformula!',
    body: `Ha például $3$ színből húzunk $4$ golyót és mindhárom színből legalább $1$-et szeretnénk, akkor a $4$-es összeget csak $2 + 1 + 1$ alakban bonthatjuk fel: vagy pirosból lesz $2$ ($2, 1, 1$), vagy kékből ($1, 2, 1$), vagy zöldből ($1, 1, 2$). Ezt a $3$ diszjunkt esetet külön kiszámoljuk és **összeadjuk** — így sokkal átláthatóbb és hibamentesebb, mint a bonyolult komplementer!`,
  },

  // ── 8. Ismeretlen n vagy p meghatározása ────────────────────
  { type: 'section', title: 'Ismeretlen mintanagyság vagy sikervalószínűség meghatározása' },
  {
    type: 'text',
    body: `Az emelt érettségi II. részének kedvelt típusa a **fordított kérdés**: nem a valószínűséget kell kiszámolni adott $n$ és $p$ mellett, hanem adott valószínűségi küszöbhöz (pl. „legalább $95\\%$” vagy „legalább $99\\%$”) kell meghatározni a legkisebb szükséges $n$ kísérletszámot, illetve két valószínűség egyenlőségéből az ismeretlen $p$ paramétert.`,
  },
  {
    type: 'rule',
    title: 'Logaritmusos egyenlőtlenség „legalább 1 siker” esetén',
    body: `Klasszikus emelt érettségi kérdés: *„Legalább hány kísérletet ($n$) kell elvégezni ahhoz, hogy legalább $c$ (pl. $0{,}95$ vagy $0{,}99$) valószínűséggel legyen legalább $1$ siker?”*
1. Írd fel a komplementerrel: $1 - (1 - p)^n \\ge c$.
2. Rendezd át: $(1 - p)^n \\le 1 - c$.
3. Vegyél mindkét oldalon $10$-es vagy természetes logaritmust! **FIGYELEM:** mivel $0 < 1 - p < 1$, ezért $\\ln(1 - p) < 0$ (negatív szám!), tehát az osztásnál az **egyenlőtlenségi jel megfordul**:
$$
n \\cdot \\ln(1 - p) \\le \\ln(1 - c) \\quad \\Longleftrightarrow \\quad n \\ge \\frac{\\ln(1 - c)}{\\ln(1 - p)}.
$$
4. Mivel $n$ egész szám, a kapott tizedes törtet **mindig felfelé** kerekítjük ($n_{\\min} = \\lceil \\dots \\rceil$)!`,
  },
  {
    type: 'figure',
    figure: <LogarithmicSampleSizeFigure maxWidth={540} />,
    caption: 'p = 0,2 esetén a 1 − 0,8ⁿ függvény n = 20,64-nél metszi a 0,99-es küszöbvonalat, ezért a legkisebb megfelelő egész n = 21.',
  },
  {
    type: 'tip',
    title: 'Ismeretlen p meghatározása egyenletből',
    body: `Ha $n$ adott és $p$ az ismeretlen — például „$3$ dobásból legalább egyszer legyen hatos legalább $0{,}8$ valószínűséggel” —, akkor $1 - (1 - p)^3 \\ge 0{,}8 \\iff (1 - p)^3 \\le 0{,}2 \\iff 1 - p \\le \\sqrt[3]{0{,}2} \\iff p \\ge 1 - \\sqrt[3]{0{,}2}$. Ha $P(X = k)$ egy adott értékkel egyenlő (pl. $P(X = 1) = P(X = 2)$), akkor egyszerűsíts a $p^k(1 - p)^{n-k}$ közös tényezőkkel, így **elsőfokú egyenletet** kapsz $p$-re!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy dobozban $4$ piros, $3$ kék és $2$ zöld golyó van. Visszatevés nélkül $3$-at húzunk. Mekkora a valószínűsége, hogy mindhárom különböző színű?`,
        options: [
          `$\\frac{4 \\cdot 3 \\cdot 2}{\\binom{9}{3}} = \\frac{24}{84} = \\frac{2}{7}$`,
          `$\\frac{4 \\cdot 3 \\cdot 2}{9^3} = \\frac{24}{729}$`,
          `$\\frac{\\binom{4}{1} + \\binom{3}{1} + \\binom{2}{1}}{\\binom{9}{3}} = \\frac{9}{84}$`,
          `$\\frac{4 \\cdot 3 \\cdot 2}{9 \\cdot 8 \\cdot 7} = \\frac{1}{21}$`,
        ],
        correct: 0,
        feedback: `Minden színből $1$-et választunk: $\\frac{\\binom{4}{1}\\binom{3}{1}\\binom{2}{1}}{\\binom{9}{3}} = \\frac{24}{84} = \\frac{2}{7}$.`,
      },
      {
        question: `Legalább hányszor kell feldobni egy szabályos pénzérmét ahhoz, hogy legalább $99\\%$ valószínűséggel legyen köztük legalább egy fej?`,
        options: [`$6$`, `$7$`, `$8$`, `$10$`],
        correct: 1,
        feedback: `$1 - 0{,}5^n \\ge 0{,}99 \\iff 0{,}5^n \\le 0{,}01 \\iff 2^n \\ge 100$. Mivel $2^6 = 64 < 100$ és $2^7 = 128 \\ge 100$, legalább $n = 7$ dobás kell.`,
      },
      {
        question: `Ha $X \\sim B(5; p)$ és $P(X = 2) = P(X = 3)$, akkor mennyi $p$ ($0 < p < 1$)?`,
        options: [`$0{,}2$`, `$0{,}4$`, `$0{,}5$`, `$0{,}6$`],
        correct: 2,
        feedback: `$\\binom{5}{2}p^2(1-p)^3 = \\binom{5}{3}p^3(1-p)^2$. Mivel $\\binom{5}{2} = \\binom{5}{3} = 10$, egyszerűsítés után $1 - p = p \\implies p = 0{,}5$.`,
      },
    ],
  },

  // ── 9. Szöveges emelt érettségi modellezés ──────────────────
  { type: 'section', title: 'Szöveges emelt érettségi modellezés' },
  {
    type: 'rule',
    title: 'Négy tipikus emelt érettségi szövegkörnyezet',
    body: `1. **Minőségellenőrzés:** ha a gyár teljes termelésének $p$ része selejtes és $n$ terméket vizsgálunk $\\implies$ **binomiális**. Ha egy konkrét $N$ darabos dobozból/szállítmányból veszünk ki $n$ darabot visszatevés nélkül $\\implies$ **hipergeometrikus**.
2. **Tesztkitöltés:** egy $n$ kérdéses feleletválasztós tesztben minden kérdésnél $m$ válaszlehetőségből $1$ helyes, és a vizsgázó véletlenszerűen tippel $\\implies$ $X \\sim B\\!\\left(n; \\frac{1}{m}\\right)$. Az átmenés feltétele általában $P(X \\ge k_0)$.
3. **Genetika (Mendel-öröklődés):** egy-egy utód adott tulajdonságának megjelenése egymástól független, azonos $p$ (pl. $\\frac{1}{4}$ vagy $\\frac{3}{4}$) valószínűségű $\\implies$ $n$ utód esetén **binomiális**.
4. **Választási / közvélemény-kutatási mintavétel:** nagy lakosságból (pl. egy ország szavazói) kis $n$ fős minta esetén a függetlenség gyakorlatilag teljesül $\\implies$ **binomiális**; egyetlen iskolai osztályból vagy kis bizottságból választva $\\implies$ **hipergeometrikus**.`,
  },
  {
    type: 'rule',
    title: 'Ötlépéses vizsgastratégia mintavételi feladatokra',
    body: `Minden emelt szintű valószínűségszámítási feladatnál kövesd ezt az $5$ lépést (az OH javítási útmutatója külön pontozza a modell felismerését és a képlet felírását!):
1. **Döntsd el a modellt:** visszatevéses / független (**binomiális**) vagy véges sokaságból visszatevés nélküli (**hipergeometrikus**)?
2. **Nevezd meg a paramétereket:** $n, p, k$ (vagy $N, K, n, k$) egyértelműen leírva!
3. **Írd fel a tartományt:** pontosan mely $k$ értékek kedvezőek? Érdemes-e komplementerre áttérni?
4. **Írd fel először a pontos képletet**, és csak utána kerekíts!
5. **Ellenőrizd a nagyságrendet:** $0 \\le P \\le 1$, és összevethető-e a $E(X) = np$ várható értékkel?`,
  },
  {
    type: 'tip',
    title: 'Kerekítés és pontosság az emelt érettségin',
    body: `Az OH javítási útmutatók rendszerint **3 vagy 4 tizedesjegyre** (vagy 1–2 tizedesjegyű százalékra) kérik a valószínűséget. Köztes számításnál **soha ne kerekíts** korán (tárolj legalább 5–6 értékes jegyet a számológép memóriájában), különösen akkor ne, ha több tagot adsz össze vagy $1$-ből vonsz ki!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy $10$ kérdéses tesztben minden kérdésnél $4$ válaszlehetőség van, ezek közül pontosan $1$ helyes. Valaki minden kérdésre véletlenszerűen tippel. Mennyi a helyes válaszok várható értéke?`,
        options: [`$2$`, `$2{,}5$`, `$4$`, `$0{,}25$`],
        correct: 1,
        feedback: `$X \\sim B(10; 0{,}25)$, így $E(X) = np = 10 \\cdot 0{,}25 = 2{,}5$.`,
      },
      {
        question: `Egy $25$ fős osztályban $10$ fiú és $15$ lány van. Sorsolással $4$ tanulót választanak ki a diákönkormányzatba. Melyik eloszlással számoljuk ki pontosan, hogy pontosan $2$ fiú kerül-e be?`,
        options: [
          `Binomiális eloszlással ($n = 4, p = 0{,}4$)`,
          `Hipergeometrikus eloszlással ($N = 25, K = 10, n = 4$)`,
          `Mindkettő pontosan ugyanazt az eredményt adja`,
          `Egyenletes eloszlással`,
        ],
        correct: 1,
        feedback: `A $25$ fős osztály kis véges sokaság ($n/N = 4/25 = 16\\%$), és egy tanulót nem választhatnak kétszer, tehát pontosan **hipergeometrikus** eloszlás.`,
      },
      {
        question: `Két hordozó szülőnél egy recesszív öröklődő tulajdonság minden gyermeknél egymástól függetlenül $0{,}25$ valószínűséggel jelenik meg. Mi a valószínűsége, hogy $3$ gyermek közül legalább $1$-nél megjelenik?`,
        options: [
          `$1 - 0{,}25^3 = 0{,}9844$`,
          `$1 - 0{,}75^3 = 0{,}5781$`,
          `$3 \\cdot 0{,}25 = 0{,}75$`,
          `$\\binom{3}{1} \\cdot 0{,}25 \\cdot 0{,}75^2 = 0{,}4219$`,
        ],
        correct: 1,
        feedback: `Komplementerrel: $P(X \\ge 1) = 1 - P(X = 0) = 1 - 0{,}75^3 = 1 - \\frac{27}{64} = \\frac{37}{64} \\approx 0{,}5781$.`,
      },
      {
        question: `Egy $10\\,000$ fős város lakosságának $30\\%$-a sportol rendszeresen. Visszatevés nélkül megkérdezünk $8$ véletlenszerűen kiválasztott lakost. Miért használható itt kiváló pontossággal a $B(8; 0{,}3)$ modell?`,
        options: [
          `Mert $8$ páros szám`,
          `Mert a mintavételi arány $\\frac{8}{10\\,000} = 0{,}08\\% \\ll 5\\%$, így a visszatevés hiánya elhanyagolható`,
          `Mert a hipergeometrikus eloszlás csak $N \\le 100$-ig létezik`,
          `Mert $E(X) = 2{,}4$ nem egész szám`,
        ],
        correct: 1,
        feedback: `Ha $\\frac{n}{N} \\le 0{,}05$, a sokaság összetétele gyakorlatilag nem változik a húzások során, így a binomiális közelítés kiemelkedően pontos.`,
      },
    ],
  },

  // ── Összefoglaló + link ─────────────────────────────────────
  {
    type: 'text',
    body: `**Gyors döntési útmutató a vizsgára — melyik képletet válaszd?**

| Feladat típusa | Modell | Alapképlet | Tipikus kulcsszavak |
| --- | --- | --- | --- |
| Független ismétlés / visszatevés | Binomiális $B(n; p)$ | $\\binom{n}{k}p^k(1-p)^{n-k}$ | „visszatevéssel”, „függetlenül”, „selejtarány $p$” |
| Véges sokaságból visszatevés nélkül | Hipergeometrikus | $\\dfrac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}$ | „egyszerre húzunk”, „dobozból $n$ db-ot” |
| $r \\ge 3$ szín / kategória visszatevés nélkül | Multihipergeometrikus | $\\dfrac{\\binom{K_1}{k_1}\\cdots\\binom{K_r}{k_r}}{\\binom{N}{n}}$ | „piros, kék, zöld”, „kártyaszínek” |
| Legalább $1$ siker $\\ge c$ eséllyel | Logaritmusos egyenlőtlenség | $n \\ge \\dfrac{\\ln(1 - c)}{\\ln(1 - p)}$ | „legalább hányat kell húzni / dobni?” |`,
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Binomiális eloszlás (visszatevéses / független):** $n$ független kísérlet, állandó $p$ sikervalószínűség esetén $P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k}$ ($k = 0, 1, \\dots, n$).',
      '**Jellemzők binomiális eloszlásnál:** $E(X) = np$, $D(X) = \\sqrt{np(1 - p)}$; a legvalószínűbb érték (módusz) $\\lfloor(n + 1)p\\rfloor$ (vagy ha $(n + 1)p$ egész, akkor $(n + 1)p - 1$ és $(n + 1)p$).',
      '**Komplementer szabály:** „legalább $1$” $= 1 - P(X = 0)$, „legalább $2$” $= 1 - P(X = 0) - P(X = 1)$; ismeretlen $n$-nél a $1 - (1 - p)^n \\ge c$ egyenlőtlenséget logaritmussal oldjuk meg (figyelve a $\\ln(1 - p) < 0$ miatti előjelváltásra!).',
      '**Hipergeometrikus eloszlás (visszatevés nélküli):** $N$ elemből ($K$ kedvező, $N - K$ egyéb) $n$ elemet kiválasztva $P(X = k) = \\dfrac{\\binom{K}{k}\\binom{N - K}{n - k}}{\\binom{N}{n}}$, várható értéke $E(X) = n\\cdot\\frac{K}{N}$.',
      '**Többkategóriás húzás és közelítés:** $r$ kategória esetén a számlálóban $\\binom{K_1}{k_1}\\cdots\\binom{K_r}{k_r}$ áll (felsők összege $N$, alsóké $n$); ha $\\frac{n}{N} \\le 0{,}05$, a binomiális eloszlás kiválóan közelíti a hipergeometrikust.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Most nézd meg a **Kidolgozott feladatok** fülön a 9 lépésenként megoldott példát, az 5 leggyakoribb emelt érettségi hibát és a 3 teljes OH-pontozású vizsgafeladatot!`,
  },
];
