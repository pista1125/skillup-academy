import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  InflationRealWageDiagram,
  MarginVsMarkupDiagram,
  MultiplierChangeDiagram,
  PercentageTriangleDiagram,
  PercentVsPercentagePointDiagram,
  ReverseBaseDiagram,
  SuccessiveChangesDiagram,
  VatNetGrossDiagram,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 7.2 Százalékszámítás – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const szazalekszamitasTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `Középszinten a százalékszámítás az érettségi egyik leggyakoribb és legjobban pontozható témaköre: az **I. részben 2–4 pontos** alapfeladatként (árengedmény, ÁFA, százalékpont, visszaszámolás), a **II. részben pedig összetettebb gazdasági, statisztikai vagy hétköznapi szöveges feladatok** (többlépcsős akciók, költségvetés, népességváltozás) részeként szinte minden évben megjelenik. A biztos pontszerzés titka a **százalékszorzók** rutinszerű használata, a helyes **alap** azonosítása és a **százalék vs. százalékpont** megkülönböztetése.`,
    typicalTasks: [
      'Egy $24\\,000\\text{ Ft}$-os kabát árát $15\\%$-kal csökkentették. Mennyibe kerül most a kabát?',
      'Egy termék $27\\%$-os ÁFA-val növelt bruttó ára $38\\,100\\text{ Ft}$. Mennyi a termék nettó ára és mennyi az ÁFA összege?',
      'Egy áru árát először $20\\%$-kal megemelték, majd az új árat $15\\%$-kal csökkentették. Összességében hány százalékkal változott az ára?',
      'Egy bank a betéti kamatot $4\\%$-ról $5\\%$-ra emelte. Hány százalékponttal, illetve hány százalékkal nőtt a kamat?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű eszköztár biztos, hibátlan alkalmazása alapelvárás, és erre **összetett gazdasági modellek** épülnek: meg kell különböztetned az **árrést** és a **haszonkulcsot**, pontosan kell számolnod az **infláció és reálbér / reálkamat** hányadosképletével, elemezned kell **szorzatmennyiségek** (bevétel = ár $\\cdot$ mennyiség, terület, fogyasztás) együttes százalékos változását, valamint többlépcsős **árképzési, adózási és optimalizálási** szöveges feladatokat kell egyenlettel vagy egyenlőtlenséggel megoldanod.`,
    typicalTasks: [
      'Egy kereskedő $40\\%$-os haszonkulccsal áraz be egy terméket, majd $10\\%$-os akciót hirdet. Hány százalékos a tényleges árrése az akciós eladási árra vetítve?',
      'Egy dolgozó nominálbére egy év alatt $12\\%$-kal nőtt, miközben az infláció $8\\%$ volt. Hány százalékkal változott a reálbére?',
      'Egy színház $20\\%$-kal emelte a jegyárat, ami miatt a nézőszám $15\\%$-kal csökkent. Hány százalékkal változott az összbevétel?',
      'Egy $27\\%$-os ÁFA-körbe tartozó termék nettó beszerzési ára $16\\,000\\text{ Ft}$. Hány százalékos haszonkulcsot alkalmazzon a kereskedő, ha a $10\\%$-os akció után is legalább $25\\,400\\text{ Ft}$ bruttó bevételt szeretne?',
    ],
  },
  {
    type: 'text',
    body: `A **százalék** (latinul *per centum*, azaz „százból”) a hétköznapi és a gazdasági élet univerzális aránymértéke: minden mennyiséget $100$ egyenlő részre oszt, így eltérő nagyságrendű adatokat is azonnal összehasonlíthatóvá tesz. A matematikai háttér meglepően egyszerű: a százalékszámítás valójában **törtekkel és tizedes törtekkel való szorzás és osztás**.`,
  },

  // ── 1. Alap, százalékláb és százalékérték ──
  { type: 'section', title: 'Alap, százalékláb és százalékérték' },
  {
    type: 'definition',
    term: 'Százalék (1%)',
    body: `Egy mennyiség **$1\\%$-a** a mennyiség századrésze:

$$
1\\% = \\frac{1}{100} = 0{,}01, \\qquad p\\% = \\frac{p}{100}.
$$

Így például $25\\% = 0{,}25 = \\dfrac{1}{4}$, $50\\% = 0{,}5 = \\dfrac{1}{2}$, $100\\% = 1$, és $125\\% = 1{,}25$.`,
  },
  {
    type: 'definition',
    term: 'Alap, százalékláb, százalékérték',
    body: `Minden százalékszámítási feladatban három mennyiség kapcsolódik egymáshoz:

- **Alap ($A$):** az a kiindulási egész mennyiség, amelyhez viszonyítunk — ez mindig **$100\\%$**.
- **Százalékláb ($p$ vagy $p\\%$):** megmutatja, hány századrészét vesszük az alapnak.
- **Százalékérték ($\\acute{E}$):** az alap $p\\%$-ának megfelelő konkrét mennyiség.`,
  },
  {
    type: 'figure',
    figure: <PercentageTriangleDiagram />,
    caption: 'Az alap ($A$), a százalékláb ($p\\%$) és a százalékérték ($\\acute{E}$) háromszöge: a három alapképlet egy pillantásra.',
  },
  {
    type: 'rule',
    title: 'A százalékszámítás három alapképlete',
    body: `Az alapösszefüggés $\\acute{E} = A \\cdot \\dfrac{p}{100}$, ebből a másik két mennyiség azonnal kifejezhető:

$$
\\acute{E} = A \\cdot \\frac{p}{100} \\qquad\\Longleftrightarrow\\qquad A = \\frac{\\acute{E}}{p / 100} = \\frac{\\acute{E} \\cdot 100}{p} \\qquad\\Longleftrightarrow\\qquad p\\% = \\frac{\\acute{E}}{A} \\cdot 100\\%.
$$

**Példa:** Ha $A = 250\\text{ Ft}$ és $p = 20$, akkor $\\acute{E} = 250 \\cdot 0{,}20 = 50\\text{ Ft}$.`,
  },
  {
    type: 'tip',
    title: 'Hogyan találd meg biztosan az alapot?',
    body: `A szöveges feladatokban az alap mindig az a mennyiség, amelyhez **viszonyítunk**. Figyelj a magyar toldalékokra: „a **fizetésének** $15\\%$-a”, „a **tavalyi ár** $120\\%$-a”, „a **diákok** hány százaléka” — a birtokos szerkezetben vagy a **„-nál / -nél”** viszonyításban álló mennyiség a $100\\%$-os alap!`,
  },

  // ── 2. Százalékos növekedés és csökkenés szorzóval ──
  { type: 'section', title: 'Százalékos növekedés és csökkenés szorzóval' },
  {
    type: 'text',
    body: `Ha egy mennyiség $p\\%$-kal megváltozik, nem érdemes két lépésben számolni (előbb kiszámítani a $p\\%$-ot, majd hozzáadni vagy kivonni). Az érettségin sokkal gyorsabb, tisztább és kevesebb hibalehetőséget ad a **százalékszorzó** ($q$) használata.`,
  },
  {
    type: 'rule',
    title: 'Százalékszorzó növekedéshez és csökkenéshez',
    body: `Ha az $A$ alap $p\\%$-kal változik, az új $U$ értéket egyetlen szorzással kapjuk:

- **$p\\%$-os növekedés:** $U = A \\cdot \\left(1 + \\dfrac{p}{100}\\right)$, a szorzó $q = 1 + \\dfrac{p}{100} > 1$.
- **$p\\%$-os csökkenés:** $U = A \\cdot \\left(1 - \\dfrac{p}{100}\\right)$, a szorzó $q = 1 - \\dfrac{p}{100} < 1$.

Gyakori szorzók fejből: $+10\\% \\to 1{,}1$; $+25\\% \\to 1{,}25$; $+27\\% \\to 1{,}27$; $+100\\% \\to 2$ (kétszerezés!); $-15\\% \\to 0{,}85$; $-30\\% \\to 0{,}7$; $-50\\% \\to 0{,}5$ (felezés!).`,
  },
  {
    type: 'figure',
    figure: <MultiplierChangeDiagram />,
    caption: 'A $+20\\%$-os növelés szorzója $1{,}20$, a $-20\\%$-os csökkentés szorzója $0{,}80$.',
  },
  {
    type: 'tip',
    title: 'Szorzó leolvasása fordítva',
    body: `Ha egy számítás végén azt kapod, hogy az új érték $U = 1{,}34 \\cdot A$, akkor a változás $(1{,}34 - 1) \\cdot 100\\% = +34\\%$. Ha $U = 0{,}72 \\cdot A$, akkor $(0{,}72 - 1) \\cdot 100\\% = -28\\%$, vagyis $28\\%$-os csökkenés történt. Ha pedig $U = 2{,}5 \\cdot A$, az $+150\\%$-os növekedést jelent (nem $+250\\%$-ot!).`,
  },

  // ── 3. Visszaszámolás az eredeti alapra ──
  { type: 'section', title: 'Visszaszámolás az eredeti alapra' },
  {
    type: 'text',
    body: `Az érettségi egyik klasszikus feladata, amikor már a **megváltozott (emelt vagy akciós) értéket** ismerjük, és az **eredeti (100%-os) alapra** kell visszaszámolni. Ilyenkor a szorzás fordítottját, vagyis **osztást** kell végezni a szorzóval.`,
  },
  {
    type: 'rule',
    title: 'Visszaszámolás emelés vagy engedmény után',
    body: `Ha az $A$ eredeti érték $q$ szorzóval változott $U$-ra (tehát $U = A \\cdot q$), akkor az eredeti alap:

$$
A = \\frac{U}{q}.
$$

- **$p\\%$-os emelés után:** $A = \\dfrac{U}{1 + p/100}$ (például $+27\\%$ után osztunk $1{,}27$-tel).
- **$p\\%$-os csökkentés után:** $A = \\dfrac{U}{1 - p/100}$ (például $-20\\%$ után osztunk $0{,}80$-nal).`,
  },
  {
    type: 'figure',
    figure: <ReverseBaseDiagram />,
    caption: 'Emelés után az eredeti árhoz osztással jutunk vissza: a $+27\\%$ ellentett művelete a $: 1{,}27$, NEM a $-27\\%$!',
  },
  {
    type: 'tip',
    title: 'Mindig ellenőrizz visszaszorzással!',
    body: `Miután kiszámoltad az eredeti árat, **szorozd vissza** fejben vagy számológéppel a szorzóval! Ha $12\\,700 / 1{,}27 = 10\\,000$, akkor $10\\,000 \\cdot 1{,}27 = 12\\,700$ — biztosan jó! Ha valaki tévesen $12\\,700 \\cdot 0{,}73 = 9\\,271$-et számolt, a visszaszorzás ($9\\,271 \\cdot 1{,}27 = 11\\,774{,}17 \\ne 12\\,700$) azonnal lebuktatja a hibát.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Egy cipőt $20\\%$-os árengedménnyel $19\\,200\\text{ Ft}$-ért adnak. Mennyi volt az eredeti ára?',
        options: ['$23\\,040\\text{ Ft}$', '$24\\,000\\text{ Ft}$', '$22\\,800\\text{ Ft}$', '$15\\,360\\text{ Ft}$'],
        correct: 1,
        feedback: 'A $20\\%$-os engedmény szorzója $0{,}80$, így az eredeti ár $19\\,200 / 0{,}80 = 24\\,000\\text{ Ft}$. (A $19\\,200 \\cdot 1{,}20 = 23\\,040$ hibás lenne, mert a $20\\%$-ot az eredeti árból vonták le!)',
      },
      {
        question: 'Egy színházjegy ára $15\\%$-kal emelkedett, így most $6\\,900\\text{ Ft}$. Mennyibe került az emelés előtt?',
        options: ['$5\\,865\\text{ Ft}$', '$6\\,000\\text{ Ft}$', '$5\\,900\\text{ Ft}$', '$6\\,150\\text{ Ft}$'],
        correct: 1,
        feedback: 'A $+15\\%$ szorzója $1{,}15$, ezért az eredeti ár $6\\,900 / 1{,}15 = 6\\,000\\text{ Ft}$.',
      },
      {
        question: 'Egy osztály $32$ tanulójából $24$-en választották az angol nyelvet. A tanulók hány százaléka tanul angolt?',
        options: ['$66{,}7\\%$', '$72\\%$', '$75\\%$', '$80\\%$'],
        correct: 2,
        feedback: 'A százalékláb $p\\% = \\dfrac{24}{32} \\cdot 100\\% = \\dfrac{3}{4} \\cdot 100\\% = 75\\%$.',
      },
    ],
  },

  // ── 4. Egymás utáni százalékos változások ──
  { type: 'section', title: 'Egymás utáni százalékos változások' },
  {
    type: 'text',
    body: `Ha egy mennyiség többször egymás után változik megadott százalékokkal (például nyári áremelés, majd őszi akció, vagy két egymást követő év inflációja), a második változás **már az új, megváltozott értékre** vonatkozik — ezért a százalékokat **nem szabad összeadni**!`,
  },
  {
    type: 'rule',
    title: 'Szorzók láncszabálya egymás utáni változásoknál',
    body: `Ha egy $A$ mennyiség egymás után $q_1, q_2, \\dots, q_n$ szorzókkal változik, akkor a végső érték:

$$
U = A \\cdot q_1 \\cdot q_2 \\cdots q_n, \\qquad q_{\\text{összes}} = q_1 \\cdot q_2 \\cdots q_n.
$$

Az összesített százalékos változás:

$$
p_{\\text{összes}}\\% = (q_{\\text{összes}} - 1) \\cdot 100\\%.
$$

**Különleges eset:** ha $+p\\%$ után $-p\\%$ következik, akkor $q_{\\text{összes}} = \\left(1 + \\dfrac{p}{100}\\right)\\left(1 - \\dfrac{p}{100}\\right) = 1 - \\left(\\dfrac{p}{100}\\right)^2 < 1$, vagyis az eredmény **mindig kisebb** lesz az eredetinél!`,
  },
  {
    type: 'figure',
    figure: <SuccessiveChangesDiagram />,
    caption: 'A $+20\\%$, majd $-20\\%$ nem adja vissza az eredeti árat: $1{,}20 \\cdot 0{,}80 = 0{,}96$, azaz összesen $-4\\%$.',
  },
  {
    type: 'tip',
    title: 'A sorrend felcserélhető!',
    body: `Mivel a szorzás kommutatív ($q_1 \\cdot q_2 = q_2 \\cdot q_1$), teljesen mindegy, hogy előbb emelnek $20\\%$-kal és aztán adnak $15\\%$ kedvezményt, vagy fordítva: $1{,}20 \\cdot 0{,}85 = 0{,}85 \\cdot 1{,}20 = 1{,}02$, tehát mindkét sorrendben $+2\\%$ a végeredmény.`,
  },

  // ── 5. Százalék és százalékpont különbsége ──
  { type: 'section', title: 'Százalék és százalékpont különbsége' },
  {
    type: 'definition',
    term: 'Százalékpont (pp)',
    body: `A **százalékpont** két százalékban megadott adat **abszolút különbsége**. Ha egy arány $p_1\\%$-ról $p_2\\%$-ra változik, akkor a változás:

$$
\\Delta = p_2 - p_1 \\text{ százalékpont}.
$$

Ezzel szemben a **relatív (százalékos) változás** azt mutatja meg, hogy a régi arány hány százalékával nőtt vagy csökkent az érték:

$$
p_{\\text{rel}}\\% = \\frac{p_2 - p_1}{p_1} \\cdot 100\\%.
$$`,
  },
  {
    type: 'figure',
    figure: <PercentVsPercentagePointDiagram />,
    caption: 'Ugyanaz a $10\\% \\to 15\\%$ emelkedés kétféleképpen: $+5$ százalékpont, de $+50\\%$ relatív növekedés.',
  },
  {
    type: 'rule',
    title: 'Mikor melyiket használd?',
    body: `Mindig a kérdés pontos megfogalmazása dönt:

- „Hány **százalékponttal** nőtt a kamat / szavazati arány / munkanélküliség?” $\\implies$ **kivonás**: $p_2 - p_1$.
- „Hány **százalékkal** nőtt a kamat / szavazati arány?” $\\implies$ **hányados**: $\\dfrac{p_2 - p_1}{p_1} \\cdot 100\\%$.

**Példa:** Ha egy párt támogatottsága $8\\%$-ról $10\\%$-ra nő, az $+2$ **százalékpont**, de $\\dfrac{10 - 8}{8} = 0{,}25 = +25\\%$ **százalékos** növekedés.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Egy termék árát kétszer egymás után $10\\%$-kal megemelték. Összesen hány százalékkal drágult?',
        options: ['$20\\%$-kal', '$21\\%$-kal', '$19\\%$-kal', '$22\\%$-kal'],
        correct: 1,
        feedback: 'A két szorzó szorzata $1{,}10 \\cdot 1{,}10 = 1{,}21$, ami $+21\\%$-os drágulás.',
      },
      {
        question: 'Egy bank $5\\%$-ról $4\\%$-ra csökkentette a hitelkamatot. Hány százalékponttal, illetve hány százalékkal csökkent a kamat?',
        options: [
          '$1$ százalékponttal, illetve $20\\%$-kal',
          '$1$ százalékponttal, illetve $25\\%$-kal',
          '$20$ százalékponttal, illetve $1\\%$-kal',
          '$1$ százalékponttal, illetve $1\\%$-kal',
        ],
        correct: 0,
        feedback: 'Különbség: $5 - 4 = 1$ százalékpont. Relatív csökkenés: $\\dfrac{5 - 4}{5} = \\dfrac{1}{5} = 20\\%$.',
      },
      {
        question: 'Egy ruha árát először $25\\%$-kal csökkentették, majd $25\\%$-kal megemelték. Hogyan viszonyul a végső ár az eredetihez?',
        options: [
          'Megegyezik az eredetivel',
          '$6{,}25\\%$-kal kisebb',
          '$6{,}25\\%$-kal nagyobb',
          '$5\\%$-kal kisebb',
        ],
        correct: 1,
        feedback: '$0{,}75 \\cdot 1{,}25 = 0{,}9375$, tehát $(0{,}9375 - 1) \\cdot 100\\% = -6{,}25\\%$, vagyis $6{,}25\\%$-kal kisebb.',
      },
    ],
  },

  // ── 6. ÁFA, nettó és bruttó ár, árengedmény ──
  { type: 'section', title: 'ÁFA, nettó és bruttó ár, árengedmény' },
  {
    type: 'definition',
    term: 'Nettó ár, ÁFA és bruttó ár',
    body: `Az **általános forgalmi adó (ÁFA)** a termékek és szolgáltatások **nettó árára** (adó nélküli árára) rakódik rá. Magyarországon az általános ÁFA-kulcs **$27\\%$** (kedvezményes kulcsok: $18\\%$ és $5\\%$).

- **Nettó ár ($N$):** az adó nélküli ár ($100\\%$-os alap!).
- **ÁFA összege:** $N \\cdot \\dfrac{a}{100}$ (ahol $a\\%$ az ÁFA-kulcs).
- **Bruttó ár ($B$):** a fogyasztó által fizetett, ÁFA-val növelt ár.`,
  },
  {
    type: 'figure',
    figure: <VatNetGrossDiagram />,
    caption: 'A $27\\%$-os ÁFA a nettó árra vetül, ezért a bruttó ár ÁFA-tartalma $\\dfrac{27}{127} \\approx 21{,}26\\%$.',
  },
  {
    type: 'rule',
    title: 'ÁFA-átváltási képletek',
    body: `Ha az ÁFA-kulcs $a\\%$ (leggyakrabban $a = 27$), akkor:

$$
B = N \\cdot \\left(1 + \\frac{a}{100}\\right), \\qquad N = \\frac{B}{1 + a/100}, \\qquad \\text{ÁFA} = B - N.
$$

A $27\\%$-os kulcsnál: $B = 1{,}27 \\cdot N$, visszafelé $N = \\dfrac{B}{1{,}27}$, és a bruttó ár ÁFA-tartalma $\\dfrac{27}{127} \\approx 21{,}26\\%$ (tehát a bruttó árnak **nem $27\\%$-a** az ÁFA!).`,
  },
  {
    type: 'rule',
    title: 'Árengedmény és kombinált akciók',
    body: `Kereskedelmi akcióknál gyakran több kedvezmény is találkozik:

- **Egymásra épülő (többlépcsős) engedmény** (pl. „$-20\\%$, majd a pénztárnál még $-10\\%$”): a szorzók szorzódnak, $q = 0{,}80 \\cdot 0{,}90 = 0{,}72$, vagyis összesen **$28\\%$** engedmény (nem $30\\%$!).
- **Mennyiségi akció** (pl. „3-at fizet, 4-et kap”): $4$ darabért $3$ darab árát fizetjük, így egy darab ára $\\dfrac{3}{4} = 0{,}75$-szöröse az eredetinek, ami **$25\\%$-os** engedménynek felel meg.`,
  },
  {
    type: 'tip',
    title: 'Melyik a kedvezőbb: ÁFA-csökkentés vagy ugyanakkora engedmény?',
    body: `Ha egy $27\\%$-os ÁFA-s termékre „elengedik az ÁFA-t” (vagyis nettó áron adják el), az valójában $\\dfrac{27}{127} \\approx 21{,}26\\%$-os árengedményt jelent a bruttó árból — tehát egy valódi $25\\%$-os bolti akció még ennél is olcsóbb!`,
  },

  // ── 7. Összehasonlítás: hány százalékkal több vagy kevesebb? ──
  { type: 'section', title: 'Összehasonlítás: hány százalékkal több vagy kevesebb?' },
  {
    type: 'text',
    body: `Két mennyiség ($X$ és $Y$) összehasonlításakor az érettségi egyik legkedveltebb csapdája az **aszimmetria**: attól, hogy $A$ bizonyos százalékkal nagyobb $B$-nél, $B$ **nem ugyanannyi százalékkal** kisebb $A$-nál! Az ok egyszerű: a két kérdésben **más az alap**.`,
  },
  {
    type: 'rule',
    title: 'Két mennyiség százalékos összehasonlítása',
    body: `Legyen $A > B > 0$.

- Hány százalékkal **nagyobb $A$, mint $B$**? (Itt a „mint $B$” / „$B$-nél” miatt **$B$ az alap**!)
  $$
  p_1\\% = \\frac{A - B}{B} \\cdot 100\\%.
  $$
- Hány százalékkal **kisebb $B$, mint $A$**? (Itt a „mint $A$” / „$A$-nál” miatt **$A$ az alap**!)
  $$
  p_2\\% = \\frac{A - B}{A} \\cdot 100\\%.
  $$

**Példa:** $A = 125$ és $B = 100$. Ekkor $A$ pont $25\\%$-kal nagyobb $B$-nél ($\\frac{25}{100} = 25\\%$), de $B$ csak $\\dfrac{25}{125} = 20\\%$-kal kisebb $A$-nál!`,
  },
  {
    type: 'tip',
    title: 'Gyors képlet az oda-vissza átváltáshoz',
    body: `Ha $A$ pontosan $p\\%$-kal nagyobb $B$-nél (tehát $A = (1 + r)B$, ahol $r = p/100$), akkor $B$ pontosan $\\dfrac{r}{1 + r} \\cdot 100\\%$-kal kisebb $A$-nál. Például: $+25\\% \\leftrightarrow -20\\%$, $+50\\% \\leftrightarrow -33{,}3\\%$, $+100\\% \\leftrightarrow -50\\%$.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Egy laptop $27\\%$-os ÁFA-val növelt bruttó ára $254\\,000\\text{ Ft}$. Mennyi az ÁFA összege?',
        options: ['$68\\,580\\text{ Ft}$', '$54\\,000\\text{ Ft}$', '$50\\,800\\text{ Ft}$', '$60\\,000\\text{ Ft}$'],
        correct: 1,
        feedback: 'A nettó ár $254\\,000 / 1{,}27 = 200\\,000\\text{ Ft}$, így az ÁFA összege $254\\,000 - 200\\,000 = 54\\,000\\text{ Ft}$.',
      },
      {
        question: 'Egy boltban „4-et fizet, 5-öt kap” akció van. Hány százalékos árengedménynek felel ez meg?',
        options: ['$25\\%$', '$20\\%$', '$15\\%$', '$80\\%$'],
        correct: 1,
        feedback: '$5$ darabért $4$ darab árát fizetjük, tehát egy darabra $\\dfrac{4}{5} = 0{,}80$-szoros ár jut: ez $20\\%$-os engedmény.',
      },
      {
        question: 'Péter fizetése $25\\%$-kal több, mint Anna fizetése. Hány százalékkal kevesebb Anna fizetése Péterénél?',
        options: ['$25\\%$-kal', '$20\\%$-kal', '$33{,}3\\%$-kal', '$15\\%$-kal'],
        correct: 1,
        feedback: 'Ha Anna fizetése $100$ egység, Péteré $125$. A különbség $25$, ami Péter fizetésének $\\dfrac{25}{125} = 0{,}20 = 20\\%$-a.',
      },
    ],
  },

  // ── 8. Árrés és haszonkulcs a kereskedelemben (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Árrés és haszonkulcs a kereskedelemben' },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű gazdasági szöveges feladatokban gyakran szerepel a kereskedelmi árképzés két kulcsfogalma: a **haszonkulcs** és az **árrés**. Mindkettő ugyanazt a forintban mért hasznot ($H = E - B$) fejezi ki százalékban, de **különböző alapra** vetítve!`,
  },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Haszonkulcs és árrés',
    body: `Jelölje $B$ a (nettó) **beszerzési árat**, $E$ a (nettó) **eladási árat**, és $H = E - B$ az **árrés összegét (hasznot)**:

- **Haszonkulcs ($k$):** a haszon a **beszerzési ár** százalékában: $k = \\dfrac{E - B}{B} = \\dfrac{H}{B}$.
- **Árrés / árrésszázalék ($m$):** a haszon az **eladási ár** százalékában: $m = \\dfrac{E - B}{E} = \\dfrac{H}{E}$.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <MarginVsMarkupDiagram />,
    caption: 'Ugyanaz a $2\\,000\\text{ Ft}$ haszon $25\\%$-os haszonkulcsot ($2000/8000$), de csak $20\\%$-os árrést ($2000/10000$) jelent.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Átváltás haszonkulcs és árrés között',
    body: `Mivel $E = B(1 + k)$ és $B = E(1 - m)$, a két mutató egyértelműen kifejezhető egymásból (tizedes alakban):

