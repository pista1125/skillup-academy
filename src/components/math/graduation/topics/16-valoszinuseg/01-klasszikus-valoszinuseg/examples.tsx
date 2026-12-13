import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AxiomsAdditionVennFigure,
  CoinTreeDiagramFigure,
  TwoDiceTableFigure,
  UrnModelFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 16.1 Klasszikus valószínűség – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const klasszikusValoszinusegExamples: GradLessonBlock[] = [
  // ── 1–7. Közös példák (közép + emelt) ────────────────────────
  {
    type: 'example',
    title: 'Relatív gyakoriság és elméleti valószínűség összevetése',
    difficulty: 1,
    basedOn: 'Relatív gyakoriság és statisztikai valószínűség',
    problem: `Egy szabályos hatoldalú dobókockával $250$-szer dobtak, és a $6$-os szám $45$-ször jelent meg.
a) Számítsd ki a $6$-os dobás relatív gyakoriságát!
b) Mennyivel tér el ez a $6$-os dobás elméleti valószínűségétől?
c) Egy gyárban $800$ megvizsgált alkatrészből $24$ volt hibás. Becsüld meg a selejtarányt, és mondd meg, $5000$ alkatrészben várhatóan hány hibás lesz!`,
    steps: [
      {
        text: `**a)** A relatív gyakoriság a kedvező kísérletek és az összes kísérlet hányadosa:
$$
g_{250}(6) = \\frac{45}{250} = \\frac{9}{50} = 0{,}18 = 18\\%.
$$`,
      },
      {
        text: `**b)** Szabályos dobókockánál a $6$-os dobás elméleti valószínűsége:
$$
P(6) = \\frac{1}{6} \\approx 0{,}1667 = 16{,}67\\%.
$$
Az eltérés: $0{,}18 - 0{,}1667 = 0{,}0133$ (kb. $1{,}33$ százalékpont), ami $250$ dobásnál természetes véletlen ingadozás.`,
      },
      {
        text: `**c)** A tapasztalati selejtarány (statisztikai valószínűség):
$$
p \\approx \\frac{24}{800} = \\frac{3}{100} = 0{,}03 = 3\\%.
$$
Így $5000$ alkatrész között várhatóan $5000 \\cdot 0{,}03 = 150$ hibás darab lesz.`,
      },
    ],
    answer: `a) $0{,}18$ ($18\\%$). b) Kb. $0{,}0133$ ($1{,}33$ százalékpont). c) $3\\%$, várhatóan $150$ hibás alkatrész.`,
  },

  {
    type: 'example',
    title: 'Két dobókocka dobása táblázattal',
    difficulty: 1,
    basedOn: 'Táblázatos és fa-diagramos összeszámlálás',
    problem: `Két szabályos dobókockával egyszerre dobunk. Számítsd ki a valószínűségét, hogy a két dobott szám:
a) összege pontosan $7$;
b) összege legalább $10$;
c) szorzata páros!`,
    figure: <TwoDiceTableFigure maxWidth={460} />,
    steps: [
      {
        text: `Képzeletben megkülönböztetjük a két kockát (1. piros, 2. kék), így $|\\Omega| = 6 \\cdot 6 = 36$ egyenlő esélyű számpárunk van.`,
      },
      {
        text: `**a)** A $7$-es összeget adó párok: $(1;6), (2;5), (3;4), (4;3), (5;2), (6;1)$ — összesen $6$ eset:
$$
P(\\text{összeg} = 7) = \\frac{6}{36} = \\frac{1}{6} \\approx 0{,}1667.
$$`,
      },
      {
        text: `**b)** A legalább $10$-es összegek ($10, 11, 12$):
- $10$: $(4;6), (5;5), (6;4)$ ($3$ eset);
- $11$: $(5;6), (6;5)$ ($2$ eset);
- $12$: $(6;6)$ ($1$ eset).
Összesen $3 + 2 + 1 = 6$ kedvező eset, tehát $P(\\text{összeg} \\ge 10) = \\frac{6}{36} = \\frac{1}{6}$.`,
      },
      {
        text: `**c)** Használjuk a **komplementer eseményt**! Két egész szám szorzata pontosan akkor páratlan, ha **mindkét** szám páratlan. Páratlan szám $3$ van ($1, 3, 5$), így a páratlan szorzatú párok száma $3 \\cdot 3 = 9$.
$$
P(\\text{páros szorzat}) = 1 - \\frac{9}{36} = 1 - \\frac{1}{4} = \\frac{3}{4} = 0{,}75.
$$`,
      },
    ],
    answer: `a) $\\frac{1}{6}$, b) $\\frac{1}{6}$, c) $\\frac{3}{4}$.`,
  },

  {
    type: 'example',
    title: 'Három pénzérme feldobása fa-diagrammal',
    difficulty: 1,
    basedOn: 'Táblázatos és fa-diagramos összeszámlálás',
    problem: `Három szabályos pénzérmét egyszerre feldobunk. Mennyi a valószínűsége, hogy:
a) pontosan $2$ fej lesz;
b) legalább $2$ fej lesz;
c) mindhárom érme ugyanarra az oldalára esik?`,
    figure: <CoinTreeDiagramFigure maxWidth={460} />,
    steps: [
      {
        text: `A fa-diagram alapján $|\\Omega| = 2^3 = 8$ egyenlő esélyű kimenetel van:
$\\text{FFF, FFÍ, FÍF, FÍÍ, ÍFF, ÍFÍ, ÍÍF, ÍÍÍ}$.`,
      },
      {
        text: `**a)** Pontosan $2$ fej: $\\text{FFÍ, FÍF, ÍFF}$ ($3$ eset), tehát $P(A) = \\frac{3}{8} = 0{,}375$.`,
      },
      {
        text: `**b)** Legalább $2$ fej = pontosan $2$ fej vagy $3$ fej ($\\text{FFF}$): $3 + 1 = 4$ eset, tehát $P(B) = \\frac{4}{8} = \\frac{1}{2} = 0{,}5$.`,
      },
      {
        text: `**c)** Mindhárom azonos: $\\text{FFF}$ vagy $\\text{ÍÍÍ}$ ($2$ eset), tehát $P(C) = \\frac{2}{8} = \\frac{1}{4} = 0{,}25$.`,
      },
    ],
    answer: `a) $\\frac{3}{8}$, b) $\\frac{1}{2}$, c) $\\frac{1}{4}$.`,
  },

  {
    type: 'example',
    title: 'Urnamodell: golyóhúzás visszatevés nélkül és komplementer',
    difficulty: 2,
    basedOn: 'Klasszikus valószínűség kombinatorikával és urnamodell',
    problem: `Egy dobozban $5$ piros és $3$ kék golyó van. Egyszerre kihúzunk $2$ golyót. Mennyi a valószínűsége, hogy:
a) különböző színűeket húzunk;
b) legalább az egyik piros lesz?`,
    figure: <UrnModelFigure maxWidth={460} />,
    steps: [
      {
        text: `Összesen $N = 8$ golyó van, egyszerre $n = 2$-t húzunk (sorrend nem számít, visszatevés nincs):
$$
|\\Omega| = \\binom{8}{2} = \\frac{8 \\cdot 7}{2} = 28.
$$`,
      },
      {
        text: `**a)** Különböző színű = $1$ piros és $1$ kék:
$$
|A| = \\binom{5}{1} \\cdot \\binom{3}{1} = 5 \\cdot 3 = 15 \\implies P(A) = \\frac{15}{28} \\approx 0{,}5357.
$$`,
      },
      {
        text: `**b)** A „legalább $1$ piros” ellentéte a „mindkettő kék” ($0$ piros):
$$
|\\overline{B}| = \\binom{3}{2} = 3 \\implies P(B) = 1 - \\frac{3}{28} = \\frac{25}{28} \\approx 0{,}8929.
$$`,
      },
    ],
    answer: `a) $\\frac{15}{28}$, b) $\\frac{25}{28}$.`,
  },

  {
    type: 'example',
    title: 'Számjegyekből képzett számok és oszthatóság (nullával)',
    difficulty: 2,
    basedOn: 'Számjegyekből képzett számok és sorba állításos valószínűségek',
    problem: `A $0, 1, 2, 3, 4$ számjegyekből ismétlés nélkül véletlenszerűen alkotunk egy négyjegyű számot. Mennyi a valószínűsége, hogy a kapott szám **páros**?`,
    steps: [
      {
        text: `**Összes eset ($|\\Omega|$):** az első helyre a $0$ nem kerülhet, tehát $4$-féle számjegyet választhatunk; a maradék $3$ helyre a megmaradt $4$ számjegyből sorban $4 \\cdot 3 \\cdot 2$-féleképpen:
$$
|\\Omega| = 4 \\cdot 4 \\cdot 3 \\cdot 2 = 96.
$$`,
      },
      {
        text: `**Kedvező esetek ($|A|$):** mivel a $0$ az első helyre nem kerülhet, **bontsuk két esetre** az utolsó számjegy szerint!
- **1. eset: $0$-ra végződik.** Az utolsó hely fix ($1$-féle), az első három helyre a maradék $4$ számjegyből $4 \\cdot 3 \\cdot 2 = 24$ szám képezhető.
- **2. eset: $2$-re vagy $4$-re végződik ($2$-féle).** Az első helyre nem kerülhet sem az utolsó jegy, sem a $0$, tehát $3$-féleképpen választhatunk; a középső két helyre a maradék $3$ számjegyből $3 \\cdot 2 = 6$-féleképpen. Ez $2 \\cdot 3 \\cdot 3 \\cdot 2 = 36$ szám.`,
      },
      {
        text: `Összesen $|A| = 24 + 36 = 60$, így a valószínűség:
$$
P(A) = \\frac{60}{96} = \\frac{5}{8} = 0{,}625.
$$`,
      },
    ],
    answer: `$\\frac{5}{8} = 0{,}625$ ($62{,}5\\%$).`,
  },

  {
    type: 'example',
    title: 'Sorba állítás blokk-módszerrel',
    difficulty: 2,
    basedOn: 'Számjegyekből képzett számok és sorba állításos valószínűségek',
    problem: `Egy polcra véletlenszerű sorrendben felteszünk $4$ különböző matekkönyvet és $3$ különböző fizikakönyvet. Mennyi a valószínűsége, hogy:
a) a $3$ fizikakönyv egymás mellett áll;
b) semelyik két fizikakönyv nem áll egymás mellett?`,
    steps: [
      {
        text: `Összesen $7$ különböző könyv van, így $|\\Omega| = 7! = 5040$.`,
      },
      {
        text: `**a)** Kössük össze a $3$ fizikakönyvet egyetlen blokkba! Ekkor $4 + 1 = 5$ objektumot állítunk sorba ($5!$-féleképpen), a blokkon belül pedig a $3$ fizikakönyv $3!$-féleképpen rendezhető:
$$
P(A) = \\frac{5! \\cdot 3!}{7!} = \\frac{5! \\cdot 6}{7 \\cdot 6 \\cdot 5!} = \\frac{1}{7} \\approx 0{,}1429.
$$`,
      },
      {
        text: `**b)** Először tegyük fel a $4$ matekkönyvet ($4!$-féleképpen). Ezek között és a két szélén $5$ üres hely (köz) keletkezik: $\\_ \\; M \\; \\_ \\; M \\; \\_ \\; M \\; \\_ \\; M \\; \\_$.
Ebből az $5$ helyből kiválasztunk $3$-at a fizikakönyveknek ($\\binom{5}{3} = 10$), és a $3$ különböző fizikakönyvet $3!$-féleképpen helyezzük el oda:
$$
P(B) = \\frac{4! \\cdot \\binom{5}{3} \\cdot 3!}{7!} = \\frac{24 \\cdot 10 \\cdot 6}{5040} = \\frac{1440}{5040} = \\frac{2}{7} \\approx 0{,}2857.
$$`,
      },
    ],
    answer: `a) $\\frac{1}{7}$, b) $\\frac{2}{7}$.`,
  },

  {
    type: 'example',
    title: 'Sorsolási sorrend függetlensége (szimmetria-érvelés)',
    difficulty: 2,
    basedOn: 'Szimmetria-érvelés a valószínűségszámításban',
    problem: `Egy kalapban $12$ egyforma cédula van, amelyek közül $3$-ra az van írva, hogy „felel”, a többi üres. A $12$ diák sorban egymás után húz egy-egy cédulát visszatevés nélkül.
a) Mennyi a valószínűsége, hogy az $5.$ diák húz „felel” cédulát?
b) Mennyi a valószínűsége, hogy a $12$ diák közül az első kettő közül egyik sem felel?`,
    steps: [
      {
        text: `**a)** Szimmetria-érveléssel: a $12$ cédula mind a $12!$ sorrendje egyenlő esélyű, ezért az $5.$ pozícióra ugyanakkora eséllyel kerül „felel” cédula, mint az $1.$ pozícióra:
$$
P(A) = \\frac{3}{12} = \\frac{1}{4} = 0{,}25.
$$`,
      },
      {
        text: `**b)** Az első két diák gyakorlatilag $2$ cédulát húz ki visszatevés nélkül a $12$-ből ($9$ üres, $3$ felel). Annak valószínűsége, hogy mindkettő üres:
$$
P(B) = \\frac{\\binom{9}{2}}{\\binom{12}{2}} = \\frac{36}{66} = \\frac{6}{11} \\approx 0{,}5455.
$$`,
      },
    ],
    answer: `a) $\\frac{1}{4}$, b) $\\frac{6}{11}$.`,
  },

  // ── 8–11. Emelt szintű példák ────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Valószínűségi axiómák, összeadási tétel és De Morgan-szabályok',
    difficulty: 2,
    basedOn: 'A valószínűség axiómái és alapvető következményeik',
    problem: `Egy évfolyam tanulóinak $65\\%$-a tanul angolul ($A$), $40\\%$-a németül ($B$), és $20\\%$-a mindkét nyelvet tanulja. Véletlenszerűen kiválasztunk egy tanulót. Számítsd ki a valószínűségét, hogy:
a) legalább az egyik nyelvet tanulja ($A \\cup B$);
b) egyik nyelvet sem tanulja ($\\overline{A} \\cap \\overline{B}$);
c) pontosan az egyik nyelvet tanulja!`,
    figure: <AxiomsAdditionVennFigure maxWidth={460} />,
    steps: [
      {
        text: `Adott: $P(A) = 0{,}65$, $P(B) = 0{,}40$, $P(A \\cap B) = 0{,}20$.`,
      },
      {
        text: `**a)** Az összeadási tétellel:
$$
P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0{,}65 + 0{,}40 - 0{,}20 = 0{,}85.
$$`,
      },
      {
        text: `**b)** De Morgan-azonossággal $\\overline{A} \\cap \\overline{B} = \\overline{A \\cup B}$, így:
$$
P(\\overline{A} \\cap \\overline{B}) = 1 - P(A \\cup B) = 1 - 0{,}85 = 0{,}15.
$$`,
      },
      {
        text: `**c)** Csak angol: $P(A \\setminus B) = 0{,}65 - 0{,}20 = 0{,}45$. Csak német: $P(B \\setminus A) = 0{,}40 - 0{,}20 = 0{,}20$.
A két esemény kizárja egymást, így az additivitás alapján:
$$
P(\\text{pontosan egy}) = 0{,}45 + 0{,}20 = 0{,}65.
$$`,
      },
    ],
    answer: `a) $0{,}85$, b) $0{,}15$, c) $0{,}65$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Francia kártya: pontosan egy pár 5 lapos húzásban',
    difficulty: 3,
    basedOn: 'Összetett kombinatorikus valószínűségi modellek',
    problem: `Egy $52$ lapos francia kártyából véletlenszerűen kihúzunk $5$ lapot. Mennyi a valószínűsége, hogy a kihúzott lapok között **pontosan egy pár** van (vagyis $2$ lap azonos értékű, a másik $3$ lap pedig egymástól is és a pártól is különböző értékű)?`,
    steps: [
      {
        text: `**Összes eset:** $|\\Omega| = \\binom{52}{5} = 2\\,598\\,960$.`,
      },
      {
        text: `**Kedvező esetek felépítése lépésenként:**
1. Kiválasztjuk a pár értékét a $13$-ból: $\\binom{13}{1} = 13$-féleképpen.
2. Ebből az értékből kiválasztunk $2$ színt a $4$-ből: $\\binom{4}{2} = 6$-féleképpen.
3. A maradék $12$ értékből **egyszerre** kiválasztjuk a másik $3$ lap különböző értékeit: $\\binom{12}{3} = 220$-féleképpen.
4. E $3$ lap mindegyikéhez $4$-féleképpen választunk színt: $4^3 = 64$-féleképpen.`,
      },
      {
        text: `A szorzási szabállyal:
$$
|A| = 13 \\cdot 6 \\cdot 220 \\cdot 64 = 1\\,098\\,240.
$$
A keresett valószínűség:
$$
P(A) = \\frac{1\\,098\\,240}{2\\,598\\,960} = \\frac{352}{833} \\approx 0{,}4226.
$$`,
      },
    ],
    answer: `$\\frac{352}{833} \\approx 0{,}4226$ ($42{,}26\\%$).`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Szita-formula alkalmazása: minden színből legalább egy',
    difficulty: 3,
    basedOn: 'Szita-formula és körasztalos, szomszédsági valószínűségek',
    problem: `Egy dobozban $4$ piros, $4$ kék és $4$ zöld golyó van. Egyszerre kihúzunk $5$ golyót. Mennyi a valószínűsége, hogy **mindhárom színből** húzunk legalább egyet?`,
    steps: [
      {
        text: `Összes eset: $|\\Omega| = \\binom{12}{5} = 792$.
Használjuk a komplementert és a **szita-formulát**! Jelölje $R, K, Z$ azt az eseményt, hogy **nem húzunk** pirosat, kéket, illetve zöldet. A keresett esemény ellentéte $R \\cup K \\cup Z$ („legalább egy szín kimarad”).`,
      },
      {
        text: `Számítsuk ki az egyes tagokat:
- Egy szín kimarad (a maradék $8$ golyóból húzunk $5$-öt): $|R| = |K| = |Z| = \\binom{8}{5} = 56$.
- Két szín kimarad (a maradék $4$ golyóból kellene $5$-öt húzni — lehetetlen!): $|R \\cap K| = |R \\cap Z| = |K \\cap Z| = 0$.
- Mindhárom szín kimarad: $|R \\cap K \\cap Z| = 0$.`,
      },
      {
        text: `A szita-formulával:
$$
|R \\cup K \\cup Z| = 3 \\cdot 56 - 0 + 0 = 168.
$$
Így a kedvező esetek száma $792 - 168 = 624$, a valószínűség pedig:
$$
P(\\text{mindhárom színből}) = \\frac{624}{792} = \\frac{26}{33} \\approx 0{,}7879.
$$`,
      },
    ],
    answer: `$\\frac{26}{33} \\approx 0{,}7879$ ($78{,}79\\%$).`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Körasztal: szomszédság és szemben ülés',
    difficulty: 2,
    basedOn: 'Szita-formula és körasztalos, szomszédsági valószínűségek',
    problem: `Egy $8$ személyes kerek asztalhoz véletlenszerűen leül $8$ barát, köztük Dóra és Gergő. Mennyi a valószínűsége, hogy:
a) Dóra és Gergő egymás mellé ül;
b) pontosan egymással szemben ülnek;
c) pontosan egy fő ül közöttük?`,
    steps: [
      {
        text: `Ültessük le először Dórát az asztal bármelyik székére! A maradék $7$ szék mindegyikére egyenlő eséllyel ($\\frac{1}{7}$ valószínűséggel) ülhet le Gergő.`,
      },
      {
        text: `**a)** Dóra mellett balra és jobbra összesen $2$ szék van:
