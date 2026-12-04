import type { ExamType, LessonBlock } from '../../../types';
import { EratosthenesGrid, NumberThreeGroups, ParityPrimeDiagram, PrimeCheckSteps } from './figures';

// Szintek (ez az altéma a 6. és a 8. osztályosoknak szól)
const HATODIK: ExamType[] = ['6-osztaly'];
const NYOLCADIK: ExamType[] = ['9-osztaly'];

const SUMMARY_HATODIK = [
  `**Prímszám:** olyan pozitív egész szám, amelynek **pontosan két** különböző pozitív osztója van: az 1 és önmaga.`,
  `**Összetett szám:** olyan pozitív egész szám, amelynek **kettőnél több** pozitív osztója van (például 4, 6, 8, 9, 10).`,
  `**Az 1 és a 2 különleges szerepe:** az **1 sem nem prím, sem nem összetett** (csak egyetlen osztója van). A **2** a legkisebb prímszám, és az **egyetlen páros prím**.`,
  `**Prímszámok 50-ig (15 darab):** 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.`,
  `**Csapdák (álprímek):** ne dőlj be a páratlan számoknak! $39 = 3 \\cdot 13$, $49 = 7 \\cdot 7$, $51 = 3 \\cdot 17$, $57 = 3 \\cdot 19$.`,
  `**Paritási trükk:** minden 2-nél nagyobb prím páratlan, ezért ha két prím összege vagy különbsége **páratlan**, akkor az egyikük **biztosan 2**!`,
];

const SUMMARY_NYOLCADIK = [
  `**Prím és összetett:** a prímnek pontosan 2, az összetett számnak legalább 3 pozitív osztója van. Az **1** egyikbe sem tartozik; a **2** az egyetlen páros prímszám.`,
  `**Prímszámok 100-ig (25 darab):** 50-ig 15 darab, 50 és 100 között még 10 darab (53, 59, 61, 67, 71, 73, 79, 83, 89, 97).`,
  `**Prímség eldöntése $\\sqrt{n}$-ig:** elég a $p \\le \\sqrt{n}$ prímszámokkal próbaosztást végezni. 100-ig elég a **2, 3, 5, 7** oszthatóságát ellenőrizni (mivel $11^2 = 121 > 100$).`,
  `**Tipikus álprímek:** $51 = 3 \\cdot 17$, $57 = 3 \\cdot 19$, $87 = 3 \\cdot 29$, $91 = 7 \\cdot 13$, $93 = 3 \\cdot 31$.`,
  `**Paritási érvelés:** ha két prím összege vagy különbsége páratlan, az egyikük biztosan **2**. Ha három prím összege páros, egyikük szintén biztosan **2**.`,
];

/**
 * 3.6 Prímszámok és összetett számok – ELMÉLET (Tananyag fül).
 * A szakaszcímeket a Kidolgozott feladatok `basedOn` mezői hivatkozzák – átnevezéskor ott is javítsd!
 */
