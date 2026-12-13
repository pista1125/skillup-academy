import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AdditionProofRectangleFigure,
  AuxiliaryAngleTriangleFigure,
  Cos2AlphaDecisionFigure,
  DoubleAngleUnitCircleFigure,
  EquationUnitCircleCheckFigure,
  Sin2xVs2SinxFigure,
  SpecialAngle75Figure,
  TangentAdditionDomainFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 12.5 Addíciós tételek (CSAK EMELT SZINT) – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const addiciosTetelekTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Az addíciós tételek és a kétszeres szög képletei a 2024-es érettségi keret szerint **kizárólag emelt szintű** tananyagot alkotnak, de az emelt vizsgán szinte minden évben megjelennek — önállóan a trigonometrikus egyenletekben és kifejezések átalakításában, valamint geometriai és szélsőérték-feladatok belsejében is. Bár az alapösszefüggések szerepelnek a függvénytáblázatban, a vizsgán **gyors felismerésre** (visszafelé olvasás!), **tudatos alakválasztásra** ($\\cos 2\\alpha$ három alakja) és **gyökvesztés nélküli egyenletmegoldásra** van szükség.`,
    typicalTasks: [
      'Számítsd ki számológép nélkül, pontos (gyökös) alakban a $\\sin 75^\\circ$, $\\cos 105^\\circ$ vagy $\\operatorname{tg} 15^\\circ$ értéket!',
      'Adott $\\sin\\alpha = \\frac{3}{5}$ (II. negyed) és $\\cos\\beta = \\frac{5}{13}$ (I. negyed). Határozd meg $\\sin(\\alpha + \\beta)$, $\\cos 2\\alpha$ és $\\operatorname{tg} 2\\alpha$ pontos értékét!',
      'Oldd meg a $[0; 2\\pi)$ intervallumon a $\\cos 2x + 3\\sin x = 2$ vagy a $\\sin 2x = \\cos x$ trigonometrikus egyenletet!',
      'Alakítsd át a $\\sqrt{3}\\sin x + \\cos x$ kifejezést $R\\sin(x + \\varphi)$ alakra, majd határozd meg a függvény maximumát és oldd meg az egyenletet!',
      'Igazold trigonometrikus azonosságokkal, hogy adott törtes kifejezés független a változótól vagy egyszerű szögfüggvénnyé redukálható (a kikötések megadásával)!',
    ],
  },
  {
    type: 'text',
    body: `Az elemi szögfüggvények sajnos **nem lineárisak**: két szög összegének szinusza általában nem egyenlő a két szinusz összegével (például $\\sin(30^\\circ + 60^\\circ) = \\sin 90^\\circ = 1$, míg $\\sin 30^\\circ + \\sin 60^\\circ = \\frac{1 + \\sqrt{3}}{2} \\approx 1{,}366 > 1$). Az **addíciós tételek** pontosan azt adják meg, hogyan fejezhető ki két szög összegének vagy különbségének szinusza, koszinusza és tangense az egyes szögek szögfüggvényeivel.`,
  },

  // ── 1. A szinusz és koszinusz addíciós tétele ────────────────
  { type: 'section', title: 'A szinusz és koszinusz addíciós tétele' },
  {
    type: 'definition',
    term: 'Addíciós tételek',
    body: `**Addíciós tételeknek** nevezzük azokat a minden valós $\\alpha, \\beta$ szögre (a tangens esetén az értelmezési tartományon) teljesülő trigonometrikus azonosságokat, amelyek az $\\alpha + \\beta$ és $\\alpha - \\beta$ szögek szögfüggvényeit az $\\alpha$ és $\\beta$ szögek szögfüggvényeire vezetik vissza.`,
  },
  {
    type: 'rule',
    title: 'Szinusz és koszinusz összegének képlete',
    body: `Tetszőleges $\\alpha, \\beta \\in \\mathbb{R}$ szögekre fennáll:
$$
\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta
$$
$$
\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta
$$

Figyeld meg a szerkezetet:
- A **szinusz** „vegyes” párokat szoroz ($\\sin\\cdot\\cos$ és $\\cos\\cdot\\sin$), és **megtartja** a $+$ előjelet.
- A **koszinusz** „egynemű” párokat szoroz ($\\cos\\cdot\\cos$ és $\\sin\\cdot\\sin$), és **megfordítja** az előjelet ($+$ helyett $-$).`,
  },
  {
    type: 'figure',
    figure: <AdditionProofRectangleFigure maxWidth={540} />,
    caption: 'Hegyesszögek esetén (α + β < 90°) az egységnyi átfogójú derékszögű háromszög köré írt téglalap szemközti oldalainak egyenlősége közvetlenül kiadja mindkét addíciós képletet.',
  },
  {
    type: 'tip',
    title: 'Memoriter és irányváltás',
    body: `A képleteket **mindkét irányban** fel kell ismerned! Ha egy feladatban a $\\sin 40^\\circ\\cos 20^\\circ + \\cos 40^\\circ\\sin 20^\\circ$ kifejezést látod, azonnal „csomagold össze”: $\\sin(40^\\circ + 20^\\circ) = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$. A koszinusznál különösen figyelj: a $\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$ különbségből $\\cos(\\alpha + \\beta)$ összeg lesz!`,
  },
  {
    type: 'text',
    body: `**Miért működik tetszőleges (nem csak hegyes-) szögekre?** Az egységkörön a $P(\\cos\\alpha; \\sin\\alpha)$ és $Q(\\cos\\beta; \\sin\\beta)$ helyvektorok skaláris szorzatából és a két vektor által bezárt $\\alpha - \\beta$ szögből közvetlenül adódik, hogy $\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta$ minden valós $\\alpha, \\beta$ esetén. Ebből a $\\beta \\mapsto -\\beta$ és a $\\frac{\\pi}{2} - \\alpha$ pótszög-helyettesítésekkel az összes többi addíciós képlet általánosan is levezethető.`,
  },

  // ── 2. Különbség képletei és nevezetes szögek pontos értékei ─
  { type: 'section', title: 'Különbség képletei és nevezetes szögek pontos értékei' },
  {
    type: 'text',
    body: `A különbség képleteit nem kell külön bemagolni: egyszerűen helyettesítsünk $\\beta$ helyére $-\\beta$-t, és használjuk ki a szinusz páratlanságát ($\\sin(-\\beta) = -\\sin\\beta$) és a koszinusz párosságát ($\\cos(-\\beta) = \\cos\\beta$).`,
  },
  {
    type: 'rule',
    title: 'Szinusz és koszinusz különbségének képlete',
    body: `Tetszőleges $\\alpha, \\beta \\in \\mathbb{R}$ esetén:
$$
\\sin(\\alpha - \\beta) = \\sin\\alpha\\cos\\beta - \\cos\\alpha\\sin\\beta
$$
$$
\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta
$$

Itt is él a szabály: a szinusz megtartja a $-$ jelet, a koszinusz pedig ellentettjére ($+$) váltja.`,
  },
  {
    type: 'rule',
    title: 'Nevezetes szögek összegből és különbségből',
    body: `A $30^\\circ$, $45^\\circ$, $60^\\circ$ szögek összegeként és különbségeként pontosan kiszámíthatjuk a $15^\\circ$, $75^\\circ$ és $105^\\circ$ szögfüggvényeit:
- $75^\\circ = 45^\\circ + 30^\\circ \\implies \\sin 75^\\circ = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$, $\\quad \\cos 75^\\circ = \\frac{\\sqrt{6} - \\sqrt{2}}{4}$.
- $15^\\circ = 45^\\circ - 30^\\circ \\implies \\sin 15^\\circ = \\frac{\\sqrt{6} - \\sqrt{2}}{4}$, $\\quad \\cos 15^\\circ = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$.
- $105^\\circ = 60^\\circ + 45^\\circ \\implies \\sin 105^\\circ = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$, $\\quad \\cos 105^\\circ = \\frac{\\sqrt{2} - \\sqrt{6}}{4}$.

Ellenőrzés: $15^\\circ + 75^\\circ = 90^\\circ$, ezért $\\sin 75^\\circ = \\cos 15^\\circ$ és $\\cos 75^\\circ = \\sin 15^\\circ$; a $105^\\circ$ pedig a II. negyedben van, ezért a koszinusza negatív!`,
  },
  {
    type: 'figure',
    figure: <SpecialAngle75Figure maxWidth={540} />,
    caption: 'A 75°-os szög az egységkörön 45° és 30° összegeként áll elő; a koordináták nagyságrendje vizuálisan is megerősíti a pontos gyökös eredményt.',
  },
  {
    type: 'tip',
    title: 'Előjel- és nagyságrend-ellenőrzés gyökös eredménynél',
    body: `Ha $15^\\circ$, $75^\\circ$ vagy $105^\\circ$ szögfüggvényét számolod, mindig vesd össze a végeredményt a szög negyedével és méretével!
- A $\\frac{\\sqrt{6} + \\sqrt{2}}{4} \\approx 0{,}966$ közel van $1$-hez ($\\sin 75^\\circ$, $\\cos 15^\\circ$, $\\sin 105^\\circ$).
- A $\\frac{\\sqrt{6} - \\sqrt{2}}{4} \\approx 0{,}259$ kicsi pozitív szám ($\\cos 75^\\circ$, $\\sin 15^\\circ$).
- A $\\frac{\\sqrt{2} - \\sqrt{6}}{4} \\approx -0{,}259$ kicsi negatív szám ($\\cos 105^\\circ$).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik kifejezés egyenlő $\\cos(\\alpha + \\beta)$-val minden valós $\\alpha, \\beta$ esetén?`,
        options: [
          '$\\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta$',
          '$\\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$',
          '$\\sin\\alpha\\cos\\beta - \\cos\\alpha\\sin\\beta$',
          '$\\cos\\alpha + \\cos\\beta$',
        ],
        correct: 1,
        feedback: `A koszinusz addíciós képlete egynemű szorzatokat használ és megfordítja az előjelet: $\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$.`,
      },
      {
        question: `Mennyi a $\\sin 72^\\circ\\cos 12^\\circ - \\cos 72^\\circ\\sin 12^\\circ$ kifejezés pontos értéke?`,
        options: ['$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$1$'],
        correct: 2,
        feedback: `Visszafelé olvasva ez pontosan $\\sin(72^\\circ - 12^\\circ) = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$.`,
      },
      {
        question: `Melyik a $\\cos 105^\\circ$ pontos értéke?`,
        options: [
          '$\\frac{\\sqrt{6} + \\sqrt{2}}{4}$',
          '$\\frac{\\sqrt{6} - \\sqrt{2}}{4}$',
          '$\\frac{\\sqrt{2} - \\sqrt{6}}{4}$',
          '$-\\frac{\\sqrt{6} + \\sqrt{2}}{4}$',
        ],
        correct: 2,
        feedback: `$\\cos(60^\\circ + 45^\\circ) = \\frac{1}{2}\\cdot\\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{3}}{2}\\cdot\\frac{\\sqrt{2}}{2} = \\frac{\\sqrt{2} - \\sqrt{6}}{4} < 0$ (mivel $105^\\circ$ a II. negyedben van).`,
      },
    ],
  },

  // ── 3. A tangens addíciós tétele és értelmezési feltétele ────
  { type: 'section', title: 'A tangens addíciós tétele és értelmezési feltétele' },
  {
    type: 'text',
    body: `A tangens addíciós képletét úgy kapjuk meg, hogy a $\\operatorname{tg}(\\alpha + \\beta) = \\frac{\\sin(\\alpha + \\beta)}{\\cos(\\alpha + \\beta)}$ tört számlálóját és nevezőjét is elosztjuk $\\cos\\alpha\\cos\\beta$-val (feltéve, hogy $\\cos\\alpha \\neq 0$ és $\\cos\\beta \\neq 0$).`,
  },
  {
    type: 'rule',
    title: 'A tangens összegének és különbségének képlete',
    body: `Ha $\\alpha, \\beta$ és $\\alpha \\pm \\beta$ egyike sem egyenlő $\\frac{\\pi}{2} + k\\pi$-vel ($k \\in \\mathbb{Z}$), akkor:
$$
\\operatorname{tg}(\\alpha + \\beta) = \\frac{\\operatorname{tg}\\alpha + \\operatorname{tg}\\beta}{1 - \\operatorname{tg}\\alpha\\operatorname{tg}\\beta},
\\qquad
\\operatorname{tg}(\\alpha - \\beta) = \\frac{\\operatorname{tg}\\alpha - \\operatorname{tg}\\beta}{1 + \\operatorname{tg}\\alpha\\operatorname{tg}\\beta}.
$$

**Értelmezési feltételek:**
1. $\\alpha \\neq 90^\\circ + k\\cdot 180^\\circ$ és $\\beta \\neq 90^\\circ + m\\cdot 180^\\circ$ (hogy $\\operatorname{tg}\\alpha$ és $\\operatorname{tg}\\beta$ létezzen);
2. A nevező ne legyen $0$: összegnél $\\operatorname{tg}\\alpha\\operatorname{tg}\\beta \\neq 1$ (ami ekvivalens azzal, hogy $\\alpha + \\beta \\neq 90^\\circ + n\\cdot 180^\\circ$), különbségnél $\\operatorname{tg}\\alpha\\operatorname{tg}\\beta \\neq -1$ (azaz $\\alpha - \\beta \\neq 90^\\circ + n\\cdot 180^\\circ$).`,
  },
  {
    type: 'figure',
    figure: <TangentAdditionDomainFigure maxWidth={540} />,
    caption: 'Ha α + β = 90°, akkor az összegszög sugara párhuzamos az x = 1 tangenstengellyel, és pontosan ekkor válik a nevező 1 − tg α · tg β = 0-vá.',
  },
  {
    type: 'tip',
    title: 'Hasznos különleges eset: 45° + α',
    body: `Mivel $\\operatorname{tg} 45^\\circ = 1$, a következő két alak rendkívül gyakori érettségi feladatokban (mindkét irányban!):
$$
\\operatorname{tg}(45^\\circ + \\alpha) = \\frac{1 + \\operatorname{tg}\\alpha}{1 - \\operatorname{tg}\\alpha},
\\qquad
\\operatorname{tg}(45^\\circ - \\alpha) = \\frac{1 - \\operatorname{tg}\\alpha}{1 + \\operatorname{tg}\\alpha}.
$$
Ha tehát a $\\frac{1 + \\operatorname{tg} 15^\\circ}{1 - \\operatorname{tg} 15^\\circ}$ törtet látod, az egyszerűen $\\operatorname{tg}(45^\\circ + 15^\\circ) = \\operatorname{tg} 60^\\circ = \\sqrt{3}$!`,
  },

  // ── 4. A kétszeres szög szinusza és tangense ─────────────────
  { type: 'section', title: 'A kétszeres szög szinusza és tangense' },
  {
    type: 'text',
    body: `Ha az addíciós képletekben $\\beta = \\alpha$ helyettesítést végzünk, egyetlen lépésben megkapjuk a **kétszeres szög** ($2\\alpha$) szögfüggvényeit.`,
  },
  {
    type: 'rule',
    title: 'A sin 2α és a tg 2α képlete',
    body: `Minden valós $\\alpha$ szögre:
$$
\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha.
$$
A tangens kétszeres szögére pedig (ha $\\alpha \\neq \\frac{\\pi}{2} + k\\pi$ és $2\\alpha \\neq \\frac{\\pi}{2} + m\\pi$, vagyis $\\alpha \\neq \\frac{\\pi}{4} + \\frac{m\\pi}{2}$):
$$
\\operatorname{tg} 2\\alpha = \\frac{2\\operatorname{tg}\\alpha}{1 - \\operatorname{tg}^2\\alpha}.
$$`,
  },
  {
    type: 'figure',
    figure: <DoubleAngleUnitCircleFigure maxWidth={540} />,
    caption: 'Az egységkörön jól látszik, hogy a 2α szög szinusza kisebb, mint 2·sin α (utóbbi 30°-nál nagyobb hegyesszögekre 1-nél is nagyobb lenne): a cos α szorzó a hiányzó tényező.',
  },
  {
    type: 'figure',
    figure: <Sin2xVs2SinxFigure maxWidth={540} />,
    caption: 'Függvénygrafikonon is éles a különbség: y = sin(2x) periódusa feleződik (T = π), amplitúdója marad 1; míg y = 2·sin x amplitúdója duplázódik (A = 2), periódusa marad 2π.',
  },
  {
    type: 'rule',
    title: 'Adott szögfüggvényből kétszeres szög meghatározása',
    body: `Ha a feladatban csak $\\sin\\alpha$ (vagy csak $\\cos\\alpha$) és az $\\alpha$ szög **negyede** adott, a következő lépésekkel jutsz el $\\sin 2\\alpha$, $\\cos 2\\alpha$ és $\\operatorname{tg} 2\\alpha$ pontos értékéhez:
1. Határozd meg a hiányzó szögfüggvényt a $\\sin^2\\alpha + \\cos^2\\alpha = 1$ azonosságból, a **negyednek megfelelő előjellel**!
   - I. negyed: $\\sin > 0, \\cos > 0$;
   - II. negyed: $\\sin > 0, \\cos < 0$;
   - III. negyed: $\\sin < 0, \\cos < 0$;
   - IV. negyed: $\\sin < 0, \\cos > 0$.
2. Számítsd ki $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$-t és $\\cos 2\\alpha = 2\\cos^2\\alpha - 1$ (vagy $1 - 2\\sin^2\\alpha$) értékét.
3. Ha $\\cos 2\\alpha \\neq 0$, akkor $\\operatorname{tg} 2\\alpha = \\frac{\\sin 2\\alpha}{\\cos 2\\alpha}$ — ezzel elkerülhető a külön törtszámítás, és egyúttal ellenőrizhető a $\\frac{2\\operatorname{tg}\\alpha}{1 - \\operatorname{tg}^2\\alpha}$ képlet is!`,
  },
  {
    type: 'tip',
    title: 'Visszafelé olvasás: sin α · cos α = ½ sin 2α',
    body: `Egyenletekben és szélsőérték-feladatokban nagyon gyakran találkozol a $\\sin x\\cos x$ szorzattal. Ilyenkor a képletet visszafelé alkalmazd:
$$
\\sin x\\cos x = \\frac{1}{2}\\sin 2x.
$$
Ezzel azonnal látható például, hogy a $\\sin x\\cos x$ kifejezés maximuma $\\frac{1}{2}$, minimuma pedig $-\\frac{1}{2}$!`,
  },

  // ── 5. A kétszeres szög koszinuszának három alakja ───────────
  { type: 'section', title: 'A kétszeres szög koszinuszának három alakja' },
  {
    type: 'text',
    body: `A $\\cos(\\alpha + \\alpha)$ képletből kiindulva, a Pitagorasz-azonosság ($\\sin^2\\alpha + \\cos^2\\alpha = 1$) segítségével a $\\cos 2\\alpha$ **három** egyenértékű alakba írható. Az emelt szintű feladatok egyik kulcskészsége, hogy mindig a célhoz legjobban illő alakot válaszd.`,
  },
  {
    type: 'rule',
    title: 'A cos 2α három ekvivalens képlete',
    body: `Minden valós $\\alpha$ esetén:
$$
\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha = 2\\cos^2\\alpha - 1 = 1 - 2\\sin^2\\alpha.
$$

- **1. alak ($\\cos^2\\alpha - \\sin^2\\alpha$):** különbség négyzetekből $\\implies (\\cos\\alpha - \\sin\\alpha)(\\cos\\alpha + \\sin\\alpha)$ szorzattá bontható!
- **2. alak ($2\\cos^2\\alpha - 1$):** csak koszinuszt tartalmaz $\\implies$ ideális, ha az egyenlet többi tagjában $\\cos\\alpha$ van.
- **3. alak ($1 - 2\\sin^2\\alpha$):** csak szinuszt tartalmaz $\\implies$ ideális, ha az egyenlet többi tagjában $\\sin\\alpha$ van.`,
  },
  {
    type: 'figure',
    figure: <Cos2AlphaDecisionFigure maxWidth={540} />,
    caption: 'Döntési séma: a környező tagok (sin α vagy cos α jelenléte, illetve szorzattá alakítási igény) egyértelműen kijelölik a cos 2α optimális alakját.',
  },
  {
    type: 'check',
    questions: [
      {
        question: `Ha $\\sin\\alpha = \\frac{3}{5}$ és $\\alpha$ a II. negyedben van ($90^\\circ < \\alpha < 180^\\circ$), mennyi $\\sin 2\\alpha$?`,
        options: ['$\\frac{24}{25}$', '$-\\frac{24}{25}$', '$\\frac{6}{5}$', '$-\\frac{7}{25}$'],
        correct: 1,
        feedback: `A II. negyedben $\\cos\\alpha = -\\sqrt{1 - \\frac{9}{25}} = -\\frac{4}{5}$, így $\\sin 2\\alpha = 2\\cdot\\frac{3}{5}\\cdot\\left(-\\frac{4}{5}\\right) = -\\frac{24}{25}$.`,
      },
      {
        question: `Melyik alakot érdemes választani $\\cos 2x$ helyére a $\\cos 2x + 5\\sin x = 3$ egyenletben?`,
        options: [
          '$\\cos^2 x - \\sin^2 x$',
          '$2\\cos^2 x - 1$',
          '$1 - 2\\sin^2 x$',
          '$2\\sin x\\cos x$',
        ],
        correct: 2,
        feedback: `Mivel az egyenlet másik tagja $\\sin x$-et tartalmaz, a $\\cos 2x = 1 - 2\\sin^2 x$ alakkal egyetlen lépésben $\\sin x$-ben másodfokú egyenletet kapunk.`,
      },
      {
        question: `Ha $\\operatorname{tg}\\alpha = 2$, mennyi $\\operatorname{tg} 2\\alpha$?`,
        options: ['$4$', '$-\\frac{4}{3}$', '$\\frac{4}{3}$', '$\\frac{4}{5}$'],
        correct: 1,
        feedback: `$\\operatorname{tg} 2\\alpha = \\frac{2\\operatorname{tg}\\alpha}{1 - \\operatorname{tg}^2\\alpha} = \\frac{2\\cdot 2}{1 - 4} = \\frac{4}{-3} = -\\frac{4}{3}$.`,
      },
    ],
  },

  // ── 6. Kifejezések átalakítása és azonosságok igazolása ──────
  { type: 'section', title: 'Kifejezések átalakítása és azonosságok igazolása' },
  {
    type: 'text',
    body: `Azonosságok igazolásánál és trigonometrikus törtek egyszerűsítésénél négy alapfogás viszi el a feladatok 90%-át: a **közös szögűre hozás** ($2\\alpha \\to \\alpha$), a **szorzattá alakítás** ($\\cos^2\\alpha - \\sin^2\\alpha$), az **$1 \\pm \\cos 2\\alpha$ összevonása** és a **$1 \\pm \\sin 2\\alpha$ teljes négyzetté alakítása**.`,
  },
  {
    type: 'rule',
    title: 'Négy arany-átalakítás kifejezések egyszerűsítéséhez',
    body: `Az alábbi átírások rendszeresen megjelennek emelt szintű törtek számlálójában és nevezőjében:
1. $1 + \\cos 2\\alpha = 2\\cos^2\\alpha$ és $1 - \\cos 2\\alpha = 2\\sin^2\\alpha$.
2. $1 + \\sin 2\\alpha = \\sin^2\\alpha + 2\\sin\\alpha\\cos\\alpha + \\cos^2\\alpha = (\\sin\\alpha + \\cos\\alpha)^2$.
3. $1 - \\sin 2\\alpha = (\\sin\\alpha - \\cos\\alpha)^2$.
4. $\\frac{\\sin 2\\alpha}{1 + \\cos 2\\alpha} = \\frac{2\\sin\\alpha\\cos\\alpha}{2\\cos^2\\alpha} = \\operatorname{tg}\\alpha$ (ha $\\cos\\alpha \\neq 0$).`,
  },
  {
    type: 'rule',
    title: 'Azonosságok igazolásának szabályos menete',
    body: `Egy $A(x) = B(x)$ trigonometrikus azonosság bizonyításánál **soha ne kezeld egyenletként** a bizonyítandó állítást (nem szabad mindkét oldalt szorozni vagy átrendezni, amíg nem igazoltuk az egyenlőséget!). Helyette két tiszta út közül válassz:
1. **Egyoldalas átalakítás (ajánlott):** indulj el a bonyolultabb oldalból (pl. a bal oldalból), és ekvivalens átalakítások láncával juss el pontosan a másik oldalig: $\\text{BO} = \\dots = \\text{JO}$.
2. **Külön-külön átalakítás:** mutasd meg, hogy $\\text{BO} = C(x)$ és $\\text{JO} = C(x)$ ugyanarra a közös kifejezésre egyszerűsödik.
Mindkét esetben a legelején rögzítsd a **kikötéseket** (mely szögekre nem nulla egyik nevező sem)!`,
  },
  {
    type: 'tip',
    title: 'Mindig írd fel a kikötést egyszerűsítés előtt!',
    body: `Ha például a $\\frac{\\cos 2x}{\\cos x + \\sin x}$ törtet egyszerűsíted a $\\frac{(\\cos x - \\sin x)(\\cos x + \\sin x)}{\\cos x + \\sin x} = \\cos x - \\sin x$ alakra, a két oldal csak akkor egyenlő, ha $\\cos x + \\sin x \\neq 0$, vagyis $x \\neq -\\frac{\\pi}{4} + k\\pi$ ($k \\in \\mathbb{Z}$). Az emelt érettségin a kikötés elhagyása rendszeresen 1 pont levonással jár!`,
  },

  // ── 7. Trigonometrikus egyenletek addíciós és kétszeres szög képletekkel ─
  { type: 'section', title: 'Trigonometrikus egyenletek addíciós és kétszeres szög képletekkel' },
  {
    type: 'rule',
    title: 'Három fő egyenlettípus megoldási stratégiája',
    body: `1. **Kevert szögek ($2x$ és $x$ együtt):** írd át a $2x$-es tagot $x$-re!
   - Ha $\\cos 2x$ és $\\sin x$ szerepel: $\\cos 2x = 1 - 2\\sin^2 x \\implies$ másodfokú egyenlet $\\sin x$-re (a $[-1; 1]$ korlátot ellenőrizd!).
   - Ha $\\sin 2x$ és $\\cos x$ (vagy $\\sin x$) szerepel: $\\sin 2x = 2\\sin x\\cos x$, majd **nullára rendezés és kiemelés** (SOHA ne ossz $\\cos x$-szel vagy $\\sin x$-szel, mert gyököt veszítesz!).