$$
P(\\text{egymás mellett}) = \\frac{2}{7} \\approx 0{,}2857.
$$`,
      },
      {
        text: `**b)** A $8$ személyes kerek asztalon Dórával pontosan szemben $1$ szék van (mindkét irányban $3$–$3$ ember választja el őket):
$$
P(\\text{szemben}) = \\frac{1}{7} \\approx 0{,}1429.
$$`,
      },
      {
        text: `**c)** Dórától balra a $2.$ és jobbra a $2.$ szék esetén ül pontosan egy fő közöttük — ez $2$ kedvező szék:
$$
P(\\text{pontosan 1 fő köztük}) = \\frac{2}{7} \\approx 0{,}2857.
$$`,
      },
    ],
    answer: `a) $\\frac{2}{7}$, b) $\\frac{1}{7}$, c) $\\frac{2}{7}$.`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Két dobókocka összegénél a 11 összeget egyenlő esélyűnek venni',
    wrong: `„Két dobókockával a lehetséges összegek $2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12$, azaz $11$ eset van, tehát $P(\\text{összeg} = 7) = \\frac{1}{11}$.”`,
    why: `A klasszikus képlet ($\\frac{\\text{kedvező}}{\\text{összes}}$) csak **egyenlő esélyű** elemi eseményekre használható. A $11$ lehetséges összeg nem ilyen: a $7$ hatféleképpen jöhet ki, a $2$ csak egyféleképpen.`,
    right: `Az egyenlő esélyű elemi események a rendezett dobáspárok ($6 \\cdot 6 = 36$ pár). A $7$-es összeg $6$ párral jöhet ki, a $2$-es csak $1$ párral, tehát $P(\\text{összeg} = 7) = \\frac{6}{36} = \\frac{1}{6}$.`,
  },

  {
    type: 'mistake',
    title: 'Számlálóban és nevezőben eltérő modell használata (sorrend keverése)',
    wrong: `„Egy dobozban $5$ piros és $3$ kék golyó van. Kihúzunk $2$-t. Hogy $1$ piros és $1$ kék legyen: az összes eset $8 \\cdot 7 = 56$ (sorrenddel), a kedvező $5 \\cdot 3 = 15$ (sorrend nélkül), így $P = \\frac{15}{56}$.”`,
    why: `A nevező sorrendet figyelembe vevő (rendezett) párokat számol, a számláló viszont sorrend nélkülieket. A két szám így nem ugyanazt a fajta eseményt számolja, a hányadosuk nem valószínűség.`,
    right: `Ha a nevezőben figyelembe vetted a húzási sorrendet ($8 \\cdot 7 = 56$), akkor a számlálóban is figyelembe kell venni (előbb piros majd kék: $5 \\cdot 3$, vagy előbb kék majd piros: $3 \\cdot 5$, összesen $30$), így $P = \\frac{30}{56} = \\frac{15}{28}$. Sorrend nélkül: $\\frac{5 \\cdot 3}{\\binom{8}{2}} = \\frac{15}{28}$.`,
  },

  {
    type: 'mistake',
    title: '1-nél nagyobb valószínűség (metszet levonásának elhagyása)',
    wrong: `„Egy kártyalap húzásánál $P(\\text{piros}) = \\frac{1}{2}$ és $P(\\text{számos lap}) = \\frac{9}{13}$, tehát $P(\\text{piros vagy számos}) = \\frac{1}{2} + \\frac{9}{13} = \\frac{31}{26} \\approx 1{,}19$.”`,
    why: `A $P(A \\cup B) = P(A) + P(B)$ képlet csak egymást kizáró eseményekre igaz. A piros számos lapok mindkét eseményben benne vannak, így kétszer számoltuk őket; az $1$-nél nagyobb eredmény ezt jelzi.`,
    right: `A két esemény nem zárja ki egymást (vannak piros számos lapok is), ezért az összeadási tétellel le kell vonni a metszetet: $P(A \\cup B) = \\frac{26}{52} + \\frac{36}{52} - \\frac{18}{52} = \\frac{44}{52} = \\frac{11}{13}$.`,
  },

  {
    type: 'mistake',
    title: 'Szerencsejátékos tévhit (előző dobások hatása)',
    wrong: `„Egy szabályos pénzérmével négyszer egymás után fejet dobtam. Most már biztosan nagyobb eséllyel lesz írás az 5. dobásnál, mert a fejeknek és írásoknak ki kell egyenlítődniük!”`,
    why: `A dobások **függetlenek**: az érme nem „emlékszik” a korábbi eredményekre. A nagy számok törvénye hosszú távú arányról szól, nem arról, hogy a következő dobásnak ki kell egyenlítenie az eddigieket.`,
    right: `A szabályos pénzérmének nincs memóriája: az $5.$ dobás kimenetele független az előző néggyel, így az írás valószínűsége továbbra is pontosan $\\frac{1}{2}$. (Csak előre, a sorozat kezdete előtt volt kicsi az esélye az $5$ egymás utáni fejnek: $\\frac{1}{32}$.)`,
  },

  {
    type: 'mistake',
    title: 'Visszatevéses és visszatevés nélküli húzás összekeverése',
    wrong: `„Egy dobozban $4$ piros és $6$ kék golyó van. Egyszerre kihúzunk kettőt. Annak valószínűsége, hogy mindkettő piros: $\\frac{4}{10} \\cdot \\frac{4}{10} = \\frac{16}{100}$.”`,
    why: `A $\\frac{4}{10} \\cdot \\frac{4}{10}$ szorzat azt feltételezi, hogy a második húzásnál ugyanaz a doboz tartalma, mint az elsőnél (visszatevés). Egyszerre húzva viszont az első kihúzott golyó már nincs a dobozban.`,
    right: `Az **egyszerre** történő húzás **visszatevés nélküli**! Az első piros után már csak $3$ piros marad a $9$ golyó között, így $P = \\frac{4}{10} \\cdot \\frac{3}{9} = \\frac{12}{90} = \\frac{2}{15}$ (kombinációval: $\\frac{\\binom{4}{2}}{\\binom{10}{2}} = \\frac{6}{45} = \\frac{2}{15}$).`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat ────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Iskolai tombola és urnamodell',
    points: 12,
    problem: `Egy iskolai rendezvényen $20$ tombolaszelvényt készítettek, amelyek közül $5$ nyerő, a többi $15$ üres. Anna egyszerre megvásárol $3$ szelvényt.