export const primekTheory: LessonBlock[] = [
  {
    type: 'text',
    levels: HATODIK,
    body: `Vannak számok, amelyeket több kisebb egész szám szorzatára tudunk bontani — például $12 = 3 \\cdot 4$ —, és vannak olyanok, amelyek már nem bonthatók tovább kisebb tényezőkre. Ezek a **prímszámok**, a matematika „építőkövei”. Ebben a leckében megismered a prímszámok és az összetett számok pontos definícióját, az **1** és a **2** különleges szerepét, a prímszámokat 50-ig, valamint azokat a trükkös feladatokat, amelyekben két prím összegéről vagy különbségéről kérdeznek.`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A prímszámok a számelmélet alapkövei, és a 8. osztályos felvételin is rendszeresen előkerülnek — sokszor egy jóval okosabb köntösben: meg kell mondanod egy nagyobb számról, hogy prím-e, fel kell ismerned az „álprím” csapdákat (mint az 51 vagy a 91), vagy **paritási érveléssel** kell megtalálnod két vagy három prím összegéből, különbségéből a hiányzó számokat. Ebben a leckében átvesszük a prímszámokat 100-ig, a $\\sqrt{n}$-es próbaosztás gyors módszerét és a leggyakoribb felvételi gondolatmeneteket.`,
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
- **Összetett szám:** olyan pozitív egész szám, amelynek **kettőnél több** (legalább három) pozitív osztója van, vagyis az 1-en és önmagán kívül van még legalább egy osztója.`,
  },
  {
    type: 'figure',
    figure: <NumberThreeGroups />,
    caption: 'A pozitív egész számok három csoportja: az 1 külön áll, mert csak egyetlen osztója van.',
  },
  {
    type: 'rule',
    title: 'Az 1 és a 2 különleges szerepe',
    body: `- **Az 1 nem prímszám, és nem is összetett szám!** Csak egyetlen pozitív osztója van (az 1), így nem teljesíti a „pontosan két különböző osztó” feltételt.
- **A 2 a legkisebb prímszám**, és egyben az **egyetlen páros prímszám**.
- *Miért nincs több páros prím?* Mert minden 2-nél nagyobb páros szám osztható 2-vel, tehát az 1-en és önmagán kívül a 2 is osztója — vagyis legalább három osztója van, tehát összetett (4, 6, 8, 10…).`,
  },
  {
    type: 'mistake',
    title: '„Az 1 prímszám, mert csak 1-gyel és önmagával osztható”',
    wrong: `„Az 1 prím, ezért 10-ig öt prímszám van: 1, 2, 3, 5, 7.”`,
    why: `Az 1-nél az „önmaga” is maga az 1, tehát valójában **csak egyetlen** osztója van. A prímszámnak **pontosan két különböző** osztója kell legyen (egy másik, nem elhanyagolható ok: ha az 1 prím lenne, egy szám prímtényezős felbontása nem lenne egyértelmű, hiszen $6 = 2 \\cdot 3 = 1 \\cdot 2 \\cdot 3 = 1 \\cdot 1 \\cdot 2 \\cdot 3$).`,
    right: `Az **1 sem nem prím, sem nem összetett**. A 10-ig terjedő prímszámok (4 darab): **2, 3, 5, 7**.`,
  },
  {
    type: 'mistake',
    title: '„Minden páratlan szám prím”',
    wrong: `„A 9, a 15 és a 21 páratlan számok, tehát mind prímek.”`,
    why: `Attól, hogy egy szám nem osztható 2-vel, még lehet más osztója! A 9 osztható 3-mal ($9 = 3 \\cdot 3$), a 15 osztható 3-mal és 5-tel ($15 = 3 \\cdot 5$), a 21 pedig 3-mal és 7-tel ($21 = 3 \\cdot 7$).`,
    right: `Minden 2-nél nagyobb prím páratlan, de a páratlan számok között bőven vannak összetettek is.`,
  },

  // ── 2. Eratoszthenész szitája és a prímszámok listája ──────
  { type: 'section', title: 'Eratoszthenész szitája és a prímszámok listája' },
  {
    type: 'text',
    body: `Az ókori görög matematikus, **Eratoszthenész** egy nagyon egyszerű, vizuális módszert talált ki arra, hogyan szűrjük ki az összetett számokat egy táblázatból:
1. Húzzuk ki az **1-et** (nem prím).
2. Karikázzuk be a következő szabad számot, a **2-t** (prím), majd húzzuk ki a 2 összes többi többszörösét (4, 6, 8, 10…).
3. A következő megmaradt szám a **3** (prím) — karikázzuk be, és húzzuk ki a többszöröseit (6, 9, 12, 15…).
4. Folytassuk az **5-tel** (25, 30, 35…), majd a **7-tel** (49, 56, 63…).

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

  // ── 3. Prímség gyors eldöntése ─────────────────────────────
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
- $n < 289$ (például 200-ig): elég a **2, 3, 5, 7, 11, 13** prímeket próbálni ($17^2 = 289$).`,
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
    body: `A felvételin gyakran rejtenek el olyan páratlan számokat a prímlistába, amelyek első ránézésre prímnek tűnnek, pedig **összetettek** (legtöbbször 3-mal vagy 7-tel oszthatók):

| Szám | Jegyösszeg / próba | Felbontás |
|---|---|---|
| **27** | $2 + 7 = 9$ (3-mal osztható) | $3 \\cdot 9$ |
| **39** | $3 + 9 = 12$ (3-mal osztható) | $3 \\cdot 13$ |
| **49** | $7$-tel osztható | $7 \\cdot 7$ |
| **51** | $5 + 1 = 6$ (3-mal osztható) | $3 \\cdot 17$ |
| **57** | $5 + 7 = 12$ (3-mal osztható) | $3 \\cdot 19$ |
| **87** | $8 + 7 = 15$ (3-mal osztható) | $3 \\cdot 29$ |
| **91** | $91 = 70 + 21$ (7-tel osztható) | $7 \\cdot 13$ |
| **93** | $9 + 3 = 12$ (3-mal osztható) | $3 \\cdot 31$ |

Ha bizonytalan vagy egy 100 alatti páratlan számban, **először mindig add össze a számjegyeit**, utána pedig próbáld meg kivonni belőle a 70-et (vagy 49-et, 21-et), hogy osztható-e 7-tel!`,
  },

  // ── 4. Paritás prímekkel: a 2-es kulcsszerepe ──────────────
  { type: 'section', title: 'Paritás prímekkel: a 2-es kulcsszerepe' },
  {
    type: 'text',
    body: `Nagyon sok szöveges és gondolkodtató prímes feladatot **egyetlen megfigyeléssel** meg lehet oldani: a **2** az egyetlen páros prímszám, **minden más prím páratlan**. Nézzük meg, mit jelent ez összeadáskor és kivonáskor!`,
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
    title: 'Három prím és szorzatok (paritás 8. osztályban)',
    levels: NYOLCADIK,
    body: `- **Három prímszám összege páros:** három páratlan szám összege páratlan lenne, és két páros + egy páratlan összege is páratlan. Ezért ha három különböző prím összege **páros**, akkor egyikük **biztosan 2**, a másik kettő pedig páratlan prím! *(Ha egyenlők is lehetnek, akkor lehet $2 + 2 + 2 = 6$ is.)*
- **Prímek szorzata páros:** ha több prím szorzata páros (vagy 0-ra végződik), akkor a tényezők között biztosan szerepel a **2** (0-ra végződésnél pedig a **2** és az **5** is, hiszen $2 \\cdot 5 = 10$).`,
  },

  // ── 5. Ikerprímek és szisztematikus keresés ───────────────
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
    levels: HATODIK,
    body: `**Hogyan bontsunk fel egy páros számot két prím összegére?** (Például: írjuk fel a 24-et két prímszám összegeként minden lehetséges módon!)
Haladjunk **sorban** a legkisebb prímtől felfelé, és ne menjünk túl a szám felén (itt 12-n), hogy ne számoljuk ugyanazt a párt kétszer:
- $2 + 22$ (22 nem prím)
- $3 + 21$ (21 nem prím)
- **$5 + 19$** ✓ (mindkettő prím!)
- **$7 + 17$** ✓ (mindkettő prím!)
- **$11 + 13$** ✓ (mindkettő prím!)

Így biztosan egyik megoldás sem marad ki!`,
  },
  {
    type: 'text',
    levels: NYOLCADIK,
    body: `A felvételin gyakoriak a **többfeltételes prímes keresések** is:
- **Mírp számok (tükörprímek):** olyan prímszámok, amelyek számjegyeit fordított sorrendben kiolvasva egy **másik** prímszámot kapunk. Kétjegyű mírp párok: **13 és 31**, **17 és 71**, **37 és 73**, **79 és 97**.
- **Szisztematikus vizsgálat:** ha $p$ és $p + 2$ vagy $p, p + 2, p + 4$ típusú prímszámokat keresünk, figyeljük a **3-mal való osztási maradékot** is! Három egymást követő páratlan szám ($p, p+2, p+4$) közül **egy biztosan osztható 3-mal** — így csak egyetlen ilyen prímhármas létezik: **3, 5, 7**!`,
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
        question: `Két prímszám összege **39**. Mennyi a **nagyobbik** prím?`,
        options: ['37', '36', '38'],
        correct: 0,
        feedback: `A 39 páratlan, ezért a két prím egyike biztosan páros, vagyis **2**. A másik prím $39 - 2 = 37$ (és 37 valóban prím!).`,
      },
      {
        question: `Melyik a legkisebb **álprím** a felsoroltak közül? (Vagyis melyik **összetett** szám?)`,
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
