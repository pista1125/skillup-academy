import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  BasicAndNonSimpleGraph,
  ComplementGraphFig,
  CompleteGraphsFig,
  ConnectivityFig,
  HandshakeTheoremFig,
  IsomorphicVsNonIsomorphicFig,
  TreeVsCycleFig,
  WalkPathCycleFig,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 2.4 Gráfok alapjai – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const grafokTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A gráfelmélet a középszintű érettségi egyik **legbiztosabban megjelenő** témája. Az I. részben szinte minden évben van 2–4 pontos feladat: egy adott gráf fokszámainak felírása, élszám meghatározása a kézfogás-tétellel, vagy annak eldöntése, hogy egy adott fokszámsorozat megvalósítható-e. A II. részben gyakran **modellezési feladat** jelenik meg: egy osztály ismeretségei, egy bajnokság lejátszott mérkőzései, vagy városokat összekötő úthálózat (fák, összefüggőség). A kulcs szinte mindig a **fokszámok összege** és a **rajzolás**.`,
    typicalTasks: [
      'Egy 7 csúcsú egyszerű gráf fokszámai: 1, 2, 2, 3, 4, 4, 4. Hány éle van a gráfnak?',
      'Lehet-e 9 fős társaságban mindenkinek pontosan 3 ismerőse? Indokold!',
      'Egy 8 csapatos körmérkőzésen eddig 19 meccset játszottak le. Hány meccs van még hátra?',
      'Hány éle van egy 12 csúcsú fának, és legalább hány élt kell elhagyni egy 12 csúcsú, 16 élű összefüggő gráfból, hogy fát kapjunk?',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a középszintű fogalmakra épülve megjelenik a **séta, út, körséta, kör** pontos megkülönböztetése, a **komplementer gráf** (különösen: ha $G$ nem összefüggő, akkor $\\overline{G}$ összefüggő, illetve a lejátszott vs. hátralévő meccsek kapcsolata), az **izomorf gráfok** fogalma (és az, hogy azonos fokszámsorozat **nem** elég az izomorfiához!), valamint a **teljes gráf élszáma** $\\binom{n}{2} = \\frac{n(n-1)}{2}$ mint bizonyítandó és alkalmazandó összefüggés. A 2024-től érvényes vizsgaleírás kiemelten kéri a logikus érvelést és a konstrukciót (példagráf rajzolását vagy lehetetlenség bizonyítását).`,
    typicalTasks: [
      'Bizonyítsd be, hogy az $n$ csúcsú teljes gráfnak $\\frac{n(n-1)}{2}$ éle van!',
      'Egy 8 csúcsú egyszerű gráf fokszámai: 2, 3, 3, 4, 4, 5, 5, 6. Mennyi a komplementer gráf éleinek száma és fokszámsorozata?',
      'Adj meg két nem izomorf, 6 csúcsú egyszerű gráfot, amelyeknek azonos a fokszámsorozata!',
      'Igaz-e, hogy egy 7 csúcsú egyszerű gráf és komplementere közül legalább az egyik összefüggő? Bizonyítsd!',
    ],
  },
  {
    type: 'text',
    body: `A **gráf** a matematika egyik legáltalánosabb nyelve kapcsolatok leírására: embereket és ismeretségeket, városokat és utakat, csapatokat és mérkőzéseket, számítógépeket és hálózati kábeleket egyaránt pontokkal és őket összekötő vonalakkal ábrázolunk. Ebben a leckében először az alapfogalmakat (csúcs, él, fokszám, egyszerű gráf, kézfogás-tétel, teljes gráf, összefüggőség, fa, kör) tisztázzuk, majd az emelt szintű fogalmakra (séta–út–körséta, komplementer gráf, izomorfia és fokszámsorozatok vizsgálata) térünk rá.`,
  },

  // ── 1. Mi a gráf? Csúcsok, élek és fokszám ─────────────────
  { type: 'section', title: 'Mi a gráf? Csúcsok, élek és fokszám' },
  {
    type: 'definition',
    term: 'Gráf, csúcs, él, fokszám',
    body: `A **gráf** egy nemüres, véges $V$ **csúcshalmazból** (pontokból) és a csúcsok párjait összekötő $E$ **élhalmazból** áll; jelölése $G = (V, E)$.
- A csúcsok számát általában $n$-nel ($n = |V|$), az élek számát $e$-vel vagy $m$-mel ($e = |E|$) jelöljük.
- Két csúcs **szomszédos**, ha van őket összekötő él.
- Egy $v$ csúcs **fokszáma** – jele $d(v)$ vagy $\\deg(v)$ – a $v$ csúcsból kiinduló élvégek száma (egyszerű gráfban pontosan a $v$-re illeszkedő élek, vagyis a $v$-vel szomszédos csúcsok száma).`,
  },
  {
    type: 'text',
    body: `Egy gráf lerajzolásakor a pontok helyzete és az élek hossza vagy görbülete **nem számít** – csak az, hogy **melyik csúcs melyikkel van összekötve**. Két él metszéspontja a rajzon **nem** csúcs, hacsak nincs ott külön megjelölt csúcspont!
- A $0$ fokú csúcsot **izolált csúcsnak** nevezzük (egyetlen él sem fut bele).
- A gráf csúcsainak fokszámait nagyság szerinti sorrendben felírva kapjuk a gráf **fokszámsorozatát** (pl. $3, 3, 2, 2, 2$).`,
  },
  {
    type: 'rule',
    title: 'Mit őriz meg a gráf lerajzolása?',
    body: `Egy gráfot **csak a szomszédsági viszonyok** határoznak meg:
- A csúcsokat szabadon elmozgathatod a síkon.
- Az élek lehetnek egyenesek vagy görbék, és keresztezhetik is egymást.
- A kereszteződési pont **nem új csúcs** – csúcs csak ott van, ahol megjelölt pont szerepel.`,
  },

  // ── 2. Egyszerű gráf és különleges élek ────────────────────
  { type: 'section', title: 'Egyszerű gráf és különleges élek' },
  {
    type: 'text',
    body: `Általános (nem feltétlenül egyszerű) gráfban két különleges éltípus is előfordulhat:
- **Hurokél:** olyan él, amely egy csúcsot **önmagával** köt össze. A fokszámba **2-vel** számít bele, mert mindkét vége ugyanabba a csúcsba fut be!
- **Többszörös (párhuzamos) élek:** két különböző csúcsot **egynél több** él köt össze (pl. két város között két külön autópálya).`,
  },
  {
    type: 'definition',
    term: 'Egyszerű gráf',
    body: `Egy gráf **egyszerű**, ha **nem tartalmaz hurokélt** és **nem tartalmaz többszörös éleket** (vagyis bármely két különböző csúcs között legfeljebb 1 él fut, és egyetlen csúcs sincs összekötve önmagával).`,
  },
  {
    type: 'figure',
    figure: <BasicAndNonSimpleGraph />,
    caption: 'Balra: egyszerű gráf (5 csúcs, 6 él, fokszámok: 2, 3, 3, 2, 2). Jobbra: nem egyszerű gráf többszörös éllel (P–Q) és hurokéllel (R).',
  },
  {
    type: 'rule',
    title: 'Fokszámkorlát egyszerű gráfban',
    body: `Egy $n$ csúcsú **egyszerű gráfban** minden $v$ csúcs fokszámára teljesül:

$$
0 \\le d(v) \\le n - 1.
$$

*Miért?* Egy csúcs önmagával nincs összekötve, a többi $n - 1$ csúcs mindegyikéhez pedig legfeljebb egy él vezethet belőle. Emiatt $n$ csúcsú egyszerű gráfban **nem lehet** egyszerre $0$ fokú és $n - 1$ fokú csúcs (ha valaki mindenkivel szomszédos, senki sem lehet izolált).`,
  },
  {
    type: 'tip',
    title: 'Alapértelmezés az érettségin',
    body: `Az érettségi feladatokban az ismeretséges, kézfogásos, bajnokságos modellek szinte mindig **egyszerű gráfot** adnak (senki nem fog kezet önmagával, két csapat legfeljebb egyszer játszik egymással). Mindig olvasd el pontosan, szerepel-e az „egyszerű gráf” szó – ha nem, a hurokél és a többszörös él megengedett lehet!`,
  },

  // ── 3. A kézfogás-tétel (fokszámok összege) ────────────────
  { type: 'section', title: 'A kézfogás-tétel (fokszámok összege)' },
  {
    type: 'text',
    body: `Ez a gráfelmélet **legfontosabb alaptétele** – az érettségin messze a leggyakrabban használt összefüggés. Gondolj egy társaságra, ahol néhányan kezet fognak egymással: minden egyes kézfogásban **két kéz** vesz részt, tehát ha mindenki elmondja, hány emberrel fogott kezet, és ezeket összeadjuk, minden kézfogást **pontosan kétszer** számoltunk meg.`,
  },
  {
    type: 'figure',
    figure: <HandshakeTheoremFig />,
    caption: 'Minden élnek két végpontja van (piros pontok): a 6 él összesen 12 végpontot ad, ez pontosan a fokszámok összege.',
  },
  {
    type: 'rule',
    title: 'Kézfogás-tétel (fokszámok összege)',
    body: `Minden $G = (V, E)$ gráfban (akár hurok- és többszörös élek esetén is!) a csúcsok fokszámainak összege az élek számának **kétszerese**:

$$
\\sum_{v \\in V} d(v) = 2 \\cdot |E|.
$$

Innen az élek száma közvetlenül:

$$
|E| = \\frac{\\sum_{v \\in V} d(v)}{2}.
$$`,
  },
  {
    type: 'rule',
    title: 'Következmény: a páratlan fokú csúcsok száma páros',
    body: `Mivel a fokszámok összege $2|E|$, vagyis **mindig páros**, a páratlan fokszámú csúcsok száma **csak páros lehet** ($0, 2, 4, \\dots$).

*Tipikus érettségi kérdés:* Lehet-e 7 ember között mindenkinek pontosan 3 ismerőse? **Nem**, mert a fokszámok összege $7 \\cdot 3 = 21$ lenne, ami páratlan – ilyen gráf nem létezik!`,
  },
  {
    type: 'tip',
    title: 'Két gyors szűrő fokszámsorozatokra',
    body: `Ha azt kérdezik, létezik-e adott fokszámsorozatú egyszerű gráf, először mindig ezt a kettőt nézd meg 5 másodperc alatt:
1. **Páros-e a fokszámok összege?** (Vagyis páros számú páratlan fokszám van-e?) Ha nem → biztosan nem létezik.
2. **Minden fokszám $\\le n - 1$, és nincs egyszerre $0$ meg $n - 1$?** Ha sérül → egyszerű gráf biztosan nem létezik.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Egy 6 csúcsú egyszerű gráf fokszámai: $1, 2, 2, 3, 4, 4$. Hány éle van a gráfnak?',
        options: ['$16$', '$8$', '$6$'],
        correct: 1,
        feedback: 'A fokszámok összege $1 + 2 + 2 + 3 + 4 + 4 = 16$. A kézfogás-tétel szerint $|E| = 16 / 2 = 8$.',
      },
      {
        question: 'Lehet-e egy 5 csúcsú egyszerű gráfnak a fokszámsorozata $4, 3, 2, 1, 0$?',
        options: ['Igen, mert a fokszámok összege páros (10)', 'Nem, mert egyszerre van 4-es és 0-s fokszám', 'Igen, mert minden fokszám kisebb 5-nél'],
        correct: 1,
        feedback: 'Egy 5 csúcsú egyszerű gráfban a 4 fokú csúcs **mind a négy** másik csúccsal össze van kötve, ezért egyik csúcs fokszáma sem lehet 0.',
      },
      {
        question: 'Hány páratlan fokú csúcsa lehet egy 9 csúcsú gráfnak?',
        options: ['Bármennyi 0 és 9 között', 'Csak páratlan számú (1, 3, 5, 7 vagy 9)', 'Csak páros számú (0, 2, 4, 6 vagy 8)'],
        correct: 2,
        feedback: 'A kézfogás-tétel következménye, hogy minden gráfban páros sok páratlan fokú csúcs van, így 9 csúcsból legfeljebb 8 lehet páratlan fokú.',
      },
    ],
  },

  // ── 4. Teljes gráf és a teljes gráf élszáma ────────────────
  { type: 'section', title: 'Teljes gráf és a teljes gráf élszáma' },
  {
    type: 'definition',
    term: 'Teljes gráf',
    body: `Az $n$ csúcsú **teljes gráf** – jele $K_n$ – az az $n$ csúcsú egyszerű gráf, amelyben **minden két különböző csúcs** össze van kötve éllel. Minden csúcsának fokszáma $n - 1$.`,
  },
  {
    type: 'figure',
    figure: <CompleteGraphsFig />,
    caption: 'A $K_4$ (4 csúcs, 6 él) és a $K_5$ (5 csúcs, 10 él) teljes gráfok. Minden csúcspár között fut él.',
  },
  {
    type: 'rule',
    title: 'Az n pontú teljes gráf élszáma',
    body: `Az $n$ csúcsú teljes gráf ($K_n$) éleinek száma:

$$
e(K_n) = \\binom{n}{2} = \\frac{n(n - 1)}{2}.
$$

Ez egyben az $n$ csúcsú **egyszerű gráfok maximális élszáma** is: bármely $n$ csúcsú egyszerű gráfnak legfeljebb $\\frac{n(n-1)}{2}$ éle lehet.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `**Bizonyítás (kétféleképpen – emelt szóbelin és írásbelin is klasszikus!):**
1. **Kézfogás-tétellel:** A $K_n$ gráfnak $n$ csúcsa van, és minden csúcs a többi $n - 1$ csúccsal van összekötve, tehát minden fokszám $n - 1$. A fokszámok összege $n(n - 1)$, így a kézfogás-tétel alapján $2|E| = n(n - 1)$, amiből $|E| = \\frac{n(n - 1)}{2}$.
2. **Kombinatorikai úton:** Minden él egyértelműen megfelel egy rendezetlen csúcspárnak (2 elemű részhalmaznak az $n$ csúcs közül). Ezek száma $\\binom{n}{2} = \\frac{n(n - 1)}{2}$.`,
  },
  {
    type: 'tip',
    title: 'Gyors támpontok kis n-ekre',
    body: `Érdemes fejből tudni az első néhány teljes gráf élszámát, mert rengeteg feladatban felbukkannak:
- $K_3$: $3$ él (háromszög)
- $K_4$: $6$ él
- $K_5$: $10$ él
- $K_6$: $15$ él
- $K_7$: $21$ él
- $K_8$: $28$ él
- $K_{10}$: $45$ él`,
  },

  // ── 5. Összefüggő gráf és komponensek ──────────────────────
  { type: 'section', title: 'Összefüggő gráf és komponensek' },
  {
    type: 'definition',
    term: 'Összefüggő gráf és komponens',
    body: `Egy gráf **összefüggő**, ha bármely két csúcsa között létezik őket összekötő élekből álló útvonal (út). Ha a gráf nem összefüggő, akkor szétesik maximális összefüggő darabokra, amelyeket **komponenseknek** (összefüggőségi komponenseknek) nevezünk.`,
  },
  {
    type: 'figure',
    figure: <ConnectivityFig />,
    caption: 'Balra: összefüggő gráf (1 komponens). Jobbra: nem összefüggő gráf 3 komponenssel – a 6-os izolált csúcs maga is külön komponens.',
  },
  {
    type: 'rule',
    title: 'Összefüggő gráf minimális élszáma',
    body: `Egy $n$ csúcsú összefüggő gráfnak **legalább $n - 1$ éle** van:

$$
|E| \\ge n - 1.
$$

Általánosabban: ha egy $n$ csúcsú gráfnak $k$ komponense van, akkor legalább $n - k$ éle van. (Ha ennél kevesebb éle van, a gráf biztosan **nem** lehet összefüggő.)`,
  },
  {
    type: 'tip',
    title: 'Elég-e a legalább n − 1 él az összefüggőséghez?',
    body: `**Nem!** Vigyázz: a „legalább $n - 1$ él” csak **szükséges**, de nem elégséges feltétel. Például 4 csúcson egy háromszög ($K_3$) és egy izolált csúcs $3 = 4 - 1$ éllel rendelkezik, mégsem összefüggő. A $K_4$ és egy izolált csúcs 5 csúcson 6 éllel rendelkezik ($6 > 4$), mégsem összefüggő!`,
  },

  // ── 6. Kör és fa ───────────────────────────────────────────
  { type: 'section', title: 'Kör és fa' },
  {
    type: 'definition',
    term: 'Kör és fa',
    body: `- **Kör:** legalább 3 különböző csúcsból álló zárt éllánc ($v_1 - v_2 - \\dots - v_k - v_1$), amelyben a kezdő- és végpont egybeesésétől eltekintve minden csúcs és minden él különböző. (A $k$ hosszúságú kör jele $C_k$.)
- **Fa:** olyan **összefüggő** gráf, amely **nem tartalmaz kört** (körmentes összefüggő gráf). A fa $1$ fokú csúcsait **leveleknek** nevezzük.`,
  },
  {
    type: 'figure',
    figure: <TreeVsCycleFig />,
    caption: 'Balra: 6 csúcsú fa (5 él, körmentes, 3 levéllel). Jobbra: 6 csúcsú gráf kiemelt 4-es körrel (6 él, nem fa).',
  },
  {
    type: 'rule',
    title: 'A fa legfontosabb ekvivalens tulajdonságai',
    body: `Egy $n$ csúcsú ($n \\ge 1$) egyszerű $G$ gráfra az alábbiak **mind egymással egyenértékűek** (bármelyik igaz, a többi is igaz!):
1. $G$ **fa** (összefüggő és körmentes).
2. $G$ **összefüggő** és pontosan **$n - 1$ éle** van.
3. $G$ **körmentes** és pontosan **$n - 1$ éle** van.
4. Bármely két csúcs között **pontosan egy** út vezet.
5. Bármely él elhagyásával szétesik (nem marad összefüggő), és bármely két nem szomszédos csúcs összekötésével pontosan egy kör keletkezik.`,
  },
  {
    type: 'rule',
    title: 'Levelek száma fában',
    body: `Minden legalább 2 csúcsú fának **legalább két 1 fokú csúcsa (levele)** van. A fa fokszámainak összege a kézfogás-tétel miatt pontosan:

$$
\\sum_{v \\in V} d(v) = 2(n - 1) = 2n - 2.
$$`,
  },
  {
    type: 'tip',
    title: 'Fák és erdők érettségi trükkje',
    body: `Ha egy $n$ csúcsú, $e$ élű **összefüggő** gráfból fát szeretnél kapni élek elhagyásával, pontosan $e - (n - 1)$ élt kell elhagyni (minden elhagyott él egy kört bont meg, miközben a gráf összefüggő marad). Ha a gráf körmentes, de $k$ komponensből áll (**erdő**), akkor pontosan $n - k$ éle van.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Hány éle van egy 15 csúcsú fának?',
        options: ['$15$', '$14$', '$30$'],
        correct: 1,
        feedback: 'Egy $n$ csúcsú fának mindig $n - 1$ éle van, így $15 - 1 = 14$ éle van.',
      },
      {
        question: 'Egy 10 csúcsú, 14 élű összefüggő gráfból hány élt kell elhagyni, hogy fát (feszítőfát) kapjunk?',
        options: ['$4$ élt', '$5$ élt', '$9$ élt'],
        correct: 1,
        feedback: 'A 10 csúcsú fának $10 - 1 = 9$ éle van, ezért $14 - 9 = 5$ élt kell elhagyni (úgy, hogy összefüggő maradjon).',
      },
      {
        question: 'Egy 8 csúcsú egyszerű gráfnak 7 éle van. Biztosan fa-e ez a gráf?',
        options: ['Igen, mert $n - 1$ éle van', 'Nem feltétlenül, mert lehet nem összefüggő (és tartalmazhat kört)', 'Csak akkor, ha minden fokszáma legfeljebb 2'],
        correct: 1,
        feedback: 'Az $n - 1$ él önmagában nem elég: ha 8 csúcson pl. van egy $K_4$ (6 él), egy különálló él (1 él) és 2 izolált csúcs, akkor 7 éle van, mégis van benne kör és nem összefüggő.',
      },
    ],
  },

  // ── 7. Gráf mint modell: ismeretségek és mérkőzések ────────
  { type: 'section', title: 'Gráf mint modell: ismeretségek és mérkőzések' },
  {
    type: 'text',
    body: `Az érettségi szöveges feladatai ritkán mondják ki közvetlenül, hogy „tekintsük a $G$ gráfot”. Neked kell felismerned a modellt és lefordítanod a kérdést gráfnyelvre:

| Szöveges helyzet | Csúcsok ($V$) | Élek ($E$) | Fokszám ($d(v)$) |
| :--- | :--- | :--- | :--- |
| **Ismeretségek / kézfogások** | Emberek | Ismeretség (kölcsönös) | Hány ismerőse van |
| **Körmérkőzés (bajnokság)** | Csapatok / játékosok | Lejátszott mérkőzés | Hány meccset játszott eddig |
| **Úthálózat / repülőjáratok** | Városok | Közvetlen járat / út | Hány közvetlen célpontja van |
| **Kieséses torna** | Mérkőzések / játékosok | Kiesések (fa-struktúra) | $n$ csapat → $n - 1$ kieső = $n - 1$ meccs |`,
  },
  {
    type: 'rule',
    title: 'Körmérkőzés és skatulya-elv ismeretségeknél',
    body: `- **Teljes körmérkőzés:** $n$ csapat között összesen $\\frac{n(n - 1)}{2}$ mérkőzés van ($K_n$ élszáma).
- **Ismeretségi tétel (skatulya-elvvel):** Egy legalább 2 fős társaságban **mindig van két olyan ember, akinek ugyanannyi ismerőse van** a társaságban. *Indoklás:* $n$ ember lehetséges fokszámai $0, 1, \\dots, n - 1$, de $0$ és $n - 1$ nem fordulhat elő egyszerre, így legfeljebb $n - 1$ különböző fokszám szerepelhet $n$ ember között.`,
  },
  {
    type: 'tip',
    title: 'Hogyan állj neki egy szöveges gráffeladatnak?',
    body: `1. **Nevezd meg**, mik a csúcsok és mik az élek!
2. **Írd fel az ismert fokszámokat**, és ellenőrizd a kézfogás-tétellel ($\\sum d(v) = 2|E|$).
3. Ha „lehetséges-e?” a kérdés: ha **igen**, rajzolj egy konkrét jó gráfot (ez a bizonyítás!); ha **nem**, keress ellentmondást (páratlan fokszámösszeg, túl nagy fokszám, vagy $0$ és $n-1$ együtt).`,
  },
  {
    type: 'check',
    questions: [
      {
        question: 'Egy 8 csapatos körmérkőzéses bajnokságban minden csapat mindegyikkel pontosan egyszer játszik. Hány mérkőzés lesz összesen?',
        options: ['$56$', '$28$', '$32$'],
        correct: 1,
        feedback: 'Ez a $K_8$ teljes gráf élszáma: $\\frac{8 \\cdot 7}{2} = 28$. (Az $56$ lenne a $8 \\cdot 7$, ha minden meccset kétszer számolnánk.)',
      },
      {
        question: 'Egy 9 fős társaságban mindenki pontosan 3 másik embert ismer. Lehetséges-e ez?',
        options: ['Igen, mert $3 < 9$', 'Nem, mert $9 \\cdot 3 = 27$ páratlan', 'Igen, ha 3 különálló háromszöget alkotnak'],
        correct: 1,
        feedback: 'A fokszámok összege $9 \\cdot 3 = 27$ lenne, ami páratlan, így a kézfogás-tétel miatt nem létezik ilyen ismeretségi gráf. (Három külön háromszögben mindenki fokszáma 2, nem 3.)',
      },
      {
        question: 'Egy 6 fős társaságban 5 ember ismerőseinek száma rendre: $5, 4, 3, 2, 1$. Mennyi a 6. ember ismerőseinek száma?',
        options: ['$2$', '$3$', '$4$'],
        correct: 1,
        feedback: 'A fokszámok összege $5 + 4 + 3 + 2 + 1 + x = 15 + x$, ami csak **páratlan** $x$-re páros! Így a $2$ és a $4$ azonnal kiesik, a 6. embernek pontosan $3$ ismerőse van. (Ellenőrzés: az 5 fokú mindenkit ismer, az 1 fokú csak őt; a 4 fokú az 1 fokún kívül mindenkit; a 2 fokú csak az 5 és 4 fokút; a 3 fokú az 5, 4 fokút és a 6. embert → a 6. ember az 5, 4 és 3 fokút ismeri.)',
      },
    ],
  },

  // ── 8. Séta, út, körséta és kör (EMELT) ────────────────────
  { type: 'section', title: 'Séta, út, körséta és kör', levels: EMELT },
  {
    type: 'definition',
    term: 'Séta, vonal, út, körséta, kör',
    levels: EMELT,
    body: `Egy gráfban az egymáshoz csatlakozó csúcsok és élek váltakozó sorozatát ($v_0, e_1, v_1, e_2, \\dots, e_k, v_k$) **sétának** nevezzük; hossza az élek száma ($k$). A megszorítások szerint megkülönböztetjük:
- **Séta:** bármely csúcs és bármely él **többször is** szerepelhet.
- **Vonal (élséta):** **minden él** legfeljebb egyszer szerepelhet (csúcs ismétlődhet).
- **Út:** **minden csúcs** különböző (így automatikusan minden él is különböző).
- **Körséta (zárt séta):** olyan legalább 1 hosszúságú séta, amelynek **kezdő- és végpontja megegyezik** ($v_0 = v_k$); csúcsok és élek ismétlődhetnek.
- **Kör:** olyan legalább 3 hosszúságú zárt séta, amelyben $v_0 = v_k$, de **az összes többi csúcs és az összes él különböző**.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <WalkPathCycleFig />,
    caption: 'Ugyanazon a gráfon szemléltetve: séta (B és él ismétlődhet), út (nincs csúcsismétlés), körséta (zárt, de B és D többször szerepel), kör (zárt és egyszerű).',
  },
  {
    type: 'rule',
    title: 'Hierarchia és rövidítés',
    levels: EMELT,
    body: `Minden **út** egyben séta is, és minden **kör** egyben körséta is, de fordítva ez nem igaz!
- **Fontos tétel:** Ha két csúcs között létezik **séta**, akkor létezik közöttük **út** is (a sétából az esetleges hurkokat/ismétlődő részeket kivágva rövidebb utat kapunk).
- Ezért az összefüggőség definíciójában a „létezik séta” és a „létezik út” teljesen egyenértékű.`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Az $A - B - C - B - D$ csúcssorozat (ahol minden szomszédos pár között fut él) mi lehet?',
        options: ['Út', 'Séta (de nem út)', 'Körséta'],
        correct: 1,
        feedback: 'Mivel $B$ kétszer szerepel, nem út; mivel $A \\ne D$, nem zárt (nem körséta). Tehát séta.',
      },
      {
        question: 'Mi a különbség a körséta és a kör között egy egyszerű gráfban?',
        options: [
          'A körséta nyílt, a kör zárt',
          'A körsétában ismétlődhetnek belső csúcsok vagy élek, a körben csak a kezdő- és végpont egyezik meg',
          'A körséta mindig páros hosszúságú, a kör páratlan',
        ],
        correct: 1,
        feedback: 'Mindkettő zárt ($v_0 = v_k$), de a körben $v_0, v_1, \\dots, v_{k-1}$ mind különbözőek ($k \\ge 3$), míg a körsétában szabadon ismétlődhetnek csúcsok és élek.',
      },
      {
        question: 'Legfeljebb hány élből állhat egy **út** egy $n$ csúcsú egyszerű gráfban?',
        options: ['$n$', '$n - 1$', '$\\frac{n(n-1)}{2}$'],
        correct: 1,
        feedback: 'Egy útban minden csúcs különböző, ezért legfeljebb $n$ csúcsot tartalmazhat, ami között legfeljebb $n - 1$ él van.',
      },
    ],
  },

  // ── 9. Komplementer gráf (EMELT) ───────────────────────────
  { type: 'section', title: 'Komplementer gráf', levels: EMELT },
  {
    type: 'definition',
    term: 'Komplementer gráf',
    levels: EMELT,
    body: `Egy $G = (V, E)$ egyszerű gráf **komplementer gráfja** – jele $\\overline{G}$ – ugyanazon a $V$ csúcshalmazon értelmezett egyszerű gráf, amelyben két különböző csúcs **pontosan akkor** van összekötve éllel, ha $G$-ben **nincs** közöttük él.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <ComplementGraphFig />,
    caption: 'Egy 5 csúcsú, 4 élű $G$ gráf és 6 élű komplementere ($\\overline{G}$). Együtt pontosan a $K_5$ teljes gráfot adják ($4 + 6 = 10$ él).',
  },
  {
    type: 'rule',
    title: 'A komplementer gráf fokszámai és élszáma',
    levels: EMELT,
    body: `Ha $G$ egy $n$ csúcsú egyszerű gráf, akkor:
- Minden $v$ csúcsra:

$$
d_G(v) + d_{\\overline{G}}(v) = n - 1 \\quad \\Longrightarrow \\quad d_{\\overline{G}}(v) = (n - 1) - d_G(v).
$$

- Az élek számára:

$$
|E(G)| + |E(\\overline{G})| = \\binom{n}{2} = \\frac{n(n - 1)}{2}.
$$

- A komplementer komplementere visszadja az eredeti gráfot: $\\overline{\\overline{G}} = G$.`,
  },
  {
    type: 'rule',
    title: 'Összefüggőség és komplementer',
    levels: EMELT,
    body: `**Klasszikus emelt szintű tétel:** Bármely egyszerű $G$ gráfra igaz, hogy $G$ és $\\overline{G}$ közül **legalább az egyik összefüggő**.

*Bizonyítás:* Ha $G$ összefüggő, készen vagyunk. Ha $G$ **nem** összefüggő, akkor legalább két komponense van. Válasszunk bármely két $u, v$ csúcsot $\\overline{G}$-ben:
- Ha $u$ és $v$ $G$-ben **különböző** komponensben van, akkor $G$-ben nincs közöttük él → $\\overline{G}$-ben **van** köztük él!
- Ha $u$ és $v$ $G$-ben **ugyanabban** a komponensben van, vegyünk egy $w$ csúcsot egy **másik** komponensből → $G$-ben sem $u$–$w$, sem $v$–$w$ nem él → $\\overline{G}$-ben az $u - w - v$ út összeköti őket!
Tehát $\\overline{G}$ összefüggő.`,
  },
  {
    type: 'tip',
    title: 'Komplementer-trükk nagy fokszámoknál',
    levels: EMELT,
    body: `Ha egy feladatban 7 vagy 8 csúcsú gráfnál sok **nagy fokszám** (pl. $5, 6, 7$) szerepel, sokszor sokkal könnyebb a **komplementer gráfot** lerajzolni (ahol a fokszámok kicsik: $0, 1, 2$), és utána „megfordítani” az éleket! Mérkőzéses feladatban $\\overline{G}$ pontosan a **még hátralévő meccsek** gráfja.`,
  },

  // ── 10. Izomorf gráfok és a fokszámsorozat (EMELT) ─────────
  { type: 'section', title: 'Izomorf gráfok és a fokszámsorozat', levels: EMELT },
  {
    type: 'definition',
    term: 'Izomorf gráfok',
    levels: EMELT,
    body: `Két egyszerű gráf, $G_1 = (V_1, E_1)$ és $G_2 = (V_2, E_2)$ **izomorf** (jele $G_1 \\cong G_2$), ha létezik a csúcshalmazaik között olyan kölcsönösen egyértelmű megfeleltetés (bijekció) $f: V_1 \\to V_2$, amely **megőrzi az éleket**: bármely $u, v \\in V_1$ esetén $u$ és $v$ pontosan akkor szomszédos $G_1$-ben, ha $f(u)$ és $f(v)$ szomszédos $G_2$-ben.

Szemléletesen: két gráf izomorf, ha **ugyanazt a szerkezetet** írják le, legfeljebb a csúcsok elnevezése és a rajz elrendezése különbözik.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <IsomorphicVsNonIsomorphicFig />,
    caption: 'Balra: két izomorf gráf (a $C_4$ négyzetként és keresztezve lerajzolva). Jobbra: két nem izomorf 6 csúcsú gráf azonos $(2,2,2,2,2,2)$ fokszámsorozattal.',
  },
  {
    type: 'rule',
    title: 'Izomorfia-invariánsok (hogyan bizonyítsuk, hogy NEM izomorfak?)',
    levels: EMELT,
    body: `Ha $G_1 \\cong G_2$, akkor az alábbi tulajdonságoknak **mind egyezniük kell**:
- csúcsok száma és élek száma,
- **fokszámsorozat**,
- komponensek száma (összefüggőség),
- az adott hosszúságú körök (pl. háromszögek) száma,
- az azonos fokú csúcsok szomszédainak fokszámai.

**VIGYÁZAT!** Az azonos csúcsszám, élszám és fokszámsorozat **szükséges, de NEM elégséges** feltétel! Ahogy a fenti ábra is mutatja, $C_6$ és két különálló háromszög ($K_3 \\cup K_3$) egyaránt $(2,2,2,2,2,2)$ fokszámsorozatú, mégsem izomorfak.`,
  },
  {
    type: 'tip',
    title: 'Hogyan bizonyíts izomorfiát vagy nem-izomorfiát?',
    levels: EMELT,
    body: `- **Ha izomorfak:** add meg konkrétan a csúcsok párosítását ($A \\leftrightarrow 1, B \\leftrightarrow 2, \\dots$), és ellenőrizd, hogy minden él átmegy élbe! (Kezdd a ritka/egyedi fokszámú csúcsokkal.)
- **Ha NEM izomorfak:** elég **egyetlen** szerkezeti különbséget mutatnod (pl. az egyikben van háromszög, a másikban nincs; az egyik összefüggő, a másik 2 komponensű; az egyikben a két 3 fokú csúcs szomszédos, a másikban nem).`,
  },

  // ── 11. Fokszámsorozatok vizsgálata és realizálhatóság (EMELT) ──
  { type: 'section', title: 'Fokszámsorozatok vizsgálata és realizálhatóság', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten (és nehezebb középszintű feladatokban is) gyakori kérdés: **létezik-e egyszerű gráf** adott fokszámsorozattal? A páros összeg és a $0 \\le d_i \\le n - 1$ feltétel **nem mindig elég**! Például a $(3, 3, 3, 1)$ sorozatban 4 csúcs van, az összeg $10$ (páros), minden fokszám $\\le 3$, és nincs $0$ – mégsem létezik ilyen egyszerű gráf!

*Miért?* Ha 4 csúcsból háromnak a fokszáma $3$, akkor mindhárom össze van kötve a maradék 3 csúccsal, tehát a negyedik csúcsba mindháromtól fut él, vagyis a negyedik csúcs fokszáma legalább $3$, nem lehet $1$.`,
  },
  {
    type: 'rule',
    title: 'Szisztematikus redukció (Havel–Hakimi gondolat)',
    levels: EMELT,
    body: `Ha el akarod dönteni, megvalósítható-e egy nemnövekvő fokszámsorozat $d_1 \\ge d_2 \\ge \\dots \\ge d_n$ egyszerű gráffal:
1. Vedd a legnagyobb fokú csúcsot ($d_1$), és kösd össze a következő **$d_1$ darab legnagyobb fokú** csúccsal!
2. Töröld $d_1$-et, a következő $d_1$ szám mindegyikéből **vonj ki 1-et**, és rendezd újra nemnövekvő sorrendbe!
3. Ismételd addig, amíg csupa $0$-t nem kapsz (**létezik**, és a lépések visszaadják a konkrét gráfot!), vagy amíg negatív szám / ellentmondás nem jelenik meg (**nem létezik**).

*Példa:* $(3, 3, 2, 2, 2) \\to (2, 1, 1, 2) \\text{ rendezve } (2, 2, 1, 1) \\to (1, 0, 1) \\text{ rendezve } (1, 1, 0) \\to (0, 0)$ → **létezik!**`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: 'Egy 7 csúcsú egyszerű gráfnak 9 éle van. Hány éle van a komplementer gráfjának?',
        options: ['$12$', '$14$', '$11$'],
        correct: 0,
        feedback: '$K_7$ élszáma $\\frac{7 \\cdot 6}{2} = 21$, tehát $|E(\\overline{G})| = 21 - 9 = 12$.',
      },
      {
        question: 'Egy 6 csúcsú egyszerű gráf fokszámsorozata $(5, 4, 3, 2, 2, 2)$. Mi a komplementer gráf fokszámsorozata?',
        options: ['$(0, 1, 2, 3, 3, 3)$', '$(1, 2, 3, 4, 4, 4)$', '$(5, 4, 3, 2, 2, 2)$'],
        correct: 0,
        feedback: 'Mivel $n - 1 = 5$, minden fokszámot $5$-ből vonunk ki: $5-5=0$, $5-4=1$, $5-3=2$, $5-2=3$ (háromszor).',
      },
      {
        question: 'Melyik állítás **hamis** két izomorf gráfról?',
        options: [
          'Azonos a fokszámsorozatuk',
          'Azonos a komponenseik száma',
          'Ha két gráfnak azonos a fokszámsorozata, akkor biztosan izomorfak',
        ],
        correct: 2,
        feedback: 'Az izomorfiából következik az azonos fokszámsorozat és komponensszám, de fordítva nem igaz (pl. $C_6$ és $K_3 \\cup K_3$).',
      },
    ],
  },

  // ── Összefoglalók és átvezetés ─────────────────────────────
  {
    type: 'summary',
    items: [
      '**Egyszerű gráf:** nincs hurokél és nincs többszörös él; minden csúcsra $0 \\le d(v) \\le n - 1$, és $0$ meg $n - 1$ nem lehet egyszerre fokszám.',
      '**Kézfogás-tétel:** $\\sum d(v) = 2|E|$. Következmény: a páratlan fokú csúcsok száma mindig páros.',
      '**Teljes gráf ($K_n$):** minden csúcspár össze van kötve, minden fokszám $n - 1$, élszáma $\\frac{n(n - 1)}{2}$.',
      '**Összefüggő gráf:** bármely két csúcs között vezet út; legalább $n - 1$ éle van.',
      '**Fa:** összefüggő, körmentes gráf; pontosan $n - 1$ éle van, és ($n \\ge 2$ esetén) legalább két 1 fokú csúcsa (levele).',
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Séta vs. út vs. körséta vs. kör:** a sétában ismétlődhet csúcs és él; az útban minden csúcs különböző; a körséta zárt séta; a kör zárt, legalább 3 hosszú, csak a kezdő=végpont azonos.',
      '**Komplementer gráf ($\\overline{G}$):** $d_{\\overline{G}}(v) = (n - 1) - d_G(v)$ és $|E(G)| + |E(\\overline{G})| = \\binom{n}{2}$. $G$ és $\\overline{G}$ közül legalább az egyik összefüggő.',
      '**Izomorfia:** élőrző bijekció a csúcsok között. Azonos fokszámsorozat szükséges, de **nem elégséges** (ellenpélda: $C_6 \\not\\cong K_3 \\cup K_3$).',
      '**Fokszámsorozat realizálhatósága:** a kézfogás-tételen és a $0 \\le d_i \\le n - 1$ korláton túl az ismételt redukció (legnagyobb fokszám bekötése a következő legnagyobbakhoz) dönti el.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Nézd meg a kidolgozott feladatokban, hogyan működik a kézfogás-tétel, a bajnokságok és ismeretségek modellezése, a fák élszáma, valamint az emelt szintű komplementer- és izomorfia-feladatok pontozott megoldása!',
  },
];