a) Hányféleképpen választható ki a $3$ szelvény a $20$-ból?
b) Mennyi a valószínűsége, hogy Anna pontosan $1$ nyerő szelvényt húz?
c) Mennyi a valószínűsége, hogy Anna legalább $1$ nyerő szelvényt húz?`,
    steps: [
      {
        text: `**a)** Mivel a sorrend nem számít és nincs visszatevés:
$$
|\\Omega| = \\binom{20}{3} = \\frac{20 \\cdot 19 \\cdot 18}{6} = 1140.
$$`,
      },
      {
        text: `**b)** Pontosan $1$ nyerő és $2$ üres szelvény:
$$
|A| = \\binom{5}{1} \\cdot \\binom{15}{2} = 5 \\cdot 105 = 525.
$$
A valószínűség:
$$
P(A) = \\frac{525}{1140} = \\frac{35}{76} \\approx 0{,}4605.
$$`,
      },
      {
        text: `**c)** Számoljuk a komplementerrel („0 nyerő”, azaz mindhárom üres):
$$
|\\overline{B}| = \\binom{15}{3} = \\frac{15 \\cdot 14 \\cdot 13}{6} = 455.
$$
Így:
$$
P(B) = 1 - \\frac{455}{1140} = \\frac{685}{1140} = \\frac{137}{228} \\approx 0{,}6009.
$$`,
      },
    ],
    answer: `a) $1140$. b) $\\frac{35}{76} \\approx 0{,}4605$. c) $\\frac{137}{228} \\approx 0{,}6009$.`,
    scoring: [
      'a) A $\\binom{20}{3} = 1140$ kiszámítása: **2 pont**.',
      'b) A kedvező esetek számának ($\\binom{5}{1}\\binom{15}{2} = 525$) felírása és kiszámítása: **3 pont**; a valószínűség ($\\frac{35}{76} \\approx 0{,}4605$) megadása: **2 pont**.',
      'c) A komplementer esemény felismerése és $\\binom{15}{3} = 455$ kiszámítása: **3 pont**; a végső valószínűség ($\\frac{137}{228} \\approx 0{,}6009$) megadása: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Számjegyekből képzett ötjegyű számok',
    points: 12,
    problem: `Az $1, 2, 3, 4, 5$ számjegyek mindegyikét pontosan egyszer felhasználva véletlenszerűen leírunk egy ötjegyű számot.
