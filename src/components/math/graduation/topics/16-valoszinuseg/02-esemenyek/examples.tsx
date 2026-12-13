import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AdditionRuleVennFigure,
  BayesMedicalTestFigure,
  ComplementVennFigure,
  ConditionalRestrictionFigure,
  IndependentTreeFigure,
  SeriesParallelSystemFigure,
  TotalProbabilityTreeFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 16.2 Események, komplementer, függetlenség – KIDOLGOZOTT FELADATOK.
 * Minden `basedOn` pontosan a `theory.tsx` egy-egy `section.title` értékével egyezik meg.
 */
export const esemenyekExamples: GradLessonBlock[] = [
  // ── 1–6. Közös példák (közép + emelt) ────────────────────────
  {
    type: 'example',
    title: 'Eseményalgebrai műveletek dobókockával',
    difficulty: 1,
    basedOn: 'Eseményalgebra és műveletek eseményekkel',
    problem: `Egy szabályos hatoldalú dobókockával dobunk egyszer. Legyen $A$ a „páros számot dobunk” és $B$ a „$4$-nél nagyobb számot dobunk” esemény.
a) Sorold fel az $A \\cap B$, $A \\cup B$, $A \\setminus B$ és $\\overline{A \\cup B}$ események kedvező kimeneteleit!
b) Számítsd ki mindegyik valószínűségét!`,
    steps: [
      {
        text: `**a)** Az eseménytér $\\Omega = \\{1, 2, 3, 4, 5, 6\\}$, továbbá $A = \\{2, 4, 6\\}$ és $B = \\{5, 6\\}$.
- $A \\cap B = \\{6\\}$ (páros **és** $4$-nél nagyobb),
- $A \\cup B = \\{2, 4, 5, 6\\}$ (páros **vagy** $4$-nél nagyobb),
- $A \\setminus B = \\{2, 4\\}$ (páros, **de nem** nagyobb $4$-nél),
- $\\overline{A \\cup B} = \\{1, 3\\}$ (egyik sem: sem páros, sem $4$-nél nagyobb).`,
      },
      {
        text: `**b)** Klasszikus valószínűséggel ($|\\Omega| = 6$):
$P(A \\cap B) = \\frac{1}{6}$, $P(A \\cup B) = \\frac{4}{6} = \\frac{2}{3}$, $P(A \\setminus B) = \\frac{2}{6} = \\frac{1}{3}$, $P(\\overline{A \\cup B}) = \\frac{2}{6} = \\frac{1}{3}$.`,
      },
    ],
    answer: `a) $\\{6\\}$, $\\{2, 4, 5, 6\\}$, $\\{2, 4\\}$, $\\{1, 3\\}$. b) $\\frac{1}{6}$, $\\frac{2}{3}$, $\\frac{1}{3}$, $\\frac{1}{3}$.`,
  },

  {
    type: 'example',
    title: 'Komplementer esemény és „legalább egy hatos” négy dobásból',
    difficulty: 1,
    basedOn: 'Ellentett esemény és „legalább egy” típusú feladatok',
    problem: `Egy szabályos dobókockával négyszer dobunk egymás után.
a) Mennyi a valószínűsége, hogy **legalább egyszer** dobunk $6$-ost?
b) Legalább hányszor kell dobnunk ahhoz, hogy a „legalább egy hatos” esemény valószínűsége meghaladja az $50\\%$-ot?`,
    figure: <ComplementVennFigure maxWidth={460} />,
    steps: [
      {
        text: `**a)** Jelölje $A$ a „legalább egy $6$-os” eseményt. Ellentettje $\\overline{A}$: „egyik dobás sem $6$-os”.
Egy dobásban $P(\\text{nem } 6) = \\frac{5}{6}$. A dobások függetlenek, így:
$$
P(\\overline{A}) = \\left(\\frac{5}{6}\\right)^4 = \\frac{625}{1296}.
$$
Innen:
$$
P(A) = 1 - \\frac{625}{1296} = \\frac{671}{1296} \\approx 0{,}5177 \\approx 51{,}8\\%.
$$`,
      },
      {
        text: `**b)** $n$ dobásnál $1 - \\left(\\frac{5}{6}\\right)^n > 0{,}5 \\iff \\left(\\frac{5}{6}\\right)^n < 0{,}5$.
Próbáljuk végig:
- $n = 3$: $\\left(\\frac{5}{6}\\right)^3 = \\frac{125}{216} \\approx 0{,}5787 > 0{,}5$ (még kevés),
- $n = 4$: $\\left(\\frac{5}{6}\\right)^4 \\approx 0{,}4823 < 0{,}5$ (megfelel!).
Tehát legalább **$4$ dobás** szükséges.`,
      },
    ],
    answer: `a) $\\frac{671}{1296} \\approx 51{,}8\\%$. b) Legalább $4$ dobás.`,
  },

  {
    type: 'example',
    title: 'Egymást kizáró események és teljes eseményrendszer egy tombolán',
    difficulty: 1,
    basedOn: 'Egymást kizáró események és teljes eseményrendszer',
    problem: `Egy $200$ sorsjegyből álló tombolán $5$ fődíj, $15$ közepes nyeremény és $40$ vigaszdíj van, a többi sorsjegy nem nyer. Egy sorsjegyet húzunk.
a) Mennyi a valószínűsége, hogy nyerő sorsjegyet húzunk?
b) Mennyi a valószínűsége, hogy legfeljebb vigaszdíjat nyerünk (azaz vigaszdíjat vagy semmit)?`,
    steps: [
      {
        text: `**a)** A négy esemény (fődíj, közepes, vigaszdíj, nem nyer) **teljes eseményrendszert** alkot, páronként kizárják egymást.
A „nyer” esemény a három nyereménytípus uniója:
$$
P(\\text{nyer}) = \\frac{5}{200} + \\frac{15}{200} + \\frac{40}{200} = \\frac{60}{200} = 0{,}30 = 30\\%.
$$`,
      },
      {
        text: `**b)** A „nem nyer” darabszáma $200 - 60 = 140$. A „vigaszdíj vagy nem nyer” valószínűsége:
$$
P(\\text{vigaszdíj} \\cup \\text{nem nyer}) = \\frac{40}{200} + \\frac{140}{200} = \\frac{180}{200} = 0{,}90 = 90\\%.
$$
(Komplementerrel is: $1 - \\frac{5 + 15}{200} = 1 - 0{,}10 = 0{,}90$.)`,
      },
    ],
    answer: `a) $0{,}30$ ($30\\%$). b) $0{,}90$ ($90\\%$).`,
  },

  {
    type: 'example',
    title: 'Két független céllövő találati valószínűségei fa-diagrammal',
    difficulty: 2,
    basedOn: 'Független események és szorzási szabályuk',
    problem: `Anna $0{,}8$, Bence $0{,}6$ valószínűséggel talál célba egy lövéssel, egymástól függetlenül. Mindketten egyet lőnek.
Mennyi a valószínűsége, hogy
a) mindketten találnak,
b) pontosan egyikük talál,
c) legalább egyikük talál?`,
    figure: <IndependentTreeFigure maxWidth={460} />,
    steps: [
      {
        text: `**a)** Jelölje $A$ Anna, $B$ Bence találatát ($P(A) = 0{,}8$, $P(B) = 0{,}6$). A függetlenség miatt:
$$
P(A \\cap B) = 0{,}8 \\cdot 0{,}6 = 0{,}48.
$$`,
      },
      {
        text: `**b)** Pontosan egy találat két egymást kizáró ágon valósul meg: „Anna talál és Bence nem” VAGY „Anna nem és Bence talál”:
$$
P(\\text{pontosan egy}) = P(A \\cap \\overline{B}) + P(\\overline{A} \\cap B) = 0{,}8 \\cdot 0{,}4 + 0{,}2 \\cdot 0{,}6 = 0{,}32 + 0{,}12 = 0{,}44.
$$`,
      },
      {
        text: `**c)** Legalább egy találat komplementere, hogy egyikük sem talál ($0{,}2 \\cdot 0{,}4 = 0{,}08$):
$$
P(A \\cup B) = 1 - 0{,}08 = 0{,}92.
$$
(Ellenőrzés: $0{,}48 + 0{,}44 = 0{,}92$.)`,
      },
    ],
    answer: `a) $0{,}48$; b) $0{,}44$; c) $0{,}92$.`,
  },

  {
    type: 'example',
    title: 'Sorba és párhuzamosan kapcsolt alkatrészek megbízhatósága',
    difficulty: 2,
    basedOn: 'Sorba és párhuzamosan kapcsolt rendszerek megbízhatósága',
    problem: `Egy elektronikus műszer két független $A$ és $B$ egységből áll, amelyek egy év alatt $p_1 = 0{,}9$ és $p_2 = 0{,}85$ valószínűséggel működnek hibamentesen.
a) Mennyi a rendszer megbízhatósága, ha $A$ és $B$ **sorba** van kapcsolva?
b) Mennyi a megbízhatóság, ha **párhuzamosan** (tartalékolva) vannak kapcsolva?`,
    figure: <SeriesParallelSystemFigure maxWidth={460} />,
    steps: [
      {
        text: `**a)** Soros kapcsolásnál mindkét egységnek működnie kell:
$$
P(\\text{soros}) = p_1 \\cdot p_2 = 0{,}9 \\cdot 0{,}85 = 0{,}765 = 76{,}5\\%.
$$`,
      },
      {
        text: `**b)** Párhuzamos kapcsolásnál a rendszer csak akkor áll le, ha mindkét egység elromlik ($q_1 = 0{,}1$ és $q_2 = 0{,}15$):
$$
P(\\text{párhuzamos}) = 1 - q_1 \\cdot q_2 = 1 - 0{,}1 \\cdot 0{,}15 = 1 - 0{,}015 = 0{,}985 = 98{,}5\\%.
$$`,
      },
    ],
    answer: `a) $0{,}765$ ($76{,}5\\%$); b) $0{,}985$ ($98{,}5\\%$).`,
  },

  {
    type: 'example',
    title: 'Általános összeadási tétel osztálybeli nyelvvizsgákra',
    difficulty: 2,
    basedOn: 'Az általános összeadási tétel',
    problem: `Egy évfolyam diákjainak $50\\%$-a beszél angolul ($A$), $40\\%$-a németül ($B$), és $15\\%$-a mindkét nyelven. Véletlenszerűen kiválasztunk egy tanulót. Mennyi a valószínűsége, hogy
a) legalább az egyik nyelvet beszéli,
b) csak angolul beszél,
c) egyik nyelvet sem beszéli?`,
    figure: <AdditionRuleVennFigure maxWidth={460} />,
    steps: [
      {
        text: `**a)** Használjuk az általános összeadási tételt:
$$
P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0{,}50 + 0{,}40 - 0{,}15 = 0{,}75.
$$`,
      },
      {
        text: `**b)** Csak angolul beszél ($A \\setminus B$):
$$
P(A \\setminus B) = P(A) - P(A \\cap B) = 0{,}50 - 0{,}15 = 0{,}35.
$$`,
      },
      {
        text: `**c)** Egyik nyelvet sem beszéli ($\\overline{A \\cup B}$):
$$
P(\\overline{A \\cup B}) = 1 - P(A \\cup B) = 1 - 0{,}75 = 0{,}25.
$$`,
      },
    ],
    answer: `a) $0{,}75$ ($75\\%$); b) $0{,}35$ ($35\\%$); c) $0{,}25$ ($25\\%$).`,
  },

  // ── 7–11. Emelt szintű példák ────────────────────────────────
  {
    type: 'example',
    levels: EMELT,
    title: 'Feltételes valószínűség és szorzási tétel visszatevés nélküli húzásnál',
    difficulty: 2,
    basedOn: 'Feltételes valószínűség definíciója és a szorzási tétel',
    problem: `Egy urnában $6$ piros és $4$ fehér golyó van. Egymás után, visszatevés nélkül húzunk kettőt.
a) Mennyi a valószínűsége, hogy a második golyó piros, feltéve, hogy az első is piros volt?
b) Mennyi a valószínűsége, hogy mindkét kihúzott golyó piros?
c) Mennyi a valószínűsége, hogy egy dobókocka dobásakor a kapott szám prím, ha tudjuk, hogy páratlan számot dobtunk?`,
    figure: <ConditionalRestrictionFigure maxWidth={460} />,
    steps: [
      {
        text: `**a)** Ha az első húzás piros volt ($P_1$), az urnában $5$ piros és $4$ fehér (összesen $9$) golyó marad, így:
$$
P(P_2 \\mid P_1) = \\frac{5}{9}.
$$`,
      },
      {
        text: `**b)** A szorzási tétel alapján:
$$
P(P_1 \\cap P_2) = P(P_1) \\cdot P(P_2 \\mid P_1) = \\frac{6}{10} \\cdot \\frac{5}{9} = \\frac{30}{90} = \\frac{1}{3}.
$$`,
      },
      {
        text: `**c)** Legyen $A = \\{2, 3, 5\\}$ (prím) és $B = \\{1, 3, 5\\}$ (páratlan). Metszetük $A \\cap B = \\{3, 5\\}$.
$$
P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{2/6}{3/6} = \\frac{2}{3}.
$$`,
      },
    ],
    answer: `a) $\\frac{5}{9}$; b) $\\frac{1}{3}$; c) $\\frac{2}{3}$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Függetlenség vizsgálata két kockadobásnál',
    difficulty: 2,
    basedOn: 'Függetlenség és kizárás megkülönböztetése',
    problem: `Két szabályos dobókockával (egy pirossal és egy kékkel) dobunk egyszerre. Tekintsük az alábbi eseményeket:
- $A$: „a piros kockán páros szám van”,
- $B$: „a két dobott szám összege $7$”,
- $C$: „a két dobott szám összege $8$”.
Vizsgáld meg, hogy független-e $A$ és $B$, illetve független-e $A$ és $C$!`,
    steps: [
      {
        text: `Az összes kimenetel száma $6 \\cdot 6 = 36$.
- $P(A) = \\frac{18}{36} = \\frac{1}{2}$.
- $B = \\{(1;6), (2;5), (3;4), (4;3), (5;2), (6;1)\\} \\implies P(B) = \\frac{6}{36} = \\frac{1}{6}$.
- $A \\cap B = \\{(2;5), (4;3), (6;1)\\} \\implies P(A \\cap B) = \\frac{3}{36} = \\frac{1}{12}$.
Ellenőrzés: $P(A) \\cdot P(B) = \\frac{1}{2} \\cdot \\frac{1}{6} = \\frac{1}{12} = P(A \\cap B)$, tehát **$A$ és $B$ függetlenek**!`,
      },
      {
        text: `Most vizsgáljuk $A$-t és $C$-t:
- $C = \\{(2;6), (3;5), (4;4), (5;3), (6;2)\\} \\implies P(C) = \\frac{5}{36}$.
- $A \\cap C = \\{(2;6), (4;4), (6;2)\\} \\implies P(A \\cap C) = \\frac{3}{36} = \\frac{1}{12}$.
Ellenőrzés: $P(A) \\cdot P(C) = \\frac{1}{2} \\cdot \\frac{5}{36} = \\frac{5}{72} \\ne \\frac{6}{72} = P(A \\cap C)$, tehát **$A$ és $C$ nem függetlenek**!`,
      },
    ],
    answer: `$A$ és $B$ függetlenek; $A$ és $C$ nem függetlenek.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Teljes valószínűség tétele két gyártósor selejtarányára',
    difficulty: 2,
    basedOn: 'A teljes valószínűség tétele',
    problem: `Egy gyárban a napi termelés $60\\%$-át az 1. gép ($B_1$), $40\\%$-át a 2. gép ($B_2$) állítja elő. Az 1. gép termékeinek $2\\%$-a, a 2. gép termékeinek $5\\%$-a selejtes ($S$).
Mennyi a valószínűsége, hogy egy véletlenszerűen kiválasztott termék selejtes?`,
    figure: <TotalProbabilityTreeFigure maxWidth={460} />,
    steps: [
      {
        text: `A $B_1, B_2$ események teljes eseményrendszert alkotnak: $P(B_1) = 0{,}60$, $P(B_2) = 0{,}40$.
A feltételes selejtvalószínűségek: $P(S \\mid B_1) = 0{,}02$, $P(S \\mid B_2) = 0{,}05$.`,
      },
      {
        text: `A teljes valószínűség tétele alapján:
$$
P(S) = P(B_1) \\cdot P(S \\mid B_1) + P(B_2) \\cdot P(S \\mid B_2) = 0{,}60 \\cdot 0{,}02 + 0{,}40 \\cdot 0{,}05 = 0{,}012 + 0{,}020 = 0{,}032.
$$
A gyár átlagos selejtaránya tehát $3{,}2\\%$.`,
      },
    ],
    answer: `$P(S) = 0{,}032$ ($3{,}2\\%$).`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Bayes-tétel orvosi szűrőtesztre',
    difficulty: 3,
    basedOn: 'Bayes-tétel és diagnosztikai tesztek elemzése',
    problem: `Egy ritka betegség a lakosság $2\\%$-át érinti ($B$). Egy gyorsteszt a betegek $95\\%$-ánál ad pozitív eredményt ($+$), míg az egészségesek ($\\overline{B}$) $5\\%$-ánál ad tévesen pozitív (álpozitív) eredményt.
Ha valakinek a tesztje pozitív lett, mennyi a valószínűsége, hogy valóban beteg?`,
    figure: <BayesMedicalTestFigure maxWidth={460} />,
    steps: [
      {
        text: `Adatok: $P(B) = 0{,}02$, $P(\\overline{B}) = 0{,}98$, $P(+ \\mid B) = 0{,}95$, $P(+ \\mid \\overline{B}) = 0{,}05$.
Először a teljes valószínűség tételével kiszámítjuk a pozitív teszt valószínűségét:
$$
P(+) = 0{,}02 \\cdot 0{,}95 + 0{,}98 \\cdot 0{,}05 = 0{,}019 + 0{,}049 = 0{,}068.
$$`,
      },
      {
        text: `Bayes-tétellel:
$$
P(B \\mid +) = \\frac{P(B) \\cdot P(+ \\mid B)}{P(+)} = \\frac{0{,}019}{0{,}068} = \\frac{19}{68} \\approx 0{,}2794 \\approx 27{,}9\\%.
$$
*(1000 fős mintán: $20$ betegből $19$ pozitív, $980$ egészségesből $49$ álpozitív; összesen $68$ pozitívból csak $19$ beteg!)*`,
      },
    ],
    answer: `$P(B \\mid +) = \\frac{19}{68} \\approx 27{,}9\\%$.`,
  },

  {
    type: 'example',
    levels: EMELT,
    title: 'Három esemény szitaformulája és feltételes visszaszámítás',
    difficulty: 3,
    basedOn: 'Három esemény összeadási tétele és összetett eseményalgebra',
    problem: `Egy sportklub tagjainak $50\\%$-a úszik ($A$), $40\\%$-a fut ($B$), $30\\%$-a kerékpározik ($C$). A tagok $20\\%$-a úszik és fut, $15\\%$-a úszik és kerékpározik, $10\\%$-a fut és kerékpározik, végül $5\\%$-a mindhárom sportot űzi.
a) Mennyi a valószínűsége, hogy egy véletlenszerűen választott tag legalább egyik sportot űzi?
b) Mennyi a valószínűsége, hogy egy úszó tag fut is?`,
    steps: [
      {
        text: `**a)** Három esemény összeadási tételével (szitaformula):
$$
P(A \\cup B \\cup C) = P(A) + P(B) + P(C) - P(A \\cap B) - P(A \\cap C) - P(B \\cap C) + P(A \\cap B \\cap C)
$$
$$
P(A \\cup B \\cup C) = 0{,}50 + 0{,}40 + 0{,}30 - 0{,}20 - 0{,}15 - 0{,}10 + 0{,}05 = 0{,}80.
$$`,
      },
      {
        text: `**b)** A kérdés $P(B \\mid A)$ (feltéve, hogy úszik, mennyi az esélye, hogy fut is):
$$
P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} = \\frac{0{,}20}{0{,}50} = 0{,}40 = 40\\%.
$$
*(Mivel $P(B \\mid A) = 0{,}40 = P(B)$, az úszás és a futás ebben a klubban független események!)*`,
      },
    ],
    answer: `a) $0{,}80$ ($80\\%$); b) $0{,}40$ ($40\\%$).`,
  },

  // ── 5 Tipikus hiba ───────────────────────────────────────────
  {
    type: 'mistake',
    title: 'Egymást kizáró és független események összekeverése',
    wrong: `Mivel $A$ és $B$ egymást kizáró események, ezért biztosan függetlenek is, tehát $P(A \\cap B) = P(A) \\cdot P(B)$.`,
    why: `Éppen ellenkezőleg! Ha $P(A) > 0$ és $P(B) > 0$, és a két esemény kizárja egymást, akkor $P(A \\cap B) = 0 \\ne P(A) \\cdot P(B)$. Ha az egyik bekövetkezik, a másik biztosan nem — ennél erősebb függőség nem is létezik!`,
    right: `Kizáró eseményeknél $P(A \\cap B) = 0$ és $P(A \\cup B) = P(A) + P(B)$; független eseményeknél $P(A \\cap B) = P(A) \\cdot P(B)$.`,
  },
  {
    type: 'mistake',
    title: 'A „legalább egy” ellentettjének rossz megfogalmazása',
    wrong: `Három kockadobásból a „legalább egy hatos” esemény ellentettje a „legfeljebb egy hatos”.`,
    why: `A „legalább egy” ($1, 2$ vagy $3$ hatos) és a „legfeljebb egy” ($0$ vagy $1$ hatos) átfedi egymást az „1 hatos” esetnél, így nem ellentettjei egymásnak!`,
    right: `A „legalább egy” ($\\ge 1$) pontos ellentettje mindig a **„nulla darab” (egy sem)**! Ezért $P(\\ge 1) = 1 - P(= 0)$.`,
  },
  {
    type: 'mistake',
    title: 'Nem kizáró események valószínűségének egyszerű összeadása',
    wrong: `Egy pakli francia kártyából ($52$ lap) piros vagy ász lap húzásának valószínűsége $\\frac{26}{52} + \\frac{4}{52} = \\frac{30}{52}$.`,
    why: `A $2$ piros ászt (kőr ász, káró ász) kétszer számoltuk bele — egyszer a pirosak, egyszer az ászok közé!`,
    right: `Mindig alkalmazd az általános összeadási tételt és vond le a metszetet: $P(\\text{piros} \\cup \\text{ász}) = \\frac{26}{52} + \\frac{4}{52} - \\frac{2}{52} = \\frac{28}{52} = \\frac{7}{13}$.`,
  },
  {
    type: 'mistake',
    title: 'Feltételes valószínűség irányának felcserélése',
    wrong: `Ha a betegek $95\\%$-ánál pozitív a teszt ($P(+ \\mid B) = 0{,}95$), akkor pozitív teszt esetén $95\\%$ a valószínűsége, hogy valaki beteg ($P(B \\mid +) = 0{,}95$).`,
    why: `Ez a híres **feltételes valószínűségi tévedés**! A két irány, $P(A \\mid B)$ és $P(B \\mid A)$ teljesen különböző nevezővel dolgozik, ritka betegségeknél nagyságrendileg eltérhetnek.`,
    right: `Az irány megfordításához mindig a **Bayes-tételt** (vagy az $1000$ fős kontingenciatáblázatot) használd: $P(B \\mid +) = \\frac{P(B) \\cdot P(+ \\mid B)}{P(+)}$.`,
  },
  {
    type: 'mistake',
    title: 'Feltételes valószínűségnél az egész eseménytérrel való osztás',
    wrong: `Két kockával dobtunk, és tudjuk, hogy a két szám összege $8$. Mennyi a valószínűsége, hogy dobtunk $4$-est? Mivel csak a $(4;4)$ pár jó, a valószínűség $\\frac{1}{36}$.`,
    why: `A $\\frac{1}{36}$ a metszet valószínűsége ($P(A \\cap B)$), de már **tudjuk**, hogy a feltétel ($B$: összeg $8$) bekövetkezett, amelynek csak $5$ kimenetele van: $(2;6), (3;5), (4;4), (5;3), (6;2)$!`,
    right: `A szűkített eseménytérrel ($|B| = 5$) kell osztani: $P(A \\mid B) = \\frac{1/36}{5/36} = \\frac{1}{5}$.`,
  },

  // ── 4 OH-pontozású érettségi mintafeladat ────────────────────
  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Kosárlabda büntetődobások és független kísérletek',
    points: 12,
    problem: `Egy kosárlabdázó egy büntetődobást $0{,}75$ valószínűséggel értékesít, a dobások egymástól függetlenek. Egy mérkőzésen $3$ büntetőt dobhat.
a) Mennyi a valószínűsége, hogy mindhárom dobása sikeres?
b) Mennyi a valószínűsége, hogy legalább egy dobása sikeres?
c) Mennyi a valószínűsége, hogy pontosan egy dobást hibáz el?`,
    steps: [
      {
        text: `**a)** Mindhárom sikeres ($p = 0{,}75 = \\frac{3}{4}$):
$$
P(\\text{3 találat}) = 0{,}75^3 = \\left(\\frac{3}{4}\\right)^3 = \\frac{27}{64} \\approx 0{,}4219.
$$`,
      },
      {
        text: `**b)** Komplementerrel („egyik sem sikeres” valószínűsége $0{,}25^3 = \\frac{1}{64}$):
$$
P(\\text{legalább 1 találat}) = 1 - \\left(\\frac{1}{4}\\right)^3 = 1 - \\frac{1}{64} = \\frac{63}{64} \\approx 0{,}9844.
$$`,
      },
      {
        text: `**c)** Pontosan egy elhibázott dobás azt jelenti, hogy $2$ sikeres és $1$ sikertelen. A hiba lehet az 1., a 2. vagy a 3. dobás ($3$ egymást kizáró sorrend):
$$
P(\\text{pontosan 1 hiba}) = 3 \\cdot \\left(\\frac{3}{4}\\right)^2 \\cdot \\frac{1}{4} = 3 \\cdot \\frac{9}{64} = \\frac{27}{64} \\approx 0{,}4219.
$$`,
      },
    ],
    answer: `a) $\\frac{27}{64} \\approx 42{,}2\\%$; b) $\\frac{63}{64} \\approx 98{,}4\\%$; c) $\\frac{27}{64} \\approx 42{,}2\\%$.`,
    scoring: [
      'a) A függetlenség alkalmazása ($0{,}75^3 = \\frac{27}{64}$): **3 pont**.',
      'b) A komplementer esemény („egyik sem”) felismerése: **2 pont**; az eredmény ($\\frac{63}{64}$) kiszámítása: **2 pont**.',
      'c) A $3$ lehetséges sorrend felismerése: **2 pont**; a valószínűség ($\\frac{27}{64}$) helyes kiszámítása: **3 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: KOZEP,
    title: 'Középszintű II. rész – Érettségi felvételi tárgyak és riasztórendszer',
    points: 12,
    problem: `1. Egy $30$ fős osztályban $18$-an készülnek emelt angolra ($A$), $12$-en emelt matematikára ($M$), és $6$-an mindkettőre. Véletlenszerűen kiválasztunk egy diákot.
a) Mennyi a valószínűsége, hogy legalább az egyik emelt érettségire készül?
b) Mennyi a valószínűsége, hogy egyikre sem készül?
2. Egy múzeum termét két független mozgásérzékelő védi: az első $0{,}92$, a második $0{,}85$ valószínűséggel jelez behatoláskor.
c) Mennyi a valószínűsége, hogy behatoláskor legalább egyik érzékelő riaszt?`,
    steps: [
      {
        text: `**a)** Összeadási tétellel:
$$
P(A \\cup M) = P(A) + P(M) - P(A \\cap M) = \\frac{18}{30} + \\frac{12}{30} - \\frac{6}{30} = \\frac{24}{30} = \\frac{4}{5} = 0{,}80.
$$`,
      },
      {
        text: `**b)** Komplementerrel:
$$
P(\\overline{A \\cup M}) = 1 - 0{,}80 = 0{,}20 \\quad (6\\text{ fő}).
$$`,
      },
      {
        text: `**c)** Párhuzamos rendszer: a riasztás csak akkor marad el, ha mindkét érzékelő csődöt mond ($0{,}08 \\cdot 0{,}15 = 0{,}012$):
$$
P(\\text{riaszt}) = 1 - 0{,}08 \\cdot 0{,}15 = 1 - 0{,}012 = 0{,}988 = 98{,}8\\%.
$$`,
      },
    ],
    answer: `a) $0{,}80$; b) $0{,}20$; c) $0{,}988$ ($98{,}8\\%$).`,
    scoring: [
      'a) Az általános összeadási tétel alkalmazása (metszet levonásával): **4 pont**.',
      'b) A komplementer esemény valószínűségének ($0{,}20$) kiszámítása: **3 pont**.',
      'c) Az együttes hiba ($0{,}08 \\cdot 0{,}15 = 0{,}012$) és a komplementer ($0{,}988$) helyes kiszámítása: **5 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Három üzem selejtaránya és Bayes-visszakövetkeztetés',
    points: 14,
    problem: `Egy elektronikai cég három beszállítótól szerzi be ugyanazt a chipet: az $A$ beszállító adja a készlet $50\\%$-át, a $B$ a $30\\%$-át, a $C$ pedig a $20\\%$-át. A chipek selejtaránya rendre $1\\%$, $2\\%$ és $4\\%$.
a) Mennyi a valószínűsége, hogy egy véletlenszerűen kiválasztott chip selejtes ($S$)?
b) Ha egy kiválasztott chipről kiderült, hogy selejtes, mennyi a valószínűsége, hogy a $C$ beszállítótól származik?
c) Ha egy kiválasztott chip hibátlan ($\\overline{S}$), mennyi a valószínűsége, hogy az $A$ beszállítótól származik? (Kerekíts $4$ tizedesjegyre!)`,
    steps: [
      {
        text: `**a)** Teljes valószínűség tétele:
$$
P(S) = 0{,}50 \\cdot 0{,}01 + 0{,}30 \\cdot 0{,}02 + 0{,}20 \\cdot 0{,}04 = 0{,}005 + 0{,}006 + 0{,}008 = 0{,}019 = 1{,}9\\%.
$$`,
      },
      {
        text: `**b)** Bayes-tétel a selejtes chip eredetére:
$$
P(C \\mid S) = \\frac{P(C) \\cdot P(S \\mid C)}{P(S)} = \\frac{0{,}008}{0{,}019} = \\frac{8}{19} \\approx 0{,}4211 \\approx 42{,}1\\%.
$$`,
      },
      {
        text: `**c)** A hibátlan chipek aránya $P(\\overline{S}) = 1 - 0{,}019 = 0{,}981$. Az $A$-tól származó hibátlan chipek aránya $0{,}50 \\cdot 0{,}99 = 0{,}495$:
$$
P(A \\mid \\overline{S}) = \\frac{0{,}495}{0{,}981} = \\frac{495}{981} = \\frac{55}{109} \\approx 0{,}5046.
$$`,
      },
    ],
    answer: `a) $0{,}019$ ($1{,}9\\%$); b) $\\frac{8}{19} \\approx 42{,}1\\%$; c) $\\frac{55}{109} \\approx 0{,}5046$.`,
    scoring: [
      'a) A teljes eseményrendszer és a teljes valószínűség tételének felírása: **3 pont**; $P(S) = 0{,}019$: **2 pont**.',
      'b) Bayes-tétel helyes felírása és $\\frac{8}{19} \\approx 0{,}4211$ kiszámítása: **4 pont**.',
      'c) $P(\\overline{S}) = 0{,}981$ és $P(A \\cap \\overline{S}) = 0{,}495$ kiszámítása: **3 pont**; a hányados ($0{,}5046$): **2 pont**.',
    ],
  },

  {
    type: 'exam-task',
    levels: EMELT,
    title: 'Emelt szintű II. rész – Eseményalgebrai paraméteres feladat és függetlenség',
    points: 14,
    problem: `Két eseményről, $A$-ról és $B$-ről tudjuk, hogy $P(A) = 0{,}6$, $P(B \\mid A) = 0{,}5$ és $P(A \\cup B) = 0{,}8$.
a) Számítsd ki $P(A \\cap B)$ és $P(B)$ értékét!
b) Határozd meg $P(A \\mid B)$ és $P(\\overline{A} \\mid \\overline{B})$ értékét!
c) Döntsd el indoklással, hogy $A$ és $B$ független események-e!`,
    steps: [
      {
        text: `**a)** A szorzási tételből:
$$
P(A \\cap B) = P(A) \\cdot P(B \\mid A) = 0{,}6 \\cdot 0{,}5 = 0{,}3.
$$
Az összeadási tételből ($P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$):
$$
0{,}8 = 0{,}6 + P(B) - 0{,}3 \\implies P(B) = 0{,}5.
$$`,
      },
      {
        text: `**b)** Feltételes valószínűségek:
$$
P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} = \\frac{0{,}3}{0{,}5} = 0{,}6.
$$
A De Morgan-azonossággal $P(\\overline{A} \\cap \\overline{B}) = P(\\overline{A \\cup B}) = 1 - 0{,}8 = 0{,}2$, továbbá $P(\\overline{B}) = 1 - 0{,}5 = 0{,}5$, így:
$$
P(\\overline{A} \\mid \\overline{B}) = \\frac{0{,}2}{0{,}5} = 0{,}4.
$$`,
      },
      {
        text: `**c)** Ellenőrizzük a szorzatfeltételt:
$$
P(A) \\cdot P(B) = 0{,}6 \\cdot 0{,}5 = 0{,}3 = P(A \\cap B)
$$
(vagy ekvivalensen $P(A \\mid B) = 0{,}6 = P(A)$). Tehát **$A$ és $B$ független események**!`,
      },
    ],
    answer: `a) $P(A \\cap B) = 0{,}3$, $P(B) = 0{,}5$; b) $P(A \\mid B) = 0{,}6$, $P(\\overline{A} \\mid \\overline{B}) = 0{,}4$; c) Igen, függetlenek.`,
    scoring: [
      'a) $P(A \\cap B) = 0{,}3$ kiszámítása: **3 pont**; $P(B) = 0{,}5$ az összeadási tételből: **3 pont**.',
      'b) $P(A \\mid B) = 0{,}6$: **2 pont**; $P(\\overline{A} \\cap \\overline{B}) = 0{,}2$ és $P(\\overline{A} \\mid \\overline{B}) = 0{,}4$: **3 pont**.',
      'c) A függetlenségi feltétel ellenőrzése és helyes következtetés: **3 pont**.',
    ],
  },
];
