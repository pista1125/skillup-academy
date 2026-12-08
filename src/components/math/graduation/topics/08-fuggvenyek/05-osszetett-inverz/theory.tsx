import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ClassicInversePairsFigure,
  CompositionChainFigure,
  CompositionDomainFigure,
  DomainRangeSwapFigure,
  DomainRestrictionFigure,
  HorizontalLineTestFigure,
  NonCommutativeFigure,
  ReflectionAxisFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

/**
 * 8.5 Összetett és inverz függvény (CSAK EMELT SZINT) – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const osszetettInverzTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Az összetett és az inverz függvény a 2024-től érvényes vizsgaleírás szerint **kizárólag emelt szintű** tananyag, de ott kiemelten fontos: egyrészt önállóan megjelenik az I. és a II. részben is, másrészt az analízis (láncszabály) és a trigonometrikus vagy logaritmusos egyenletek hátterében is ott áll. A vizsgán leggyakrabban **függvénykompozíció képletét és értelmezési tartományát**, **invertálhatóság vizsgálatát** (értelmezési tartomány szűkítésével), **inverz függvény képletének, értelmezési tartományának és értékkészletének** meghatározását, valamint az $f(x) = f^{-1}(x)$ egyenlet megoldását és grafikus értelmezését kérik.`,
    typicalTasks: [
      'Adott $f(x) = \\sqrt{x - 2}$ és $g(x) = \\frac{1}{x - 1}$. Határozd meg az $(f \\circ g)(x)$ összetett függvény képletét és legbővebb értelmezési tartományát!',
      'Igazold, hogy az $f(x) = \\frac{2x + 3}{x - 1}$ ($x \\neq 1$) függvény invertálható, add meg az $f^{-1}$ függvény képletét, értelmezési tartományát és értékkészletét!',
      'Szűkítsd az $f(x) = x^2 - 4x + 5$ függvény értelmezési tartományát úgy, hogy inverze létezzen, majd add meg $f^{-1}$ képletét és rajzold fel mindkét grafikont egy koordinátarendszerben!',
      'Oldd meg a valós számok halmazán az $f(x) = f^{-1}(x)$ egyenletet adott szigorúan növekvő, illetve szigorúan csökkenő függvény esetén!',
    ],
  },
  {
    type: 'text',
    body: `Két függvényt nemcsak összeadni, kivonni, szorozni vagy osztani lehet, hanem **egymás után is fűzhetünk** — mintha az egyik gép kimenetét közvetlenül a másik gép bemenetére kötnénk. Ebből születik az **összetett függvény** (kompozíció). Ha pedig egy függvény hatását pontosan „vissza tudjuk csinálni”, eljutunk az **inverz függvény** fogalmához, amely az eredeti hozzárendelés tükörképe.`,
  },

  // ── 1. Függvények kompozíciója és sorrendje ──────────────────
  { type: 'section', title: 'Függvények kompozíciója és sorrendje' },
  {
    type: 'definition',
    term: 'Összetett függvény (kompozíció)',
    body: `Legyen $f$ és $g$ két valós függvény. Az $f$ és $g$ függvények **kompozíciójának** (összetett függvényének) nevezzük az $f \\circ g$ (ejtsd: „$f$ kör $g$” vagy „$f$ után $g$”) függvényt, amelynek hozzárendelési szabálya:

$$
(f \\circ g)(x) = f\\bigl(g(x)\\bigr).
$$

Itt $g$ a **belső függvény** (ezt alkalmazzuk először), $f$ pedig a **külső függvény** (ezt alkalmazzuk a köztes eredményre).`,
  },
  {
    type: 'figure',
    figure: <CompositionChainFigure maxWidth={540} />,
    caption: 'A függvénykompozíció géplánca: a bemenetre mindig először a jobb oldalon álló (belső) függvény hat, majd annak eredményére a külső függvény.',
  },
  {
    type: 'rule',
    title: 'A kiolvasás és behelyettesítés sorrendje',
    body: `Az $(f \\circ g)(x)$ kifejezést mindig **jobbról balra** (belülről kifelé) értékeljük ki:
1. Először kiszámítjuk $u = g(x)$-et.
2. Az $f$ képletében **minden** változó helyére zárójelben beírjuk a teljes $g(x)$ kifejezést.

Például ha $f(x) = x^2 - 3x$ és $g(x) = 2x + 1$, akkor:
$$
(f \\circ g)(x) = f(2x + 1) = (2x + 1)^2 - 3(2x + 1) = 4x^2 + 4x + 1 - 6x - 3 = 4x^2 - 2x - 2.
$$`,
  },
  {
    type: 'rule',
    title: 'A kompozíció nem kommutatív, de asszociatív',
    body: `Általában **nem cserélhető fel** a két függvény sorrendje:
$$
(f \\circ g)(x) \\neq (g \\circ f)(x).
$$
Ezzel szemben három függvény egymásutánja **asszociatív**, vagyis a zárójelezés mindegy:
$$
\\bigl((f \\circ g) \\circ h\\bigr)(x) = \\bigl(f \\circ (g \\circ h)\\bigr)(x) = f\\Bigl(g\\bigl(h(x)\\bigr)\\Bigr).
$$`,
  },
  {
    type: 'figure',
    figure: <NonCommutativeFigure maxWidth={540} />,
    caption: 'Ugyanazzal a két függvénnyel (f(x) = x² és g(x) = x + 2) teljesen eltérő parabola keletkezik a sorrendtől függően.',
  },
  {
    type: 'tip',
    title: 'Gyors ellenőrzés számpéldával',
    body: `Ha képletet írtál fel $(f \\circ g)(x)$-re, válassz egy egyszerű $x_0$ számot (pl. $x_0 = 1$ vagy $x_0 = 2$), és számítsd ki kétféleképpen: egyszer lépésenként ($g(x_0)$, majd abba $f$), másodszor közvetlenül a leegyszerűsített $(f \\circ g)(x)$ képletből. Ha a két szám eltér, valahol felcserélted a sorrendet vagy zárójelet hagytál el.`,
  },

  // ── 2. Összetett függvény értelmezési tartománya ──────────────
  { type: 'section', title: 'Összetett függvény értelmezési tartománya' },
  {
    type: 'text',
    body: `Egy összetett függvény megadásakor nem elég a végeredményként kapott képletet nézni: előfordulhat, hogy az algebrai egyszerűsítés (például $(\\sqrt{x})^2 = x$ vagy egy tört egyszerűsítése) eltüntet egy korábbi kikötést. A helyes értelmezési tartományt mindig a **lánc mindkét láncszeméből** kell meghatározni.`,
  },
  {
    type: 'rule',
    title: 'Az (f ∘ g) értelmezési tartományának két feltétele',
    body: `Egy $x$ valós szám pontosan akkor eleme az $f \\circ g$ függvény értelmezési tartományának, ha egyszerre teljesül:
1. **Belső kikötés:** $x \\in D_g$ (vagyis $g(x)$ egyáltalán kiszámítható), **ÉS**
2. **Külső kikötés:** $g(x) \\in D_f$ (vagyis a köztes eredmény elfogadható bemenete $f$-nek).

Tömören:
$$
D_{f \\circ g} = \\{ x \\in D_g \\mid g(x) \\in D_f \\}.
$$`,
  },
  {
    type: 'figure',
    figure: <CompositionDomainFigure maxWidth={540} />,
    caption: 'Az f(u) = 1/(u − 2) és g(x) = √(x + 1) kompozíciójának értelmezési tartománya a belső és a külső kikötés halmazmetszete.',
  },
  {
    type: 'tip',
    title: 'Soha ne az egyszerűsített képletből olvasd le a tartományt!',
    body: `Tipikus érettségi csapda: legyen $f(x) = x^2$ és $g(x) = \\sqrt{x - 3}$. Az $(f \\circ g)(x) = (\\sqrt{x - 3})^2 = x - 3$ képlet látszólag minden valós számra értelmezett, mégis $D_{f \\circ g} = [3; +\\infty)$, mert $x < 3$ esetén már a belső $g(x)$ sem létezik! A kikötéseket mindig **egyszerűsítés előtt** írd fel.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Legyen $f(x) = 3x - 1$ és $g(x) = x^2 + 2$. Mennyi $(f \\circ g)(2)$?`,
        options: ['$17$', '$27$', '$11$', '$15$'],
        correct: 0,
        feedback: `Jobbról balra: $g(2) = 2^2 + 2 = 6$, majd $f(6) = 3 \\cdot 6 - 1 = 17$. (A $27$ a fordított $(g \\circ f)(2) = g(5) = 27$ lenne.)`,
      },
      {
        question: `Legyen $f(x) = \\sqrt{x}$ és $g(x) = x - 5$. Mi az $(f \\circ g)(x)$ értelmezési tartománya?`,
        options: ['$[0; +\\infty)$', '$[5; +\\infty)$', '$(5; +\\infty)$', '$\\mathbb{R}$'],
        correct: 1,
        feedback: `Belső kikötés: $D_g = \\mathbb{R}$. Külső kikötés: $g(x) \\in D_f \\iff x - 5 \\ge 0 \\iff x \\ge 5$.`,
      },
      {
        question: `Legyen $f(x) = x^2$ és $g(x) = \\sqrt{x}$. Melyik állítás igaz az $f \\circ g$ függvényre?`,
        options: [
          '$(f \\circ g)(x) = x$, és $D_{f \\circ g} = \\mathbb{R}$',
          '$(f \\circ g)(x) = x$, és $D_{f \\circ g} = [0; +\\infty)$',
          '$(f \\circ g)(x) = |x|$, és $D_{f \\circ g} = \\mathbb{R}$',
          '$(f \\circ g)(x) = \\sqrt{x^2}$, és $D_{f \\circ g} = (0; +\\infty)$',
        ],
        correct: 1,
        feedback: `A belső függvény $g(x) = \\sqrt{x}$ miatt $x \\ge 0$ kötelező; ezen a tartományon $(\\sqrt{x})^2 = x$. (Az $|x|$ a fordított $(g \\circ f)(x) = \\sqrt{x^2}$ lenne.)`,
      },
    ],
  },

  // ── 3. Kölcsönösen egyértelműség és vízszintes egyenes próba ─
  { type: 'section', title: 'Kölcsönösen egyértelműség és vízszintes egyenes próba' },
  {
    type: 'text',
    body: `Mikor tudjuk megfordítani egy függvény nyilait úgy, hogy az eredmény **ismét függvény** legyen? Gondoljunk a négyzetelemelésre: $g(-2) = 4$ és $g(2) = 4$. Ha a $4$-ből indulva vissza akarnánk lépni, két különböző számhoz ($-2$-höz és $2$-höz) is eljutnánk — márpedig egy függvény egy bemenethez csak **egy** kimenetet rendelhet! Ezért a megfordíthatóság alapfeltétele a kölcsönösen egyértelműség.`,
  },
  {
    type: 'definition',
    term: 'Kölcsönösen egyértelmű (injektív) függvény',
    body: `Egy $f\\colon D_f \\to \\mathbb{R}$ függvényt **kölcsönösen egyértelműnek** (vagy **injektívnek**) nevezünk, ha különböző bemenetekhez mindig különböző függvényértékeket rendel hozzá:

$$
x_1 \\neq x_2 \\implies f(x_1) \\neq f(x_2) \\qquad (\\forall x_1, x_2 \\in D_f).
$$

Ekvivalens megfogalmazás (ezzel szokás bizonyítani):
$$
f(x_1) = f(x_2) \\implies x_1 = x_2.
$$`,
  },
  {
    type: 'rule',
    title: 'Vízszintes egyenes próba',
    body: `Egy függvény pontosan akkor **kölcsönösen egyértelmű** (és így pontosan akkor létezik inverze), ha a grafikonját **minden** $y = c$ ($c \\in \\mathbb{R}$) vízszintes egyenes **legfeljebb egy** pontban metszi.

Ha létezik akár egyetlen olyan vízszintes egyenes, amely 2 vagy több pontban metszi a grafikont, akkor a függvény az adott értelmezési tartományon **nem invertálható**.`,
  },
  {
    type: 'figure',
    figure: <HorizontalLineTestFigure maxWidth={540} />,
    caption: 'Vízszintes egyenes próba: az f(x) = x³ függvény minden értéket legfeljebb egyszer vesz fel (invertálható), míg g(x) = x² a 2-es értéket kétszer is felveszi.',
  },
  {
    type: 'tip',
    title: 'Ne keverd össze a két egyenes próbát!',
    body: `A **függőleges egyenes próba** azt dönti el, hogy egy görbe egyáltalán **függvény-e** (minden $x$-hez legfeljebb egy $y$). A **vízszintes egyenes próba** azt dönti el, hogy egy függvény **invertálható-e** (minden $y$-hoz legfeljebb egy $x$).`,
  },

  // ── 4. Az inverz függvény fogalma és tartományainak cseréje ───
  { type: 'section', title: 'Az inverz függvény fogalma és tartományainak cseréje' },
  {
    type: 'definition',
    term: 'Inverz függvény',
    body: `Legyen $f\\colon D_f \\to R_f$ kölcsönösen egyértelmű függvény. Az $f$ függvény **inverzének** nevezzük azt az $f^{-1}\\colon R_f \\to D_f$ függvényt, amely minden $y \\in R_f$ elemhez azt az egyetlen $x \\in D_f$ elemet rendeli hozzá, amelyre $f(x) = y$:

$$
f^{-1}(y) = x \\iff f(x) = y.
$$`,
  },
  {
    type: 'figure',
    figure: <DomainRangeSwapFigure maxWidth={540} />,
    caption: 'Az inverz függvény megfordítja a hozzárendelés irányát, ezért az értelmezési tartomány és az értékkészlet szerepet cserél.',
  },
  {
    type: 'rule',
    title: 'Tartománycsere és az inverz alapazonosságai',
    body: `Ha $f$ invertálható, akkor $f^{-1}$ is invertálható, és teljesülnek a következők:
- **Értelmezési tartomány és értékkészlet cseréje:**
  $$
  D_{f^{-1}} = R_f, \\qquad R_{f^{-1}} = D_f.
  $$
- **Kétoldali visszaállítás (identitás):**
  $$
  f^{-1}\\bigl(f(x)\\bigr) = x \\quad (\\forall x \\in D_f), \\qquad f\\bigl(f^{-1}(y)\\bigr) = y \\quad (\\forall y \\in R_f).
  $$
- **Kétszeri invertálás:** $(f^{-1})^{-1} = f$.`,
  },
  {
    type: 'tip',
    title: 'Az f⁻¹(x) jelölés NEM a reciprok!',
    body: `A függvényeknél a felső $-1$-es index **inverz függvényt** jelent, **soha nem** reciprokot! A reciprokot $\\frac{1}{f(x)}$ vagy $[f(x)]^{-1}$ alakban írjuk. Például ha $f(x) = 2x + 4$, akkor $f^{-1}(x) = \\frac{x - 4}{2}$, míg a reciprok $\\frac{1}{2x + 4}$ — teljesen más függvény!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Tudjuk, hogy az $f$ invertálható függvényre $f(3) = -5$. Mennyi $f^{-1}(-5)$?`,
        options: ['$-\\frac{1}{5}$', '$3$', '$-3$', '$\\frac{1}{3}$'],
        correct: 1,
        feedback: `Az inverz definíciója szerint $f(3) = -5 \\iff f^{-1}(-5) = 3$.`,
      },
      {
        question: `Az $f$ invertálható függvény értelmezési tartománya $D_f = [2; +\\infty)$, értékkészlete $R_f = (-\\infty; 7]$. Mi az $f^{-1}$ értelmezési tartománya?`,
        options: ['$[2; +\\infty)$', '$(-\\infty; 7]$', '$[7; +\\infty)$', '$(-\\infty; 2]$'],
        correct: 1,
        feedback: `A tartománycsere szabálya miatt $D_{f^{-1}} = R_f = (-\\infty; 7]$.`,
      },
      {
        question: `Az alábbi függvények közül melyik kölcsönösen egyértelmű a teljes $\\mathbb{R}$-en?`,
        options: ['$f(x) = |x - 2|$', '$g(x) = x^2 + 1$', '$h(x) = 2 - 5x$', '$k(x) = \\cos x$'],
        correct: 2,
        feedback: `A $h(x) = 2 - 5x$ szigorúan csökkenő lineáris függvény, ezért minden vízszintes egyenes pontosan egy pontban metszi. A másik három nem injektív $\\mathbb{R}$-en.`,
      },
    ],
  },

  // ── 5. Az inverz függvény képletének meghatározása ───────────
  { type: 'section', title: 'Az inverz függvény képletének meghatározása' },
  {
    type: 'rule',
    title: 'A 4 lépéses algoritmus az inverz képletére',
    body: `Adott $y = f(x)$ invertálható függvény inverzét az alábbi négy lépéssel határozzuk meg:
1. **Ellenőrzés és tartományok:** győződj meg róla, hogy $f$ kölcsönösen egyértelmű $D_f$-en, és határozd meg $R_f$-et (mert ez lesz $D_{f^{-1}}$!).
2. **Kifejezés:** az $y = f(x)$ egyenletből fejezd ki $x$-et $y$-nal ($x = \\dots$).
3. **Változócsere:** cseréld fel az $x$ és $y$ betűket, hogy a szokásos $y = f^{-1}(x)$ alakot kapd.
4. **Tartomány megadása és próba:** írd ki $D_{f^{-1}} = R_f$-et, és ellenőrizz $f\\bigl(f^{-1}(x)\\bigr) = x$ behelyettesítéssel!`,
  },
  {
    type: 'text',
    body: `Nézzük meg a módszert a **törtlineáris függvény** (érettségi kedvenc!) esetében. Legyen $f(x) = \\frac{2x + 1}{x - 3}$ ($D_f = \\mathbb{R} \\setminus \\{3\\}$).
1. Fejezzük ki $x$-et az $y = \\frac{2x + 1}{x - 3}$ egyenletből:
$$
y(x - 3) = 2x + 1 \\iff xy - 3y = 2x + 1 \\iff x(y - 2) = 3y + 1 \\iff x = \\frac{3y + 1}{y - 2}.
$$
2. Innen azonnal látszik az értékkészlet is: $y \\neq 2$, tehát $R_f = \\mathbb{R} \\setminus \\{2\\}$.
3. Változócsere után: $f^{-1}(x) = \\frac{3x + 1}{x - 2}$, ahol $D_{f^{-1}} = \\mathbb{R} \\setminus \\{2\\}$ és $R_{f^{-1}} = \\mathbb{R} \\setminus \\{3\\}$.`,
  },
  {
    type: 'rule',
    title: 'Törtlineáris függvény inverzének gyors képlete',
    body: `Az $f(x) = \\frac{ax + b}{cx + d}$ ($ad - bc \\neq 0$, $c \\neq 0$) függvény értelmezési tartománya $\\mathbb{R} \\setminus \\{-\\frac{d}{c}\\}$, értékkészlete $\\mathbb{R} \\setminus \\{\\frac{a}{c}\\}$, inverze pedig:
$$
f^{-1}(x) = \\frac{-dx + b}{cx - a} \\qquad \\left(D_{f^{-1}} = \\mathbb{R} \\setminus \\left\\{\\frac{a}{c}\\right\\}\\right).
$$
(A főátlóban lévő $a$ és $d$ helyet cserél és előjelet vált — de az érettségin mindig érdemes levezetni a 2 soros rendezéssel, nem csak bemagolni!)`,
  },

  // ── 6. Az inverz függvény grafikonja és a fixpontok ─────────
  { type: 'section', title: 'Az inverz függvény grafikonja és a fixpontok' },
  {
    type: 'rule',
    title: 'Tükrözés az y = x egyenesre',
    body: `Az $f$ és az $f^{-1}$ függvények grafikonja **tengelyesen szimmetrikus az $y = x$ egyenesre** (az első és harmadik síknegyed szögfelezőjére).

Indoklás: egy $P(a; b)$ pont pontosan akkor van rajta $f$ grafikonján ($f(a) = b$), ha a $P'(b; a)$ pont rajta van $f^{-1}$ grafikonján ($f^{-1}(b) = a$). A $P(a; b)$ és $P'(b; a)$ pontokat összekötő szakasz felezőpontja $\\left(\\frac{a+b}{2}; \\frac{a+b}{2}\\right)$ az $y = x$ egyenesen fekszik, irányvektora $(b - a; a - b)$ pedig merőleges az $y = x$ egyenes $(1; 1)$ irányvektorára.`,
  },
  {
    type: 'figure',
    figure: <ReflectionAxisFigure maxWidth={500} />,
    caption: 'A koordináták felcserélése geometriailag pontosan az y = x egyenesre való merőleges tengelyes tükrözést jelenti.',
  },
  {
    type: 'rule',
    title: 'Az f(x) = f⁻¹(x) egyenlet és a fixpontok csapdája',
    body: `Az $f$ és $f^{-1}$ grafikonjának metszéspontjai az $f(x) = f^{-1}(x)$ egyenlet megoldásai:
- Ha $f(x) = x$ (vagyis $(x; x)$ az $y = x$ egyenesen van, ún. **fixpont**), akkor biztosan $f^{-1}(x) = x$ is teljesül, tehát minden fixpont megoldása az $f(x) = f^{-1}(x)$ egyenletnek.
- **Szigorúan növekvő** függvény esetén **minden** metszéspont az $y = x$ egyenesen van:
  $$
  f \\text{ szigorúan növekvő} \\implies \\Bigl(f(x) = f^{-1}(x) \\iff f(x) = x\\Bigr).
  $$
- **Szigorúan csökkenő** függvény esetén azonban az $y = x$ egyenesen **kívül is** lehetnek (párosával, egymás tükörképeként elhelyezkedő) metszéspontok! Például $f(x) = 4 - x$ esetén $f^{-1}(x) = 4 - x = f(x)$, így **minden** valós $x$ megoldás, nem csak az $x = 2$ fixpont.`,
  },
  {
    type: 'tip',
    title: 'Miért igaz a növekvő függvényeknél, hogy csak y = x-en metszenek?',
    body: `Indirekt bizonyítás (szóbelin is szép!): ha $f(x) > x$, akkor a szigorú növekedés miatt $f(f(x)) > f(x) > x$, márpedig ha $f(x) = f^{-1}(x)$ lenne, akkor $f(f(x)) = f(f^{-1}(x)) = x$ adódna — ellentmondás! Hasonlóan $f(x) < x$ is lehetetlen. Tehát szigorúan növekvő függvénynél kizárólag $f(x) = x$ marad.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi az $f(x) = \\frac{2x + 1}{x - 3}$ ($x \\neq 3$) függvény inverzének képlete?`,
        options: [
          '$f^{-1}(x) = \\frac{3x + 1}{x - 2}$ ($x \\neq 2$)',
          '$f^{-1}(x) = \\frac{x - 3}{2x + 1}$ ($x \\neq -\\frac{1}{2}$)',
          '$f^{-1}(x) = \\frac{2x - 3}{x + 1}$ ($x \\neq -1$)',
          '$f^{-1}(x) = \\frac{3x - 1}{x + 2}$ ($x \\neq -2$)',
        ],
        correct: 0,
        feedback: `Az $y(x - 3) = 2x + 1$ rendezéséből $x(y - 2) = 3y + 1 \\iff x = \\frac{3y + 1}{y - 2}$, tehát $f^{-1}(x) = \\frac{3x + 1}{x - 2}$ ($x \\neq 2$).`,
      },
      {
        question: `Az $f(x) = 3x - 4$ szigorúan növekvő függvény grafikonja és inverzének grafikonja melyik pontban metszi egymást?`,
        options: ['$(2; 2)$', '$(4; 4)$', '$(1; -1)$', '$(-2; -2)$'],
        correct: 0,
        feedback: `Szigorúan növekvő függvénynél minden metszéspont az $y = x$ egyenesen van: $3x - 4 = x \\iff 2x = 4 \\iff x = 2$, tehát a $(2; 2)$ pontban.`,
      },
      {
        question: `Az $f(x) = 6 - x$ ($x \\in \\mathbb{R}$) függvény esetén hány megoldása van az $f(x) = f^{-1}(x)$ egyenletnek?`,
        options: ['Csak egy: $x = 3$', 'Kettő: $x = 0$ és $x = 6$', 'Egy sem', 'Végtelen sok: minden $x \\in \\mathbb{R}$'],
        correct: 3,
        feedback: `Mivel $f^{-1}(x) = 6 - x = f(x)$, a két grafikon teljes egészében egybeesik, ezért minden valós $x$ megoldás!`,
      },
    ],
  },

  // ── 7. Szigorú monotonitás és értelmezési tartomány szűkítése ─
  { type: 'section', title: 'Szigorú monotonitás és értelmezési tartomány szűkítése' },
  {
    type: 'rule',
    title: 'Szigorúan monoton függvény mindig invertálható',
    body: `Ha egy $f$ függvény a $D_f$ halmazon **szigorúan növekvő** vagy **szigorúan csökkenő**, akkor $f$ biztosan **kölcsönösen egyértelmű**, tehát létezik inverze. Sőt, az inverz monotonitása **megegyezik** az eredeti függvényével:
- szigorúan növekvő függvény inverze **szigorúan növekvő**,
- szigorúan csökkenő függvény inverze **szigorúan csökkenő**.

*(Megjegyzés: a megfordítás nem igaz! Létezik nem monoton invertálható függvény, pl. szakadásos vagy külön ágakból álló, de folytonos függvény egy intervallumon pontosan akkor invertálható, ha szigorúan monoton.)*`,
  },
  {
    type: 'text',
    body: `Sok alapfüggvény a teljes természetes értelmezési tartományán nem kölcsönösen egyértelmű (például $x^2$, $|x|$, $\\sin x$, $\\cos x$). Ilyenkor az értelmezési tartományt egy olyan **részintervallumra szűkítjük**, amelyen a függvény már szigorúan monoton — és azon a szűkített tartományon képezzük az inverzet.`,
  },
  {
    type: 'figure',
    figure: <DomainRestrictionFigure maxWidth={520} />,
    caption: 'A parabola két monoton ágból áll: az x ≥ 0 ág inverze √x, míg az x ≤ 0 ág inverze −√x lenne.',
  },
  {
    type: 'rule',
    title: 'Hogyan válasszunk előjelet másodfokú függvény inverzénél?',
    body: `Ha $f(x) = a(x - u)^2 + v$ ($a > 0$) csúcspontja $(u; v)$, akkor a két maximális monoton ág:
- **Jobb ág** ($D_f = [u; +\\infty)$): itt $x - u \\ge 0$, ezért a gyökvonásnál a **pozitív** gyököt választjuk:
  $$
  f^{-1}(x) = u + \\sqrt{\\frac{x - v}{a}}, \\qquad D_{f^{-1}} = [v; +\\infty).
  $$
- **Bal ág** ($D_f = (-\\infty; u]$): itt $x - u \\le 0$, ezért a **negatív** gyököt választjuk:
  $$
  f^{-1}(x) = u - \\sqrt{\\frac{x - v}{a}}, \\qquad D_{f^{-1}} = [v; +\\infty).
  $$`,
  },
  {
    type: 'tip',
    title: 'Soha ne írj ± jelet egy függvény képletébe!',
    body: `Gyökvonás után az $x = u \\pm \\sqrt{\\dots}$ még két értéket ad. Mindig ellenőrizd a szűkített $D_f$-et: mivel $R_{f^{-1}} = D_f$, az $f^{-1}(x)$ értékének $D_f$-be kell esnie! Ez egyértelműen eldönti, hogy a $+$ vagy a $-$ előjel kell.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Mi az $f(x) = (x - 3)^2 + 1$ függvény inverze a $D_f = (-\\infty; 3]$ szűkített tartományon?`,
        options: [
          '$f^{-1}(x) = 3 + \\sqrt{x - 1}$ ($x \\ge 1$)',
          '$f^{-1}(x) = 3 - \\sqrt{x - 1}$ ($x \\ge 1$)',
          '$f^{-1}(x) = -3 + \\sqrt{x - 1}$ ($x \\ge 1$)',
          '$f^{-1}(x) = 3 \\pm \\sqrt{x - 1}$ ($x \\ge 1$)',
        ],
        correct: 1,
        feedback: `Mivel $D_f = (-\\infty; 3]$, az inverz értékkészlete $R_{f^{-1}} = (-\\infty; 3]$, tehát $f^{-1}(x) \\le 3$ kell, így a negatív gyök a helyes: $3 - \\sqrt{x - 1}$.`,
      },
      {
        question: `Melyik legnagyobb intervallumon (a $0$-t tartalmazva) szokás szűkíteni az $f(x) = \\sin x$ függvényt az $\\arcsin x$ inverz definiálásához?`,
        options: ['$[0; \\pi]$', '$[-\\frac{\\pi}{2}; \\frac{\\pi}{2}]$', '$[-\\pi; \\pi]$', '$[0; 2\\pi]$'],
        correct: 1,
        feedback: `A $[-\\frac{\\pi}{2}; \\frac{\\pi}{2}]$ intervallumon $\\sin x$ szigorúan növekvő, és felveszi a teljes $[-1; 1]$ értékkészletet.`,
      },
      {
        question: `Egy szigorúan csökkenő, invertálható függvény grafikonja átmegy a $(-1; 4)$ ponton. Melyik pont van rajta biztosan az $f^{-1}$ grafikonján, és milyen a monotonitása?`,
        options: [
          '$(4; -1)$, és $f^{-1}$ szigorúan növekvő',
          '$(4; -1)$, és $f^{-1}$ szigorúan csökkenő',
          '$(-4; 1)$, és $f^{-1}$ szigorúan csökkenő',
          '$(1; -4)$, és $f^{-1}$ szigorúan növekvő',
        ],
        correct: 1,
        feedback: `Tükrözés az $y = x$-re felcseréli a koordinátákat: $(4; -1)$. Szigorúan csökkenő függvény inverze is szigorúan csökkenő.`,
      },
    ],
  },

  // ── 8. Nevezetes inverz párok és ellenőrzés ──────────────────
  { type: 'section', title: 'Nevezetes inverz párok és ellenőrzés' },
  {
    type: 'figure',
    figure: <ClassicInversePairsFigure maxWidth={560} />,
    caption: 'A három leggyakoribb emelt szintű inverz család: exponenciális–logaritmus, lineáris pár és törtlineáris függvény.',
  },
  {
    type: 'rule',
    title: 'Fontos inverz függvénypárok összefoglalása',
    body: `- **Lineáris:** $f(x) = mx + b$ ($m \\neq 0$, $D = \\mathbb{R}$) $\\longleftrightarrow$ $f^{-1}(x) = \\frac{x - b}{m}$ ($D = \\mathbb{R}$). A meredekségek egymás reciprokai ($m$ és $\\frac{1}{m}$).
- **Négyzet és gyök:** $f(x) = x^2$ ($x \\ge 0$) $\\longleftrightarrow$ $f^{-1}(x) = \\sqrt{x}$ ($x \\ge 0$).
- **Köb és köbgyök:** $f(x) = x^3$ ($\\mathbb{R}$) $\\longleftrightarrow$ $f^{-1}(x) = \\sqrt[3]{x}$ ($\\mathbb{R}$).
- **Exponenciális és logaritmus:** $f(x) = a^x$ ($D = \\mathbb{R}$, $R = (0; +\\infty)$) $\\longleftrightarrow$ $f^{-1}(x) = \\log_a x$ ($D = (0; +\\infty)$, $R = \\mathbb{R}$), ahol $a > 0$, $a \\neq 1$.
- **Önmaga inverze (involúció):** pl. $f(x) = -x + c$, $f(x) = \\frac{k}{x}$ ($k \\neq 0$), vagy $f(x) = \\frac{x + 1}{x - 1}$ ($x \\neq 1$). Grafikonjuk önmagában szimmetrikus az $y = x$ egyenesre!`,
  },
  {
    type: 'tip',
    title: 'A 100%-os ellenőrzés: f(f⁻¹(x)) = x',
    body: `Az érettségin az inverz kiszámítása után **mindig** végezd el a visszahelyettesítést (legalább egy konkrét számmal, vagy még jobb: általánosan $x$-szel): $f(f^{-1}(x)) = x$. Ha pontosan $x$-et kapsz vissza, a képleted hibátlan!`,
  },

  // ── 9. Összetett és inverz függvények kapcsolata ─────────────
  { type: 'section', title: 'Összetett és inverz függvények kapcsolata' },
  {
    type: 'text',
    body: `Hogyan csináljuk vissza két egymás utáni műveletet? Gondolj a reggeli öltözködésre: először felhúzod a zoknit ($g$), utána a cipőt ($f$). Ha le akarod venni őket, **fordított sorrendben** kell visszacsinálnod: először a cipőt veszed le ($f^{-1}$), és csak utána a zoknit ($g^{-1}$)!`,
  },
  {
    type: 'rule',
    title: 'Kompozíció inverze (zokni–cipő szabály)',
    body: `Ha $f$ és $g$ invertálható függvények és az $f \\circ g$ kompozíció értelmezett, akkor $f \\circ g$ is invertálható, és inverze **fordított sorrendben** a két inverz kompozíciója:

$$
(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}.
$$

Ellenőrzés kompozícióval:
$$
(f \\circ g) \\circ (g^{-1} \\circ f^{-1}) = f \\circ (g \\circ g^{-1}) \\circ f^{-1} = f \\circ \\mathrm{id} \\circ f^{-1} = f \\circ f^{-1} = \\mathrm{id}.
$$`,
  },
  {
    type: 'tip',
    title: 'Hogyan segít ez összetett függvények invertálásában?',
    body: `Ha például $h(x) = 3 \\cdot 2^{x - 1} + 5$ inverzét keresed, a műveletek sorrendje: $x \\xrightarrow{-1} \\xrightarrow{2^{(\\cdot)}} \\xrightarrow{\\cdot 3} \\xrightarrow{+5} y$. Visszafelé pontosan fordított sorrendben bontod le: $x \\xrightarrow{-5} \\xrightarrow{: 3} \\xrightarrow{\\log_2} \\xrightarrow{+1} h^{-1}(x) = \\log_2\\left(\\frac{x - 5}{3}\\right) + 1$ ($x > 5$).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Ha $f$ és $g$ invertálható függvények, melyik egyenlőség teljesül általában az $(f \\circ g)^{-1}$ inverzre?`,
        options: [
          '$(f \\circ g)^{-1} = f^{-1} \\circ g^{-1}$',
          '$(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$',
          '$(f \\circ g)^{-1} = \\frac{1}{f \\circ g}$',
          '$(f \\circ g)^{-1} = g \\circ f$',
        ],
        correct: 1,
        feedback: `A zokni–cipő szabály szerint a műveleteket fordított sorrendben kell visszacsinálni: $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$.`,
      },
      {
        question: `Mi az $f(x) = 2^{x - 3} + 1$ függvény inverzének értelmezési tartománya?`,
        options: ['$x > 3$', '$x > 1$', '$x \\ge 1$', '$\\mathbb{R}$'],
        correct: 1,
        feedback: `Mivel $2^{x - 3} > 0$, az $f$ értékkészlete $R_f = (1; +\\infty)$, tehát $D_{f^{-1}} = R_f = (1; +\\infty)$, azaz $x > 1$.`,
      },
      {
        question: `Adott $f(x) = 2x + 1$ és $g(x) = x - 4$. Mennyi $(f \\circ g)^{-1}(5)$?`,
        options: ['$6$', '$2$', '$-2$', '$4$'],
        correct: 0,
        feedback: `$(f \\circ g)^{-1}(5) = g^{-1}(f^{-1}(5))$. Mivel $f(2) = 5$, ezért $f^{-1}(5) = 2$. Mivel $g(6) = 2$, ezért $g^{-1}(2) = 6$. Ellenőrzés: $(f \\circ g)(6) = f(2) = 5$.`,
      },
    ],
  },

  // ── Összefoglaló + link ─────────────────────────────────────
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Kompozíció:** $(f \\circ g)(x) = f(g(x))$ (jobbról balra!). Általában nem kommutatív, de asszociatív.',
      '**Kompozíció tartománya:** $D_{f \\circ g} = \\{x \\in D_g \\mid g(x) \\in D_f\\}$ — mindig az egyszerűsítés előtt írd fel a kikötéseket!',
      '**Invertálhatóság:** pontosan a kölcsönösen egyértelmű (injektív) függvények invertálhatók $\\iff$ vízszintes egyenes próba (minden $y = c$ legfeljebb 1 pontban metsz).',
      '**Tartománycsere:** $D_{f^{-1}} = R_f$ és $R_{f^{-1}} = D_f$; alapazonosságok: $f^{-1}(f(x)) = x$ és $f(f^{-1}(y)) = y$.',
      '**Grafikon:** $f$ és $f^{-1}$ tükörképei egymásnak az $y = x$ egyenesre; szigorúan növekvőnél $f(x) = f^{-1}(x) \\iff f(x) = x$, csökkenőnél viszont az $y = x$-en kívül is lehetnek metszéspontok!',
      '**Szűkítés és lánc inverze:** szigorúan monoton részintervallumon minden folytonos függvény invertálható (előjel a szűkített $D_f$-ből adódik); $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Most nézd meg a **Kidolgozott feladatok** fülön a 10 lépésenként megoldott példát, az 5 leggyakoribb érettségi hibát és a 3 teljes pontozásos emelt szintű érettségi feladatot!`,
  },
];