a) Mennyi a valószínűsége, hogy a szám osztható $5$-tel?
b) Mennyi a valószínűsége, hogy a szám $4$-gyel osztható?
c) Mennyi a valószínűsége, hogy a $4$-es és az $5$-ös számjegy közvetlenül egymás mellett áll?`,
    steps: [
      {
        text: `Az összes ötjegyű szám száma: $|\\Omega| = 5! = 120$.`,
      },
      {
        text: `**a)** A szám pontosan akkor osztható $5$-tel, ha $5$-re végződik. Az első $4$ helyre a maradék $4$ számjegy $4! = 24$-féleképpen kerülhet:
$$
P(A) = \\frac{4!}{5!} = \\frac{24}{120} = \\frac{1}{5} = 0{,}2.
$$`,
      },
      {
        text: `**b)** Egy szám pontosan akkor osztható $4$-gyel, ha az utolsó két számjegyéből álló kétjegyű szám osztható $4$-gyel. Az $1, 2, 3, 4, 5$ számjegyekből ismétlés nélkül alkotható $4$-gyel osztható végződések: $12, 24, 32, 52$ ($4$ lehetőség). Mindegyik végződés elé a maradék $3$ számjegy $3! = 6$-féleképpen tehető:
$$
|B| = 4 \\cdot 3! = 24 \\implies P(B) = \\frac{24}{120} = \\frac{1}{5} = 0{,}2.
$$`,
      },
      {
        text: `**c)** A $4$-es és az $5$-ös számjegyet egy blokkba kötve $4$ elemet állítunk sorba ($4!$), a blokkon belüli sorrend $2!$:
$$
|C| = 4! \\cdot 2! = 48 \\implies P(C) = \\frac{48}{120} = \\frac{2}{5} = 0{,}4.
$$`,
      },
    ],
    answer: `a) $\\frac{1}{5} = 0{,}2$. b) $\\frac{1}{5} = 0{,}2$. c) $\\frac{2}{5} = 0{,}4$.`,
    scoring: [
      'Az összes eset ($5! = 120$) meghatározása: **1 pont**.',
      'a) Az $5$-tel osztható számok száma ($24$) és a valószínűség ($0{,}2$): **3 pont**.',
      'b) A négy darab $4$-gyel osztható végződés ($12, 24, 32, 52$) összegyűjtése: **2 pont**; a $4 \\cdot 3! = 24$ és $P(B) = 0{,}2$ kiszámítása: **2 pont**.',
      'c) A blokk-módszer ($4! \\cdot 2! = 48$) és a valószínűség ($0{,}4$) kiszámítása: **4 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Axiomatikus valószínűség és korlátok',
    points: 14,
    problem: `Egy véletlen kísérlet két eseményére ismert, hogy $P(A) = 0{,}72$ és $P(B) = 0{,}58$.
a) Határozd meg a valószínűségi axiómák alapján, hogy milyen intervallumba eshet $P(A \\cap B)$!
b) Mekkora lehet $P(A \\cup B)$ legkisebb és legnagyobb értéke?
c) Ha emellett ismert, hogy $P(\\overline{A} \\cap \\overline{B}) = 0{,}12$, számítsd ki $P(A \\cup B)$, $P(A \\cap B)$ és $P(A \\setminus B)$ értékét!`,
    steps: [
      {
        text: `**a)** Egyrészt $A \\cap B \\subseteq B$ és $A \\cap B \\subseteq A$, így a monotonitás miatt:
