import type { ExamType, LessonBlock } from '../../../types';
import {
  ExpressionTranslationCards,
  LikeTermsGrouping,
  ShapePerimeterModel,
  SubstitutionFlowBox,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályosoknak szól)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Változó és együttható:** a $3a$ jelentése $3 \\cdot a$; az $1 \\cdot x$ helyett röviden $x$-et írunk, a $0 \\cdot x$ értéke mindig $0$.`,
  `**Szövegből betűs kifejezés:** *„$a$-nál $5$-tel több”* $\\to a + 5$; *„$x$ kétszerese”* $\\to 2x$; *„$n$ fele”* $\\to \\frac{n}{2}$; *„$b$-ből kivonunk $3$-at”* $\\to b - 3$.`,
  `**Helyettesítési érték:** a betű helyére írd be a megadott számot (negatív számnál tegyél zárójelet!), majd végezd el a műveleteket a műveleti sorrend szerint.`,
  `**Egynemű kifejezések:** csak az azonos betűs tagok vonhatók össze ($3a + 2a = 5a$, $7x - x = 6x$). A különböző betűk ($3a + 2b$) és a számok ($4a + 5$) nem vonhatók össze!`,
  `**Kerület betűkkel:** téglalapnál add össze a négy oldalt, majd vond össze az egynemű tagokat (pl. $K = 2(a + b)$ vagy $a + b + a + b$).`,
];

const SUMMARY_NYOLCADIK = [
  `**Rövidített írásmód:** $3a = 3 \\cdot a$, $-x = -1 \\cdot x$, $x \\cdot x = x^2$, és a tényezők sorrendje felcserélhető ($2xy = 2yx$).`,
  `**Helyettesítési csapda:** negatív szám behelyettesítésekor **mindig használj zárójelet**! Különösen hatványozásnál: $(-2)^2 = +4$, míg $-2^2 = -4$.`,
  `**Egynemű vs. különnemű:** két tag csak akkor egynemű, ha betűrésze **minden változójában és azok kitevőjében is** megegyezik! ($3x$ és $3x^2$ **nem** egynemű, de $2xy$ és $-5yx$ **igen**!)`,
  `**Összevonás menete:** rendezd csoportokba az azonos betűrészes tagokat (előjelükkel együtt!), add össze az együtthatóikat, majd írd le csökkenő hatványfok szerint.`,
  `**Geometriai kifejezések:** összetett alakzatok kerületét és területét úgy írjuk fel, hogy minden hiányzó oldalt előbb kifejezünk a megadott betűkkel, végül összevonjuk.`,
];

/**
 * 4.2 Betűs kifejezések, helyettesítési érték, összevonás – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const kifejezesekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Az algebrában számok helyett gyakran **betűket** ($x$, $y$, $a$, $b$, $n$) használunk, ha egy általános szabályt vagy egy még ismeretlen mennyiséget szeretnénk leírni. A 6. osztályos felvételin rendszeresen kérdezik, hogyan írj fel egy szöveges állítást betűkkel, hogyan számold ki egy kifejezés értékét adott számoknál, és hogyan egyszerűsítsd (vond össze) a hosszabb összegzéseket.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin az algebrai kifejezések magabiztos kezelése alapvető eszköz — erre épül a zárójelfelbontás, az egyenletek, az egyenlőtlenségek és a szöveges feladatok megoldása is. Fontos, hogy ne csak a könnyű kifejezésekkel boldogulj, hanem **negatív számokkal, törtekkel és hatványokkal** is hiba nélkül számolj helyettesítési értéket, biztosan megkülönböztesd az egynemű és különnemű tagokat ($3x$ vs. $3x^2$, $2xy$ vs. $5yx$), és fel tudd írni összetett alakzatok kerületét vagy területét betűs alakban.`,
  },

  // ── 1. Mi a betűs kifejezés? Jelölések és szorzás elhagyása ─
  { type: 'section', title: 'Mi a betűs kifejezés? Jelölések és szorzás elhagyása' },
  {
    type: 'definition',
    term: 'Algebrai (betűs) kifejezés, változó és együttható',
    body: `**Algebrai kifejezésnek** nevezzük a számokból, betűkből (**változókból**), műveleti jelekből és zárójelekből szabályosan felépített kifejezést (például $3a + 5$ vagy $2x^2 - 4x + 1$).
- Az összeadás- és kivonásjelekkel elválasztott részek a kifejezés **tagjai** (mindig az előttük álló előjellel együtt!).
- Egy betűs tag előtti számot **együtthatónak** nevezzük (pl. a $-4x$ tag együtthatója $-4$, betűrésze $x$).
- A betű nélküli számtagot **konstansnak** (állandó tagnak) hívjuk.`,
  },
  {
    type: 'rule',
    title: 'A szorzásjel elhagyása és a rövidített írásmód',
    body: `Az algebrában a szorzásjelet ($\\cdot$) szám és betű, két különböző betű, illetve szám és zárójel között **szinte mindig elhagyjuk**:
- $3 \\cdot a = 3a$ (mindig a szám áll elöl: ne $a3$-at, hanem $3a$-t írj!)
- $1 \\cdot x = x$, és $-1 \\cdot x = -x$ (az $1$-es együtthatót nem írjuk ki!)
- $0 \\cdot x = 0$ (ha az együttható $0$, a tag eltűnik!)
- $x \\cdot x = x^2$, és $x \\cdot x \\cdot x = x^3$
- $a \\cdot b = ab$ (két különböző betű szorzata)
- $a : 2 = \\frac{a}{2}$ (az osztást az algebrában leggyakrabban törtvonallal jelöljük).

**Vigyázat:** két szám között ($3 \\cdot 5$) és vegyes számban SOHA nem hagyjuk el a jelet, mert a $3 \\cdot 5$ nem $35$!`,
  },
  {
    type: 'mistake',
    title: 'Összetéveszti az x + x és az x · x kifejezéseket',
    wrong: `„$x + x = x^2$” és „$a \\cdot a = 2a$”`,
    why: `Az összeadásnál két darab $x$-et adunk össze, a szorzásnál viszont $x$-et szorozzuk önmagával. Próbáld ki $x = 3$-mal: $3 + 3 = 6 = 2 \\cdot 3$, míg $3 \\cdot 3 = 9 = 3^2$!`,
    right: `$x + x = 2x$ (összeadás $\\to$ kétszeres), és $x \\cdot x = x^2$ (szorzás $\\to$ négyzet).`,
  },

  // ── 2. Szövegből betűs kifejezés felírása ──────────────────
  { type: 'section', title: 'Szövegből betűs kifejezés felírása' },
  {
    type: 'text',
    body: `A szöveges feladatoknál az első és legfontosabb lépés, hogy a magyar mondatot **lefordítsuk a matematika nyelvére**. Mindig figyelj arra, melyik műveletet kell először elvégezni, és milyen sorrendben állnak a tagok (kivonásnál és osztásnál a sorrend számít!).`,
  },
  {
    type: 'figure',
    figure: <ExpressionTranslationCards />,
    caption: 'A leggyakoribb magyar szövegfordulatok és pontos betűs megfelelőik.',
  },
  {
    type: 'rule',
    title: 'Fontos szövegfordulatok és sorozatok',
    body: `| Szöveges megfogalmazás | Betűs kifejezés | Megjegyzés |
|---|---|---|
| $a$-nál $7$-tel nagyobb (több) | $a + 7$ | összeadásnál a sorrend mindegy |
| $a$-nál $7$-tel kisebb (kevesebb) | $a - 7$ | itt a sorrend kötött! |
| $b$-ből kivonunk $a$-t | $b - a$ | nem $a - b$! |
| $x$ és $y$ összegének a kétszerese | $2(x + y)$ | előbb az összeg $\\to$ kell zárójel! |
| $x$ kétszeresénél $3$-mal több | $2x + 3$ | előbb a szorzás, utána $+3$ |
| Három egymást követő egész szám | $n,\\; n+1,\\; n+2$ | különbségük $1$ |
| Három egymást követő páros (vagy páratlan) szám | $n,\\; n+2,\\; n+4$ | különbségük $2$! |`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**8. osztályos különlegességek (helyiérték és oszthatóság betűkkel):**
- **Páros szám** általános alakja ($k$ egész számra): $2k$.
- **Páratlan szám** általános alakja: $2k + 1$ (vagy $2k - 1$).
- **Kétjegyű szám** felírása a $t$ tízesek és az $e$ egyesek számjegyével: **$10t + e$** (nem $te$, mert a $te$ szorzatot jelent!). Ha felcseréljük a számjegyeket, az új szám értéke $10e + t$.
- **Hárommal osztva $2$-t ad maradékul:** $3k + 2$.`,
  },

  // ── 3. Helyettesítési érték kiszámítása ────────────────────
  { type: 'section', title: 'Helyettesítési érték kiszámítása' },
  {
    type: 'definition',
    term: 'Helyettesítési érték',
    body: `Egy algebrai kifejezés **helyettesítési értékét** úgy kapjuk meg, hogy a kifejezés minden betűje helyére beírjuk a megadott számot, elvégezzük a kijelölt műveleteket, és egyetlen számértéket kapunk.`,
  },
  {
    type: 'rule',
    title: 'A biztonságos behelyettesítés 3 lépése',
    levels: HATODIK,
    body: `1. **Írd ki a rejtett szorzásjeleket!** Például $5a - 2b$ jelentése $5 \\cdot a - 2 \\cdot b$.
2. **Tedd a behelyettesített számot zárójelbe** (különösen, ha negatív számot vagy törtet írsz be)! Például $a = -3$ esetén $5 \\cdot (-3)$.
3. **Tartsd be a műveleti sorrendet:** először a zárójel, aztán a hatványozás, majd a szorzás/osztás, végül az összeadás/kivonás!`,
  },
  {
    type: 'rule',
    title: 'Helyettesítés negatív számokkal, törtekkel és hatványokkal',
    levels: NYOLCADIK,
    body: `8. osztályban a helyettesítési feladatok kedvenc csapdája a **negatív szám hatványozása** és a **törtek behelyettesítése**:
1. **Mindig csinálj „üres zárójeles sablont”** a betűk helyére, mielőtt beírod a számot:
   $3x^2 - 4x + 1 \\longrightarrow 3 \\cdot (\\;\\;)^2 - 4 \\cdot (\\;\\;) + 1$.
2. **Ügyelj a zárójelre a négyzetnél:** ha $x = -2$, akkor $x^2 = (-2)^2 = (-2)\\cdot(-2) = +4$, míg $-x^2 = -(-2)^2 = -4$!
3. **Kivonás és negatív szám találkozása:** ha $-4x$-be $x = -2$-t írunk, akkor $-4 \\cdot (-2) = +8$.
4. **Törtes kifejezésnél** először a számlálót és a nevezőt külön számold ki (a hosszú törtvonal olyan, mint egy zárójel!).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <SubstitutionFlowBox />,
    caption: 'A zárójeles sablon megvéd az előjelhibáktól: a (−2)² mindig +4, a −4·(−2) pedig +8.',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <SubstitutionFlowBox
        title="Helyettesítés lépésről lépésre (a = 4, b = 3)"
        inputLabel="a = 4, b = 3"
        templateLabel="5 · (   ) − 2 · (   ) + 1"
        substitutedLabel="5 · (4) − 2 · (3) + 1"
        breakdownLabel="20 − 6 + 1"
        resultLabel="15"
        warningNote="Először a szorzásokat végezd el, utána vonj ki és adj össze!"
      />
    ),
    caption: 'A rejtett szorzásjelek kiírása és a műveleti sorrend betartása biztosítja a jó eredményt.',
  },
  {
    type: 'mistake',
    title: 'A (−2)² és a −2² összekeverése',
    levels: NYOLCADIK,
    wrong: `„Ha $x = -2$, akkor $x^2 = -2^2 = -4$.”`,
    why: `Az $x^2$ jelentése $x \\cdot x$. Ha $x = -2$, akkor $(-2) \\cdot (-2) = +4$! A $-2^2$ írásmód ezzel szemben a $-(2^2) = -4$-et jelenti, mert a hatványozás erősebb az előjelnél.`,
    right: `Mindig zárójellel helyettesíts: $x^2 = (-2)^2 = 4$.`,
  },

  // ── 4. Egynemű kifejezések és összevonás ──────────────────
  { type: 'section', title: 'Egynemű kifejezések és összevonás' },
  {
    type: 'definition',
    term: 'Egynemű kifejezések',
    body: `Két tagot akkor nevezünk **egyneműnek**, ha betűrészük **pontosan megegyezik** (vagyis ugyanazok a betűk szerepelnek bennük, pontosan ugyanazokon a hatványkitevőkön). Csak az együtthatóik (az előttük álló számok) különbözhetnek.
- Egyneműek például: $3a$ és $-7a$; vagy $4x^2$ és $x^2$; vagy $2xy$ és $-5yx$ (mert $xy = yx$!).
- **Különneműek** például: $3a$ és $3b$; valamint $3x$ és $3x^2$ (mert az egyikben $x^1$, a másikban $x^2$ van!); valamint $4x$ és $4$.`,
  },
  {
    type: 'rule',
    title: 'Az összevonás szabálya',
    body: `**Összevonni** csak az **egynemű tagokat** szabad!
1. Keresd meg (vagy húzd alá különböző színekkel / jelekkel) az egynemű tagokat **az előttük álló előjellel együtt**.
2. Add össze (vagy vond ki) az együtthatóikat, a betűrész pedig **változatlanul marad**!
   - $3a + 2a = (3 + 2)a = 5a$
   - $7x - x = (7 - 1)x = 6x$ *(vigyázz: a $-x$ együtthatója $-1$, nem tűnik el a betű!)*
   - $4a - 4a = 0 \\cdot a = 0$
3. A különnemű tagok között **megmarad** az összeadás vagy kivonás jele — pl. $3a + 2b$ nem vonható tovább össze!`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <LikeTermsGrouping />,
    caption: 'Az egynemű csempéket külön-külön vonjuk össze, a különneműek megmaradnak egymás mellett.',
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <LikeTermsGrouping
        title="Összevonás két változóval és számmal"
        sourceExpr="4a + 3b − a + 2b + 5"
        groups={[
          { groupTitle: 'a-s tagok', terms: ['+4a', '−a'], sumLabel: '3a', tone: 'purple' },
          { groupTitle: 'b-s tagok', terms: ['+3b', '+2b'], sumLabel: '+5b', tone: 'indigo' },
          { groupTitle: 'Számok', terms: ['+5'], sumLabel: '+5', tone: 'emerald' },
        ]}
        resultExpr="3a + 5b + 5"
      />
    ),
    caption: 'Az a-s, a b-s és a betű nélküli tagok külön csoportba kerülnek — a végeredményben nem olvadnak össze.',
  },
  {
    type: 'mistake',
    title: 'Különböző betűket vagy kitevőket összevon',
    wrong: `„$3a + 2b = 5ab$” és „$2x + 3x^2 = 5x^3$”`,
    why: `A $3a$ és a $2b$ olyan, mint $3$ alma és $2$ banán: nem lesz belőle $5$ almabanán! Ugyanígy a $2x$ ($2$ darab szakasz) és a $3x^2$ ($3$ darab négyzet) sem azonos fajta mennyiség, mert a kitevőjük eltér.`,
    right: `Sem a $3a + 2b$, sem a $2x + 3x^2$ nem vonható össze tovább — úgy hagyjuk őket, ahogy vannak.`,
  },

  // ── 5. Geometriai kifejezések: kerület és terület betűkkel ─
  { type: 'section', title: 'Geometriai kifejezések: kerület és terület betűkkel' },
  {
    type: 'text',
    body: `A felvételin gyakran kapcsolják össze a betűs kifejezéseket a geometriával: egy téglalap, négyzet vagy L-alakú síkidom oldalhosszait betűs kifejezésekkel adják meg, és a **kerületet** vagy a **területet** kell minél egyszerűbb (összevont) alakban felírni.`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: (
      <ShapePerimeterModel
        mode="rectangle"
        topLabel="a + 3"
        sideLabel="a"
        caption="Téglalap kerülete: (a + 3) + a + (a + 3) + a = 4a + 6"
      />
    ),
    caption: 'A téglalap kerületéhez összeadjuk a négy oldal hosszát, majd összevonjuk az egynemű tagokat.',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <ShapePerimeterModel
        mode="l-shape"
        topLabel="2x + 1"
        sideLabel="x + 3"
        notchTopLabel="x"
        notchSideLabel="x + 1"
        caption="Összetett síkidomnál előbb írd fel a hiányzó (?) oldalakat is!"
      />
    ),
    caption: 'L-alakú síkidomnál a szemközti oldalak összegéből kapjuk meg a hiányzó belső élek hosszát.',
  },
  {
    type: 'tip',
    title: 'L-alakú síkidom kerülete gyorsan',
    levels: NYOLCADIK,
    body: `Egy L-alakú (lépcsős, derékszögű) síkidom kerülete **mindig pontosan ugyanannyi**, mint az őt befoglaló teljes téglalap kerülete, mert a „behorpadó” élek hossza együtt pontosan kiegészíti a téglalap oldalait! Területnél viszont bontsd fel két téglalapra (vagy vond ki a kivágott részt a nagy téglalapból).`,
  },

  // ── Összefoglaló és önellenőrzés ──────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },
  {
    type: 'check',
    questions: [
      {
        question: `Hogyan írjuk röviden a $4 \\cdot a + 1 \\cdot b - 0 \\cdot c$ kifejezést?`,
        options: [`$4a + b$`, `$4a + 1b - 0c$`, `$4a + b - c$`],
        correct: 0,
        feedback: `A szorzásjel elhagyható, az $1$-es együtthatót nem írjuk ki ($1 \\cdot b = b$), a $0 \\cdot c$ pedig $0$, ezért eltűnik.`,
      },
      {
        question: `Melyik betűs kifejezés jelenti ezt: *„a $b$ szám kétszeresénél $5$-tel kevesebb”*?`,
        options: [`$2(b - 5)$`, `$2b - 5$`, `$5 - 2b$`],
        correct: 1,
        feedback: `Először a $b$ kétszerese: $2b$, majd ennél $5$-tel kevesebb: $2b - 5$.`,
      },
      {
        question: `Mennyi a $3a + 2b - a + 5b$ kifejezés összevont alakja?`,
        options: [`$9ab$`, `$2a + 7b$`, `$3a + 7b$`],
        correct: 1,
        feedback: `Az $a$-s tagok: $3a - a = 2a$. A $b$-s tagok: $2b + 5b = 7b$. Ezek különneműek, tehát a válasz $2a + 7b$.`,
      },
      {
        question: `Mennyi az $x = 3$ helyettesítési értéke a $2x^2 - 4$ kifejezésben?`,
        levels: HATODIK,
        options: [`$14$`, `$32$`, `$2$`],
        correct: 0,
        feedback: `Először a hatványozás: $3^2 = 9$, utána a szorzás: $2 \\cdot 9 = 18$, végül $18 - 4 = 14$.`,
      },
      {
        question: `Mennyi az $x = -2$ helyettesítési értéke a $2x^2 - 3x + 1$ kifejezésben?`,
        levels: NYOLCADIK,
        options: [`$-1$`, `$15$`, `$3$`],
        correct: 1,
        feedback: `$2 \\cdot (-2)^2 - 3 \\cdot (-2) + 1 = 2 \\cdot 4 + 6 + 1 = 8 + 6 + 1 = 15$.`,
      },
      {
        question: `Melyik tag **egynemű** a $-5x^2y$ taggal?`,
        levels: NYOLCADIK,
        options: [`$5xy^2$`, `$3yx^2$`, `$-5x^2$`],
        correct: 1,
        feedback: `A $3yx^2$ ugyanaz a betűrész, mint az $x^2y$, hiszen a szorzás felcserélhető ($yx^2 = x^2y$). Az $5xy^2$-ben viszont $y$ van négyzeten, nem $x$!`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Nézd meg a kidolgozott példákat a könnyű behelyettesítéstől a trükkös felvételi feladatokig, tipikus hibákkal és pontozott mintamegoldásokkal!`,
  },
];
