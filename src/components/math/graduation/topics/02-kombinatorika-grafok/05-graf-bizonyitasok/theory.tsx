import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  DegreeSequenceRealizabilityFigure,
  GraphOrComplementConnectedFigure,
  HandshakingOddParityFigure,
  LongestPathLeafFigure,
  RamseyK6Figure,
  SameDegreePigeonholeFigure,
  TreeEquivalenceFigure,
  TreeLeafInductionFigure,
} from './figures';

const EMELT: GradLevel[] = ['emelt'];

export const lesson: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: EMELT,
    body: 'Ez az altéma **kizárólag emelt szintű** tananyag! Az emelt írásbelin (jellemzően a II. rész 12–16 pontos feladataiban) és különösen az **emelt szóbeli érettségin** kiemelt helyet kapnak a gráfelméleti tételek precíz kimondása és bizonyítása. A 2024-es NAT-os vizsgaleírás kifejezetten nevesíti a páratlan fokú csúcsok párosságát, a **két azonos fokszámú csúcs tételét**, valamint a **fák élszámának** ($n - 1$) bizonyítását.',
    typicalTasks: [
      'A kézfogás-tétel és a páratlan fokú csúcsok párosságának bizonyítása, majd alkalmazása ismeretségi vagy mérkőzéses feladatokban',
      'Annak igazolása skatulyaelvvel, hogy minden legalább kétpontú egyszerű gráfban van két azonos fokszámú csúcs (és miért nem elég csak $n$ darab fokszámot mondani)',
      'Fák alaptulajdonságainak (levél létezése, $n$ csúcsú fa $n - 1$ élű) precíz bizonyítása leghosszabb úttal és teljes indukcióval',
      'Fokszámsorozat megvalósíthatóságának eldöntése (létezik-e ilyen egyszerű gráf / fa?), illetve klasszikus bizonyítások ($G$ vagy $\\overline{G}$ összefüggő; kétszínű $K_6$ egyszínű háromszöge)',
    ],
  },
  {
    type: 'text',
    body: 'A gráfelméleti bizonyításokban négy visszatérő, elegáns gondolkodási eszköz adja a megoldások gerincét: a **kétszeres leszámlálás** (fokszámösszeg = $2e$), a **skatulyaelv** (azonos fokszámú csúcsok, Ramsey-tétel), a **szélsőérték-elv** (leghosszabb út végpontja levél) és a **teljes indukció** (levél elhagyása egy fából). Ha ezt a négy mintát magabiztosan kezeled, az emelt szintű írásbeli és szóbeli bizonyítási feladatok szinte mindegyike átláthatóvá válik.',
  },

  // =========================================================================
  // 1. SZAKASZ
  // =========================================================================
  {
    type: 'section',
    title: 'A fokszámok összege (kézfogás-tétel) és bizonyítása',
  },
  {
    type: 'definition',
    term: 'Egyszerű gráf és fokszám',
    body: 'Egy $G = (V, E)$ gráf **egyszerű**, ha nem tartalmaz hurokélt (egy csúcsot önmagával összekötő élet) és többszörös élet (két csúcs között legfeljebb egy él fut). Egy $v \\in V$ csúcs **fokszáma** – jele $\\deg(v)$ vagy $d(v)$ – a $v$-ből kiinduló élek száma. Egyszerű, $n$ csúcsú gráfban minden csúcsra $0 \\le d(v) \\le n - 1$.',
  },
  {
    type: 'rule',
    title: 'Kézfogás-tétel (a fokszámok összege)',
    body: 'Minden véges (egyszerű, sőt többszörös éleket tartalmazó) $G = (V, E)$ gráfban a csúcsok fokszámainak összege az élek számának kétszerese:\n$$\\sum_{v \\in V} d(v) = 2|E| = 2e.$$\n**Bizonyítás (kétszeres leszámlálás):** Számoljuk meg az élvégek (illeszkedések) számát kétféleképpen!\n1. **Csúcsonként:** minden $v$ csúcsnál pontosan $d(v)$ darab élvég találkozik, így az élvégek összes száma $\\sum_{v \\in V} d(v)$.\n2. **Élenként:** minden egyes élnek pontosan $2$ végpontja van, így $e$ darab él összesen $2e$ élvéget ad.\n\nA két szám ugyanazt a mennyiséget méri, tehát $\\sum_{v \\in V} d(v) = 2e$.',
  },
  {
    type: 'tip',
    title: 'Mi van hurokél esetén?',
    body: 'A középiskolai érettségin szinte mindig **egyszerű gráfokról** van szó. Ha mégis előfordulna hurokél, a konvenció szerint egy hurokél $2$-vel növeli a csúcs fokszámát – pontosan azért, hogy a $\\sum d(v) = 2e$ kézfogás-tétel ekkor is érvényben maradjon!',
  },

  // =========================================================================
  // 2. SZAKASZ
  // =========================================================================
  {
    type: 'section',
    title: 'A páratlan fokú csúcsok száma páros',
  },
  {
    type: 'rule',
    title: 'Tétel: A páratlan fokú csúcsok száma páros',
    body: 'Minden véges gráfban a páratlan fokszámú csúcsok száma páros (lehet $0, 2, 4, \\dots$).\n\n**Bizonyítás:** Bontsuk a gráf csúcsait két diszjunkt halmazra: a páros fokú csúcsok $P$ halmazára és a páratlan fokú csúcsok $Q$ halmazára. A kézfogás-tétel szerint:\n$$\\sum_{v \\in P} d(v) + \\sum_{v \\in Q} d(v) = 2e.$$\nA jobb oldal ($2e$) páros. A bal oldal első tagja ($\\sum_{v \\in P} d(v)$) páros számok összege, ezért szintén páros. Ebből következik, hogy a második tagnak:\n$$\\sum_{v \\in Q} d(v) = 2e - \\sum_{v \\in P} d(v)$$\nis **párosnak** kell lennie. Páratlan számok összege pedig pontosan akkor páros, ha a tagok száma ($|Q|$) páros. Ezzel a tételt igazoltuk.',
  },
  {
    type: 'figure',
    figure: <HandshakingOddParityFigure />,
    caption: 'A 6 csúcsú, 7 élű egyszerű gráf fokszámainak összege 14 = 2·7, a páratlan fokú csúcsok száma pedig 4 (páros).',
  },
  {
    type: 'text',
    body: 'A tétel rendkívül erős **lehetetlenségi bizonyításoknál**: ha egy feladat azt kérdezi, lehetséges-e, hogy egy 9 fős társaságban mindenki pontosan 3 embert ismer, azonnal látszik a válasz: 9 darab páratlan fokú csúcs nem létezhet, hiszen a fokszámok összege $9 \\cdot 3 = 27$ páratlan lenne!',
  },
  {
    type: 'tip',
    title: 'Ne keverd össze a két állítást!',
    body: 'A tétel **nem** azt mondja, hogy a gráf csúcsainak száma páros, és azt sem, hogy a páros fokú csúcsok száma páros! Például egy 3 csúcsú útgráf ($P_3$) fokszámai $1, 2, 1$: a csúcsok száma páratlan ($3$), a páros fokú csúcsok száma is páratlan ($1$), **csak a páratlan fokú csúcsok száma** ($2$) garantáltan páros.',
  },

  // CHECK 1
  {
    type: 'check',
    questions: [
      {
        question: 'Egy 11 csúcsú egyszerű gráfban lehet-e minden csúcs fokszáma 5?',
        options: [
          'Nem, mert a páratlan fokú csúcsok száma 11 lenne, ami páratlan.',
          'Igen, mert $5 < 11 - 1 = 10$, tehát elfér ennyi él.',
          'Igen, mert egy 11 csúcsú teljes gráfban minden csúcs foka páros, és elhagyhatunk éleket.',
        ],
        correct: 0,
        feedback: 'Ha 11 csúcs mindegyike 5 fokú lenne, akkor a fokszámok összege $11 \\cdot 5 = 55$ lenne, ami páratlan – ez ellentmond a kézfogás-tételnek (a páratlan fokú csúcsok száma mindig páros).',
      },
      {
        question: 'Egy 15 csúcsú egyszerű gráfban pontosan 8 páros fokú csúcs van. Létezhet-e ilyen gráf?',
        options: [
          'Igen, mert a páros fokú csúcsok száma páros.',
          'Nem, mert ekkor $15 - 8 = 7$ páratlan fokú csúcs lenne.',
          'Csak akkor, ha a gráf nem összefüggő.',
        ],
        correct: 1,
        feedback: 'Ha 15 csúcsból 8 páros fokú, akkor a maradék $15 - 8 = 7$ csúcs páratlan fokú lenne. De a páratlan fokú csúcsok száma nem lehet páratlan (7), így ilyen gráf nem létezik!',
      },
      {
        question: 'Egy egyszerű gráf fokszámai: $4, 4, 3, 2, 2, 1$. Hány éle van a gráfnak?',
        options: ['16', '8', '9'],
        correct: 1,
        feedback: 'A fokszámok összege $4 + 4 + 3 + 2 + 2 + 1 = 16$. A kézfogás-tétel szerint $2e = 16$, vagyis $e = 8$ éle van a gráfnak.',
      },
    ],
  },

  // =========================================================================
  // 3. SZAKASZ
  // =========================================================================
  {
    type: 'section',
    title: 'Két azonos fokszámú csúcs tétele',
  },
  {
    type: 'rule',
    title: 'Tétel: Két azonos fokszámú csúcs létezése',
    body: 'Minden legalább kétpontú ($n \\ge 2$) **egyszerű** gráfban létezik két olyan különböző csúcs, amelyeknek a fokszáma megegyezik.\n\n**Bizonyítás (skatulyaelvvel):**\nEgy $n$ csúcsú egyszerű gráfban egy csúcs fokszáma legfeljebb $n - 1$ és legalább $0$ lehet, tehát az értékek a $\\{0, 1, 2, \\dots, n - 1\\}$ halmazból kerülhetnek ki. Ez első látásra $n$ különböző érték – ami még **nem** elég a skatulyaelvhez!\n\nA kulcsészrevétel az, hogy a **$0$ és az $n - 1$ fokszám nem fordulhat elő egyszerre** ugyanabban a gráfban:\n- Ha van $n - 1$ fokú csúcs, akkor ő minden más csúccsal össze van kötve, tehát minden másik csúcs foka legalább $1$ (nem lehet $0$ fokú csúcs).\n- Megfordítva: ha van $0$ fokú (izolált) csúcs, akkor ő senkivel sincs összekötve, tehát egyetlen csúcs sem lehet összekötve a többi $n - 1$ csúcs mindegyikével (nem lehet $n - 1$ fokú csúcs).\n\nÍgy két eset lehetséges:\n1. **Van $0$ fokú csúcs:** ekkor a lehetséges fokszámok $\\{0, 1, \\dots, n - 2\\}$ (legfeljebb $n - 1$ különböző érték).\n2. **Nincs $0$ fokú csúcs:** ekkor a lehetséges fokszámok $\\{1, 2, \\dots, n - 1\\}$ (szintén legfeljebb $n - 1$ különböző érték).\n\nMindkét esetben $n$ darab csúcsot osztunk szét legfeljebb $n - 1$ darab lehetséges fokszám (skatulya) közé, tehát a **skatulyaelv** értelmében biztosan van két különböző csúcs, amelynek a fokszáma megegyezik.',
  },
  {
    type: 'figure',
    figure: <SameDegreePigeonholeFigure />,
    caption: 'A skatulyaelv működése n = 5 csúcs esetén: a 0 és a 4 fokszám kizárja egymást, így mindig legfeljebb 4 skatulya marad az 5 csúcsnak.',
  },
  {
    type: 'tip',
    title: 'Mitől bukik el a tétel, ha a gráf nem egyszerű?',
    body: 'A bizonyításban a „**legfeljebb $n - 1$ fokszám**” feltételhez elengedhetetlen, hogy a gráf **egyszerű** legyen! Többszörös élekkel már 2 csúcson is csinálhatunk különböző fokszámokat nem: 2 csúcson hurokéllel (pl. egyik csúcson 1 hurokél, másik csúcson 0 él → fokszámok $2$ és $0$) rögtön megdől az állítás!',
  },

  // =========================================================================
  // 4. SZAKASZ
  // =========================================================================
  {
    type: 'section',
    title: 'Fák: miért van minden fában levél?',
  },
  {
    type: 'definition',
    term: 'Fa, erdő és levél',
    body: 'A **fa** összefüggő, körmentes egyszerű gráf. Az **erdő** körmentes egyszerű gráf (amelynek minden összefüggőségi komponense fa). A fa $1$ fokú csúcsait **leveleknek** (végpontoknak) nevezzük.',
  },
  {
    type: 'rule',
    title: 'Tétel: Minden legalább kétpontú fában van legalább két levél',
    body: 'Minden $n \\ge 2$ csúcsú fában van legalább két $1$ fokú csúcs (levél).\n\n**Bizonyítás (a leghosszabb út módszere – szélsőérték-elv):**\nMivel a gráf véges, véges sok út van benne, ezért létezik benne **leghosszabb út** (olyan út, amely a legtöbb élt tartalmazza). Jelölje ezt a $v_1 - v_2 - \\dots - v_k$ út! Mivel a fa összefüggő és $n \\ge 2$, biztosan van benne él, tehát $k \\ge 2$, így $v_1$ és $v_k$ két **különböző** csúcs.\n\nBelátjuk, hogy $v_k$ levél, azaz $d(v_k) = 1$:\n- Mivel $v_k$ a $v_{k-1}$-hez kapcsolódik, $d(v_k) \\ge 1$.\n- Tegyük fel indirekt, hogy $d(v_k) \\ge 2$, azaz $v_k$-nak van egy $v_{k-1}$-től különböző $w$ szomszédja.\n  - **(a) eset:** Ha $w$ nem szerepel a $v_1, \\dots, v_k$ úton, akkor a $v_1 - \\dots - v_k - w$ út szigorúan hosszabb lenne – ellentmondás azzal, hogy a leghosszabb utat választottuk!\n  - **(b) eset:** Ha $w = v_i$ valamely $1 \\le i \\le k - 2$ csúcs az útról, akkor a $v_i - v_{i+1} - \\dots - v_k - v_i$ élsorozat **kört** alkotna – ellentmondás azzal, hogy a fa körmentes!\n\nMindkét eset ellentmondásra vezet, ezért $d(v_k) = 1$. Ugyanezzel a gondolatmenettel $d(v_1) = 1$ is igaz, tehát a fában **legalább két levél** van.',
  },
  {
    type: 'figure',
    figure: <LongestPathLeafFigure />,
    caption: 'A leghosszabb út végpontjának nem lehet másik szomszédja: új csúcsra menve hosszabb utat, régi csúcsra menve kört kapnánk.',
  },
  {
    type: 'tip',
    title: 'Mikor van pontosan két levél egy fában?',
    body: 'Ha egy $n \\ge 2$ csúcsú fában **pontosan 2 levél** van, akkor a gráf szükségképpen egy **útgráf** ($P_n$): egyetlen belső csúcsának sem lehet 2-nél nagyobb foka (mert a fokszámok összege $2(n-1)$, a két levél $1+1=2$, így a maradék $n-2$ darab legalább 2 fokú csúcs fokszámösszege $2n-4$, tehát mindegyik foka pontosan $2$).',
  },

  // CHECK 2
  {
    type: 'check',
    questions: [
      {
        question: 'Miért nem elég a két azonos fokszámú csúcs bizonyításában annyit mondani, hogy a fokszámok $0, 1, \\dots, n - 1$ lehetnek?',
        options: [
          'Mert az $n$ különböző érték $n$ csúcsra még nem kényszerít ki ütközést a skatulyaelvvel; ki kell zárni, hogy $0$ és $n-1$ egyszerre szerepeljen.',
          'Mert egy egyszerű gráfban nem lehet $0$ fokú csúcs.',
          'Mert $n - 1$ fokszám csak teljes gráfban fordulhat elő.',
        ],
        correct: 0,
        feedback: 'A $\\{0, 1, \\dots, n-1\\}$ halmaz $n$ elemű, amibe $n$ csúcs még beférne ütközés nélkül. A döntő lépés annak belátása, hogy $0$ és $n-1$ egyszerre nem jelenhet meg, így csak $n-1$ skatulya marad.',
      },
      {
        question: 'A leghosszabb út bizonyításában melyik tulajdonságnak mond ellent, ha a $v_k$ végpont egy korábbi $v_i$ ($i \\le k-2$) csúcshoz kapcsolódna?',
        options: [
          'Az összefüggőségnek.',
          'A körmentességnek.',
          'A kézfogás-tételnek.',
        ],
        correct: 1,
        feedback: 'Ha $v_k$ össze lenne kötve $v_i$-vel ($i \\le k - 2$), akkor $v_i - v_{i+1} - \\dots - v_k - v_i$ egy kört alkotna, ami ellentmond annak, hogy a fa körmentes.',
      },
      {
        question: 'Igaz-e, hogy minden $n \\ge 2$ csúcsú körmentes gráfban (erdőben) van legalább két levél?',
        options: [
          'Igen, minden körmentes gráfra igaz.',
          'Nem, mert ha az erdőnek egyáltalán nincs éle (üres gráf), akkor minden csúcsa 0 fokú, tehát egyetlen levele sincs.',
          'Csak akkor, ha $n$ páros.',
        ],
        correct: 1,
        feedback: 'Az összefüggőség (vagy legalább egy él megléte) kell! Az $n$ izolált csúcsból álló gráf körmentes, mégis $0$ levele van.',
      },
    ],
  },

  // =========================================================================
  // 5. SZAKASZ
  // =========================================================================
  {
    type: 'section',
    title: 'Az n csúcsú fa éleinek száma n − 1',
  },
  {
    type: 'rule',
    title: 'Tétel: Az n csúcsú fa élszáma e = n − 1',
    body: 'Minden $n$ csúcsú ($n \\ge 1$) fa éleinek száma pontosan $n - 1$.\n\n**Bizonyítás (teljes indukcióval a csúcsok $n$ számára):**\n1. **Alapeset ($n = 1$):** Az $1$ csúcsú egyszerű gráfnak $0 = 1 - 1$ éle van, így az állítás igaz.\n2. **Indukciós feltevés:** Tegyük fel, hogy valamely $k \\ge 1$ egész számra minden $k$ csúcsú fa élszáma $k - 1$.\n3. **Indukciós lépés ($k + 1$ csúcsra):** Tekintsünk egy tetszőleges $T$, $k + 1$ csúcsú fát! Mivel $k + 1 \\ge 2$, az előző tétel szerint $T$-ben létezik legalább egy **levél**, jelöljük $v$-vel, és az egyetlen hozzá illeszkedő élet $e$-vel.\n   - Hagyjuk el $T$-ből a $v$ csúcsot és az $e$ élet; a kapott $k$ csúcsú gráf legyen $T\'$.\n   - **Körmentesség:** $T\'$ továbbra is körmentes, hiszen élt és csúcsot csak elhagytunk (új kör nem keletkezhetett).\n   - **Összefüggőség:** Bármely két $T\'$-beli $x, y$ csúcs között $T$-ben létezett út. Ez az út nem haladhatott át a $v$ levélen (mert egy út belső csúcsának foka legalább $2$, de $d(v) = 1$), ezért ez az út teljes egészében megmaradt $T\'$-ben is! Tehát $T\'$ összefüggő.\n   - Ezzel igazoltuk, hogy $T\'$ egy $k$ csúcsú **fa**.\n   - Az indukciós feltevés alapján $T\'$-nek $k - 1$ éle van. A $v$ levélhez tartozó $e$ éllel együtt $T$ éleinek száma $(k - 1) + 1 = k = (k + 1) - 1$.\n\nA teljes indukció elve alapján minden $n \\ge 1$ csúcsú fának $n - 1$ éle van.',
  },
  {
    type: 'figure',
    figure: <TreeLeafInductionFigure />,
    caption: 'Az indukciós lépés kulcsa: levél (1 fokú csúcs) elhagyásakor a maradék gráf biztosan összefüggő és körmentes marad.',
  },
  {
    type: 'rule',
    title: 'Következmény: Erdő éleinek száma',
    body: 'Ha egy $n$ csúcsú körmentes gráf (erdő) pontosan $c$ darab összefüggőségi komponensből áll, akkor éleinek száma:\n$$e = n - c.$$\n**Indoklás:** Ha a komponensek csúcsszámai $n_1, n_2, \\dots, n_c$, akkor mindegyik komponens fa, így az élszámok összege $(n_1 - 1) + (n_2 - 1) + \\dots + (n_c - 1) = n - c$.',
  },
  {
    type: 'tip',
    title: 'Szóbelin NE hagyd ki az összefüggőség igazolását!',
    body: 'Az indukciós lépésben a vizsgáztatók kifejezetten figyelik: miért marad **összefüggő** $T\'$? A pontos válasz: mert $v$ **levél** ($d(v) = 1$), így két másik csúcs közötti út nem mehetett át rajta. Ha egy belső csúcsot törölnénk, a fa szétesne több komponensre, és nem alkalmazhatnánk az indukciós feltevést!',
  },

  // =========================================================================
  // 6. SZAKASZ
  // =========================================================================
  {
    type: 'section',
    title: 'A fák ekvivalens jellemzései',
  },
  {
    type: 'text',
    body: 'Egy $n$ csúcsú egyszerű gráfnál három alapvető tulajdonság kapcsolódik szorosan egymáshoz: **(1) összefüggő**, **(2) körmentes**, **(3) $n - 1$ éle van**. A gráfelmélet egyik legfontosabb összefüggése, hogy e három közül **bármely kettő** automatikusan maga után vonja a harmadikat – és egyben jellemzi a fákat!',
  },
  {
    type: 'rule',
    title: 'A fák ekvivalens tulajdonságai (n csúcsú egyszerű gráfra)',
    body: 'Az alábbi állítások mind ekvivalensek egymással:\n1. $G$ **fa** (összefüggő és körmentes).\n2. $G$ **összefüggő** és pontosan **$n - 1$ éle** van.\n3. $G$ **körmentes** és pontosan **$n - 1$ éle** van.\n4. $G$ **bármely két csúcsa között pontosan egy út** vezet.\n5. $G$ **minimális összefüggő** (összefüggő, de bármelyik élét törölve szétesik).\n6. $G$ **maximális körmentes** (körmentes, de bármely két nem szomszédos csúcsát összekötve kör keletkezik).',
  },
  {
    type: 'figure',
    figure: <TreeEquivalenceFigure />,
    caption: 'A fa az összefüggőség és a körmentesség határán egyensúlyoz: egyetlen él elhagyása szétszakítja, egyetlen új él kört hoz létre.',
  },
  {
    type: 'rule',
    title: 'Minimális élszám összefüggőséghez (feszítőfa)',
    body: 'Minden $n$ csúcsú **összefüggő** gráfnak legalább $n - 1$ éle van. Ha több mint $n - 1$ éle van, akkor biztosan tartalmaz kört; a körökből egyesével éleket elhagyva (ami nem bontja meg az összefüggőséget) végül egy $n - 1$ élű fához, úgynevezett **feszítőfához** jutunk.',
  },

  // CHECK 3
  {
    type: 'check',
    questions: [
      {
        question: 'Egy 12 csúcsú egyszerű gráfnak 11 éle van. Biztosan fa-e ez a gráf?',
        options: [
          'Igen, mert $e = n - 1$ mindig fát jelent.',
          'Nem biztos: csak akkor fa, ha emellett összefüggő VAGY körmentes is.',
          'Csak akkor, ha nincs benne 1 fokú csúcs.',
        ],
        correct: 1,
        feedback: 'Egyedül az $e = n - 1$ élszám nem elég! Lehet például egy izolált csúcs + egy kört tartalmazó komponens (pl. 11 csúcson 11 él, ami egy kör) – ilyenkor nem összefüggő és nem is körmentes.',
      },
      {
        question: 'Egy 15 csúcsú erdőnek (körmentes gráfnak) 11 éle van. Hány összefüggőségi komponensből áll?',
        options: ['3', '4', '5'],
        correct: 1,
        feedback: 'Erdőre $e = n - c$, tehát $11 = 15 - c \\implies c = 4$ komponensből (4 fából) áll.',
      },
      {
        question: 'Egy 10 csúcsú összefüggő gráfnak 14 éle van. Legalább hány élet kell elhagyni belőle, hogy fát kapjunk?',
        options: ['4', '5', '6'],
        correct: 1,
        feedback: 'Egy 10 csúcsú fának pontosan $10 - 1 = 9$ éle van. Mivel most 14 éle van, pontosan $14 - 9 = 5$ élet kell (körökből) elhagyni.',
      },
    ],
  },

  // =========================================================================
  // 7. SZAKASZ
  // =========================================================================
  {
    type: 'section',
    title: 'Klasszikus gráfelméleti bizonyítások',
  },
  {
    type: 'text',
    body: 'Az emelt érettségin a tantervi tételek mellett rendszeresen felbukkannak olyan **klasszikus, 4–6 soros bizonyítási feladatok**, amelyek komplementer gráfra, skatulyaelvre vagy élszám-becslésre épülnek. Az alábbi két tételt érdemes mintaként ismerni.',
  },
  {
    type: 'rule',
    title: '1. klasszikus tétel: G vagy komplementere összefüggő',
    body: 'Minden egyszerű $G$ gráf esetén $G$ vagy a komplementere ($\\overline{G}$) **összefüggő** (lehet mindkettő is).\n\n**Bizonyítás:**\nHa $G$ összefüggő, akkor készen vagyunk. Tegyük fel, hogy $G$ **nem összefüggő**! Ekkor legalább két összefüggőségi komponense van. Megmutatjuk, hogy $\\overline{G}$ összefüggő, azaz bármely két különböző $u, v$ csúcs között van út $\\overline{G}$-ben:\n- **1. eset ($u$ és $v$ különböző komponensben van $G$-ben):** Akkor $G$-ben nincs közöttük él, tehát $\\overline{G}$-ben **közvetlen él** köti össze őket ($u - v$).\n- **2. eset ($u$ és $v$ ugyanabban a komponensben van $G$-ben):** Mivel $G$ nem összefüggő, van egy másik komponensben lévő $w$ csúcs. Sem $u$, sem $v$ nincs összekötve $w$-vel $G$-ben, ezért $\\overline{G}$-ben mindkét él megvan: $u - w - v$ egy $2$ hosszúságú út $u$ és $v$ között!\n\nTehát $\\overline{G}$-ben bármely két csúcs elérhető legfeljebb 2 lépésben, így $\\overline{G}$ összefüggő.',
  },
  {
    type: 'figure',
    figure: <GraphOrComplementConnectedFigure />,
    caption: 'Ha G nem összefüggő, a különböző komponensek között minden keresztél megjelenik Ḡ-ben, így Ḡ biztosan összefüggő.',
  },
  {
    type: 'rule',
    title: '2. klasszikus tétel: Kétszínű K₆ egyszínű háromszöge (Ramsey-tétel)',
    body: 'Egy 6 fős társaságban bármely két ember vagy ismeri egymást (piros él), vagy nem ismeri egymást (kék él). **Biztosan van 3 olyan ember, akik vagy kölcsönösen ismerik egymást, vagy kölcsönösen nem ismerik egymást** (vagyis a kétszínezett $K_6$-ban mindig van egyszínű háromszög).\n\n**Bizonyítás (skatulyaelv + esetszétválasztás):**\n1. Válasszunk ki egy tetszőleges $v_1$ csúcsot! Ebből pontosan $5$ él indul a többi csúcsba, és ezek $2$ színnel (piros, kék) vannak színezve.\n2. A **skatulyaelv** miatt e $5$ él közül legalább $\\lceil 5/2 \\rceil = 3$ azonos színű. Az általánosság megszorítása nélkül tegyük fel, hogy a $v_1 v_2$, $v_1 v_3$, $v_1 v_4$ élek **pirosak**.\n3. Vizsgáljuk a $v_2, v_3, v_4$ csúcsok közötti három élet ($v_2 v_3$, $v_3 v_4$, $v_2 v_4$):\n   - **Ha van köztük piros él** (pl. $v_2 v_3$ piros): akkor a $v_1 v_2 v_3$ háromszög mindhárom éle **piros**.\n   - **Ha nincs köztük piros él:** akkor mindhárom él kék, így a $v_2 v_3 v_4$ háromszög mindhárom éle **kék**.\n\nMindkét esetben találtunk egyszínű háromszöget.',
  },
  {
    type: 'figure',
    figure: <RamseyK6Figure />,
    caption: 'A K₆ kétszínezésének bizonyítása: v₁-ből legalább 3 egyszínű él indul ki, a másik három csúcs közötti élek pedig eldöntik a háromszög színét.',
  },
  {
    type: 'tip',
    title: 'Miért éles a 6? Mi történik 5 csúcson?',
    body: 'Az 5 csúcsú teljes gráf ($K_5$) élei kiszínezhetők két színnel egyszínű háromszög nélkül: a külső ötszög ($C_5$) élei legyenek pirosak, a belső 5-ágú csillag (átlók) élei pedig kékek! Sem a külső ötszög, sem a belső csillag nem tartalmaz háromszöget. Ezért az $n = 6$ a legkisebb csúcsszám, amelyre az állítás már mindig igaz.',
  },

  // =========================================================================
  // 8. SZAKASZ
  // =========================================================================
  {
    type: 'section',
    title: 'Fokszámsorozat megvalósíthatósága',
  },
  {
    type: 'text',
    body: 'Gyakori érettségi kérdés: **„Létezik-e olyan egyszerű gráf (vagy fa), amelynek csúcsai pontosan a megadott fokszámúak?”** Ilyenkor a fokszámösszeg párossága csak **szükséges**, de nem elégséges feltétel! Ha a válasz **nem**, egyszerű logikai ellentmondást keresünk; ha **igen**, akkor a legjobb bizonyítás, ha konkrétan **lerajzoljuk** (vagy éllistával megadjuk) a gráfot.',
  },
  {
    type: 'rule',
    title: 'Ellenőrzőlista fokszámsorozatokhoz (egyszerű gráf)',
    body: 'Egy $d_1 \\ge d_2 \\ge \\dots \\ge d_n \\ge 0$ sorozat megvalósíthatóságának gyors szűrése:\n1. **Kézfogás-feltétel:** A fokszámok összege **páros** (páratlan fokú csúcsok száma páros).\n2. **Maximum-feltétel:** $d_1 \\le n - 1$, és **$0$ meg $n - 1$ nem szerepelhet egyszerre**.\n3. **Több nagy fokú csúcs kizárása:** Ha van $k$ darab $n - 1$ fokú csúcs, akkor minden másik csúcs foka legalább $k$!\n4. **Redukció (Havel–Hakimi ötlet):** A legnagyobb fokú ($d_1$) csúcsot kössük össze a $d_1$ darab következő legnagyobb fokú csúccsal, majd töröljük $d_1$-et és csökkentsük $1$-gyel az említett $d_1$ csúcs fokszámát. A kapott rövidebb sorozat pontosan akkor megvalósítható, ha az eredeti is az!',
  },
  {
    type: 'rule',
    title: 'Fokszámsorozat fa esetén',
    body: 'Egy $n \\ge 2$ elemű, pozitív egészekből álló $(d_1, d_2, \\dots, d_n)$ sorozat **pontosan akkor** lehet egy fa fokszámsorozata, ha:\n$$d_i \\ge 1 \\text{ minden } i\\text{-re, és } \\sum_{i=1}^{n} d_i = 2(n - 1).$$\nIlyenkor mindig létezik fa, mert a kézfogás-összeg pontosan $2(n-1)$, a $0$ fokú csúcs ki van zárva, és mindig marad legalább két $1$-es (levél), amelyet indukciósan le lehet csatolni egy nagyobb fokú csúcsról.',
  },
  {
    type: 'figure',
    figure: <DegreeSequenceRealizabilityFigure />,
    caption: 'A (3, 3, 2, 2, 2) sorozat megvalósítható egy 5 csúcsú egyszerű gráffal, míg a (4, 4, 2, 2, 0) páros összege ellenére lehetetlen.',
  },

  // CHECK 4
  {
    type: 'check',
    questions: [
      {
        question: 'Létezhet-e olyan 6 csúcsú egyszerű gráf, amelynek fokszámai: $5, 5, 3, 2, 2, 1$?',
        options: [
          'Igen, mert a fokszámok összege 18 (páros), és minden fokszám $\\le 5$.',
          'Nem, mert ha két 5 fokú csúcs van, akkor mindegyikük össze van kötve az összes többivel, így nem lehet 1 fokú csúcs.',
          'Csak akkor, ha a gráf nem összefüggő.',
        ],
        correct: 1,
        feedback: 'Mindkét 5 fokú csúcs az összes többi 5 csúccsal szomszédos, tehát minden más csúcsnak legalább $2$ szomszédja van! Így $1$ fokú csúcs nem létezhet.',
      },
      {
        question: 'Létezik-e olyan 6 csúcsú fa, amelynek fokszámai $4, 2, 1, 1, 1, 1$?',
        options: [
          'Igen, mert minden fokszám $\\ge 1$ és az összegük $4+2+1+1+1+1 = 10 = 2(6-1)$.',
          'Nem, mert van benne 4 fokú csúcs, ami túl nagy.',
          'Nem, mert páros sok 1-es van benne.',
        ],
        correct: 0,
        feedback: 'Egy 6 csúcsú fában a fokszámok összege $2(6-1) = 10$, és minden fokszám pozitív. A $(4,2,1,1,1,1)$ megvalósítható: egy 4 fokú csúcshoz kapcsolunk három levelet és egy 2 fokú csúcsot, amelyhez még egy levél csatlakozik.',
      },
      {
        question: 'Ha $G$ egy 5 csúcsú egyszerű gráf, amely nem összefüggő, mit tudunk biztosan a $\\overline{G}$ komplementer gráfról?',
        options: [
          '$\\overline{G}$ biztosan fa.',
          '$\\overline{G}$ biztosan összefüggő.',
          '$\\overline{G}$ biztosan nem tartalmaz kört.',
        ],
        correct: 1,
        feedback: 'A tétel szerint $G$ és $\\overline{G}$ közül legalább az egyik összefüggő; mivel $G$ nem összefüggő, $\\overline{G}$ biztosan összefüggő (de tartalmazhat kört, így nem feltétlenül fa).',
      },
    ],
  },

  // =========================================================================
  // 9. SZAKASZ
  // =========================================================================
  {
    type: 'section',
    title: 'A szóbeli érettségi gráfelméleti tételei',
  },
  {
    type: 'text',
    body: 'Az emelt szintű szóbeli vizsgán gyakran egy teljes tételt kell kifejtened: definíciók, tétel pontos kimondása, precíz bizonyítás és egy saját példa vagy alkalmazás. Ha a következő sorrendet követed, biztosan nem marad ki pontot érő elem:',
  },
  {
    type: 'rule',
    title: 'A szóbeli bizonyítás 4 lépéses váza',
    body: '1. **Alapfogalmak pontos tisztázása:** Mondd ki, hogy **egyszerű** (hurok- és többszörös él nélküli) véges gráfról beszélsz, és definiáld a tételben szereplő fogalmakat (fokszám, összefüggőség, kör, út, fa, levél).\n2. **A tétel pontos kimondása feltételekkel:** Ne hagyd le a feltételeket! Például: „Minden **legalább kétpontú, egyszerű** gráfban van két azonos fokszámú csúcs.”\n3. **Lépésenkénti bizonyítás:** Nevezz meg minden felhasznált elvet (kétszeres leszámlálás, skatulyaelv, indirekt feltevés, teljes indukció), és ellenőrizd a szélső eseteket (pl. $n = 1$, miért marad összefüggő $T\'$).\n4. **Saját példa és ellenpélda:** Mutass egy kis (4–6 csúcsú) rajzot, és említsd meg, mi történik, ha egy feltételt elhagyunk (pl. hurokéllel megdől a két azonos fokszám tétele; nem összefüggő körmentes gráfnál $e = n - c < n - 1$).',
  },
  {
    type: 'tip',
    title: 'Gyakori szóbeli vizsgakérdés a végén',
    body: 'Miután bebizonyítottad, hogy az $n$ csúcsú fa $n - 1$ élű, a vizsgabizottság gyakran visszakérdez: *„És honnan tudtuk biztosan, hogy a fában van levél?”* Mindig készülj fel arra, hogy a két tételt (**levél létezése** + **$n - 1$ él**) egymásra építve, egyben is el tudd mondani!',
  },

  // ÖSSZEFOGLALÁS ÉS ÁTVEZETÉS
  {
    type: 'summary',
    levels: EMELT,
    items: [
      '**Kézfogás-tétel:** $\\sum d(v) = 2e$ (minden él 2 élvéget ad). Következmény: a **páratlan fokú csúcsok száma mindig páros**.',
      '**Két azonos fokszámú csúcs:** $n \\ge 2$ csúcsú egyszerű gráfban a $0$ és az $n - 1$ fokszám kizárja egymást ⇒ legfeljebb $n - 1$ skatulya van $n$ csúcsra ⇒ skatulyaelv.',
      '**Levél létezése:** Minden $n \\ge 2$ csúcsú fában van legalább 2 levél (a **leghosszabb út** két végpontja nem kaphat új szomszédot, mert az vagy hosszabb utat, vagy kört adna).',
      '**Fa élszáma:** Minden $n$ csúcsú fa **$n - 1$ élű** (bizonyítás teljes indukcióval, egy levél és élének elhagyásával; az összefüggőség megmaradását indokolni kell!). $c$ komponensű erdőnél $e = n - c$.',
      '**Fák ekvivalenciái:** Összefüggő + körmentes $\\iff$ összefüggő + $n-1$ él $\\iff$ körmentes + $n-1$ él $\\iff$ bármely két csúcs között egyetlen út vezet.',
      '**Klasszikus bizonyítások:** $G$ vagy $\\overline{G}$ összefüggő; kétszínű $K_6$-ban mindig van egyszínű háromszög ($R(3,3) = 6$).',
      '**Fokszámsorozat:** A páros összeg csak szükséges feltétel; fánál $d_i \\ge 1$ és $\\sum d_i = 2(n-1)$ szükséges és elégséges.',
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: 'Gyakorold a tételek alkalmazását és a pontozott érettségi bizonyítások megírását a **Kidolgozott feladatok** fülön!',
  },
];