$$
P(A \\cap B) \\le \\min(P(A); P(B)) = 0{,}58.
$$
Másrészt $P(A \\cup B) \\le 1$, ezért az összeadási tételből:
$$
P(A \\cap B) = P(A) + P(B) - P(A \\cup B) \\ge 0{,}72 + 0{,}58 - 1 = 0{,}30.
$$
Tehát $0{,}30 \\le P(A \\cap B) \\le 0{,}58$.`,
      },
      {
        text: `**b)** Mivel $A \\subseteq A \\cup B$, a monotonitás miatt $P(A \\cup B) \\ge \\max(P(A); P(B)) = 0{,}72$, és nyilván $P(A \\cup B) \\le 1$.
Tehát a legkisebb lehetséges érték $0{,}72$ (ha $B \\subseteq A$), a legnagyobb $1$.`,
      },
      {
        text: `**c)** A De Morgan-szabály szerint $\\overline{A} \\cap \\overline{B} = \\overline{A \\cup B}$, így:
$$
P(A \\cup B) = 1 - P(\\overline{A} \\cap \\overline{B}) = 1 - 0{,}12 = 0{,}88.
$$
Innen az összeadási tétellel:
$$
P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0{,}72 + 0{,}58 - 0{,}88 = 0{,}42.
$$
Végül:
$$
P(A \\setminus B) = P(A) - P(A \\cap B) = 0{,}72 - 0{,}42 = 0{,}30.
$$`,
      },
    ],
    answer: `a) $[0{,}30; 0{,}58]$. b) $\\min = 0{,}72$, $\\max = 1$. c) $P(A \\cup B) = 0{,}88$, $P(A \\cap B) = 0{,}42$, $P(A \\setminus B) = 0{,}30$.`,
    scoring: [
      'a) A felső korlát ($0{,}58$) monotonitással való indoklása: **2 pont**; az alsó korlát ($0{,}30$) az összeadási tétel és $P(A \\cup B) \\le 1$ alapján: **3 pont**.',
      'b) A minimum ($0{,}72$) és a maximum ($1$) helyes megadása és indoklása: **3 pont**.',
      'c) A De Morgan-azonosság alkalmazása ($P(A \\cup B) = 0{,}88$): **2 pont**; $P(A \\cap B) = 0{,}42$: **2 pont**; $P(A \\setminus B) = 0{,}30$: **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Kombinatorikus sorsolás és szita-formula',
    points: 16,
    problem: `Egy vetélkedőn $4$ piros, $3$ kék és $3$ zöld golyót tartalmazó urnából egyszerre kihúznak $4$ golyót.
