import type { ExamType, LessonBlock } from '../../../types';
import {
  IntegerNumberLine,
  NestedBracketsDiagram,
  NumberPyramid,
  OperationTableGrid,
  OrderStepsLadder,
  SignRulesBox,
  ZeroOneTrapsCard,
} from './figures';

// Szintek (a vizsgatípus azonosítója az iskolatípusra utal, a felirat a diák évfolyamára)
const NEGYEDIK: ExamType[] = ['8-osztaly'];
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];
const FELSO: ExamType[] = ['6-osztaly', '9-osztaly'];

const SUMMARY_HATODIK = [
  `**Nulla, egy és maradékos osztás:** $0 \\cdot a = 0$, $0 : a = 0$ ($a \\neq 0$), de **nullával osztani tilos!** Maradékos osztásnál $0 \\le \\text{maradék} < \\text{osztó}$.`,
  `**Műveleti sorrend:** 1. zárójelek belülről kifelé $( \\ ) \\to [ \\ ]$, 2. hatványozás, 3. szorzás és osztás **balról jobbra**, 4. összeadás és kivonás **balról jobbra**.`,
  `**Ellentett és abszolút érték:** az ellentett az ellentétes előjelű pár ($5$ ellentettje $-5$); az abszolút érték a $0$-tól mért távolság ($\\lvert -7 \\rvert = 7$, $\\lvert 7 \\rvert = 7$, $\\lvert 0 \\rvert = 0$).`,
  `**Összeadás és kivonás előjelekkel:** zárójel előtti egyforma jelekből $+$, különbözőkből $-$ lesz: $a + (-b) = a - b$ és $a - (-b) = a + b$.`,
  `**Ügyes számolás:** az összeadás és a szorzás felcserélhető és csoportosítható ($25 \\cdot 4 = 100$, $125 \\cdot 8 = 1000$); zárójel előtti mínusznál minden belső tag előjele megfordul.`,
  `**Hiányzó szám keresése:** a művelet visszafordításával számolunk (összeadás $\\leftrightarrow$ kivonás, szorzás $\\leftrightarrow$ osztás), és a végén visszahelyettesítéssel ellenőrzünk.`,
];

