import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  CompoundTimeline,
  GrowthVsDecayChart,
  HalfLifeDoublingChart,
  LogTimeSolveFigure,
  SimpleVsCompoundChart,
  SubAnnualCompoundingChart,
  TaxInflationWaterfall,
  TwoProcessesIntersection,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 7.3 Kamatos kamat, exponenciális növekedés és csökkenés – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const kamatosKamatTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A kamatos kamat és az exponenciális változás a középszintű érettségi **egyik leggyakoribb szöveges feladattípusa**. Az I. részben 2–4 pontos rövid feladatként jelenik meg (pl. egy autó értéke $n$ év múlva, vagy egy betét kamattényezője), a II. részben pedig szinte minden évben felbukkan egy 10–14 pontos gyakorlati feladatban: **banki lekötés, értékcsökkenés, népességváltozás, baktériumszaporodás vagy radioaktív bomlás**. A siker kulcsa négy készség: a helyes $q$ szorzó felírása, a $T_n = T_0 \\cdot q^n$ képlet biztos használata, a kezdőérték/kamatláb visszaszámítása, valamint az időtartam meghatározása **logaritmussal**.`,
    typicalTasks: [
      'Egy 800 000 Ft-os betétet évi 4,5%-os kamatos kamatra tesznek be 6 évre. Mennyi lesz a tőke a 6. év végén?',
      'Egy új autó ára 6,5 millió Ft, értéke évente 14%-kal csökken. Hány év múlva esik az értéke 3 millió Ft alá?',
      'Egy baktériumtenyészet egyedszáma 3 óránként megduplázódik. Hányszorosára nő 15 óra alatt?',
      'Egy település lakossága 5 év alatt 12 000 főről 14 600 főre nőtt. Átlagosan évente hány százalékkal gyarapodott?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű alapokra **valódi modellezési feladatok** épülnek. Gyakori a **két különböző exponenciális folyamat összehasonlítása** („mikor éri utol a kisebb, de gyorsabban növő populáció a másikat?”), az **éven belüli tőkésítés** (féléves, negyedéves, havi kamatozás és az **effektív éves kamatláb** kiszámítása), a **kamatadó és az infláció** együttes figyelembevétele (reálhozam), illetve a **szakaszosan változó kamatláb** vagy a logaritmusos egyenlőtlenségek precíz megoldása.`,
    typicalTasks: [
      'Hasonlítsd össze egy évi 6%-os éves tőkésítésű és egy évi 5,88%-os havi tőkésítésű betét effektív kamatlábát!',
      'Az A város lakossága 40 000 fő és évente 2,5%-kal nő; a B városé 55 000 fő és évente 1,2%-kal csökken. Hány év múlva előzi meg A lakossága B-ét?',
      'Egy betét bruttó éves kamata 7%, a kamatadó 15%, az éves infláció 4,5%. Mennyi a betét reálkamatlába?',
      'Egy befektetés az első 3 évben évi 5%-kal, a következő 4 évben évi 8%-kal kamatozik. Mekkora az átlagos éves hozama?',
    ],
  },
  {
    type: 'text',
    body: `A mindennapi életben rengeteg mennyiség változik úgy, hogy minden időegységben az **aktuális értékének adott százalékával** nő vagy csökken: a bankbetét kamata a kamattal növelt összegre is jár, a gépkocsi minden évben az aktuális értékének egy részét veszíti el, a sejtek osztódása az aktuális sejtszámmal arányos. Ezeket a folyamatokat közös néven **exponenciális változásnak** nevezzük, pénzügyi alakjuk pedig a **kamatos kamat**.`,
  },

  // ── 1. Egyszerű kamat és kamatos kamat ──────────────────────
  { type: 'section', title: 'Egyszerű kamat és kamatos kamat' },
  {
    type: 'definition',
    term: 'Egyszerű kamat és kamatos kamat',
    body: `Ha egy $T_0$ kezdőtőkét évi $p\\%$ kamatlábra helyezünk el:
- **Egyszerű kamatozáskor** minden évben csak az eredeti $T_0$ tőke után kapjuk meg a $T_0 \\cdot \\frac{p}{100}$ kamatot (a kamat nem kamatozik tovább). Így $n$ év után:
$$
T_n = T_0 \\cdot \\left(1 + n \\cdot \\frac{p}{100}\\right).
$$
- **Kamatos kamatozáskor** minden év végén a megtermelt kamatot hozzácsapják a tőkéhez (**tőkésítés**), és a következő évben már az így megnövelt összeg kamatozik tovább.`,
  },
  {
    type: 'text',
    body: `Az első év végén a két kamatozási mód **pontosan ugyanannyit ad**: mindkettőnél $T_1 = T_0 \\cdot \\left(1 + \\frac{p}{100}\\right)$. A különbség a 2. évtől indul, és hosszabb távon drámaian megnő, mert az egyszerű kamat **lineárisan** (egyenes mentén), a kamatos kamat viszont **exponenciálisan** (egyre meredekebb görbe mentén) nő.`,
  },
  {
    type: 'figure',
    figure: <SimpleVsCompoundChart />,
    caption: '1 millió Ft betét évi 10%-os kamattal 15 éven át: egyszerű kamattal 2,50 millió Ft, kamatos kamattal 4,18 millió Ft gyűlik össze.',
  },
  {
    type: 'rule',
    title: 'Melyiket használjuk az érettségin?',
    body: `Ha egy feladat nem írja kifejezetten, hogy „egyszerű kamat” vagy „a kamatot minden év végén kiveszi”, akkor a többéves banki lekötéseknél és a „minden évben $p\\%$-kal nő/csökken” típusú szövegeknél **mindig kamatos kamattal** (exponenciális modellel) kell számolni.`,
  },
  {
    type: 'tip',
    title: 'Gyors becslés: a 72-es szabály',
    body: `Évi $p\\%$ kamatos kamat mellett egy tőke megduplázódási ideje jó közelítéssel $\\frac{72}{p}$ év (pl. $p = 6\\%$ esetén $\\frac{72}{6} = 12$ év, a pontos érték $11{,}90$ év; $p = 8\\%$ esetén $\\frac{72}{8} = 9$ év, a pontos érték $9{,}01$ év). Ez remek **ellenőrző eszköz** a számológépes eredményhez, de az érettségin a pontos logaritmusos számítást kell leírni.`,
  },

  // ── 2. A kamatos kamat képlete és a kamattényező ────────────
  { type: 'section', title: 'A kamatos kamat képlete és a kamattényező' },
  {
    type: 'definition',
    term: 'Kamattényező (növekedési faktor)',
    body: `Ha egy mennyiség egy időegység alatt $p\\%$-kal nő, akkor a következő időszak elején az előző érték $\\left(1 + \\frac{p}{100}\\right)$-szorosa lesz. Ezt a szorzót **kamattényezőnek** (vagy növekedési faktornak) nevezzük, jele $q$:
$$
q = 1 + \\frac{p}{100}.
$$
Például $p = 5\\%$ esetén $q = 1{,}05$; $p = 4{,}5\\%$ esetén $q = 1{,}045$; $p = 12\\%$ esetén $q = 1{,}12$.`,
  },
  {
    type: 'figure',
    figure: <CompoundTimeline />,
    caption: 'Minden év végén az aktuális tőkét $q$-val szorozzuk meg. Ez egy mértani sorozat: $n$ év elteltével pontosan $n$-szer szoroztunk $q$-val.',
  },
  {
    type: 'rule',
    title: 'A kamatos kamat alapképlete',
    body: `Ha a kezdőtőke $T_0$, az éves kamatláb $p\\%$, és $n$ éven át évente egyszer tőkésítenek, akkor az $n$. év végén a tőke:
$$
T_n = T_0 \\cdot \\left(1 + \\frac{p}{100}\\right)^n = T_0 \\cdot q^n.
$$
A $n$ év alatt összesen megtermelt **kamat** (nyereség) a végső és a kezdőtőke különbsége:
$$
K_n = T_n - T_0 = T_0 \\cdot (q^n - 1).
$$`,
  },
  {
    type: 'tip',
    title: 'Vigyázz az indexelésre!',
    body: `A mértani sorozatoknál az első tag $a_1$, ezért ott az $n$-edik tag $a_1 \\cdot q^{n-1}$. A kamatos kamatnál viszont a kezdőállapot a **0. év** ($T_0$), így 1 év múlva $T_1 = T_0 \\cdot q^1$, és $n$ év múlva a kitevő pontosan **$n$** (nem $n - 1$)! Mindig ellenőrizd, hány **tőkésítés (lépés)** történt a kezdő- és a végidőpont között.`,
  },

  // ── 3. Egyenletes százalékos növekedés és csökkenés ─────────
  { type: 'section', title: 'Egyenletes százalékos növekedés és csökkenés' },
  {
    type: 'rule',
    title: 'Növekedés és csökkenés szorzója',
    body: `Ugyanaz a $T_n = T_0 \\cdot q^n$ képlet ír le **minden** egyenletes százalékos változást (népesség, ár, értékcsökkenés, fertőzés, erdőállomány):
- **Évenkénti $p\\%$-os növekedésnél:** $q = 1 + \\dfrac{p}{100} > 1$.
- **Évenkénti $p\\%$-os csökkenésnél:** $q = 1 - \\dfrac{p}{100}$, ahol $0 < q < 1$ (ha $0 < p < 100$).

Például ha egy gép értéke évente $15\\%$-kal csökken, akkor minden évben az előző évi érték $85\\%$-a marad meg, tehát $q = 1 - 0{,}15 = 0{,}85$, és $n$ év múlva az érték $T_n = T_0 \\cdot 0{,}85^n$.`,
  },
  {
    type: 'figure',
    figure: <GrowthVsDecayChart />,
    caption: 'A $q > 1$ eset egyre gyorsuló növekedést, a $0 < q < 1$ eset egyre lassuló csökkenést ad. A csökkenő görbe megközelíti a $0$-t, de soha nem éri el.',
  },
  {
    type: 'rule',
    title: 'Összesített százalékos változás n lépés után',
    body: `A $q^n$ érték megmutatja, **hányszorosára** változott a kezdőérték $n$ lépés alatt:
- Ha $q^n > 1$, a teljes százalékos növekedés $(q^n - 1) \\cdot 100\\%$.
- Ha $q^n < 1$, a teljes százalékos csökkenés $(1 - q^n) \\cdot 100\\%$.

Fontos: a százalékos változások **nem adódnak össze**! Például két egymást követő $10\\%$-os növekedés $1{,}1^2 = 1{,}21$, azaz **$21\\%$-os** (nem $20\\%$-os) növekedés; két egymást követő $10\\%$-os csökkenés $0{,}9^2 = 0{,}81$, azaz **$19\\%$-os** (nem $20\\%$-os) csökkenés.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Mennyi lesz egy 200 000 Ft-os betét értéke 2 év múlva évi 5%-os kamatos kamattal?',
        options: ['220 000 Ft', '220 500 Ft', '210 000 Ft', '225 000 Ft'],
        correct: 1,
        feedback: 'Helyes! $200\\,000 \\cdot 1{,}05^2 = 200\\,000 \\cdot 1{,}1025 = 220\\,500$ Ft. A 220 000 Ft az egyszerű kamat eredménye lenne.',
      },
      {
        question: 'Egy telefon értéke évente 12%-kal csökken. Mennyi a hozzá tartozó $q$ szorzó?',
        options: ['$0{,}12$', '$1{,}12$', '$0{,}88$', '$-0{,}12$'],
        correct: 2,
        feedback: 'Minden évben $100\\% - 12\\% = 88\\%$ marad meg, tehát $q = 1 - 0{,}12 = 0{,}88$.',
      },
      {
        question: 'Mikor ad **pontosan ugyanakkora** összeget az egyszerű és a kamatos kamat (azonos $p > 0$ esetén)?',
        options: ['Soha', 'Az 1. év végén', 'A 2. év végén', 'Mindig, ha $p < 5\\%$'],
        correct: 1,
        feedback: '1 év alatt még nincs „kamatra járó kamat”, így $T_0(1 + 1 \\cdot p/100) = T_0(1 + p/100)^1$. A 2. évtől a kamatos kamat már mindig nagyobb.',
      },
    ],
  },

  // ── 4. Felezési idő és duplázódási idő ──────────────────────
  { type: 'section', title: 'Felezési idő és duplázódási idő' },
  {
    type: 'definition',
    term: 'Felezési idő és duplázódási idő',
    body: `Sok természettudományos folyamatot (radioaktív bomlás, gyógyszer kiürülése a szervezetből, baktériumok szaporodása) nem százalékkal, hanem a **felezési idővel** ($T_{1/2}$) vagy a **duplázódási idővel** ($T_2$) adnak meg:
- **Felezési idő ($T_{1/2}$):** az az időtartam, amely alatt a mennyiség pontosan a **felére** csökken.
- **Duplázódási idő ($T_2$):** az az időtartam, amely alatt a mennyiség pontosan a **kétszeresére** nő.`,
  },
  {
    type: 'figure',
    figure: <HalfLifeDoublingChart />,
    caption: 'Minden $T_{1/2}$ időtartam elteltével az aktuális mennyiség fele marad meg: $1 \\to \\frac{1}{2} \\to \\frac{1}{4} \\to \\frac{1}{8}$.',
  },
  {
    type: 'rule',
    title: 'Feleződési és duplázódási képlet',
    body: `Ha $N_0$ a kezdeti mennyiség, és $t$ idő telt el:
$$
\\text{Feleződés:} \\quad N(t) = N_0 \\cdot \\left(\\frac{1}{2}\\right)^{t / T_{1/2}} = N_0 \\cdot 2^{-t / T_{1/2}}
$$
$$
\\text{Duplázódás:} \\quad N(t) = N_0 \\cdot 2^{t / T_2}
$$
Figyelj rá, hogy $t$ és $T_{1/2}$ (illetve $T_2$) **ugyanabban a mértékegységben** legyen (mindkettő óra, nap vagy év)!`,
  },
  {
    type: 'tip',
    title: 'Átváltás százalékos változás és felezési idő között',
    body: `Ha $q$ az 1 időegységre jutó szorzó, akkor $T_{1/2}$ azt jelenti, hogy $q^{T_{1/2}} = \\frac{1}{2}$, vagyis $q = \\left(\\frac{1}{2}\\right)^{1 / T_{1/2}}$. Fordítva, ha ismerjük $q$-t, akkor a felezési idő $T_{1/2} = \\frac{\\lg 0{,}5}{\\lg q}$, a duplázódási idő pedig $T_2 = \\frac{\\lg 2}{\\lg q}$.`,
  },

  // ── 5. Kezdőérték és kamatláb visszaszámítása ───────────────
  { type: 'section', title: 'Kezdőérték és kamatláb visszaszámítása' },
  {
    type: 'rule',
    title: 'Kezdőérték (jelenérték) kiszámítása',
    body: `Ha ismerjük a $T_n$ végső értéket, a $q$ tényezőt és az $n$ időtartamot, akkor a $T_0$ kezdőértéket **osztással** (vagy negatív kitevővel) kapjuk meg:
$$
T_0 = \\frac{T_n}{q^n} = T_n \\cdot q^{-n}.
$$
Pénzügyekben ezt a jövőbeli összeg **jelenértékének** (diszkontált értékének) nevezik.`,
  },
  {
    type: 'rule',
    title: 'Kamatláb vagy átlagos éves változás meghatározása',
    body: `Ha adott a $T_0$ kezdőérték, a $T_n$ végső érték és az $n$ évek száma, akkor a $T_n = T_0 \\cdot q^n$ egyenletből előbb kifejezzük $q^n$-t, majd **$n$-edik gyököt** vonunk (mivel $q > 0$):
$$
q^n = \\frac{T_n}{T_0} \\quad \\Longrightarrow \\quad q = \\sqrt[n]{\\frac{T_n}{T_0}} = \\left(\\frac{T_n}{T_0}\\right)^{1/n}.
$$
Ebből az éves százalékos változás:
- ha $q > 1$: növekedés, $p = (q - 1) \\cdot 100\\%$;
- ha $q < 1$: csökkenés, $p = (1 - q) \\cdot 100\\%$.`,
  },
  {
    type: 'tip',
    title: 'Soha ne oszd el n-nel a teljes százalékos változást!',
    body: `Ha egy város lakossága 4 év alatt $20\\%$-kal nőtt, az éves növekedés **nem** $20\\% / 4 = 5\\%$, hanem $\\sqrt[4]{1{,}20} - 1 \\approx 4{,}66\\%$! A százalékos növekedések szorzódnak, ezért az átlaguk **mértani közép** ($n$-edik gyök), nem számtani közép.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Egy radioaktív anyag felezési ideje 6 óra. Mennyi marad 400 grammból 18 óra múlva?',
        options: ['133,3 g', '100 g', '50 g', '25 g'],
        correct: 2,
        feedback: '18 óra alatt $\\frac{18}{6} = 3$ felezési idő telik el, így $400 \\cdot \\left(\\frac{1}{2}\\right)^3 = \\frac{400}{8} = 50$ g marad.',
      },
      {
        question: 'Egy betét értéke 2 év alatt 100 000 Ft-ról 121 000 Ft-ra nőtt. Mennyi volt az éves kamatláb?',
        options: ['10%', '10,5%', '11%', '21%'],
        correct: 0,
        feedback: '$q^2 = \\frac{121\\,000}{100\\,000} = 1{,}21$, amiből $q = \\sqrt{1{,}21} = 1{,}1$, tehát $p = 10\\%$. (A 10,5% a hibás $21\\% / 2$ osztásból jönne.)',
      },
      {
        question: 'Egy betét 3 év alatt évi 10%-os kamattal 133 100 Ft-ra nőtt. Mennyi volt a kezdőtőke?',
        options: ['93 170 Ft', '100 000 Ft', '102 385 Ft', '110 000 Ft'],
        correct: 1,
        feedback: '$T_0 = \\frac{133\\,100}{1{,}1^3} = \\frac{133\\,100}{1{,}331} = 100\\,000$ Ft.',
      },
    ],
  },

  // ── 6. Az időtartam kiszámítása logaritmussal ───────────────
  { type: 'section', title: 'Az időtartam kiszámítása logaritmussal' },
  {
    type: 'text',
    body: `Az érettségi legfontosabb fordulata, amikor **az $n$ időtartam az ismeretlen**: „Hány év múlva éri el a tőke a 2 millió Ft-ot?” vagy „Hány év alatt duplázódik meg a népesség?”. Mivel az ismeretlen a **kitevőben** áll, exponenciális egyenletet kapunk, amelyet **logaritmussal** oldunk meg.`,
  },
  {
    type: 'figure',
    figure: <LogTimeSolveFigure />,
    caption: 'Évi 8%-os kamat mellett a tőke megduplázódása: $1{,}08^n = 2 \\Rightarrow n = \\frac{\\lg 2}{\\lg 1{,}08} \\approx 9{,}01$ év. Egész években a 10. év végére lépi túl a kétszeresét.',
  },
  {
    type: 'rule',
    title: 'Az időtartam logaritmusos képlete',
    body: `A $T_0 \\cdot q^n = T_n$ egyenlet megoldása (ahol $T_0, T_n > 0$ és $q > 0, q \\ne 1$):
1. Oszd el mindkét oldalt $T_0$-val: $\\quad q^n = \\dfrac{T_n}{T_0}$.
2. Vedd mindkét oldal tízes (vagy természetes) alapú logaritmusát: $\\quad n \\cdot \\lg q = \\lg\\!\\left(\\dfrac{T_n}{T_0}\\right)$.
3. Oszd el $\\lg q$-val:
$$
n = \\frac{\\lg\\!\\left(\\dfrac{T_n}{T_0}\\right)}{\\lg q} = \\frac{\\ln\\!\\left(\\dfrac{T_n}{T_0}\\right)}{\\ln q}.
$$
Mindegy, hogy $\\lg$-t (10-es alapút) vagy $\\ln$-t ($e$ alapút) használsz, a hányados **ugyanazt a számot** adja!`,
  },
  {
    type: 'tip',
    title: 'Ne keverd össze: lg(A) / lg(B) nem egyenlő lg(A / B)-vel!',
    body: `A leggyakoribb számológépes hiba, amikor valaki $\\frac{\\lg 2}{\\lg 1{,}08}$ helyett $\\lg\\!\\left(\\frac{2}{1{,}08}\\right)$-at üt be! A logaritmus hányadosa **nem** a hányados logaritmusa. Mindig külön számold ki (vagy zárójelezd) a számláló és a nevező logaritmusát.`,
  },

  // ── 7. Exponenciális egyenlőtlenségek és a relációfordítás ──
  { type: 'section', title: 'Exponenciális egyenlőtlenségek és a relációfordítás' },
  {
    type: 'text',
    body: `A gyakorlati feladatok többsége nem egyenlőséget, hanem **egyenlőtlenséget** kér: „Legalább hány egész év múlva haladja meg a tőke a 3 millió Ft-ot?” vagy „Hány év múlva csökken a gép értéke a fele alá?”. Ilyenkor életbevágó a $\\lg q$ előjelének figyelése!`,
  },
  {
    type: 'rule',
    title: 'A relációjel sorsa logaritmussal való osztáskor',
    body: `A $\\lg$ (és $\\ln$) függvény szigorúan növő, ezért mindkét oldal logaritmusának vétele **megtartja** a relációjelet. Viszont az utolsó lépésben **$\\lg q$-val osztunk**:
- **Növekedésnél ($q > 1$):** $\\lg q > 0$, tehát a relációjel **nem változik**!
  $$q^n > c \\iff n \\cdot \\lg q > \\lg c \\iff n > \\frac{\\lg c}{\\lg q}.$$
- **Csökkenésnél ($0 < q < 1$):** $\\lg q < 0$ (negatív szám!), tehát osztáskor a relációjel **megfordul**!
  $$q^n < c \\iff n \\cdot \\lg q < \\lg c \\iff n > \\frac{\\lg c}{\\lg q}.$$`,
  },
  {
    type: 'rule',
    title: 'Egész évekre kerekítés szöveges feladatokban',
    body: `Miután megkaptad az $n$ korlátját, **a relációjel alapján** dönts a kerekítésről, ne a szokásos matematikai kerekítés szabálya szerint:
- Ha $n > 6{,}14$ (vagy $n \\ge 6{,}14$) és $n$ egész év: a legkisebb megoldás **$n = 7$ év** (6 év még kevés!).
- Ha $n < 4{,}89$ és $n$ egész év: a legnagyobb megoldás **$n = 4$ év** (5 év már túl sok!).
- Mindig **ellenőrizz visszahelyettesítéssel** a két szomszédos egész évre ($n = 6$ és $n = 7$)!`,
  },
  {
    type: 'tip',
    title: 'A biztos módszer csökkenésnél: mindkét oldal reciproka',
    body: `Ha tartasz attól, hogy elfelejted megfordítani a relációjelet $0 < q < 1$ esetén, írd fel az egyenlőséget ($q^n = c$), számold ki belőle $n_0 = \\frac{\\lg c}{\\lg q}$-t, majd **józan ésszel és visszahelyettesítéssel** döntsd el, hogy $\\lfloor n_0 \\rfloor$ vagy $\\lceil n_0 \\rceil$ a jó válasz! A pontozási útmutató ezt is elfogadja, ha a két szomszédos egészre elvégzed az ellenőrzést.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Melyik kifejezés adja meg az $1{,}05^n = 2$ egyenlet megoldását?',
        options: ['$\\lg\\!\\left(\\frac{2}{1{,}05}\\right)$', '$\\frac{\\lg 2}{\\lg 1{,}05}$', '$\\frac{\\lg 1{,}05}{\\lg 2}$', '$\\frac{2}{1{,}05}$'],
        correct: 1,
        feedback: 'Helyes! Mindkét oldal logaritmusát véve $n \\cdot \\lg 1{,}05 = \\lg 2$, innen $n = \\frac{\\lg 2}{\\lg 1{,}05} \\approx 14{,}21$.',
      },
      {
        question: 'A $0{,}8^n < 0{,}5$ egyenlőtlenség megoldásakor mit kapunk $n$-re?',
        options: ['$n < \\frac{\\lg 0{,}5}{\\lg 0{,}8}$', '$n > \\frac{\\lg 0{,}5}{\\lg 0{,}8}$', '$n < \\frac{\\lg 0{,}8}{\\lg 0{,}5}$', '$n > 0{,}5 / 0{,}8$'],
        correct: 1,
        feedback: 'Mivel $0{,}8 < 1$, ezért $\\lg 0{,}8 \\approx -0{,}0969 < 0$. Negatív számmal osztva a $<$ jel $>$-re fordul!',
      },
      {
        question: 'Egy egyenlőtlenségből az jött ki, hogy $n > 6{,}14$, ahol $n$ a teljes évek száma. Mi a legkisebb megfelelő $n$?',
        options: ['6 év', '7 év', '6,14 év', '8 év'],
        correct: 1,
        feedback: 'A 6 még nem nagyobb 6,14-nél, ezért felfelé kell kerekíteni: legalább **7 év** kell.',
      },
      {
        question: 'Hány teljes évig marad még 1 millió Ft felett egy gép értéke, ha a feltételből $n < 4{,}82$ adódik?',
        options: ['Legfeljebb 4 évig', 'Legfeljebb 5 évig', 'Legalább 5 évig', 'Pontos 4,82 évig'],
        correct: 0,
        feedback: 'Az 5 már nem kisebb 4,82-nél, tehát az 5. év végére már 1 millió Ft alá esik; **4 évig** marad felette.',
      },
    ],
  },

  // ── 8. Éven belüli tőkésítés és effektív éves kamatláb (EMELT) ──
  { type: 'section', title: 'Éven belüli tőkésítés és effektív éves kamatláb', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `A valóságban a bankok gyakran **évente többször** (félévente, negyedévente vagy havonta) írják jóvá a kamatot, miközben a hirdetményben továbbra is a **névleges éves kamatlábat** ($p\\%$) adják meg. Ha egy évben $m$-szer tőkésítenek, akkor egy tőkésítési időszakra a névleges kamatláb $m$-ed része, azaz $\\frac{p}{m}\\%$ jut.`,
  },
  {
    type: 'rule',
    title: 'Éven belüli tőkésítés képlete',
    levels: EMELT,
    body: `Ha a névleges éves kamatláb $p\\%$, és évente $m$-szer tőkésítenek (pl. félévente $m = 2$, negyedévente $m = 4$, havonta $m = 12$), akkor $n$ év alatt összesen $m \\cdot n$ tőkésítés történik:
$$
T_n = T_0 \\cdot \\left(1 + \\frac{p}{100 \\cdot m}\\right)^{m \\cdot n}.
$$`,
  },
  {
    type: 'definition',
    term: 'Effektív éves kamatláb',
    levels: EMELT,
    body: `Az **effektív éves kamatláb** ($p_{\\text{eff}}$) az a tényleges éves kamatláb, amellyel évente egyszer tőkésítve pontosan ugyanakkora összeg jönne össze 1 év alatt, mint az $m$-szeri tőkésítéssel:
$$
1 + \\frac{p_{\\text{eff}}}{100} = \\left(1 + \\frac{p}{100 \\cdot m}\\right)^m \\quad \\Longrightarrow \\quad p_{\\text{eff}} = \\left[\\left(1 + \\frac{p}{100 \\cdot m}\\right)^m - 1\\right] \\cdot 100\\%.
$$
Különböző tőkésítési gyakoriságú ajánlatokat **mindig az effektív éves kamatláb alapján** szabad összehasonlítani!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <SubAnnualCompoundingChart />,
    caption: 'Ugyanaz a névleges évi 12%-os kamat gyakoribb tőkésítéssel magasabb effektív éves hozamot ad, mert a kamat év közben is kamatozik.',
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Folytonos kamatozás és az e szám',
    body: `Ha a tőkésítések száma ($m$) minden határon túl nő (napi, óránkénti, folytonos tőkésítés), akkor a $\\left(1 + \\frac{r}{m}\\right)^m$ kifejezés az $e^r$ értékhez tart (ahol $r = \\frac{p}{100}$ és $e \\approx 2{,}71828$). Például $12\\%$ névleges kamatnál a folytonos kamatozás effektív rátája $e^{0{,}12} - 1 \\approx 12{,}75\\%$ — ennél nagyobbra pusztán a gyakoribb tőkésítéssel nem lehet felvinni.`,
  },

  // ── 9. Két exponenciális folyamat összehasonlítása (EMELT) ──
  { type: 'section', title: 'Két exponenciális folyamat összehasonlítása és utolérése', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Tipikus emelt szintű modellezési feladat, amikor **két különböző kezdőértékű és különböző növekedési (vagy csökkenési) rátájú** folyamatot hasonlítunk össze: például két város lakosságát, két befektetési formát vagy egy növő és egy csökkenő állományt.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TwoProcessesIntersection />,
    caption: 'Az A folyamat kisebb értékről indul ($100$), de gyorsabban nő ($q_A = 1{,}12 > q_B = 1{,}05$), így $n^* \\approx 6{,}28$ év múlva utoléri B-t.',
  },
  {
    type: 'rule',
    title: 'Utolérési idő kiszámítása két folyamatnál',
    levels: EMELT,
    body: `Legyen az egyik folyamat $A(n) = A_0 \\cdot q_A^n$, a másik $B(n) = B_0 \\cdot q_B^n$ ($q_A \\ne q_B$). Az egyenlőség ($A(n) = B(n)$) megoldásához **rendezzük az egyik oldalra az $n$-edik hatványokat**, a másikra a konstansokat:
$$
A_0 \\cdot q_A^n = B_0 \\cdot q_B^n \\iff \\left(\\frac{q_A}{q_B}\\right)^n = \\frac{B_0}{A_0} \\iff n = \\frac{\\lg\\!\\left(\\dfrac{B_0}{A_0}\\right)}{\\lg\\!\\left(\\dfrac{q_A}{q_B}\\right)}.
$$
Ugyanígy egyenlőtlenségnél ($A(n) > B(n)$): ha $q_A > q_B$, akkor $\\frac{q_A}{q_B} > 1$, így $\\lg\\!\\left(\\frac{q_A}{q_B}\\right) > 0$, a relációjel **nem fordul meg**.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Mikor van egyáltalán metszéspont a jövőben (n > 0)?',
    body: `Csak akkor éri utol A a B-t a jövőben, ha a **kisebb kezdőértékű** folyamatnak **nagyobb a szorzója** (pl. $A_0 < B_0$ és $q_A > q_B$). Ha a kisebb kezdőértékű még lassabban is nő (vagy gyorsabban csökken), a képlet negatív $n$-t ad (a múltban találkoztak volna), a jövőben a különbség csak nő.`,
  },

  // ── 10. Kamatadó, infláció és reálhozam (EMELT) ─────────────
  { type: 'section', title: 'Kamatadó, infláció és reálhozam', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `A pénzügyi feladatokban a névleges kamat önmagában még nem mutatja meg, mennyivel nőtt a pénzünk **vásárlóereje**. Két tényező csökkenti a tényleges gyarapodást: a **kamatadó** (amelyet a megtermelt kamatból vonnak le) és az **infláció** (az árak általános emelkedése).`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <TaxInflationWaterfall />,
    caption: '1 millió Ft betét 8%-os bruttó kamattal: a 15%-os kamatadó 6,8%-ra csökkenti a nettó kamatot, az 5%-os infláció pedig $+1{,}71\\%$-os reálhozamra mérsékli a vásárlóerő növekedését.',
  },
  {
    type: 'rule',
    title: 'Kamatadó: éves levonás vs futamidő végi levonás',
    levels: EMELT,
    body: `Legyen az éves bruttó kamatláb $p\\%$, a kamatadó kulcsa $a\\%$ (Magyarországon sokszor $15\\%$):
- **Ha minden év végén levonják az adót a kamatból**, akkor a **nettó éves kamatláb** $p_{\\text{nettó}} = p \\cdot \\left(1 - \\dfrac{a}{100}\\right)$, így $n$ év után:
  $$T_{\\text{nettó}} = T_0 \\cdot \\left(1 + \\frac{p_{\\text{nettó}}}{100}\\right)^n.$$
- **Ha csak a futamidő végén vonják le az adót** a teljes $K_n = T_n - T_0$ kamatból, akkor:
  $$T_{\\text{nettó}} = T_0 + (T_n - T_0) \\cdot \\left(1 - \\frac{a}{100}\\right).$$
Mindig olvasd el pontosan a feladat szövegét, melyik esetről van szó! A futamidő végi adózás kedvezőbb a befektetőnek, mert közben az adó összege is kamatozik.`,
  },
  {
    type: 'rule',
    title: 'Infláció és reálkamatláb (Fisher-összefüggés)',
    levels: EMELT,
    body: `Ha a nettó éves kamatláb $p\\%$ (tényezője $q = 1 + \\frac{p}{100}$), az éves infláció pedig $i\\%$ (áremelkedési tényezője $q_{\\text{inf}} = 1 + \\frac{i}{100}$), akkor $n$ év múlva a pénz **reálértéke** (mai vásárlóereje):
$$
T_{\\text{reál}} = \\frac{T_n}{q_{\\text{inf}}^n} = T_0 \\cdot \\left(\\frac{q}{q_{\\text{inf}}}\\right)^n.
$$
Az éves **reálkamatláb** ($p_{\\text{reál}}$) tehát:
$$
1 + \\frac{p_{\\text{reál}}}{100} = \\frac{1 + \\dfrac{p}{100}}{1 + \\dfrac{i}{100}} \\quad \\Longrightarrow \\quad p_{\\text{reál}} = \\left(\\frac{q}{q_{\\text{inf}}} - 1\\right) \\cdot 100\\%.
$$
Fontos: a reálkamatláb **nem** egyszerűen $p - i$ (az csak kis százalékoknál jó közelítés), hanem a tényezők **hányadosából** adódik! Ha $p < i$, a reálkamatláb **negatív**, vagyis a pénz veszít a vásárlóerejéből.`,
  },

  // ── 11. Változó kamatláb és összetett modellezés (EMELT) ────
  { type: 'section', title: 'Változó kamatláb és összetett modellezés', levels: EMELT },
  {
    type: 'rule',
    title: 'Szakaszosan változó kamatláb és átlagos éves növekedés',
    levels: EMELT,
    body: `Ha egy befektetés $n_1$ évig $q_1$, majd $n_2$ évig $q_2$, végül $n_3$ évig $q_3$ tényezővel változik, akkor a végső érték a tényezők **szorzatával** számolható:
$$
T_{\\text{vég}} = T_0 \\cdot q_1^{n_1} \\cdot q_2^{n_2} \\cdot q_3^{n_3}.
$$
A teljes $N = n_1 + n_2 + n_3$ évre vonatkozó **átlagos (egyenértékű) éves tényező** a súlyozott mértani közép:
$$
q_{\\text{átl}} = \\sqrt[N]{q_1^{n_1} \\cdot q_2^{n_2} \\cdot q_3^{n_3}}.
$$
Érdemes megjegyezni, hogy a sorrend nem számít: ugyanazt a végső összeget kapjuk, ha előbb 3 évig 5%, majd 2 évig 8% a kamat, mintha fordítva történne (szorzás kommutativitása).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Közbenső betét- vagy pénzkivét kezelése',
    body: `Ha a futamidő közepén újabb összeget tesznek be (vagy vesznek ki), **bontsd szakaszokra** a folyamatot! Számold ki az egyenleget közvetlenül a befizetés/kivétel napjáig, add hozzá (vagy vond le) az összeget, majd az új egyenleggel folytasd a kamatoztatást. Alternatívaként minden egyes befizetést külön-külön is kamatoztathatsz a saját hátralévő idejére, és a végén összeadhatod őket (szuperpozíció).`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Egy betét névleges éves kamata 8%, féléves tőkésítéssel. Mennyi az 1 éves kamattényezője?',
        options: ['$1{,}08$', '$1{,}04^2 = 1{,}0816$', '$1{,}08^2 = 1{,}1664$', '$1{,}02^4$'],
        correct: 1,
        feedback: 'Féléves tőkésítésnél $m = 2$, így félévente $4\\%$ a kamat: $\\left(1 + \\frac{8}{200}\\right)^2 = 1{,}04^2 = 1{,}0816$, az effektív kamatláb $8{,}16\\%$.',
      },
      {
        question: 'Bruttó évi 10%-os kamat és 15%-os kamatadó (éves levonás) mellett mekkora a nettó éves kamatláb?',
        options: ['8,5%', '5%', '9,85%', '7,5%'],
        correct: 0,
        feedback: 'A kamat $15\\%$-át vonják le adóként, tehát a kamat $85\\%$-a marad meg: $10\\% \\cdot 0{,}85 = 8{,}5\\%$.',
      },
      {
        question: 'Ha a nettó éves kamatláb 8%, az éves infláció pedig szintén 8%, mennyi a reálkamatláb?',
        options: ['$+0{,}64\\%$', '$-0{,}64\\%$', '$0\\%$', '$+1\\%$'],
        correct: 2,
        feedback: '$\\frac{1{,}08}{1{,}08} - 1 = 1 - 1 = 0\\%$: a pénz pontosan megőrizte a vásárlóerejét.',
      },
    ],
  },

  // ── Összefoglalók és átvezetés ──────────────────────────────
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Kamatos kamat képlete:** $T_n = T_0 \\cdot q^n$, ahol $q = 1 + \\frac{p}{100}$ (növekedés) vagy $q = 1 - \\frac{p}{100}$ (csökkenés).',
      '**Felezési / duplázódási idő:** $N(t) = N_0 \\cdot (1/2)^{t / T_{1/2}}$, illetve $N(t) = N_0 \\cdot 2^{t / T_2}$.',
      '**Visszaszámítás:** kezdőérték $T_0 = \\frac{T_n}{q^n}$; átlagos éves tényező $q = \\sqrt[n]{T_n / T_0}$ (soha ne oszd el $n$-nel a százalékot!).',
      '**Időtartam logaritmussal:** $n = \\frac{\\lg(T_n / T_0)}{\\lg q}$. Egyenlőtlenségnél $0 < q < 1$ esetén $\\lg q < 0$, ezért osztáskor a **relációjel megfordul**!',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Alapképlet és időtartam:** $T_n = T_0 \\cdot q^n$, $q = \\sqrt[n]{T_n / T_0}$, $n = \\frac{\\lg(T_n / T_0)}{\\lg q}$ ($0 < q < 1$ esetén $\\lg q < 0$ miatti relációfordítás!).',
      '**Éven belüli tőkésítés ($m$-szer/év):** $T_n = T_0 \\cdot \\left(1 + \\frac{p}{100m}\\right)^{mn}$, effektív kamatláb $p_{\\text{eff}} = \\left[\\left(1 + \\frac{p}{100m}\\right)^m - 1\\right] \\cdot 100\\%$.',
      '**Két folyamat utolérése:** $A_0 q_A^n = B_0 q_B^n \\iff \\left(\\frac{q_A}{q_B}\\right)^n = \\frac{B_0}{A_0}$.',
      '**Kamatadó és reálhozam:** $p_{\\text{nettó}} = p(1 - a/100)$; reálkamatláb $1 + \\frac{p_{\\text{reál}}}{100} = \\frac{1 + p/100}{1 + i/100}$; szakaszos kamatozásnál a tényezők szorzódnak.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd meg a **Kidolgozott feladatok** fület: 11 lépésenként megoldott példa, 5 tipikus érettségi hiba és 4 pontozott érettségi feladat vár rád!',
  },
];
