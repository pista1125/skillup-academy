import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BoxplotComparisonFigure,
  BoxplotStructureFigure,
  GroupedDataMeanFigure,
  LinearTransformFigure,
  MeanBalanceFigure,
  MedianOddEvenFigure,
  OutlierEffectFigure,
  StdDevComparisonFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 15.2 Középértékek és szóródás – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const kozepertekekSzorasTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A **középértékek és szóródási mutatók** (átlag, súlyozott átlag, medián, módusz, terjedelem, szórás, dobozdiagram) a középszintű matematika érettségi egyik legbiztosabb pontforrásai. Az I. részben szinte minden évben szerepel **5–10 adatból álló sorozat mediánjának, móduszának vagy átlagának** kiszámítása, illetve **egy hiányzó adat meghatározása** adott átlagból vagy mediánból. A II. részben gyakori a **gyakorisági táblázatból** vagy **oszlopdiagramról** történő átlag- és szórásszámítás, két csoport összevonása súlyozott átlaggal, valamint a **dobozdiagram (sodrófa-diagram) leolvasása** (minimum, kvartilisek, medián, maximum, terjedelem).`,
    typicalTasks: [
      'Határozd meg a $7, 4, 9, 4, 11, 5, 9, 4$ adatsor átlagát, mediánját, móduszát és terjedelmét!',
      'Egy $24$ fős osztályban a dolgozat átlaga $3{,}75$, a $16$ fős párhuzamos osztályban pedig $4{,}25$. Mennyi a két osztály együttes átlaga?',
      'Egy $5$ elemű adatsor négy eleme $12, 15, 18, 21$, az átlaga $17$. Mekkora az ötödik adat, és mekkora az adatsor szórása?',
      'Olvasd le a megadott dobozdiagramról a minimumot, a mediánt, az alsó és felső kvartilist, valamint az interkvartilis terjedelmet!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű alapismeretekre épülnek a **kvartilisek pontos kiszámítása** és a **dobozdiagram megszerkesztése**, a **kiugró értékek (outlierek)** hatásának elemzése, valamint az adatok **lineáris transzformációja** ($y_i = ax_i + b$). Gyakori emelt szintű vizsgakérdés, hogy egy ismeretlen adatsor minden elemét megszorozva és eltolva hogyan változik az átlag, a medián, a terjedelem és a szórás. Kiemelt szerepet kap továbbá a **szórás gyorsított képlete** ($\\sigma^2 = \\overline{x^2} - \\bar{x}^2$), a **két részcsoport egyesített szórásának** kiszámítása, illetve az **osztályba sorolt adatok** becsült átlaga és szórása.`,
    typicalTasks: [
      'Készíts dobozdiagramot egy $12$ elemű adatsorhoz az alsó és felső kvartilis pontos kiszámításával, és vizsgáld meg a kiugró érték hatását!',
      'Egy adatsor átlaga $\\bar{x} = 18$, mediánja $16$, szórása $\\sigma = 4$. Mennyi lesz az új átlag, medián és szórás, ha minden adatot $y_i = 2x_i - 5$ képlettel transzformálunk?',
      'Egy $10$ fős csoport átlaga $60$, szórása $4$; egy másik $15$ fős csoport átlaga $70$, szórása $6$. Számítsd ki a $25$ fős egyesített csoport átlagát és szórását!',
      'Számítsd ki egy osztályközökbe sorolt gyakorisági táblázat becsült átlagát és szórását az osztályközepek segítségével!',
    ],
  },
  {
    type: 'text',
    body: `Ha egy felmérésből sok számadatunk van (például egy osztály dolgozatpontszámai vagy egy hónap napi hőmérsékletei), két alapvető kérdést teszünk fel: **mi a jellemző, középső érték** (középértékek), és **mennyire szóródnak szét az adatok** e körül (szóródási mutatók). Egy adatsor teljes leírásához mindkettőre szükség van, mert két teljesen különböző eloszlásnak is lehet pontosan ugyanakkora az átlaga!`,
  },

  // ── 1. Számtani átlag és súlyozott átlag ─────────────────────
  { type: 'section', title: 'Számtani átlag és súlyozott átlag' },
  {
    type: 'definition',
    term: 'Számtani átlag',
    body: `Az $x_1, x_2, \\dots, x_n$ valós számadatok **számtani átlaga** (röviden átlaga, jele $\\bar{x}$) az adatok összegének és az adatok $n$ számának hányadosa:
$$
\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n} = \\frac{1}{n} \\sum_{i=1}^{n} x_i.
$$
A számtani átlag legfontosabb szemléletes tulajdonsága, hogy **egyensúlypont** (súlypont): az átlagtól vett előjeles eltérések összege mindig nulla, vagyis $\\sum_{i=1}^{n} (x_i - \\bar{x}) = 0$.`,
  },
  {
    type: 'figure',
    figure: <MeanBalanceFigure />,
    caption: 'A 2, 3, 5, 6, 9 adatok számtani átlaga x̄ = 5: a bal oldali eltérések (-3 és -2) és a jobb oldali eltérések (+1 és +4) pontosan kiegyenlítik egymást.',
  },
  {
    type: 'rule',
    title: 'Súlyozott átlag gyakorisági táblázatból és részcsoportok összevonásakor',
    body: `Ha az egyes $x_1, x_2, \\dots, x_k$ értékek $f_1, f_2, \\dots, f_k$ gyakorisággal (vagy $w_1, \\dots, w_k$ súllyal) szerepelnek, és az összes elemszám $n = f_1 + f_2 + \\dots + f_k$, akkor a **súlyozott számtani átlag**:
$$
\\bar{x} = \\frac{f_1 x_1 + f_2 x_2 + \\dots + f_k x_k}{f_1 + f_2 + \\dots + f_k} = \\frac{\\sum_{i=1}^{k} f_i x_i}{\\sum_{i=1}^{k} f_i}.
$$
Ugyanez igaz a **relatív gyakoriságokkal** ($g_i = \\frac{f_i}{n}$, ahol $\\sum g_i = 1$) is: $\\bar{x} = \\sum_{i=1}^{k} g_i x_i$.

**Két részcsoport összevonása:** Ha az $n_1$ elemű csoport átlaga $\\bar{x}_1$, az $n_2$ elemű csoport átlaga $\\bar{x}_2$, akkor az egyesített $n_1 + n_2$ elemű csoport átlaga **nem** $\\frac{\\bar{x}_1 + \\bar{x}_2}{2}$ (kivéve ha $n_1 = n_2$), hanem a létszámokkal súlyozott átlag:
$$
\\bar{x}_{\\text{össz}} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}.
$$`,
  },
  {
    type: 'tip',
    title: 'Az összeg-képlet aranyat ér',
    body: `Mindig tartsd észben az átlag képletének átrendezett alakját: **adatok összege** $= n \\cdot \\bar{x}$! Ha egy $25$ fős osztály átlaga $3{,}8$, akkor a jegyek összege azonnal $25 \\cdot 3{,}8 = 95$. Ezzel a két másodperces lépéssel szinte minden összevonós és hiányzó adatos feladat lineáris egyenletre redukálódik.`,
  },

  // ── 2. Medián és módusz ──────────────────────────────────────
  { type: 'section', title: 'Medián és módusz' },
  {
    type: 'definition',
    term: 'Medián és módusz',
    body: `- **Medián** (jele $\\text{Me}$ vagy $Q_2$): a **növekvő (vagy csökkenő) sorrendbe rendezett** adatsor középső eleme, amely az adatokat két egyenlő darabszámú részre (alsó és felső $50\\%$-ra) osztja.
- **Módusz** (jele $\\text{Mo}$): az adatsorban **leggyakrabban előforduló** adatérték (vagy értékek).`,
  },
  {
    type: 'rule',
    title: 'A medián kiszámítása páratlan és páros elemszám esetén',
    body: `**0. lépés (SOHA NE HAGYD KI!):** Rendezd az adatokat növekvő sorrendbe: $x_{(1)} \\le x_{(2)} \\le \\dots \\le x_{(n)}$!
1. **Ha $n$ páratlan:** a medián a pontosan középső, $\\dfrac{n+1}{2}$-edik elem:
$$
\\text{Me} = x_{\\left(\\frac{n+1}{2}\\right)}.
$$
2. **Ha $n$ páros:** a medián a két középső — az $\\dfrac{n}{2}$-edik és az $\\left(\\dfrac{n}{2} + 1\\right)$-edik — elem számtani átlaga:
$$
\\text{Me} = \\frac{x_{\\left(\\frac{n}{2}\\right)} + x_{\\left(\\frac{n}{2}+1\\right)}}{2}.
$$`,
  },
  {
    type: 'figure',
    figure: <MedianOddEvenFigure />,
    caption: 'Páratlan elemszámnál (n = 7) a 4. elem maga a medián (7), páros elemszámnál (n = 6) a 3. és 4. elem átlaga adja a mediánt ((6+10)/2 = 8).',
  },
  {
    type: 'rule',
    title: 'A módusz speciális esetei',
    body: `- **Egyetlen módusz (unimodális):** egy érték fordul elő a legtöbbször. Például a $2, 3, 3, 5, 7$ adatsor módusza $3$.
- **Több módusz (multimodális):** ha több különböző érték is ugyanazzal a legnagyobb gyakorisággal szerepel (és nem minden érték ugyanannyiszor), akkor mindegyik módusz. Például a $2, 2, 4, 5, 5, 7$ adatsor móduszai a $2$ és az $5$.
- **Nincs módusz:** ha minden adatérték pontosan ugyanannyiszor fordul elő (például mindegyik egyszer: $1, 3, 5, 8$), akkor az adatsornak **nincs módusza**.`,
  },
  {
    type: 'tip',
    title: 'Medián leolvasása gyakorisági táblázatból',
    body: `Ha $30$ vagy $100$ adat van egy táblázatban, ne írd ki mindet sorban! Készíts **kumulált (halmozott) gyakoriság** sort: add össze balról jobbra a gyakoriságokat! Például $n = 31$ esetén a $16$-odik adatot keresed — egyszerűen nézd meg, melyik értéknél lépi át (vagy éri el) a halmozott gyakoriság először a $16$-ot.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi a $12, 5, 9, 14, 5, 8$ adatsor mediánja?`,
        options: ['$8{,}5$', '$9$', '$11{,}5$', '$8$'],
        correct: 0,
        feedback: `Növekvő sorrendben: $5, 5, 8, 9, 12, 14$ ($n = 6$). A két középső elem a $8$ és a $9$, átlaguk $\\frac{8+9}{2} = 8{,}5$.`,
      },
      {
        question: `Egy $20$ fős csoport átlaga $3{,}5$, egy $30$ fős csoporté $4{,}5$. Mennyi az egyesített $50$ fős csoport átlaga?`,
        options: ['$4{,}0$', '$4{,}1$', '$4{,}2$', '$3{,}9$'],
        correct: 1,
        feedback: `Súlyozott átlag: $\\frac{20 \\cdot 3{,}5 + 30 \\cdot 4{,}5}{20 + 30} = \\frac{70 + 135}{50} = \\frac{205}{50} = 4{,}1$.`,
      },
      {
        question: `Egy adatsor elemei: $4, 6, 4, 8, 6, 4, 9$. Mi az adatsor módusza?`,
        options: ['$3$', '$6$', '$4$', '$9$'],
        correct: 2,
        feedback: `A $4$-es érték fordul elő legtöbbször ($3$-szor). Vigyázat: a módusz maga az adatérték ($4$), nem a gyakorisága ($3$)!`,
      },
    ],
  },

  // ── 3. Terjedelem és átlagos abszolút eltérés ────────────────
  { type: 'section', title: 'Terjedelem és átlagos abszolút eltérés' },
  {
    type: 'rule',
    title: 'Terjedelem és átlagos abszolút eltérés képletei',
    body: `A legegyszerűbb szóródási mutatók azt mérik, milyen széles tartományban helyezkednek el az adatok:
1. **Terjedelem (jele $R$):** a legnagyobb és a legkisebb adat különbsége:
$$
R = x_{\\max} - x_{\\min}.
$$
Mindig $R \\ge 0$, és $R = 0$ pontosan akkor, ha minden adat egyenlő. Hátránya, hogy **csak a két szélső értéktől függ**, a köztes adatok eloszlását figyelmen kívül hagyja.
2. **Átlagos abszolút eltérés (jele $d$):** az adatok átlagtól való távolságainak (abszolút eltéréseinek) számtani átlaga:
$$
d = \\frac{\\lvert x_1 - \\bar{x} \\rvert + \\lvert x_2 - \\bar{x} \\rvert + \\dots + \\lvert x_n - \\bar{x} \\rvert}{n} = \\frac{1}{n} \\sum_{i=1}^{n} \\lvert x_i - \\bar{x} \\rvert.
$$`,
  },
  {
    type: 'tip',
    title: 'Miért nem az egyszerű eltérések átlagát vesszük?',
    body: `Mert az előjeles eltérések összege mindig nulla ($\\sum (x_i - \\bar{x}) = 0$), így az átlaguk is mindig $0$ lenne! Hogy a pozitív és negatív eltérések ne oltsák ki egymást, két megoldás van: vagy **abszolút értéket** veszünk (ebből lesz az átlagos abszolút eltérés), vagy **négyzetre emelünk** (ebből lesz a szórásnégyzet és a szórás).`,
  },

  // ── 4. Szórásnégyzet és szórás ───────────────────────────────
  { type: 'section', title: 'Szórásnégyzet és szórás' },
  {
    type: 'definition',
    term: 'Szórásnégyzet (variancia) és szórás',
    body: `Az $x_1, x_2, \\dots, x_n$ adatsor **szórásnégyzete** (varianciája, jele $\\sigma^2$ vagy $D^2$) az átlagtól való eltérések négyzeteinek számtani átlaga:
$$
\\sigma^2 = \\frac{(x_1 - \\bar{x})^2 + (x_2 - \\bar{x})^2 + \\dots + (x_n - \\bar{x})^2}{n} = \\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2.
$$
A **szórás** (jele $\\sigma$ vagy $s$ / $D$) a szórásnégyzet nemnegatív négyzetgyöke:
$$
\\sigma = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2}.
$$
A szórás mértékegysége megegyezik az eredeti adatok mértékegységével (pl. cm, pont, Ft). Minél kisebb a szórás, annál jobban tömörülnek az adatok az átlag körül.`,
  },
  {
    type: 'figure',
    figure: <StdDevComparisonFigure />,
    caption: 'Mindkét adatsor átlaga x̄ = 5, de az A adatsor tömör (σ ≈ 0,63), míg a B adatsor szétszórt (σ ≈ 3,16).',
  },
  {
    type: 'rule',
    title: 'Szórás kiszámítása gyakorisági táblázatból és alapvető tulajdonságai',
    body: `Ha az $x_1, \\dots, x_k$ különböző értékek $f_1, \\dots, f_k$ gyakorisággal szerepelnek ($n = \\sum_{i=1}^{k} f_i$), akkor minden eltérésnégyzetet megszorzunk a hozzátartozó gyakorisággal:
$$
\\sigma = \\sqrt{\\frac{\\sum_{i=1}^{k} f_i (x_i - \\bar{x})^2}{n}}.
$$
**Fontos tulajdonságok:**
- Mindig $\\sigma \\ge 0$.
- $\\sigma = 0$ pontosan akkor teljesül, ha az adatsor **minden eleme egyenlő** ($x_1 = x_2 = \\dots = x_n = \\bar{x}$).
- A szórás a középiskolai érettségin mindig a teljes sokasági képlettel ($n$-nel való osztással, a számológépen $\\sigma_n$ vagy $x\\sigma_n$ gombbal!) számítandó, **nem** az $(n-1)$-es korrigált mintaszórással ($s_{n-1}$).`,
  },
  {
    type: 'tip',
    title: 'Számológépes ellenőrzés érettségin',
    body: `A tudományos számológépek STAT (SD) módjában a gép kétféle szórást is kiír: **$x\\sigma_n$** (néha $\\sigma_x$) és **$x\\sigma_{n-1}$** (néha $s_x$). A magyar érettségin **MINDIG az $n$-nel osztó $\\sigma_n$** értéket használjuk! Ennek ellenére a II. részben ne csak a végeredményt írd le — írd fel a behelyettesített szórás-képletet is a teljes pontszámért!`,
  },

  // ── 5. Hiányzó adatok meghatározása adott jellemzőkből ───────
  { type: 'section', title: 'Hiányzó adatok meghatározása adott jellemzőkből' },
  {
    type: 'rule',
    title: 'Hiányzó adat(ok) visszakeresésének stratégiája',
    body: `Az érettségi egyik kedvenc feladattípusa, amikor néhány adat hiányzik ($x$, esetleg $x$ és $y$), és megadják az adatsor egyes statisztikai jellemzőit. A megadott feltételeket az alábbi sorrendben érdemes egyenletekké alakítani:
1. **Átlagból** mindig megkapod a hiányzó adatok **összegét**: $\\sum x_i = n \\cdot \\bar{x}$.
2. **Móduszból** gyakran azonnal kiolvasható valamelyik hiányzó adat értéke (hogy meglegyen a legnagyobb gyakoriság).
3. **Mediánból** megtudod a középső elem(ek) értékét — ehhez figyeld meg, hol helyezkedhet el az ismeretlen adat a sorba rendezett sorozatban!
4. **Terjedelemből** ($R = x_{\\max} - x_{\\min}$) a két szélső elem kapcsolata adódik (vigyázat: néha két eset is lehet, attól függően, hogy az ismeretlen a minimum vagy a maximum!).
5. **Szórásból** ($\\sigma^2 = \\frac{1}{n}\\sum(x_i - \\bar{x})^2$) másodfokú egyenletet kapsz az ismeretlen(ek)re.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mekkora a $2, 4, 4, 6$ adatsor szórása?`,
        options: ['$2$', '$\\sqrt{2}$', '$1$', '$4$'],
        correct: 1,
        feedback: `Az átlag $\\bar{x} = \\frac{2+4+4+6}{4} = 4$. Az eltérések négyzetei: $(-2)^2 + 0^2 + 0^2 + 2^2 = 8$. A variancia $\\sigma^2 = \\frac{8}{4} = 2$, így a szórás $\\sigma = \\sqrt{2} \\approx 1{,}41$.`,
      },
      {
        question: `Öt szám átlaga $12$. Négy közülük $8, 10, 14, 15$. Mennyi az ötödik szám?`,
        options: ['$11$', '$12$', '$13$', '$14$'],
        correct: 2,
        feedback: `Az öt szám összege $5 \\cdot 12 = 60$. A négy ismert szám összege $8 + 10 + 14 + 15 = 47$, így az ötödik $60 - 47 = 13$.`,
      },
      {
        question: `Egy adatsor szórása $\\sigma = 0$, átlaga $\\bar{x} = 7$. Mennyi a terjedelme?`,
        options: ['$7$', '$1$', 'Nem meghatározható', '$0$'],
        correct: 3,
        feedback: `Ha $\\sigma = 0$, akkor minden adat egyenlő az átlaggal ($7$), ezért $x_{\\max} = x_{\\min} = 7$, és a terjedelem $R = 7 - 7 = 0$.`,
      },
    ],
  },

  // ── 6. A dobozdiagram felépítése és leolvasása ───────────────
  { type: 'section', title: 'A dobozdiagram felépítése és leolvasása' },
  {
    type: 'definition',
    term: 'Ötszámos összefoglalás és dobozdiagram (sodrófa-diagram)',
    body: `A **dobozdiagram** (más néven sodrófa-diagram vagy boxplot) egyetlen grafikonon ábrázolja az adatsor öt nevezetes számát (**ötszámos összefoglalás**):
- **Minimum ($x_{\\min}$):** a bal oldali „bajusz” vége.
- **Alsó kvartilis ($Q_1$):** a doboz bal széle (az adatok alsó $25\\%$-át választja el a felső $75\\%$-tól).
- **Medián ($Q_2 = \\text{Me}$):** a dobozon belüli függőleges vonal (az adatok $50\\%$-át választja el).
- **Felső kvartilis ($Q_3$):** a doboz jobb széle (az adatok alsó $75\\%$-át választja el a felső $25\\%$-tól).
- **Maximum ($x_{\\max}$):** a jobb oldali „bajusz” vége.`,
  },
  {
    type: 'figure',
    figure: <BoxplotStructureFigure />,
    caption: 'A dobozdiagram négy negyedre osztja az adatsort: a két bajuszra és a doboz két felére egyaránt az adatok 25%-a esik.',
  },
  {
    type: 'rule',
    title: 'Mit olvashatunk le a dobozdiagramról (és mit NEM)?',
    body: `A dobozdiagramról közvetlenül leolvasható vagy kiszámítható:
- a $5$ nevezetes érték: $x_{\\min}, Q_1, Q_2, Q_3, x_{\\max}$;
- a **teljes terjedelem**: $R = x_{\\max} - x_{\\min}$;
- az **interkvartilis terjedelem** (a doboz szélessége, amely a középső $50\\%$ szóródását mutatja):
$$
\\text{IQR} = Q_3 - Q_1.
$$
**Fontos korlát:** Egy dobozdiagramból általában **nem** olvasható le pontosan az adatok **száma ($n$)**, a **számtani átlag ($\\bar{x}$)**, a **módusz** és a **szórás ($\\sigma$)**!`,
  },
  {
    type: 'figure',
    figure: <BoxplotComparisonFigure />,
    caption: 'Két osztály dolgozatpontszámainak összevetése dobozdiagramon: a 12.A mediánja magasabb és doboza szűkebb (IQR = 28), tehát egységesebb teljesítményt nyújtott, mint a 12.B (IQR = 46).',
  },
  {
    type: 'tip',
    title: 'Rövidebb szakasz = sűrűbb adatok!',
    body: `Mivel mind a négy szakaszba ($[x_{\\min}; Q_1]$, $[Q_1; Q_2]$, $[Q_2; Q_3]$, $[Q_3; x_{\\max}]$) az adatok **ugyanakkora hányada ($25\\%$)** esik, egy rövid szakasz azt jelenti, hogy ott **sűrűn** helyezkednek el az adatok, míg egy hosszú bajusz vagy hosszú dobozfél ritkásabb, széthúzottabb eloszlást (esetleg kiugró értéket) jelez.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy dobozdiagramon $x_{\\min} = 12$, $Q_1 = 24$, $Q_2 = 35$, $Q_3 = 48$, $x_{\\max} = 70$. Mennyi az interkvartilis terjedelem ($\\text{IQR}$)?`,
        options: ['$58$', '$24$', '$11$', '$13$'],
        correct: 1,
        feedback: `Az interkvartilis terjedelem a doboz szélessége: $\\text{IQR} = Q_3 - Q_1 = 48 - 24 = 24$.`,
      },
      {
        question: `Az adatok hány százaléka esik a dobozdiagram dobozába ($Q_1$ és $Q_3$ közé)?`,
        options: ['$25\\%$', '$75\\%$', '$50\\%$', '$100\\%$'],
        correct: 2,
        feedback: `A doboz a $Q_1$-től $Q_3$-ig tartó szakasz, amely a két középső negyedet foglalja magában, tehát az adatok $25\\% + 25\\% = 50\\%$-át.`,
      },
      {
        question: `Az alábbi jellemzők közül melyik **nem** olvasható le általában egy dobozdiagramról?`,
        options: ['Terjedelem', 'Medián', 'Interkvartilis terjedelem', 'Számtani átlag'],
        correct: 3,
        feedback: `A dobozdiagram az $x_{\\min}, Q_1, Q_2, Q_3, x_{\\max}$ értékeket mutatja; ebből a terjedelem és az IQR kiszámítható, de a számtani átlag nem határozható meg belőle.`,
      },
    ],
  },

  // ── 7. (EMELT) Kvartilisek kiszámítása és dobozdiagram készítése ──
  { type: 'section', levels: EMELT, title: 'Kvartilisek kiszámítása és dobozdiagram készítése' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Az alsó és felső kvartilis kiszámítása (magyar érettségi konvenció)',
    body: `Rendezzük az $n$ adatot növekvő sorrendbe: $x_{(1)} \\le x_{(2)} \\le \\dots \\le x_{(n)}$, és határozzuk meg a mediánt ($Q_2$). Ezután osszuk az adatsort **alsó félre** és **felső félre**:
- **Ha $n$ páros ($n = 2m$):** az alsó fél az első $m$ adat ($x_{(1)}, \\dots, x_{(m)}$), a felső fél az utolsó $m$ adat ($x_{(m+1)}, \\dots, x_{(2m)}$).
- **Ha $n$ páratlan ($n = 2m + 1$):** a középső $x_{(m+1)}$ mediánt **kivesszük** (Tukey-módszer, a magyar érettségi hivatalos javítási útmutatóiban ez az elfogadott szabvány); így az alsó fél az első $m$ adat, a felső fél az utolsó $m$ adat.

Ezek után:
- **$Q_1$ (alsó kvartilis)** = az **alsó fél mediánja**;
- **$Q_3$ (felső kvartilis)** = a **felső fél mediánja**.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Gyors ellenőrzés a négy maradékosztályra',
    body: `| Elemszám ($n$) | Alsó fél hossza ($m$) | Példa ($n$) | $Q_1$ helye | $Q_2$ helye | $Q_3$ helye |
| :--- | :---: | :---: | :--- | :--- | :--- |
| $4k$ | $2k$ (páros) | $n = 8$ | $2.$ és $3.$ átlaga | $4.$ és $5.$ átlaga | $6.$ és $7.$ átlaga |
| $4k+1$ | $2k$ (páros) | $n = 9$ | $2.$ és $3.$ átlaga | $5.$ elem | $7.$ és $8.$ átlaga |
| $4k+2$ | $2k+1$ (páratlan) | $n = 10$ | $3.$ elem | $5.$ és $6.$ átlaga | $8.$ elem |
| $4k+3$ | $2k+1$ (páratlan) | $n = 11$ | $3.$ elem | $6.$ elem | $9.$ elem |

*(A dobozdiagram megszerkesztéséhez mindig rajzolj egyenletes beosztású számegyenest, jelöld be rajta az $x_{\\min}, Q_1, Q_2, Q_3, x_{\\max}$ értékeket, rajzold meg a $[Q_1; Q_3]$ dobozt a $Q_2$ osztóvonallal, majd húzd ki a két bajuszt $x_{\\min}$-ig és $x_{\\max}$-ig!)*`,
  },

  // ── 8. (EMELT) Kiugró értékek hatása ─────────────────────────
  { type: 'section', levels: EMELT, title: 'Kiugró értékek hatása a középértékekre és a szóródásra' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Érzékeny vs. robusztus mutatók',
    body: `Egy **kiugró érték** (outlier — az adatok többségétől extrém módon eltérő szám) nagyon eltérően hat a különböző statisztikai mutatókra:
- **Erősen érzékeny (nem robusztus):** a **számtani átlag ($\\bar{x}$)**, a **terjedelem ($R$)** és a **szórás ($\\sigma$)**. Egyetlen extrém nagy adat jelentősen megnöveli mindhármat!
- **Ellenálló (robusztus):** a **medián ($Q_2$)**, a **módusz**, a **kvartilisek ($Q_1, Q_3$)** és az **interkvartilis terjedelem ($\\text{IQR}$)**. Ezek alig vagy egyáltalán nem változnak egyetlen szélsőséges adat hatására.

**Kiugró érték felismerése dobozdiagramnál (Tukey-szabály):** Kiugrónak (gyanúsan szélsőségesnek) szokás tekinteni azokat az adatokat, amelyek kisebbek, mint $Q_1 - 1{,}5 \\cdot \\text{IQR}$, vagy nagyobbak, mint $Q_3 + 1{,}5 \\cdot \\text{IQR}$.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <OutlierEffectFigure />,
    caption: 'A 2, 3, 4, 5, 6 adatsorban a 6-ost 26-ra cserélve az átlag megduplázódik (4-ről 8-ra ugrik), míg a medián pontosan 4 marad.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mikor jobb a medián az átlagnál a való életben?',
    body: `Ha egy cég $9$ dolgozója $400\\,000\\text{ Ft}$-ot keres, az igazgató pedig $4\\,000\\,000\\text{ Ft}$-ot, az átlagfizetés $760\\,000\\text{ Ft}$ — ez erősen torzít felfelé! A mediánfizetés viszont $400\\,000\\text{ Ft}$, ami hűen tükrözi a jellemző keresetet. Ezért használnak a statisztikusok **mediánt és IQR-t** erősen ferde, kiugró értékeket tartalmazó eloszlásoknál (pl. jövedelmek, lakásárak).`,
  },

  // ── 9. (EMELT) Lineáris transzformáció ───────────────────────
  { type: 'section', levels: EMELT, title: 'A jellemzők változása lineáris transzformációnál' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Statisztikai jellemzők transzformációs szabályai',
    body: `Tegyük fel, hogy az $x_1, x_2, \\dots, x_n$ adatsor minden elemét az
$$
y_i = a \\cdot x_i + b \\qquad (a, b \\in \\mathbb{R},\\; a \\ne 0)
$$
lineáris transzformációval alakítjuk át (például mindenki kap $+5$ bónuszpontot, vagy euróról forintra váltunk, vagy Celsius-fokról Fahrenheit-fokra térünk át). Ekkor a statisztikai jellemzők így változnak:

| Mutató típusa | Konkrét jellemzők | Új érték ($y_i = a x_i + b$ után) |
| :--- | :--- | :--- |
| **Helyzetmutatók** | Átlag ($\\bar{x}$), medián ($\\text{Me}$), módusz ($\\text{Mo}$) | $a \\cdot \\text{eredeti} + b$ |
| **Kvartilisek** | $Q_1, Q_3$ (ha $a > 0$) | $a Q_1 + b,\\; a Q_3 + b$ *(ha $a < 0$, $Q_1$ és $Q_3$ szerepe felcserélődik!)* |
| **Lineáris szóródási mutatók** | Terjedelem ($R$), $\\text{IQR}$, átlagos absz. eltérés ($d$), **szórás ($\\sigma$)** | $\\lvert a \\rvert \\cdot \\text{eredeti}$ *(a $+b$ eltolástól **független**!)* |
| **Négyzetes szóródási mutató** | Szórásnégyzet / variancia ($\\sigma^2$) | $a^2 \\cdot \\sigma^2$ |`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <LinearTransformFigure />,
    caption: 'Az adatok +4-gyel való eltolása nem változtatja meg a pontok egymástól való távolságát (R és σ változatlan), míg a 2-vel való szorzás minden távolságot megkétszerez.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ne felejtsd az abszolút értéket negatív szorzónál!',
    body: `Ha $a < 0$ (például $y_i = -3x_i + 10$), az új átlag $\\bar{y} = -3\\bar{x} + 10$ lehet negatív is, de a **szórás, a terjedelem és az IQR soha nem lehet negatív**! Ilyenkor $\\sigma_y = \\lvert -3 \\rvert \\cdot \\sigma_x = 3\\sigma_x$, és $R_y = 3 R_x$.`,
  },

  // ── 10. (EMELT) Szórás gyorsított képlete és egyesített szórás ──
  { type: 'section', levels: EMELT, title: 'A szórás gyorsított képlete és részcsoportok egyesítése' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A variancia gyorsított (Steiner-féle) képlete',
    body: `A szórásnégyzet definícióját kibontva kapjuk a rendkívül hasznos **átalakított képletet**:
$$
\\sigma^2 = \\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2 = \\left(\\frac{1}{n} \\sum_{i=1}^{n} x_i^2\\right) - (\\bar{x})^2 = \\overline{x^2} - (\\bar{x})^2.
$$
Szavakkal: **a szórásnégyzet egyenlő a négyzetek átlaga mínusz az átlag négyzete!**
Ez különösen akkor gyorsít rengeteget, ha az átlag nem egész szám (így nem kell tört eltéréseket négyzetre emelni), vagy ha a feladatból a négyzetösszeg ($\\sum x_i^2$) visszakeresésére van szükség:
$$
\\sum_{i=1}^{n} x_i^2 = n \\cdot \\left(\\sigma^2 + \\bar{x}^2\\right).
$$`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Két részcsoport egyesített szórása',
    body: `Ha ismerjük két diszjunkt csoport elemszámát ($n_1, n_2$), átlagát ($\\bar{x}_1, \\bar{x}_2$) és szórását ($\\sigma_1, \\sigma_2$), akkor az egyesített ($n = n_1 + n_2$ elemű) csoport szórását három biztos lépésben kapjuk meg:
1. **Egyesített átlag:** $\\bar{x} = \\dfrac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$.
2. **Négyzetösszegek kiszámítása** a gyorsított képletből:
$$
S_1 = \\sum_{\\text{I.}} x_i^2 = n_1 (\\sigma_1^2 + \\bar{x}_1^2), \\qquad S_2 = \\sum_{\\text{II.}} x_j^2 = n_2 (\\sigma_2^2 + \\bar{x}_2^2).
$$
3. **Egyesített variancia és szórás:**
$$
\\sigma_{\\text{össz}}^2 = \\frac{S_1 + S_2}{n_1 + n_2} - \\bar{x}^2, \\qquad \\sigma_{\\text{össz}} = \\sqrt{\\sigma_{\\text{össz}}^2}.
$$`,
  },

  // ── 11. (EMELT) Osztályba sorolt adatok ──────────────────────
  { type: 'section', levels: EMELT, title: 'Osztályba sorolt adatok becsült átlaga és szórása' },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Osztályközepek használata becsült átlaghoz és szóráshoz',
    body: `Ha az adatokat nem egyenként, hanem **intervallumokba (osztályközökbe)** sorolva kapjuk meg (pl. $[10; 20), [20; 30), \\dots$), akkor az osztályközön belüli pontos értékeket nem ismerjük. Ilyenkor minden osztályközt az **osztályközepével** ($c_i = \\dfrac{a_i + b_i}{2}$) helyettesítjük, és súlyozott átlagként, illetve súlyozott szórásként számolunk:
$$
\\bar{x} \\approx \\frac{\\sum_{i=1}^{k} f_i c_i}{n}, \\qquad \\sigma \\approx \\sqrt{\\frac{\\sum_{i=1}^{k} f_i (c_i - \\bar{x})^2}{n}} = \\sqrt{\\frac{\\sum_{i=1}^{k} f_i c_i^2}{n} - \\bar{x}^2}.
$$
- **Móduszosztály:** a legnagyobb gyakoriságú (egyenlő szélességű osztályok esetén) osztályköz.
- **Mediánosztály:** az az osztályköz, amelybe a középső elem(ek) esnek (a halmozott gyakoriság alapján).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <GroupedDataMeanFigure />,
    caption: 'Osztályba sorolt adatok becsült átlaga: az osztályközök gyakoriságait az osztályközepekkel (c = 15, 25, 35, 45) súlyozva kapjuk a becsült x̄ = 28 értéket.',
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Az $1, 3, 4, 6, 8, 10, 13, 15, 20$ ($n = 9$) adatsor alsó ($Q_1$) és felső ($Q_3$) kvartilise:`,
        options: ['$Q_1 = 3{,}5$ és $Q_3 = 14$', '$Q_1 = 4$ és $Q_3 = 13$', '$Q_1 = 3$ és $Q_3 = 15$', '$Q_1 = 3{,}5$ és $Q_3 = 15$'],
        correct: 0,
        feedback: `A medián az $5.$ elem ($8$). Ezt kivéve az alsó fél $1, 3, 4, 6$ (mediánja $Q_1 = \\frac{3+4}{2} = 3{,}5$), a felső fél $10, 13, 15, 20$ (mediánja $Q_3 = \\frac{13+15}{2} = 14$).`,
      },
      {
        question: `Egy adatsor átlaga $12$, szórása $3$. Minden adatot megszorzunk $(-2)$-vel, majd hozzáadunk $5$-öt ($y_i = -2x_i + 5$). Mennyi az új átlag és az új szórás?`,
        options: ['$\\bar{y} = -19$, $\\sigma_y = -6$', '$\\bar{y} = -19$, $\\sigma_y = 6$', '$\\bar{y} = -19$, $\\sigma_y = 11$', '$\\bar{y} = 29$, $\\sigma_y = 6$'],
        correct: 1,
        feedback: `Az átlag: $\\bar{y} = -2 \\cdot 12 + 5 = -19$. A szórás a $+5$ eltolástól nem függ, a szorzásnál pedig az abszolút érték számít: $\\sigma_y = \\lvert -2 \\rvert \\cdot 3 = 6$.`,
      },
      {
        question: `Egy $5$ elemű adatsor átlaga $\\bar{x} = 4$, és az adatok négyzetösszege $\\sum_{i=1}^{5} x_i^2 = 125$. Mekkora az adatsor szórása?`,
        options: ['$9$', '$5$', '$3$', '$\\sqrt{21}$'],
        correct: 2,
        feedback: `A gyorsított képlettel: $\\sigma^2 = \\overline{x^2} - \\bar{x}^2 = \\frac{125}{5} - 4^2 = 25 - 16 = 9$, innen $\\sigma = \\sqrt{9} = 3$.`,
      },
      {
        question: `Az adatok négyzetének átlaga $50$, az adatok átlaga $6$. Mennyi az adatsor szórásnégyzete?`,
        options: ['$44$', '$\\sqrt{14}$', '$86$', '$14$'],
        correct: 3,
        feedback: `$\\sigma^2 = \\overline{x^2} - (\\bar{x})^2 = 50 - 6^2 = 50 - 36 = 14$.`,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Középértékek:** számtani átlag $\\bar{x} = \\frac{1}{n}\\sum x_i$ (súlyozottan $\\frac{\\sum f_i x_i}{\\sum f_i}$); **medián** a növekvő sorba rendezett adatsor középső eleme (páros $n$-nél a két középső átlaga); **módusz** a leggyakoribb adatérték.',
      '**Szóródási mutatók:** terjedelem $R = x_{\\max} - x_{\\min}$; átlagos abszolút eltérés $d = \\frac{1}{n}\\sum \\lvert x_i - \\bar{x}\\rvert$; szórás $\\sigma = \\sqrt{\\frac{1}{n}\\sum (x_i - \\bar{x})^2}$ (gyakorisággal $\\sqrt{\\frac{1}{n}\\sum f_i (x_i - \\bar{x})^2}$).',
      '**Hiányzó adatok:** az átlagból mindig a $\\sum x_i = n\\bar{x}$ összeg adódik, a mediánból és móduszból a sorba rendezett pozíciók, a szórásból másodfokú egyenlet.',
      '**Dobozdiagram:** öt nevezetes érték ($x_{\\min}, Q_1, Q_2, Q_3, x_{\\max}$), négy $25\\%$-os negyed; doboz szélessége $\\text{IQR} = Q_3 - Q_1$, teljes szélesség $R = x_{\\max} - x_{\\min}$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Kvartilisek és dobozdiagram:** sorba rendezés után $Q_2$ a medián (páratlan $n$-nél kivéve), $Q_1$ az alsó fél, $Q_3$ a felső fél mediánja. A medián és az IQR robusztus a kiugró értékekre, míg $\\bar{x}, R, \\sigma$ érzékeny.',
      '**Lineáris transzformáció ($y_i = ax_i + b$):** átlag, medián, módusz $\\mapsto a\\cdot + b$; terjedelem, IQR, szórás $\\mapsto \\lvert a\\rvert \\cdot$ (az eltolás nem változtatja őket!); variancia $\\mapsto a^2 \\cdot$.',
      '**Gyorsított szórás-képlet és összevonás:** $\\sigma^2 = \\overline{x^2} - \\bar{x}^2$, innen $\\sum x_i^2 = n(\\sigma^2 + \\bar{x}^2)$ — ezzel két részcsoport egyesített szórása is könnyen kiszámítható.',
      '**Osztályba sorolt adatok:** minden osztályközt a $c_i = \\frac{a_i+b_i}{2}$ osztályközép képvisel, a becsült átlag és szórás súlyozott képlettel adódik.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fülön a 11 lépésről lépésre megoldott példát, az 5 tipikus érettségi hibát és a 4 pontozott érettségi mintafeladatot!',
  },
];