$$
m = \\frac{k}{1 + k}, \\qquad k = \\frac{m}{1 - m}.
$$

Pozitív haszon esetén mindig $0 < m < 1$ (az árrés sosem érheti el a $100\\%$-ot, ha $B > 0$), míg a haszonkulcs lehet $100\\%$ fölötti is (pl. $k = 100\\% \\iff m = 50\\%$).`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'ÁFA-val együtt mindig nettóban számolj hasznot!',
    body: `Ha a feladatban beszerzési ár, eladási ár és ÁFA is szerepel, a kereskedő haszna a **nettó eladási ár** és a **nettó beszerzési ár** különbsége — az ÁFA ugyanis az államé, nem a kereskedő nyeresége.`,
  },

  // ── 9. Infláció, nominálbér és reálbér, reálkamat (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Infláció, nominálbér és reálbér, reálkamat' },
  {
    type: 'definition',
    levels: EMELT,
    term: 'Infláció, nominálbér és reálbér',
    body: `Az **infláció ($i$)** az árszínvonal százalékos emelkedése egy adott időszak (általában 1 év) alatt: ha az infláció $i$, akkor ugyanaz a fogyasztói kosár $(1 + i)$-szeresébe kerül.

- **Nominálbér:** a ténylegesen kézhez kapott forintösszeg (változása $r_{\\text{nom}}$).
- **Reálbér:** a bér **vásárlóereje** (hány fogyasztói kosár vehető belőle). Változását ($r_{\\text{reál}}$) a nominális szorzó és az inflációs szorzó hányadosa adja.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <InflationRealWageDiagram />,
    caption: 'A reálbér-szorzó a nominálbér-szorzó és az inflációs szorzó hányadosa (Fisher-összefüggés).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Fisher-összefüggés reálbérre és reálkamatra',
    body: `Ha a nominális növekedés (bér vagy kamat) $r_{\\text{nom}}$ és az infláció $i$ (tizedes alakban), akkor a pontos reálváltozás:

$$
1 + r_{\\text{reál}} = \\frac{1 + r_{\\text{nom}}}{1 + i} \\qquad\\Longrightarrow\\qquad r_{\\text{reál}} = \\frac{r_{\\text{nom}} - i}{1 + i}.
$$

**Következmény:**
- Ha $r_{\\text{nom}} > i$, a vásárlóerő nő ($r_{\\text{reál}} > 0$).
- Ha $r_{\\text{nom}} = i$, a reálbér változatlan ($r_{\\text{reál}} = 0$).
- Ha $r_{\\text{nom}} < i$, a reálbér csökken ($r_{\\text{reál}} < 0$), még akkor is, ha nominálisan nőtt a bér!`,
  },

  // ── 10. Százalékos változások szorzatmennyiségeknél (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Százalékos változások szorzatmennyiségeknél' },
  {
    type: 'text',
    levels: EMELT,
    body: `Sok gazdasági és geometriai feladatban egy mennyiség két másik **szorzataként** áll elő: például $\\text{Bevétel} = \\text{Ár} \\cdot \\text{Mennyiség}$, $\\text{Terület} = a \\cdot b$, vagy $\\text{Összköltség} = \\text{Fogyasztás} \\cdot \\text{Egységár}$. Ilyenkor a szorzók egyszerűen **összeszorzódnak**.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Szorzat és hányados százalékos változása',
    body: `Legyen $Z = X \\cdot Y$. Ha $X$ szorzója $q_X$, és $Y$ szorzója $q_Y$, akkor:

$$
Z_{\\text{új}} = (q_X \\cdot X) \\cdot (q_Y \\cdot Y) = (q_X \\cdot q_Y) \\cdot Z \\qquad\\Longrightarrow\\qquad q_Z = q_X \\cdot q_Y.
$$

Hányadosnál ($W = \\dfrac{X}{Y}$, pl. átlagár, egy főre jutó bevétel, reálbér):

$$
q_W = \\frac{q_X}{q_Y}.
$$

**Példa:** Ha a jegyár $+20\\%$-kal nő ($q_1 = 1{,}20$), a nézőszám $-15\\%$-kal csökken ($q_2 = 0{,}85$), akkor a bevétel szorzója $1{,}20 \\cdot 0{,}85 = 1{,}02$, tehát a bevétel **$2\\%$-kal nőtt**.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Százalékos változás megőrzése: mikor marad változatlan a szorzat?',
    body: `Ha $Z = X \\cdot Y$ értéke **nem változik** ($q_X \\cdot q_Y = 1$), akkor $q_Y = \\dfrac{1}{q_X}$. Például ha a benzin ára $+25\\%$-kal nő ($q_X = 1{,}25$), és ugyanannyit akarunk költeni rá, akkor a megvásárolt mennyiség szorzója $q_Y = \\dfrac{1}{1{,}25} = 0{,}80$, vagyis $20\\%$-kal kevesebb benzint tudunk venni.`,
  },

  // ── 11. Összetett, többlépcsős gazdasági és adózási modellek (EMELT) ──
  { type: 'section', levels: EMELT, title: 'Összetett, többlépcsős gazdasági és adózási modellek' },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szintű érettségi nagyfeladatokban (12–16 pont) a fenti eszközök együtt jelennek meg: például sávos adózás, bruttó-nettó bérkalkuláció, beszerzés–haszonkulcs–akció–ÁFA lánc, vagy több termék súlyozott átlagos árváltozása. A kulcs a **tiszta változóválasztás** és az **egységes szorzófelírás**.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Súlyozott százalékos változás (két csoport / két termék)',
    body: `Ha egy cég bevételének $w_1$ része az 1. termékből, $w_2 = 1 - w_1$ része a 2. termékből származik, és ezek szorzói $q_1$ és $q_2$, akkor a teljes bevétel szorzója a **súlyozott átlag**:

$$
q_{\\text{teljes}} = w_1 \\cdot q_1 + w_2 \\cdot q_2.
$$

**Fontos:** ha a két csoport nagysága eltérő, a teljes változás **nem** a két százalék egyszerű számtani közepe!`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Lépésről lépésre séma összetett gazdasági feladatokhoz',
    body: `1. **Válassz egyértelmű alapot** (gyakran $x$ vagy $100$ egység, ha csak százalékok szerepelnek).
2. **Különítsd el a nettó és bruttó értékeket** (ÁFA csak a végén vagy az elején, sose keverd össze a haszonnal!).
3. **Írd fel a szorzóláncot** időrendben, majd állíts fel egyenletet vagy egyenlőtlenséget a feltételre.
4. **Ellenőrizd a kerekítést és a mértékegységet** (Ft, %, százalékpont), és válaszolj teljes mondattal!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Egy kereskedő $60\\%$-os haszonkulccsal áraz be egy árut. Hány százalékos az árrése?',
        options: ['$60\\%$', '$37{,}5\\%$', '$40\\%$', '$33{,}3\\%$'],
        correct: 1,
        feedback: '$m = \\dfrac{k}{1 + k} = \\dfrac{0{,}60}{1{,}60} = \\dfrac{3}{8} = 0{,}375 = 37{,}5\\%$.',
      },
      {
        question: 'A nominálbér egy év alatt $20\\%$-kal emelkedett, az infláció $25\\%$ volt. Hány százalékkal változott a reálbér?',
        options: ['$-5\\%$', '$-4\\%$', '$+4\\%$', '$-6\\%$'],
        correct: 1,
        feedback: '$1 + r_{\\text{reál}} = \\dfrac{1{,}20}{1{,}25} = 0{,}96$, tehát $r_{\\text{reál}} = -4\\%$ (a reálbér $4\\%$-kal csökkent).',
      },
      {
        question: 'Egy téglalap hosszát $25\\%$-kal növeljük, szélességét $20\\%$-kal csökkentjük. Hogyan változik a területe?',
        options: [
          'Nem változik ($0\\%$)',
          '$5\\%$-kal nő',
          '$5\\%$-kal csökken',
          '$4\\%$-kal csökken',
        ],
        correct: 0,
        feedback: 'A terület szorzója $q_T = 1{,}25 \\cdot 0{,}80 = 1{,}00$, tehát a terület pontosan változatlan marad!',
      },
      {
        question: 'Egy bolt forgalmának $60\\%$-át adó részleg bevétele $10\\%$-kal nőtt, a maradék $40\\%$-ot adó részlegé $5\\%$-kal csökkent. Hány százalékkal változott az összforgalom?',
        options: ['$+2{,}5\\%$', '$+4\\%$', '$+5\\%$', '$+3\\%$'],
        correct: 1,
        feedback: 'Súlyozott szorzó: $0{,}60 \\cdot 1{,}10 + 0{,}40 \\cdot 0{,}95 = 0{,}66 + 0{,}38 = 1{,}04$, vagyis $+4\\%$-kal nőtt az összforgalom.',
      },
    ],
  },

  // ── Összefoglalás ──
  {
    type: 'summary',
    levels: KOZEP,
    items: [
      '**Alapképlet:** $\\acute{E} = A \\cdot \\dfrac{p}{100}$, az alap ($A$) mindig a $100\\%$, amelyhez viszonyítunk.',
      '**Százalékszorzó:** $+p\\% \\to q = 1 + p/100$; $-p\\% \\to q = 1 - p/100$.',
      '**Visszaszámolás:** az eredeti alap $A = U / q$ (soha ne vonj le vagy adj hozzá ugyanannyi százalékot az új értékből!).',
      '**Egymás utáni változások:** a szorzók szorzódnak ($q_{\\text{összes}} = q_1 \\cdot q_2 \\cdots q_n$), a sorrend felcserélhető.',
      '**Százalékpont vs. százalék:** a százalékpont különbség ($p_2 - p_1$), a százalékos változás relatív arány ($\\frac{p_2 - p_1}{p_1} \\cdot 100\\%$).',
      '**ÁFA:** $\\text{Bruttó} = 1{,}27 \\cdot \\text{Nettó}$, visszafelé $\\text{Nettó} = \\text{Bruttó} / 1{,}27$; a $27\\%$-os bruttó ár ÁFA-tartalma $\\approx 21{,}26\\%$.',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Alapok és szorzók:** minden növekedés, csökkenés, visszaszámolás és láncváltozás egyetlen szorzólánccal kezelhető ($U = A \\cdot q_1 \\cdots q_n$).',
      '**Haszonkulcs vs. árrés:** $k = \\dfrac{E - B}{B}$ (beszerzési alap), $m = \\dfrac{E - B}{E}$ (eladási alap), átváltás: $m = \\dfrac{k}{1 + k}$, $k = \\dfrac{m}{1 - m}$.',
      '**Infláció és reálérték:** $1 + r_{\\text{reál}} = \\dfrac{1 + r_{\\text{nom}}}{1 + i}$ (nagyobb számoknál a kivonás pontatlan!).',
      '**Szorzat- és hányadosmennyiségek:** $Z = X \\cdot Y \\implies q_Z = q_X \\cdot q_Y$; $W = X / Y \\implies q_W = q_X / q_Y$.',
      '**Súlyozott változás:** különböző méretű csoportoknál $q_{\\text{összes}} = w_1 q_1 + w_2 q_2$.',
      '**Összetett árképzés:** a hasznot mindig nettó árakból számold, az ÁFA-t külön lépésben kezeld!',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Most nézd át a **Kidolgozott feladatok** fület: 11 lépésenként levezetett mintapélda, 5 klasszikus érettségi csapda és 4 pontozott vizsgafeladat vár rád!',
  },
];