2. **Addíciós összecsomagolás:** pl. $\\sin 3x\\cos x - \\cos 3x\\sin x = \\frac{1}{2} \\iff \\sin(3x - x) = \\frac{1}{2} \\iff \\sin 2x = \\frac{1}{2}$.
3. **Tangenses kétszeres szög:** $\\operatorname{tg} 2x = \\frac{2\\operatorname{tg} x}{1 - \\operatorname{tg}^2 x}$ behelyettesítése előtt rögzítsd a kikötéseket ($\\cos x \\neq 0$ és $\\cos 2x \\neq 0$), a végén pedig szűrd ki az esetleges hamis gyököket!`,
  },
  {
    type: 'figure',
    figure: <EquationUnitCircleCheckFigure maxWidth={540} />,
    caption: 'A sin 2x = cos x egyenlet megoldásai az egységkörön: a piros pontok (cos x = 0) elvesznének, ha meggondolatlanul elosztanánk cos x-szel!',
  },
  {
    type: 'tip',
    title: 'Gyökök száma a [0; 2π) intervallumon',
    body: `Ha az egyenlet végén $\\sin(2x) = c$ vagy $\\cos(2x) = c$ alakra jutsz, először írd fel az **általános megoldást** ($+ 2k\\pi$), oszd el $2$-vel ($+ k\\pi$), és csak utána listázd ki a $[0; 2\\pi)$-be eső értékeket! A $2x$ miatt a periódus feleződik, így kétszer annyi gyök lesz egy teljes körön.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Hány megoldása van a $\\sin 2x = \\cos x$ egyenletnek a $[0; 2\\pi)$ intervallumon?`,
        options: ['$2$', '$3$', '$4$', '$6$'],
        correct: 2,
        feedback: `$\\cos x(2\\sin x - 1) = 0$ két ága a $[0; 2\\pi)$-n: $\\cos x = 0 \\implies \\frac{\\pi}{2}, \\frac{3\\pi}{2}$ (2 gyök) és $\\sin x = \\frac{1}{2} \\implies \\frac{\\pi}{6}, \\frac{5\\pi}{6}$ (2 gyök), összesen $4$ megoldás.`,
      },
      {
        question: `Mivel egyenlő a $\\frac{1 - \\cos 2x}{\\sin 2x}$ kifejezés ott, ahol értelmezett?`,
        options: ['$\\operatorname{tg} x$', '$\\operatorname{ctg} x$', '$2\\operatorname{tg} x$', '$\\sin x$'],
        correct: 0,
        feedback: `$\\frac{1 - \\cos 2x}{\\sin 2x} = \\frac{2\\sin^2 x}{2\\sin x\\cos x} = \\frac{\\sin x}{\\cos x} = \\operatorname{tg} x$ ($\\sin x \\neq 0, \\cos x \\neq 0$).`,
      },
      {
        question: `Mi a $\\sin 4x\\cos x + \\cos 4x\\sin x = 1$ egyenlet egyszerűsített alakja?`,
        options: ['$\\sin 3x = 1$', '$\\sin 5x = 1$', '$\\cos 5x = 1$', '$\\cos 3x = 1$'],
        correct: 1,
        feedback: `A szinusz addíciós képletét visszafelé olvasva $\\sin(4x + x) = \\sin 5x = 1$.`,
      },
    ],
  },

  // ── 8. Az a·sin x + b·cos x kifejezés segédszöges átalakítása ─
  { type: 'section', title: 'Az a·sin x + b·cos x kifejezés segédszöges átalakítása' },
  {
    type: 'definition',
    term: 'Segédszöges átalakítás',
    body: `Az $a\\sin x + b\\cos x$ ($a, b \\in \\mathbb{R}$, nem mindkettő $0$) típusú lineáris kombináció egyetlen szinusz- (vagy koszinusz-) függvénnyé történő összevonását **segédszöges átalakításnak** nevezzük. Az átalakítás az addíciós tétel visszafelé történő alkalmazásán alapul.`,
  },
  {
    type: 'rule',
    title: 'Az a·sin x + b·cos x = R·sin(x + φ) képlet',
    body: `Emeljük ki az $R = \\sqrt{a^2 + b^2} > 0$ tényezőt:
$$
a\\sin x + b\\cos x = R\\left(\\frac{a}{R}\\sin x + \\frac{b}{R}\\cos x\\right).
$$
Mivel $\\left(\\frac{a}{R}\\right)^2 + \\left(\\frac{b}{R}\\right)^2 = \\frac{a^2 + b^2}{a^2 + b^2} = 1$, létezik olyan egyértelmű $\\varphi \\in [0; 2\\pi)$ **segédszög**, amelyre:
$$
\\cos\\varphi = \\frac{a}{R} \\qquad \\text{és} \\qquad \\sin\\varphi = \\frac{b}{R}.
$$
Ezzel a szinusz addíciós képlete szerint:
$$
a\\sin x + b\\cos x = R\\bigl(\\sin x\\cos\\varphi + \\cos x\\sin\\varphi\\bigr) = R\\sin(x + \\varphi).
$$

**Következmények:**
- Az $f(x) = a\\sin x + b\\cos x$ függvény **maximuma** $+\\sqrt{a^2 + b^2}$, **minimuma** $-\\sqrt{a^2 + b^2}$!
- Az $a\\sin x + b\\cos x = c$ egyenletnek pontosan akkor van valós megoldása, ha $|c| \\le \\sqrt{a^2 + b^2}$.`,
  },
  {
    type: 'figure',
    figure: <AuxiliaryAngleTriangleFigure maxWidth={540} />,
    caption: 'Pozitív a és b esetén a segédszög egy a és b befogójú derékszögű háromszög hegyesszöge, átfogója R = √(a² + b²).',
  },
  {
    type: 'text',
    body: `Az $a\\sin x + b\\cos x$ kifejezés természetesen **koszinuszos** alakba is írható ($R\\cos(x - \\psi)$, ahol $\\cos\\psi = \\frac{b}{R}$ és $\\sin\\psi = \\frac{a}{R}$). A vizsgán bármelyik alak teljes értékű, de a szinuszos $R\\sin(x + \\varphi)$ alak előnye, hogy pozitív $a, b$ esetén az előjelek végig pozitívak maradnak, és az összeg képletét kevésbé könnyű eltéveszteni.`,
  },
  {
    type: 'tip',
    title: 'A két leggyakoribb érettségi kombináció fejből',
    body: `Ezt a két konkrét esetet érdemes azonnal felismerni:
- $\\sin x + \\cos x = \\sqrt{2}\\sin\\!\\left(x + \\frac{\\pi}{4}\\right)$, $\\quad \\sin x - \\cos x = \\sqrt{2}\\sin\\!\\left(x - \\frac{\\pi}{4}\\right)$.
- $\\sqrt{3}\\sin x + \\cos x = 2\\sin\\!\\left(x + \\frac{\\pi}{6}\\right)$, $\\quad \\sin x + \\sqrt{3}\\cos x = 2\\sin\\!\\left(x + \\frac{\\pi}{3}\\right)$.`,
  },

  // ── 9. Félszög-átírás és szélsőérték-feladatok ───────────────
  { type: 'section', title: 'Félszög-átírás és szélsőérték-feladatok' },
  {
    type: 'text',
    body: `A $\\cos 2\\alpha = 2\\cos^2\\alpha - 1 = 1 - 2\\sin^2\\alpha$ képletekből kifejezve a négyzeteket olyan **hatványcsökkentő (félszög-) képleteket** kapunk, amelyekkel másodfokú trigonometrikus kifejezéseket elsőfokúvá alakíthatunk — ez kulcsfontosságú egyenletekben és szélsőérték-feladatokban.`,
  },
  {
    type: 'rule',
    title: 'Hatványcsökkentő (félszög-) képletek',
    body: `Minden valós $\\alpha$ szögre fennáll:
$$
\\cos^2\\alpha = \\frac{1 + \\cos 2\\alpha}{2},
\\qquad
\\sin^2\\alpha = \\frac{1 - \\cos 2\\alpha}{2}.
$$

Általánosabban, ha $2\\alpha$ helyére $x$-et írunk:
$$
\\cos^2\\frac{x}{2} = \\frac{1 + \\cos x}{2},
\\qquad
\\sin^2\\frac{x}{2} = \\frac{1 - \\cos x}{2}.
$$`,
  },
  {
    type: 'rule',
    title: 'Szélsőérték-meghatározás hatványcsökkentéssel és segédszöggel',
    body: `Egy $A\\sin^2 x + B\\sin x\\cos x + C\\cos^2 x$ alakú homogén másodfokú kifejezés mindig átírható $2x$-ben elsőfokú segédszöges alakra:
1. Helyettesítsd be $\\sin^2 x = \\frac{1 - \\cos 2x}{2}$, $\\cos^2 x = \\frac{1 + \\cos 2x}{2}$ és $\\sin x\\cos x = \\frac{1}{2}\\sin 2x$-et.
2. Rendezd $k + a\\sin 2x + b\\cos 2x$ alakra.
3. A segédszöges képlet szerint a kifejezés értékkészlete pontosan $\\bigl[k - \\sqrt{a^2 + b^2};\\; k + \\sqrt{a^2 + b^2}\\bigr]$!`,
  },
  {
    type: 'tip',
    title: 'Mikor használd a félszög-képletet nevezetes szögeknél?',
    body: `Ha például $\\cos 22{,}5^\\circ$ vagy $\\sin\\frac{\\pi}{8}$ pontos értékét kérik, használd a $\\cos^2 22{,}5^\\circ = \\frac{1 + \\cos 45^\\circ}{2} = \\frac{2 + \\sqrt{2}}{4}$ képletet, majd a szög negyede alapján válaszd meg a gyök előjelét: $\\cos 22{,}5^\\circ = \\frac{\\sqrt{2 + \\sqrt{2}}}{2}$!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi az $f(x) = 3\\sin x + 4\\cos x$ ($x \\in \\mathbb{R}$) függvény értékkészlete?`,
        options: ['$[-7; 7]$', '$[-5; 5]$', '$[-4; 4]$', '$[-1; 7]$'],
        correct: 1,
        feedback: `$R = \\sqrt{3^2 + 4^2} = 5$, tehát $f(x) = 5\\sin(x + \\varphi)$, így az értékkészlet $[-5; 5]$.`,
      },
      {
        question: `Melyik kifejezés egyenlő a $\\sqrt{3}\\sin x - \\cos x$ különbséggel?`,
        options: [
          '$2\\sin\\left(x - \\frac{\\pi}{6}\\right)$',
          '$2\\sin\\left(x + \\frac{\\pi}{6}\\right)$',
          '$2\\sin\\left(x - \\frac{\\pi}{3}\\right)$',
          '$\\sqrt{2}\\sin\\left(x - \\frac{\\pi}{4}\\right)$',
        ],
        correct: 0,
        feedback: `$R = \\sqrt{(\\sqrt{3})^2 + (-1)^2} = 2$, $\\frac{\\sqrt{3}}{2}\\sin x - \\frac{1}{2}\\cos x = \\sin x\\cos\\frac{\\pi}{6} - \\cos x\\sin\\frac{\\pi}{6} = \\sin\\left(x - \\frac{\\pi}{6}\\right)$.`,
      },
      {
        question: `Mennyi a $\\cos^2 15^\\circ$ pontos értéke a hatványcsökkentő képlettel?`,
        options: [
          '$\\frac{2 - \\sqrt{3}}{4}$',
          '$\\frac{2 + \\sqrt{3}}{4}$',
          '$\\frac{1 + \\sqrt{3}}{2}$',
          '$\\frac{\\sqrt{3}}{2}$',
        ],
        correct: 1,
        feedback: `$\\cos^2 15^\\circ = \\frac{1 + \\cos 30^\\circ}{2} = \\frac{1 + \\frac{\\sqrt{3}}{2}}{2} = \\frac{2 + \\sqrt{3}}{4}$.`,
      },
      {
        question: `Mi az $f(x) = \\sin^2 x + \\sin x\\cos x$ függvény maximuma?`,
        options: ['$\\frac{1 + \\sqrt{2}}{2}$', '$\\frac{3}{2}$', '$1 + \\sqrt{2}$', '$\\frac{1 + \\sqrt{5}}{2}$'],
        correct: 0,
        feedback: `$f(x) = \\frac{1 - \\cos 2x}{2} + \\frac{1}{2}\\sin 2x = \\frac{1}{2} + \\frac{1}{2}(\\sin 2x - \\cos 2x) = \\frac{1}{2} + \\frac{\\sqrt{2}}{2}\\sin\\left(2x - \\frac{\\pi}{4}\\right)$, maximuma $\\frac{1 + \\sqrt{2}}{2}$.`,
      },
    ],
  },

  {
    type: 'text',
    body: `**Áttekintő táblázat a leggyakoribb addíciós és kétszeres szög összefüggésekről:**

