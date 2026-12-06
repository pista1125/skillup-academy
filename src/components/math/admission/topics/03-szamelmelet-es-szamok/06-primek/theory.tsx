import type { ExamType, LessonBlock } from '../../../types';
import {
  EratosthenesGrid,
  NumberThreeGroups,
  ParityPrimeDiagram,
  PrimeCheckSteps,
  PrimeSumParityCases,
  QuickCompositeFilters,
} from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályosoknak szól)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Prímszám:** olyan pozitív egész szám, amelynek **pontosan két** különböző pozitív osztója van: az 1 és önmaga.`,
  `**Összetett szám:** olyan pozitív egész szám, amelynek **kettőnél több** pozitív osztója van (például 4, 6, 8, 9, 10).`,
  `**Az 1 és a 2 különleges szerepe:** az **1 sem nem prím, sem nem összetett** (csak egyetlen osztója van). A **2** a legkisebb prímszám, és az **egyetlen páros prím**.`,
  `**Prímszámok 50-ig (15 darab):** 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.`,
  `**Gyors összetett-szűrő és álprímek:** a 0, 2, 4, 5, 6, 8 végű (5-nél nagyobb) számok és a 3-mal osztható jegyösszegű számok azonnal összetettek — de vigyázz az álprímekkel: $39 = 3 \\cdot 13$, $49 = 7 \\cdot 7$, $51 = 3 \\cdot 17$, $57 = 3 \\cdot 19$.`,
  `**Paritási és Goldbach-trükk:** minden 2-nél nagyobb prím páratlan, ezért ha két prím összege vagy különbsége **páratlan**, akkor az egyikük **biztosan 2**! Páros szám felbontásánál haladj a prímszámokkal sorban $n/2$-ig.`,
];

const SUMMARY_NYOLCADIK = [
  `**Prím és összetett:** a prímnek pontosan 2, az összetett számnak legalább 3 pozitív osztója van. Az **1** egyikbe sem tartozik (különben nem lenne egyértelmű a prímtényezős felbontás); a **2** az egyetlen páros prímszám.`,
  `**Prímszámok 100-ig (25 darab):** 50-ig 15 darab, 50 és 100 között még 10 darab (53, 59, 61, 67, 71, 73, 79, 83, 89, 97).`,
  `**Gyors kizárás és próbaosztás $\\sqrt{n}$-ig:** elég a $p \\le \\sqrt{n}$ prímszámokkal próbaosztást végezni. 100-ig elég a **2, 3, 5, 7** ($11^2 = 121 > 100$), 200-ig a **2, 3, 5, 7, 11, 13** ($17^2 = 289$).`,
  `**Tipikus álprímek:** $51 = 3 \\cdot 17$, $57 = 3 \\cdot 19$, $87 = 3 \\cdot 29$, $91 = 7 \\cdot 13$, $119 = 7 \\cdot 17$, $143 = 11 \\cdot 13$, $187 = 11 \\cdot 17$.`,
  `**Paritási és összegtrükkök:** ha két prím összege vagy különbsége páratlan, az egyikük biztosan **2**. Ha három különböző prím összege páros, egyikük szintén biztosan **2**.`,
];

/**
 * 3.6 Prímszámok és összetett számok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const primekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Vannak számok, amelyeket több kisebb egész szám szorzatára tudunk bontani — például $12 = 3 \\cdot 4$ —, és vannak olyanok, amelyek már nem bonthatók tovább kisebb tényezőkre. Ezek a **prímszámok**, a matematika „építőkövei”. Ebben a leckében megismered a prímszámok és az összetett számok pontos definícióját, az **1** és a **2** különleges szerepét, a prímszámokat 50-ig, a gyors összetett-szűrést, valamint a prímek összegével és különbségével kapcsolatos felvételi trükköket.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A prímszámok a számelmélet alapkövei, és a 8. osztályos felvételin is rendszeresen előkerülnek — sokszor ravaszabb köntösben: meg kell mondanod egy 100 fölötti számról, hogy prím-e, fel kell ismerned az „álprím” csapdákat (mint az 51, a 91 vagy a 143), vagy **paritási érveléssel** és **Goldbach-jellegű kereséssel** kell megtalálnod két-három prím összegéből, különbségéből a hiányzó számokat. Ebben a leckében rendszerezzük az 1 és a 2 szerepét, a prímszámokat 100-ig, a gyors kizárási szempontokat, a $\\sqrt{n}$-es próbaosztást és a leggyakoribb vizsgafogásokat.`,
  },

  // ── 1. Mi a prímszám és mi az összetett szám? ─────────────
  { type: 'section', title: 'Mi a prímszám és mi az összetett szám?' },
  {
    type: 'text',
    body: `Vizsgáljuk meg az első néhány pozitív egész szám pozitív osztóinak a számát!
- Az **1** osztója: csak az 1 (**1 darab** osztó).
- A **2** osztói: 1, 2 (**2 darab** osztó).
- A **3** osztói: 1, 3 (**2 darab** osztó).
- A **4** osztói: 1, 2, 4 (**3 darab** osztó).
- Az **5** osztói: 1, 5 (**2 darab** osztó).
- A **6** osztói: 1, 2, 3, 6 (**4 darab** osztó).

Az osztók száma alapján a pozitív egész számok **három különböző csoportba** sorolhatók.`,
  },
  {
    type: 'definition',
    term: 'Prímszám és összetett szám',
    body: `- **Prímszám (törzsszám):** olyan pozitív egész szám, amelynek **pontosan két** különböző pozitív osztója van: az 1 és önmaga.
- **Összetett szám:** olyan pozitív egész szám, amelynek **kettőnél több** (legalább három) pozitív osztója van, vagyis az 1-en és önmagán kívül van még legalább egy osztója (felírható két 1-nél nagyobb egész szám szorzataként).`,
  },
  {
    type: 'figure',
    figure: <NumberThreeGroups />,
    caption: 'A pozitív egész számok három csoportja: az 1 külön áll, mert csak egyetlen osztója van.',
  },
  {
    type: 'mistake',
    title: '„Minden páratlan szám prím”',
    wrong: `„A 9, a 15 és a 21 páratlan számok, tehát mind prímek.”`,
    why: `Attól, hogy egy szám nem osztható 2-vel, még lehet más osztója! A 9 osztható 3-mal ($9 = 3 \\cdot 3$), a 15 osztható 3-mal és 5-tel ($15 = 3 \\cdot 5$), a 21 pedig 3-mal és 7-tel ($21 = 3 \\cdot 7$).`,
    right: `Minden 2-nél nagyobb prím páratlan, de a páratlan számok között bőven vannak összetettek is.`,
  },

  // ── 2. Miért nem prím az 1, és miért különleges a 2? ──────
  { type: 'section', title: 'Miért nem prím az 1, és miért különleges a 2?' },
  {
    type: 'text',
    body: `A felvételi feladatok két kedvenc csapdája az **1** és a **2** körül forog. Mindkettőnél az osztók száma és a számok felépítése adja a pontos választ:
- **Az 1 esete:** az 1-nek az „önmaga” is maga az 1, tehát csak **egyetlen** pozitív osztója van. Mivel a prímszámnak **pontosan két különböző** osztója kell legyen, az 1 **sem nem prím, sem nem összetett**.
- **Miért ragaszkodik ehhez a matematika?** A *számelmélet alaptétele* szerint minden 1-nél nagyobb szám **egyetlen módon** bontható fel prímszámok szorzatára (a tényezők sorrendjétől eltekintve). Ha az 1 prím lenne, ugyanaz a szám végtelen sokféleképpen volna felírható: $6 = 2 \\cdot 3 = 1 \\cdot 2 \\cdot 3 = 1 \\cdot 1 \\cdot 2 \\cdot 3 = \\dots$, és az egyértelműség összeomlana!
- *(Fontos megjegyzés: a **0** és a **negatív számok** sem prímszámok, mert a prím definíciója csak a pozitív egész számokra vonatkozik — ráadásul a 0-nak végtelen sok osztója van, hiszen minden nemnulla egész osztja.)*`,
  },
  {
    type: 'rule',
    title: 'A 2: a legkisebb és egyetlen páros prímszám',
    body: `- **A 2 a legkisebb prímszám:** osztói az 1 és a 2, vagyis pontosan **két** különböző osztója van.
- **A 2 az egyetlen páros prímszám:** minden 2-nél nagyobb páros szám ($4, 6, 8, 10, \\dots$) osztható 2-vel is, tehát az 1-en és önmagán kívül a 2 is osztója. Így minden 2-nél nagyobb páros számnak **legalább három** osztója van, vagyis biztosan összetett.
- **Következmény:** minden $p > 2$ prímszám **páratlan**!`,
  },
  {
    type: 'mistake',
    title: '„Az 1 prímszám, mert csak 1-gyel és önmagával osztható”',
    wrong: `„Az 1 prím, ezért 10-ig öt prímszám van: 1, 2, 3, 5, 7.”`,
    why: `Az 1-nél az „önmaga” is 1, ezért valójában **csak 1 darab** osztója van. Ráadásul $1 \\cdot 2 \\cdot 3$ miatt elrontaná a prímtényezős felbontás egyértelműségét is.`,
    right: `Az **1 sem nem prím, sem nem összetett**. A 10-ig terjedő prímszámok (4 darab): **2, 3, 5, 7**, a legkisebb összetett szám pedig a **4**.`,
  },
  {
    type: 'tip',
    title: 'Ellenőrizd a „páros” és „kisebb” jelzőket!',
    body: `Ha egy igaz-hamis állításban azt látod, hogy „*Minden prímszám páratlan*” — **HAMIS**, mert ott a **2**! Ha azt látod, hogy „*A legkisebb prímszám az 1*” — **HAMIS**, a legkisebb prím a **2**, a legkisebb összetett szám a **4**, a legkisebb páratlan összetett szám pedig a **9**.`,
  },

  // ── 3. Eratoszthenész szitája és a prímszámok listája ──────
  { type: 'section', title: 'Eratoszthenész szitája és a prímszámok listája' },
  {
    type: 'text',
    body: `Az ókori görög matematikus, **Eratoszthenész** egy nagyon egyszerű, vizuális módszert talált ki arra, hogyan szűrjük ki az összetett számokat egy táblázatból:
1. Húzzuk ki az **1-et** (nem prím).
2. Karikázzuk be a következő szabad számot, a **2-t** (prím), majd húzzuk ki a 2 összes többi többszörösét ($4, 6, 8, 10\\dots$).
3. A következő megmaradt szám a **3** (prím) — karikázzuk be, és húzzuk ki a többszöröseit ($6, 9, 12, 15\\dots$).
4. Folytassuk az **5-tel** ($25, 30, 35\\dots$), majd a **7-tel** ($49, 56, 63\\dots$).

Amik nem lettek kihúzva, azok mind **prímszámok**!`,
  },
  {
    type: 'figure',
    levels: HATODIK,
    figure: <EratosthenesGrid max={50} title="Eratoszthenész szitája 1-től 50-ig" />,
    caption: '1-től 50-ig pontosan 15 prímszám található (lila dobozok).',
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: <EratosthenesGrid max={100} title="Eratoszthenész szitája 1-től 100-ig" />,
    caption: '1-től 100-ig összesen 25 prímszám található — ezeket mind a 2, 3, 5, 7 szűrésével kapjuk meg.',
  },
  {
    type: 'rule',
    title: 'A prímszámok 50-ig (15 darab)',
    levels: HATODIK,
    body: `Érdemes fejből is biztosan tudni a prímszámokat 50-ig:

| Tartomány | Prímszámok | Darabszám |
|---|---|---|
| 1–10 | **2, 3, 5, 7** | 4 db |
| 11–20 | **11, 13, 17, 19** | 4 db |
| 21–30 | **23, 29** | 2 db |
| 31–40 | **31, 37** | 2 db |
| 41–50 | **41, 43, 47** | 3 db |

Összesen **15 prímszám** van 50-ig. Figyeld meg, hogy a 20–30 és a 30–40 közötti sávban már csak 2-2 prímszám akad!`,
  },
  {
    type: 'rule',
    title: 'A prímszámok 100-ig (25 darab)',
    levels: NYOLCADIK,
    body: `50-ig **15 darab**, 51 és 100 között még **10 darab** prímszám van, tehát 100-ig összesen **25 darab**:

| Tartomány | Prímszámok | Darabszám |
|---|---|---|
| 1–20 | **2, 3, 5, 7, 11, 13, 17, 19** | 8 db |
| 21–50 | **23, 29, 31, 37, 41, 43, 47** | 7 db |
| 51–70 | **53, 59, 61, 67** | 4 db |
| 71–90 | **71, 73, 79, 83, 89** | 5 db |
| 91–100 | **97** | 1 db |

Figyeld meg: a 90-es években már csak **egyetlen** prímszám van, a **97**! (A 91, 93, 95, 99 mind összetett.)`,
  },
  {
    type: 'tip',
    levels: NYOLCADIK,
    title: 'Jegyezd meg sávonként a 50 fölötti prímeket!',
    body: `Az 51–100 sávban könnyű megjegyezni a darabszámokat tízesenként (**2–2–3–2–1**):
- **50-esek (2 db):** 53, 59 (az 51 és az 57 osztható 3-mal!)
- **60-asok (2 db):** 61, 67 (a 63 és a 69 osztható 3-mal!)
- **70-esek (3 db):** 71, 73, 79 (a 77 osztható 7-tel és 11-gyel!)
- **80-asok (2 db):** 83, 89 (a 81 és a 87 osztható 3-mal!)
- **90-esek (1 db):** csak a **97** (a 91 = $7 \\cdot 13$)!`,
  },

  // ── 4. Mikor biztosan összetett egy szám? ─────────────────
  { type: 'section', title: 'Mikor biztosan összetett egy szám? (végződés, számjegyösszeg, szorzat)' },
  {
    type: 'text',
    body: `Sok felvételi feladatban egyáltalán nem kell hosszasan osztogatnod ahhoz, hogy egy nagy számról azonnal rávágd: **összetett**! Elég ránézni a szám **utolsó jegyére**, a **számjegyek összegére**, vagy magára a **szorzat- vagy összegszerkezetére**.`,
  },
  {
    type: 'figure',
    figure: <QuickCompositeFilters />,
    caption: 'Négy villámgyors szempont: a 2-vel, 5-tel, 3-mal osztható számok azonnal kiesnek, de az 1, 3, 7, 9 végződés még nem garancia!',
  },
  {
    type: 'rule',
    title: 'Gyors kizárási szabályok osztás nélkül',
    body: `Egy 1-nél nagyobb egész szám **biztosan összetett**, ha az alábbiak közül bármelyik teljesül:
1. **Utolsó számjegy $0, 2, 4, 6, 8$ (és a szám $> 2$):** osztható **2-vel** (pl. $134, 2026$).
2. **Utolsó számjegy $0$ vagy $5$ (és a szám $> 5$):** osztható **5-tel** (pl. $145, 705$).
3. **A számjegyek összege osztható $3$-mal vagy $9$-cel (és a szám $> 3$):** osztható **3-mal** (pl. $111$, mert $1+1+1=3$; $2025$, mert $2+0+2+5=9$).
4. **Két azonos számjegyű kétjegyű szám** ($22, 33, 44, \\dots, 99$, kivéve a $11$-et): osztható **11-gyel**, hiszen $\\overline{aa} = 11 \\cdot a$.
5. **Szorzat vagy kiemelhető összeg alakban van:** ha $n = a \\cdot b$ ($a, b > 1$), például $3 \\cdot 17 + 6 = 3 \\cdot (17 + 2) = 3 \\cdot 19$, vagy két egymást követő egész szám szorzata $n(n + 1)$ (ez mindig páros, és $n > 1$ esetén nagyobb 2-nél!).`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Algebrai csapda 8. osztályban:** gyakran kérdezik, lehet-e prím például a $6k + 3$, a $4n + 2$ vagy az $n^2 - 1$ kifejezés értéke:
- $6k + 3 = 3(2k + 1)$: ha $k \\ge 1$, biztosan **összetett** (osztható 3-mal);
- $4n + 2 = 2(2n + 1)$: ha $n \\ge 1$, biztosan **összetett** (osztható 2-vel);
- $n^2 - 1 = (n - 1)(n + 1)$: ha $n \\ge 3$, mindkét tényező legalább 2, ezért biztosan **összetett** (csak $n = 2$-re lesz prím: $2^2 - 1 = 3$!).`,
  },
  {
    type: 'mistake',
    title: '„1, 3, 7 vagy 9-re végződik, tehát prím”',
    wrong: `„A 111 és az 57 biztosan prímszám, mert egyik sem páros, és nem is 5-re végződik.”`,
    why: `Az $1, 3, 7, 9$ végződés **csak** azt zárja ki, hogy a szám osztható lenne 2-vel vagy 5-tel. A **3-mal**, **7-tel**, **11-gyel**, **13-mal** attól még bőven osztható lehet!`,
    right: `$111 = 3 \\cdot 37$ (jegyösszege 3) és $57 = 3 \\cdot 19$ (jegyösszege 12) — mindkettő **összetett**! Ugyanígy minden 10-nél nagyobb prímszám végződik 1, 3, 7 vagy 9-re, de **fordítva ez nem igaz**!`,
  },

  // ── 5. Prímség gyors eldöntése ─────────────────────────────
  { type: 'section', title: 'Prímség gyors eldöntése' },
  {
    type: 'text',
    levels: HATODIK,
    body: `Honnan tudjuk gyorsan egy kétjegyű számról (például az 51-ről, az 53-ról vagy a 87-ről), hogy prím vagy összetett? Nem kell végigpróbálni az összes kisebb számot!
Elég a **négy kis prímszámmal** ellenőrizni az oszthatóságot: **2, 3, 5, 7**.
- **2-vel és 5-tel:** ránézésre látszik az utolsó számjegyből (páros vagy 0/5-re végződik).
- **3-mal:** add össze a számjegyeket! Ha a jegyösszeg osztható 3-mal, a szám összetett.
- **7-tel:** ha 2, 3, 5 nem osztja, próbálj meg osztani 7-tel (pl. $49 = 7 \\cdot 7$, $77 = 7 \\cdot 11$, $91 = 7 \\cdot 13$).

Ha egy 100-nál kisebb szám (1 kivételével) **egyikkel sem** osztható a 2, 3, 5, 7 közül, akkor **biztosan prímszám**!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `Ha egy $n$ szám összetett, akkor felírható $n = a \\cdot b$ alakban, ahol $a \\ge 2$ és $b \\ge 2$. A két tényező közül a **kisebbik nem lehet nagyobb $\\sqrt{n}$-nél**, mert ha mindkettő nagyobb lenne $\\sqrt{n}$-nél, akkor a szorzatuk nagyobb lenne $\\sqrt{n} \\cdot \\sqrt{n} = n$-nél!

Ez adja a gyors próbaosztás aranyszabályát.`,
  },
  {
    type: 'rule',
    title: 'A √n-es próbaosztás szabálya',
    levels: NYOLCADIK,
    body: `Egy $n > 1$ egész szám prímségének eldöntéséhez **elég megvizsgálni, osztható-e a $\\sqrt{n}$-nél nem nagyobb prímszámokkal** ($p \\le \\sqrt{n}$).
- Ha találunk közte osztót, a szám **összetett**.
- Ha egyik ilyen prím sem osztja, akkor a szám **biztosan prím**!

*Például:*
- $n < 121$ (vagyis **100-ig minden szám**): mivel $11^2 = 121 > 100$, elég a **2, 3, 5, 7** prímekkel ellenőrizni!
- $n < 169$ (**168-ig**): elég a **2, 3, 5, 7, 11** prímeket próbálni ($13^2 = 169$).
- $n < 289$ (**288-ig**): elég a **2, 3, 5, 7, 11, 13** prímeket próbálni ($17^2 = 289$).`,
  },
  {
    type: 'figure',
    levels: NYOLCADIK,
    figure: (
      <PrimeCheckSteps
        targetLabel="91 = ?"
        boundLabel="√91 ≈ 9,5 → elég: 2, 3, 5, 7"
        checks={[
          { p: 2, status: 'no', note: 'páratlan' },
          { p: 3, status: 'no', note: '9+1 = 10' },
          { p: 5, status: 'no', note: '1-re végz.' },
          { p: 7, status: 'yes', note: '7 · 13' },
        ]}
        verdict="91 = 7 · 13 → ÖSSZETETT szám!"
        verdictTone="composite"
      />
    ),
    caption: 'A 91 klasszikus csapda: 2, 3, 5 nem osztja, de 7 igen ($91 = 70 + 21 = 7 \\cdot 13$).',
  },
  {
    type: 'figure',
    figure: (
      <PrimeCheckSteps
        targetLabel="97 = ?"
        boundLabel="100-ig elég: 2, 3, 5, 7"
        checks={[
          { p: 2, status: 'no', note: 'páratlan' },
          { p: 3, status: 'no', note: '9+7 = 16' },
          { p: 5, status: 'no', note: '7-re végz.' },
          { p: 7, status: 'no', note: 'maradék 6' },
        ]}
        verdict="Egyik sem osztja → 97 PRÍMSZÁM!"
        verdictTone="prime"
      />
    ),
    caption: 'Mivel a 97-et sem a 2, sem a 3, sem az 5, sem a 7 nem osztja, 97 biztosan prím.',
  },
  {
    type: 'rule',
    title: 'A leggyakoribb „álprím” csapdák',
    body: `A felvételin gyakran rejtenek el olyan páratlan számokat a prímlistába, amelyek első ránézésre prímnek tűnnek, pedig **összetettek** (legtöbbször 3-mal, 7-tel, 11-gyel vagy 13-mal oszthatók):

| Szám | Jegyösszeg / próba | Felbontás |
|---|---|---|
| **27, 39, 51, 57, 87, 93** | jegyösszeg osztható $3$-mal | $3 \\cdot 9, \\ 3 \\cdot 13, \\ 3 \\cdot 17, \\ 3 \\cdot 19, \\ 3 \\cdot 29, \\ 3 \\cdot 31$ |
| **49, 77, 91** | $7$-tel oszthatók ($91 = 70 + 21$) | $7 \\cdot 7, \\ 7 \\cdot 11, \\ 7 \\cdot 13$ |
| **119, 133, 161** | $7$-tel oszthatók ($119 = 70 + 49$) | $7 \\cdot 17, \\ 7 \\cdot 19, \\ 7 \\cdot 23$ |
| **121, 143, 187** | $11$-gyel oszthatók ($1 - 4 + 3 = 0$) | $11 \\cdot 11, \\ 11 \\cdot 13, \\ 11 \\cdot 17$ |
| **169, 221, 247** | $13$-mal oszthatók ($221 = 130 + 91$) | $13 \\cdot 13, \\ 13 \\cdot 17, \\ 13 \\cdot 19$ |

Ha bizonytalan vagy egy 100 alatti páratlan számban, **először mindig add össze a számjegyeit**, utána pedig próbáld meg kivonni belőle a 70-et (vagy 49-et, 21-et), hogy osztható-e 7-tel! 100 fölött teszteld a **11**-gyel ($110, 121$ levonása vagy váltakozó jegyösszeg) és a **13**-mal ($130$ levonása) való oszthatóságot is!`,
  },

  // ── 6. Paritás prímekkel: a 2-es kulcsszerepe ──────────────
  { type: 'section', title: 'Paritás prímekkel: a 2-es kulcsszerepe' },
  {
    type: 'text',
    body: `Nagyon sok szöveges és gondolkodtató prímes feladatot **egyetlen megfigyeléssel** meg lehet oldani: a **2** az egyetlen páros prímszám, **minden más prím páratlan**. Nézzük meg, mit jelent ez összeadáskor, kivonáskor és szorzáskor!`,
  },
  {
    type: 'rule',
    title: 'Két prím összege és különbsége',
    body: `- Két páratlan szám összege és különbsége mindig **páros**.
- Páros és páratlan szám összege és különbsége mindig **páratlan**.

Ebből következik a felvételi egyik legfontosabb trükkje:
- **Ha két prímszám összege páratlan**, akkor az egyikük **biztosan 2**! (Például: két prím összege 25 $\\implies$ az egyik a 2, a másik $25 - 2 = 23$, és 23 valóban prím!)
- **Ha két prímszám különbsége páratlan**, akkor a kisebbik **biztosan 2**! (Például: két prím különbsége 17 $\\implies$ a kisebbik 2, a nagyobbik $2 + 17 = 19$, és 19 prím!)`,
  },
  {
    type: 'figure',
    figure: (
      <ParityPrimeDiagram
        left="2"
        op="+"
        right="páratlan prím"
        result="páratlan"
        caption="Ha két prím összege páratlan, egyikük kénytelen 2 lenni!"
      />
    ),
    caption: 'Két 2-nél nagyobb prím összege mindig páros, tehát páratlan összegnél mindig szerepel a 2.',
  },
  {
    type: 'rule',
    title: 'Három prím és szorzatok (paritás a felvételin)',
    body: `- **Három prímszám összege páros:** három páratlan szám összege páratlan lenne ($\\text{ptl} + \\text{ptl} + \\text{ptl} = \\text{ptl}$), és két páros + egy páratlan összege is páratlan lenne. Ezért ha három **különböző** prím összege **páros**, akkor egyikük **biztosan 2**, a másik kettő pedig páratlan prím! *(Ha egyenlők is lehetnek, akkor létezik a $2 + 2 + 2 = 6$ eset is.)*
- **Prímek szorzata páros vagy 0-ra végződik:** ha több prím szorzata páros, akkor a tényezők között biztosan szerepel a **2**. Ha a szorzat **0-ra végződik**, akkor osztható $10 = 2 \\cdot 5$-tel, tehát a prímek között a **2** és az **5** is biztosan ott van!`,
  },

  // ── 7. Prímszámok összege és különbsége (Goldbach-jellegű felvételi trükkök) ──
  { type: 'section', title: 'Prímszámok összege és különbsége (Goldbach-jellegű felvételi trükkök)' },
  {
    type: 'text',
    body: `A *Goldbach-sejtés* szerint minden 2-nél nagyobb páros szám felírható két prímszám összegeként (például $10 = 3 + 7 = 5 + 5$, $24 = 5 + 19 = 7 + 17 = 11 + 13$). Bár a sejtést még senki nem bizonyította be az összes végtelen sok számra, a kis és közepes számokra ez a felvételik egyik legkedveltebb feladattípusa!`,
  },
  {
    type: 'figure',
    figure: <PrimeSumParityCases />,
    caption: 'Mindig a paritással kezdd! Az első két esetben a 2 azonnal kényszerítve van, a harmadikban szisztematikus keresés kell.',
  },
  {
    type: 'rule',
    title: 'Szisztematikus keresés: csak a szám feléig (n/2-ig)!',
    body: `**Hogyan találjuk meg az összes felbontást tévedés és dupla számolás nélkül?**
Írjuk fel például a **24**-et két prímszám összegeként minden lehetséges módon (a sorrend nem számít):
1. Haladjunk **növekvő sorrendben** a kisebbik prímmel a **2-től legfeljebb a szám feléig** ($24 : 2 = 12$-ig)!
2. Mindegyiknél nézzük meg a $24 - p$ különbséget, hogy prím-e:
   - $p = 2 \\implies 24 - 2 = 22$ (összetett) ✗
   - $p = 3 \\implies 24 - 3 = 21$ (összetett, $3 \\cdot 7$) ✗
   - $p = 5 \\implies 24 - 5 = 19$ (**mindkettő prím!**) ✓
   - $p = 7 \\implies 24 - 7 = 17$ (**mindkettő prím!**) ✓
   - $p = 11 \\implies 24 - 11 = 13$ (**mindkettő prím!**) ✓
3. **Miért állunk meg $n/2$-nél?** Mert a következő prím már $13 > 12$, és $13 + 11$ ugyanaz a pár, mint a $11 + 13$!

Így **3 különböző** felbontás van: $5 + 19$, $7 + 17$, $11 + 13$.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `**Plusz trükkök 8. osztályosoknak:**
- **Három prím összege:** ha például $p + q + r = 38$ és $p < q < r$, a 38 páros, így azonnal $p = 2$, és marad a kétprímes Goldbach-feladat: $q + r = 36$ (ahol $q, r > 2$).
- **Különbségből prímek:** ha két 2-nél nagyobb prím különbsége adott (pl. $p - q = 6$), nézzük meg $q$ értékét $3$-tól felfelé; és ha $p + q$ és $p - q$ is prím (például $p = 5, q = 2 \\implies 7$ és $3$), a paritás miatt ott **kötelezően** $q = 2$!`,
  },
  {
    type: 'tip',
    title: 'Ne hagyd ki az egyenlő párt (p + p) sem, ha nincs megtiltva!',
    body: `Ha a feladat azt kérdezi, hányféleképpen írható fel például a **14** két prímszám összegeként, figyelj arra, hogy írja-e a szöveg a **„különböző”** szót! Ha nem írja, akkor a **$7 + 7 = 14$** is érvényes felbontás a $3 + 11$ mellett!`,
  },

  // ── 8. Ikerprímek és szisztematikus keresés ───────────────
  { type: 'section', title: 'Ikerprímek és szisztematikus keresés' },
  {
    type: 'definition',
    term: 'Ikerprímek',
    body: `**Ikerprímeknek** nevezzük azokat a prímszámpárokat, amelyek különbsége **2** (vagyis egyetlen páros szám választja el őket).
- 50-ig az ikerprímpárok: **(3, 5), (5, 7), (11, 13), (17, 19), (29, 31), (41, 43)**.
- 51 és 100 között még két pár van: **(59, 61)** és **(71, 73)**.`,
  },
  {
    type: 'text',
    body: `**Miért csak egyetlen „prímhármas” ($p, p+2, p+4$) létezik?**
Próbáljuk végig az első prímeket:
- $p = 2$: $2, 4, 6$ (a 4 és a 6 összetett)
- $p = 3$: **$3, 5, 7$** (mindhárom prím!) ✓
- $p = 5$: $5, 7, 9$ ($9 = 3 \\cdot 3$)
- $p = 7$: $7, 9, 11$ ($9 = 3 \\cdot 3$)

Három egymást követő páratlan szám ($p, p + 2, p + 4$) közül **az egyik mindig osztható 3-mal** (mert 3-mal osztva ha $p$ maradéka 1, akkor $p+2$ osztható 3-mal; ha $p$ maradéka 2, akkor $p+4$ osztható 3-mal). Mivel 3 fölött a 3 többszörösei összetettek, a **3, 5, 7** az **egyetlen** ilyen hármas!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A 8. osztályos felvételin gyakoriak a **többfeltételes prímes keresések** és **tükörprímek** is:
- **Mírp számok (tükörprímek):** olyan prímszámok, amelyek számjegyeit fordított sorrendben kiolvasva egy **másik** prímszámot kapunk. Kétjegyű prímnél mind az első, mind az utolsó számjegy csak az **1, 3, 7, 9** közül kerülhet ki (különben valamelyik irányban 2-vel vagy 5-tel osztható volna). A kétjegyű mírp párok: **13 és 31**, **17 és 71**, **37 és 73**, **79 és 97** (összesen 8 darab szám; a 19–91 pár kiesik, mert $91 = 7 \\cdot 13$).
- **Négyzetek különbsége:** ha $p^2 - q^2 = (p - q)(p + q)$ szerepel a feladatban, bontsd szorzattá! Mivel $p - q$ és $p + q$ azonos paritású (vagy mindkettő páros, ha $p, q > 2$, vagy mindkettő páratlan, ha $q = 2$), a szorzattényezők közül gyorsan meglesz a megoldás.`,
  },

  // ── Összefoglaló, önellenőrzés ─────────────────────────────
  { type: 'summary', levels: HATODIK, items: SUMMARY_HATODIK },
  { type: 'summary', levels: NYOLCADIK, items: SUMMARY_NYOLCADIK },
  {
    type: 'check',
    questions: [
      {
        question: `Melyik állítás **igaz** az **1-re**?`,
        options: ['Az 1 a legkisebb prímszám.', 'Az 1 sem nem prím, sem nem összetett.', 'Az 1 összetett szám.'],
        correct: 1,
        feedback: `Az 1-nek csak egyetlen pozitív osztója van (önmaga), míg a prímeknek pontosan 2, az összetett számoknak legalább 3 osztója van.`,
      },
      {
        question: `Melyik az **egyetlen páros** prímszám?`,
        options: ['0', '2', '4'],
        correct: 1,
        feedback: `A 2-nek pontosan két osztója van (1 és 2), ezért prím. Minden 2-nél nagyobb páros szám osztható 2-vel is, így összetett; a 0 pedig nem pozitív.`,
      },
      {
        question: `Az alábbiak közül melyik szám **prímszám**?`,
        options: ['39', '43', '49'],
        correct: 1,
        feedback: `A 39 osztható 3-mal ($39 = 3 \\cdot 13$), a 49 osztható 7-tel ($49 = 7 \\cdot 7$). A 43-at sem a 2, sem a 3, sem az 5, sem a 7 nem osztja, így prím.`,
      },
      {
        question: `Hány prímszám van **1-től 50-ig**?`,
        levels: HATODIK,
        options: ['14', '15', '16'],
        correct: 1,
        feedback: `15 darab: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47. (Ha 16-ot számoltál, valószínűleg beleszámoltad az 1-et vagy egy álprímet, pl. a 39-et vagy a 49-et.)`,
      },
      {
        question: `Osztás elvégzése nélkül: miért **biztosan összetett** a **111**?`,
        options: ['Mert 1-re végződik.', 'Mert a számjegyek összege $1 + 1 + 1 = 3$, tehát osztható 3-mal.', 'Mert páratlan szám.'],
        correct: 1,
        feedback: `A 111 számjegyösszege 3, ezért biztosan osztható 3-mal ($111 = 3 \\cdot 37$). Az 1-re végződés és a páratlanság nem zárja ki a prímséget.`,
      },
      {
        question: `Két prímszám összege **39**. Mennyi a **nagyobbik** prím?`,
        options: ['37', '36', '38'],
        correct: 0,
        feedback: `A 39 páratlan, ezért a két prím egyike biztosan páros, vagyis **2**. A másik prím $39 - 2 = 37$ (és 37 valóban prím!).`,
      },
      {
        question: `Hány különböző módon írható fel a **20** két prímszám összegeként (a sorrend nem számít)?`,
        options: ['1 módon', '2 módon', '3 módon'],
        correct: 1,
        feedback: `Próbáljuk a prímeket 10-ig: $2 + 18$ (nem), $3 + 17$ (**prímek** ✓), $5 + 15$ (nem), $7 + 13$ (**prímek** ✓). Összesen **2 módon** ($3 + 17$ és $7 + 13$).`,
      },
      {
        question: `Melyik szám **összetett** az alábbiak közül (egy „álprím”)?`,
        levels: NYOLCADIK,
        options: ['89', '91', '97'],
        correct: 1,
        feedback: `A $91 = 7 \\cdot 13$, tehát összetett szám! A 89 és a 97 prímszámok.`,
      },
      {
        question: `Ha egy **200-nál kisebb** számról el akarjuk dönteni, hogy prím-e, mely prímszámokig elég elvégezni a próbaosztást?`,
        levels: NYOLCADIK,
        options: ['13-ig (2, 3, 5, 7, 11, 13)', '19-ig', '97-ig'],
        correct: 0,
        feedback: `Mivel $17^2 = 289 > 200$, minden 200-nál kisebb összetett számnak van 17-nél kisebb prímtényezője, tehát elég a 2, 3, 5, 7, 11, 13 prímekkel próbálni.`,
      },
      {
        question: `Három különböző prímszám összege **páros**. Melyik szám szerepel **biztosan** közöttük?`,
        levels: NYOLCADIK,
        options: ['3', '2', '5'],
        correct: 1,
        feedback: `Három páratlan szám összege páratlan lenne. Mivel az összeg páros, kell lennie köztük páros prímnek — az egyetlen páros prím pedig a **2**.`,
      },
    ],
  },
  {
    type: 'link',
    target: 'examples',
    body: `Kidolgozott példák az alapoktól a felvételi szintű prímszámos feladatokig, tipikus hibákkal és pontozott felvételi mintafeladatokkal.`,
  },
];
