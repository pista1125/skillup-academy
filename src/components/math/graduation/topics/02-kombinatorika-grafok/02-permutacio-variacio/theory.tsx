import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  AdjacentBlock,
  CircularTable,
  DecisionMatrix,
  GapPlacement,
  PermutationSlots,
  RepetitionAnagram,
  RepetitionVariationCode,
  VariationPodium,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 2.2 Permutáció és variáció – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const permutacioVariacioTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A permutáció és a variáció a középszintű érettségi **klasszikus számlálási feladatai**. Az I. részben 2–3 pontos rövid kérdésként jelennek meg (pl. hányféleképpen ülhet le 5 ember, hány 4-jegyű szám képezhető), a II. részben pedig **szöveges feladatokban** vagy valószínűségszámítási feladatok **összes/kedvező esetszámánál** találkozol velük. A legfontosabb készség annak eldöntése, hogy **minden elemet** sorba rendezünk-e, vagy csak **$k$ darabot** választunk ki, és **megengedett-e az ismétlés**.`,
    typicalTasks: [
      'Hányféle sorrendben állhat sorba 6 tanuló a büfénél?',
      'Hány különböző 6 betűs „szó” (anagramma) képezhető az ALMAFA szó betűiből?',
      'Egy 10 fős döntőben hányféleképpen alakulhat ki az 1., 2. és 3. helyezés?',
      'Hány olyan 4-jegyű szám képezhető a 0, 1, 2, 3, 4, 5 számjegyekből, amelyben minden számjegy különböző?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a képletek puszta használata kevés: **indokolnod** kell, miért érvényes a képlet (pl. miért osztunk $k_1!\\cdot k_2!$-szal ismétléses permutációnál, vagy miért $(n-1)!$ a körpermutáció), és **összetett feltételes sorbarendezéseket** kell megoldanod. Gyakori a **szomszédosság** (összekötözés), a **nem szomszédosság** (résekbe ültetés – ahol 3 elemnél a komplementer módszer már csapda!), a **körasztal** és a **számképzés oszthatósági feltétellel**.`,
    typicalTasks: [
      '4 fiú és 3 lány egy padra ül le. Hányféleképpen ülhetnek le úgy, hogy semelyik két lány ne kerüljön egymás mellé?',
      '6 barát egy körasztal köré ül. Hányféleképpen ülhetnek le, ha Anna és Béla egymás mellett szeretne ülni?',
      'Hány különböző 5-jegyű, 5-tel osztható szám képezhető a 0, 1, 2, 3, 4, 5 számjegyekből ismétlés nélkül?',
      'Igazold a szorzási szabály segítségével, hogy $n$ elem $k$-adosztályú ismétlés nélküli variációinak száma $\\frac{n!}{(n-k)!}$!',
    ],
  },
  {
    type: 'text',
    body: `A kombinatorika két alapkérdést tesz fel minden feladatnál: **számít-e a sorrend**, és **ismétlődhetnek-e az elemek**? Ebben az altémában minden olyan esetet végigveszünk, ahol **a sorrend számít**: ha az összes elemet sorba rendezzük, **permutációról**, ha $n$ elemből csak $k$ darabot választunk ki és rendezünk sorba, **variációról** beszélünk. (Amikor a sorrend *nem* számít, az a kombináció – a 2.3 altéma.)`,
  },

  // ── 1. Faktoriális és ismétlés nélküli permutáció ───────────
  { type: 'section', title: 'Faktoriális és ismétlés nélküli permutáció' },
  {
    type: 'text',
    body: `Képzeld el, hogy 5 különböző könyvet szeretnél egymás mellé feltenni egy polcra. A szorzási szabály (2.1 altéma) szerint haladjunk helyről helyre:
- az **1. helyre** mind az $5$ könyv közül választhatsz;
- a **2. helyre** a maradék $4$ közül;
- a **3. helyre** $3$, a **4. helyre** $2$, az **5. helyre** már csak $1$ könyv marad.

A sorrendek száma tehát $5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$. Ezt a szorzatot röviden **$5!$**-nak (ejtsd: *öt faktoriális*) jelöljük.`,
  },
  {
    type: 'figure',
    figure: <PermutationSlots />,
    caption: '5 különböző elem sorba rendezése: minden következő helyre eggyel kevesebb elem marad, így 5 · 4 · 3 · 2 · 1 = 5! = 120.',
  },
  {
    type: 'definition',
    term: 'Faktoriális és ismétlés nélküli permutáció',
    body: `Az első $n$ pozitív egész szám szorzatát **$n$ faktoriálisnak** nevezzük:

$$
n! = 1 \\cdot 2 \\cdot 3 \\cdots (n - 1) \\cdot n \\qquad (n \\in \\mathbb{N}^+), \\qquad \\text{és megállapodás szerint } 0! = 1.
$$

Az $n$ **különböző** elem összes lehetséges sorba rendezését az elemek **ismétlés nélküli permutációjának** nevezzük. Ezek száma:

$$
P_n = n!.
$$`,
  },
  {
    type: 'rule',
    title: 'Fontos faktoriális értékek és egyszerűsítés',
    body: `A kis faktoriálisokat érdemes fejből ismerni:
- $0! = 1$, $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$, $7! = 5040$.

**Rekurzív tulajdonság:** $n! = n \\cdot (n - 1)!$. Ezzel törtekben könnyen lehet egyszerűsíteni anélkül, hogy hatalmas számokat szoroznál össze:

$$
\\frac{9!}{7!} = \\frac{9 \\cdot 8 \\cdot 7!}{7!} = 9 \\cdot 8 = 72.
$$`,
  },
  {
    type: 'tip',
    title: 'Miért 0! = 1?',
    body: `Nem önkényes szabály: egyrészt $0$ elemnek pontosan **1** sorrendje van (az üres sorrend), másrészt az $n! = n \\cdot (n - 1)!$ összefüggés $n = 1$-re akkor igaz, ha $1! = 1 \\cdot 0!$, amiből $0! = 1$. Így a variációs és kombinációs képletek $k = 0$ és $k = n$ esetén is működnek.`,
  },

  // ── 2. Ismétléses permutáció ──────────────────────────────
  { type: 'section', title: 'Ismétléses permutáció' },
  {
    type: 'text',
    body: `Mi történik, ha a sorba rendezendő elemek között vannak **egymástól megkülönböztethetetlen** (azonos) elemek? Például hány különböző 4 betűs jelsorozat (anagramma) képezhető a **MAMA** szó betűiből?

Ha a két M betűt és a két A betűt ideiglenesen megkülönböztetjük ($M_1, M_2$ és $A_1, A_2$), akkor $4! = 24$ sorrendet kapunk. Ha azonban eltüntetjük az indexeket, akkor például a következő négy sorrend mind ugyanazt a MAMA szót adja:
$M_1 A_1 M_2 A_2$, $\\;M_2 A_1 M_1 A_2$, $\\;M_1 A_2 M_2 A_1$, $\\;M_2 A_2 M_1 A_1$.

Minden egyes különböző szó pontosan $2! \\cdot 2! = 4$-szer szerepel a $24$-ben (a két M egymás közti $2!$ cseréje és a két A egymás közti $2!$ cseréje miatt). Ezért a különböző sorrendek száma $\\frac{4!}{2! \\cdot 2!} = \\frac{24}{4} = 6$.`,
  },
  {
    type: 'figure',
    figure: <RepetitionAnagram />,
    caption: 'A MAMA szóban a két M és a két A egymás közti cseréi 2! · 2! = 4 megkülönböztetett sorrendet mosnak össze egyetlen szóvá.',
  },
  {
    type: 'definition',
    term: 'Ismétléses permutáció',
    body: `Ha $n$ elem között $m$ különböző fajta van, és az egyes fajtákból rendre $k_1, k_2, \\dots, k_m$ darab **azonos** (megkülönböztethetetlen) elem szerepel (tehát $k_1 + k_2 + \\dots + k_m = n$), akkor az összes különböző sorba rendezésük száma:

$$
P_n^{k_1, k_2, \\dots, k_m} = \\frac{n!}{k_1! \\cdot k_2! \\cdots k_m!}.
$$`,
  },
  {
    type: 'rule',
    title: 'Anagramma és azonos tárgyak sorba rendezése',
    body: `Ismétléses permutációt alkalmazz, ha **minden elemet** felhasználsz, de bizonyos elemek többször ismétlődnek:
- **ALMAFA** ($6$ betű: $3$ db A, $1$ L, $1$ M, $1$ F): $\\dfrac{6!}{3! \\cdot 1! \\cdot 1! \\cdot 1!} = \\dfrac{720}{6} = 120$.
- **MATEMATIKA** ($10$ betű: $2$ M, $3$ A, $2$ T, $1$ E, $1$ I, $1$ K): $\\dfrac{10!}{2! \\cdot 3! \\cdot 2!} = \\dfrac{3\\,628\\,800}{24} = 151\\,200$.
- Az $1!$ tényezőket a nevezőben nyugodtan elhagyhatod, mert $1! = 1$.`,
  },
  {
    type: 'tip',
    title: 'Ellenőrizd a darabszámok összegét!',
    body: `Írd fel mindig a betűk (vagy golyók, zászlók) gyakoriságát, és ellenőrizd, hogy $k_1 + k_2 + \\dots + k_m = n$! A nevezőben a faktoriálisokat **összeszorozzuk** (soha nem összeadjuk), és minden ismétlődő fajtának a **faktoriálisa** kerül oda, nem maga a darabszám.`,
  },

  // ── 3. Ismétlés nélküli variáció ──────────────────────────
  { type: 'section', title: 'Ismétlés nélküli variáció' },
  {
    type: 'text',
    body: `Egy 100 méteres síkfutás döntőjében $8$ versenyző indul. Hányféleképpen alakulhat ki a dobogó (az 1., 2. és 3. helyezés)?
Itt **nem** rendezzük sorba mind a $8$ futót, csak $3$-at választunk ki közülük, de a **sorrend számít** (más az eredmény, ha Anna az 1. és Béla a 2., mint fordítva), és egy versenyző nem állhat egyszerre két helyen (**ismétlés nincs**).

A szorzási szabállyal:
- az 1. helyre $8$ versenyző érhet be;
- a 2. helyre a maradék $7$;
- a 3. helyre a maradék $6$.

Összesen $8 \\cdot 7 \\cdot 6 = 336$ féle dobogó lehetséges.`,
  },
  {
    type: 'figure',
    figure: <VariationPodium />,
    caption: '8 versenyzőből 3 dobogós hely: 8 · 7 · 6 = 336. A sorrend számít, egy ember csak egy helyet kaphat.',
  },
  {
    type: 'definition',
    term: 'Ismétlés nélküli variáció',
    body: `$n$ különböző elemből $k$ elem kiválasztása úgy, hogy **a sorrend számít** és **minden elem legfeljebb egyszer** szerepelhet ($0 \\le k \\le n$), az $n$ elem $k$-adosztályú **ismétlés nélküli variációja**. Számuk:

$$
V_n^k = n \\cdot (n - 1) \\cdot (n - 2) \\cdots (n - k + 1) = \\frac{n!}{(n - k)!}.
$$`,
  },
  {
    type: 'rule',
    title: 'Számolásnál a szorzat gyorsabb a faktoriálisnál',
    body: `A $V_n^k$ értékét szinte mindig a **$k$ tényezős csökkenő szorzattal** a leggyorsabb kiszámolni: $n$-től indulsz, és $k$ darab egymást követő, egyesével csökkenő számot szorzol össze.
- $V_{10}^3 = 10 \\cdot 9 \\cdot 8 = 720$ (3 tényező).
- $V_7^4 = 7 \\cdot 6 \\cdot 5 \\cdot 4 = 840$ (4 tényező).
- Speciális eset: ha $k = n$, akkor $V_n^n = \\dfrac{n!}{0!} = n! = P_n$ – a permutáció a variáció speciális esete!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Hányféleképpen állhat sorba 6 tanuló egy fényképhez?`,
        options: ['$36$', '$720$', '$120$'],
        correct: 1,
        feedback: `Mind a 6 különböző tanulót sorba rendezzük ismétlés nélkül: $P_6 = 6! = 720$. A $120 = 5!$, a $36 = 6^2$.`,
      },
      {
        question: `Hány különböző 5 betűs anagramma képezhető a KAKAS szó betűiből?`,
        options: ['$30$', '$60$', '$120$'],
        correct: 0,
        feedback: `5 betűből 2 db K, 2 db A, 1 db S: $\\frac{5!}{2! \\cdot 2!} = \\frac{120}{4} = 30$. A $60$ csak az egyik ismétlődéssel osztott.`,
      },
      {
        question: `Egy 12 tagú csapatból elnököt és titkárt választanak (egy ember nem tölthet be mindkét posztot). Hányféleképpen tehetik meg?`,
        options: ['$144$', '$66$', '$132$'],
        correct: 2,
        feedback: `A két poszt különböző, tehát a sorrend számít, és nincs ismétlés: $V_{12}^2 = 12 \\cdot 11 = 132$. A $144 = 12^2$ megengedné, hogy ugyanaz legyen mindkettő; a $66$ nem tesz különbséget a posztok között.`,
      },
    ],
  },

  // ── 4. Ismétléses variáció ────────────────────────────────
  { type: 'section', title: 'Ismétléses variáció' },
  {
    type: 'text',
    body: `Egy bankkártya PIN-kódja 4 számjegyből áll, és minden helyre a $0, 1, 2, \\dots, 9$ számjegyek bármelyike kerülhet (a $0000$ vagy a $1212$ is érvényes). Itt a **sorrend számít** ($1234 \\ne 4321$), és egy elem **többször is** előfordulhat (**ismétlés megengedett**).

Minden egyes helyre mind a $10$ számjegy közül választhatunk, függetlenül attól, mi került a többi helyre:
$$
10 \\cdot 10 \\cdot 10 \\cdot 10 = 10^4 = 10\\,000.
$$`,
  },
  {
    type: 'figure',
    figure: <RepetitionVariationCode />,
    caption: '4 számjegyű PIN-kódnál mind a 4 helyre 10 választás van: 10 · 10 · 10 · 10 = 10⁴ = 10 000.',
  },
  {
    type: 'definition',
    term: 'Ismétléses variáció',
    body: `$n$ különböző elemből $k$ elem kiválasztása úgy, hogy **a sorrend számít** és **egy elem többször is** választható, az $n$ elem $k$-adosztályú **ismétléses variációja**. Számuk:

$$
V_n^{k,\\text{ism}} = n^k.
$$

Itt $k$ akár **nagyobb is lehet**, mint $n$ (például $2$ jelből – pont és vonás – $5$ hosszúságú sorozatból $2^5 = 32$ van).`,
  },
  {
    type: 'rule',
    title: 'Melyik az alap (n) és melyik a kitevő (k)?',
    body: `Az ismétléses variáció legklasszikusabb csapdája az $n^k$ és a $k^n$ felcserélése. Mindig tedd fel ezt a kérdést: **„Egy-egy helyre (döntéshez) hányféle lehetőség közül választok?”**
- **Alap ($n$):** hány lehetőség van *egyetlen* helyen (hányféle jelből, dobozból, válaszból választunk).
- **Kitevő ($k$):** hány helyet (döntést) kell egymás után kitölteni.

*Példa:* 5 különböző levelet dobunk be 3 postaládába. Minden *levél* számára $3$ postaláda közül választunk → $3 \\cdot 3 \\cdot 3 \\cdot 3 \\cdot 3 = 3^5 = 243$ (és **nem** $5^3 = 125$!).`,
  },
  {
    type: 'tip',
    title: 'Kockadobás, totó, feleletválasztós teszt',
    body: `Mindegyik tipikus ismétléses variáció:
- 3 kockával dobunk (megkülönböztetett kockák vagy egymás után): minden dobás 6-féle → $6^3 = 216$.
- 10 kérdéses teszt, minden kérdésre 4 válaszlehetőség: $4^{10}$.
- 13+1 meccses totószelvény (1, 2, X): $3^{14}$.`,
  },

  // ── 5. Döntési térkép: permutáció vagy variáció? ──────────
  { type: 'section', title: 'Döntési térkép: permutáció vagy variáció?' },
  {
    type: 'text',
    body: `Ha a feladatban **a sorrend számít**, két gyors kérdéssel azonnal megtalálod a megfelelő képletet:
1. **Minden elemet** sorba rendezünk, vagy csak **$k$ darabot** választunk ki?
2. **Megengedett-e az ismétlés** (vagy vannak-e azonos elemek)?`,
  },
  {
    type: 'figure',
    figure: <DecisionMatrix />,
    caption: 'A négy sorrendérzékeny kombinatorikai eset összefoglalása.',
  },
  {
    type: 'rule',
    title: 'Gyors felismerési jelek szöveges feladatokban',
    body: `- **Sorba állnak, polcra teszik, leülnek (mindannyian), anagramma különböző betűkből** → ismétlés nélküli permutáció ($n!$).
- **Anagramma ismétlődő betűkkel, azonos színű zászlók/golyók sorba rakása** → ismétléses permutáció ($\\frac{n!}{k_1!\\cdots k_m!}$).
- **Dobogó (1.–2.–3.), különböző tisztségek (elnök, alelnök, titkár), számképzés különböző jegyekből** → ismétlés nélküli variáció ($\\frac{n!}{(n-k)!}$).
- **PIN-kód, rendszám, jelszó, totószelvény, levelek postaládákba, számképzés ismétléssel** → ismétléses variáció ($n^k$).`,
  },
  {
    type: 'tip',
    title: 'Amikor nem kell „erőltetni” a képletet',
    body: `A **rekesz-módszer** (szorzási szabály) minden fenti esetet lefed, és különösen akkor ment meg a hibától, ha **extra feltétel** is van (pl. az első jegy nem lehet 0, vagy az utolsó jegy páros). Rajzolj annyi kis dobozt, ahány helyet ki kell tölteni, és írd mindegyikbe, hányféleképpen tölthető ki!`,
  },

  // ── 6. Számképzés és gyakorlati feltételek ────────────────
  { type: 'section', title: 'Számképzés és gyakorlati feltételek' },
  {
    type: 'text',
    body: `A középszintű és emelt szintű érettségi egyik kedvenc feladattípusa a **számképzés**. Itt a tiszta permutációhoz vagy variációhoz két tipikus kiegészítő szabály társul:
1. Egy többjegyű szám **nem kezdődhet $0$-val**!
2. Gyakran **oszthatósági feltétel** (páros, $5$-tel osztható) vagy **nagyságrendi feltétel** (pl. $4000$-nél nagyobb) is van.`,
  },
  {
    type: 'rule',
    title: 'Az aranyszabály: a legszigorúbb feltétellel kezdj!',
    body: `Rekeszek kitöltésénél mindig azt a helyiértéket töltsd ki **először**, amelyikre a legtöbb kikötés vonatkozik!
- Ha **van $0$** a választható jegyek között, és **ismétlés nélkül** kell **páros** (vagy $5$-tel osztható) számot alkotni, akkor a **0 egyszerre érinti az első és az utolsó jegyet**. Ilyenkor **bontsd két esetre** aszerint, hogy az utolsó jegy $0$-e vagy sem!`,
  },
  {
    type: 'text',
    body: `**Mintapélda (esetszétválasztással).** Hány $4$-jegyű **páros** szám képezhető a $0, 1, 2, 3, 4, 5$ számjegyekből ismétlés nélkül?
- **1. eset: az utolsó jegy $0$** ($1$ lehetőség). Ekkor a $0$ már elment, így az első helyre a maradék $5$ jegy bármelyike kerülhet, a másodikra $4$, a harmadikra $3$: $5 \\cdot 4 \\cdot 3 \\cdot 1 = 60$.
- **2. eset: az utolsó jegy $2$ vagy $4$** ($2$ lehetőség). Az első helyre nem kerülhet $0$, és nem kerülhet az utolsó jegy sem, tehát $6 - 2 = 4$ lehetőség van. A második helyre a $0$ már visszajön, így $4$ marad, a harmadikra $3$: $4 \\cdot 4 \\cdot 3 \\cdot 2 = 96$.

A két eset kizárja egymást, tehát összeadjuk őket: $60 + 96 = 156$.`,
  },
  {
    type: 'tip',
    title: 'Ha ismétlés megengedett, nem kell esetszétválasztás!',
    body: `Ugyanebben a feladatban **ismétléssel**: az első jegy nem lehet $0$ ($5$ lehetőség), a 2. és 3. jegy bármi ($6$ és $6$), az utolsó páros ($0, 2, 4$, azaz $3$ lehetőség). Így egyetlen szorzattal megvan: $5 \\cdot 6 \\cdot 6 \\cdot 3 = 540$. Az esetszétválasztás csak akkor kell, ha az ismétlés tilalma összeköti az első és az utolsó helyet.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `5 különböző levelet dobunk be 3 különböző postaládába. Hányféleképpen tehetjük meg?`,
        options: ['$5^3 = 125$', '$3^5 = 243$', '$5 \\cdot 4 \\cdot 3 = 60$'],
        correct: 1,
        feedback: `Minden egyes levélhez 3 postaláda közül választunk: $3 \\cdot 3 \\cdot 3 \\cdot 3 \\cdot 3 = 3^5 = 243$. Az $5^3$ azt számolná, mintha minden postaládához egyetlen levelet választanánk.`,
      },
      {
        question: `Hány olyan 3-jegyű szám van, amelyben minden számjegy különböző (a 0–9 számjegyekből)?`,
        options: ['$720$', '$648$', '$900$'],
        correct: 1,
        feedback: `Az első jegy 1–9 ($9$ lehetőség), a második a maradék 9 jegy (a 0-val együtt: $9$), a harmadik $8$: $9 \\cdot 9 \\cdot 8 = 648$. A $720 = 10 \\cdot 9 \\cdot 8$ megengedi a 0 kezdőjegyet, a $900 = 9 \\cdot 10 \\cdot 10$ pedig az ismétlést.`,
      },
      {
        question: `Hány 4-jegyű, 5-tel osztható szám képezhető a 0, 1, 2, 3, 5 számjegyekből ismétléssel?`,
        options: ['$200$', '$250$', '$160$'],
        correct: 0,
        feedback: `Első jegy nem 0 ($4$ eset: 1, 2, 3, 5), második és harmadik bármi ($5$ és $5$), utolsó 0 vagy 5 ($2$ eset): $4 \\cdot 5 \\cdot 5 \\cdot 2 = 200$.`,
      },
    ],
  },

  // ── 7. A képletek indoklása és kapcsolata (EMELT) ─────────
  { type: 'section', title: 'A képletek indoklása és kapcsolata', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt szintű érettségin (írásbelin és szóbelin is) elvárás, hogy a négy képletet **ne csak idézd, hanem logikusan igazold** is. Mind a négy igazolás a **szorzási szabályra** (és ismétléses permutációnál az egyenletes többszörözés elvére) épül.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A négy képlet tömör indoklása',
    body: `1. **Ismétlés nélküli permutáció ($P_n = n!$):** Az $1.$ helyre $n$, a $2.$ helyre $n-1$, …, az $n.$ helyre $1$ elem választható. A független választások száma a szorzási szabály szerint $n(n-1)\\cdots 1 = n!$.
2. **Ismétléses permutáció ($P_n^{k_1,\\dots,k_m} = \\frac{n!}{k_1!\\cdots k_m!}$):** Jelölje $X$ a különböző sorrendek számát. Ha az $i$-edik fajta $k_i$ darab azonos elemét megkülönböztetjük (megszámozzuk), akkor minden egyes sorrendből $k_1! \\cdot k_2! \\cdots k_m!$ darab különböző sorrend keletkezik, és így megkapjuk az összes $n!$ permutációt. Tehát $X \\cdot k_1! \\cdots k_m! = n!$, amiből $X = \\dfrac{n!}{k_1! \\cdots k_m!}$.
3. **Ismétlés nélküli variáció ($V_n^k = \\frac{n!}{(n-k)!}$):** Az $1.$ helyre $n$, a $2.$ helyre $n-1$, …, a $k.$ helyre $n - k + 1$ elem választható, így $V_n^k = n(n-1)\\cdots(n-k+1)$. Ha ezt bővítjük $(n-k)!$-sal, a számlálóban pontosan $n!$ lesz:
$$
n(n-1)\\cdots(n-k+1) \\cdot \\frac{(n-k)!}{(n-k)!} = \\frac{n!}{(n-k)!}.
$$
4. **Ismétléses variáció ($V_n^{k,\\text{ism}} = n^k$):** Mind a $k$ helyre egymástól függetlenül $n$-féle elem kerülhet, így a szorzási szabály szerint $\\underbrace{n \\cdot n \\cdots n}_{k\\text{ tényező}} = n^k$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Faktoriálisos egyenletek egyszerűsítése',
    body: `Emelt szinten előfordulnak olyan egyenletek, mint $V_n^2 = 56$ vagy $V_n^3 = 12 \\cdot V_n^2$. Ne ijedj meg a faktoriálisoktól: írd fel a csökkenő szorzatot!
- $V_n^2 = 56 \\Rightarrow n(n - 1) = 56 \\Rightarrow n^2 - n - 56 = 0 \\Rightarrow n = 8$ (mivel $n \\ge 2$ egész).
- $V_n^3 = 12 \\cdot V_n^2 \\Rightarrow n(n-1)(n-2) = 12\\,n(n-1)$; mivel $n \\ge 3$, oszthatunk $n(n-1)$-gyel: $n - 2 = 12 \\Rightarrow n = 14$.`,
  },

  // ── 8. Szomszédos elemek: az összekötözés módszere (EMELT) ─
  { type: 'section', title: 'Szomszédos elemek: az összekötözés módszere', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Gyakori feltétel sorbarendezésnél, hogy bizonyos elemeknek **egymás mellett** (egy blokkban) kell állniuk. Például $6$ különböző könyv ($A, B, C, D, E, F$) közül $A$, $B$ és $C$ matematikakönyv, és azt szeretnénk, hogy a $3$ matematikakönyv **egymás mellett** legyen a polcon.

A módszer két lépésből áll:
1. **Összekötözzük** a $3$ matematikakönyvet egyetlen „nagy elemmé” (blokká): $[ABC]$. Így $1$ blokk + $3$ másik könyv = **$4$ egység** van, amelyeket $4! = 24$-féleképpen rendezhetünk sorba.
2. A blokkon **belül** a $3$ matematikakönyv sorrendje tetszőleges, ez $3! = 6$ lehetőség.

A szorzási szabállyal összesen $4! \\cdot 3! = 24 \\cdot 6 = 144$ sorrend van.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <AdjacentBlock />,
    caption: 'A 3 szomszédos elem 1 blokkot alkot: 4 egység sorrendje (4!) szorozva a blokk belső sorrendjével (3!).',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Összekötözés (blokk-módszer)',
    body: `Ha $n$ különböző elemből $k$ adott elemnek **egymás mellett** kell állnia, akkor a kedvező sorbarendezések száma:

$$
(n - k + 1)! \\cdot k!.
$$

- $(n - k + 1)!$: a blokk és a maradék $n - k$ elem (összesen $n - k + 1$ egység) **külső sorrendje**;
- $k!$: a blokkba kötözött $k$ elem **belső sorrendje**.

Ha több független blokk van (pl. $3$ matek- és $4$ fizikakönyv, mindkét tantárgy egyben), akkor a blokkok száma $2$, így a sorrendek száma $2! \\cdot 3! \\cdot 4! = 2 \\cdot 6 \\cdot 24 = 288$.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Ha két elem NEM lehet egymás mellett',
    body: `**Pontosan két** elem (pl. Anna és Béla) esetén a legegyszerűbb a **komplementer (kivonásos) módszer**: az összes sorrendből kivonjuk azokat, ahol egymás mellett állnak:

$$
n! - (n - 1)! \\cdot 2!.
$$

Például $6$ főnél: $6! - 5! \\cdot 2! = 720 - 240 = 480$. **Vigyázat:** $3$ vagy több elemnél ez a kivonás már **nem jó**, mert ott az is tilos, hogy csak *kettő* legyen egymás mellett! Ott jön a következő módszer.`,
  },

  // ── 9. Nem szomszédos elemek: a résekbe ültetés (EMELT) ───
  { type: 'section', title: 'Nem szomszédos elemek: a résekbe ültetés', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `4 fiú és 3 lány egy sorba ül le a moziban. Hányféleképpen ülhetnek le úgy, hogy **semelyik két lány ne üljön egymás mellett**?

Ha itt a $7! - 5! \\cdot 3!$ kivonást írnád, az **hibás** lenne, mert az $5! \\cdot 3!$ csak azt tiltja meg, hogy *mindhárom* lány egyben üljön, de megengedné, hogy kettő egymás mellé kerüljön, a harmadik pedig máshová!

A helyes eljárás a **résekbe ültetés**:
1. Először ültessük le a $4$ fiút: ez $4! = 24$ lehetőség.
2. A $4$ fiú között és a két szélén összesen **$4 + 1 = 5$ rés** keletkezik: $\\_\\,F_1\\,\\_\\,F_2\\,\\_\\,F_3\\,\\_\\,F_4\\,\\_$.
3. Ha a $3$ lányt ezekbe a résekbe ültetjük úgy, hogy minden résbe legfeljebb egy lány kerül, akkor biztosan lesz legalább egy fiú bármely két lány között! A $3$ lány számára az $5$ résből $3$-at választunk ki **sorrendben** (mert a lányok megkülönböztetettek): $V_5^3 = 5 \\cdot 4 \\cdot 3 = 60$.

Összesen: $4! \\cdot V_5^3 = 24 \\cdot 60 = 1440$ féleképpen ülhetnek le.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <GapPlacement />,
    caption: '4 fiú között és a széleken 5 rés van: a 3 lány elhelyezése V(5, 3) = 5 · 4 · 3 = 60 féle, összesen 4! · 60 = 1440.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Résekbe ültetés képlete',
    body: `Ha $a$ „elválasztó” elem és $b$ „nem szomszédos” elem (mind különböző, $b \\le a + 1$) áll egy sorban úgy, hogy a $b$ elem közül semelyik kettő nem szomszédos:

$$
a! \\cdot V_{a+1}^b = a! \\cdot \\frac{(a + 1)!}{(a + 1 - b)!}.
$$

Ha a $b$ elem **azonos** (pl. $3$ egyforma piros golyó és $4$ különböző kék golyó), akkor a rések sorrendje nem számít, ott variáció helyett kombináció ($\\binom{a+1}{b}$) kell.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `5 különböző könyv közül 2 kémiakönyv. Hányféleképpen tehetők a polcra úgy, hogy a két kémiakönyv egymás mellett legyen?`,
        levels: EMELT,
        options: ['$48$', '$24$', '$96$'],
        correct: 0,
        feedback: `A két kémiakönyv 1 blokk: $4$ egység külső sorrendje $4! = 24$, a blokk belső sorrendje $2! = 2$, összesen $24 \\cdot 2 = 48$. A $24$-nél elmaradt a belső sorrend.`,
      },
      {
        question: `5 fiú és 3 lány áll sorba. Hányféleképpen állhatnak úgy, hogy semelyik két lány ne legyen egymás mellett?`,
        levels: EMELT,
        options: ['$5! \\cdot 5 \\cdot 4 \\cdot 3$', '$5! \\cdot 6 \\cdot 5 \\cdot 4$', '$8! - 6! \\cdot 3!$'],
        correct: 1,
        feedback: `Az 5 fiú $5!$ sorrendben állhat, és $5 + 1 = 6$ rés keletkezik (a két szélét is beleértve!). A 3 lány ebbe a 6 résbe $V_6^3 = 6 \\cdot 5 \\cdot 4$-féleképpen helyezhető el.`,
      },
      {
        question: `Hányféle sorrendben állhat 5 barát, ha Anna és Béla NEM állhat egymás mellett?`,
        levels: EMELT,
        options: ['$96$', '$48$', '$72$'],
        correct: 2,
        feedback: `Összes sorrend $5! = 120$. Egymás mellett állnak: $4! \\cdot 2! = 48$. Nem állnak egymás mellett: $120 - 48 = 72$. (Résekbe ültetéssel is: $3! \\cdot V_4^2 = 6 \\cdot 12 = 72$.)`,
      },
    ],
  },

  // ── 10. Körben ülés (körpermutáció) (EMELT) ───────────────
  { type: 'section', title: 'Körben ülés (körpermutáció)', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Ha $6$ barát egy **körasztal** köré ül, és csak az számít, **kinek ki ül a jobb és bal oldalán** (azaz a székek nincsenek megszámozva), akkor kevesebb különböző ülésrend van, mint egy egyenes padon.

Ha mindenki egy hellyel jobbra ül az asztal körül, akkor mindenki ugyanazok között marad – a kör elforgatásával $6$ lineáris sorrend **ugyanazt** az ülésrendet adja. Ezért a $6!$ sorrendet el kell osztani $6$-tal: $\\frac{6!}{6} = 5! = 120$.

**Egyszerűbb gondolat (rögzítés):** ültessük le először Annát bármelyik székre (ez $1$ lehetőség, mert minden szék egyenrangú). Innentől a többi $5$ hely már meg van különböztetve Annához képest („Annától jobbra az 1., 2., … hely”), így a maradék $5$ főt $5! = 120$-féleképpen ültethetjük le.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <CircularTable />,
    caption: 'Körasztalnál 1 főt rögzítünk, a maradék n − 1 főt (n − 1)! sorrendben ültetjük le.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Körpermutáció és tükrözés (nyaklánc)',
    body: `- **Körasztal (csak forgatás azonos, jobb és bal számít):** $n$ különböző elem körben elrendezésének száma
$$
P_n^{\\text{kör}} = (n - 1)!.
$$
- **Nyaklánc / karkötő (forgatás ÉS tükrözés is azonos, $n \\ge 3$):** a körasztalt meg is fordíthatjuk fejjel lefelé, így minden elrendezés kétszer szerepel:
$$
\\frac{(n - 1)!}{2}.
$$`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Számozott székek körasztalnál = nem körpermutáció!',
    body: `Figyelj a szövegezésre! Ha a feladat azt mondja, hogy a székek **meg vannak számozva** (vagy „az 1-es szék az ablaknál van”), akkor a forgatások **különbözőnek** számítanak, és a válasz egyszerűen $n!$. Az $(n-1)!$ csak akkor érvényes, ha csak a relatív elhelyezkedés (szomszédság és körüljárási irány) számít.`,
  },

  // ── 11. Összetett feltételes sorbarendezések (EMELT) ──────
  { type: 'section', title: 'Összetett feltételes sorbarendezések', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten gyakran **kombinálják** a fenti technikákat: például körasztalnál két ember egymás mellett ül, vagy fiúk és lányok felváltva ülnek egy körasztal körül, esetleg egy sorban két személy között pontosan adott számú ember áll.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Három gyakori emelt szintű mintafeladat',
    body: `1. **Körasztal + szomszédosság:** $n$ fő körasztalnál, $k$ adott fő egymás mellett. Kötözzük össze a $k$ főt 1 blokká → $n - k + 1$ egység körben: $(n - k)!$, szorozva a blokk belső sorrendjével ($k!$):
$$
(n - k)! \\cdot k!.
$$
*(6 főnél 2 szomszédos: $4! \\cdot 2! = 48$.)*

2. **Felváltva ülés körasztalnál:** $n$ fiú és $n$ lány felváltva egy körasztal körül. Előbb ültessük le az $n$ fiút körbe: $(n - 1)!$. Ezzel a köztük lévő $n$ hely már **rögzített** (a fiúkhoz képest megkülönböztetett!), így az $n$ lány $n!$-féleképpen ülhet be:
$$
(n - 1)! \\cdot n!.
$$
*(Egyenes sorban a fiúk vagy a lányok is kezdhetnek, ezért ott $2 \\cdot n! \\cdot n!$.)*

3. **Két adott elem között pontosan $m$ másik elem áll (egyenes sorban):** $n$ fő közül $A$ és $B$ között pontosan $m$ fő áll. Az $(A, \\underbrace{\\dots}_{m}, B)$ blokk $m + 2$ hosszú: az $m$ középső embert $V_{n-2}^m$-féleképpen választjuk ki sorrendben, $A$ és $B$ sorrendje $2!$, majd a blokk a maradék $n - m - 2$ emberrel együtt $(n - m - 1)!$-féleképpen rendezhető sorba.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `7 barát egy körasztal köré ül (csak a relatív elhelyezkedés számít). Hány különböző ülésrend van?`,
        levels: EMELT,
        options: ['$7! = 5040$', '$6! = 720$', '$\\frac{6!}{2} = 360$'],
        correct: 1,
        feedback: `Körasztalnál $n$ fő esetén $(n - 1)!$ ülésrend van, mert a forgatások azonosak, a jobb és bal oldal viszont számít: $(7 - 1)! = 6! = 720$.`,
      },
      {
        question: `6 különböző színű gyöngyből hány különböző karkötő fűzhető (forgatás és megfordítás azonosnak számít)?`,
        levels: EMELT,
        options: ['$120$', '$60$', '$360$'],
        correct: 1,
        feedback: `Karkötőnél a forgatás és a tükrözés is ugyanazt adja: $\\frac{(6 - 1)!}{2} = \\frac{120}{2} = 60$.`,
      },
      {
        question: `4 fiú és 4 lány felváltva ül le egy körasztal köré. Hányféleképpen tehetik meg?`,
        levels: EMELT,
        options: ['$3! \\cdot 4! = 144$', '$3! \\cdot 3! = 36$', '$2 \\cdot 4! \\cdot 4! = 1152$'],
        correct: 0,
        feedback: `A 4 fiú körbe ültetése $(4 - 1)! = 3! = 6$. Ezután a 4 köztes hely a fiúkhoz képest már rögzített, így a 4 lány $4! = 24$-féleképpen ülhet be: $6 \\cdot 24 = 144$.`,
      },
      {
        question: `Mennyi $n$, ha $V_n^2 = 72$?`,
        levels: EMELT,
        options: ['$n = 8$', '$n = 9$', '$n = 10$'],
        correct: 1,
        feedback: `$V_n^2 = n(n - 1) = 72$. Két egymást követő pozitív egész szorzata $72 = 9 \\cdot 8$, tehát $n = 9$.`,
      },
    ],
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Faktoriális és permutáció:** $n$ különböző elem összes sorrendje $P_n = n! = 1 \\cdot 2 \\cdots n$ ($0! = 1$).`,
      `**Ismétléses permutáció:** $n$ elem, amelyek között $k_1, k_2, \\dots, k_m$ azonos van → $P_n^{k_1,\\dots,k_m} = \\frac{n!}{k_1! \\cdot k_2! \\cdots k_m!}$.`,
      `**Ismétlés nélküli variáció:** $n$ különböző elemből $k$ kiválasztása sorrendben, ismétlés nélkül → $V_n^k = n(n-1)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}$.`,
      `**Ismétléses variáció:** $n$ elemből $k$ kiválasztása sorrendben, ismétléssel → $n^k$ ($n$ = választások száma egy helyen, $k$ = helyek száma).`,
      `**Számképzés:** az első jegy nem lehet $0$; mindig a legszigorúbb helyiértékkel kezdj; ha a $0$ az utolsó jegyre is eshet ismétlés nélkül, bontsd két esetre ($0$-ra végződik / nem $0$-ra végződik).`,
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Képletek indoklása:** szorzási szabály + ismétléses permutációnál osztás az azonos elemek egymás közti $k_1! \\cdots k_m!$ cseréjével.`,
      `**Szomszédos elemek (összekötözés):** $k$ elem egy blokkban $n$ elem közül → $(n - k + 1)! \\cdot k!$ (külső sorrend × belső sorrend).`,
      `**Nem szomszédos elemek:** $2$ elemnél komplementer ($n! - (n-1)!\\cdot 2!$); $b \\ge 3$ elemnél **résekbe ültetés**: $a! \\cdot V_{a+1}^b$.`,
      `**Körpermutáció:** $n$ elem körasztalnál $(n - 1)!$; nyakláncnál (tükrözés is azonos, $n \\ge 3$) $\\frac{(n - 1)!}{2}$.`,
      `**Kör + feltétel:** $k$ szomszédos elem körasztalnál $(n - k)! \\cdot k!$; $n$ fiú és $n$ lány felváltva körben $(n - 1)! \\cdot n!$.`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Lépésenként megoldott példák az alapoktól az emelt szintű feltételes sorbarendezésekig, tipikus hibákkal és pontozott érettségi feladatokkal.`,
  },
];