| Kifejezés | Képlet | Mikor nyúlj hozzá? |
| --- | --- | --- |
| $\\sin(\\alpha \\pm \\beta)$ | $\\sin\\alpha\\cos\\beta \\pm \\cos\\alpha\\sin\\beta$ | Nevezetes szögek ($75^\\circ, 15^\\circ, 105^\\circ$), összecsomagolás |
| $\\cos(\\alpha \\pm \\beta)$ | $\\cos\\alpha\\cos\\beta \\mp \\sin\\alpha\\sin\\beta$ | Előjel fordul! Összegnél $-$, különbségnél $+$ |
| $\\operatorname{tg}(\\alpha \\pm \\beta)$ | $\\frac{\\operatorname{tg}\\alpha \\pm \\operatorname{tg}\\beta}{1 \\mp \\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$ | Tangens összeg/különbség, $\\operatorname{tg}(45^\\circ \\pm \\alpha)$ |
| $\\sin 2\\alpha$ | $2\\sin\\alpha\\cos\\alpha$ | $\\sin x\\cos x$ összevonása, közös szögre hozás |
| $\\cos 2\\alpha$ | $\\cos^2\\alpha - \\sin^2\\alpha = 2\\cos^2\\alpha - 1 = 1 - 2\\sin^2\\alpha$ | Másodfokú egyenlet $\\sin x$-re vagy $\\cos x$-re |
| $\\operatorname{tg} 2\\alpha$ | $\\frac{2\\operatorname{tg}\\alpha}{1 - \\operatorname{tg}^2\\alpha}$ | Tangenses egyenletek, kikötés: $\\lvert\\operatorname{tg}\\alpha\\rvert \\neq 1$ |
| $a\\sin x + b\\cos x$ | $\\sqrt{a^2 + b^2}\\sin(x + \\varphi)$ | Szélsőérték ($\\pm R$) és lineáris egyenlet |`,
  },

  // ── Összefoglaló + link ─────────────────────────────────────
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Összeg és különbség:** $\\sin(\\alpha \\pm \\beta) = \\sin\\alpha\\cos\\beta \\pm \\cos\\alpha\\sin\\beta$ (előjel marad); $\\cos(\\alpha \\pm \\beta) = \\cos\\alpha\\cos\\beta \\mp \\sin\\alpha\\sin\\beta$ (előjel fordul!).',
      '**Tangens addíciós képlete:** $\\operatorname{tg}(\\alpha \\pm \\beta) = \\frac{\\operatorname{tg}\\alpha \\pm \\operatorname{tg}\\beta}{1 \\mp \\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$, a nevező kikötésével ($\\alpha \\pm \\beta \\neq 90^\\circ + k\\cdot 180^\\circ$).',
      '**Kétszeres szög:** $\\sin 2\\alpha = 2\\sin\\alpha\\cos\\alpha$, $\\operatorname{tg} 2\\alpha = \\frac{2\\operatorname{tg}\\alpha}{1 - \\operatorname{tg}^2\\alpha}$, és $\\cos 2\\alpha = \\cos^2\\alpha - \\sin^2\\alpha = 2\\cos^2\\alpha - 1 = 1 - 2\\sin^2\\alpha$.',
      '**Egyenletek:** hozz közös szögre ($2x \\to x$), válaszd a környező függvényhez illő $\\cos 2x$ alakot, és kiemeléssel oldd meg (ne ossz $\\sin x$-szel vagy $\\cos x$-szel!).',
      '**Segédszög és hatványcsökkentés:** $a\\sin x + b\\cos x = \\sqrt{a^2 + b^2}\\sin(x + \\varphi)$ (értékkészlet $[-R; R]$), illetve $\\cos^2\\alpha = \\frac{1 + \\cos 2\\alpha}{2}$ és $\\sin^2\\alpha = \\frac{1 - \\cos 2\\alpha}{2}$.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Most nézd meg a **Kidolgozott feladatok** fülön a 10 lépésenként megoldott példát, az 5 leggyakoribb érettségi hibát és a 3 teljes pontozásos emelt szintű érettségi feladatot!`,
  },
];
