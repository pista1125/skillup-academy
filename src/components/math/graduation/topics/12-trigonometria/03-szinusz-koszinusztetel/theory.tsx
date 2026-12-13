import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AmbiguousCaseFig,
  CosineLawProof,
  DecisionTree,
  GeneralTriangle,
  QuadDiagonalSplit,
  SineLawCircumcircle,
  SurveyingNavigation,
  TriangleAreaFig,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 12.3 Szinusztétel, koszinusztétel, a háromszög területe – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const szinuszKoszinusztetelTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A szinusztétel, a koszinusztétel és a trigonometrikus területképlet a középszintű geometria **legfontosabb számítási eszközei**. Amint egy feladatban nem derékszögű háromszög, négyszög (trapéz, paralelogramma, deltoid, általános négyszög) vagy sokszög szerepel, szinte biztosan ezek egyikéhez kell nyúlni. Az I. részben 2–4 pontos közvetlen számítások jönnek (egy oldal, egy szög vagy a terület), a II. részben pedig **összetett síkgeometriai vagy gyakorlati (földmérési, hajózási, építészeti)** feladatok, ahol többlépéses átlós felbontással kell dolgozni.`,
    typicalTasks: [
      'Egy háromszög két oldala 8 cm és 11 cm, közbezárt szögük $65^\\circ$. Számítsd ki a harmadik oldalt és a háromszög területét!',
      'Egy háromszög oldalai 7 cm, 9 cm és 12 cm. Mekkora a legnagyobb szöge, és hegyes- vagy tompaszögű-e?',
      'Egy háromszögben $a = 10\\text{ cm}$, $\\alpha = 42^\\circ$, $\\beta = 73^\\circ$. Számítsd ki a $b$ oldalt és a körülírt kör sugarát!',
      'Egy általános négyszög oldalai és két szemközti szöge adott; bontsd két háromszögre egy átlóval, és számítsd ki a területét!',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a tételek **bizonyítása** (szinusztétel magassággal és a körülírt körrel, koszinusztétel hegyes- és tompaszögű esetben) önálló írásbeli és szóbeli tétel. Kiemelt buktató a **szinusztétel kétértelmű esete** (két oldal és a rövidebbel szemközti szög adott — két különböző háromszög is létezhet!). Gyakoriak a **paraméteres** és **térgeometriai** alkalmazások: gúla vagy hasáb belső háromszögei, húrnégyszögek (szemközti szögek összege $180^\\circ$, koszinuszuk ellentett), valamint a köré és beírt kör sugarának kombinált számítása.`,
    typicalTasks: [
      'Bizonyítsd be a szinusztételt és a $\\frac{a}{\\sin\\alpha} = 2R$ összefüggést a körülírt kör segítségével!',
      'Egy háromszögben $b = 12\\text{ cm}$, $a = 8\\text{ cm}$, $\\alpha = 35^\\circ$. Határozd meg a lehetséges háromszögek összes szögét és a harmadik oldalt!',
      'Bizonyítsd be a koszinusztételt tompaszögű háromszög esetén is!',
      'Egy szabályos négyoldalú gúla két szomszédos oldallapjának hajlásszögét számítsd ki a koszinusztétel segítségével!',
    ],
  },
  {
    type: 'text',
    body: `Derékszögű háromszögben a Pitagorasz-tétel és a szögfüggvények definíciója mindenre elég. A valóságban és az érettségin azonban a legtöbb háromszög **nem derékszögű**. A **szinusztétel**, a **koszinusztétel** és a **trigonometrikus területképlet** hidat ver bármely általános háromszög oldalai, szögei és területe közé.`,
  },

  // ── 1. Általános háromszög jelölései ───────────────────────
  { type: 'section', title: 'Általános háromszög jelölései' },
  {
    type: 'text',
    body: `Mielőtt bármelyik tételt felírnád, **egységesen** kell jelölni a háromszög csúcsait, oldalait és szögeit. Ha a jelölés következetes, a képleteket nem lehet elrontani.`,
  },
  {
    type: 'definition',
    term: 'Oldal–szög párosítás az általános háromszögben',
    body: `Az $ABC$ háromszögben az **$A$, $B$, $C$ csúcsokkal szemközti oldalakat** rendre **$a$, $b$, $c$**, az $A$, $B$, $C$ csúcsoknál lévő **belső szögeket** pedig rendre **$\\alpha$, $\\beta$, $\\gamma$** jelöli.

- Az $a = BC$ oldal szemben van az $\\alpha$ szöggel ($A$ csúcs).
- A $b = AC$ oldal szemben van a $\\beta$ szöggel ($B$ csúcs).
- A $c = AB$ oldal szemben van a $\\gamma$ szöggel ($C$ csúcs).`,
  },
  {
    type: 'figure',
    figure: <GeneralTriangle />,
    caption: 'Az azonos színű oldal és szög mindig egymással szemben helyezkedik el: $(a;\\,\\alpha)$, $(b;\\,\\beta)$, $(c;\\,\\gamma)$.',
  },
  {
    type: 'rule',
    title: 'Háromszög-egyenlőtlenség és szög–oldal rendezés',
    body: `Minden háromszögben teljesül:
- A belső szögek összege: $\\alpha + \\beta + \\gamma = 180^\\circ$.
- **Háromszög-egyenlőtlenség:** bármely két oldal összege nagyobb a harmadiknál ($a + b > c$, $a + c > b$, $b + c > a$).
- **Nagyobb oldallal szemben nagyobb szög** van (és viszont): $a > b \\Leftrightarrow \\alpha > \\beta$.`,
  },
  {
    type: 'tip',
    title: 'Mindig készíts vázlatrajzot!',
    body: `Az érettségin kapott adatok nem mindig a klasszikus $a, b, c$ betűkkel érkeznek (lehet pl. $PQ = 9\\text{ cm}$, $\\angle PQR = 50^\\circ$). Rajzolj egy vázlatot, írd rá az ismert adatokat és a kérdőjelet — így egy pillantással látod, melyik szög melyik oldallal van szemben, és melyik két oldal zárja közre.`,
  },

  // ── 2. A szinusztétel és a körülírt kör ────────────────────
  { type: 'section', title: 'A szinusztétel és a körülírt kör' },
  {
    type: 'text',
    body: `Ha egy háromszögben ismerünk egy **oldalt és a vele szemközti szöget**, akkor a háromszög „mérete” már rögzítve van: bármely másik oldal és a vele szemközti szög szinuszának aránya **ugyanannyi**, mégpedig a háromszög köré írt kör átmérője.`,
  },
  {
    type: 'rule',
    title: 'Szinusztétel',
    body: `Bármely $ABC$ háromszögben az oldalak aránya megegyezik a velük szemközti szögek szinuszának arányával, és a hányados a körülírt kör $2R$ átmérőjével egyenlő:

$$
\\frac{a}{\\sin\\alpha} = \\frac{b}{\\sin\\beta} = \\frac{c}{\\sin\\gamma} = 2R.
$$

Két oldalra felírva: $\\dfrac{a}{b} = \\dfrac{\\sin\\alpha}{\\sin\\beta}$, illetve $a = 2R\\sin\\alpha$.`,
  },
  {
    type: 'figure',
    figure: <SineLawCircumcircle />,
    caption: 'A körülírt körben az $A\'C = 2R$ átmérő miatt az $A\'BC$ háromszög derékszögű, a kerületi szögek tételéből pedig $\\angle BA\'C = \\alpha$, innen $\\sin\\alpha = \\frac{a}{2R}$.',
  },
  {
    type: 'rule',
    title: 'Körülírt kör sugara a szinusztételből',
    body: `Ha egy oldal ($a$) és a vele szemközti szög ($\\alpha$) ismert, a körülírt kör sugara egyetlen osztással megkapható:

$$
R = \\frac{a}{2\\sin\\alpha}.
$$

*Szemléltetés:* ha $a = 10\\text{ cm}$ és $\\alpha = 30^\\circ$, akkor $R = \\frac{10}{2 \\cdot 0{,}5} = 10\\text{ cm}$.`,
  },
  {
    type: 'tip',
    title: 'Ismeretlen oldal a számlálóban!',
    body: `A szinusztételt fordítva is felírhatod: $\\frac{\\sin\\alpha}{a} = \\frac{\\sin\\beta}{b}$. Hasznos trükk, hogy **az ismeretlent mindig a számlálóba** tedd: ha oldalt keresel, az oldalak legyenek felül; ha szöget keresel, a szinuszok legyenek felül — így egyetlen szorzással megkapod az ismeretlent.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy háromszögben $a = 12\\text{ cm}$, $\\alpha = 30^\\circ$ és $\\beta = 45^\\circ$. Mennyi a $b$ oldal?`,
        options: ['$6\\sqrt{2}\\text{ cm}$', '$12\\sqrt{2}\\text{ cm}$', '$24\\text{ cm}$'],
        correct: 1,
        feedback: `$\\frac{b}{\\sin 45^\\circ} = \\frac{12}{\\sin 30^\\circ} = \\frac{12}{0{,}5} = 24$, így $b = 24 \\cdot \\frac{\\sqrt{2}}{2} = 12\\sqrt{2}\\text{ cm}$.`,
      },
      {
        question: `Mekkora a körülírt kör $R$ sugara abban a háromszögben, amelyben $c = 8\\sqrt{3}\\text{ cm}$ és $\\gamma = 60^\\circ$?`,
        options: ['$4\\text{ cm}$', '$8\\text{ cm}$', '$16\\text{ cm}$'],
        correct: 1,
        feedback: `$2R = \\frac{c}{\\sin\\gamma} = \\frac{8\\sqrt{3}}{\\sqrt{3}/2} = 16$, tehát $R = 8\\text{ cm}$. A 16 az átmérő ($2R$)!`,
      },
      {
        question: `Egy háromszögben $\\alpha = 50^\\circ$, $\\beta = 70^\\circ$, $c = 15\\text{ cm}$. Melyik szöget kell a $c$ oldalhoz párosítani a szinusztételben?`,
        options: ['$50^\\circ$', '$60^\\circ$', '$70^\\circ$'],
        correct: 1,
        feedback: `A $c$ oldallal szemben a $\\gamma$ szög van: $\\gamma = 180^\\circ - 50^\\circ - 70^\\circ = 60^\\circ$.`,
      },
    ],
  },

  // ── 3. A koszinusztétel ────────────────────────────────────
  { type: 'section', title: 'A koszinusztétel' },
  {
    type: 'text',
    body: `A Pitagorasz-tétel ($c^2 = a^2 + b^2$) csak akkor igaz, ha $\\gamma = 90^\\circ$. A **koszinusztétel** ennek az általánosítása **bármely** háromszögre: egy korrekciós tagot ($-2ab\\cos\\gamma$) tartalmaz, amely pontosan nullává válik, ha $\\gamma = 90^\\circ$ (mert $\\cos 90^\\circ = 0$).`,
  },
  {
    type: 'rule',
    title: 'Koszinusztétel (oldalra felírva)',
    body: `Bármely $ABC$ háromszögben bármely oldal négyzete egyenlő a másik két oldal négyzetének összegével, csökkentve e két oldal és a közbezárt szög koszinusza kétszeres szorzatával:

$$
c^2 = a^2 + b^2 - 2ab\\cos\\gamma
$$

Hasonlóan a másik két oldalra:
$$
a^2 = b^2 + c^2 - 2bc\\cos\\alpha, \\qquad b^2 = a^2 + c^2 - 2ac\\cos\\beta.
$$`,
  },
  {
    type: 'rule',
    title: 'Koszinusztétel (szögre rendezve)',
    body: `Ha mindhárom oldal ismert ($a$, $b$, $c$), a tételt a koszinuszra rendezve bármely szög **egyértelműen** kiszámítható:

$$
\\cos\\gamma = \\frac{a^2 + b^2 - c^2}{2ab}.
$$

A számlálóban a **közrefogó oldalak** négyzetét adjuk össze, és a **szemközti oldal** négyzetét vonjuk ki!`,
  },
  {
    type: 'rule',
    title: 'Háromszög típusának eldöntése az oldalakból',
    body: `Legyen $c$ a háromszög **leghosszabb oldala** ($c \\ge a$, $c \\ge b$), a vele szemközti szög $\\gamma$. Mivel $\\cos\\gamma$ előjele megegyezik $a^2 + b^2 - c^2$ előjelével:
- ha $a^2 + b^2 > c^2$, akkor $\\cos\\gamma > 0 \\Rightarrow \\gamma < 90^\\circ$: a háromszög **hegyesszögű**;
- ha $a^2 + b^2 = c^2$, akkor $\\cos\\gamma = 0 \\Rightarrow \\gamma = 90^\\circ$: a háromszög **derékszögű**;
- ha $a^2 + b^2 < c^2$, akkor $\\cos\\gamma < 0 \\Rightarrow \\gamma > 90^\\circ$: a háromszög **tompaszögű**.`,
  },
  {
    type: 'tip',
    title: 'Tompaszög koszinusza negatív!',
    body: `Ha $\\gamma > 90^\\circ$ (pl. $\\gamma = 120^\\circ$), akkor $\\cos\\gamma < 0$ ($\\cos 120^\\circ = -0{,}5$). Ekkor a $-2ab\\cos\\gamma$ tag **pozitívvá** válik, vagyis $c^2$ **nagyobb** lesz, mint $a^2 + b^2$. Számológépen mindig zárójelezd vagy figyeld a kettős mínuszt!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy háromszögben $a = 5$, $b = 8$, $\\gamma = 60^\\circ$. Mennyi $c$?`,
        options: ['$7$', '$\\sqrt{129}$', '$9$'],
        correct: 0,
        feedback: `$c^2 = 25 + 64 - 2 \\cdot 5 \\cdot 8 \\cdot \\cos 60^\\circ = 89 - 40 = 49$, tehát $c = 7$. (Az $\\sqrt{129}$ a $+40$ előjelhibából, a $9$ a $2$-es szorzó elhagyásából adódna megközelítőleg.)`,
      },
      {
        question: `Milyen szögű az a háromszög, amelynek oldalai $5\\text{ cm}$, $6\\text{ cm}$ és $9\\text{ cm}$?`,
        options: ['Hegyesszögű', 'Derékszögű', 'Tompaszögű'],
        correct: 2,
        feedback: `A leghosszabb oldal $9$: $5^2 + 6^2 = 25 + 36 = 61 < 81 = 9^2$, tehát $\\cos\\gamma < 0$, a háromszög **tompaszögű**.`,
      },
      {
        question: `Egy háromszögben $a = 3$, $b = 5$, $\\gamma = 120^\\circ$. Mennyi $c$?`,
        options: ['$\\sqrt{19}$', '$7$', '$\\sqrt{34}$'],
        correct: 1,
        feedback: `$\\cos 120^\\circ = -\\frac{1}{2}$, így $c^2 = 9 + 25 - 2 \\cdot 3 \\cdot 5 \\cdot \\left(-\\frac{1}{2}\\right) = 34 + 15 = 49$, tehát $c = 7$.`,
      },
    ],
  },

  // ── 4. Mikor szinusztétel, mikor koszinusztétel? ───────────
  { type: 'section', title: 'Mikor szinusztétel, mikor koszinusztétel?' },
  {
    type: 'text',
    body: `Az érettségin a leggyakoribb kérdés: **melyik tétellel induljak?** Egyetlen kérdés eldönti: **ismersz-e egy oldal–szög párt** (vagyis egy oldalt és a vele szemközti szöget)?`,
  },
  {
    type: 'figure',
    figure: <DecisionTree />,
    caption: 'Döntési fa: egyetlen kérdéssel eldönthető, hogy szinusz- vagy koszinusztétellel érdemes indulni.',
  },
  {
    type: 'rule',
    title: 'Adattípusok és ajánlott tétel',
    body: `| Adott adatok | Jel | Ajánlott első lépés | Megjegyzés |
| --- | --- | --- | --- |
| Három oldal | OOO | **Koszinusztétel** | Kezdd a legnagyobb szöggel (egyértelmű)! |
| Két oldal + közbezárt szög | OszO | **Koszinusztétel** | Megadja a 3. oldalt, utána szinusz- vagy koszinusztétel. |
| Egy oldal + két szög | szOsz / Oszsz | **Szinusztétel** | A 3. szög $180^\\circ$-ból azonnal megvan. |
| Két oldal + nem közbezárt szög | OOsz | **Szinusztétel** | Vigyázat: ha a rövidebb oldallal szemközti szög adott, **2 megoldás** is lehet! |`,
  },
  {
    type: 'tip',
    title: 'Középszinten is biztosabb a koszinusztétel szögszámításra',
    body: `A $0^\\circ < \\alpha < 180^\\circ$ tartományban a **koszinusz kölcsönösen egyértelmű** (minden $[-1;\\,1]$ értékhez pontosan egy szög tartozik), míg a szinuszhoz **két** szög is tartozik ($\\alpha$ és $180^\\circ - \\alpha$). Ha mindhárom oldal ismert, és szöget keresel, a koszinusztétel sosem hagy kétséget afelől, hogy a szög hegyes-e vagy tompa.`,
  },

  // ── 5. A háromszög területe ────────────────────────────────
  { type: 'section', title: 'A háromszög területe két oldal és közbezárt szög segítségével' },
  {
    type: 'text',
    body: `A jól ismert $T = \\frac{a \\cdot m_a}{2}$ képletben a magasság sokszor nincs megadva. Ha viszont ismerjük az $a$ és $b$ oldalt, valamint a közbezárt $\\gamma$ szöget, a $b$ oldalhoz tartozó derékszögű háromszögből $m_a = b\\sin\\gamma$ (ez tompaszögű $\\gamma$ esetén is igaz, mert $\\sin(180^\\circ - \\gamma) = \\sin\\gamma$).`,
  },
  {
    type: 'figure',
    figure: <TriangleAreaFig />,
    caption: 'A $C$ csúcsnál lévő $\\gamma$ szög és a $b$ oldal megadja az $a$-hoz tartozó magasságot: $m_a = b\\sin\\gamma$.',
  },
  {
    type: 'rule',
    title: 'A háromszög trigonometrikus területképlete',
    body: `Bármely $ABC$ háromszög területe két oldal és a **közbezárt szög** szinuszának fél szorzata:

$$
T = \\frac{1}{2}ab\\sin\\gamma = \\frac{1}{2}bc\\sin\\alpha = \\frac{1}{2}ac\\sin\\beta.
$$

*Következmény:* rögzített $a$ és $b$ oldalak esetén a terület akkor a **legnagyobb**, ha $\\sin\\gamma = 1$, vagyis $\\gamma = 90^\\circ$ (derékszögű háromszög).`,
  },
  {
    type: 'tip',
    title: 'Ellenőrizd: valóban a közbezárt szög van a képletben?',
    body: `A $T = \\frac{1}{2}ab\\sin\\gamma$ képletben a két oldal ($a$, $b$) és a szög ($\\gamma$) **mindig három különböző betű**! Ha az $a$ és $b$ oldal mellett $\\alpha$ adott, előbb számold ki a közbezárt $\\gamma$ szöget (szinusztétellel $\\beta$-t, majd $\\gamma = 180^\\circ - \\alpha - \\beta$).`,
  },

  // ── 6. Négyszögek és sokszögek területe ────────────────────
  { type: 'section', title: 'Négyszögek és sokszögek területe' },
  {
    type: 'text',
    body: `Minden konvex négyszög egy átlóval **két háromszögre**, minden $n$-szög $n - 2$ háromszögre bontható. Így a szinusz-, a koszinusz- és a területképlet segítségével bármilyen sokszög megoldható.`,
  },
  {
    type: 'figure',
    figure: <QuadDiagonalSplit />,
    caption: 'A $BD = e$ átló két háromszögre bontja az $ABCD$ négyszöget: az $ABD$-ben koszinusztétellel megkapjuk $e$-t, majd $T = T_1 + T_2$.',
  },
  {
    type: 'rule',
    title: 'Speciális négyszögek és szabályos sokszögek területe',
    body: `- **Paralelogramma** ($a$, $b$ oldalak, $\\alpha$ szög): $\\;T = ab\\sin\\alpha$ (két egybevágó háromszög).
- **Rombusz** ($a$ oldal, $\\alpha$ szög): $\\;T = a^2\\sin\\alpha$.
- **Bármely konvex négyszög** az $e$, $f$ átlókkal és azok $\\varphi$ hajlásszögével: $\\;T = \\frac{1}{2}ef\\sin\\varphi$.
- **Szabályos $n$-szög** $R$ körülírt körrel: $n$ egybevágó egyenlő szárú háromszögre bomlik, központi szögük $\\frac{360^\\circ}{n}$, ezért $T = n \\cdot \\frac{1}{2}R^2\\sin\\frac{360^\\circ}{n}$.`,
  },
  {
    type: 'tip',
    title: 'Melyik átlót húzd be négyszögben?',
    body: `Mindig azt az átlót válaszd, amelyik **nem vágja ketté az ismert szögeket**! Ha például az $A$ és $C$ csúcsnál lévő szögek ismertek, a $BD$ átlót húzd be: így mindkét részháromszögben megmarad egy-egy teljes ismert szög.`,
  },

  // ── 7. Gyakorlati alkalmazások ─────────────────────────────
  { type: 'section', title: 'Gyakorlati alkalmazások: földmérés és navigáció' },
  {
    type: 'text',
    body: `A szinusz- és koszinusztétel eredetileg **földmérési és hajózási** problémákból született: hogyan mérjük meg egy folyó túlpartján álló torony távolságát átkelés nélkül, vagy milyen messze kerül egymástól két különböző irányba haladó hajó?`,
  },
  {
    type: 'figure',
    figure: <SurveyingNavigation />,
    caption: 'Elérhetetlen $C$ pont távolsága: az $AB = d$ alapvonal és a két végpontból mért irányok ($\\alpha$, $\\beta$) szinusztétellel megadják $AC$-t.',
  },
  {
    type: 'text',
    body: `**Szöveges geometriai feladatok 4 lépése:**
1. **Rajz és modell:** jelöld meg a pontokat ($A, B, C$), az ismert távolságokat és szögeket (irányok, emelkedési/süllyedési szögek).
2. **Mértékegységek:** ha sebesség és idő adott (pl. $v = 18\\text{ km/h}$, $t = 2{,}5\\text{ óra}$), előbb számold ki az utakat ($s = v \\cdot t$).
3. **Tétel kiválasztása:** oldal–szög pár ismert $\\to$ szinusztétel; két oldal + közbezárt szög vagy három oldal $\\to$ koszinusztétel.
4. **Kerekítés és ellenőrzés:** közben legalább 4 értékes jeggyel számolj, csak a **végeredményt** kerekítsd a feladat kérése szerint, és ellenőrizd a nagyságrendet!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Egy paralelogramma két szomszédos oldala $6\\text{ cm}$ és $10\\text{ cm}$, közbezárt szögük $150^\\circ$. Mennyi a területe?`,
        options: ['$15\\text{ cm}^2$', '$30\\text{ cm}^2$', '$30\\sqrt{3}\\text{ cm}^2$'],
        correct: 1,
        feedback: `Paralelogramma területe $T = ab\\sin\\alpha = 6 \\cdot 10 \\cdot \\sin 150^\\circ = 60 \\cdot 0{,}5 = 30\\text{ cm}^2$. (A $15$ egy háromszög területe lenne.)`,
      },
      {
        question: `Egy háromszög két oldala $8\\text{ cm}$ és $10\\text{ cm}$, területe $20\\sqrt{3}\\text{ cm}^2$. Mekkora lehet a közbezárt szög?`,
        options: ['Csak $60^\\circ$', '$60^\\circ$ vagy $120^\\circ$', '$30^\\circ$ vagy $150^\\circ$'],
        correct: 1,
        feedback: `$\\frac{1}{2} \\cdot 8 \\cdot 10 \\cdot \\sin\\gamma = 20\\sqrt{3} \\Rightarrow \\sin\\gamma = \\frac{\\sqrt{3}}{2}$, amelynek a $(0^\\circ;\\,180^\\circ)$ tartományban **két** megoldása van: $60^\\circ$ és $120^\\circ$.`,
      },
      {
        question: `Két hajó egyszerre indul ugyanabból a kikötőből, irányuk $120^\\circ$-os szöget zár be. Egy óra múlva az egyik $15\\text{ km}$-re, a másik $24\\text{ km}$-re van a kikötőtől. Melyik tétellel kapod meg a köztük lévő távolságot?`,
        options: ['Szinusztétellel', 'Koszinusztétellel', 'Pitagorasz-tétellel'],
        correct: 1,
        feedback: `Két oldal ($15\\text{ km}$ és $24\\text{ km}$) és a közbezárt szög ($120^\\circ$) adott (OszO), tehát a **koszinusztétel** adja meg a harmadik oldalt.`,
      },
    ],
  },

  // ── 8. EMELT: A szinusztétel bizonyítása ───────────────────
  { type: 'section', title: 'A szinusztétel bizonyítása', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű érettségin két klasszikus bizonyítást is érdemes ismerni: az első (magassággal) gyorsan megadja az oldal–szinusz arányokat, a második (körülírt körrel) egyúttal a **$2R$** értéket is bizonyítja.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: '1. bizonyítás: a magasság kétféle felírásával',
    body: `Tekintsük az $ABC$ háromszög $C$ csúcsából induló $m_c$ magasságát ($T$ a talppont az $AB$ egyenesen):
- Ha $\\alpha$ és $\\beta$ is hegyesszög: az $ATC$ derékszögű háromszögből $m_c = b\\sin\\alpha$, a $BTC$ derékszögű háromszögből $m_c = a\\sin\\beta$.
- Ha pl. $\\alpha > 90^\\circ$: a külső szög $180^\\circ - \\alpha$, és $m_c = b\\sin(180^\\circ - \\alpha) = b\\sin\\alpha$ (mivel $\\sin(180^\\circ - \\alpha) = \\sin\\alpha$).
- Ha $\\alpha = 90^\\circ$: $m_c = b = b\\sin 90^\\circ$.

Mindhárom esetben $b\\sin\\alpha = a\\sin\\beta$, amiből $\\dfrac{a}{\\sin\\alpha} = \\dfrac{b}{\\sin\\beta}$. Az $m_a$ magassággal hasonlóan adódik a $\\dfrac{b}{\\sin\\beta} = \\dfrac{c}{\\sin\\gamma}$ egyenlőség. $\\blacksquare$`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: '2. bizonyítás: a körülírt kör és a 2R kapcsolat',
    body: `Rajzoljuk meg az $ABC$ háromszög $O$ középpontú, $R$ sugarú körülírt körét, és húzzuk be a $C$-ből induló $CA'$ átmérőt ($CA' = 2R$, lásd a 2. szakasz ábráját)!
- **Hegyesszögű eset ($\\alpha < 90^\\circ$):** a Thalész-tétel miatt $\\angle A'BC = 90^\\circ$. Az $A$ és $A'$ csúcsok ugyanarra a $BC$ ívre támaszkodó kerületi szögek, ezért $\\angle BA'C = \\alpha$. Az $A'BC$ derékszögű háromszögben $\\sin\\alpha = \\dfrac{a}{2R} \\Rightarrow \\dfrac{a}{\\sin\\alpha} = 2R$.
- **Derékszögű eset ($\\alpha = 90^\\circ$):** a $BC = a$ oldal maga az átmérő, $a = 2R = 2R\\sin 90^\\circ$.
- **Tompaszögű eset ($\\alpha > 90^\\circ$):** az $ABA'C$ húrnégyszög, ezért $\\angle BA'C = 180^\\circ - \\alpha$. Ekkor $\\sin(180^\\circ - \\alpha) = \\dfrac{a}{2R}$, és mivel $\\sin(180^\\circ - \\alpha) = \\sin\\alpha$, ismét $\\dfrac{a}{\\sin\\alpha} = 2R$ adódik. $\\blacksquare$`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Bizonyításnál ne felejtsd ki az esetszétválasztást!',
    body: `Az emelt szintű javítási útmutatóban külön pont jár azért, hogy a bizonyítás nem csak hegyesszögű háromszögre szól, hanem a **derék- és tompaszögű esetet** is rendezi (a $\\sin(180^\\circ - \\alpha) = \\sin\\alpha$ azonosságra hivatkozva).`,
  },

  // ── 9. EMELT: A koszinusztétel bizonyítása ─────────────────
  { type: 'section', title: 'A koszinusztétel bizonyítása', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `A koszinusztétel bizonyítása szintén a magasság behúzásán és a Pitagorasz-tételen alapul. Itt is elengedhetetlen a **három eset** (hegyes-, derék-, tompaszög) vizsgálata, mert tompaszög esetén a magasság talppontja az oldal meghosszabbítására esik.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CosineLawProof />,
    caption: 'Balra: $\\gamma < 90^\\circ$ esetén $TB = a - x$ és $x = b\\cos\\gamma$. Jobbra: $\\gamma > 90^\\circ$ esetén $TB = a + x$, de $x = b\\cos(180^\\circ - \\gamma) = -b\\cos\\gamma$.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A koszinusztétel bizonyítása (három eset)',
    body: `Bocsássunk merőlegest az $A$ csúcsból a $BC$ oldal egyenesére; talppontja $T$, hossza $m$, és legyen $CT = x$.

1. **$\\gamma < 90^\\circ$ (hegyesszög):** $T$ a $BC$ félegyenesen van (ha $\\beta$ tompa, $B$-n túl, de $(a - x)^2 = (x - a)^2$ miatt ugyanaz). Az $ATC$ háromszögből $m^2 + x^2 = b^2$ és $x = b\\cos\\gamma$. Az $ATB$ háromszögből:
$$
c^2 = m^2 + (a - x)^2 = (m^2 + x^2) + a^2 - 2ax = b^2 + a^2 - 2ab\\cos\\gamma.
$$
2. **$\\gamma = 90^\\circ$ (derékszög):** $\\cos 90^\\circ = 0$, a tétel $c^2 = a^2 + b^2$, ami a Pitagorasz-tétel.
3. **$\\gamma > 90^\\circ$ (tompaszög):** $T$ a $BC$ oldal $C$-n túli meghosszabbításán van, így $TB = a + x$. Az $ATC$ háromszögben a $C$-nél lévő szög $180^\\circ - \\gamma$, tehát $x = b\\cos(180^\\circ - \\gamma) = -b\\cos\\gamma$. Az $ATB$ háromszögből:
$$
c^2 = m^2 + (a + x)^2 = (m^2 + x^2) + a^2 + 2ax = b^2 + a^2 + 2a(-b\\cos\\gamma) = a^2 + b^2 - 2ab\\cos\\gamma. \\quad \\blacksquare
$$`,
  },

  // ── 10. EMELT: A szinusztétel kétértelmű esete ─────────────
  { type: 'section', title: 'A szinusztétel kétértelmű esete', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szint egyik legkedveltebb csapdája az **OOsz eset**: adott két oldal ($a$ és $b$) és az egyikkel szemközti szög ($\\alpha$). Ha $a < b$ és $\\alpha < 90^\\circ$, a $C$ csúcsból $a$ sugárral rajzolt körív **két pontban** is metszheti az $A$-ból induló félegyenest — vagyis **két különböző, nem egybevágó háromszög** is megfelel a feltételeknek!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <AmbiguousCaseFig />,
    caption: 'Amikor $b\\sin\\alpha < a < b$, a körív két pontban ($B_1$ és $B_2$) metszi az alapot: az egyik háromszögben $\\beta_1 < 90^\\circ$, a másikban $\\beta_2 = 180^\\circ - \\beta_1 > 90^\\circ$.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A megoldások száma az OOsz esetben (adott a, b, α)',
    body: `Számoljuk ki $\\sin\\beta = \\dfrac{b\\sin\\alpha}{a}$-t (vagy hasonlítsuk össze $a$-t az $m = b\\sin\\alpha$ magassággal):

- **Ha $\\alpha \\ge 90^\\circ$:**
  - $a \\le b \\Rightarrow$ **0 megoldás** (tompa- vagy derékszöggel szemben kell lennie a leghosszabb oldalnak);
  - $a > b \\Rightarrow$ **1 megoldás** ($\\beta$ biztosan hegyesszög).
- **Ha $\\alpha < 90^\\circ$:**
  - $a < b\\sin\\alpha$ (azaz $\\sin\\beta > 1$) $\\Rightarrow$ **0 megoldás**;
  - $a = b\\sin\\alpha$ (azaz $\\sin\\beta = 1$) $\\Rightarrow$ **1 megoldás** ($\\beta = 90^\\circ$, derékszögű háromszög);
  - $b\\sin\\alpha < a < b$ $\\Rightarrow$ **2 megoldás**: $\\beta_1$ (hegyes) és $\\beta_2 = 180^\\circ - \\beta_1$ (tompa);
  - $a \\ge b$ $\\Rightarrow$ **1 megoldás** (mivel $a \\ge b \\Rightarrow \\alpha \\ge \\beta$, tehát $\\beta$ biztosan hegyesszög, $\\beta_2$ esetén $\\alpha + \\beta_2 \\ge 180^\\circ$ lenne).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Gyors ellenőrzés: szögösszeg-próba!',
    body: `Nem kell bemagolni a táblázatot! Amikor szinusztételből kapsz egy hegyes $\\beta_1$ szöget, **mindig** írd fel a mellékszögét is: $\\beta_2 = 180^\\circ - \\beta_1$. Ezután nézd meg: **teljesül-e, hogy $\\alpha + \\beta_2 < 180^\\circ$?** Ha igen, a $\\beta_2$ is érvényes második háromszöget ad; ha nem, el kell vetni!`,
  },

  // ── 11. EMELT: Összetett sík- és térgeometriai számítások ──
  { type: 'section', title: 'Összetett sík- és térgeometriai számítások', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten a szinusz- és koszinusztétel gyakran más témakörökkel (húrnégyszögek, köré és beírt kör, térgeometriai síkmetszetek, másodfokú egyenletek) fonódik össze.`,
  },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Húrnégyszög koszinusztételes kapcsolata',
    body: `Egy $ABCD$ húrnégyszögben a szemközti szögek összege $180^\\circ$ ($\\alpha + \\gamma = 180^\\circ$), ezért:
$$
\\cos\\gamma = \\cos(180^\\circ - \\alpha) = -\\cos\\alpha \\quad \\text{és} \\quad \\sin\\gamma = \\sin\\alpha.
$$
Ha a $BD$ átló négyzetét mindkét részháromszögben felírjuk koszinusztétellel és egyenlővé tesszük, $\\cos\\alpha$ közvetlenül kiszámítható a négy oldalból!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Hasznos emelt szintű összefüggések',
    body: `- **Terület a körülírt kör sugarával:** a $\\sin\\gamma = \\frac{c}{2R}$ helyettesítéssel $T = \\dfrac{abc}{4R}$.
- **Terület a beírt kör sugarával:** $T = r \\cdot s$, ahol $s = \\frac{a + b + c}{2}$ a félkerület — így $T$-ből azonnal megvan $r = \\frac{T}{s}$.
- **Súlyvonal hossza:** ha a $c$ oldal $F$ felezőpontjához húzzuk az $s_c$ súlyvonalat, az $AFC$ és $BFC$ háromszögekben az $F$-nél lévő szögek mellékszögek ($\\cos\\varphi + \\cos(180^\\circ - \\varphi) = 0$), amiből $s_c^2 = \\frac{2a^2 + 2b^2 - c^2}{4}$.
- **Térgeometriai hajlásszögek:** gúlában két szomszédos oldallap hajlásszögét az oldallapok közös oldalélére állított két magasság és az alapátló által alkotott háromszögben koszinusztétellel számoljuk ki.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Koszinusztételből másodfokú egyenlet az ismeretlen oldalra',
    body: `Az OOsz esetben ($a$, $b$, $\\alpha$ adott, $c$-t keressük) a $c$-re felírt koszinusztétel ($a^2 = b^2 + c^2 - 2bc\\cos\\alpha$) közvetlenül **másodfokú egyenletet** ad $c$-re! A pozitív gyökök száma (0, 1 vagy 2) automatikusan megmutatja, hány különböző háromszög létezik — így sosem felejted el a második megoldást!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Egy háromszögben $b = 10\\text{ cm}$, $a = 6\\text{ cm}$, $\\alpha = 30^\\circ$. Hány különböző háromszög létezik ezekkel az adatokkal?`,
        levels: EMELT,
        options: ['0', '1', '2'],
        correct: 2,
        feedback: `A magasság $m = b\\sin\\alpha = 10 \\cdot 0{,}5 = 5\\text{ cm}$. Mivel $5 < a = 6 < 10 = b$, **két** különböző háromszög létezik!`,
      },
      {
        question: `Egy háromszögben $b = 10\\text{ cm}$, $a = 4\\text{ cm}$, $\\alpha = 30^\\circ$. Hány háromszög létezik?`,
        levels: EMELT,
        options: ['0', '1', '2'],
        correct: 0,
        feedback: `$\\sin\\beta = \\frac{10 \\cdot 0{,}5}{4} = 1{,}25 > 1$ (vagy $a = 4 < 5 = b\\sin\\alpha$), tehát **nem létezik** ilyen háromszög.`,
      },
      {
        question: `Egy háromszög oldalai $5$, $6$ és $7$, területe $6\\sqrt{6}$. Mennyi a körülírt kör $R$ sugara?`,
        levels: EMELT,
        options: ['$\\frac{35}{4\\sqrt{6}}$', '$\\frac{35}{\\sqrt{6}}$', '$\\frac{70}{\\sqrt{6}}$'],
        correct: 0,
        feedback: `$T = \\frac{abc}{4R} \\Rightarrow R = \\frac{5 \\cdot 6 \\cdot 7}{4 \\cdot 6\\sqrt{6}} = \\frac{35}{4\\sqrt{6}}$.`,
      },
      {
        question: `Egy húrnégyszögben $\\angle DAB = \\alpha$ és $\\angle BCD = \\gamma$. Ha $\\cos\\alpha = \\frac{1}{3}$, mennyi $\\cos\\gamma$?`,
        levels: EMELT,
        options: ['$\\frac{1}{3}$', '$-\\frac{1}{3}$', '$\\frac{2\\sqrt{2}}{3}$'],
        correct: 1,
        feedback: `Húrnégyszögben $\\alpha + \\gamma = 180^\\circ$, ezért $\\cos\\gamma = \\cos(180^\\circ - \\alpha) = -\\cos\\alpha = -\\frac{1}{3}$.`,
      },
    ],
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Jelölés:** az $A, B, C$ csúcsokkal szemben az $a, b, c$ oldalak és az $\\alpha, \\beta, \\gamma$ szögek állnak; $\\alpha + \\beta + \\gamma = 180^\\circ$.`,
      `**Szinusztétel:** $\\frac{a}{\\sin\\alpha} = \\frac{b}{\\sin\\beta} = \\frac{c}{\\sin\\gamma} = 2R$ ($R$ a körülírt kör sugara). Akkor használd, ha ismersz egy oldal–szög párt!`,
      `**Koszinusztétel:** $c^2 = a^2 + b^2 - 2ab\\cos\\gamma$, illetve $\\cos\\gamma = \\frac{a^2 + b^2 - c^2}{2ab}$. Akkor használd, ha OszO vagy OOO adott!`,
      `**Háromszög típusa** ($c$ a leghosszabb oldal): $a^2 + b^2 > c^2$ hegyes, $= c^2$ derék, $< c^2$ tompaszögű. Tompaszög koszinusza negatív!`,
      `**Területképlet:** $T = \\frac{1}{2}ab\\sin\\gamma$ (mindig két oldal és a **közbezárt** szög!). Paralelogramma: $T = ab\\sin\\alpha$; négyszög átlókkal: $T = \\frac{1}{2}ef\\sin\\varphi$.`,
      `**Négyszögek és szöveges feladatok:** húzz be olyan átlót, amely nem vágja ketté az ismert szögeket; közben ne kerekíts túl korán!`,
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Szinusztétel bizonyítása:** magassággal ($b\\sin\\alpha = a\\sin\\beta$) és a körülírt kör $2R$ átmérőjével (Thalész-tétel + kerületi szögek, mindhárom szögtípusra).`,
      `**Koszinusztétel bizonyítása:** magasság + Pitagorasz-tétel; tompaszögű esetben $x = -b\\cos\\gamma$ miatt ugyanaz a képlet adódik.`,
      `**Kétértelmű eset (OOsz):** ha $\\alpha < 90^\\circ$ és $b\\sin\\alpha < a < b$, **két** háromszög van ($\\beta_1$ és $\\beta_2 = 180^\\circ - \\beta_1$). Mindig végezd el az $\\alpha + \\beta_2 < 180^\\circ$ próbát (vagy oldd meg koszinusztétellel $c$-re)!`,
      `**Összetett képletek:** $T = \\frac{abc}{4R} = r \\cdot s$; húrnégyszögben $\\cos\\gamma = -\\cos\\alpha$; térgeometriában hajlásszögek kiszámítása belső háromszögben koszinusztétellel.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott közép- és emelt szintű példák, tipikus érettségi hibák és OH-pontozású vizsgafeladatok.`,
  },
];