/**
 * 3.3 Műveletek, műveleti sorrend, egész számok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const muveletekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `A felvételi feladatok döntő többsége számolással végződik — és sokszor éppen egy apró sorrendi tévedésen vagy elfelejtett zárójelen múlik a pont. Ebben a leckében rendszerezzük a négy alapműveletet, a **műveleti sorrendet**, az **ügyes számolási fogásokat**, valamint a **számpiramisok** és hiányzó számok biztos megoldását.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `Az összetett számolási feladatok a felvételi egyik legbiztosabb pontszerző részei, ha fegyelmezetten követed a műveleti sorrendet és az előjelszabályokat. Ebben a leckében átvesszük a zárójelek rendszerét, az **ügyes csoportosítást és kiemelést**, a **negatív egész számok**, az **abszolút érték** és a **műveletek** szabályait, valamint a visszafelé gondolkodó számpiramisos és táblázatos feladatokat.`,
  },

  // ── 1. A négy alapművelet és az ellenőrzés ───────────────────
  { type: 'section', title: 'A négy alapművelet és az ellenőrzés' },
  {
    type: 'definition',
    term: 'A műveletek tagjai',
    body: `A szöveges feladatokban gyakran a tagok **nevével** találkozol (például: *„Mennyi a két szám különbsége és hányadosa?”*):

| Művelet | Jelölés | Tagok neve | Eredmény neve |
|---|---|---|---|
| Összeadás | $a + b$ | összeadandó + összeadandó | **összeg** |
| Kivonás | $a - b$ | kisebbítendő − kivonandó | **különbség** |
| Szorzás | $a \\cdot b$ | tényező · tényező | **szorzat** |
| Osztás | $a : b$ | osztandó : osztó | **hányados** |`,
  },
  {
    type: 'rule',
    title: 'Írásbeli számolás és gyors ellenőrzés',
    body: `Írásbeli műveleteknél mindig a **helyiértékek pontos egymás alá írása** az első lépés (egyes az egyes alá, tízes a tízes alá). A kész eredményt két gyors módszerrel ellenőrizd:
1. **Becsléssel:** nézd meg, jó-e a nagyságrend ($498 + 305 \\approx 500 + 300 = 800$, tehát $803$ reális, $703$ vagy $8030$ hibás).
2. **Fordított művelettel:** a kivonást összeadással ($742 - 285 = 457 \\iff 457 + 285 = 742$), az osztást szorzással ($432 : 12 = 36 \\iff 36 \\cdot 12 = 432$) ellenőrizzük.`,
  },

  // ── 2. Maradékos osztás és műveletek a 0-val és 1-gyel ───────
  { type: 'section', title: 'Maradékos osztás és műveletek a 0-val és 1-gyel' },
  {
    type: 'rule',
    title: 'Műveletek a 0-val és az 1-gyel',
    body: `A $0$ és az $1$ különleges számok a műveletekben — a felvételin sok gyors trükk és csapda épül rájuk:
- **Összeadás és kivonás $0$-val:** $a + 0 = a$ és $a - 0 = a$ (a szám nem változik).
- **Szorzás és osztás $1$-gyel:** $a \\cdot 1 = a$ és $a : 1 = a$.
- **Szorzás $0$-val:** $a \\cdot 0 = 0$ és $0 \\cdot a = 0$. Ha egy többszörös szorzatban **akár egyetlen tényező $0$**, az egész szorzat $0$!
- **Osztás $0$-val (két eset):**
  - Ha a **$0$ az osztandó** ($0 : a$), és $a \\neq 0$, akkor az eredmény $0$ (pl. $0 : 5 = 0$, mert $0 \\cdot 5 = 0$).
  - Ha a **$0$ az osztó** ($a : 0$), akkor a művelet **TILOS és értelmetlen**! Nem létezik olyan szám, amelyet $0$-val megszorozva $5$-öt kapnánk.`,
  },
  {
    type: 'figure',
    figure: <ZeroOneTrapsCard />,
    caption: 'A 0 és az 1 szabályai: 0-t el lehet osztani nem nulla számmal (0 : a = 0), de 0-val osztani tilos!',
  },
  {
    type: 'rule',
    title: 'Maradékos osztás és ellenőrzése',
    body: `Ha egy természetes szám nem osztható maradék nélkül egy másikkal, akkor **maradékos osztást** végzünk. Két dologra figyelj:
1. A maradék mindig **kisebb az osztónál**: $0 \\le \\text{maradék} < \\text{osztó}$. (Tehát ha $7$-tel osztunk, a legnagyobb lehetséges maradék a $6$!)
2. **Ellenőrzés:** $\\text{osztandó} = \\text{hányados} \\cdot \\text{osztó} + \\text{maradék}$.

| Osztás | Hányados | Maradék | Ellenőrzés |
|---|---|---|---|
| $47 : 5$ | $9$ | $2$ ($2 < 5$) | $9 \\cdot 5 + 2 = 47$ |
| $62 : 7$ | $8$ | $6$ ($6 < 7$) | $8 \\cdot 7 + 6 = 62$ |
| $72 : 9$ | $8$ | $0$ (osztható) | $8 \\cdot 9 + 0 = 72$ |`,
  },
  {
    type: 'mistake',
    title: 'Nullával való osztás vagy 0 : a összekeverése',
    wrong: `„$5 : 0 = 0$, vagy $0 : 5 = 5$.”`,
    why: `Az osztást szorzással ellenőrizzük: az $5 : 0 = ?$ azt kérdezné, hogy $? \\cdot 0 = 5$, ami lehetetlen! A $0 : 5 = ?$ viszont $? \\cdot 5 = 0$, amire a válasz $0$.`,
    right: `$0 : 5 = 0$, de $5 : 0$ **értelmetlen (tilos)**! Figyelj arra is, ha egy zárójelben jön ki $0$ az osztó helyén, pl. $18 : (9 - 3 \\cdot 3)$.`,
  },
  {
    type: 'tip',
    title: 'A nulla-szorzat trükk időt spórol!',
    body: `Ha egy hosszú zárójeles kifejezés előtt vagy után $\\cdot\\ 0$ áll — például $0 \\cdot (478 - 19 \\cdot 23)$ —, **ne számold ki a zárójel belsejét**! Ha nincs benne értelmetlen osztás ($: 0$), a szorzat értéke azonnal **$0$**.`,
  },

  // ── 3. Műveleti sorrend és zárójelek ────────────────────────
  { type: 'section', title: 'Műveleti sorrend és zárójelek' },
  {
    type: 'text',
    body: `Ha egy kifejezésben többféle művelet szerepel, **nem szabad egyszerűen balról jobbra haladni**. A matematikusok közös sorrendben állapodtak meg, hogy mindenki ugyanazt az eredményt kapja.`,
  },
  {
    type: 'figure',
    levels: NEGYEDIK,
    figure: <OrderStepsLadder level="4" />,
    caption: 'A műveleti sorrend három lépcsője: előbb a zárójel, majd szorzás/osztás, végül összeadás/kivonás.',
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <OrderStepsLadder level="68" />,
    caption: 'A műveleti sorrend lépcsői: zárójelek belülről kifelé → hatványozás → szorzás/osztás → összeadás/kivonás.',
  },
  {
    type: 'rule',
    title: 'A műveleti sorrend szabálya',
    body: `1. **Zárójelek:** mindig a zárójelen belüli részt számoljuk ki először. Ha több zárójel van egymásban, akkor **belülről kifelé** haladunk: előbb a kerek $( \\ )$, aztán a szögletes $[ \\ ]$.
2. **Szorzás és osztás:** magasabb rendűek az összeadásnál és a kivonásnál. Ha több szorzás és osztás áll egymás mellett, **szigorúan balról jobbra** végezzük el őket!
3. **Összeadás és kivonás:** a legalacsonyabb rendűek; egymás mellett ezeket is **balról jobbra** végezzük el.`,
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Hatványozás és törtvonal a sorrendben:**
- A **hatványozás** (pl. $3^2 = 9$, $2^3 = 8$) megelőzi a szorzást és az osztást: $2 \\cdot 3^2 = 2 \\cdot 9 = 18$ (nem $6^2 = 36$!).
- A **törtvonal** láthatatlan zárójelként működik: először külön kiszámoljuk a számlálót és a nevezőt, és csak a végén osztunk: $\\frac{12 + 8}{5 - 1} = \\frac{20}{4} = 5$.`,
  },
  {
    type: 'mistake',
    title: '„A szorzás mindig megelőzi az osztást”',
    wrong: `$24 : 4 \\cdot 2 = 24 : 8 = 3$.`,
    why: `A szorzás és az osztás **azonos rangú** műveletek! Nem igaz, hogy a szorzás megelőzi az osztást; egymás mellett **balról jobbra** kell számolni.`,
    right: `Balról jobbra: előbb $24 : 4 = 6$, majd $6 \\cdot 2 = 12$.`,
  },
  {
    type: 'mistake',
    title: 'Összeadás a szorzás előtt',
    wrong: `$5 + 3 \\cdot 4 = 8 \\cdot 4 = 32$.`,
    why: `A szorzás magasabb rendű az összeadásnál, akkor is előbb kell elvégezni, ha jobbra áll.`,
    right: `Előbb a szorzás: $3 \\cdot 4 = 12$, majd $5 + 12 = 17$. (Csak akkor lenne $32$, ha zárójelben állna: $(5 + 3) \\cdot 4 = 32$.)`,
  },

  // ── 4. Összetett, egymásba ágyazott zárójelek és törtvonal (8. o.) ─
  { type: 'section', title: 'Összetett, egymásba ágyazott zárójelek és törtvonal mint zárójel', levels: NYOLCADIK },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin gyakoriak a háromszintű — **kerek $( \\ )$, szögletes $[ \\ ]$ és kapcsos $\\{ \\ \\}$** — zárójeleket tartalmazó kifejezések, valamint a **törtvonallal** írt osztások. Ilyenkor a legfontosabb szabály a fegyelmezett, **belülről kifelé** haladó egyszerűsítés.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <NestedBracketsDiagram />,
    caption: 'Háromszintű zárójelben belülről kifelé haladunk, a törtvonalat pedig láthatatlan zárójelként kezeljük.',
  },
  {
    type: 'rule',
    title: 'Háromszintű zárójelek és a törtvonal mint láthatatlan zárójel',
    levels: NYOLCADIK,
    body: `1. **Zárójelek belülről kifelé:** előbb a kerek $( \\ )$, utána a szögletes $[ \\ ]$, végül a kapcsos $\\{ \\ \\}$ zárójelet számoljuk ki. Ha a zárójel előtt $-$ jel áll, a zárójel felbontásakor minden belső előjel megfordul!
   - *Szemléltetés:* $20 - \\{ 12 - [ 5 - (8 - 13) ] \\} = 20 - \\{ 12 - [ 5 - (-5) ] \\} = 20 - \\{ 12 - 10 \\} = 20 - 2 = 18$.
2. **A törtvonal mint zárójelpár:** $\\frac{A}{B} = (A) : (B)$, vagyis először külön kiszámoljuk a teljes számlálót és a teljes nevezőt, és csak utána osztunk. **Összegből vagy különbségből tilos tagonként egyszerűsíteni!**
3. **Mínuszjel a törtvonal előtt:** a tört előtti $-$ jel az **egész** tört értékének az ellentettjét jelenti:
   $$
   -\\frac{18 - (-3)^2}{1 - 4} = -\\frac{18 - 9}{-3} = -\\frac{9}{-3} = -(-3) = +3
   $$`,
  },
  {
    type: 'mistake',
    title: 'Elfelejtett láthatatlan zárójel és előjel a törtvonalnál',
    levels: NYOLCADIK,
    wrong: `$\\frac{12 + 8}{4} = 12 + \\frac{8}{4} = 14$, vagy $-\\frac{10 - 4}{2} = -5 - 4 = -9$.`,
    why: `A törtvonal egy láthatatlan zárójelpárt jelent a számláló és a nevező körül; az osztást csak a teljes számláló és nevező kiszámítása után szabad elvégezni! A tört előtti mínuszjel pedig az egész hányadosra vonatkozik.`,
    right: `$\\frac{12 + 8}{4} = \\frac{20}{4} = 5$, és $-\\frac{10 - 4}{2} = -\\frac{6}{2} = -3$.`,
  },
  {
    type: 'tip',
    title: 'Számold külön a számlálót és a nevezőt!',
    levels: NYOLCADIK,
    body: `Összetett törtvonalas kifejezésnél érdemes a számlálót és a nevezőt előbb külön egyszerűsíteni, és közben a nevezőről mindig ellenőrizni, hogy **nem $0$**!`,
  },

  // ── 5. Ügyes számolás és a műveletek tulajdonságai ──────────
  { type: 'section', title: 'Ügyes számolás és a műveletek tulajdonságai' },
  {
    type: 'rule',
    title: 'Felcserélhetőség és csoportosíthatóság',
    body: `- **Összeadásnál** és **szorzásnál** a tagok sorrendje **felcserélhető** (kommutatív), és tetszőlegesen **csoportosíthatók** (asszociatív):
  - kerek tízesekre/százasokra összeadásnál: $37 + 84 + 63 = (37 + 63) + 84 = 100 + 84 = 184$;
  - kerek szorzatok keresése szorzásnál: $4 \\cdot 19 \\cdot 25 = (4 \\cdot 25) \\cdot 19 = 100 \\cdot 19 = 1900$.
- **Érdemes fejből tudni:** $2 \\cdot 5 = 10$, $4 \\cdot 25 = 100$, $8 \\cdot 125 = 1000$.
- **Kivonásnál és osztásnál NEM cserélhető fel** a sorrend ($12 - 5 \\neq 5 - 12$, $20 : 4 \\neq 4 : 20$)!`,
  },
  {
    type: 'text',
    levels: NEGYEDIK,
    body: `**Zárójelfelbontás és szétbontás fejben:**
- Egy összegből két számot egymás után kivonni ugyanaz, mintha az összegüket vonnánk ki: $150 - 37 - 63 = 150 - (37 + 63) = 150 - 100 = 50$.
- Fejben szorzásnál bontsd szét a nagyobb számot: $6 \\cdot 48 = 6 \\cdot (50 - 2) = 300 - 12 = 288$, vagy $7 \\cdot 23 = 7 \\cdot 20 + 7 \\cdot 3 = 140 + 21 = 161$.`,
  },
  {
    type: 'rule',
    title: 'Szétosztási (disztributív) tulajdonság és kiemelés',
    levels: FELSO,
    body: `Egy összeget vagy különbséget úgy szorzunk meg egy számmal, hogy **minden tagját** megszorozzuk vele (zárójelfelbontás), és **visszafelé** a közös szorzótényezőt **kiemelhetjük**:

$$
a \\cdot (b + c) = a \\cdot b + a \\cdot c \\qquad \\text{és} \\qquad a \\cdot b + a \\cdot c = a \\cdot (b + c)
$$

*Szemléltetés:*
- **Kiemelés:** $37 \\cdot 18 + 37 \\cdot 82 = 37 \\cdot (18 + 82) = 37 \\cdot 100 = 3700$.
- **Különbségre:** $64 \\cdot 29 - 64 \\cdot 19 = 64 \\cdot (29 - 19) = 64 \\cdot 10 = 640$.
- **Figyelj az 1-es szorzóra:** $45 \\cdot 99 + 45 = 45 \\cdot 99 + 45 \\cdot 1 = 45 \\cdot (99 + 1) = 4500$.`,
  },

  // ── 4. Negatív egész számok, ellentett és abszolút érték ────
  { type: 'section', title: 'Negatív egész számok, ellentett és abszolút érték', levels: FELSO },
  {
    type: 'text',
    levels: FELSO,
    body: `A hőmérőn a $0\\ ^\\circ\\text{C}$ alatti hőmérsékletet, a tengerszint alatti mélységet vagy a bankszámlán a tartozást **negatív számokkal** írjuk le. A $0$-tól balra a $-1, -2, -3, \\dots$, jobbra a $+1, +2, +3, \\dots$ egész számok állnak. A $0$ sem nem pozitív, sem nem negatív.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: (
      <IntegerNumberLine
        from={-6}
        to={6}
        start={-2}
        jump={5}
        caption="A számegyenesen balra kisebb, jobbra nagyobb számok állnak: −2 + 5 = 3."
      />
    ),
    caption: 'A negatív számok a 0-tól balra, a pozitívak jobbra találhatók. Minél jobbra áll egy szám, annál nagyobb.',
  },
  {
    type: 'definition',
    term: 'Ellentett és abszolút érték',
    levels: FELSO,
    body: `- **Ellentett:** két szám egymás ellentettje, ha a számegyenesen a $0$-tól **ugyanolyan távolságra**, de ellentétes oldalon helyezkednek el (összegük $0$). Például az $5$ ellentettje a $-5$, a $-12$ ellentettje a $+12$ (vagyis $12$), a $0$ ellentettje önmaga. Jelölése: $-(-5) = 5$.
- **Abszolút érték:** egy szám $0$-tól mért **távolsága** a számegyenesen, ezért **sosem negatív**! Jele: $\\lvert a \\rvert$.
  - $\\lvert 7 \\rvert = 7$, $\\lvert -7 \\rvert = 7$, $\\lvert 0 \\rvert = 0$.
- **Összehasonlítás:** negatív számok közül az a **nagyobb**, amelyik közelebb van a $0$-hoz (kisebb az abszolút értéke): $-3 > -8$, mert a $-3$ jobbra áll a $-8$-tól.`,
  },

  // ── 5. Egész számok összeadása és kivonása ──────────────────
  { type: 'section', title: 'Egész számok összeadása és kivonása', levels: FELSO },
  {
    type: 'rule',
    title: 'Összeadás és kivonás szabályai',
    levels: FELSO,
    body: `Gondolj pénzre (vagyon $+$ és tartozás $-$) vagy a számegyenesre:
1. **Azonos előjelűek összege:** az abszolút értékeket **összeadjuk**, és a közös előjelet tartjuk meg: $(-4) + (-7) = -11$ (tartozás + tartozás = nagyobb tartozás).
2. **Különböző előjelűek összege:** a nagyobb abszolút értékből **kivonjuk** a kisebbet, és a nagyobb abszolút értékű tag előjele győz: $(-9) + 4 = -5$, mert $9 - 4 = 5$ és a $-9$ erősebb; $(-4) + 9 = +5$.
3. **Kivonás = az ellentett hozzáadása:**
   - $a - (-b) = a + b$ (tartozás elengedése = nyereség!), például $5 - (-3) = 5 + 3 = 8$;
   - $-a - b = -a + (-b) = -(a + b)$, például $-6 - 4 = -10$.`,
  },
  {
    type: 'figure',
    levels: FELSO,
    figure: <SignRulesBox mode="paren" />,
    caption: 'Két egymás melletti előjel/műveleti jel egyszerűsítése: azonosakból +, különbözőkből − lesz.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Zárójel előtti mínuszjel (többtagú kifejezésnél):** ha a zárójel előtt mínuszjel áll, a zárójel elhagyásakor **minden belső tag előjele megfordul**:
$$
12 - (7 - 3) = 12 - 7 + 3 = 8 \\qquad \\text{és} \\qquad 10 - (-4 + 6) = 10 + 4 - 6 = 8
$$
**Távolság a számegyenesen:** két szám távolsága a nagyobb és a kisebb különbsége, vagyis a különbségük abszolút értéke: $\\lvert 4 - (-5) \\rvert = 9$.`,
  },
  {
    type: 'mistake',
    title: 'Előjelhiba két negatív szám kivonásánál',
    levels: FELSO,
    wrong: `$-8 - (-3) = -11$.`,
    why: `A $-(-3)$ jelentése $+3$, mert negatív számot kivonni annyi, mint az ellentettjét hozzáadni.`,
    right: `$-8 - (-3) = -8 + 3 = -5$.`,
  },
  {
    type: 'tip',
    title: 'Előjeles összeadásnál gyűjtsd külön a pozitívakat és a negatívakat!',
    levels: FELSO,
    body: `Több tag összevonásánál írd külön a pozitív és a negatív tagokat:
$$
-12 + 7 - 5 + 13 = (7 + 13) + (-12 - 5) = 20 - 17 = 3
$$
Így sokkal ritkábban csúszik el egy előjel!`,
  },

  // ── 6. Egész számok szorzása és osztása (8. osztály) ────────
  { type: 'section', title: 'Egész számok szorzása és osztása', levels: NYOLCADIK },
  {
    type: 'rule',
    title: 'Szorzás és osztás előjelszabályai',
    levels: NYOLCADIK,
    body: `Először mindig **az előjelet** döntsd el, utána szorozd vagy oszd el a számok abszolút értékét:
- **Azonos előjelek** esetén az eredmény **pozitív ($+$)**: $(+) \\cdot (+) = (+)$, $(- ) \\cdot (-) = (+)$, $(-) : (-) = (+)$.
- **Különböző előjelek** esetén az eredmény **negatív ($-$)**: $(+) \\cdot (-) = (-)$, $(-) \\cdot (+) = (-)$, $(-) : (+) = (-)$.

*Szemléltetés:* $(-6) \\cdot (-4) = +24$, $(-36) : 9 = -4$, $(-45) : (-5) = +9$.`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SignRulesBox mode="both" />,
    caption: 'Azonos előjelekből +, különböző előjelekből − lesz szorzásnál, osztásnál és zárójelbontásnál is.',
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Több tényezős szorzat előjele:** ha egyik tényező sem $0$, akkor a szorzat előjele attól függ, **hány negatív tényező** van:
- **páros** számú negatív tényező → a szorzat **pozitív** (pl. $(-2) \\cdot (-3) \\cdot 4 \\cdot (-1) \\cdot (-5) = +120$, 4 db negatív);
- **páratlan** számú negatív tényező → a szorzat **negatív** (pl. $(-2) \\cdot (-3) \\cdot (-5) = -30$, 3 db negatív).

**Vigyázat hatványozásnál:** $(-3)^2 = (-3) \\cdot (-3) = +9$, míg a $-3^2 = -(3 \\cdot 3) = -9$! Páratlan kitevőnél mindkettő negatív: $(-2)^3 = -8$.`,
  },

  // ── 7. Hiányzó szám keresése és számpiramis ─────────────────
  { type: 'section', title: 'Hiányzó szám keresése és számpiramis' },
  {
    type: 'text',
    body: `A felvételi egyik kedvenc feladattípusa, amikor egy műveletben, **számpiramisban** vagy **műveleti táblázatban** hiányzó számot kell kitalálni. Ilyenkor **visszafelé** következtetünk az ismert számoktól.`,
  },
  {
    type: 'figure',
    figure: (
      <NumberPyramid
        rows={[
          ['40'],
          ['17', '23'],
          ['?', '11', '12'],
        ]}
        ruleLabel="Minden tégla az alatta lévő két szám összege (40 − 23 = 17 → ? = 6)"
      />
    ),
    caption: 'Számpiramis: felülről lefelé kivonással találjuk meg a hiányzó téglát.',
  },
  {
    type: 'rule',
    title: 'A visszafelé következtetés receptje',
    body: `1. **Írd fel a kapcsolatot:** mi az ismeretlen helye a műveletben?
   - Ha $\\square + 18 = 45$, akkor $\\square = 45 - 18 = 27$.
   - Ha $63 - \\square = 25$, akkor a **kivonandót** keressük: $\\square = 63 - 25 = 38$ (nem $63 + 25$!).
   - Ha $\\square \\cdot 7 = 84$, akkor $\\square = 84 : 7 = 12$.
   - Ha $96 : \\square = 12$, akkor az **osztót** keressük: $\\square = 96 : 12 = 8$.
2. **Számpiramisnál** keresd azt a hármas blokkot, ahol a három számból **kettő** már ismert — ott ki tudod számolni a harmadikat.
3. **Mindig ellenőrizz** visszahelyettesítéssel!`,
  },
  {
    type: 'figure',
    figure: (
      <OperationTableGrid
        opSymbol="+"
        headersTop={['14', '25', '?']}
        headersLeft={['10', '32']}
        cells={[
          ['24', '35', '41'],
          ['46', '?', '63'],
        ]}
      />
    ),
    caption: 'Összeadótáblázat: 10 + ? = 41 → a hiányzó oszlopfejléc 31, így a ? cella 32 + 25 = 57.',
  },
  {
    type: 'text',
    levels: FELSO,
    body: `**Negatív számok a táblázatokban és piramisokban:** ugyanígy visszafelé dolgozunk, csak figyelünk az előjelekre. Ha egy számpiramisban két szomszédos tégla fölött $-3$ áll, és az egyik alsó tégla $5$, akkor a másik $x = (-3) - 5 = -8$ (ellenőrzés: $5 + (-8) = -3$).`,
  },
  {
    type: 'tip',
    title: 'Lépésenként írj, ne fejben egyszerre!',
    body: `Többlépéses feladatnál mindig csak **egy szintet** egyszerűsíts egyszerre (például csak a belső zárójeleket és a hatványokat), a többi számot és előjelet pedig pontosan másold le alá! Így elkerülöd az elcsúszott mínuszjeleket.`,
  },

  // ── Összefoglaló ─────────────────────────────────────────────
  {
    type: 'summary',
    levels: NEGYEDIK,
    items: [
      `**Négy alapművelet:** összeg ($+$), különbség ($-$), szorzat ($\\cdot$), hányados ($:$).`,
      `**Nulla, egy és maradékos osztás:** $0 \\cdot a = 0$, $0 : a = 0$ ($a \\neq 0$), de **nullával osztani tilos!** Maradékos osztásnál $0 \\le \\text{maradék} < \\text{osztó}$.`,
      `**Műveleti sorrend:** 1. zárójel, 2. szorzás és osztás **balról jobbra**, 3. összeadás és kivonás **balról jobbra**.`,
      `**Ügyes számolás:** az összeadás és a szorzás felcserélhető és csoportosítható ($4 \\cdot 25 = 100$, $8 \\cdot 125 = 1000$).`,
      `**Ellenőrzés:** becsléssel a nagyságrendet, fordított művelettel ($+$ $\\leftrightarrow$ $-$, $\\cdot$ $\\leftrightarrow$ $:$) a pontos eredményt ellenőrizzük.`,
      `**Számpiramis és hiányzó szám:** olyan helyről indulj, ahol két adat ismert; a $63 - \\square = 25$ típusnál $\\square = 63 - 25$.`,
    ],
  },
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  {
    type: 'summary',
    levels: NYOLCADIK,
    items: [
      ...SUMMARY_HATODIK,
      `**Egymásba ágyazott zárójelek és törtvonal:** $( \\ ) \\to [ \\ ] \\to \\{ \\ \\}$ belülről kifelé; a törtvonal láthatatlan zárójelként összefogja a számlálót és a nevezőt, az előtte álló mínuszjel az egész törtre hat.`,
      `**Szorzás és osztás egész számokkal:** azonos előjelek $\\to +$, különböző előjelek $\\to -$. Páros sok negatív tényező szorzata $+$, páratlan soké $-$.`,
      `**Kiemelés és disztributivitás:** $a \\cdot b + a \\cdot c = a \\cdot (b + c)$ segítségével fejben is gyorsan számolsz.`,
      `**Hatvány és előjel:** $(-3)^2 = +9$, de $-3^2 = -9$.`,
    ],
  },

  // ── Gyors önellenőrzés ───────────────────────────────────────
  {
    type: 'check',
    questions: [
      {
        question: `Mennyi a $0 \\cdot (148 - 27 \\cdot 4) + 0 : 8 + 15 : 1$ kifejezés értéke?`,
        options: ['$0$', '$15$', 'értelmetlen'],
        correct: 1,
        feedback: `Mivel $0 \\cdot (\\dots) = 0$ és $0 : 8 = 0$, csak a $15 : 1 = 15$ marad, így az összeg $0 + 0 + 15 = 15$. (Itt nem osztottunk $0$-val!)`,
      },
      {
        question: `Mennyi a $36 : 6 \\cdot 3$ kifejezés értéke?`,
        options: ['$2$', '$18$', '$6$'],
        correct: 1,
        feedback: `Az osztás és a szorzás azonos rangú, ezért **balról jobbra** haladunk: $36 : 6 = 6$, majd $6 \\cdot 3 = 18$. (A $2$ a rossz sorrendből adódna: $36 : 18$.)`,
      },
      {
        question: `Melyik eredmény egyezik meg a $4 \\cdot 37 \\cdot 25$ szorzattal?`,
        options: ['$370$', '$3700$', '$1480$'],
        correct: 1,
        feedback: `Csoportosítással: $(4 \\cdot 25) \\cdot 37 = 100 \\cdot 37 = 3700$.`,
      },
      {
        question: `Ha $84 - \\square = 29$, mennyi a $\\square$ helyére írandó szám?`,
        levels: NEGYEDIK,
        options: ['$55$', '$113$', '$65$'],
        correct: 0,
        feedback: `A kivonandót keressük: $\\square = 84 - 29 = 55$. Ellenőrzés: $84 - 55 = 29$.`,
      },
      {
        question: `Mennyi az $(8 + 4 \\cdot 3) : 5$ kifejezés értéke?`,
        levels: NEGYEDIK,
        options: ['$7$', '$4$', '$12$'],
        correct: 1,
        feedback: `A zárójelen belül előbb szorzunk: $4 \\cdot 3 = 12$, majd $8 + 12 = 20$. Végül $20 : 5 = 4$.`,
      },
      {
        question: `Mennyi a $-12 - (-5)$ művelet eredménye?`,
        levels: FELSO,
        options: ['$-17$', '$7$', '$-7$'],
        correct: 2,
        feedback: `Két mínusz egymás mellett összeadássá válik: $-12 - (-5) = -12 + 5 = -7$.`,
      },
      {
        question: `Melyik állítás **igaz**?`,
        levels: FELSO,
        options: ['$-9 > -4$', '$\\lvert -9 \\rvert = -9$', '$\\lvert -9 \\rvert > \\lvert -4 \\rvert$'],
        correct: 2,
        feedback: `$\\lvert -9 \\rvert = 9$ és $\\lvert -4 \\rvert = 4$, így $9 > 4$ igaz. A számegyenesen $-9 < -4$, és az abszolút érték sosem negatív.`,
      },
      {
        question: `Mennyi a $(-2) \\cdot (-3) \\cdot (-5) \\cdot 4$ szorzat értéke?`,
        levels: NYOLCADIK,
        options: ['$-120$', '$120$', '$-60$'],
        correct: 0,
        feedback: `Három (páratlan sok) negatív tényező van, tehát az eredmény negatív; a számérték $2 \\cdot 3 \\cdot 5 \\cdot 4 = 120$, vagyis $-120$.`,
      },
      {
        question: `Mennyi a $28 \\cdot 73 + 28 \\cdot 27$ értéke ügyes számolással?`,
        levels: NYOLCADIK,
        options: ['$280$', '$2800$', '$28\\,000$'],
        correct: 1,
        feedback: `Kiemeljük a $28$-at: $28 \\cdot (73 + 27) = 28 \\cdot 100 = 2800$.`,
      },
      {
        question: `Mennyi a $10 - \\frac{12 - (-4)}{1 - 5}$ kifejezés értéke?`,
        levels: NYOLCADIK,
        options: ['$6$', '$14$', '$12$'],
        correct: 1,
        feedback: `A számláló $12 - (-4) = 16$, a nevező $1 - 5 = -4$, így a tört $16 : (-4) = -4$. Végül $10 - (-4) = 10 + 4 = 14$.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a lépésenként kidolgozott feladatokat, a tipikus hibákat és a pontozott felvételi mintapéldákat!`,
  },
];
