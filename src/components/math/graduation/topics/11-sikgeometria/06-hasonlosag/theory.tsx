import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AltitudeTheoremFigure,
  CentralSimilarityFigure,
  LegTheoremFigure,
  ParallelSecantsFigure,
  PerimeterAreaRatioFigure,
  RightTriangleDecompositionFigure,
  SegmentDivisionFigure,
  SimilarTrianglesCasesFigure,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 11.6 Hasonlóság, magasság- és befogótétel – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const hasonlosagTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A **hasonlóság** a középszintű geometria egyik leghasznosabb eszköze: segítségével ismeretlen távolságokat, magasságokat és területeket számíthatunk ki aránypárokkal. Az I. részben rendszeresen előfordul a **hasonló alakzatok kerületének ($\\lambda$) és területének ($\\lambda^2$) aránya**, a **párhuzamos szelők tétele** (A- és X-alakban), valamint a **magasságtétel** és a **befogótétel** közvetlen alkalmazása. A II. részben trapézokban, háromszögekben és szöveges (pl. árnyék-, térkép-, makett-) feladatokban találkozol velük.`,
    typicalTasks: [
      'Két hasonló háromszög oldalainak aránya $2 : 5$. Ha a kisebbik területe $12\\text{ cm}^2$, mekkora a nagyobbik területe?',
      'Egy $1 : 25\\,000$ méretarányú térképen egy tó területe $4\\text{ cm}^2$. Hány négyzetkilométer a tó valóságos területe?',
      'Az $ABC$ háromszögben a $BC$ oldallal párhuzamos $DE$ szakasz az $AB$ oldalt $AD = 6\\text{ cm}$, $DB = 4\\text{ cm}$ részekre osztja. Mekkora $DE$, ha $BC = 15\\text{ cm}$?',
      'Egy derékszögű háromszög átfogójához tartozó magassága az átfogót $4\\text{ cm}$-es és $9\\text{ cm}$-es szeletekre osztja. Számítsd ki a magasságot és a befogókat!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű számítási rutin mellett elvárás a **hasonlósági transzformáció pontos definíciója és alaptétele**, a **szakasz adott $m : n$ arányú felosztásának** szerkesztése és igazolása, a **párhuzamos szelők tételének** alkalmazása összetett (trapézos, háromszögbe írt síkidomos) feladatokban, a **térfogatarány ($\\lambda^3$)** használata, valamint a **magasság-, befogó- és Pitagorasz-tétel bizonyítása** hasonló háromszögekkel (amely a szóbeli érettségin is gyakori tétel!).`,
    typicalTasks: [
      'Bizonyítsd be hasonló háromszögek segítségével a magasságtételt, a befogótételt és belőlük a Pitagorasz-tételt!',
      'Szerkeszd meg egy adott $AB$ szakasz azon $T$ belső osztópontját, amelyre $AT : TB = 3 : 5$, és indokold a szerkesztés helyességét!',
      'Egy háromszög alapja $12\\text{ cm}$, magassága $8\\text{ cm}$. Mekkora az oldala annak a háromszögbe írt négyzetnek, amelynek egyik oldala az alapon fekszik?',
      'Egy kúp alaplapjával párhuzamos sík a kúp magasságát a csúcstól kezdve $2 : 1$ arányban osztja. Milyen arányban osztja a sík a kúp térfogatát?',
    ],
  },
  {
    type: 'text',
    body: `Két alakzat akkor **egybevágó**, ha alakjuk és méretük is megegyezik. A mindennapi életben és a geometriában azonban még gyakoribb, hogy két alakzatnak **ugyanolyan az alakja**, csak az egyik a másik nagyítása vagy kicsinyítése — gondolj egy térképre, egy épület makettjére vagy egy fénykép nagyítására. Ezt a kapcsolatot írja le a **hasonlóság**, amelyből közvetlenül következik a párhuzamos szelők tétele, valamint a derékszögű háromszögek két klasszikus összefüggése: a **magasság-** és a **befogótétel**.`,
  },

  // ── 1. Középpontos hasonlóság ────────────────────────────────
  { type: 'section', title: 'Középpontos hasonlóság' },
  {
    type: 'definition',
    term: 'Középpontos hasonlóság',
    body: `Adott a síkon egy rögzített $O$ pont (a **hasonlóság középpontja**) és egy $\\lambda \\neq 0$ valós szám (a **hasonlóság arányszáma**). Az $O$ középpontú, $\\lambda$ arányú **középpontos hasonlóság** minden $P$ ponthoz azt a $P'$ képpontot rendeli, amelyre:
- $P'$ az $OP$ egyenesen fekszik;
- ha $\\lambda > 0$, akkor $P'$ az $OP$ félegyenesen van (tehát $O$-tól $P$-vel **azonos** oldalon), és $OP' = \\lambda \\cdot OP$;
- ha $\\lambda < 0$, akkor $P'$ az $OP$ félegyenes meghosszabbításán van (tehát $O$-tól $P$-vel **ellentétes** oldalon), és $OP' = |\\lambda| \\cdot OP$.

Vektorosan egyetlen egyenlettel: $\\overrightarrow{OP'} = \\lambda \\cdot \\overrightarrow{OP}$. Az $O$ pont fixpont ($O' = O$).`,
  },
  {
    type: 'figure',
    figure: <CentralSimilarityFigure />,
    caption: `Középpontos hasonlóság: balra $\\lambda > 0$ (iránytartó nagyítás az $O$ középpont ugyanazon oldalán), jobbra $\\lambda < 0$ (az $O$ pont az eredeti és a kép közé esik, $180^\\circ$-os elforgatással kombinálva).`,
  },
  {
    type: 'rule',
    title: 'A középpontos hasonlóság alaptulajdonságai',
    body: `Minden $O$ középpontú, $\\lambda \\neq 0$ arányú középpontos hasonlóságra igaz:

| Tulajdonság | Mit jelent pontosan? |
| --- | --- |
| **Távolságarány** | Bármely két $A, B$ pont képére $A'B' = \\lvert \\lambda \\rvert \\cdot AB$. |
| **Párhuzamosság** | Minden $e$ egyenes képe $e$-vel párhuzamos ($e' \\parallel e$); az $O$-n átmenő egyenesek önmagukba mennek át. |
| **Szögtartás** | Minden szög képe az eredetivel egyenlő nagyságú szög. |
| **Speciális esetek** | $\\lambda = 1$: helybenhagyás (identitás); $\\lambda = -1$: $O$-ra vonatkozó **középpontos tükrözés**. |
| **Nagyítás / kicsinyítés** | Ha $\\lvert \\lambda \\rvert > 1$: nagyítás; ha $0 < \\lvert \\lambda \\rvert < 1$: kicsinyítés; ha $\\lvert \\lambda \\rvert = 1$: egybevágóság. |`,
  },
  {
    type: 'tip',
    title: 'Negatív λ-nál a hosszak aránya mindig pozitív!',
    body: `Ha a hasonlóság arányszáma negatív (pl. $\\lambda = -2$), a szakaszok hossza természetesen **nem** negatív lesz, hanem $|\\lambda| = 2$-szeres! A mínusz előjel csupán annyit jelent, hogy a képpontok az $O$ középpont **túloldalára** kerülnek (a nagyításon kívül egy $O$ körüli középpontos tükrözés is történik).`,
  },

  // ── 2. Hasonlósági transzformáció definíciója és alaptétele (EMELT) ──
  {
    type: 'section',
    title: 'Hasonlósági transzformáció definíciója és alaptétele',
    levels: EMELT,
  },
  {
    type: 'definition',
    term: 'Hasonlósági transzformáció',
    levels: EMELT,
    body: `A sík (vagy a tér) egy $\\varphi$ pont-pont leképezését **$\\lambda > 0$ arányú hasonlósági transzformációnak** nevezzük, ha bármely két $A, B$ pont és azok $A' = \\varphi(A)$, $B' = \\varphi(B)$ képe esetén a távolságuk aránya állandó:
$$
A'B' = \\lambda \\cdot AB.
$$
Két alakzatot **hasonlónak** nevezünk (jelölése: $\\mathcal{F} \\sim \\mathcal{F}'$), ha létezik olyan hasonlósági transzformáció, amely az egyiket a másikba viszi át.`,
  },
  {
    type: 'rule',
    title: 'A hasonlósági transzformációk alaptétele és tulajdonságai',
    levels: EMELT,
    body: `1. **Felbontási (alap-) tétel:** Minden $\\lambda > 0$ arányú hasonlósági transzformáció előállítható egy $\\lambda$ arányú **középpontos hasonlóság** és egy **egybevágósági transzformáció** (eltolás, forgatás, tükrözés) egymás utáni alkalmazásaként.
2. **Invariáns tulajdonságok:** Minden hasonlósági transzformáció egyenest egyenesbe, szakaszt szakaszba, kört körbe visz át; **megőrzi a szögeket**, a **párhuzamosságot**, a **merőlegességet** és a **szakaszok arányát** (pl. felezőpont képe felezőpont).
3. **Ekvivalenciareláció:** A hasonlóság ($\\sim$) reflexív ($\\mathcal{F} \\sim \\mathcal{F}$), szimmetrikus (ha $\\mathcal{F}_1 \\sim \\mathcal{F}_2$, akkor $\\mathcal{F}_2 \\sim \\mathcal{F}_1$, arányszám $\\frac{1}{\\lambda}$) és tranzitív (ha $\\mathcal{F}_1 \\sim \\mathcal{F}_2$ és $\\mathcal{F}_2 \\sim \\mathcal{F}_3$, akkor $\\mathcal{F}_1 \\sim \\mathcal{F}_3$, arányszám $\\lambda_1 \\cdot \\lambda_2$).`,
  },

  // ── 3. Hasonló háromszögek és a hasonlóság alapesetei ────────
  { type: 'section', title: 'Hasonló háromszögek és a hasonlóság alapesetei' },
  {
    type: 'definition',
    term: 'Hasonló háromszögek',
    body: `Az $ABC$ és $A'B'C'$ háromszögek **hasonlók** ($\\triangle ABC \\sim \\triangle A'B'C'$), ha megfelelő szögeik páronként egyenlők ($\\alpha = \\alpha'$, $\\beta = \\beta'$, $\\gamma = \\gamma'$) és megfelelő oldalaik aránya azonos:
$$
\\frac{a'}{a} = \\frac{b'}{b} = \\frac{c'}{c} = \\lambda.
$$
**Fontos:** a csúcsok sorrendje a $\\triangle ABC \\sim \\triangle A'B'C'$ jelölésben rögzíti, melyik csúcs melyiknek felel meg ($A \\leftrightarrow A'$, $B \\leftrightarrow B'$, $C \\leftrightarrow C'$)!`,
  },
  {
    type: 'rule',
    title: 'A háromszögek hasonlóságának alapesetei',
    body: `Nem kell mind a három szöget és mind a három oldalt ellenőrizni — az alábbi négy feltétel bármelyike **elégséges** a két háromszög hasonlóságához:

1. **Két szög egyenlősége (Sz–Sz):** Két háromszög hasonló, ha két-két szögük páronként egyenlő (mert a belső szögek $180^\\circ$-os összege miatt a harmadik is egyenlő). **Ez a leggyakrabban használt alapeset az érettségin!**
2. **Két oldal aránya és a közbezárt szög (O–Sz–O):** Két háromszög hasonló, ha két-két oldaluk aránya egyenlő, és az általuk **közbezárt** szög egyenlő.
3. **Három oldal aránya (O–O–O):** Két háromszög hasonló, ha három-három oldaluk aránya páronként egyenlő ($\\frac{a'}{a} = \\frac{b'}{b} = \\frac{c'}{c}$).
4. **Két oldal aránya és a nagyobbikkal szemközti szög:** Két háromszög hasonló, ha két-két oldaluk aránya egyenlő, és a **nagyobbik** oldallal szemközti szögük is egyenlő.`,
  },
  {
    type: 'figure',
    figure: <SimilarTrianglesCasesFigure />,
    caption: `A háromszögek hasonlóságának három leggyakoribb alapesete: Sz–Sz (két szög), O–Sz–O (két oldal aránya és a közbezárt szög) és O–O–O (három oldal aránya).`,
  },
  {
    type: 'tip',
    title: 'Így párosítsd hibátlanul a megfelelő oldalakat!',
    body: `Mindig az **egyenlő szögekkel szemközti oldalakat** tedd egymás fölé a törtben! Például ha $\\triangle ABC \\sim \\triangle DEF$-ben $\\alpha$ szemben van $a$-val, és a vele egyenlő $\\delta$ szemben van $d$-vel, akkor $\\frac{d}{a}$ a helyes pár. A másik biztos módszer: írd a csúcsokat **szögek szerinti sorrendbe** ($\\triangle ABC \\sim \\triangle DEF$), és ekkor az első két betű ($AB \\leftrightarrow DE$), a második kettő ($BC \\leftrightarrow EF$) és a szélsők ($AC \\leftrightarrow DF$) automatikusan megfelelő oldalak.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Két háromszög oldalai $4\\text{ cm}, 6\\text{ cm}, 8\\text{ cm}$, illetve $6\\text{ cm}, 9\\text{ cm}, 12\\text{ cm}$. Hasonlók-e, és mekkora a hasonlóság aránya (nagyobb / kisebb)?`,
        options: [
          'Nem hasonlók',
          'Igen, $\\lambda = 1{,}5$',
          'Igen, $\\lambda = 2$',
          'Igen, $\\lambda = \\frac{2}{3}$',
        ],
        correct: 1,
        feedback: `Ellenőrizzük az oldalak arányát növekvő sorrendben: $\\frac{6}{4} = \\frac{9}{6} = \\frac{12}{8} = 1{,}5$. Mindhárom arány egyenlő, tehát az O–O–O alapeset szerint hasonlók, $\\lambda = 1{,}5$.`,
      },
      {
        question: `Egy $O$ középpontú, $\\lambda = -3$ arányú középpontos hasonlóság az $AB = 5\\text{ cm}$ szakaszt az $A'B'$ szakaszba viszi át. Mekkora $A'B'$ hossza?`,
        options: ['$-15\\text{ cm}$', '$\\frac{5}{3}\\text{ cm}$', '$15\\text{ cm}$', '$45\\text{ cm}$'],
        correct: 2,
        feedback: `A szakasz hossza $|\\lambda|$-szorosára változik: $A'B' = |-3| \\cdot 5 = 15\\text{ cm}$. A negatív előjel csak azt jelenti, hogy $A'B'$ az $O$ másik oldalára kerül.`,
      },
      {
        question: `Melyik állítás **NEM** biztosítja két háromszög hasonlóságát?`,
        options: [
          'Mindkettő szabályos háromszög',
          'Mindkettő egyenlő szárú, és a szárszögük egyaránt $50^\\circ$',
          'Mindkettő derékszögű, és egyik hegyesszögük $35^\\circ$',
          'Mindkettő egyenlő szárú, és mindkettőben van egy $40^\\circ$-os szög',
        ],
        correct: 3,
        feedback: `Egy egyenlő szárú háromszögben a $40^\\circ$ lehet szárszög ($40^\\circ, 70^\\circ, 70^\\circ$) vagy alapon fekvő szög ($40^\\circ, 40^\\circ, 100^\\circ$) is — ez a két háromszög nem hasonló!`,
      },
    ],
  },

  // ── 4. Párhuzamos szelők tétele ──────────────────────────────
  { type: 'section', title: 'Párhuzamos szelők tétele' },
  {
    type: 'rule',
    title: 'Párhuzamos szelők tétele (A-alak és X-alak)',
    body: `Ha egy szög szárait (vagy azok meghosszabbításait) két **párhuzamos** egyenessel metsszük el ($DE \\parallel BC$), akkor a keletkező $\\triangle ADE$ és $\\triangle ABC$ háromszögek **hasonlók** (mert az $A$-nál lévő szög közös vagy csúcsszög, a többiek pedig egyállású vagy váltószögek). Ebből két fontos arányosság következik:

1. **Szárakon lévő szakaszok (rész–rész arány):**
$$
\\frac{AD}{DB} = \\frac{AE}{EC} \\qquad \\left(\\text{azaz } \\frac{a}{b} = \\frac{c}{d}\\right).
$$
2. **Kis háromszög / nagy háromszög (a párhuzamos szakaszokhoz KÖTELEZŐ!):**
$$
\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC} \\qquad \\left(\\text{A-alakban: } \\frac{DE}{BC} = \\frac{a}{a + b}\\right).
$$`,
  },
  {
    type: 'figure',
    figure: <ParallelSecantsFigure />,
    caption: `A párhuzamos szelők tételének két klasszikus elhelyezkedése: balra az A-alak ($\\triangle ADE \\sim \\triangle ABC$ csúcsuknál közös szöggel), jobbra az X-alak (pl. trapéz átlóinál, váltószögekkel).`,
  },
  {
    type: 'rule',
    title: 'A párhuzamos szelők tételének megfordítása',
    body: `Ha egy szög szárait metsző $D, B$ (egyik száron) és $E, C$ (másik száron) pontok ugyanabban a sorrendben helyezkednek el az $A$ csúcstól indulva, és teljesül a
$$
\\frac{AD}{AB} = \\frac{AE}{AC} \\qquad \\left(\\text{vagy } \\frac{AD}{DB} = \\frac{AE}{EC}\\right)
$$
egyenlőség, akkor a $DE$ és $BC$ egyenesek **párhuzamosak** ($DE \\parallel BC$).
*(Figyelem: pusztán a $\\frac{AD}{AB} = \\frac{DE}{BC}$ egyenlőségből általában NEM következik a párhuzamosság!)*`,
  },
  {
    type: 'tip',
    title: 'Aranyszabály a párhuzamos szelők csapdája ellen',
    body: `Amint a **párhuzamos szakaszok** ($DE$ és $BC$) szerepelnek a feladatban, **felejtsd el a rész–rész ($a : b$) arányt**, és mindig a **kis háromszög oldala / nagy háromszög oldala** ($\\frac{AD}{AB} = \\frac{DE}{BC}$) arányt írd fel! A-alakban $AB = AD + DB$, tehát a nevezőben az **egész** oldal szerepel.`,
  },

  // ── 5. Szakasz adott arányú felosztása (EMELT) ───────────────
  {
    type: 'section',
    title: 'Szakasz adott arányú felosztása',
    levels: EMELT,
  },
  {
    type: 'rule',
    title: 'Szakasz felosztása m : n arányban párhuzamosokkal',
    levels: EMELT,
    body: `Egy adott $AB$ szakaszt a következő szerkesztéssel oszthatunk fel $m : n$ arányban ($m, n \\in \\mathbb{Z}^+$):
1. Az $A$ végpontból húzzunk egy tetszőleges, az $AB$ egyenestől különböző segédfélegyenest.
2. Körzővel mérjünk fel erre a félegyenesre $A$-ból indulva $m + n$ darab egyenlő, tetszőleges $e$ hosszúságú szakaszt: kapjuk a $P_1, P_2, \\dots, P_m, \\dots, P_{m+n}$ pontokat.
3. Kössük össze az utolsó $P_{m+n}$ pontot a $B$ végponttal.
4. A $P_m$ ponton át húzzunk párhuzamost a $P_{m+n}B$ egyenessel! Ennek az $AB$ szakasszal való $T$ metszéspontja a keresett belső osztópont.

**Igazolás:** Mivel $P_m T \\parallel P_{m+n}B$, a párhuzamos szelők tétele szerint:
$$
\\frac{AT}{TB} = \\frac{AP_m}{P_m P_{m+n}} = \\frac{m \\cdot e}{n \\cdot e} = \\frac{m}{n}.
$$`,
  },
  {
    type: 'figure',
    figure: <SegmentDivisionFigure />,
    caption: `Az $AB$ szakasz felosztása $3 : 2$ arányban: a segédfélegyenesen $3 + 2 = 5$ egyenlő részt mérünk fel, majd $P_3$-on át párhuzamost húzunk $P_5B$-vel.`,
  },
  {
    type: 'tip',
    title: 'Külső osztópont és belső osztópont megkülönböztetése',
    levels: EMELT,
    body: `Az $AB$ **belső** $T$ osztópontja az $AB$ szakaszon belül van ($AT + TB = AB$), és $AT = \\frac{m}{m+n} AB$. Ha a feladat az $AB$ **egyenes** olyan $K$ pontját keresi, amelyre $AK : KB = m : n$ ($m \\neq n$), akkor a belső osztóponton kívül létezik egy **külső osztópont** is az $AB$ szakasz meghosszabbításán (a közelebbi végpont oldalán), amelyre $|AK - KB| = AB$.`,
  },

  // ── 6. Hasonló alakzatok kerülete és területe ────────────────
  { type: 'section', title: 'Hasonló alakzatok kerülete és területe' },
  {
    type: 'rule',
    title: 'Hosszak, kerületek és területek aránya',
    body: `Ha két hasonló síkidom (háromszög, sokszög, kör stb.) hasonlósági aránya $\\lambda = \\frac{a'}{a} > 0$, akkor:
- Minden megfelelő **hosszméret** (oldal, magasság, súlyvonal, átló, sugár) és a **kerület** aránya $\\lambda$:
$$
\\frac{k'}{k} = \\frac{m'}{m} = \\frac{r'}{r} = \\lambda.
$$
- A két alakzat **területének** aránya a hasonlóság arányának a **négyzete**:
$$
\\frac{T'}{T} = \\lambda^2.
$$
- **Fordítva:** ha a területek aránya ismert, akkor az oldalak (és kerületek) aránya ennek a **négyzetgyöke**:
$$
\\lambda = \\sqrt{\\frac{T'}{T}}.
$$`,
  },
  {
    type: 'figure',
    figure: <PerimeterAreaRatioFigure />,
    caption: `Ha egy síkidom minden oldalát $\\lambda = 2$-szeresére növeljük, a kerülete $2$-szeresére, a területe viszont $2^2 = 4$-szeresére nő — pontosan $4$ eredeti síkidom fér el benne.`,
  },
  {
    type: 'tip',
    title: 'Térkép- és makettfeladatok mértékegység-átváltása',
    body: `Egy $1 : M$ méretarányú térképen minden távolság $M$-szerese a valóságban, a **terület viszont $M^2$-szerese**! Érdemes előbb **hosszegységben** átszámolni: pl. $1 : 50\\,000$-es térképen $1\\text{ cm} \\leftrightarrow 50\\,000\\text{ cm} = 500\\text{ m} = 0{,}5\\text{ km}$, ezért $1\\text{ cm}^2 \\leftrightarrow (0{,}5\\text{ km})^2 = 0{,}25\\text{ km}^2$. Így biztosan nem téveszted el a nullák számát!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Az $ABC$ háromszögben $DE \\parallel BC$, $AD = 6\\text{ cm}$, $DB = 3\\text{ cm}$ és $BC = 12\\text{ cm}$. Mekkora a $DE$ szakasz?`,
        options: ['$6\\text{ cm}$', '$8\\text{ cm}$', '$9\\text{ cm}$', '$18\\text{ cm}$'],
        correct: 1,
        feedback: `A-alakban a kis és nagy háromszög oldalai arányosak: $AB = 6 + 3 = 9\\text{ cm}$, így $\\frac{DE}{12} = \\frac{6}{9} = \\frac{2}{3} \\implies DE = 8\\text{ cm}$.`,
      },
      {
        question: `Két hasonló sokszög kerületének aránya $3 : 4$. Ha a kisebbik területe $27\\text{ cm}^2$, mekkora a nagyobbik területe?`,
        options: ['$36\\text{ cm}^2$', '$42\\text{ cm}^2$', '$48\\text{ cm}^2$', '$64\\text{ cm}^2$'],
        correct: 2,
        feedback: `A hasonlósági arány $\\lambda = \\frac{4}{3}$, ezért a területek aránya $\\lambda^2 = \\frac{16}{9}$. Így $T' = 27 \\cdot \\frac{16}{9} = 48\\text{ cm}^2$.`,
      },
      {
        question: `Egy $1 : 20\\,000$ méretarányú térképen egy park területe $5\\text{ cm}^2$. Hány hektár ($1\\text{ ha} = 10\\,000\\text{ m}^2$) a park valóságos területe?`,
        options: ['$2\\text{ ha}$', '$10\\text{ ha}$', '$20\\text{ ha}$', '$200\\text{ ha}$'],
        correct: 2,
        feedback: `$1\\text{ cm} \\leftrightarrow 20\\,000\\text{ cm} = 200\\text{ m}$, tehát $1\\text{ cm}^2 \\leftrightarrow 40\\,000\\text{ m}^2 = 4\\text{ ha}$. Így $5\\text{ cm}^2 \\leftrightarrow 5 \\cdot 4 = 20\\text{ ha}$.`,
      },
    ],
  },

  // ── 7. Terület- és térfogatarány összetett feladatokban (EMELT) ──
  {
    type: 'section',
    title: 'Terület- és térfogatarány összetett feladatokban',
    levels: EMELT,
  },
  {
    type: 'rule',
    title: 'Hasonló testek felszíne (λ²) és térfogata (λ³)',
    levels: EMELT,
    body: `A hasonlóság aránytörvényei a térben is változatlanul működnek. Ha két hasonló test (kocka, gömb, kúp, gúla, hasáb) megfelelő éleinek/méreteinek aránya $\\lambda > 0$, akkor:

| Mennyiség | Dimenzió | Arány |
| --- | --- | --- |
| Él, magasság, sugár, átló | $1\\text{D}$ (hossz) | $\\lambda$ |
| Alapterület, palást, felszín ($A$) | $2\\text{D}$ (terület) | $\\lambda^2$ |
| Térfogat ($V$), tömeg (azonos anyag) | $3\\text{D}$ (térfogat) | $\\lambda^3$ |`,
  },
  {
    type: 'rule',
    title: 'Háromszög és gúla/kúp párhuzamos elmetszése',
    levels: EMELT,
    body: `- **Síkon (háromszög):** Ha az $ABC$ háromszög alapjával párhuzamos $DE$ egyenes a csúcstól mért magasságot $k : 1$ ($0 < k < 1$) arányban metszi el ($\\frac{m_{\\text{kis}}}{m_{\\text{nagy}}} = k$), akkor a levágott kis háromszög területe $T_{\\text{kis}} = k^2 T$, a maradó **trapéz** területe pedig $T_{\\text{trapéz}} = (1 - k^2) T$.
  Speciálisan: a háromszög területét **felező** párhuzamos a magasságot a csúcstól $\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\approx 0{,}707$ arányban vágja el!
- **Térben (kúp, gúla):** Ha az alaplappal párhuzamos sík a csúcstól mért magasság $k$-ad részénél vág, a levágott kis kúp/gúla térfogata $V_{\\text{kis}} = k^3 V$, a maradó **csonkakúp / csonkagúla** térfogata pedig $(1 - k^3) V$.`,
  },
  {
    type: 'tip',
    title: 'Trapéz átlóinak területaránya (gyakori emelt trükk)',
    levels: EMELT,
    body: `Egy trapéz $a$ és $c$ alapjaira az átlók metszéspontja (X-alak) két hasonló háromszöget képez, amelyek arányszáma $\\lambda = \\frac{a}{c}$, így területük aránya $\\frac{T_a}{T_c} = \\left(\\frac{a}{c}\\right)^2$. Az oldalsó két háromszög területe pedig **egyenlő**, és éppen a két alapra jutó háromszög területének mértani közepe: $T_{\\text{oldal}} = \\sqrt{T_a \\cdot T_c}$!`,
  },

  // ── 8. Derékszögű háromszög felbontása magassággal ───────────
  { type: 'section', title: 'Derékszögű háromszög felbontása magassággal' },
  {
    type: 'rule',
    title: 'Három egymáshoz hasonló derékszögű háromszög',
    body: `Legyen $ABC$ egy $C$-nél derékszögű háromszög ($\\gamma = 90^\\circ$), és húzzuk meg a $C$ csúcsból az $AB$ átfogóra a $CD = m$ magasságot! A $D$ talppont az átfogót két szeletre (a befogók átfogóra eső **merőleges vetületeire**) osztja:
- $p = BD$: az $a = BC$ befogó vetülete (közelebb $B$-hez);
- $q = AD$: a $b = AC$ befogó vetülete (közelebb $A$-hoz);
- $p + q = c$ (az átfogó hossza).

Mivel $\\alpha + \\beta = 90^\\circ$, a $D$-nél lévő derékszögek miatt $\\angle ACD = \\beta$ és $\\angle BCD = \\alpha$. Így mindhárom derékszögű háromszög szögei $\\alpha, \\beta, 90^\\circ$, ezért a Sz–Sz alapeset alapján **mindhárom hasonló egymáshoz**:
$$
\\triangle ABC \\sim \\triangle CBD \\sim \\triangle ACD.
$$`,
  },
  {
    type: 'figure',
    figure: <RightTriangleDecompositionFigure />,
    caption: `A $C$-nél derékszögű $ABC$ háromszöget a $CD$ magasság két olyan kisebb derékszögű háromszögre bontja, amelyek egymáshoz és az eredeti nagy háromszöghöz is hasonlók.`,
  },

  // ── 9. A magasságtétel ───────────────────────────────────────
  { type: 'section', title: 'A magasságtétel' },
  {
    type: 'rule',
    title: 'Magasságtétel: m² = p · q',
    body: `**Tétel:** Derékszögű háromszögben az átfogóhoz tartozó magasság **mértani közepe** az átfogó két szeletének (a két befogó átfogóra eső vetületének):
$$
m = \\sqrt{p \\cdot q} \\qquad \\Longleftrightarrow \\qquad m^2 = p \\cdot q.
$$
Ekvivalensen, ha ismerjük $m$-et és az egyik szeletet, a másik szelet azonnal adódik:
$$
p = \\frac{m^2}{q}, \\qquad q = \\frac{m^2}{p}.
$$`,
  },
  {
    type: 'figure',
    figure: <AltitudeTheoremFigure />,
    caption: `A magasságtétel ($m^2 = p \\cdot q$) a $D$-nél találkozó $m$, $p$ és $q$ szakaszokat köti össze.`,
  },
  {
    type: 'tip',
    title: 'Hogyan szerkeszthető √n hosszúságú szakasz a magasságtétellel?',
    body: `Ha $p = n$ és $q = 1$ egység hosszúságú szakaszokat teszel egymás mellé egy egyenesen, és föléjük Thalesz-kört rajzolsz, akkor a csatlakozási pontban állított merőleges pontosan $m = \\sqrt{n \\cdot 1} = \\sqrt{n}$ hosszúságú szakaszt metsz ki a körből! Ez a klasszikus mértani közép szerkesztése.`,
  },

  // ── 10. A befogótétel ────────────────────────────────────────
  { type: 'section', title: 'A befogótétel' },
  {
    type: 'rule',
    title: 'Befogótétel: a² = c · p és b² = c · q',
    body: `**Tétel:** Derékszögű háromszögben bármely befogó **mértani közepe** az átfogónak és a befogó átfogóra eső (hozzá tartozó!) merőleges vetületének:
$$
a = \\sqrt{c \\cdot p} \\quad \\Longleftrightarrow \\quad a^2 = c \\cdot p,
$$
$$
b = \\sqrt{c \\cdot q} \\quad \\Longleftrightarrow \\quad b^2 = c \\cdot q.
$$
**Fontos következmény:** A két befogó négyzetének aránya megegyezik a vetületeik arányával:
$$
\\frac{a^2}{b^2} = \\frac{c \\cdot p}{c \\cdot q} = \\frac{p}{q}.
$$`,
  },
  {
    type: 'figure',
    figure: <LegTheoremFigure />,
    caption: `A befogótétel színkódolva: az $a$ befogó a saját $p$ vetületével ($a^2 = c \\cdot p$), a $b$ befogó pedig a saját $q$ vetületével ($b^2 = c \\cdot q$) alkot mértani közepet.`,
  },
  {
    type: 'tip',
    title: 'Mindig a befogóval SZOMSZÉDOS vetületet szorozd!',
    body: `Ne magold be, hogy melyik a $p$ és melyik a $q$ — a jelölést a feladatok gyakran felcserélik! Ehelyett így jegyezd meg:
$$
(\\text{befogó})^2 = (\\text{teljes átfogó}) \\cdot (\\text{a befogó alatti vetület}).
$$
Az a vetület tartozik a befogóhoz, amelyiknek a befogóval **közös csúcsa** van az átfogón ($B$-nél találkozik $a$ és $p$; $A$-nál találkozik $b$ és $q$).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy derékszögű háromszög átfogóját a magasság $p = 3\\text{ cm}$ és $q = 12\\text{ cm}$ szeletekre osztja. Mekkora a magasság?`,
        options: ['$6\\text{ cm}$', '$7{,}5\\text{ cm}$', '$9\\text{ cm}$', '$36\\text{ cm}$'],
        correct: 0,
        feedback: `A magasságtételből: $m = \\sqrt{p \\cdot q} = \\sqrt{3 \\cdot 12} = \\sqrt{36} = 6\\text{ cm}$.`,
      },
      {
        question: `Az előző háromszögben ($p = 3\\text{ cm}$, $q = 12\\text{ cm}$) mekkora a $q$-hoz tartozó $b$ befogó?`,
        options: ['$6\\text{ cm}$', '$\\sqrt{180} = 6\\sqrt{5}\\text{ cm}$', '$15\\text{ cm}$', '$\\sqrt{45} = 3\\sqrt{5}\\text{ cm}$'],
        correct: 1,
        feedback: `Az átfogó $c = p + q = 15\\text{ cm}$. A befogótételből $b^2 = c \\cdot q = 15 \\cdot 12 = 180$, így $b = \\sqrt{180} = 6\\sqrt{5}\\text{ cm}$.`,
      },
      {
        question: `Egy derékszögű háromszög egyik befogója $a = 10\\text{ cm}$, ennek az átfogóra eső vetülete $p = 4\\text{ cm}$. Mekkora az átfogó?`,
        options: ['$14\\text{ cm}$', '$20\\text{ cm}$', '$25\\text{ cm}$', '$40\\text{ cm}$'],
        correct: 2,
        feedback: `A befogótételből $a^2 = c \\cdot p \\implies 100 = c \\cdot 4 \\implies c = 25\\text{ cm}$.`,
      },
    ],
  },

  // ── 11. A magasság-, befogó- és Pitagorasz-tétel bizonyítása (EMELT) ──
  {
    type: 'section',
    title: 'A magasság-, befogó- és Pitagorasz-tétel bizonyítása',
    levels: EMELT,
  },
  {
    type: 'rule',
    title: 'Mindhárom tétel egyetlen közös bizonyítási láncban',
    levels: EMELT,
    body: `Az $ABC$ ($\\gamma = 90^\\circ$) derékszögű háromszögben a $CD = m$ magasság talppontja $D$, a vetületek $p = BD$ és $q = AD$ ($p + q = c$). Korábban a szögek alapján igazoltuk, hogy $\\triangle ABC \\sim \\triangle CBD \\sim \\triangle ACD$.

1. **Magasságtétel bizonyítása ($\\triangle ACD \\sim \\triangle CBD$):**
   Mindkét kis háromszögben felírjuk az $\\alpha$-val és $\\beta$-val szemközti oldalak arányát:
   $$
   \\frac{m}{q} = \\frac{p}{m} \\quad \\Longrightarrow \\quad m^2 = p \\cdot q \\quad \\Longrightarrow \\quad m = \\sqrt{p \\cdot q}.
   $$

2. **Befogótétel bizonyítása:**
   - $\\triangle ABC \\sim \\triangle CBD$ (átfogó és $\\alpha$-val szemközti oldal aránya):
     $$
     \\frac{c}{a} = \\frac{a}{p} \\quad \\Longrightarrow \\quad a^2 = c \\cdot p.
     $$
   - $\\triangle ABC \\sim \\triangle ACD$ (átfogó és $\\beta$-val szemközti oldal aránya):
     $$
     \\frac{c}{b} = \\frac{b}{q} \\quad \\Longrightarrow \\quad b^2 = c \\cdot q.
     $$

3. **Pitagorasz-tétel bizonyítása a befogótételből:**
   Adjuk össze a két befogótétel egyenletét!
   $$
   a^2 + b^2 = c \\cdot p + c \\cdot q = c(p + q) = c \\cdot c = c^2.
   $$`,
  },
  {
    type: 'tip',
    title: 'Szóbeli érettségi tipp: a legtisztább 3-perces bizonyítás',
    levels: EMELT,
    body: `Ha a szóbelin a **magasság-, befogó- vagy Pitagorasz-tétel** bizonyítását húzod, mindig ezzel a 4 lépéssel haladj a táblán:
1. Rajzold fel az $ABC$ derékszögű háromszöget a $CD$ magassággal, és jelöld be a három derékszöget ($\\gamma = 90^\\circ$ és $D$-nél mindkét oldalról $90^\\circ$).
2. Színezd vagy betűzd be az $\\alpha$ és $\\beta = 90^\\circ - \\alpha$ szögeket mindhárom háromszögben, és mondd ki a Sz–Sz hasonlóságot.
3. Olvasd le az aránypárokat **szögek szerint** (soha ne fejből találgatva!): előbb $\\triangle ACD \\sim \\triangle CBD \\Rightarrow m^2 = pq$, majd a nagy háromszöggel $\\Rightarrow a^2 = cp$, $b^2 = cq$.
4. Végül egyetlen sorban add össze a kettőt: $a^2 + b^2 = c(p + q) = c^2$ — ezzel a Pitagorasz-tételt is hibátlanul igazoltad!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik két háromszög hasonlóságából következik közvetlenül a magasságtétel ($m^2 = p \\cdot q$)?`,
        options: [
          '$\\triangle ABC \\sim \\triangle CBD$',
          '$\\triangle ABC \\sim \\triangle ACD$',
          '$\\triangle ACD \\sim \\triangle CBD$',
          'Csak a Pitagorasz-tételből vezethető le',
        ],
        correct: 2,
        feedback: `A két kis rész-háromszög ($\\triangle ACD \\sim \\triangle CBD$) hasonlósága adja a $\\frac{m}{q} = \\frac{p}{m}$ arányt, amiből $m^2 = p \\cdot q$.`,
      },
      {
        question: `Egy derékszögű háromszög befogóinak aránya $a : b = 2 : 3$. Milyen arányban osztja az átfogóhoz tartozó magasság az átfogót ($p : q$)?`,
        options: ['$2 : 3$', '$4 : 9$', '$\\sqrt{2} : \\sqrt{3}$', '$3 : 2$'],
        correct: 1,
        feedback: `A befogótétel következménye szerint $\\frac{p}{q} = \\frac{a^2}{b^2} = \\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9}$.`,
      },
      {
        question: `Egy gúla alaplapjával párhuzamos sík a gúla magasságát a csúcstól kezdve $1 : 2$ arányban osztja. A levágott kis gúla térfogata hányadrésze az eredeti gúla térfogatának?`,
        options: ['$\\frac{1}{3}$', '$\\frac{1}{9}$', '$\\frac{1}{27}$', '$\\frac{1}{8}$'],
        correct: 2,
        feedback: `A csúcstól mért arány $\\lambda = \\frac{1}{1 + 2} = \\frac{1}{3}$, így a térfogatok aránya $\\lambda^3 = \\left(\\frac{1}{3}\\right)^3 = \\frac{1}{27}$.`,
        levels: EMELT,
      },
      {
        question: `Ha egy szakaszt $2 : 5$ arányban szeretnél belsőleg felosztani segédfélegyenessel, hány egyenlő részt kell felmérned a félegyenesre?`,
        options: ['$2$', '$5$', '$7$', '$10$'],
        correct: 2,
        feedback: `Összesen $m + n = 2 + 5 = 7$ egyenlő részt mérünk fel, $P_7$-et összekötjük $B$-vel, és $P_2$-n át húzunk párhuzamost.`,
        levels: EMELT,
      },
    ],
  },

  // ── Összefoglalás ────────────────────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      `**Középpontos hasonlóság:** $\\overrightarrow{OP'} = \\lambda \\overrightarrow{OP}$; a távolságok $|\\lambda|$-szorosára változnak, a szögek és a párhuzamosság megmaradnak.`,
      `**Hasonló háromszögek alapesetei:** két szög (Sz–Sz), két oldal aránya + közbezárt szög (O–Sz–O), három oldal aránya (O–O–O).`,
      `**Párhuzamos szelők tétele:** A-alakban és X-alakban $\\triangle ADE \\sim \\triangle ABC$; a szárakon $\\frac{a}{b} = \\frac{c}{d}$, a párhuzamos szakaszokhoz mindig a **kis/nagy** arány kell: $\\frac{DE}{BC} = \\frac{AD}{AB}$.`,
      `**Kerület és terület:** ha a hasonlóság aránya $\\lambda$, akkor $\\frac{k'}{k} = \\lambda$ és $\\frac{T'}{T} = \\lambda^2$.`,
      `**Magasság- és befogótétel:** derékszögű háromszögben $m^2 = p \\cdot q$, $a^2 = c \\cdot p$, $b^2 = c \\cdot q$ ($c = p + q$).`,
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Hasonlósági transzformáció:** $A'B' = \\lambda \\cdot AB$ ($\\lambda > 0$); minden hasonlóság egy középpontos hasonlóság és egy egybevágóság szorzata.`,
      `**Párhuzamos szelők és szakaszosztás:** $m : n$ arányú osztáshoz $m + n$ egyenlő részt mérünk egy segédfélegyenesre, és $P_m$-en át párhuzamost húzunk $P_{m+n}B$-vel.`,
      `**Hossz – terület – térfogat:** hasonló alakzatoknál/testeknél az arányok rendre $\\lambda$, $\\lambda^2$ és $\\lambda^3$ (csonkakúpnál $1 - k^3$).`,
      `**Bizonyítási lánc (szóbelire is!):** $\\triangle ABC \\sim \\triangle CBD \\sim \\triangle ACD$ (Sz–Sz) $\\implies m^2 = pq$, $a^2 = cp$, $b^2 = cq \\implies a^2 + b^2 = c(p + q) = c^2$.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Megvannak a tételek és az aránypárok — nézd meg a **Kidolgozott feladatok** fülön a 11 lépésenként megoldott példát, az 5 tipikus hibát és a pontozott érettségi feladatokat!`,
  },
];