a) Mennyi a valószínűsége, hogy pontosan $2$ piros, $1$ kék és $1$ zöld golyót húznak?
b) Mennyi a valószínűsége, hogy mindhárom színből húznak legalább egyet?
c) Ezután $4$ különböző megszámozott levelet ($1, 2, 3, 4$) véletlenszerűen betesznek $4$ megfelelően megszámozott borítékba. Mennyi a valószínűsége, hogy **egyetlen levél sem** kerül a saját borítékjába?`,
    steps: [
      {
        text: `**a)** Összes eset: $|\\Omega| = \\binom{10}{4} = 210$.
Kedvező esetek száma ($2$ piros, $1$ kék, $1$ zöld):
$$
|A| = \\binom{4}{2} \\cdot \\binom{3}{1} \\cdot \\binom{3}{1} = 6 \\cdot 3 \\cdot 3 = 54.
$$
Így $P(A) = \\frac{54}{210} = \\frac{9}{35} \\approx 0{,}2571$.`,
      },
      {
        text: `**b)** Mindhárom színből legalább egy $4$ golyónál csak úgy lehetséges, ha a darabszámok eloszlása $(2, 1, 1)$ valamelyik sorrendben:
- $2$ piros, $1$ kék, $1$ zöld: $\\binom{4}{2}\\binom{3}{1}\\binom{3}{1} = 54$;
- $1$ piros, $2$ kék, $1$ zöld: $\\binom{4}{1}\\binom{3}{2}\\binom{3}{1} = 4 \\cdot 3 \\cdot 3 = 36$;
- $1$ piros, $1$ kék, $2$ zöld: $\\binom{4}{1}\\binom{3}{1}\\binom{3}{2} = 4 \\cdot 3 \\cdot 3 = 36$.
Összesen $54 + 36 + 36 = 126$ kedvező eset, tehát:
$$
P(B) = \\frac{126}{210} = \\frac{3}{5} = 0{,}6.
$$`,
      },
      {
        text: `**c)** Összes permutáció: $4! = 24$. Jelölje $E_i$ azt, hogy az $i$-edik levél jó helyre kerül ($i = 1, 2, 3, 4$). A szita-formulával a „legalább egy jó helyre kerül” esetek száma:
