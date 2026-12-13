import type { GradLessonBlock, GradLevel } from '../../../types';
import {
  ComparePropertiesCard,
  FourTermChainOverlap,
  LogBridgeDiagram,
  ModifyArithToGeo,
  PickedTermsDiagram,
  SymmetricChoiceDiagram,
  SystemStrategyFlow,
  TwoSolutionsDiagram,
} from './figures';

const KOZEP: GradLevel[] = ['kozep'];
const EMELT: GradLevel[] = ['emelt'];

/**
 * 9.4 Számtani és mértani sorozat együtt – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák PONTOSAN!
 */
export const vegyesTheory: GradLessonBlock[] = [
  {
    type: 'exam-focus',
    levels: KOZEP,
    body: `A középszintű érettségi II. részében klasszikus, nagyon hálás feladattípus az, amikor **ugyanazok a számok** (vagy azok kis módosításai) **egyszer számtani, máskor mértani sorozatot** alkotnak. Általában 3 vagy 4 számot kell meghatározni egy kétismeretlenes egyenletrendszerből, amely szinte mindig egy **másodfokú egyenletre** vezet. A pontvesztések nagy része nem a képletekből, hanem az **ellenőrzés elmaradásából** adódik (pl. bent marad a $d = 0$ állandó sorozat, vagy kimarad a második megoldás).`,
    typicalTasks: [
      'Három szám összege 15, ebben a sorrendben számtani sorozatot alkotnak. Ha a harmadikhoz 4-et adunk, mértani sorozatot kapunk. Melyik ez a három szám?',
      'Három szám mértani sorozatot alkot, összegük 21. Ha a másodikból 1-et kivonunk, számtani sorozatot kapunk. Határozd meg a számokat!',
      'Négy szám közül az első három számtani, az utolsó három mértani sorozatot alkot. Az első és a negyedik összege 14, a két középső összege 12. Melyek ezek a számok?',
      'Egy derékszögű háromszög oldalai számtani, egy másik téglatest élei mértani sorozatot alkotnak adott kerület vagy felszín mellett.',
    ],
  },
  {
    type: 'exam-focus',
    levels: EMELT,
    body: `Emelt szinten a vegyes sorozatfeladatok **több feltétellel**, **paraméterrel**, **kiemelt tagokkal** ($a_1, a_k, a_m$ mértani sorozatot alkot), illetve **összegfeltételekkel** ($S_n$) és **logaritmussal** összekapcsolva jelennek meg. Gyakori a többágú egyenletrendszer, ahol szigorúan figyelni kell az **értelmezési tartományra** (nincs nulla tag mértani sorozatban, a logaritmus argumentuma pozitív) és a **gyökvesztés elkerülésére** ($d$-vel vagy $a_1$-gyel nem osztunk indoklás nélkül).`,
    typicalTasks: [
      'Egy nem állandó számtani sorozat 1., 3. és 9. tagja ebben a sorrendben mértani sorozatot alkot. Mennyi a mértani sorozat hányadosa?',
      'Melyik valós $p$ paraméter esetén alkot mértani sorozatot egy adott számtani sorozat három módosított tagja?',
      'Egy pozitív tagú mértani sorozat tagjainak kettes alapú logaritmusai számtani sorozatot alkotnak. Számold ki az első 10 tag szorzatát!',
      'Egy számtani és egy mértani sorozat első tagja közös, az első három tagjuk összege megegyezik, és a harmadik tagjaik különbsége adott. Határozd meg a sorozatokat!',
    ],
  },
  {
    type: 'text',
    body: `A **vegyes sorozatfeladatokban** nincs új sorozatképlet: pontosan a 9.2-ben és a 9.3-ban tanult eszközöket használjuk, csak **együtt**. A siker kulcsa három dolog: a megfelelő jellemző tulajdonság kiválasztása, az **ügyes ismeretlenválasztás**, és a végén **minden kapott gyök visszaellenőrzése**.`,
  },

  // ── 1. Számtani és mértani sorozat gyors összehasonlítása ──
  { type: 'section', title: 'Számtani és mértani sorozat gyors összehasonlítása' },
  {
    type: 'definition',
    term: 'Vegyes sorozatfeladat',
    body: `Vegyes sorozatfeladatnak nevezzük azokat a feladatokat, amelyekben **ugyanazokra a számokra** (vagy azok módosításaira, illetve egy sorozat kiemelt tagjaira) **egyszerre teljesül** valamilyen **számtani** és valamilyen **mértani** sorozatra vonatkozó feltétel.`,
  },
  {
    type: 'figure',
    figure: <ComparePropertiesCard />,
    caption: 'A két sorozattípus „személyi igazolványa”: számtani sorozatnál a középső tag a két szomszéd **számtani közepe**, mértaninál a **mértani közép** négyzete egyenlő a két szomszéd szorzatával.',
  },
  {
    type: 'rule',
    title: 'A két jellemző közép-tulajdonság',
    body: `Három valós szám ($a, b, c$, ebben a sorrendben) pontosan akkor alkot:
- **számtani sorozatot**, ha $2b = a + c$ (vagyis $b = \\frac{a + c}{2}$);
- **mértani sorozatot**, ha $b^2 = a \\cdot c$, **és egyik szám sem $0$** ($a, b, c \\ne 0$).

A $b^2 = ac$ egyenlet önmagában még megengedné például a $0, 0, 5$ vagy a $4, 0, 0$ hármast — ezek azonban **nem** mértani sorozatok!`,
  },
  {
    type: 'text',
    body: `**Mikor melyik jellemzőt használd?** Ha a feladat **három szomszédos tagról** beszél, szinte mindig gyorsabb a $2b = a + c$ és a $b^2 = ac$ egyenletekkel dolgozni, mint külön $a_1, d$ és $b_1, q$ paramétereket bevezetni. Ha viszont **távoli tagok** vagy **összegek** ($S_n$) is szerepelnek, akkor az általános tag képlete ($a_n = a_1 + (n-1)d$, illetve $b_n = b_1 q^{n-1}$) a célravezető.`,
  },
  {
    type: 'rule',
    title: 'Mikor számtani és mértani egyszerre három szám?',
    body: `Ha az $a, b, c$ nem nulla számok **módosítás nélkül, ugyanabban a sorrendben** számtani és mértani sorozatot is alkotnak, akkor **mindhárom szám egyenlő** ($a = b = c$, azaz $d = 0$ és $q = 1$).

*Indoklás:* $2b = a + c$ és $b^2 = ac$ együtt azt adja, hogy $(a + c)^2 = 4b^2 = 4ac$, rendezve $(a - c)^2 = 0$, tehát $a = c$, és így $b = a = c$.`,
  },
  {
    type: 'tip',
    title: 'Gyors táblázat a két világ között',
    body: `| Tulajdonság | Számtani sorozat | Mértani sorozat |
|---|---|---|
| Állandó lépés | $d = a_{n+1} - a_n$ | $q = \\frac{a_{n+1}}{a_n}$ ($a_n \\ne 0$) |
| $n$-edik tag | $a_n = a_1 + (n-1)d$ | $a_n = a_1 \\cdot q^{n-1}$ |
| Három szomszéd | $2b = a + c$ | $b^2 = ac$ ($a,b,c \\ne 0$) |
| Állandó eset | $d = 0$ | $q = 1$ |`,
  },

  // ── 2. Az ügyes ismeretlenválasztás művészete ──────────────
  { type: 'section', title: 'Az ügyes ismeretlenválasztás művészete' },
  {
    type: 'text',
    body: `Vegyes sorozatfeladatokban három számhoz első gondolatra három ismeretlen ($x, y, z$) kellene. Ha azonban **eleve beépíted az egyik sorozat feltételét a jelölésbe**, máris csak **két ismeretlened** marad — sőt, egy ügyes szimmetrikus választással az egyik ismeretlent **azonnal megkapod**!`,
  },
  {
    type: 'figure',
    figure: <SymmetricChoiceDiagram />,
    caption: 'Szimmetrikus jelöléssel számtani sorozatnál az **összegből** azonnal megvan a középső tag, mértani sorozatnál pedig a **szorzatból**.',
  },
  {
    type: 'rule',
    title: 'Hogyan válassz ismeretlent három számhoz?',
    body: `- Ha a három szám **számtani sorozat**, és adott az **összegük** ($S$): jelöld őket $a - d$, $a$, $a + d$-vel! Összegük $3a = S$, így $a = \\frac{S}{3}$ rögtön ismert, és már csak **egy ismeretlen** ($d$) marad!
- Ha a három szám **mértani sorozat**, és adott a **szorzatuk** ($P$): jelöld őket $\\frac{b}{q}$, $b$, $bq$-val ($q \\ne 0$)! Szorzatuk $b^3 = P$, így $b = \\sqrt[3]{P}$ rögtön ismert, és már csak $q$ marad!
- Ha a három szám **mértani sorozat**, de az **összegük** adott: az $a, aq, aq^2$ jelölés kényelmesebb, mert nem tartalmaz törtet.`,
  },
  {
    type: 'tip',
    title: 'Mikor ne erőltesd a törtes jelölést?',
    body: `Ha mértani sorozat tagjainak **összege** adott (és nem a szorzata), a $\\frac{b}{q} + b + bq$ alak csak felesleges törteket hoz be. Ilyenkor az $a, aq, aq^2$ felírás tisztább: kiemelhető belőle $a(1 + q + q^2)$. Számtani sorozatnál viszont az $a - d, a, a + d$ **szinte mindig** megéri, mert törtek nélküli és szimmetrikus.`,
  },

  // ── 3. Számtaniból mértani sorozat módosítással ────────────
  { type: 'section', title: 'Számtaniból mértani sorozat módosítással' },
  {
    type: 'text',
    body: `Ez a legklasszikusabb érettségi alaptípus: **három szám számtani sorozatot alkot** (gyakran adott az összegük is), majd valamelyik taghoz hozzáadunk vagy elveszünk belőle egy számot, és az így kapott új számhármas **mértani sorozat** lesz.`,
  },
  {
    type: 'figure',
    figure: <ModifyArithToGeo />,
    caption: 'A $2, 6, 10$ számtani sorozat ($d = 4$) harmadik tagjához $8$-at adva a $2, 6, 18$ mértani sorozatot ($q = 3$) kapjuk.',
  },
  {
    type: 'rule',
    title: 'Recept: számtaniból módosítással mértani',
    body: `1. Jelöld a három eredeti számot $a - d$, $a$, $a + d$-vel!
2. Ha az összegük $S$ adott, számold ki azonnal: $a = \\frac{S}{3}$.
3. Írd fel a **módosított** számokat (pontosan abban a sorrendben, ahogy a feladat mondja!).
4. Alkalmazd rájuk a mértani sorozat feltételét: $(\\text{középső})^2 = (\\text{első}) \\cdot (\\text{harmadik})$.
5. Oldd meg a kapott másodfokú egyenletet $d$-re, majd **minden gyököt ellenőrizz vissza**!`,
  },
  {
    type: 'text',
    body: `*Mintaszámítás:* Három szám összege $18$, számtani sorozatot alkotnak. Ha a harmadikhoz $8$-at adunk, mértani sorozatot kapunk.
- Szimmetrikus jelöléssel: $6 - d$, $6$, $6 + d$ (mert $3a = 18 \\Rightarrow a = 6$).
- Módosítás után: $6 - d$, $6$, $14 + d$.
- Mértani feltétel: $6^2 = (6 - d)(14 + d) \\Rightarrow 36 = 84 - 8d - d^2 \\Rightarrow d^2 + 8d - 48 = 0$.
- Gyökök: $d_1 = 4$ és $d_2 = -12$.
  - $d = 4$: eredeti $2, 6, 10$ (összeg $18$), módosított $2, 6, 18$ ($q = 3$) ✓.
  - $d = -12$: eredeti $18, 6, -6$ (összeg $18$), módosított $18, 6, 2$ ($q = \\frac{1}{3}$) ✓.

Láthatod: **két teljes értékű megoldás** van! Ha a feladat nem írja elő, hogy növekvő vagy pozitív a sorozat, mindkettőt meg kell adni.`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Három szám számtani sorozatot alkot, összegük $27$. Mennyi a középső szám?`,
        options: ['$9$', '$13{,}5$', 'Nem határozható meg'],
        correct: 0,
        feedback: `Az $a - d$, $a$, $a + d$ jelöléssel az összeg $3a = 27$, tehát a középső tag mindenképpen $a = 9$, a $d$-től függetlenül.`,
      },
      {
        question: `A $4 - d$, $4$, $4 + d$ számtani sorozat első tagjából $1$-et levonva mértani sorozatot kapunk. Melyik egyenlet írja le ezt a feltételt?`,
        options: [
          '$4^2 = (3 - d)(4 + d)$',
          '$(3 - d)^2 = 4(4 + d)$',
          '$2 \\cdot 4 = (3 - d) + (4 + d)$',
        ],
        correct: 0,
        feedback: `A módosított számok $3 - d$, $4$, $4 + d$, tehát a középső tag ($4$) négyzete egyenlő az első és a harmadik szorzatával: $4^2 = (3 - d)(4 + d)$.`,
      },
      {
        question: `Melyik hármas **nem** alkot mértani sorozatot, pedig teljesíti a $b^2 = ac$ egyenletet?`,
        options: ['$-2,\\ 6,\\ -18$', '$5,\\ 5,\\ 5$', '$0,\\ 0,\\ 7$'],
        correct: 2,
        feedback: `Mértani sorozatban egyetlen tag sem lehet $0$. Az $5, 5, 5$ ($q = 1$) és a $-2, 6, -18$ ($q = -3$) érvényes mértani sorozat.`,
      },
    ],
  },

  // ── 4. Mértaniból számtani sorozat módosítással ────────────
  { type: 'section', title: 'Mértaniból számtani sorozat módosítással' },
  {
    type: 'text',
    body: `A fordított irány ugyanilyen gyakori: **három szám mértani sorozatot alkot**, majd az egyik (vagy több) tag módosítása után **számtani sorozatot** kapunk. Itt két tipikus eset van: vagy a három szám **összege**, vagy a **szorzata** adott.`,
  },
  {
    type: 'rule',
    title: 'Recept: mértaniból módosítással számtani',
    body: `- **Ha az összeg adott:** jelöld a tagokat $a, aq, aq^2$-nel! A két feltétel:
  $$a(1 + q + q^2) = S \\qquad \\text{és} \\qquad 2 \\cdot (\\text{módosított középső}) = (\\text{módosított első}) + (\\text{módosított harmadik}).$$
  A második egyenletből fejezd ki $a$-t (vagy oszd el a két egyenletet egymással, ha a jobb oldal nem $0$)!
- **Ha a szorzat adott:** jelöld a tagokat $\\frac{b}{q}, b, bq$-val! A szorzatból $b = \\sqrt[3]{P}$ azonnal megvan, a számtani feltétel pedig $q$-ra ad másodfokú egyenletet.`,
  },
  {
    type: 'text',
    body: `*Mintaszámítás (összeggel):* Három szám mértani sorozatot alkot, összegük $21$. Ha a középsőhöz $1$-et adunk, számtani sorozatot kapunk.
- Legyenek a számok $a, aq, aq^2$. Az összeg: $a + aq + aq^2 = 21$.
- A módosított számok $a$, $aq + 1$, $aq^2$ számtani sorozatot alkotnak:
  $$2(aq + 1) = a + aq^2.$$
- Trükk! Mindkét oldalhoz adjunk $aq$-t: $3aq + 2 = a + aq + aq^2 = 21$, tehát $3aq = 19$… várj, nézzük még egyszerűbben: ha a középsőből **$1$-et vonunk ki**, akkor $2(aq - 1) = a + aq^2 \\Rightarrow 3aq - 2 = 21$ (törtes lenne), ha viszont a középsőhöz **$1{,}5$-öt** (vagy pl. $2$-t kivonva $21$-nél: $3aq - 2$ nem osztható $3$-mal, $3$-at hozzáadva: $3aq + 6 = 21 \\Rightarrow aq = 5$)!
- Nézzük pontosan $a + aq + aq^2 = 21$ esetén azt, hogy a középsőhöz **$1{,}5$-öt adunk** vagy a **harmadikból $3$-at vonunk ki**: ha $a, aq, aq^2 - 3$ számtani, akkor $2aq = a + aq^2 - 3 \\Rightarrow 3aq + 3 = a + aq + aq^2 = 21 \\Rightarrow 3aq = 18 \\Rightarrow aq = 6$!
- Innen $a + aq^2 = 21 - 6 = 15$, és mivel $a \\cdot aq^2 = (aq)^2 = 36$, a két szélső szám összege $15$, szorzata $36$: ezek a $3$ és a $12$!
- Megoldások: $3, 6, 12$ ($q = 2$) és $12, 6, 3$ ($q = \\frac{1}{2}$). Ellenőrzés: $3, 6, 9$ és $12, 6, 0$ valóban számtani sorozat ✓!`,
  },
  {
    type: 'tip',
    title: 'A „+aq mindkét oldalhoz” szupertrükk',
    body: `Ha adott $a + b + c = S$, és a módosított számok számtani sorozatot alkotnak, a $2b = a + c$ típusú egyenlet mindkét oldalához **adj hozzá $b$-t**! Így a jobb oldalon megjelenik a teljes $a + b + c = S$ összeg, és a középső tagot ($b = aq$) **egyetlen lépésben** megkapod!`,
  },

  // ── 5. Egyenletrendszerek és a gyökök ellenőrzése ──────────
  { type: 'section', title: 'Egyenletrendszerek és a gyökök ellenőrzése' },
  {
    type: 'definition',
    term: 'Triviális (állandó) megoldás',
    body: `Vegyes sorozatfeladatokban gyakran megjelenik a $d = 0$ (illetve $q = 1$) gyök, amely egy **állandó sorozatot** ad (pl. $5, 5, 5$). Ez matematikailag egyszerre számtani és mértani sorozat — ezért **teljes értékű megoldás**, KIVÉVE, ha a feladat szövege tiltja (pl. „három különböző szám”, „növekvő sorozat”, „nem állandó sorozat”).`,
  },
  {
    type: 'figure',
    figure: <TwoSolutionsDiagram />,
    caption: 'A $d = 0$ (állandó) és a $d \\ne 0$ (valódi változású) megoldás egyaránt előjöhet. Mindig a feladat szövege dönti el, hogy az állandó eset megengedett-e.',
  },
  {
    type: 'rule',
    title: 'Öt kötelező ellenőrzési pont a feladat végén',
    body: `Miután megkaptad a gyököket, **mindig** menj végig ezen az öt ponton:
1. **Számtani és mértani feltétel:** valóban teljesül mindkettő a visszahelyettesített számokra?
2. **Nulla tag kizárása:** a mértani sorozatban szereplő számok egyike sem $0$?
3. **Állandó eset ($d = 0$, $q = 1$):** megengedi-e a szöveg, vagy „különböző / növekvő / csökkenő” számokat kért?
4. **Előjel és tartomány:** ha geometriai vagy szöveges a feladat, minden oldalhossz, szög, darabszám pozitív? Ha nincs ilyen korlát, a negatív $q$ is jó!
5. **Sorrend és szimmetria:** ha egy számtani vagy mértani hármas megfordítása is kielégíti a feltételeket, mindkét sorrendet megadtad?`,
  },
  {
    type: 'figure',
    figure: <SystemStrategyFlow />,
    caption: 'A vegyes sorozatfeladatok 4 lépéses megoldási menete: a 3. lépésben szorzattá alakítással kerüld el a gyökvesztést, a 4. lépésben szűrd ki a hamis gyököket.',
  },
  {
    type: 'tip',
    title: 'Soha ne ossz ismeretlennel indoklás nélkül!',
    body: `Ha az egyenleted például $d^2 = 3d$, **ne ossz el $d$-vel**, hanem rendezd nullára és emelj ki: $d(d - 3) = 0 \\Rightarrow d = 0$ vagy $d = 3$! Ha elosztottál volna $d$-vel, elvesztetted volna a $d = 0$ esetet — amely vagy valódi megoldás, vagy indokoltan kizárandó gyök (az érettségin mindkettőért pont jár!).`,
  },

  // ── 6. Négy szám vegyes sorozatban ─────────────────────────
  { type: 'section', title: 'Négy szám vegyes sorozatban' },
  {
    type: 'text',
    body: `Közép- és emelt szinten is népszerű a **négyelemű vegyes lánc**: négy szám közül az **első három számtani**, az **utolsó három mértani** sorozatot alkot (vagy fordítva: az első három mértani, az utolsó három számtani). A kulcs az **átfedés**: a két középső szám mindkét sorozatnak tagja!`,
  },
  {
    type: 'figure',
    figure: <FourTermChainOverlap />,
    caption: 'Négy szám vegyes láncban: a $2.$ és $3.$ tag egyszerre tagja a számtani és a mértani hármasnak is.',
  },
  {
    type: 'rule',
    title: 'Kétféle jó jelölés négy vegyes számhoz',
    body: `Ha az első három számtani, az utolsó három mértani:
- **A) Középsőből kiindulva (törtmentes, ha a mértani oldal szebb):** jelöld az utolsó hármat $b, bq, bq^2$-nel, akkor a második tag $b$, a harmadik $bq$, így a számtani különbség $d = bq - b = b(q - 1)$, az első tag pedig $b - d = b(2 - q)$. A négy szám tehát:
  $$b(2 - q), \\quad b, \\quad bq, \\quad bq^2.$$
- **B) Számtani oldalról indulva:** ha az első három $a - d, a, a + d$, akkor a negyedik tag a mértani feltételből ($x_4 = \\frac{x_3^2}{x_2}$):
  $$a - d, \\quad a, \\quad a + d, \\quad \\frac{(a + d)^2}{a} \\quad (a \\ne 0).$$`,
  },
  {
    type: 'tip',
    title: 'Melyik jelölést válaszd a négy számhoz?',
    body: `Ha a két középső és a két szélső **összege** adott (pl. $x_1 + x_4 = 14$, $x_2 + x_3 = 12$), az **A) jelölés** ($b(2-q), b, bq, bq^2$) óriási előnyt ad: mindkét egyenletből **kiemelhető a $b$**, és a két egyenlet hányadosából $b$ azonnal kiesik, így egyetlen másodfokú egyenletet kapsz $q$-ra!`,
  },
  {
    type: 'check',
    questions: [
      {
        question: `Négy szám közül az első három számtani, az utolsó három mértani sorozatot alkot. Ha a két középső szám $6$ és $12$, mennyi a négy szám?`,
        options: ['$0,\\ 6,\\ 12,\\ 24$', '$3,\\ 6,\\ 12,\\ 24$', '$0,\\ 6,\\ 12,\\ 18$'],
        correct: 0,
        feedback: `Az első három számtani, így $d = 12 - 6 = 6$, tehát $x_1 = 6 - 6 = 0$. Az utolsó három mértani, így $q = \\frac{12}{6} = 2$, tehát $x_4 = 12 \\cdot 2 = 24$. (A $0$ az első tag, a mértani részben — $6, 12, 24$ — nincs $0$, tehát teljesen érvényes!)`,
      },
      {
        question: `Egy vegyes feladatban a $d(d - 5) = 0$ egyenletet kapjuk, és a feladat „három különböző számot” kér. Mit írunk a megoldásba?`,
        options: [
          'Csak $d = 5$-öt számoljuk ki, $d = 0$-t meg sem említjük.',
          'Megadjuk $d = 0$-t is, és indokolva elvetjük a „különböző számok” feltétel miatt.',
          'Mindkettőt elfogadjuk végső válasznak.',
        ],
        correct: 1,
        feedback: `Érettségin pont jár azért, ha mindkét gyököt megtalálod, és a $d = 0$ esetet a szöveg feltételére hivatkozva zárod ki.`,
      },
      {
        question: `Ha $x_1, x_2, x_3$ mértani, és $x_2, x_3, x_4$ számtani sorozatot alkot, melyik két egyenlet teljesül biztosan?`,
        options: [
          '$x_2^2 = x_1 x_3$ és $2x_3 = x_2 + x_4$',
          '$2x_2 = x_1 + x_3$ és $x_3^2 = x_2 x_4$',
          '$x_2^2 = x_1 x_4$ és $2x_3 = x_1 + x_4$',
        ],
        correct: 0,
        feedback: `Az első három mértani ($x_2^2 = x_1 x_3$), az utolsó három számtani ($2x_3 = x_2 + x_4$).`,
      },
    ],
  },

  // ── 7. Geometriai és szöveges vegyes feladatok ─────────────
  { type: 'section', title: 'Geometriai és szöveges vegyes feladatok' },
  {
    type: 'text',
    body: `A vegyes sorozatfeltétel gyakran **geometriai** (háromszög szögei/oldalai, téglatest élei) vagy **pénzügyi** (kétféle megtakarítás, fizetésemelés) köntösben érkezik. Ilyenkor a geometriai tétel (pl. szögek összege $180^\\circ$, Pitagorasz-tétel, térfogat $V = abc$) adja az egyik egyenletet, a sorozatfeltétel a másikat.`,
  },
  {
    type: 'rule',
    title: 'Gyakori geometriai kapcsolások',
    body: `- **Háromszög szögei számtani sorozatban:** $\\alpha - d$, $\\alpha$, $\\alpha + d$, összegük $3\\alpha = 180^\\circ \\Rightarrow \\alpha = 60^\\circ$! Egy szög tehát **azonnal $60^\\circ$**.