$$
|E_1 \\cup E_2 \\cup E_3 \\cup E_4| = \\binom{4}{1} \\cdot 3! - \\binom{4}{2} \\cdot 2! + \\binom{4}{3} \\cdot 1! - \\binom{4}{4} \\cdot 0! = 24 - 12 + 4 - 1 = 15.
$$
Tehát $24 - 15 = 9$ fixpontmentes permutáció van, és a valószínűség:
$$
P(C) = \\frac{9}{24} = \\frac{3}{8} = 0{,}375.
$$`,
      },
    ],
    answer: `a) $\\frac{9}{35} \\approx 0{,}2571$. b) $\\frac{3}{5} = 0{,}6$. c) $\\frac{3}{8} = 0{,}375$.`,
    scoring: [
      'a) Összes eset ($\\binom{10}{4} = 210$): **1 pont**; kedvező esetek ($54$) és valószínűség ($\\frac{9}{35}$): **3 pont**.',
      'b) A három diszjunkt eloszlás felismerése és kiszámítása ($54 + 36 + 36 = 126$): **4 pont**; a valószínűség ($0{,}6$): **2 pont**.',
      'c) Az összes permutáció ($24$) és a szita-formula (vagy tételes összeszámlálás) helyes felírása ($15$ jó eset / $9$ fixpontmentes): **4 pont**; a valószínűség ($\\frac{3}{8} = 0{,}375$): **2 pont**.',
    ],
  },
];