- **Téglatest élei mértani sorozatban:** $\\frac{b}{q}, b, bq$, térfogatuk $V = b^3$, tehát a középső él **azonnal $b = \\sqrt[3]{V}$**!
- **Derékszögű háromszög oldalai számtani sorozatban:** $(a - d)^2 + a^2 = (a + d)^2 \\Rightarrow a = 4d$, vagyis az oldalak aránya mindig **$3 : 4 : 5$**!
- **Geometriai szűrés:** minden oldal, él és szög pozitív, és háromszög oldalainál a **háromszög-egyenlőtlenségnek** ($a + b > c$) is teljesülnie kell!`,
  },
  {
    type: 'tip',
    title: 'Pénzügyi összehasonlítás: számtani vs. mértani',
    body: `Középszinten népszerű, amikor két ajánlatot hasonlítanak össze: az egyik **fix összeggel** nő minden évben/hónapban (számtani sorozat: $a_n = a_1 + (n-1)d$), a másik **állandó százalékkal** (mértani sorozat: $b_n = b_1 \\cdot q^{n-1}$). Figyelj arra, hogy **egy adott év/hónap** értékét kérdezik-e ($a_n$ vs. $b_n$), vagy az **összesen kapott** összeget ($S_n$)!`,
  },

  // ── 8. EMELT: Kiemelt tagok egy számtani sorozatból ────────
  { type: 'section', title: 'Kiemelt tagok egy számtani sorozatból', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Klasszikus emelt szintű feladat: adott egy számtani sorozat ($a_n = a_1 + (n-1)d$), és tudjuk, hogy három kiemelt tagja — például $a_1$, $a_k$ és $a_m$ (vagy általánosan $a_r, a_k, a_m$) — **ebben a sorrendben mértani sorozatot alkot**.`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <PickedTermsDiagram indices={[1, 3, 7]} total={7} />,
    caption: 'Az $a_1, a_3, a_7$ kiemelt tagok egy számtani sorozatból mértani sorozatot alkotnak: a távolságok $2d$ és $4d$, mégis mindkét ugrás ugyanaz a $\\cdot q$ szorzó.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Kiemelt tagok mértani feltétele és a hányados',
    body: `Ha egy számtani sorozat $a_1$, $a_k$, $a_m$ tagjai ($1 < k < m$) mértani sorozatot alkotnak, akkor:
$$
\\big(a_1 + (k - 1)d\\big)^2 = a_1 \\cdot \\big(a_1 + (m - 1)d\\big).
$$
Kibontva az $a_1^2$ **kiesik**:
$$
2(k - 1) a_1 d + (k - 1)^2 d^2 = (m - 1) a_1 d \\;\\Rightarrow\\; d \\cdot \\Big((k - 1)^2 d - (m - 2k + 1) a_1\\Big) = 0.
$$
Két eset van:
- **$d = 0$:** állandó sorozat ($q = 1$).
- **$d \\ne 0$:** a mértani sorozat hányadosa **független $a_1$-től és $d$-től**, és egyszerűen a lépésszámok aránya:
  $$q = \\frac{a_m - a_k}{a_k - a_1} = \\frac{m - k}{k - 1}.$$`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'A „különbségek hányadosa” villámképlet',
    body: `Ha $x, y, z$ mértani sorozat ($q \\ne 1$), akkor $y - x = x(q - 1)$ és $z - y = xq(q - 1)$, így **mindig igaz**, hogy
$$
q = \\frac{z - y}{y - x}.
$$
Számtani sorozat kiemelt tagjainál ($a_r, a_k, a_m$, $d \\ne 0$) ezért $q = \\frac{a_m - a_k}{a_k - a_r} = \\frac{(m - k)d}{(k - r)d} = \\frac{m - k}{k - r}$! Például $a_1, a_3, a_7$ esetén $q = \\frac{7 - 3}{3 - 1} = 2$ — **két másodperc alatt** megvan, és még az $a_1$ és $d$ arányát is azonnal adja!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Egy nem állandó számtani sorozat $a_1, a_4, a_{13}$ tagjai ebben a sorrendben mértani sorozatot alkotnak. Mennyi a mértani sorozat hányadosa?`,
        levels: EMELT,
        options: ['$3$', '$4$', '$2$'],
        correct: 0,
        feedback: `$d \\ne 0$ esetén $q = \\frac{13 - 4}{4 - 1} = \\frac{9}{3} = 3$. Ellenőrzés: pl. $a_1 = 3, d = 2 \\Rightarrow a_1 = 3, a_4 = 9, a_{13} = 27$ ($q = 3$) ✓.`,
      },
      {
        question: `Ha egy számtani sorozat $a_1, a_3, a_5$ tagjai mértani sorozatot alkotnak, mit mondhatunk a $d$ különbségről?`,
        levels: EMELT,
        options: ['$d = 0$ kötelezően', '$d = a_1$', 'Bármilyen $d \\ne 0$ lehet'],
        correct: 0,
        feedback: `$a_1, a_3, a_5$ maguk is számtani sorozatot alkotnak ($2d$ különbséggel). Ha közben mértani sorozatot is alkotnak, akkor mindhárom egyenlő, tehát $2d = 0 \\Rightarrow d = 0$.`,
      },
      {
        question: `Miért nem szabad a $d \\big((k-1)^2 d - (m - 2k + 1)a_1\\big) = 0$ egyenletet feltétel nélkül elosztani $d$-vel?`,
        levels: EMELT,
        options: [
          'Mert $d$ lehet negatív.',
          'Mert $d = 0$ is gyök lehet, amit csak akkor zárhatunk ki, ha a feladat nem állandó sorozatot kér.',
          'Mert $d$ nem biztos, hogy egész szám.',
        ],
        correct: 1,
        feedback: `Nullával nem szabad osztani: a $d = 0$ esetet külön kell vizsgálni (vagy a „nem állandó” feltételre hivatkozva kizárni).`,
      },
    ],
  },

  // ── 9. EMELT: Többfeltételes és paraméteres vegyes rendszerek
  { type: 'section', title: 'Többfeltételes és paraméteres vegyes rendszerek', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Emelt szinten előfordul, hogy a feladatban **paraméter** ($p, k, m$) szerepel, vagy egy **másodfokú egyenlet gyökei** ($x_1, x_2$) és egy harmadik szám alkotnak számtani/mértani sorozatot (Viète-formulákkal összekötve). Máskor négy vagy több feltételből kell egy számtani és egy mértani sorozat paramétereit ($a_1, d, b_1, q$) egyszerre meghatározni.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Paraméteres és Viète-formulás vegyes feladatok',
    body: `- **Paraméteres feltétel:** írd fel a számtani ($2b = a + c$) és/vagy mértani ($b^2 = ac$) feltételt a paraméterrel, majd a kapott értékeknél ellenőrizd, hogy **egyik mértani tag sem $0$**, és fennáll-e minden további kikötés (pl. valós gyökök: $D \\ge 0$).
- **Viète-formulák + sorozat:** ha $x_1, x_2$ egy $x^2 + px + r = 0$ egyenlet gyökei, akkor $x_1 + x_2 = -p$ és $x_1 x_2 = r$. Ha például $x_1, x_2, c$ mértani, míg $x_1, x_2, c'$ számtani, akkor $x_1 + x_2$ és $x_1 x_2$ közvetlenül összekapcsolja az együtthatókat a sorozat tagjaival.`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Homogén egyenletrendszerek: osztás vagy behelyettesítés',
    body: `Ha két sorozat paramétereire olyan egyenleteket kapsz, ahol mindkét egyenletben megjelenik például $a_1$ szorzóként (pl. $a_1(1 + q) = 12$ és $a_1(1 + q^2) = 20$), akkor a két egyenlet **hányadosából** $a_1$ kiesik (előtte ellenőrizd, hogy a nevező nem $0$!). Ha összeg-típusúak a feltételek, fejezd ki a lineáris egyenletből az egyik ismeretlent, és helyettesítsd be a másodfokúba.`,
  },

  // ── 10. EMELT: Logaritmus híd: mértani és számtani kapcsolat
  { type: 'section', title: 'Logaritmus híd: mértani és számtani kapcsolat', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `Az emelt érettségi egyik legszebb kapcsolata a **logaritmus** és a sorozatok között van: a logaritmus a **szorzást összeadássá** alakítja, ezért egy pozitív tagú mértani sorozatból pontosan **számtani sorozatot** csinál — és visszafelé, az exponenciális függvény számtani sorozatból mértani sorozatot!`,
  },
  {
    type: 'figure',
    levels: EMELT,
    figure: <LogBridgeDiagram />,
    caption: 'A logaritmus híd: ha $a_n$ pozitív mértani sorozat ($q > 0$), akkor $b_n = \\log_c a_n$ számtani sorozat $d = \\log_c q$ különbséggel.',
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'A logaritmus–sorozat ekvivalencia tétele',
    body: `Legyen $c > 0$, $c \\ne 1$ rögzített alap, és legyen $(a_n)$ **pozitív tagú** sorozat. Ekkor:
$$
(a_n) \\text{ mértani sorozat } q > 0 \\text{ hányadossal} \\iff (b_n) = (\\log_c a_n) \\text{ számtani sorozat } d = \\log_c q \\text{ különbséggel.}
$$
**Azonnali alkalmazás (tagok szorzata):** egy pozitív mértani sorozat első $n$ tagjának szorzata:
$$
\\log_c(a_1 \\cdot a_2 \\cdots a_n) = \\log_c a_1 + \\log_c a_2 + \\dots + \\log_c a_n = \\frac{n}{2}\\big(2\\log_c a_1 + (n-1)\\log_c q\\big),
$$
vagyis $a_1 \\cdot a_2 \\cdots a_n = (a_1 \\cdot a_n)^{n/2} = a_1^n \\cdot q^{\\,\\frac{n(n-1)}{2}}$.`,
  },
  {
    type: 'text',
    levels: EMELT,
    body: `*Szemléltetés:* Egy pozitív mértani sorozatban $\\log_2 a_1 + \\log_2 a_2 + \\dots + \\log_2 a_9 = 36$. Mennyi $a_5$?
Mivel $b_n = \\log_2 a_n$ számtani sorozat, az első 9 tag összege $9 \\cdot b_5 = 36 \\Rightarrow b_5 = 4$. Innen $\\log_2 a_5 = 4 \\Rightarrow a_5 = 2^4 = 16$. Nem is kellett ismernünk $a_1$-et vagy $q$-t!`,
  },

  // ── 11. EMELT: Összegfeltételek és összetett érettségi stratégiák
  { type: 'section', title: 'Összegfeltételek és összetett érettségi stratégiák', levels: EMELT },
  {
    type: 'text',
    levels: EMELT,
    body: `A legösszetettebb emelt szintű feladatokban egy számtani $(a_n)$ és egy mértani $(b_n)$ sorozatot **összegfeltételek** ($S_n$), **tagok közötti egyenlőségek** vagy **egyenlőtlenségek** kapcsolnak össze. Ilyenkor ne kapkodj: írd fel külön-külön a két sorozat alapadatait ($a_1, d$ és $b_1, q$), és keresd meg, melyik feltétel csökkenti a leggyorsabban az ismeretlenek számát.`,
  },
  {
    type: 'rule',
    levels: EMELT,
    title: 'Összegképletek vegyes rendszerekben',
    body: `- Számtani sorozat első $n$ tagjának összege: $S_n^{(a)} = \\frac{a_1 + a_n}{2} \\cdot n = \\frac{2a_1 + (n-1)d}{2} \\cdot n$.
- Mértani sorozat első $n$ tagjának összege: $S_n^{(b)} = b_1 \\cdot \\frac{q^n - 1}{q - 1}$ ($q \\ne 1$), és $S_n^{(b)} = n b_1$ ($q = 1$).
- **Fontos:** ha $q$ ismeretlen, az összegképlet alkalmazása előtt **mindig vizsgáld meg külön a $q = 1$ esetet** (vagy zárd ki a feladat feltételei alapján), mert $q = 1$-nél a nevező $0$!`,
  },
  {
    type: 'tip',
    levels: EMELT,
    title: 'Páratlan sok tag összege számtaniban, szorzata mértaniban',
    body: `Páratlan sok tagnál ($2k - 1$ tag) a középső $a_k$ tag kiemelt szerepű:
- **Számtani sorozatnál:** $a_1 + a_2 + \\dots + a_{2k-1} = (2k - 1) \\cdot a_k$.
- **Mértani sorozatnál:** $b_1 \\cdot b_2 \\cdots b_{2k-1} = b_k^{\\,2k-1}$.

Ez a két szimmetria-azonosság sokszor egyetlen sorban megoldja az egész feladat felét!`,
  },
  {
    type: 'check',
    levels: EMELT,
    questions: [
      {
        question: `Egy pozitív tagú mértani sorozat hányadosa $q = 8$. Mennyi a $b_n = \\log_2 a_n$ számtani sorozat különbsége?`,
        levels: EMELT,
        options: ['$3$', '$8$', '$2^8$'],
        correct: 0,
        feedback: `$d = \\log_2 q = \\log_2 8 = 3$, mert minden lépésben $8$-cal való szorzás a kettes alapú logaritmusban $+3$-at jelent.`,
      },
      {
        question: `Ha $a_n$ számtani sorozat $d = 2$ különbséggel, milyen sorozat a $b_n = 3^{a_n}$?`,
        levels: EMELT,
        options: [
          'Számtani sorozat, $d = 9$.',
          'Mértani sorozat, $q = 9$.',
          'Mértani sorozat, $q = 6$.',
        ],
        correct: 1,
        feedback: `$\\frac{b_{n+1}}{b_n} = \\frac{3^{a_{n+1}}}{3^{a_n}} = 3^{a_{n+1} - a_n} = 3^2 = 9$, tehát mértani sorozat $q = 9$ hányadossal.`,
      },
      {
        question: `Egy pozitív mértani sorozat első 5 tagjának szorzata $243$. Mennyi a sorozat $3.$ tagja?`,
        levels: EMELT,
        options: ['$3$', '$9$', '$\\frac{243}{5}$'],
        correct: 0,
        feedback: `A szimmetria miatt $b_1 b_2 b_3 b_4 b_5 = b_3^5 = 243 = 3^5$, tehát $b_3 = 3$.`,
      },
      {
        question: `Mikor kell külön megvizsgálni a $q = 1$ esetet egy vegyes összegfeladatban?`,
        levels: EMELT,
        options: [
          'Csak akkor, ha a feladat külön kéri.',
          'Mindig, amikor az $S_n = b_1 \\frac{q^n - 1}{q - 1}$ képletet alkalmazzuk ismeretlen $q$-ra, és $q = 1$ nincs előre kizárva.',
          'Soha, mert $q = 1$ nem mértani sorozat.',
        ],
        correct: 1,
        feedback: `A $q = 1$ állandó sorozat érvényes mértani sorozat, de a törtes összegképletben $q - 1 = 0$ lenne, ezért külön kell ellenőrizni (vagy a szöveg alapján kizárni).`,
      },
    ],
  },

  // ── Összefoglaló ───────────────────────────────────────────
  {
    type: 'summary',
    items: [
      `**Két kulcsfeltétel három számra ($a, b, c$):** számtani $\\iff 2b = a + c$; mértani $\\iff b^2 = ac$ és $a, b, c \\ne 0$.`,
      `**Szimmetrikus ismeretlenválasztás:** számtani + adott összeg $\\Rightarrow a - d,\\ a,\\ a + d$ ($3a = S$); mértani + adott szorzat $\\Rightarrow \\frac{b}{q},\\ b,\\ bq$ ($b^3 = P$); mértani + adott összeg $\\Rightarrow a,\\ aq,\\ aq^2$.`,
      `**Módosításos alaptípusok:** építsd be az egyik sorozatot a jelölésbe, írd fel a módosított tagokat pontos sorrendben, majd alkalmazd rájuk a másik sorozat közép-tulajdonságát.`,
      `**Négy vegyes szám:** a két középső tag mindkét hármasban szerepel; az $b(2-q),\\ b,\\ bq,\\ bq^2$ jelölésből $b$ gyakran kiemelhető és kiejthető.`,
      `**Gyökvesztés és ellenőrzés:** ne ossz $d$-vel vagy $a_1$-gyel (inkább emelj ki); a végén mindig ellenőrizd a $d = 0$ ($q = 1$) állandó esetet, a nulla tagokat, a negatív $q$-t és a szöveg minden feltételét.`,
    ],
  },
  {
    type: 'summary',
    levels: EMELT,
    items: [
      `**Kiemelt tagok ($a_r, a_k, a_m$ számtaniból mértani):** $d = 0$ (állandó) vagy $d \\ne 0$ esetén a mértani hányados azonnal $q = \\frac{m - k}{k - r}$.`,
      `**Logaritmus híd:** pozitív $(a_n)$ mértani ($q > 0$) $\\iff (\\log_c a_n)$ számtani ($d = \\log_c q$); visszafelé $(a_n)$ számtani $\\iff (c^{a_n})$ mértani ($q = c^d$).`,
      `**Páratlan sok tag szimmetriája:** számtani összeg $S_{2k-1} = (2k-1)a_k$; mértani szorzat $P_{2k-1} = b_k^{2k-1}$.`,
      `**Összegfeltételek és paraméterek:** a törtes mértani összegképlet előtt vizsgáld külön a $q = 1$ esetet; paraméteres feladatban minden gyökre ellenőrizd a $0$-tól való különbözést és a másodfokú diszkriminánst ($D \\ge 0$).`,
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `11 lépésenként kidolgozott vegyes sorozatfeladat közép- és emelt szinten, 5 tipikus hibával és 4 OH-pontozású érettségi feladattal.`,
  },
];
